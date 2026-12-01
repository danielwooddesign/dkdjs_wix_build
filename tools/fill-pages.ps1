<#
    Fills Wix page code files from the snippets in docs\.

    Run it AFTER the page exists in the editor and has been synced down with
    `wix dev` -> press e -> Save in the Local Editor -> Ctrl+C.

    A page file is named after the PAGE NAME you typed in the editor, not the
    slug, so the names on the left below have to match. Pages that do not
    exist yet are skipped, so this is safe to run at any point.

    Usage:   .\tools\fill-pages.ps1
#>

Set-Location C:\dev\dkdjs_wix_build

Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force

# Page name in the editor  ->  snippet in docs\
$map = [ordered]@{
  'Agreement'     = 'AGREEMENT-PAGE-SNIPPET.js'
  'Pay'           = 'PAY-PAGE-SNIPPET.js'
  'Balance'       = 'BALANCE-PAGE-SNIPPET.js'
  'Intake'        = 'INTAKE-PAGE-SNIPPET.js'
  'Music'         = 'MUSIC-PAGE-SNIPPET.js'
  'Venues'        = 'VENUES-PAGE-SNIPPET.js'
  'Wedding Songs' = 'SONGS-PAGE-SNIPPET.js'
  'Song Story'    = 'SONGSTORY-PAGE-SNIPPET.js'
}

$filled = 0
$skipped = @()

foreach ($name in $map.Keys) {
  $snippet = Join-Path 'docs' $map[$name]

  if (-not (Test-Path $snippet)) {
    Write-Host ("no snippet  {0}  ({1} missing)" -f $name, $snippet) -ForegroundColor DarkYellow
    continue
  }

  $page = Get-ChildItem 'src\pages' -Filter "$name.*.js" -ErrorAction SilentlyContinue |
          Select-Object -First 1

  if ($page) {
    Copy-Item $snippet -Destination $page.FullName -Force
    Write-Host ("filled      {0}  ->  {1}" -f $name, $page.Name) -ForegroundColor Green
    $filled++
  } else {
    $skipped += $name
  }
}

Write-Host ""
Write-Host ("{0} filled" -f $filled)

if ($skipped.Count) {
  Write-Host ("not created yet: {0}" -f ($skipped -join ', ')) -ForegroundColor DarkGray
  Write-Host "Make the page in the editor, Save in the Local Editor, then run this again."
}

Write-Host ""
git status --short
