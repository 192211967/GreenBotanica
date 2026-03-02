<?php

require_once __DIR__ . '/utils/response.php';

jsonResponse(200, [
    'success' => true,
    'message' => 'Green Botanica API is running',
]);
