import "dotenv/config";
import { connectDatabase } from "./config/database.js";
import { app } from "./app.js";

const port = Number(process.env.PORT ?? 4000);

try {
  await connectDatabase();
  app.listen(port, () => {
    console.log(`API do ISPOTEC disponível em http://localhost:${port}`);
  });
} catch (error) {
  console.error("Não foi possível iniciar a API:", error);
  process.exitCode = 1;
}
