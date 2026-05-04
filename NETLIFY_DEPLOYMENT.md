# Netlify Deployment Guide

## Important: Site Naming

When deploying this student project to Netlify, **do not use "Coinbase" in the site name or domain**. This is important to avoid any trademark or brand association issues with the official Coinbase service.

### Recommended Site Names:
- `crypto-app`
- `student-crypto-app`
- `crypto-trading-demo`
- `blockchain-explorer`
- `crypto-market-dashboard`
- `digital-asset-tracker`

### Netlify Deployment Steps:

1. **Build & Deploy Settings:**
   - Build command: `npm run build` (or `pnpm build`)
   - Publish directory: `dist`

2. **Environment Variables:**
   - No sensitive environment variables should be stored
   - This is a front-end only demonstration

3. **Site Settings:**
   - Site name: Choose a neutral name (e.g., `crypto-trading-demo`)
   - Domain: Use your Netlify subdomain or custom domain without "Coinbase"

4. **Important Disclaimers to Add:**
   - A banner at the top of the site (already implemented)
   - A footer disclaimer (already implemented)
   - Warnings on login/signup pages (already implemented)

### Example Netlify Site URL:
❌ NOT GOOD: `https://coinbase-clone.netlify.app`
❌ NOT GOOD: `https://my-coinbase-demo.netlify.app`

✅ GOOD: `https://crypto-app.netlify.app`
✅ GOOD: `https://student-crypto-dashboard.netlify.app`
✅ GOOD: `https://blockchain-market-explorer.netlify.app`

### Post-Deployment Verification:

After deployment, verify that:
1. The demo banner is visible at the top of every page
2. The footer disclaimer is displayed
3. Login and signup pages show the warning messages
4. The site URL does not include "Coinbase"
5. All links to the official Coinbase service direct to `https://www.coinbase.com`

## Additional Recommendations:

- Add a clear `README.md` mentioning this is a student project
- Include attribution if using any third-party assets
- Never use this for actual cryptocurrency transactions
- Keep the educational purpose clear in all communications
- Consider adding a "Disclaimer" page with full legal language

---

For questions about deploying student projects responsibly, refer to your institution's guidelines and consider consulting with academic advisors or legal resources.
