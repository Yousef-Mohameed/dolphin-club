$map = @{
  9919 = 'coach-talk-1.jpg'
  545093 = 'coach-talk-1.mp4'
  13465 = 'coach-talk-2.jpg'
  690300 = 'coach-talk-2.mp4'
  12718 = 'coach-talk-3.jpg'
  774489 = 'coach-talk-3.mp4'
  15002 = 'lifeguard-1.jpg'
  736881 = 'lifeguard-1.mp4'
  9904 = 'lifeguard-2.jpg'
  546055 = 'lifeguard-2.mp4'
  15868 = 'lineup.jpg'
  296090 = 'lineup.mp4'
  31441 = 'pool-action.jpg'
  2316646 = 'pool-action.mp4'
}
Get-ChildItem 'public\media\clips' -File | ForEach-Object {
  $n = $map[[int]$_.Length]
  if ($n -and $_.Name -ne $n) { Rename-Item -LiteralPath $_.FullName -NewName $n; Write-Host ('OK ' + $n) }
  elseif (-not $n) { Write-Host ('?? ' + $_.Name + ' ' + $_.Length) }
}
$map = @{
  84080 = 'fit-1.jpg'
  75475 = 'fit-2.jpg'
  95870 = 'fit-3.jpg'
  86688 = 'fit-4.jpg'
  84275 = 'fit-5.jpg'
  78240 = 'pool-coaches.jpg'
  137655 = 'pool-drill.jpg'
  98725 = 'pool-fans.jpg'
  52789 = 'pool-lineup.jpg'
  54795 = 'pool-underwater.jpg'
  136853 = 'promo-butterfly.jpg'
  61715 = 'promo-fitness.jpg'
  85139 = 'promo-infants.jpg'
  107258 = 'promo-kids.jpg'
  119467 = 'promo-pool.jpg'
  31545 = 'safety-2.jpg'
  17743 = 'safety.jpg'
  140306 = 'team.jpg'
}
Get-ChildItem 'public\media\photos' -File | ForEach-Object {
  $n = $map[[int]$_.Length]
  if ($n -and $_.Name -ne $n) { Rename-Item -LiteralPath $_.FullName -NewName $n; Write-Host ('OK ' + $n) }
  elseif (-not $n) { Write-Host ('?? ' + $_.Name + ' ' + $_.Length) }
}
