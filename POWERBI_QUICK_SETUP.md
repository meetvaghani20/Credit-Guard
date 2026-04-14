# Power BI Dashboard - Quick Setup Guide (ઝડપી સેટઅપ)

## Step 1: Power BI Desktop માં Dashboard Publish કરો

1. **Power BI Desktop** open કરો
2. તમારું **bank loan dashboard.pbix** file open કરો
3. Top ribbon માં **Publish** button click કરો
4. Workspace select કરો (અથવા નવું બનાવો)
5. Publish complete થાય ત્યાં સુધી wait કરો ✅

## Step 2: Power BI Service માંથી Embed URL મેળવો

1. Browser માં [Power BI Service](https://app.powerbi.com) open કરો
2. તમારા workspace માં જાઓ
3. તમારા **dashboard** ને find કરો
4. Dashboard ની બાજુમાં **...** (three dots) click કરો
5. **Embed** → **Website or portal** select કરો
6. Dialog box માં **Embed URL** copy કરો

**Example URL format:**
```
https://app.powerbi.com/view?r=ABC123XYZ...
```

## Step 3: .env File માં URL Add કરો

1. તમારા project root folder માં `.env` file બનાવો (જો ન હોય તો)
2. આ line add કરો:

```env
VITE_POWERBI_EMBED_URL=https://app.powerbi.com/view?r=YOUR_COPIED_URL_HERE
```

**Important:** `YOUR_COPIED_URL_HERE` ની જગ્યાએ તમે copy કરેલું actual URL paste કરો!

## Step 4: Server Restart કરો

Terminal માં:

```bash
npm run dev
```

## Step 5: Dashboard જુઓ

1. Browser માં `http://localhost:8080/dashboard` open કરો
2. તમારું Power BI dashboard ત્યાં display થશે! 🎉

---

## Troubleshooting (સમસ્યા નિવારણ)

### Dashboard નથી દેખાતું?

1. ✅ `.env` file માં URL correctly paste થયું છે?
2. ✅ Server restart કર્યું છે?
3. ✅ Browser console માં કોઈ error છે? (F12 press કરીને જુઓ)
4. ✅ Power BI Service માં dashboard published છે?

### Error Message દેખાય છે?

- જો "Power BI Dashboard Not Configured" message દેખાય, તો `.env` file check કરો
- જો "Failed to load" error આવે, તો embed URL correct છે કે નહીં check કરો

---

## Example .env File

```env
# Power BI Embed URL
VITE_POWERBI_EMBED_URL=https://app.powerbi.com/view?r=eyJrIjoiMjg4YmE3YzAtYzE3Yi00YjY5LWE4NzItYjU5YjY4YjE2YjY2IiwidCI6IjEyMzQ1Ni03ODktQUJDIn0%3D
```

**Note:** આ example URL છે. તમારું actual URL અલગ હશે.

---

## Need Help?

- Detailed guide: `POWERBI_SETUP.md` file જુઓ
- Power BI Documentation: https://docs.microsoft.com/power-bi/


