# How to Add Your Logo

## Quick Steps

1. **Save your logo file** as `logo.png`
2. **Place it in** `public/images/logo.png`
3. **Reload the site** - it will appear automatically

---

## Detailed Instructions

### Step 1: Prepare Logo File

Your logo should be:
- **Format**: PNG with transparency (recommended) or JPG
- **Size**: 400px wide × 80px tall (or similar 5:1 ratio)
- **Resolution**: 2x for retina displays (800×160px saved as 400×80px)
- **Background**: Transparent (PNG) or white (if no transparency needed)

### Step 2: Directory Structure

```
skyglass-iptv/
├── public/
│   └── images/
│       └── logo.png  ← Place your logo here
├── components/
├── sections/
└── ...
```

If `public/images/` folder doesn't exist, create it:
```bash
mkdir public
mkdir public\images
```

### Step 3: Save Logo

- Take your logo image
- Rename it to `logo.png`
- Copy/move to `d:\New folder\skyglass-iptv\public\images\logo.png`

### Step 4: Verify

1. The file path should be exactly:
   ```
   d:\New folder\skyglass-iptv\public\images\logo.png
   ```

2. If using the dev server, it will hot-reload automatically
3. If not, restart: `npm run dev`

---

## Alternative: Use SVG (Better Quality)

If you have an SVG version of your logo:

1. Save as `logo.svg` instead
2. Update `components/Navbar.tsx` line 31:
   ```tsx
   // Change from:
   src="/images/logo.png"
   
   // To:
   src="/images/logo.svg"
   ```

**Benefits of SVG:**
- Scales perfectly at any size
- Smaller file size
- Crisp on all displays
- Can change colors with CSS

---

## Logo Specifications

### Current Implementation

The navbar expects:
- **Height**: 32px mobile, 40px desktop
- **Width**: Auto (maintains aspect ratio)
- **Alt text**: "Sky Glass IPTV"
- **Priority**: Yes (loads immediately, no lazy loading)

### Recommended Logo Dimensions

Based on the navbar design:

| Screen Size | Logo Height | Logo Width (5:1 ratio) |
|-------------|-------------|------------------------|
| Mobile | 32px | ~160px |
| Tablet | 36px | ~180px |
| Desktop | 40px | ~200px |

**Source file should be:**
- 400px × 80px (saved at 2x for retina)
- Or 800px × 160px (even better for retina)

---

## Troubleshooting

### Logo not appearing?

1. **Check file path exactly:**
   ```
   public/images/logo.png
   ```
   (Not `public/logo.png` or `images/logo.png`)

2. **Check file name exactly:**
   - Must be lowercase: `logo.png`
   - Not `Logo.png` or `LOGO.PNG`

3. **Check file exists:**
   ```bash
   cd "d:\New folder\skyglass-iptv"
   dir public\images\logo.png
   ```

4. **Clear browser cache:**
   - Hard refresh: Ctrl + Shift + R (Windows)
   - Or open in incognito mode

5. **Restart dev server:**
   ```bash
   # Stop with Ctrl+C
   npm run dev
   ```

### Logo looks blurry?

- Save at 2x resolution (800×160px)
- Use PNG format
- Or use SVG for perfect sharpness

### Logo too small/large?

The logo auto-sizes based on its aspect ratio. If you need to adjust:

**Edit `components/Navbar.tsx` line 30-31:**
```tsx
// Current:
width={200}
height={40}

// Make larger:
width={240}
height={48}

// Make smaller:
width={160}
height={32}
```

---

## What's Already Done

✅ Navbar component updated to use logo image  
✅ Image optimization configured (Next.js)  
✅ Responsive sizing implemented  
✅ Alt text added for accessibility  
✅ Priority loading enabled  
✅ Hover effect ready  

**All you need to do:** Add the file!

---

## Expected Result

Once you add `public/images/logo.png`:

### Desktop View
```
╔═══════════════════════════════════════════╗
║  [Logo Image]      Plans Features FAQ  🌙 ║
╚═══════════════════════════════════════════╝
```

### Mobile View
```
╔═══════════════════════╗
║  [Logo]          🌙   ║
╚═══════════════════════╝
```

The logo will:
- Display at correct size
- Scale on different devices
- Maintain aspect ratio
- Load immediately (priority)
- Look crisp on retina displays

---

## Need Help?

If logo still not showing:
1. Check browser console for errors (F12)
2. Verify file path in Network tab
3. Ensure file isn't corrupted (open it in image viewer)
4. Try a different image format (PNG → JPG or vice versa)
5. Check file permissions (should be readable)

---

**TL;DR:** Save your logo as `public/images/logo.png` and reload. Done!
