const express = require("express");
const app = express();
app.use(express.json());

app.use("/", require("./routes/public")); // Tasks 1-5
app.use("/", require("./routes/auth")); // Tasks 6-9

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
