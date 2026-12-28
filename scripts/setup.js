import { writeFileSync, existsSync } from "node:fs";
import { randomBytes } from "node:crypto";
if (!existsSync(".dev.vars")) {
  writeFileSync(
    ".dev.vars",
    "ADMIN_PASSWORD=" + randomBytes(24).toString("hex") + "\n",
    { flag: "wx", mode: 0o600 },
  );
  console.log("Local admin password saved in .dev.vars. Keep it private.");
}
