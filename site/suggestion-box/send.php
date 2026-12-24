<?php
// The suggestion box: checks an idea, shows it back once, then saves it to a private text file.
// It sends no email, opens no database and posts nothing. The files sit beside the web folder, never in it.
// Step 1: the form on /suggestion-box/ posts here and the reader sees "Check it before you send it."
// Step 2: that page posts again with a signed token, and the idea is saved.
declare(strict_types=1);
ini_set('display_errors', '0');
umask(0077);
mb_internal_encoding('UTF-8');
header('Cache-Control: no-store');

const KINDS = ['idea' => 'A new idea', 'tool' => 'A better way to use a tool', 'example' => 'A real example', 'fix' => 'A fix'];
const MOST = ['idea' => 2000, 'about' => 120, 'credit' => 80];
const PER_HOUR = 5;      // from one address
const PER_DAY = 200;     // from everyone
const BOX_LIMIT = 20 * 1024 * 1024;
const TOKEN_LIFE = 7200;

/** The private folder. Stops if it would ever land inside the web folder. */
function box(): string {
    $web = realpath($_SERVER['DOCUMENT_ROOT'] ?? '') ?: '';
    $dir = getenv('OWOLOL_PRIVATE') ?: ($web === '' ? '' : dirname($web) . '/owolol-private');
    if ($dir === '') throw new RuntimeException('no web folder');
    if (!is_dir("$dir/suggestions") && !mkdir("$dir/suggestions", 0700, true) && !is_dir("$dir/suggestions")) throw new RuntimeException('no private folder');
    $dir = realpath($dir);
    if ($dir === false || $web === '' || str_starts_with("$dir/", "$web/")) throw new RuntimeException('private folder is public');
    return $dir;
}

/** A random key made on first use. It signs tokens and scrambles addresses. */
function secret(string $box): string {
    $file = "$box/form-key";
    $f = fopen($file, 'c+');
    if (!$f || !flock($f, LOCK_EX)) throw new RuntimeException('no key');
    $key = stream_get_contents($f);
    if (strlen($key) !== 64) {
        $key = bin2hex(random_bytes(32));
        ftruncate($f, 0); rewind($f);
        if (fwrite($f, $key) !== 64) throw new RuntimeException('no key');
    }
    fclose($f);
    return $key;
}

function visitor(): string {
    $id = $_COOKIE['owolol_form'] ?? '';
    if (is_string($id) && preg_match('/^[0-9a-f]{32}$/', $id)) return $id;
    $id = bin2hex(random_bytes(16));
    setcookie('owolol_form', $id, ['path' => '/suggestion-box/', 'secure' => true, 'httponly' => true, 'samesite' => 'Strict']);
    return $id;
}
function sign(string $key, string $visitor, int $time): string { return $time . '.' . hash_hmac('sha256', "form|$visitor|$time", $key); }
function signedByUs(string $key, string $token): bool {
    $id = $_COOKIE['owolol_form'] ?? '';
    if (!is_string($id) || !preg_match('/^[0-9a-f]{32}$/', $id) || !preg_match('/^(\d{1,12})\.[0-9a-f]{64}$/', $token, $m)) return false;
    $age = time() - (int) $m[1];
    return $age >= 0 && $age <= TOKEN_LIFE && hash_equals(sign($key, $id, (int) $m[1]), $token);
}

/** One posted field as clean text, or null if it isn't text. */
function field(string $name, bool $lines = false): ?string {
    $v = $_POST[$name] ?? '';
    if (!is_string($v) || !mb_check_encoding($v, 'UTF-8')) return null;
    $v = str_replace(["\r\n", "\r"], "\n", $v);
    if (!$lines) $v = preg_replace('/\s+/u', ' ', $v);
    return trim(preg_replace('/[^\P{C}\n\t]/u', '', $v));
}

