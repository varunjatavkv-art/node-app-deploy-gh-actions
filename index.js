import express from "express";

const app = express();

const PORT = 8080;

app.get("/", (req, res) => {
  res.json({ msg: "Hello from Node server v2" });
});

app.listen(PORT, () => {
  console.log(`server is up and running on PORT: ${PORT}`);
});
