# tools/handshake.ps1
# Phase 3B: Link Verification

$ErrorActionPreference = "Stop"
$OLLAMA_URL = "http://localhost:11434"
$REQUIRED_MODEL = "llama3.2"

Write-Host "BLAST Handshake Protocol Initiated..." -ForegroundColor Cyan

# 1. Check Connectivity
try {
    $response = Invoke-WebRequest -Uri "$OLLAMA_URL/api/tags" -Method Get
    Write-Host "Connection Established with Ollama." -ForegroundColor Green
} catch {
    Write-Host "Error: Could not connect to Ollama at $OLLAMA_URL" -ForegroundColor Red
    exit 1
}

# 2. Parse Models
try {
    $models = ($response.Content | ConvertFrom-Json).models
    $modelNames = $models | ForEach-Object { $_.name }
    Write-Host "Found Models: $($modelNames -join ', ')" -ForegroundColor Gray
} catch {
    Write-Host "Error parsing JSON." -ForegroundColor Red
    exit 1
}

# 3. Verify Required Model
$match = $modelNames | Where-Object { $_ -like "*$REQUIRED_MODEL*" }
if ($match) {
    Write-Host "Target Model '$REQUIRED_MODEL' confirmed (Found: '$match')." -ForegroundColor Green
    Write-Host "System Check Complete." -ForegroundColor Cyan
} else {
    Write-Host "Warning: '$REQUIRED_MODEL' not found." -ForegroundColor Yellow
    Write-Host "Using available models."
}