/** Counts this idea against the limits. Addresses are scrambled, and old days are dropped. */
function allowed(string $box, string $key): bool {
    $f = fopen("$box/limits.json", 'c+');
    if (!$f || !flock($f, LOCK_EX)) throw new RuntimeException('no limits file');
    $day = gmdate('Y-m-d'); $hour = gmdate('H');
    $seen = json_decode(stream_get_contents($f) ?: '', true);
    if (!is_array($seen) || ($seen['day'] ?? '') !== $day) $seen = ['day' => $day, 'all' => 0, 'from' => []];
    $who = substr(hash_hmac('sha256', "from|$day|" . ($_SERVER['REMOTE_ADDR'] ?? ''), $key), 0, 24) . "-$hour";
    $ok = $seen['all'] < PER_DAY && ($seen['from'][$who] ?? 0) < PER_HOUR;
    if ($ok) {
        $seen['all']++;
        $seen['from'][$who] = ($seen['from'][$who] ?? 0) + 1;
        ftruncate($f, 0); rewind($f);
        if (fwrite($f, json_encode($seen)) === false) throw new RuntimeException('limits not saved');
    }
    fclose($f);
    return $ok;
}

function save(string $box, array $in): void {
    $size = array_sum(array_map('filesize', glob("$box/suggestions/*.txt") ?: []));
    if ($size > BOX_LIMIT) throw new RuntimeException('box is full');
    $now = new DateTime('now', new DateTimeZone('America/New_York'));
    // Every line a reader wrote starts with a bar, so nobody can fake a new entry.
    $entry = '=== ' . $now->format('M j, Y, g:i A') . ' ET. ' . KINDS[$in['kind']] . " ===\n"
        . ($in['about'] !== '' ? "About:  | {$in['about']}\n" : '') . ($in['credit'] !== '' ? "Credit: | {$in['credit']}\n" : '')
        . '| ' . str_replace("\n", "\n| ", $in['idea']) . "\n\n";
    if (file_put_contents("$box/suggestions/suggestions-" . $now->format('Y-m') . '.txt', $entry, FILE_APPEND | LOCK_EX) !== strlen($entry)) throw new RuntimeException('not saved');
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method !== 'POST') {
    if (isset($_GET['check'])) { // The deploy asks this. It says whether the box can save, and nothing else.
        header('Content-Type: application/json');
        try { $box = box(); secret($box); $ready = is_writable("$box/suggestions"); } catch (Throwable $e) { $ready = false; }
        $addr = $_SERVER['REMOTE_ADDR'] ?? '';
        exit(json_encode(['ready' => $ready, 'address' => (bool) filter_var($addr, FILTER_VALIDATE_IP, FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE)]));
    }
    header('Location: /suggestion-box/', true, 302);
    exit;
}

$in = ['kind' => field('kind'), 'idea' => field('idea', true), 'about' => field('about'), 'credit' => field('credit')];
$view = 'check'; $problem = ''; $token = '';
if (in_array(null, $in, true) || !isset(KINDS[$in['kind']])) { $view = 'problem'; $problem = 'Something in the form didn\'t come through. Go back and try again.'; $in = array_map('strval', $in); }
elseif (mb_strlen($in['idea']) < 10) { $view = 'problem'; $problem = 'Tell us a little more. A sentence or two is enough.'; }
else foreach (MOST as $name => $most) if (mb_strlen($in[$name]) > $most) { $view = 'problem'; $problem = 'That\'s a bit long. Your idea can be up to 2,000 characters.'; }

if ($view === 'check') {
    try {
        $box = box(); $key = secret($box);
        $sent = field('token') ?? '';
        if ($sent !== '' && signedByUs($key, $sent)) {
            // A hidden field people never see. Only a robot fills it in, and its idea is dropped.
            $robot = ($_POST['website'] ?? '') !== '';
            if (!$robot && !allowed($box, $key)) { $view = 'problem'; http_response_code(429); $problem = 'The box has had a lot of ideas in a short time. Copy yours and try again in an hour.'; }
            else {
                if (!$robot) save($box, $in);
                header('Location: /suggestion-box/thanks/', true, 303);
                exit;
            }
        } else $token = sign($key, visitor(), time());
    } catch (Throwable $e) {
        error_log('Suggestion box: ' . $e->getMessage());
        $view = 'problem'; http_response_code(500);
        $problem = 'Your idea wasn\'t saved. The trouble is on our side. Copy your words and try again later.';
    }
} else http_response_code(422);

$h = fn (string $s): string => htmlspecialchars($s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
define('SUGGESTION_BOX', true);
header('Content-Type: text/html; charset=utf-8');
require __DIR__ . '/view.php';
