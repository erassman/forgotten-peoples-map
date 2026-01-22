# Forgotten Indigenous Peoples of MENA

An interactive map showcasing indigenous and minority peoples of the Middle East and North Africa region.

## Deploying to Netlify

### Option 1: Drag & Drop (Easiest)
1. Run `npm install` then `npm run build` locally
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag the `dist` folder onto the page
4. Your site is live!

### Option 2: Connect to Git Repository
1. Push this folder to a GitHub/GitLab/Bitbucket repository
2. Log into [Netlify](https://app.netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect your repository
5. Netlify will auto-detect the build settings from `netlify.toml`
6. Click "Deploy site"

### Option 3: Netlify CLI
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy (from project root)
npm run build
netlify deploy --prod --dir=dist
```

## Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
forgotten-peoples-app/
├── index.html          # Entry HTML
├── netlify.toml        # Netlify configuration
├── package.json        # Dependencies & scripts
├── vite.config.js      # Vite build config
├── public/
│   └── favicon.svg     # Site favicon
└── src/
    ├── main.jsx        # React entry point
    └── App.jsx         # Main application component
```
