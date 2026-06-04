# Create simple PNG icons for WeChat Mini Program
# Using .NET System.Drawing

Add-Type -AssemblyName System.Drawing

# Create icons directory if not exists
$iconsDir = "C:\Users\iBANeo\Desktop\Wechat_Program\images\tab"
if (!(Test-Path $iconsDir)) {
    New-Item -ItemType Directory -Path $iconsDir -Force | Out-Null
}

# Function to create a simple icon with shapes
function Create-Icon {
    param(
        [string]$Name,
        [System.Drawing.Color]$BgColor,
        [System.Drawing.Color]$ShapeColor,
        [string]$ShapeType
    )
    
    $bitmap = New-Object System.Drawing.Bitmap(81, 81)
    $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
    $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    
    # Set background
    $bgBrush = New-Object System.Drawing.SolidBrush($BgColor)
    $graphics.FillRectangle($bgBrush, 0, 0, 81, 81)
    
    # Draw shape
    $shapeBrush = New-Object System.Drawing.SolidBrush($ShapeColor)
    $pen = New-Object System.Drawing.Pen($ShapeColor, 3)
    
    switch ($ShapeType) {
        "home" {
            # Draw a house shape
            $points = @(
                [System.Drawing.Point]::new(40, 15),
                [System.Drawing.Point]::new(15, 40),
                [System.Drawing.Point]::new(25, 40),
                [System.Drawing.Point]::new(25, 65),
                [System.Drawing.Point]::new(55, 65),
                [System.Drawing.Point]::new(55, 40),
                [System.Drawing.Point]::new(65, 40)
            )
            $graphics.DrawPolygon($pen, $points)
            $graphics.FillPolygon($shapeBrush, $points)
        }
        "site" {
            # Draw a mountain shape
            $points = @(
                [System.Drawing.Point]::new(40, 15),
                [System.Drawing.Point]::new(15, 50),
                [System.Drawing.Point]::new(30, 50),
                [System.Drawing.Point]::new(40, 35),
                [System.Drawing.Point]::new(50, 50),
                [System.Drawing.Point]::new(65, 50)
            )
            $graphics.DrawPolygon($pen, $points)
            $graphics.FillPolygon($shapeBrush, $points)
        }
        "activity" {
            # Draw a star
            $centerX = 40
            $centerY = 40
            $outerRadius = 25
            $innerRadius = 10
            $points = New-Object System.Drawing.Point[] 10
            for ($i = 0; $i -lt 10; $i++) {
                $angle = ($i * 36 - 90) * [math]::PI / 180
                $radius = if ($i % 2 -eq 0) { $outerRadius } else { $innerRadius }
                $x = [int]($centerX + $radius * [math]::Cos($angle))
                $y = [int]($centerY + $radius * [math]::Sin($angle))
                $points[$i] = [System.Drawing.Point]::new($x, $y)
            }
            $graphics.DrawPolygon($pen, $points)
            $graphics.FillPolygon($shapeBrush, $points)
        }
        "mine" {
            # Draw a circle (person)
            $graphics.DrawEllipse($pen, 25, 20, 30, 30)
            $graphics.FillEllipse($shapeBrush, 25, 20, 30, 30)
            $graphics.DrawEllipse($pen, 20, 50, 40, 25)
            $graphics.FillEllipse($shapeBrush, 20, 50, 40, 25)
        }
    }
    
    # Save
    $bitmap.Save((Join-Path $iconsDir $Name), [System.Drawing.Imaging.ImageFormat]::Png)
    
    $graphics.Dispose()
    $bitmap.Dispose()
    $bgBrush.Dispose()
    $shapeBrush.Dispose()
    $pen.Dispose()
}

# Define colors
$grayColor = [System.Drawing.Color]::FromArgb(153, 153, 153)
$redColor = [System.Drawing.Color]::FromArgb(199, 44, 65)
$whiteColor = [System.Drawing.Color]::White

# Create normal icons (gray)
Create-Icon -Name "home.png" -BgColor $whiteColor -ShapeColor $grayColor -ShapeType "home"
Create-Icon -Name "site.png" -BgColor $whiteColor -ShapeColor $grayColor -ShapeType "site"
Create-Icon -Name "activity.png" -BgColor $whiteColor -ShapeColor $grayColor -ShapeType "activity"
Create-Icon -Name "mine.png" -BgColor $whiteColor -ShapeColor $grayColor -ShapeType "mine"

# Create active icons (red)
Create-Icon -Name "home-active.png" -BgColor $whiteColor -ShapeColor $redColor -ShapeType "home"
Create-Icon -Name "site-active.png" -BgColor $whiteColor -ShapeColor $redColor -ShapeType "site"
Create-Icon -Name "activity-active.png" -BgColor $whiteColor -ShapeColor $redColor -ShapeType "activity"
Create-Icon -Name "mine-active.png" -BgColor $whiteColor -ShapeColor $redColor -ShapeType "mine"

Write-Host "Icons created successfully!" -ForegroundColor Green
Write-Host "Location: $iconsDir" -ForegroundColor Cyan
