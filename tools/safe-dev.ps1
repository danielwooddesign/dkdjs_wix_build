<#
.SYNOPSIS
    Runs `wix dev`, but refuses to start while you have uncommitted work.

.DESCRIPTION
    `wix dev` restores the files it manages to their last committed state.
    Anything modified but not committed is silently discarded — no warning,
    no message, and you only notice later when the change is missing.

    That has happened three times on this project: the Ryan-and-Sara copy
    fix, the home-page blog links, and the eager-hero LCP change. Each time
    the work existed on disk, was never committed, and vanished on the next
    sync.

    This script closes that hole. It checks the working tree first and stops
    if anything tracked has been modified, showing you exactly what you are
    about to lose and the command to save it.

    Untracked files (brand new, never added to git) are not at risk from a
    sync, so those produce a warning rather than a block.

.PARAMETER Force
    Start `wix dev` anyway. Use only when you genuinely intend to discard
    the listed changes.

.PARAMETER Check
    Run the safety check and stop. Does not start `wix dev`.

.EXAMPLE
    .\tools\safe-dev.ps1
    .\tools\safe-dev.ps1 -Check
    .\tools\safe-dev.ps1 -Force

    Any other arguments are passed straight through to `wix dev`.
#>

[CmdletBinding()]
param(
    [switch]$Force,
    [switch]$Check,

    # With [CmdletBinding()] PowerShell does NOT populate $args, and an
    # unbound positional argument throws instead. Anything extra lands here
    # and is passed straight through to `wix dev`.
    [Parameter(ValueFromRemainingArguments = $true)]
    [string[]]$Rest
)

$ErrorActionPreference = 'Stop'

# Work from the repo root, wherever this script was called from. PowerShell
# opens in C:\WINDOWS\system32, so never assume the current directory.
$repoRoot = Split-Path -Parent $PSScriptRoot
Set-Location -LiteralPath $repoRoot

Write-Host ''
Write-Host "Repo: $repoRoot" -ForegroundColor DarkGray

# --- is this actually a git repo? -----------------------------------------
& git rev-parse --is-inside-work-tree 1>$null 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host 'Not a git repository. Refusing to run.' -ForegroundColor Red
    exit 1
}

# --- what is uncommitted? --------------------------------------------------
$porcelain = @(& git status --porcelain)

$tracked   = @()
$untracked = @()

foreach ($line in $porcelain) {
    if ([string]::IsNullOrWhiteSpace($line)) { continue }
    $code = $line.Substring(0, 2)
    $name = $line.Substring(3)
    if ($code -eq '??') { $untracked += $name } else { $tracked += "$code $name" }
}

if ($untracked.Count -gt 0) {
    Write-Host ''
    Write-Host "$($untracked.Count) untracked file(s) - a sync will not touch these:" -ForegroundColor DarkYellow
    foreach ($f in $untracked) { Write-Host "    $f" -ForegroundColor DarkYellow }
}

if ($tracked.Count -gt 0) {
    Write-Host ''
    Write-Host '==========================================================' -ForegroundColor Red
    Write-Host " STOP - $($tracked.Count) uncommitted change(s) would be lost" -ForegroundColor Red
    Write-Host '==========================================================' -ForegroundColor Red
    foreach ($f in $tracked) { Write-Host "    $f" -ForegroundColor Red }
    Write-Host ''
    Write-Host 'wix dev restores these to their last commit. Save them first:' -ForegroundColor Yellow
    Write-Host ''
    Write-Host '    git add -A' -ForegroundColor Cyan
    Write-Host '    git commit -m "describe what changed"' -ForegroundColor Cyan
    Write-Host ''
    Write-Host 'To see exactly what would be discarded:' -ForegroundColor Yellow
    Write-Host ''
    Write-Host '    git diff' -ForegroundColor Cyan
    Write-Host ''

    if (-not $Force) {
        Write-Host 'Not starting wix dev. Re-run with -Force to discard them.' -ForegroundColor Red
        Write-Host ''
        exit 1
    }

    Write-Host '-Force given. Starting anyway. These changes are going to go.' -ForegroundColor Magenta
    Write-Host ''
}
elseif ($untracked.Count -gt 0) {
    # "clean" would contradict the list printed just above. It is accurate
    # about tracked files, but a safety tool should not make you re-read it.
    Write-Host ''
    Write-Host 'No tracked changes at risk. The untracked file(s) above are safe.' -ForegroundColor Green
}
else {
    Write-Host 'Working tree clean. Nothing to lose.' -ForegroundColor Green
}

if ($Check) {
    Write-Host 'Check only - not starting wix dev.' -ForegroundColor DarkGray
    Write-Host ''
    exit 0
}

# --- remember where we were, so we can report what the sync changed --------
$headBefore = (& git rev-parse HEAD).Trim()

Write-Host ''
Write-Host 'Starting wix dev...' -ForegroundColor Green
Write-Host '(press e to open the Local Editor, Save in it, then Ctrl+C here)' -ForegroundColor DarkGray
Write-Host ''

if ($null -ne $Rest -and $Rest.Count -gt 0) {
    & wix dev @Rest
} else {
    & wix dev
}
$wixExit = $LASTEXITCODE
if ($null -eq $wixExit) { $wixExit = 0 }

# --- what did the sync bring down? -----------------------------------------
Write-Host ''
Write-Host '----------------------------------------------------------'
$afterRaw = @(& git status --porcelain)
$after    = @($afterRaw | Where-Object { -not [string]::IsNullOrWhiteSpace($_) })

if ($after.Count -gt 0) {
    Write-Host "wix dev changed $($after.Count) file(s):" -ForegroundColor Yellow
    foreach ($line in $after) { Write-Host "    $line" -ForegroundColor Yellow }
    Write-Host ''
    Write-Host 'COMMIT THESE NOW, before editing anything else:' -ForegroundColor Yellow
    Write-Host ''
    Write-Host '    git add -A' -ForegroundColor Cyan
    Write-Host '    git commit -m "Sync pages from the Local Editor"' -ForegroundColor Cyan
    Write-Host ''
    Write-Host 'Then fill the page files:' -ForegroundColor DarkGray
    Write-Host ''
    Write-Host '    .\tools\fill-pages.ps1' -ForegroundColor Cyan
    Write-Host ''
}
else {
    Write-Host 'Nothing changed during that session.' -ForegroundColor Green
    Write-Host ''
}

$headAfter = (& git rev-parse HEAD).Trim()
if ($headBefore -ne $headAfter) {
    Write-Host "HEAD moved: $headBefore -> $headAfter" -ForegroundColor DarkGray
}

exit $wixExit
