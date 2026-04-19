import { useState, useRef, useEffect } from "react";

const SELLER = {
  name: "BL BIORICH LIFESCIENCES PVT.LTD.",
  address: "KIARDA, TEHSIL- PAONTA SAHIB, DISTT.- SIRMOUR H.P- 173021",
  fassai: "10921999000051",
  email: "biorichlifesciences@gmail.com",
  gstin: "02AAKCB1957C1Z3",
  state: "Himachal Pradesh",
  code: "02",
  udyam: "UDYAM-HP-10-0013855 (Micro/Mfgr)",
  bank: {
    holder: "BL BIORICH LIFESCIENCES PRIVATE LIMITED",
    name: "AXIS BANK LTD.",
    account: "921020052826438",
    ifsc: "UTIB0002901",
    branch: "PAONTA SAHIB",
  },
};

function numberToWords(amount) {
  const ones = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven",
    "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen",
    "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
  const tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
  if (amount === 0) return "Zero";
  const num = Math.round(amount);
  const convert = (n) => {
    if (n === 0) return "";
    if (n < 20) return ones[n] + " ";
    if (n < 100) return tens[Math.floor(n / 10)] + " " + (n % 10 ? ones[n % 10] + " " : "");
    return ones[Math.floor(n / 100)] + " Hundred " + convert(n % 100);
  };
  let n = num, words = "";
  const crore = Math.floor(n / 10000000); n %= 10000000;
  const lakh = Math.floor(n / 100000); n %= 100000;
  const thousand = Math.floor(n / 1000); n %= 1000;
  if (crore) words += convert(crore) + "Crore ";
  if (lakh) words += convert(lakh) + "Lakh ";
  if (thousand) words += convert(thousand) + "Thousand ";
  if (n) words += convert(n);
  return words.trim();
}

const emptyItem = () => ({
  id: Date.now() + Math.random(),
  boxes: "", description: "", batch: "", mfgDt: "",
  expiry: "18 Months", mrp: "", hsn: "3004", gst: "5",
  quantity: "", rate: "", per: "PCS",
});

