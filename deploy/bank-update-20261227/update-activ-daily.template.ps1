<#
  Activ Daily: update for the test and production servers. Needs no GitHub.
  Test: the update of 27 December and the new page "Monitoring PC" (28 December).
  Production: the update of 27 December only.
  Commits of all projects (activ-daily-commits.tgz, next to this file) are saved on each server
  as Git repositories: ~/daily_activ/releases/_git/commits. No source folder is changed.
  SMS code at login: already on in test; on production only with -ProductionOtp.

  Run it on a computer inside the bank network (no VPN needed there):
    powershell -ExecutionPolicy Bypass -File .\update-activ-daily.ps1

  Only look, change nothing:        ... -CheckOnly
  One server only:                  ... -Server test      (or: production)
  Undo this update on a server:     ... -Rollback -Server production
  (on test it undoes "Monitoring PC" first, and the 27 December update if run again)
  Also push the backend to GitLab:  ... -GitLab

  SMS code at login on PRODUCTION, once a day for every employee and address:
    look first:   ... -ProductionOtp -CheckOnly
    turn on:      ... -ProductionOtp
    turn off:     ... -ProductionOtp -Rollback

  The script asks for the server password itself. It never stores or prints it.
#>
[CmdletBinding()]
param(
    [ValidateSet('both', 'test', 'production')][string]$Server = 'both',
    [switch]$CheckOnly,
    [switch]$Rollback,
    [switch]$GitLab,
    [switch]$ProductionOtp,
    [string]$User = 'bkarimov'
)
$ErrorActionPreference = 'Stop'

# What each package runs on its server. MODE is check, apply or rollback.
$Servers = @{
    test       = @{ Address = '10.65.10.19'; Port = 42588; Sha256 = '@@SHA_TEST@@'
        Run = 'd=daily_activ/releases; c=0; mkdir -p $d && tar -xzif - -C $d || exit 1; if ls $d/commits-20261229/*.bundle >/dev/null 2>&1; then bash $d/commits-20261229/save-commits.sh || c=1; fi; bash $d/pc-monitoring-20261228/test.sh MODE || c=1; exit $c' }
    production = @{ Address = '10.65.10.20'; Port = 42587; Sha256 = '@@SHA_PRODUCTION@@'
        Run = 'd=daily_activ/releases; c=0; mkdir -p $d && tar -xzif - -C $d || exit 1; if ls $d/commits-20261229/*.bundle >/dev/null 2>&1; then bash $d/commits-20261229/save-commits.sh || c=1; fi; bash $d/bank-update-20261227/run.sh production MODE || c=1; exit $c' }
    'production-otp' = @{ Address = '10.65.10.20'; Port = 42587; Sha256 = '@@SHA_PRODUCTION-OTP@@'
        Run = 'd=daily_activ/releases; mkdir -p $d && tar -xzf - -C $d && bash $d/login-otp-20261229/run.sh MODE' }
}
$Commits = @{ File = 'activ-daily-commits.tgz'; Sha256 = '@@SHA_COMMITS@@' }
# Public keys of both servers, so the password can only go to the real ones.
$KnownHosts = @'
@@KNOWN_HOSTS@@
'@

function Find-Ssh {
    foreach ($folder in 'System32', 'Sysnative') {
        $path = Join-Path $env:SystemRoot "$folder\OpenSSH\ssh.exe"
        if (Test-Path -LiteralPath $path) { return $path }
    }
    $command = Get-Command ssh.exe -ErrorAction SilentlyContinue
    if ($command) { return $command.Source }
    throw 'ssh.exe was not found. In Windows Settings open Optional features, add "OpenSSH Client", then run this file again.'
}

function Save-Package([string]$Name, [string]$Path) {
    $text = [IO.File]::ReadAllText($PSCommandPath)
    $begin = '#BEGIN-' + $Name.ToUpper() + '#'
    $end = '#END-' + $Name.ToUpper() + '#'
    $from = $text.LastIndexOf($begin, [StringComparison]::Ordinal)
    $to = $text.LastIndexOf($end, [StringComparison]::Ordinal)
    if ($from -lt 0 -or $to -lt $from) { throw 'This file is incomplete. Copy it again.' }
    $from += $begin.Length
    [IO.File]::WriteAllBytes($Path, [Convert]::FromBase64String($text.Substring($from, $to - $from)))
    if ((Get-FileHash -LiteralPath $Path -Algorithm SHA256).Hash -ne $Servers[$Name].Sha256) {
        throw 'This file is damaged. Copy it again.'
    }
}

# The commits travel behind the package, in the same connection.
function Add-Commits([string]$Name, [string]$Mode, [string]$Package) {
    if ($Name -eq 'production-otp' -or $Mode -eq 'rollback') { return }
    $file = Join-Path $PSScriptRoot $Commits.File
    if (-not (Test-Path -LiteralPath $file)) {
        Write-Host "Commits: $($Commits.File) is not next to this file, so they will not be sent." -ForegroundColor Yellow
        return
    }
    if ((Get-FileHash -LiteralPath $file -Algorithm SHA256).Hash -ne $Commits.Sha256) { throw "$($Commits.File) is damaged or from another zip. Extract the zip again." }
    if ($Mode -eq 'check') { Write-Host 'Commits: the file is complete and will be saved on the server.'; return }
    $from = [IO.File]::OpenRead($file)
    $to = New-Object IO.FileStream($Package, [IO.FileMode]::Append)
    try { $from.CopyTo($to) } finally { $to.Close(); $from.Close() }
    Write-Host ('Sending {0:N0} MB, this can take a few minutes after the password.' -f ((Get-Item -LiteralPath $Package).Length / 1MB))
}

