"use client";

import { useState } from "react";

const FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdjr-Ie_jiyZlmZRhlNk53Y24y4wFplGgwtgQ1FUyfn6oaPVQ/formResponse";

export default function Page() {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (loading) return;

    const form = e.currentTarget;
    const data = new FormData(form);

    // ambil data untuk validasi
    const tanggal = data.get("entry.1686368342");
    const jenis = data.get("entry.1986213608");
    const kategori = data.get("entry.1948144861");
    const nominal = data.get("entry.178520860");

    // VALIDASI
    if (!tanggal || !jenis || !kategori || !nominal) {
      alert("Tanggal, jenis, kategori, dan nominal wajib diisi");
      return;
    }

    if (isNaN(Number(nominal)) || Number(nominal) <= 0) {
      alert("Nominal harus berupa angka lebih dari 0");
      return;
    }

    try {
      setLoading(true);

      await fetch(FORM_URL, {
        method: "POST",
        body: data,
        mode: "no-cors", // WAJIB untuk Google Form
      });

      alert("Data berhasil disimpan");
      form.reset();
    } catch (err) {
      alert("Gagal menyimpan data");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ maxWidth: 480, margin: "0 auto", padding: 16 }}>
      <h2>Catatan Keuangan</h2>

      <form onSubmit={handleSubmit}>
        {/* Tanggal */}
        <label>Tanggal</label>
        <input
          type="date"
          name="entry.1686368342"
          required
        />

        {/* Jenis */}
        <label>Jenis</label>
        <select name="entry.1986213608" required>
          <option value="">Pilih</option>
          <option value="Masuk">MASUK</option>
          <option value="Keluar">KELUAR</option>
        </select>

        {/* Kategori */}
        <label>Kategori</label>
        <input
          type="text"
          name="entry.1948144861"
          placeholder="Contoh: Makan, Transport"
          required
        />

        {/* Nominal */}
        <label>Nominal</label>
        <input
          type="number"
          name="entry.178520860"
          min="1"
          inputMode="numeric"
          placeholder="Contoh: 50000"
          required
        />

        {/* Catatan */}
        <label>Catatan (opsional)</label>
        <textarea
          name="entry.1561872541"
          placeholder="Keterangan tambahan"
        />

        <button type="submit" disabled={loading}>
          {loading ? "Menyimpan..." : "Simpan"}
        </button>
      </form>

      <style jsx>{`
        form {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        input,
        select,
        textarea,
        button {
          padding: 10px;
          font-size: 16px;
        }
        button {
          background: #2563eb;
          color: white;
          border: none;
          border-radius: 6px;
        }
      `}</style>
    </main>
  );
}
