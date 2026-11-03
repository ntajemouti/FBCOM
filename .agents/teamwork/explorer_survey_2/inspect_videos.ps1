$shell = New-Object -ComObject Shell.Application
$folder = $shell.Namespace('C:\Users\k.alilou\.gemini\antigravity\scratch\fbcom\frontend\public\videos')
$file = $folder.ParseName('hero.mp4')

Write-Output "--- ALL PROPERTIES FOR hero.mp4 ---"
for ($i = 0; $i -le 320; $i++) {
    $name = $folder.GetDetailsOf($null, $i)
    $val = $folder.GetDetailsOf($file, $i)
    if ($val) {
        Write-Output "[$i] $name = $val"
    }
}
