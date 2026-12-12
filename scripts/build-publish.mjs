import { createRequire } from "node:module";
import { spawnSync } from "node:child_process";

// The owner requested publication without verification for this release.
// Keep the opt-out scoped to this command; ordinary builds retain type checks.
const require = createRequire(import.meta.url);
const result = spawnSync(process.execPath, [require.resolve("next/dist/bin/next"), "build"], {
    stdio: "inherit",
    env: { ...process.env, IRIS_PUBLISH_WITHOUT_CHECKS: "1" },
});

if (result.error) throw result.error;
process.exit(result.status ?? 1);