function Get-SshOptions([hashtable]$Target) {
    return "-p $($Target.Port) -o StrictHostKeyChecking=yes -o UserKnownHostsFile=known_hosts -o GlobalKnownHostsFile=none -o ConnectTimeout=15 -o ServerAliveInterval=15 $User@$($Target.Address)"
}

function Test-Port([hashtable]$Target) {
    $client = New-Object Net.Sockets.TcpClient
    try { return $client.ConnectAsync($Target.Address, $Target.Port).Wait(5000) -and $client.Connected }
    catch { return $false }
    finally { $client.Close() }
}

# One connection per server: the package goes in, the server script runs, its report comes back.
function Update-Server([string]$Name, [string]$Mode) {
    $target = $Servers[$Name]
    Write-Host ''
    Write-Host "=== $Name server, $($target.Address) ===" -ForegroundColor Cyan
    if (-not (Test-Port $target)) {
        Write-Host "The server does not answer on port $($target.Port). Use a computer in the bank network, or connect the VPN." -ForegroundColor Red
        return $false
    }
    Save-Package $Name (Join-Path $Work 'package.tgz')
    Add-Commits $Name $Mode (Join-Path $Work 'package.tgz')
    $remote = 'umask 077; ' + $target.Run.Replace('MODE', $Mode)
    $line = "`"`"$Ssh`" $(Get-SshOptions $target) `"$remote`" < package.tgz`""
    $process = Start-Process -FilePath $env:ComSpec -ArgumentList "/d /s /c $line" -WorkingDirectory $Work -NoNewWindow -PassThru
    $null = $process.Handle
    $process.WaitForExit()
    if ($process.ExitCode -eq 0) { return $true }
    if ($process.ExitCode -eq 255) { Write-Host 'Could not sign in to the server, or the connection was lost.' -ForegroundColor Red }
    return $false
}

function Push-GitLab {
    $target = $Servers.production
    Write-Host ''
    Write-Host '=== Backend to GitLab, through the production server ===' -ForegroundColor Cyan
    Write-Host 'First the server password, then the GitLab token. Neither is shown while you type.'
    $remote = 'git -C daily_activ/releases/_git/gh-premies_portal push https://oauth2@gl.abank.tj.tajikistan.tj/Bejan/activ_daily_premies_backend.git gitlab-production-20261223:production'
    $line = "`"`"$Ssh`" -t $(Get-SshOptions $target) `"$remote`"`""
    $process = Start-Process -FilePath $env:ComSpec -ArgumentList "/d /s /c $line" -WorkingDirectory $Work -NoNewWindow -PassThru
    $null = $process.Handle
    $process.WaitForExit()
    return ($process.ExitCode -eq 0)
}

$Work = Join-Path ([IO.Path]::GetTempPath()) ('activ-daily-' + [guid]::NewGuid().ToString('N'))
$results = [ordered]@{}
try {
    if ($CheckOnly -and $Rollback) { throw 'Choose either -CheckOnly or -Rollback.' }
    if ($Rollback -and $Server -eq 'both' -and -not $ProductionOtp) { throw 'Name the server to undo: -Rollback -Server test or -Rollback -Server production.' }
    $Ssh = Find-Ssh
    $null = New-Item -ItemType Directory -Path $Work
    [IO.File]::WriteAllText((Join-Path $Work 'known_hosts'), ($KnownHosts -replace "`r", '') + "`n")
    $mode = if ($CheckOnly) { 'check' } elseif ($Rollback) { 'rollback' } else { 'apply' }
    if ($ProductionOtp -and ($Server -eq 'test' -or $GitLab)) { throw '-ProductionOtp works on its own: only -CheckOnly or -Rollback can go with it.' }
    $names = if ($ProductionOtp) { , 'production-otp' } elseif ($Server -eq 'both') { 'test', 'production' } else { , $Server }

    foreach ($name in $names) {
        if ($name -eq 'production' -and $mode -ne 'check') {
            if ($results.Contains('test') -and -not $results['test']) {
                Write-Host ''
                Write-Host 'The test server had problems, so production was not touched.' -ForegroundColor Yellow
                $results['production'] = $false
                break
            }
            Write-Host ''
            if ((Read-Host "Continue with PRODUCTION ($mode)? Type YES") -ne 'YES') {
                Write-Host 'Production was not touched.' -ForegroundColor Yellow
                break
            }
        }
        if ($name -eq 'production-otp' -and $mode -ne 'check') {
            Write-Host ''
            if ($Rollback) { Write-Host 'This turns the SMS code at login OFF for everyone on PRODUCTION.' -ForegroundColor Yellow }
            else {
                Write-Host 'This turns the SMS code at login ON for EVERY employee on PRODUCTION.' -ForegroundColor Yellow
                Write-Host 'Everyone who is working now is asked to sign in again with a code from SMS. Best done outside busy hours.' -ForegroundColor Yellow
            }
            if ((Read-Host 'Continue? Type YES') -ne 'YES') {
                Write-Host 'Production was not touched.' -ForegroundColor Yellow
                break
            }
        }
        $results[$name] = Update-Server $name $mode
    }
    if ($GitLab -and $mode -eq 'apply') { $results['GitLab'] = Push-GitLab }
} catch {
    Write-Host $_.Exception.Message -ForegroundColor Red
    $results['script'] = $false
} finally {
    if (Test-Path -LiteralPath $Work) { Remove-Item -LiteralPath $Work -Recurse -Force }
}

Write-Host ''
foreach ($name in $results.Keys) {
    if ($results[$name]) { Write-Host "$name : OK" -ForegroundColor Green } else { Write-Host "$name : NOT DONE" -ForegroundColor Red }
}
$code = if ($results.Values -contains $false) { 1 } else { 0 }
exit $code
<# Packages for the servers. Do not edit below this line.
@@PACKAGES@@
#>
