# 创建商城 TabBar 图标
Add-Type -AssemblyName System.Drawing

# 创建图标目录（如果不存在）
$iconsDir = "c:\Users\iBANeo\Desktop\Wechat_Program\images\tab"
if (!(Test-Path $iconsDir)) {
    New-Item -ItemType Directory -Force -Path $iconsDir
}

# 辅助函数：创建简单的PNG图标
function Create-Icon {
    param(
        [string]$outputPath,
        [int]$size = 81,
        [System.Drawing.Color]$color
    )
    
    $bmp = New-Object System.Drawing.Bitmap($size, $size)
    $gfx = [System.Drawing.Graphics]::FromImage($bmp)
    $gfx.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $gfx.Clear([System.Drawing.Color]::Transparent)
    
    # 绘制购物袋图标
    $centerX = $size / 2
    $centerY = $size / 2
    $radius = $size * 0.35
    
    # 购物袋主体
    $rect = New-Object System.Drawing.RectangleF(
        $centerX - $radius * 0.8, 
        $centerY - $radius * 0.2, 
        $radius * 1.6, 
        $radius * 1.4
    )
    $brush = New-Object System.Drawing.SolidBrush($color)
    $gfx.FillRoundedRectangle($brush, $rect, 8)
    
    # 购物袋提手
    $handlePen = New-Object System.Drawing.Pen($color, 4)
    $gfx.DrawArc($handlePen, $centerX - $radius * 0.4, $centerY - $radius * 0.7, $radius * 0.8, $radius * 0.8, 0, 180)
    
    $bmp.Save($outputPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $gfx.Dispose()
    $bmp.Dispose()
}

# 为 Graphics 添加 FillRoundedRectangle 扩展方法
Add-Type -TypeDefinition @"
using System;
using System.Drawing;
using System.Drawing.Drawing2D;
public static class GraphicsExtensions {
    public static void FillRoundedRectangle(this Graphics g, Brush brush, RectangleF rect, float radius) {
        using (GraphicsPath path = new GraphicsPath()) {
            path.AddArc(rect.X, rect.Y, radius, radius, 180, 90);
            path.AddArc(rect.Right - radius, rect.Y, radius, radius, 270, 90);
            path.AddArc(rect.Right - radius, rect.Bottom - radius, radius, radius, 0, 90);
            path.AddArc(rect.X, rect.Bottom - radius, radius, radius, 90, 90);
            path.CloseAllFigures();
            g.FillPath(brush, path);
        }
    }
}
"@ -ReferencedAssemblies System.Drawing

# 创建未选中状态图标（灰色）
Create-Icon -outputPath "$iconsDir\shop.png" -color ([System.Drawing.Color]::FromArgb(102, 102, 102))

# 创建选中状态图标（红色）
Create-Icon -outputPath "$iconsDir\shop-active.png" -color ([System.Drawing.Color]::FromArgb(199, 44, 65))

Write-Host "商城图标创建成功！" -ForegroundColor Green
