// Vercel Ignored Build Step: only allow production builds from main.
// Vercel convention: exit 0 = skip build; exit 1 = continue build.
const branch = process.env.VERCEL_GIT_COMMIT_REF || "";
if (branch === "main") {
  console.log("main branch detected: continue with production deployment.");
  process.exit(1);
}
console.log(`Skipping deployment for branch "${branch || "unknown"}"; only main is deployable.`);
process.exit(0);
