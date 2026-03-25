const express = require("express");
const app = express();

app.get("/log", (req, res) => {
  const { key, data, url, ls } = req.query;

  console.log("--- Incoming ---");

  if (url) console.log("[URL ]", url);
  if (key) console.log("[KEY ]", key);
  if (data) console.log("[DATA]", data);

  if (ls) {
    try {
      const parsed = JSON.parse(ls);
      console.log("[LOCALSTORAGE]");
      console.log(parsed);
    } catch {
      console.log("[LOCALSTORAGE RAW]", ls);
    }
  }

  console.log("----------------\n");

  res.send("ok");
});

app.listen(3000, "0.0.0.0", () => {
  console.log("Listening on http://0.0.0.0:3000");
});

