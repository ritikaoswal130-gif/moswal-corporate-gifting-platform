import app from "./app.js";
import { env } from "./config/env.js";

const PORT = Number(env.PORT);

app.listen(PORT, () => {
  console.log("--------------------------------");
  console.log("M OSWAL Backend Started");
  console.log(`Server running on http://localhost:${PORT}`);
  console.log("--------------------------------");
});