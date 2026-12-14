# Opens the report the app exported in Word and saves it as a PDF. usage: report.ps1 <docx> <pdf>
param([string]$Docx, [string]$Pdf)
$word = New-Object -ComObject Word.Application
$word.Visible = $false
try {
  $doc = $word.Documents.Open($Docx, $false, $true)
  $doc.SaveAs([ref]$Pdf, [ref]17)
  $doc.Close($false)
} finally { $word.Quit() }
