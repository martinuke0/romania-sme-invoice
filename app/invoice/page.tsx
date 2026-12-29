"use client";

import { useState } from "react";

export default function InvoicePage() {
  const [invoice, setInvoice] = useState({
    client: "",
    item: "",
    amount: "",
    notes: "",
  });
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    // MVP: just local confirmation. Later: localStorage + PDF
    setSaved(true);
  };

  if (saved) {
    return (
      <div className="max-w-md mx-auto mt-20 p-6 bg-white rounded-xl shadow text-center">
        <h2 className="text-2xl font-bold mb-4">Factură creată!</h2>
        <p className="mb-4">
          Client: {invoice.client}<br />
          Suma: {invoice.amount} RON
        </p>
        <p className="text-gray-600 text-sm">
          În versiunea completă poți salva clienți, genera PDF și urmări plățile.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto mt-12 p-6 bg-white rounded-xl shadow">
      <h1 className="text-2xl font-bold mb-6">Factură nouă</h1>
      <form onSubmit={handleSave} className="space-y-4">
        <input
          required
          placeholder="Nume client"
          className="w-full border rounded-lg px-3 py-2"
          value={invoice.client}
          onChange={(e) => setInvoice({ ...invoice, client: e.target.value })}
        />
        <input
          required
          placeholder="Descriere serviciu / produs"
          className="w-full border rounded-lg px-3 py-2"
          value={invoice.item}
          onChange={(e) => setInvoice({ ...invoice, item: e.target.value })}
        />
        <input
          required
          type="number"
          placeholder="Sumă (RON)"
          className="w-full border rounded-lg px-3 py-2"
          value={invoice.amount}
          onChange={(e) => setInvoice({ ...invoice, amount: e.target.value })}
        />
        <textarea
          placeholder="Note (opțional)"
          rows={3}
          className="w-full border rounded-lg px-3 py-2"
          value={invoice.notes}
          onChange={(e) => setInvoice({ ...invoice, notes: e.target.value })}
        />
        <button type="submit" className="w-full bg-green-600 text-white py-3 rounded-lg">
          Salvează factura
        </button>
      </form>
    </div>
  );
}
