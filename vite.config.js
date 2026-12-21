import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
    root: "public",
    publicDir: false,
    plugins: [
        tailwindcss(),
        {
            name: "page-principale",
            configureServer(server) {
                server.middlewares.use((req, _res, next) => {
                    if (req.url === "/") req.url = "/html/main.html";
                    next();
                });
            },
        },
    ],
    server: {
        port: 5173,
        proxy: {
            "/api": "http://127.0.0.1:3000",
        },
    },
    build: {
        outDir: "../dist",
        emptyOutDir: true,
        rollupOptions: {
            input: {
                main: "html/main.html",
                list: "html/list.html",
                form: "html/form.html",
            },
        },
    },
});
