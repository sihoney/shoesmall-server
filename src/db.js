const mysql = require("mysql2/promise");

const baseConfig = {
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  namedPlaceholders: true,
  timezone: "+09:00",
};

// ✅ SSL (Aiven 등: CA 문자열 직접 첨부)
if (process.env.DB_CA_CERT) {
  // 환경변수에 개행(\n)이 포함된 경우 실제 개행으로 변환
  const caCert = process.env.DB_CA_CERT.replace(/\\n/g, "\n");
  baseConfig.ssl = { ca: caCert };
  console.log("[INFO] SSL 인증서 문자열로 적용됨");
} else {
  console.warn("[WARN] DB_CA_CERT 환경 변수가 비어 있음 (SSL 미적용)");
}

const pool = mysql.createPool(baseConfig);

module.exports = pool;
