$src = 'C:\Users\asus\.gemini\antigravity\brain\64cb5d36-d3b3-4cde-afd0-bb247ce46c70'
$dst_men = 'D:\SEMESTER 4\PWEB\tubes\fashion-website\public\assets\men'
$dst_women = 'D:\SEMESTER 4\PWEB\tubes\fashion-website\public\assets\women'

New-Item -ItemType Directory -Force -Path $dst_men | Out-Null
New-Item -ItemType Directory -Force -Path $dst_women | Out-Null

Copy-Item "$src\noir_blazer_men_1776585716769.png" "$dst_men\noir_blazer.png" -Force
Copy-Item "$src\velvet_coat_men_1776585854987.png" "$dst_men\velvet_coat.png" -Force
Copy-Item "$src\onyx_trousers_men_1776585889335.png" "$dst_men\onyx_trousers.png" -Force
Copy-Item "$src\obsidian_shirt_men_1776585930707.png" "$dst_men\obsidian_shirt.png" -Force

Copy-Item "$src\ethereal_gown_women_1776585734648.png" "$dst_women\ethereal_gown.png" -Force
Copy-Item "$src\golden_stiletto_women_1776585784225.png" "$dst_women\golden_stiletto.png" -Force
Copy-Item "$src\essentiel_clutch_women_1776585816815.png" "$dst_women\essentiel_clutch.png" -Force
Copy-Item "$src\diamond_choker_women_1776585872666.png" "$dst_women\diamond_choker.png" -Force
Copy-Item "$src\pearl_blouse_women_1776585911756.png" "$dst_women\pearl_blouse.png" -Force
Copy-Item "$src\velours_dress_women_1776585960610.png" "$dst_women\velours_dress.png" -Force

Write-Host "All images copied successfully!"
Get-ChildItem $dst_men | Select-Object Name
Get-ChildItem $dst_women | Select-Object Name
