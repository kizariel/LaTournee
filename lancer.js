const { spawn, spawnSync } = require("child_process");
const path = require("path");

// API Express et pages Vite. Ctrl+C arrête les deux un seul script 2 serveurs.
const enfants = [];
let arret = false;

function lancer(nom, script, args) {
    const enfant = spawn(process.execPath, [script, ...args], {
        cwd: __dirname,
        stdio: ["ignore", "pipe", "pipe"],
        windowsHide: true,
    });

    const prefixe = "[" + nom + "] ";
    brancher(enfant.stdout, process.stdout, prefixe);
    brancher(enfant.stderr, process.stderr, prefixe);

    enfant.on("exit", () => {
        if (!arret) stopper();
    });

    enfants.push(enfant);
}

function brancher(flux, sortie, prefixe) {
    if (!flux) return;
    let reste = "";
    flux.on("data", (morceau) => {
        reste += morceau.toString();
        const lignes = reste.split(/\r?\n/);
        reste = lignes.pop();
        for (const ligne of lignes) {
            sortie.write(prefixe + ligne + "\n");
        }
    });
}

function stopper() {
    if (arret) return;
    arret = true;

    for (const enfant of enfants) {
        if (!enfant.pid) continue;
        if (process.platform === "win32") {
            spawnSync("taskkill", ["/pid", String(enfant.pid), "/t", "/f"], {
                stdio: "ignore",
                windowsHide: true,
            });
        } else {
            enfant.kill("SIGTERM");
        }
    }

    process.exit(0);
}

process.on("SIGINT", stopper);
process.on("SIGTERM", stopper);

lancer("api", "server.js", []);
lancer("web", path.join("node_modules", "vite", "bin", "vite.js"), []);
