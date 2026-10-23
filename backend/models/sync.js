import connection from "./db.js";
import "./article.js";
import "./user.js";

try {
  await connection.sync();
  console.log("Tables créées ou déjà présentes");
} catch (error) {
  console.error("Erreur de création des tables :", error);
  process.exitCode = 1;
} finally {
  await connection.close();
}