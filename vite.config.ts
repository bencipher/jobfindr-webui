import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "JOBFINDR_LOCAL_API_PORT");
  const port = Number(env.JOBFINDR_LOCAL_API_PORT || 8101);
  if (!Number.isInteger(port) || port < 1 || port > 65535 || port === 3001) {
    throw new Error("Invalid local API port");
  }
  return {
    plugins: [react()],
    server: {
      port: 3001,
      strictPort: true,
      proxy: { "/api": { target: "http://127.0.0.1:" + port } },
    },
  };
});
