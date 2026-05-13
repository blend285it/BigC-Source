import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

export default defineConfig(({ mode }) => {
  return {
    plugins: [react()],
    server: {
      proxy: {
        "/api": {
          target: "http://192.168.202.122:1891/api",
          // target: "http://192.168.50.160:1891/api",
          changeOrigin: true,
          rewrite: (path) => path.replace(/\/api\//, ""),
        },
      },
    },
  };
});
