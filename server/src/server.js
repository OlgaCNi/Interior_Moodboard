import "dotenv/config";
import app from "./app.js";

import { purgeExpiredTrash } from "./services/projectService.js";

const PORT = process.env.PORT || 3000;
const ONE_DAY_MS = 24 * 60 * 60 * 1000;

async function runTrashCleanup() {
  try {
    const count = await purgeExpiredTrash();
    if (count) console.log(`Trash cleanup: removed ${count} project(s)`);
  } catch (error) {
    console.error("Trash cleanup failed:", error);
  }
}

// once on startup, then daily
runTrashCleanup();
setInterval(runTrashCleanup, ONE_DAY_MS);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
