<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
if ($_SERVER['REQUEST_METHOD'] !== 'GET') { http_response_code(405); header('Allow: GET'); echo '{"error":"method_not_allowed"}'; exit; }
if (($_GET['route'] ?? '') !== 'health') { http_response_code(404); echo '{"error":"not_found"}'; exit; }
echo json_encode(['status'=>'ok','version'=>'0.0.29','scope'=>'prototype'], JSON_THROW_ON_ERROR);
