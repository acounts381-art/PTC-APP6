# DR BILLS APP - APK banane ka tareeqa

1. GitHub par naya repository banayen (New repository).
2. Is zip ki saari files (src, scripts, .github, package.json, capacitor.config.json, .gitignore) repository mein upload karen.
3. GitHub par Actions tab kholen, "Build APK" chunen, "Run workflow" dabayein (push par apne aap bhi chalta hai).
4. 5-8 minute baad run mein neeche "Artifacts" mein "dr-bills-app-apk" download karen, zip kholen, andar app-debug.apk hai.
5. APK phone mein install karen. Pehli dafa print par Bluetooth printer chunen; uske baad dobara nahi poochega.

Notes:
- DATA SAFE RAKHNE KE LIYE: nayi APK ko purani app ke upar install karen, app uninstall na karen. Har build signing/drbills.keystore se sign hoti hai (is file ko repository mein rehne den, delete na karen), is liye nayi APK purani ke upar update ho jati hai aur outlet list, DR list aur bills khatam nahi hote.
- Uninstall ya "Clear data" karne par phone ka data chala jata hai. Outlet list ki Excel file sambhal kar rakhen.
- Customer list (2242 outlets) aur Rate List (32 brands) app ke andar pehle se bani hui hain. Setup mein nayi file upload karne par purani list hat kar nayi list aa jati hai.
- Login DR List ke DR ID aur Password se hota hai. Super admin ID se login par Setup mein DR List nazar aati hai.
- Printer Bluetooth LE (BLE) hona chahiye. Aam classic Bluetooth printer is plugin se connect nahi hota.
- Bills (Paid/Pending/History, discount, outlet) SQLite database mein save hote hain. Brands, rates, outlets aur DR list phone ke storage mein hain. Bill save na ho to screen par laal error aur fix likha aata hai.
- Page mein tabdeeli ke liye src/index.html badlen aur repository mein update karen, APK dobara ban jayegi.
