# Mo web tu USB / o dia ma khong can Internet.
# Chay mot may chu nho tai http://localhost:8360 roi mo trinh duyet.
# Dong cua so nay de tat.
$ErrorActionPreference = "Stop"
$goc = $PSScriptRoot
$cong = 8360
$loai = @{
  ".html" = "text/html; charset=utf-8"; ".css" = "text/css; charset=utf-8"; ".js" = "text/javascript; charset=utf-8"
  ".json" = "application/json"; ".jpg" = "image/jpeg"; ".jpeg" = "image/jpeg"; ".png" = "image/png"
  ".svg" = "image/svg+xml"; ".mp3" = "audio/mpeg"; ".mp4" = "video/mp4"; ".ico" = "image/x-icon"
  ".woff2" = "font/woff2"; ".ttf" = "font/ttf"; ".txt" = "text/plain; charset=utf-8"
}

$nghe = $null
foreach ($thu in $cong..($cong + 10)) {
  try {
    $nghe = New-Object System.Net.HttpListener
    $nghe.Prefixes.Add("http://localhost:$thu/")
    $nghe.Start()
    $cong = $thu
    break
  } catch { $nghe = $null }
}
if (-not $nghe) { Write-Host "Khong mo duoc may chu. Hay thu lai."; Read-Host "Nhan Enter de thoat"; exit 1 }

$dia = "http://localhost:$cong/"
Write-Host ""
Write-Host "  Web dang chay tai: $dia"
Write-Host "  Giu cua so nay mo trong luc xem. Dong cua so de tat."
Write-Host ""
if (-not $env:VR_KHONG_MO_TRINH_DUYET) { Start-Process $dia }

while ($nghe.IsListening) {
  try { $ctx = $nghe.GetContext() } catch { break }
  $req = $ctx.Request
  $res = $ctx.Response
  try {
    $duong = [Uri]::UnescapeDataString($req.Url.AbsolutePath).TrimStart("/")
    if ($duong -eq "") { $duong = "index.html" }
    $tep = [IO.Path]::GetFullPath([IO.Path]::Combine($goc, $duong))
    if (-not $tep.StartsWith($goc, [StringComparison]::OrdinalIgnoreCase) -or -not [IO.File]::Exists($tep)) {
      $res.StatusCode = 404
      $b = [Text.Encoding]::UTF8.GetBytes("Khong tim thay")
      $res.OutputStream.Write($b, 0, $b.Length)
    } else {
      $ext = [IO.Path]::GetExtension($tep).ToLower()
      $res.ContentType = if ($loai.ContainsKey($ext)) { $loai[$ext] } else { "application/octet-stream" }
      $res.AddHeader("Accept-Ranges", "bytes")
      $fs = [IO.File]::OpenRead($tep)
      try {
        $dai = $fs.Length; $tu = 0; $den = $dai - 1
        $range = $req.Headers["Range"]
        if ($range -and $range -match "bytes=(\d*)-(\d*)") {
          if ($matches[1]) { $tu = [int64]$matches[1] }
          if ($matches[2]) { $den = [Math]::Min([int64]$matches[2], $dai - 1) }
          if (-not $matches[1] -and $matches[2]) { $tu = $dai - [int64]$matches[2]; $den = $dai - 1 }
          $res.StatusCode = 206
          $res.AddHeader("Content-Range", "bytes $tu-$den/$dai")
        }
        $res.ContentLength64 = $den - $tu + 1
        $fs.Position = $tu
        $con = $den - $tu + 1
        $buf = New-Object byte[] 262144
        while ($con -gt 0) {
          $n = $fs.Read($buf, 0, [Math]::Min($buf.Length, $con))
          if ($n -le 0) { break }
          $res.OutputStream.Write($buf, 0, $n)
          $con -= $n
        }
      } finally { $fs.Close() }
    }
  } catch { } finally { try { $res.OutputStream.Close() } catch { } }
}
