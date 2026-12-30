// Pemeriksaan sebelum rilis.
// node scripts/check-release.mjs          -> mode prototipe
// node scripts/check-release.mjs --rilis  -> mode rilis penuh (20 level, sampul asli, remote semuaide)
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join, extname } from "node:path";
import { execSync } from "node:child_process";

const strict = process.argv.includes("--rilis");
const errors = [], warns = [];
// Nama situs terlarang (ATURAN-WAJIB.md §3) disimpan sebagai kode karakter agar tidak tertulis di sini.
const banned = String.fromCharCode(102,49,53,108,105,98,114,97,114,121);
const RULE_FILE = join("docs", "paket", "ATURAN-WAJIB.md");
const walk = (d, out = []) => { for (const f of readdirSync(d)) { if (["node_modules", ".git"].includes(f)) continue; const p = join(d, f); statSync(p).isDirectory() ? walk(p, out) : out.push(p); } return out; };

if (!existsSync("dist/index.html")) { console.error("dist belum ada. Jalankan npm run build."); process.exit(1); }
for (const r of ["robots.txt", "public/robots.txt", "dist/robots.txt"]) {
  if (!existsSync(r)) { errors.push(r + " tidak ada"); continue; }
  const t = readFileSync(r, "utf8");
  if (!/User-agent:\s*\*/i.test(t) || !/Disallow:\s*\/\s*$/im.test(t)) errors.push(r + " isinya salah");
}
if (!existsSync("dist/404.html")) errors.push("dist/404.html tidak ada");
const files = walk(".");
let html = 0;
for (const f of files) {
  const ext = extname(f).toLowerCase();
  if (f.toLowerCase().includes(banned)) errors.push("Nama file memuat situs terlarang: " + f);
  if ([".jpg", ".jpeg", ".png", ".webp", ".woff", ".woff2", ".glb"].includes(ext)) continue;
  const t = readFileSync(f, "utf8");
  if (ext === ".html") {
    html++;
    if (!/<meta\s+name="robots"\s+content="noindex,\s*nofollow"\s*\/?>/i.test(t)) errors.push(f + " tanpa meta noindex, nofollow");
  }
  // Satu-satunya pengecualian: dokumen aturan asli yang mendefinisikan larangan itu.
  if (f !== RULE_FILE && t.toLowerCase().includes(banned)) errors.push(f + " memuat situs terlarang");
}
let remotes = "";
try { remotes = execSync("git remote -v", { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim(); } catch { /* bukan repo */ }
if (remotes) { for (const l of remotes.split("\n")) if (!/github\.com[:/]semuaide\//i.test(l)) errors.push("Remote bukan milik semuaide: " + l); }
else (strict ? errors : warns).push("Belum ada remote Git (prototipe lokal).");

const levels = JSON.parse(readFileSync("src/data/levels.json", "utf8")).levels;
const books = JSON.parse(readFileSync("src/data/books.json", "utf8"));
const covers = readdirSync("public/assets/covers");
const missing = books.filter((b) => !(b.cover && existsSync(join("public", b.cover))) && !covers.some((c) => c.replace(/\.(webp|jpe?g|png)$/i, "") === b.id));
const soft = strict ? errors : warns;
if (levels.length < 20) soft.push(`Baru ${levels.length} dari 20 level.`);
if (missing.length) soft.push(`${missing.length} sampul asli belum terpasang.`);
const short = books.filter((b) => b.summary.join(" ").split(/\s+/).filter((w) => w && w !== "##").length < 800);
if (short.length) soft.push(`${short.length} ringkasan buku kurang dari ±4 menit.`);
warns.push("Publikasi tetap menunggu persetujuan jelas dari pemilik.");

console.log(`Diperiksa: ${files.length} file, ${html} halaman HTML.`);
warns.forEach((w) => console.log("CATATAN: " + w));
errors.forEach((e) => console.error("GAGAL: " + e));
console.log(errors.length ? "Pemeriksaan gagal." : "Pemeriksaan lolos.");
process.exit(errors.length ? 1 : 0);
