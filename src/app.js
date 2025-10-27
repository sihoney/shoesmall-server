require("dotenv").config();
const express = require("express");
const cors = require("cors");
const pool = require("./db"); // ✅ Aiven DB 연결 가져오기

const app = express();
app.use(cors());
app.use(express.json());

// DB 연결 테스트용 라우트
app.get("/api/health", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT NOW() AS now");
    res.json({ ok: true, now: rows[0].now });
  } catch (err) {
    console.error("[DB ERROR]", err);
    res.status(500).json({ ok: false, error: "DB connection failed" });
  }
});

// app.get("/api/health", (req, res) => res.json({ ok: true }));

// 다른 라우트 연결 (예: products, stores)
const productsRouter = require("./routes/products");
const storesRouter = require("./routes/stores");
// 라우트 마운트
app.use("/api/products", productsRouter);
app.use("/api/stores", storesRouter);

// 에러 핸들러
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Internal Server Error" });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});
