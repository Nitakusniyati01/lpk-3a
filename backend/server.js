
const express = require("express");

const app = express();
const PORT = 3000;

// Middleware untuk membaca JSON
app.use(express.json());

// Data sementara
let items = [
  {
    id: 1,
    nama: "Mouse",
    harga: 100000
  },
  {
    id: 2,
    nama: "Monitor",
    harga: 1500000
  }
];

// GET: Menampilkan semua data
app.get("/api/items", (req, res) => {
  res.json(items);
});

// GET: Menampilkan data berdasarkan ID
app.get("/api/items/:id", (req, res) => {
  const id = Number(req.params.id);

  const item = items.find((i) => i.id === id);

  if (!item) {
    return res.status(404).json({
      message: "Data tidak ditemukan"
    });
  }

  res.json(item);
});

// POST: Menambahkan data baru
app.post("/api/items", (req, res) => {
  const { nama, harga } = req.body;

  if (
    typeof nama !== "string" ||
    !nama.trim() ||
    typeof harga !== "number" ||
    !Number.isFinite(harga) ||
    harga < 0
  ) {
    return res.status(400).json({
      message: "Nama dan harga harus diisi dengan benar"
    });
  }

  const newItem = {
    id: items.length
      ? Math.max(...items.map((i) => i.id)) + 1
      : 1,
    nama: nama.trim(),
    harga
  };

  items.push(newItem);

  res.status(201).json({
    message: "Data berhasil ditambahkan",
    data: newItem
  });
});

// Menjalankan server
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
