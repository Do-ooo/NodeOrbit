// Global compile-time constants injected by Vite (see vite.config.ts `define`).
declare const __APP_VERSION__: string;

// Static asset imports (Vite resolves these to emitted URLs at build time).
declare module "*.png" {
  const src: string;
  export default src;
}
