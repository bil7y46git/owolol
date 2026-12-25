<?php
// Counts how the site is used, so it can be improved. Totals only, never who.
// It keeps no address, cookie, time, browser name or words anyone typed. One small table a month: what, page, times.
// The files sit beside the web folder, never in it.
declare(strict_types=1);
ini_set('display_errors', '0');
umask(0077);
header('Cache-Control: no-store');

const PER_MINUTE = 600;   // from everyone together, because we don't look at who is asking
const PER_DAY = 100000;
// What can be counted, and on which pages.
const WHAT = [
    'visit' => '~^/~',
    'used' => '~^/tools/[^/]+/$~',
    'finished' => '~^/(three-o|big-3-0|right-dose|dip-or-dead-end|collide|stack-the-odds)/$~',
    'no-results' => '~^/search/$~',
];

function folder(string $web): string {
    $dir = getenv('OWOLOL_PRIVATE') ?: dirname($web) . '/owolol-private';
    if (!is_dir("$dir/counts") && !mkdir("$dir/counts", 0700, true) && !is_dir("$dir/counts")) throw new RuntimeException('no private folder');
    $dir = realpath("$dir/counts");
    if ($dir === false || str_starts_with("$dir/", "$web/")) throw new RuntimeException('private folder is public');
    return $dir;
}
function locked(string $file) {
    $f = fopen($file, 'c+');
    if (!$f || !flock($f, LOCK_EX)) throw new RuntimeException('no file');
    return $f;
}
function rewrite($f, string $text): void {
    ftruncate($f, 0); rewind($f);
    if (fwrite($f, $text) !== strlen($text)) throw new RuntimeException('not saved');
    fclose($f);
}
/** One shared limit for the whole site. */
function allowed(string $dir): bool {
    $f = locked("$dir/limit.json");
    $day = gmdate('Y-m-d'); $minute = gmdate('H:i');
    $n = json_decode(stream_get_contents($f) ?: '', true);
    if (!is_array($n) || ($n['day'] ?? '') !== $day) $n = ['day' => $day, 'all' => 0, 'minute' => $minute, 'now' => 0];
    if ($n['minute'] !== $minute) { $n['minute'] = $minute; $n['now'] = 0; }
    if ($n['all'] >= PER_DAY || $n['now'] >= PER_MINUTE) { fclose($f); return false; }
    $n['all']++; $n['now']++;
    rewrite($f, json_encode($n));
    return true;
}
function add(string $dir, string $what, string $page): void {
    $month = (new DateTime('now', new DateTimeZone('America/New_York')))->format('Y-m');
    $f = locked("$dir/counts-$month.csv");
    $rows = [];
    foreach (explode("\n", stream_get_contents($f) ?: '') as $i => $line) {
        $c = explode(',', $line);
        if ($i && count($c) === 3) $rows["$c[0],$c[1]"] = (int) $c[2];
    }
    $rows["$what,$page"] = ($rows["$what,$page"] ?? 0) + 1;
    arsort($rows);
    $text = "what,page,times\n";
    foreach ($rows as $k => $n) $text .= "$k,$n\n";
    rewrite($f, $text);
}

$web = realpath($_SERVER['DOCUMENT_ROOT'] ?? '') ?: '';
try {
    if ($web === '') throw new RuntimeException('no web folder');
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
        if (!isset($_GET['check'])) { http_response_code(405); exit; }
        header('Content-Type: application/json');
        exit(json_encode(['ready' => is_writable(folder($web))]));
    }
    // Only our own pages may add to the count.
    $from = parse_url($_SERVER['HTTP_ORIGIN'] ?? '', PHP_URL_HOST);
    $host = preg_replace('/:\d+$/', '', $_SERVER['HTTP_HOST'] ?? '');
    $what = $_POST['what'] ?? ''; $page = $_POST['page'] ?? '';
    // A page counts only if it is one of ours, so the table can't fill up with junk.
    $ok = is_string($from) && $from === $host && ($_SERVER['HTTP_SEC_FETCH_SITE'] ?? 'same-origin') === 'same-origin'
        && is_string($what) && isset(WHAT[$what]) && is_string($page) && preg_match('~^/([a-z0-9-]+/){0,3}$~D', $page)
        && preg_match(WHAT[$what], $page) && is_file("$web{$page}index.html");
    if (!$ok) { http_response_code(400); exit; }
    $dir = folder($web);
    if (allowed($dir)) add($dir, $what, $page);
    http_response_code(204);
} catch (Throwable $e) {
    error_log('Count: ' . $e->getMessage());
    http_response_code(500);
    if (isset($_GET['check'])) echo '{"ready":false}';
}
