
# Aurora Effect

Small demo showing a Aurora-style background  React + TypeScript and Motion 



- **`useMotionValue(initial)`**: creates an animatable value (here used for the color). It stores a reactive value that Motion One can animate efficiently.
- **`useMotionTemplate`**: builds CSS strings that react to motion values (used to create `backgroundImage`, `border`, and `boxShadow` styles that update as the color animates).
- **`animate(target, keyframes, options)`** (from `motion`): performs the color animation. In `Hero.tsx` it animates the motion value through an array of colors with easing, duration, and infinite repeat.

How these pieces work together:
- A `useMotionValue` holds the current color. `animate` updates that value over time.
- `useMotionTemplate` interpolates the motion value into CSS strings (gradient, border, shadow). Because these templates depend on a motion value, they update smoothly as the value changes.
- `motion` components apply those styles and provide interactive props (`whileHover`, `whileTap`) for responsive micro-interactions.

## Run locally

- Install dependencies:

```powershell
npm install
```

- Run dev server:

```powershell
npm run dev
```


## Deploying to GitHub Pages (Vite + React)

This is a simple, reliable approach using the `gh-pages` package.

1. Install `gh-pages` (you already ran this):

```powershell
npm i -D gh-pages
```

2. Add/update scripts in `package.json`:

```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

3. Configure Vite `base` for a project site (if deploying to `https://<username>.github.io/<repo>/`). Edit `vite.config.ts` and set `base` to your repo name, for example:

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/Aurora-Effect-/',
  plugins: [react()],
})
```

If you're deploying to a user/organization page (`https://<username>.github.io`) then leave `base` as `/`.

4. Deploy (PowerShell):

```powershell
npm run deploy
```

- Ensure your repository is pushed to GitHub and that `gh-pages` has permission to create the `gh-pages` branch.
- After `npm run deploy`, GitHub Pages should serve your site from the `gh-pages` branch (Settings → Pages may require enabling the branch or selecting the folder `/(root)`).