// ── PDF-identical Bill Preview ──────────────────────────────────────────────
function BillPreview({ meta, buyer, items, printRef }) {
  const calcAmt = (item) => (parseFloat(item.quantity) || 0) * (parseFloat(item.rate) || 0);
  const subtotal = items.reduce((s, i) => s + calcAmt(i), 0);
  const gstRate  = parseFloat(items[0]?.gst) || 5;
  const gstAmt   = subtotal * gstRate / 100;
  const total    = subtotal + gstAmt;
  const totalQty = items.reduce((s, i) => s + (parseFloat(i.quantity) || 0), 0);
  const fmt      = (n, d = 2) => (n || 0).toLocaleString("en-IN", { minimumFractionDigits: d });
  const B        = "1px solid #000";

  return (
    <div ref={printRef} style={{
      fontFamily: "Arial, Helvetica, sans-serif", fontSize: "9pt", color: "#000",
      border: "2px solid #000", width: "100%", maxWidth: 780, margin: "0 auto", background: "#fff",
    }}>

      {/* ── HEADER ─────────────────────────────────────────────────── */}
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <tbody><tr>
          <td style={{ border: B, width: 88, textAlign: "center", verticalAlign: "middle", padding: 6 }}>
            <svg width="72" height="72" viewBox="0 0 72 72">
              <circle cx="36" cy="36" r="34" fill="#fff" stroke="#1a5c2a" strokeWidth="3"/>
              <circle cx="36" cy="36" r="27" fill="#fff" stroke="#1a5c2a" strokeWidth="1"/>
              <ellipse cx="33" cy="30" rx="10" ry="17" fill="#1a5c2a" transform="rotate(-18,33,30)" opacity="0.9"/>
              <ellipse cx="39" cy="30" rx="10" ry="17" fill="#2d8a4a" transform="rotate(18,39,30)" opacity="0.8"/>
              <circle cx="36" cy="42" r="3" fill="#1a5c2a"/>
              <text x="36" y="58" textAnchor="middle" fontSize="6" fontWeight="bold" fill="#1a5c2a" fontFamily="Arial">BL BIORICH</text>
            </svg>
          </td>
          <td style={{ border: B, textAlign: "center", verticalAlign: "middle", padding: "5px 10px" }}>
            <div style={{ fontSize: "8pt", fontWeight: "bold", letterSpacing: 1 }}>Tax Invoice</div>
            <div style={{ fontSize: "20pt", fontWeight: "bold", letterSpacing: 0.5, lineHeight: 1.2 }}>{SELLER.name}</div>
            <div style={{ fontSize: "7.5pt", marginTop: 2 }}>{SELLER.address}, FASSI.NO:- {SELLER.fassai},</div>
            <div style={{ fontSize: "7.5pt" }}>E-Mail:{SELLER.email}</div>
            <div style={{ fontSize: "7.5pt" }}>GSTIN/UIN:{SELLER.gstin}, State Name:{SELLER.state}, Code:{SELLER.code},</div>
            <div style={{ fontSize: "7.5pt" }}>UDYAM : {SELLER.udyam}</div>
          </td>
        </tr></tbody>
      </table>

      {/* ── BUYER + INVOICE META ───────────────────────────────────── */}
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <tbody><tr>
          <td style={{ border: B, width: "55%", verticalAlign: "top", padding: "5px 7px" }}>
            <div style={{ fontSize: "7.5pt" }}>Buyer (Bill to)</div>
            <div style={{ fontWeight: "bold", fontSize: "10.5pt", margin: "1px 0" }}>{buyer.name || "BUYER NAME"}</div>
            <div style={{ fontSize: "8pt" }}>DL.NO:-{buyer.dlNo || "--"}, {buyer.address || "Address"}</div>
            <div style={{ fontSize: "8pt" }}>GSTIN/UIN : {buyer.gstin || "--"}</div>
            <div style={{ fontSize: "8pt" }}>State Name : {buyer.state || "--"}, Code : {buyer.code || "--"}</div>
            <div style={{ fontSize: "8pt" }}>Place of Supply : {buyer.state || "--"}</div>
          </td>
          <td style={{ border: B, verticalAlign: "top", padding: 0 }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <tbody>
                {[
                  [["Invoice No.", meta.invoiceNo || "--"], ["Dated", meta.dated || "--"]],
                  [["Delivery Note", ""], ["Delivery Note Date", ""]],
                  [["Destination", meta.destination || "--"], ["Dispatch Doc No.", meta.invoiceNo || "--"]],
                  [["Other References", `Total No of Box = ${meta.totalBoxes || "0"} Boxes`], ["Dispatched through", meta.transport || "--"]],
                  [["Reference No. & Date.", ""], ["Mode/Terms of Payment", ""]],
                ].map((row, ri) => (
                  <tr key={ri}>
                    {row.map(([lbl, val], ci) => (
                      <td key={ci} style={{ border: B, padding: "3px 5px", width: "50%", fontSize: "8pt" }}>
                        <strong>{lbl}</strong><br />{val}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <td colSpan={2} style={{ border: B, padding: "3px 5px", fontSize: "8pt" }}><strong>Terms of Delivery</strong></td>
                </tr>
              </tbody>
            </table>
          </td>
        </tr></tbody>
      </table>

      {/* ── ITEMS TABLE ────────────────────────────────────────────── */}
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f5f5f5" }}>
            {[["Sl\nNo.","4%"],["No. &\nKind of\nPkgs.","6%"],["Description of Goods","34%"],
              ["HSN/\nSAC","7%"],["GST\nRate","6%"],["Quantity","13%"],["Rate","9%"],["per","5%"],["Amount","13%"]
            ].map(([label, w], i) => (
              <th key={i} style={{ border: B, width: w, textAlign: "center", padding: "4px 3px",
                fontSize: "8pt", whiteSpace: "pre-line", verticalAlign: "bottom" }}>{label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {items.map((item, idx) => {
            const qty = parseFloat(item.quantity);
            const rate = parseFloat(item.rate);
            return (
              <tr key={item.id}>
                <td style={{ border: B, textAlign: "center", verticalAlign: "top", padding: "3px 4px" }}>{idx + 1}</td>
                <td style={{ border: B, textAlign: "center", verticalAlign: "top", padding: "3px 4px" }}>{item.boxes}</td>
                <td style={{ border: B, verticalAlign: "top", padding: "3px 5px" }}>
                  <div style={{ fontWeight: "bold" }}>{item.description}</div>
                  <div style={{ fontSize: "7.5pt", fontStyle: "italic", color: "#555", marginTop: 2, lineHeight: 1.5 }}>
                    {item.batch  && <div>Batch : {item.batch}</div>}
                    {item.mfgDt  && <div>Mfg Dt. : {item.mfgDt}</div>}
                    {item.expiry && <div>Expiry : {item.expiry}</div>}
                    {item.mrp    && <div>MRP.RS. {item.mrp}/-</div>}
                  </div>
                </td>
                <td style={{ border: B, textAlign: "center", verticalAlign: "top", padding: "3px 4px" }}>{item.hsn}</td>
                <td style={{ border: B, textAlign: "center", verticalAlign: "top", padding: "3px 4px" }}>{item.gst} %</td>
                <td style={{ border: B, textAlign: "right", verticalAlign: "top", padding: "3px 5px" }}>
                  {qty ? <><div>{fmt(qty)} {item.per}</div><div>{fmt(qty)} {item.per}</div></> : ""}
                </td>
                <td style={{ border: B, textAlign: "right", verticalAlign: "top", padding: "3px 5px" }}>
                  {rate ? fmt(rate) : ""}
                </td>
                <td style={{ border: B, textAlign: "center", verticalAlign: "top", padding: "3px 4px" }}>{item.per}</td>
                <td style={{ border: B, textAlign: "right", verticalAlign: "top", padding: "3px 5px" }}>
                  {calcAmt(item) ? fmt(calcAmt(item)) : ""}
                </td>
              </tr>
            );
          })}

          {/* Subtotal row */}
          <tr>
            <td colSpan={8} style={{ border: B, textAlign: "right", fontWeight: "bold", fontStyle: "italic", padding: "3px 5px" }}>
              Output Igst {gstRate}%
            </td>
            <td style={{ border: B, textAlign: "right", padding: "3px 5px" }}>{fmt(gstAmt)}</td>
          </tr>

          {/* Total row */}
          <tr style={{ fontWeight: "bold" }}>
            <td colSpan={5} style={{ border: B, textAlign: "right", padding: "3px 5px" }}>Total</td>
            <td style={{ border: B, textAlign: "right", padding: "3px 5px" }}>{fmt(totalQty)} PCS</td>
            <td colSpan={2} style={{ border: B, padding: "3px 5px" }}></td>
            <td style={{ border: B, textAlign: "right", padding: "3px 5px" }}>₹ {fmt(total)}</td>
          </tr>
        </tbody>
      </table>

      {/* ── AMOUNT IN WORDS ────────────────────────────────────────── */}
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <tbody><tr>
          <td style={{ border: B, width: "75%", padding: "5px 8px" }}>
            <strong>Amount Chargeable (in words)</strong><br />
            INR {numberToWords(total)} Only
          </td>
          <td style={{ border: B, textAlign: "right", fontStyle: "italic", fontSize: "8pt", padding: "5px 8px" }}>
            E. &amp; O.E
          </td>
        </tr></tbody>
      </table>

      {/* ── TAX BREAKDOWN ──────────────────────────────────────────── */}
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={{ border: B, textAlign: "center", fontSize: "8pt" }} rowSpan={2}>Taxable Value</th>
            <th style={{ border: B, textAlign: "center", fontSize: "8pt" }} colSpan={2}>IGST</th>
            <th style={{ border: B, textAlign: "center", fontSize: "8pt" }} rowSpan={2}>Total Tax Amount</th>
          </tr>
          <tr>
            <th style={{ border: B, textAlign: "center", fontSize: "8pt" }}>Rate</th>
            <th style={{ border: B, textAlign: "center", fontSize: "8pt" }}>Amount</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={{ border: B, textAlign: "right", padding: "3px 5px" }}>{fmt(subtotal)}</td>
            <td style={{ border: B, textAlign: "center", padding: "3px 5px" }}>{gstRate}%</td>
            <td style={{ border: B, textAlign: "right", padding: "3px 5px" }}>{fmt(gstAmt)}</td>
            <td style={{ border: B, textAlign: "right", padding: "3px 5px" }}>{fmt(gstAmt)}</td>
          </tr>
          <tr style={{ fontWeight: "bold" }}>
            <td style={{ border: B, textAlign: "right", padding: "3px 5px" }}>Total : {fmt(subtotal)}</td>
            <td style={{ border: B, padding: "3px 5px" }}></td>
            <td style={{ border: B, textAlign: "right", padding: "3px 5px" }}>{fmt(gstAmt)}</td>
            <td style={{ border: B, textAlign: "right", padding: "3px 5px" }}>{fmt(gstAmt)}</td>
          </tr>
        </tbody>
      </table>

      {/* ── TAX IN WORDS ───────────────────────────────────────────── */}
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <tbody><tr>
          <td style={{ border: B, padding: "5px 8px", fontSize: "8.5pt" }}>
            <strong>Tax Amount (in words) :</strong> INR {numberToWords(gstAmt)} Only
          </td>
        </tr></tbody>
      </table>

      {/* ── FOOTER ─────────────────────────────────────────────────── */}
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <tbody><tr>
          <td style={{ border: B, width: "55%", verticalAlign: "top", padding: "6px 8px" }}>
            <strong>Declaration</strong><br />
            <span style={{ fontSize: "8pt" }}>E.&amp; O.E.<br />
              1. Goods once sold will not be taken back.<br />
              2. Interest @ 18% will be charged if the payment is not made with in the stipulated time.<br />
              3. Subject to "Himachal Pradesh" Jurisdiction only.
            </span>
          </td>
          <td style={{ border: B, verticalAlign: "top", padding: "6px 8px" }}>
            <strong>Company's Bank Details</strong><br />
            <span style={{ fontSize: "8.5pt" }}>
              A/c Holder's Name : {SELLER.bank.holder}<br />
              Bank Name : {SELLER.bank.name}<br />
              A/c No. : {SELLER.bank.account}<br />
              Branch &amp; IFS Code : {SELLER.bank.branch} &amp; {SELLER.bank.ifsc}
            </span>
            <div style={{ textAlign: "right", marginTop: 18, fontSize: "8.5pt" }}>
              <strong>for {SELLER.name}</strong><br /><br /><br />
              Authorised Signatory
            </div>
          </td>
        </tr></tbody>
      </table>

      <div style={{ textAlign: "center", padding: "4px", fontSize: "7.5pt", borderTop: B }}>
        SUBJECT TO PAONTA SAHIB JURISDICTION<br />This is a Computer Generated Invoice
      </div>
    </div>
  );
}

// ── Main App ────────────────────────────────────────────────────────────────
// ── Buyer Directory Modal ───────────────────────────────────────────────────
function BuyerModal({ onClose, onSave, initial }) {
  const [form, setForm] = useState(initial || { name: "", dlNo: "", address: "", gstin: "", state: "", code: "" });
  const upd = (k, v) => setForm(p => ({ ...p, [k]: v }));
  const inp = { width: "100%", padding: "7px 10px", border: "1px solid #d1d5db", borderRadius: 6, fontSize: 13, outline: "none", background: "#fff", fontFamily: "inherit", boxSizing: "border-box" };
  const lbl = { fontSize: 11, fontWeight: 600, color: "#374151", marginBottom: 3, display: "block" };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div style={{ background: "#fff", borderRadius: 14, padding: 28, width: "100%", maxWidth: 520, boxShadow: "0 20px 60px rgba(0,0,0,0.25)" }}>
        <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 18, color: "#111" }}>
          {initial ? "✏️ Edit Buyer" : "➕ Add New Buyer"}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {[["name","Buyer Name *"],["dlNo","DL No."],["address","Address"],["gstin","GSTIN/UIN"],["state","State"],["code","State Code"]].map(([k, label]) => (
            <div key={k} style={k === "address" ? { gridColumn: "span 2" } : {}}>
              <label style={lbl}>{label}</label>
              <input style={inp} value={form[k]} onChange={e => upd(k, e.target.value)} placeholder={label.replace(" *","")} />
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
          <button onClick={() => { if (!form.name.trim()) return alert("Buyer name is required"); onSave(form); }}
            style={{ flex: 1, padding: "10px", background: "#1a5c2a", color: "#fff", border: "none", borderRadius: 8, fontWeight: 700, fontSize: 13, cursor: "pointer" }}>
            💾 Save Buyer
          </button>
          <button onClick={onClose}
            style={{ padding: "10px 20px", background: "#f3f4f6", border: "1px solid #e5e7eb", borderRadius: 8, fontWeight: 600, fontSize: 13, cursor: "pointer", color: "#374151" }}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default function BillGenerator() {
  const printRef = useRef();
  const today = new Date();
  const formattedDate = today
    .toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "2-digit" })
    .replace(/ /g, "-");

  const [meta,    setMeta]    = useState({ invoiceNo: "", dated: formattedDate, destination: "", transport: "", totalBoxes: "" });
  const [buyer,   setBuyer]   = useState({ name: "", dlNo: "", address: "", gstin: "", state: "", code: "" });
  const [items,   setItems]   = useState([emptyItem()]);
  const [preview, setPreview] = useState(false);
  const [loading, setLoading] = useState(false);
  const [aiInput, setAiInput] = useState("");
  const [aiError, setAiError] = useState("");

  // Buyer directory — persisted via storage API
  const [buyerList,    setBuyerList]    = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState(""); // name key or "" or "__new__"
  const [showModal,    setShowModal]    = useState(false);
  const [editingBuyer, setEditingBuyer] = useState(null); // buyer object being edited

  // Load buyers from storage on mount
  useEffect(() => {
    (async () => {
      try {
        const res = await window.storage.get("buyers");
        if (res?.value) setBuyerList(JSON.parse(res.value));
      } catch (_) {}
    })();
  }, []);

  // Persist buyers on change
  const saveBuyerList = async (list) => {
    setBuyerList(list);
    try { await window.storage.set("buyers", JSON.stringify(list)); } catch (_) {}
  };

  const handleBuyerSelect = (name) => {
    setSelectedBuyer(name);
    if (name === "__new__") {
      setEditingBuyer(null);
      setShowModal(true);
      return;
    }
    if (name === "") {
      setBuyer({ name: "", dlNo: "", address: "", gstin: "", state: "", code: "" });
      return;
    }
    const found = buyerList.find(b => b.name === name);
    if (found) setBuyer({ ...found });
  };

  const handleSaveBuyer = (newBuyer) => {
    let updated;
    if (editingBuyer) {
      // Replace existing
      updated = buyerList.map(b => b.name === editingBuyer.name ? newBuyer : b);
    } else {
      // Check duplicate name
      if (buyerList.find(b => b.name === newBuyer.name)) {
        updated = buyerList.map(b => b.name === newBuyer.name ? newBuyer : b);
      } else {
        updated = [...buyerList, newBuyer];
      }
    }
    saveBuyerList(updated);
    setBuyer({ ...newBuyer });
    setSelectedBuyer(newBuyer.name);
    setShowModal(false);
    setEditingBuyer(null);
  };

  const handleDeleteBuyer = (name) => {
    if (!confirm(`Delete buyer "${name}"?`)) return;
    const updated = buyerList.filter(b => b.name !== name);
    saveBuyerList(updated);
    if (selectedBuyer === name) {
      setSelectedBuyer("");
      setBuyer({ name: "", dlNo: "", address: "", gstin: "", state: "", code: "" });
    }
  };

  const updateMeta  = (k, v) => setMeta(p  => ({ ...p, [k]: v }));
  const updateBuyer = (k, v) => setBuyer(p => ({ ...p, [k]: v }));
  const updateItem  = (id, k, v) => setItems(p => p.map(i => i.id === id ? { ...i, [k]: v } : i));
  const addItem     = () => setItems(p => [...p, emptyItem()]);
  const removeItem  = (id) => setItems(p => p.filter(i => i.id !== id));

  const calcAmount = (item) => (parseFloat(item.quantity) || 0) * (parseFloat(item.rate) || 0);
  const subtotal   = items.reduce((s, i) => s + calcAmount(i), 0);
  const gstRate    = parseFloat(items[0]?.gst) || 5;
  const gstAmount  = subtotal * gstRate / 100;
  const total      = subtotal + gstAmount;

  // ── Smart Fill — fixed with anthropic-version header ────────────
  const handleAiFill = async () => {
    if (!aiInput.trim()) return;
    setLoading(true);
    setAiError("");
    try {
      const resp = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "anthropic-version": "2023-06-01",   // ← required header (was missing before)
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1500,
          system: `You are a billing assistant for BL BIORICH LIFESCIENCES PVT.LTD.
Extract bill details from the user message and return ONLY a valid JSON object — absolutely no markdown, no code fences, no commentary.
Use exactly this structure:
{
  "meta": { "invoiceNo": "", "dated": "", "destination": "", "transport": "", "totalBoxes": "" },
  "buyer": { "name": "", "dlNo": "", "address": "", "gstin": "", "state": "", "code": "" },
  "items": [{ "boxes": "", "description": "", "batch": "", "mfgDt": "", "expiry": "18 Months", "mrp": "", "hsn": "3004", "gst": "5", "quantity": "", "rate": "", "per": "PCS" }]
}
Rules:
- Fill only fields explicitly mentioned; leave unmentioned fields as "".
- "quantity" and "rate" are plain number strings e.g. "540", "16.50".
- "gst" is a number string e.g. "5".
- "mrp" is just the number e.g. "155.00".
- Common Indian state codes: HP=02, Delhi=07, Bihar=10, UP=09, Rajasthan=08, Maharashtra=27, Gujarat=24, WB=19.
- Output ONLY the raw JSON. The very first character must be { and the last must be }.`,
          messages: [{ role: "user", content: aiInput }],
        }),
      });

      if (!resp.ok) {
        const err = await resp.json().catch(() => ({}));
        throw new Error(err?.error?.message || `HTTP ${resp.status}`);
      }

      const data    = await resp.json();
      const rawText = (data.content || []).map(c => c.text || "").join("").trim();
      // Belt-and-suspenders: strip any stray fences
      const cleaned = rawText.replace(/^```(?:json)?/i, "").replace(/```$/, "").trim();
      const parsed  = JSON.parse(cleaned);

      if (parsed.meta)         setMeta(p  => ({ ...p, ...parsed.meta }));
      if (parsed.buyer)        {
        const nb = { name: "", dlNo: "", address: "", gstin: "", state: "", code: "", ...parsed.buyer };
        setBuyer(nb);
        // Auto-save to buyer directory if has a name and not already there
        if (nb.name) {
          const current = await (async () => {
            try { const r = await window.storage.get("buyers"); return r?.value ? JSON.parse(r.value) : []; } catch { return []; }
          })();
          const exists = current.find(b => b.name === nb.name);
          const updated = exists ? current.map(b => b.name === nb.name ? nb : b) : [...current, nb];
          setBuyerList(updated);
          setSelectedBuyer(nb.name);
          try { await window.storage.set("buyers", JSON.stringify(updated)); } catch (_) {}
        }
      }
      if (parsed.items?.length) {
        setItems(parsed.items.map((it, i) => ({ ...emptyItem(), id: Date.now() + i, ...it })));
      }
      setAiInput("");
    } catch (e) {
      console.error("Smart Fill error:", e);
      setAiError(`Could not fill bill: ${e.message}. Please check your description or fill manually.`);
    }
    setLoading(false);
  };

  const handlePrint = () => {
    const content = printRef.current.innerHTML;
    const win = window.open("", "_blank");
    win.document.write(`<!DOCTYPE html><html><head>
      <title>Invoice ${meta.invoiceNo}</title>
      <style>
        * { margin:0; padding:0; box-sizing:border-box; }
        body { font-family: Arial, Helvetica, sans-serif; font-size:9pt; color:#000; background:#fff; }
        table { width:100%; border-collapse:collapse; }
        td, th { border:1px solid #000; padding:3px 5px; }
        @media print {
          body { -webkit-print-color-adjust:exact; print-color-adjust:exact; }
          @page { margin:10mm; size:A4 portrait; }
        }
      </style>
    </head><body>${content}</body></html>`);
    win.document.close();
    win.focus();
    setTimeout(() => { win.print(); win.close(); }, 600);
  };

  // ── Shared styles ──
  const inp = { width: "100%", padding: "7px 10px", border: "1px solid #d1d5db", borderRadius: 6, fontSize: 13, outline: "none", background: "#fff", fontFamily: "inherit" };
  const lbl = { fontSize: 11, fontWeight: 600, color: "#374151", marginBottom: 3, display: "block" };
  const sec = { background: "#fff", border: "1px solid #e5e7eb", borderRadius: 10, padding: 18, marginBottom: 16 };

  return (
    <div style={{ minHeight: "100vh", background: "#f3f4f6", fontFamily: "'Segoe UI', Arial, sans-serif", padding: 20 }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>

        {/* App Header */}
        <div style={{ background: "linear-gradient(135deg,#1a5c2a 0%,#2d8a4a 100%)", borderRadius: 14, padding: "20px 28px", marginBottom: 20, color: "#fff" }}>
          <div style={{ fontSize: 22, fontWeight: 800 }}>📋 BL Biorich — Bill Generator</div>
          <div style={{ fontSize: 13, opacity: 0.85, marginTop: 4 }}>Describe your invoice below for instant auto-fill, or enter details manually</div>
        </div>

        {/* Smart Fill */}
        <div style={{ ...sec, borderLeft: "4px solid #1a5c2a" }}>
          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 6, color: "#1a5c2a" }}>⚡ Smart Fill — Describe your bill</div>
          <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 10, lineHeight: 1.6 }}>
            <strong>Example:</strong> <em>"Invoice 2025-26/BL250, dated 25-Mar-26, buyer Mahamaya Agency DL 20B-BR000347 Sitamarhi Bihar GSTIN 10CGQPK6254A1ZQ, via Shree Azad Transport, 22 boxes. Items: 1) AZ ACTIVE SYP 200ml Batch BL-466 Mfg Mar-2026 MRP 155, 9 boxes 540 pcs @ 16.50. 2) N-PEPTINE 15ml DROP Batch BL-464 Mfg Mar-2026 MRP 96, 5 boxes 1000 pcs @ 9.25"</em>
          </div>
          <textarea
            value={aiInput}
            onChange={e => { setAiInput(e.target.value); setAiError(""); }}
            placeholder="Type invoice details in plain language here..."
            style={{ ...inp, minHeight: 100, resize: "vertical" }}
          />
          {aiError && (
            <div style={{ marginTop: 8, padding: "8px 12px", background: "#fee2e2", border: "1px solid #fca5a5", borderRadius: 6, fontSize: 12, color: "#b91c1c" }}>
              ⚠️ {aiError}
            </div>
          )}
          <button onClick={handleAiFill} disabled={loading || !aiInput.trim()} style={{
            marginTop: 10, padding: "9px 24px",
            background: loading ? "#9ca3af" : "#1a5c2a",
            color: "#fff", border: "none", borderRadius: 7,
            fontWeight: 700, cursor: loading ? "not-allowed" : "pointer", fontSize: 13,
          }}>
            {loading ? "⏳ Filling…" : "✨ Auto-fill Bill"}
          </button>
        </div>

        {/* Invoice Meta */}
        <div style={sec}>
          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 12 }}>🧾 Invoice Details</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
            {[["invoiceNo","Invoice No."],["dated","Date"],["destination","Destination"],["transport","Transport"],["totalBoxes","Total Boxes"]].map(([k, label]) => (
              <div key={k}>
                <label style={lbl}>{label}</label>
                <input style={inp} value={meta[k]} onChange={e => updateMeta(k, e.target.value)} placeholder={label} />
              </div>
            ))}
          </div>
        </div>

        {/* Buyer */}
        <div style={sec}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
            <div style={{ fontWeight: 700, fontSize: 14 }}>🏪 Buyer Details</div>
            {selectedBuyer && selectedBuyer !== "__new__" && buyerList.find(b => b.name === selectedBuyer) && (
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => { setEditingBuyer(buyerList.find(b => b.name === selectedBuyer)); setShowModal(true); }}
                  style={{ padding: "5px 12px", background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 6, fontSize: 12, color: "#1d4ed8", fontWeight: 600, cursor: "pointer" }}>
                  ✏️ Edit
                </button>
                <button onClick={() => handleDeleteBuyer(selectedBuyer)}
                  style={{ padding: "5px 12px", background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 6, fontSize: 12, color: "#dc2626", fontWeight: 600, cursor: "pointer" }}>
                  🗑 Delete
                </button>
              </div>
            )}
          </div>

          {/* Dropdown */}
          <div style={{ marginBottom: 14 }}>
            <label style={lbl}>Select Buyer</label>
            <select
              value={selectedBuyer}
              onChange={e => handleBuyerSelect(e.target.value)}
              style={{ ...inp, appearance: "auto", cursor: "pointer", color: selectedBuyer ? "#111" : "#9ca3af" }}
            >
              <option value="">— Choose existing buyer —</option>
              {buyerList.map(b => (
                <option key={b.name} value={b.name}>{b.name}</option>
              ))}
              <option value="__new__">➕ Add New Buyer…</option>
            </select>
          </div>

          {/* Buyer detail card — shown when a buyer is selected */}
          {buyer.name ? (
            <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 8, padding: "12px 16px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "6px 16px", fontSize: 13 }}>
                {[["Buyer Name", buyer.name],["DL No.", buyer.dlNo],["GSTIN/UIN", buyer.gstin],["State", buyer.state],["State Code", buyer.code],["Address", buyer.address]].map(([label, val]) => val ? (
                  <div key={label} style={label === "Address" ? { gridColumn: "span 3" } : {}}>
                    <span style={{ fontSize: 10, color: "#6b7280", fontWeight: 600 }}>{label}</span>
                    <div style={{ fontWeight: 600, color: "#111", marginTop: 1 }}>{val}</div>
                  </div>
                ) : null)}
              </div>
            </div>
          ) : (
            <div style={{ textAlign: "center", padding: "18px", background: "#f9fafb", border: "1px dashed #d1d5db", borderRadius: 8, color: "#9ca3af", fontSize: 13 }}>
              Select a buyer from the dropdown, or choose <strong>"Add New Buyer…"</strong> to create one
            </div>
          )}
        </div>

        {/* Items */}
        <div style={sec}>
          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 12 }}>📦 Items</div>
          {items.map((item, idx) => (
            <div key={item.id} style={{ border: "1px solid #e5e7eb", borderRadius: 8, padding: 14, marginBottom: 12, background: "#fafafa", position: "relative" }}>
              <div style={{ fontWeight: 700, fontSize: 12, color: "#6b7280", marginBottom: 10 }}>Item {idx + 1}</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
                {[["description","Product Name"],["boxes","No. of Boxes"],["batch","Batch No."],["mfgDt","Mfg. Date"],["expiry","Expiry"],["mrp","MRP (₹)"],["quantity","Quantity (PCS)"],["rate","Rate (₹)"],["hsn","HSN"],["gst","GST %"]].map(([k, label]) => (
                  <div key={k} style={k === "description" ? { gridColumn: "span 2" } : {}}>
                    <label style={lbl}>{label}</label>
                    <input style={inp} value={item[k]} onChange={e => updateItem(item.id, k, e.target.value)} placeholder={label} />
                  </div>
                ))}
                <div style={{ display: "flex", alignItems: "flex-end" }}>
                  <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 6, padding: "8px 12px", fontSize: 13, fontWeight: 700, color: "#15803d", width: "100%" }}>
                    ₹ {((parseFloat(item.quantity) || 0) * (parseFloat(item.rate) || 0)).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                  </div>
                </div>
              </div>
              {items.length > 1 && (
                <button onClick={() => removeItem(item.id)} style={{ position: "absolute", top: 12, right: 12, background: "#fee2e2", border: "none", borderRadius: 5, padding: "4px 10px", cursor: "pointer", fontSize: 11, color: "#dc2626", fontWeight: 700 }}>
                  ✕ Remove
                </button>
              )}
            </div>
          ))}
          <button onClick={addItem} style={{ padding: "8px 20px", background: "#eff6ff", border: "1px dashed #3b82f6", borderRadius: 7, cursor: "pointer", color: "#2563eb", fontWeight: 700, fontSize: 13 }}>
            + Add Item
          </button>
        </div>

        {/* Totals */}
        <div style={{ ...sec, background: "#f0fdf4" }}>
          {[["Subtotal (Taxable Value)", subtotal], ["IGST @ " + gstRate + "%", gstAmount]].map(([label, val]) => (
            <div key={label} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6 }}>
              <span>{label}</span>
              <span style={{ fontWeight: 600 }}>₹ {val.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</span>
            </div>
          ))}
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 16, fontWeight: 800, marginTop: 8, paddingTop: 10, borderTop: "1px solid #bbf7d0", color: "#15803d" }}>
            <span>Grand Total</span>
            <span>₹ {total.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
          <button onClick={() => setPreview(p => !p)} style={{ flex: 1, padding: 13, background: "#1e40af", color: "#fff", border: "none", borderRadius: 8, fontWeight: 700, fontSize: 14, cursor: "pointer" }}>
            {preview ? "✏️ Edit Bill" : "👁️ Preview Bill"}
          </button>
          {preview && (
            <button onClick={handlePrint} style={{ flex: 1, padding: 13, background: "#1a5c2a", color: "#fff", border: "none", borderRadius: 8, fontWeight: 700, fontSize: 14, cursor: "pointer" }}>
              🖨️ Print / Save PDF
            </button>
          )}
        </div>

        {/* Invoice Preview */}
        {preview && (
          <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20, overflowX: "auto", marginBottom: 30 }}>
            <BillPreview meta={meta} buyer={buyer} items={items} printRef={printRef} />
          </div>
        )}

      </div>

      {/* Buyer Add/Edit Modal */}
      {showModal && (
        <BuyerModal
          initial={editingBuyer}
          onClose={() => { setShowModal(false); setEditingBuyer(null); if (selectedBuyer === "__new__") setSelectedBuyer(""); }}
          onSave={handleSaveBuyer}
        />
      )}
    </div>
  );
}
