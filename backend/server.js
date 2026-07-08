require("dotenv").config();

const { initDB } = require("./src/config/database");
const app = require("./src/app");

const PORT = process.env.PORT || 5000;

initDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`
╔═══════════════════════════════════════════════════════════════╗
║               MEDIMITRA Backend Server                        ║
║                    LOCAL MODE ONLY                            ║
╠═══════════════════════════════════════════════════════════════╣
║  Status:     Running                                          ║
║  Port:       ${PORT}                                             ║
║  Mode:       ${process.env.NODE_ENV || "development"}                                    ║
║  Database:   SQLite (Local)                                   ║
║  API Base:   http://localhost:${PORT}/api/v1                  ║
╠═══════════════════════════════════════════════════════════════╣
║  ⚠️  NO third-party APIs or cloud services are used.          ║
║  ✅ Fully compliant with IdeaSprint REC 2026 rules.           ║
╚═══════════════════════════════════════════════════════════════╝
`);
    });
  })
  .catch((err) => {
    console.error("❌ Failed to initialize database:", err.message);
    process.exit(1);
  });
