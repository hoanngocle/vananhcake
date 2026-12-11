$ErrorActionPreference = 'Stop'
$taskPublic = Join-Path $PSScriptRoot '../public'
$taskFontCss = Get-Content -LiteralPath (Join-Path $taskPublic 'legacy/css/fonts.css') -Raw
$taskFontUrls = [regex]::Matches($taskFontCss, 'url\((/legacy/fonts\.gstatic\.com/[^)]+)\)') | ForEach-Object { $_.Groups[1].Value } | Sort-Object -Unique
$taskMissingFonts = @($taskFontUrls | Where-Object { -not (Test-Path -LiteralPath (Join-Path $taskPublic $_.TrimStart('/'))) })
$taskMissingFonts | ForEach-Object -Parallel {
    $taskFontRelative = $_
    $taskDestination = Join-Path $using:taskPublic $taskFontRelative.TrimStart('/')
    $taskFontUrl = $taskFontRelative.Replace('/legacy/fonts.gstatic.com/', 'https://fonts.gstatic.com/')
    New-Item -ItemType Directory -Path (Split-Path -Parent $taskDestination) -Force | Out-Null
    Invoke-WebRequest -Uri $taskFontUrl -OutFile $taskDestination -TimeoutSec 20
} -ThrottleLimit 6
Write-Output ('Completed ' + $taskMissingFonts.Count + ' missing Google font files.')
