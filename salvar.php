<?php
/**
 * TradingPlan Club — Conector Leve de Autenticação e Salvamento (Hostinger / PHP)
 *
 * Funcionalidades:
 * 1. action=ping       -> Verifica se o servidor PHP está ativo e se a sessão está autenticada.
 * 2. action=login      -> Valida a senha única e cria sessão autenticada ($_SESSION).
 * 3. action=logout     -> Encerra a sessão autenticada.
 * 4. action=save_html  -> Salva o index.html revisado na pasta da campanha (cp-*) dentro de
 *                         01_Calendario_Editorial/Planejamento_Campanhas/.
 */

session_start();
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('Pragma: no-cache');
header('Expires: 0');

// Senha padrão configurável via variável de ambiente TPC_EDITOR_PIN no hPanel
$DEFAULT_PIN = 'tpc2026';
$EDITOR_PIN  = getenv('TPC_EDITOR_PIN') ?: $DEFAULT_PIN;

$action = isset($_REQUEST['action']) ? trim($_REQUEST['action']) : '';

$input = $_POST;
$rawBody = file_get_contents('php://input');
if (empty($input) && !empty($rawBody)) {
    $decoded = json_decode($rawBody, true);
    if (is_array($decoded)) {
        $input = $decoded;
        if (empty($action) && isset($input['action'])) {
            $action = trim($input['action']);
        }
    }
}

if ($action === 'ping') {
    echo json_encode([
        'ok'            => true,
        'server'        => 'php',
        'authenticated' => !empty($_SESSION['tpc_authenticated']),
        'message'       => 'Conector PHP TradingPlan ativo.'
    ]);
    exit;
}

if ($action === 'login') {
    $providedPin = isset($input['pin']) ? trim($input['pin']) : '';
    if ($providedPin !== '' && hash_equals($EDITOR_PIN, $providedPin)) {
        $_SESSION['tpc_authenticated'] = true;
        echo json_encode([
            'ok'            => true,
            'authenticated' => true,
            'message'       => 'Sessão autenticada.'
        ]);
        exit;
    }
    http_response_code(403);
    echo json_encode([
        'ok'    => false,
        'error' => 'Senha incorreta.'
    ]);
    exit;
}

if ($action === 'logout') {
    $_SESSION = [];
    if (ini_get('session.use_cookies')) {
        $params = session_get_cookie_params();
        setcookie(
            session_name(),
            '',
            time() - 42000,
            $params['path'],
            $params['domain'],
            $params['secure'],
            $params['httponly']
        );
    }
    session_destroy();
    echo json_encode(['ok' => true, 'authenticated' => false]);
    exit;
}

if ($action === 'save_html') {
    if (empty($_SESSION['tpc_authenticated'])) {
        http_response_code(401);
        echo json_encode(['ok' => false, 'error' => 'Não autenticado.']);
        exit;
    }

    $campaign = isset($input['campaign']) ? trim($input['campaign']) : '';
    $html     = isset($input['html']) ? $input['html'] : '';

    if (!preg_match('/^cp-[a-z0-9-]+$/', $campaign) || $campaign === 'cp-_template') {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'Nome de campanha inválido.']);
        exit;
    }

    if (strlen($html) < 200 || stripos($html, '<html') === false) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'Conteúdo HTML inválido.']);
        exit;
    }

    $baseDir = realpath(__DIR__ . DIRECTORY_SEPARATOR . '01_Calendario_Editorial' . DIRECTORY_SEPARATOR . 'Planejamento_Campanhas');
    $targetDir = $baseDir ? realpath($baseDir . DIRECTORY_SEPARATOR . $campaign) : false;

    if (!$baseDir || !$targetDir || strpos($targetDir, $baseDir . DIRECTORY_SEPARATOR) !== 0 || !is_dir($targetDir)) {
        http_response_code(404);
        echo json_encode(['ok' => false, 'error' => 'Pasta da campanha não encontrada no servidor.']);
        exit;
    }

    $targetFile = $targetDir . DIRECTORY_SEPARATOR . 'index.html';
    $tmpFile = $targetFile . '.tmp.' . uniqid();

    if (@file_put_contents($tmpFile, $html, LOCK_EX) === false) {
        @unlink($tmpFile);
        http_response_code(500);
        echo json_encode(['ok' => false, 'error' => 'Falha ao gravar arquivo temporário no servidor.']);
        exit;
    }

    if (!@rename($tmpFile, $targetFile)) {
        if (!@copy($tmpFile, $targetFile)) {
            @unlink($tmpFile);
            http_response_code(500);
            echo json_encode(['ok' => false, 'error' => 'Falha ao substituir index.html no servidor.']);
            exit;
        }
        @unlink($tmpFile);
    }

    echo json_encode([
        'ok'      => true,
        'message' => "Arquivo {$campaign}/index.html publicado no servidor."
    ]);
    exit;
}

http_response_code(400);
echo json_encode(['ok' => false, 'error' => 'Ação inválida.']);
