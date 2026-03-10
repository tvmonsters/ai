import { useState, useEffect, useRef } from "react";

const TABS = ["Dashboard", "Products", "Orders", "Shipping", "Complaints", "Website", "AI Config"];

const MOCK_PRODUCTS = [
  { id: 1, name: "Artisan Ceramic Mug", price: 34.99, stock: 142, status: "active", category: "Home", ai_desc: true },
  { id: 2, name: "Handwoven Tote Bag", price: 58.00, stock: 67, status: "active", category: "Fashion", ai_desc: true },
  { id: 3, name: "Organic Soy Candle", price: 22.50, stock: 0, status: "out_of_stock", category: "Home", ai_desc: false },
  { id: 4, name: "Leather Card Wallet", price: 45.00, stock: 89, status: "active", category: "Accessories", ai_desc: true },
  { id: 5, name: "Bamboo Cutting Board", price: 38.00, stock: 34, status: "low_stock", category: "Kitchen", ai_desc: false },
];

const MOCK_ORDERS = [
  { id: "ORD-001", customer: "Elena Vasquez", product: "Artisan Ceramic Mug", total: 34.99, status: "processing", date: "2026-03-10" },
  { id: "ORD-002", customer: "James Okonkwo", product: "Handwoven Tote Bag", total: 58.00, status: "shipped", date: "2026-03-09" },
  { id: "ORD-003", customer: "Mei Lin", product: "Leather Card Wallet", total: 45.00, status: "delivered", date: "2026-03-08" },
  { id: "ORD-004", customer: "Tobias Müller", product: "Bamboo Cutting Board", total: 38.00, status: "processing", date: "2026-03-10" },
  { id: "ORD-005", customer: "Sana Patel", product: "Artisan Ceramic Mug", total: 34.99, status: "cancelled", date: "2026-03-07" },
];

const MOCK_COMPLAINTS = [
  { id: "CMP-001", customer: "Riley Chen", issue: "Item arrived broken", order: "ORD-089", priority: "high", status: "open", ai_response: null },
  { id: "CMP-002", customer: "Damian Park", issue: "Wrong color delivered", order: "ORD-094", priority: "medium", status: "resolved", ai_response: "We sincerely apologize for the mix-up. A replacement has been shipped." },
  { id: "CMP-003", customer: "Nadia Osei", issue: "Delayed shipping", order: "ORD-102", priority: "low", status: "open", ai_response: null },
];

const SHIPPING_AUTOMATIONS = [
  { id: 1, name: "Auto-label generation", enabled: true, runs: 1203 },
  { id: 2, name: "Carrier rate optimization", enabled: true, runs: 892 },
  { id: 3, name: "Tracking email dispatch", enabled: true, runs: 1203 },
  { id: 4, name: "Delivery failure rerouting", enabled: false, runs: 0 },
  { id: 5, name: "Returns label automation", enabled: true, runs: 47 },
];

const AI_AGENTS = [
  { name: "ProductScribe", role: "Auto-generates product descriptions, SEO titles, and alt text", active: true, tasks: 412 },
  { name: "ShipMind", role: "Selects optimal carrier, generates labels, notifies customers", active: true, tasks: 1203 },
  { name: "ResolutionBot", role: "Triages complaints, drafts responses, escalates when needed", active: true, tasks: 87 },
  { name: "WebWeaver", role: "Updates store layout, A/B tests CTAs, optimizes conversion", active: false, tasks: 0 },
  { name: "InventoryOracle", role: "Predicts stock needs, auto-reorders from suppliers", active: true, tasks: 319 },
  { name: "PriceWatcher", role: "Monitors competitors, adjusts pricing dynamically", active: false, tasks: 0 },
];

function StatusBadge({ status }) {
  const styles = {
    active: "bg-emerald-900/50 text-emerald-300 border border-emerald-700/50",
    out_of_stock: "bg-red-900/50 text-red-300 border border-red-700/50",
    low_stock: "bg-amber-900/50 text-amber-300 border border-amber-700/50",
    processing: "bg-blue-900/50 text-blue-300 border border-blue-700/50",
    shipped: "bg-violet-900/50 text-violet-300 border border-violet-700/50",
    delivered: "bg-emerald-900/50 text-emerald-300 border border-emerald-700/50",
    cancelled: "bg-zinc-800/80 text-zinc-400 border border-zinc-700/50",
    open: "bg-amber-900/50 text-amber-300 border border-amber-700/50",
    resolved: "bg-emerald-900/50 text-emerald-300 border border-emerald-700/50",
    high: "bg-red-900/50 text-red-300 border border-red-700/50",
    medium: "bg-amber-900/50 text-amber-300 border border-amber-700/50",
    low: "bg-zinc-800/80 text-zinc-400 border border-zinc-700/50",
  };
  return (
    <span className={`px-2 py-0.5 rounded text-xs font-mono uppercase tracking-wider ${styles[status] || styles.active}`}>
      {status.replace("_", " ")}
    </span>
  );
}

function AIGenerating({ label, onDone }) {
  const [step, setStep] = useState(0);
  const steps = ["Analyzing context...", "Generating content...", "Optimizing for SEO...", "Done ✓"];
  useEffect(() => {
    if (step >= steps.length - 1) { setTimeout(onDone, 600); return; }
    const t = setTimeout(() => setStep(s => s + 1), 700);
    return () => clearTimeout(t);
  }, [step]);
  return (
    <div className="flex items-center gap-2 text-xs text-violet-400 font-mono">
      <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
      {steps[step]}
    </div>
  );
}

function Dashboard() {
  const stats = [
    { label: "Total Revenue", value: "$12,840", delta: "+18%", icon: "◈" },
    { label: "Active Orders", value: "47", delta: "+6", icon: "◉" },
    { label: "AI Tasks Run", value: "2,021", delta: "today", icon: "◆" },
    { label: "Avg Resolution", value: "4.2h", delta: "-22%", icon: "◇" },
  ];
  const [pulse, setPulse] = useState(false);
  useEffect(() => { const t = setInterval(() => setPulse(p => !p), 1800); return () => clearInterval(t); }, []);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4" style={{ gridTemplateColumns: "repeat(4,1fr)" }}>
        {stats.map((s, i) => (
          <div key={i} className="stat-card rounded-xl p-5 border border-zinc-700/40 bg-zinc-900/60 backdrop-blur relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-violet-500/5 rounded-full -translate-y-8 translate-x-8" />
            <div className="text-2xl mb-1 text-violet-400">{s.icon}</div>
            <div className="text-2xl font-bold text-white font-mono tracking-tight">{s.value}</div>
            <div className="text-xs text-zinc-400 mt-0.5">{s.label}</div>
            <div className="text-xs text-emerald-400 mt-1 font-mono">{s.delta}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-4" style={{ gridTemplateColumns: "1fr 1fr" }}>
        <div className="rounded-xl border border-zinc-700/40 bg-zinc-900/60 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-zinc-200 tracking-wide uppercase">AI Agent Activity</h3>
            <div className={`w-2 h-2 rounded-full ${pulse ? "bg-emerald-400" : "bg-emerald-600"} transition-colors`} />
          </div>
          <div className="space-y-3">
            {AI_AGENTS.filter(a => a.active).map((a, i) => (
              <div key={i} className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-mono text-violet-300">{a.name}</div>
                  <div className="text-xs text-zinc-500">{a.role.split(",")[0]}</div>
                </div>
                <div className="text-xs font-mono text-zinc-300">{a.tasks.toLocaleString()} tasks</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-zinc-700/40 bg-zinc-900/60 p-5">
          <h3 className="text-sm font-semibold text-zinc-200 tracking-wide uppercase mb-4">Recent Orders</h3>
          <div className="space-y-2">
            {MOCK_ORDERS.slice(0, 4).map((o, i) => (
              <div key={i} className="flex items-center justify-between py-1 border-b border-zinc-800/60">
                <div>
                  <div className="text-xs font-mono text-zinc-300">{o.id}</div>
                  <div className="text-xs text-zinc-500">{o.customer}</div>
                </div>
                <StatusBadge status={o.status} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-zinc-700/40 bg-zinc-900/60 p-5">
        <h3 className="text-sm font-semibold text-zinc-200 tracking-wide uppercase mb-3">Automation Pipeline</h3>
        <div className="flex items-center gap-0">
          {["Order In", "AI Validates", "Inventory Check", "Label Gen", "Carrier Route", "Customer Notify", "Delivered"].map((step, i) => (
            <div key={i} className="flex items-center gap-0 flex-1">
              <div className="flex-1 text-center">
                <div className="w-8 h-8 mx-auto rounded-full bg-violet-900/50 border border-violet-600/50 flex items-center justify-center text-xs text-violet-300 font-mono">{i + 1}</div>
                <div className="text-xs text-zinc-500 mt-1 leading-tight">{step}</div>
              </div>
              {i < 6 && <div className="h-px bg-violet-800/50 flex-1 mx-1 mb-4" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Products() {
  const [products, setProducts] = useState(MOCK_PRODUCTS);
  const [generating, setGenerating] = useState(null);
  const [adding, setAdding] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: "", price: "", stock: "", category: "" });

  const generateDesc = (id) => {
    setGenerating(id);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-zinc-300 uppercase tracking-widest">Product Catalog</h2>
        <button onClick={() => setAdding(true)} className="px-4 py-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold transition-colors">+ Add Product</button>
      </div>

      {adding && (
        <div className="rounded-xl border border-violet-600/40 bg-violet-950/30 p-5 space-y-3">
          <h3 className="text-sm font-semibold text-violet-300">New Product</h3>
          <div className="grid gap-3" style={{ gridTemplateColumns: "1fr 1fr 1fr 1fr" }}>
            {["name", "price", "stock", "category"].map(field => (
              <input key={field} placeholder={field.charAt(0).toUpperCase() + field.slice(1)} value={newProduct[field]}
                onChange={e => setNewProduct(p => ({ ...p, [field]: e.target.value }))}
                className="bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500" />
            ))}
          </div>
          <div className="flex gap-2">
            <button onClick={() => {
              if (newProduct.name) {
                setProducts(p => [...p, { id: Date.now(), ...newProduct, price: parseFloat(newProduct.price) || 0, stock: parseInt(newProduct.stock) || 0, status: "active", ai_desc: false }]);
                setAdding(false); setNewProduct({ name: "", price: "", stock: "", category: "" });
              }
            }} className="px-4 py-1.5 bg-violet-600 hover:bg-violet-500 text-white text-xs rounded-lg font-semibold transition-colors">Save</button>
            <button onClick={() => setAdding(false)} className="px-4 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs rounded-lg transition-colors">Cancel</button>
          </div>
        </div>
      )}

      <div className="rounded-xl border border-zinc-700/40 overflow-hidden">
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr className="border-b border-zinc-700/50 bg-zinc-900/80">
              {["Product", "Category", "Price", "Stock", "Status", "AI Desc", "Actions"].map(h => (
                <th key={h} className="text-left text-xs font-semibold text-zinc-400 uppercase tracking-wider px-4 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {products.map((p, i) => (
              <tr key={p.id} className={`border-b border-zinc-800/40 ${i % 2 === 0 ? "bg-zinc-900/30" : "bg-zinc-900/10"} hover:bg-zinc-800/40 transition-colors`}>
                <td className="px-4 py-3 text-sm text-white font-medium">{p.name}</td>
                <td className="px-4 py-3 text-xs text-zinc-400 font-mono">{p.category}</td>
                <td className="px-4 py-3 text-sm text-zinc-200 font-mono">${p.price.toFixed(2)}</td>
                <td className="px-4 py-3 text-sm font-mono text-zinc-200">{p.stock}</td>
                <td className="px-4 py-3"><StatusBadge status={p.status} /></td>
                <td className="px-4 py-3">
                  {generating === p.id ? (
                    <AIGenerating label="Generating" onDone={() => { setGenerating(null); setProducts(prev => prev.map(pr => pr.id === p.id ? { ...pr, ai_desc: true } : pr)); }} />
                  ) : p.ai_desc ? (
                    <span className="text-xs text-emerald-400 font-mono">✓ Generated</span>
                  ) : (
                    <span className="text-xs text-zinc-500">—</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    {!p.ai_desc && generating !== p.id && (
                      <button onClick={() => generateDesc(p.id)} className="text-xs text-violet-400 hover:text-violet-300 font-mono underline">AI Generate</button>
                    )}
                    <button className="text-xs text-zinc-500 hover:text-zinc-300 font-mono">Edit</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Orders() {
  const [filter, setFilter] = useState("all");
  const statuses = ["all", "processing", "shipped", "delivered", "cancelled"];
  const filtered = filter === "all" ? MOCK_ORDERS : MOCK_ORDERS.filter(o => o.status === filter);
  const [autoProcessing, setAutoProcessing] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          {statuses.map(s => (
            <button key={s} onClick={() => setFilter(s)} className={`px-3 py-1 rounded-lg text-xs font-mono uppercase tracking-wide transition-colors ${filter === s ? "bg-violet-600 text-white" : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"}`}>{s}</button>
          ))}
        </div>
        <button onClick={() => setAutoProcessing(p => !p)} className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors ${autoProcessing ? "bg-emerald-700 text-emerald-100" : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"}`}>
          {autoProcessing ? "⚡ Auto-Processing ON" : "Enable Auto-Process"}
        </button>
      </div>

      {autoProcessing && (
        <div className="rounded-xl border border-emerald-700/40 bg-emerald-950/20 p-4 flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs text-emerald-300 font-mono">AI is automatically processing new orders — validating payment, checking inventory, generating shipping labels, and notifying customers.</span>
        </div>
      )}

      <div className="rounded-xl border border-zinc-700/40 overflow-hidden">
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr className="border-b border-zinc-700/50 bg-zinc-900/80">
              {["Order ID", "Customer", "Product", "Total", "Date", "Status", "Actions"].map(h => (
                <th key={h} className="text-left text-xs font-semibold text-zinc-400 uppercase tracking-wider px-4 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((o, i) => (
              <tr key={o.id} className={`border-b border-zinc-800/40 ${i % 2 === 0 ? "bg-zinc-900/30" : "bg-zinc-900/10"} hover:bg-zinc-800/40 transition-colors`}>
                <td className="px-4 py-3 text-xs font-mono text-violet-300">{o.id}</td>
                <td className="px-4 py-3 text-sm text-white">{o.customer}</td>
                <td className="px-4 py-3 text-sm text-zinc-300">{o.product}</td>
                <td className="px-4 py-3 text-sm font-mono text-zinc-200">${o.total}</td>
                <td className="px-4 py-3 text-xs font-mono text-zinc-500">{o.date}</td>
                <td className="px-4 py-3"><StatusBadge status={o.status} /></td>
                <td className="px-4 py-3 flex gap-2">
                  <button className="text-xs text-zinc-500 hover:text-zinc-300 font-mono">View</button>
                  {o.status === "processing" && <button className="text-xs text-violet-400 hover:text-violet-300 font-mono">Ship</button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Shipping() {
  const [automations, setAutomations] = useState(SHIPPING_AUTOMATIONS);
  const toggle = (id) => setAutomations(a => a.map(item => item.id === id ? { ...item, enabled: !item.enabled } : item));

  const carriers = [
    { name: "FedEx", rate: "$6.49", eta: "2-3 days", selected: true },
    { name: "UPS", rate: "$7.20", eta: "2-3 days", selected: false },
    { name: "USPS", rate: "$5.89", eta: "3-5 days", selected: false },
    { name: "DHL", rate: "$9.10", eta: "1-2 days", selected: false },
  ];

  return (
    <div className="space-y-4">
      <div className="grid gap-4" style={{ gridTemplateColumns: "1fr 1fr" }}>
        <div className="rounded-xl border border-zinc-700/40 bg-zinc-900/60 p-5">
          <h3 className="text-sm font-semibold text-zinc-200 uppercase tracking-widest mb-4">Automation Rules</h3>
          <div className="space-y-3">
            {automations.map(a => (
              <div key={a.id} className="flex items-center justify-between py-2 border-b border-zinc-800/40">
                <div>
                  <div className="text-sm text-zinc-200">{a.name}</div>
                  <div className="text-xs text-zinc-500 font-mono">{a.runs.toLocaleString()} runs total</div>
                </div>
                <button onClick={() => toggle(a.id)} className={`relative w-10 h-5 rounded-full transition-colors ${a.enabled ? "bg-violet-600" : "bg-zinc-700"}`}>
                  <span className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${a.enabled ? "translate-x-5" : ""}`} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-zinc-700/40 bg-zinc-900/60 p-5">
          <h3 className="text-sm font-semibold text-zinc-200 uppercase tracking-widest mb-4">AI Carrier Selection</h3>
          <p className="text-xs text-zinc-500 mb-4">ShipMind auto-selects the best carrier per order based on weight, destination, delivery SLA, and cost.</p>
          <div className="space-y-2">
            {carriers.map((c, i) => (
              <div key={i} className={`flex items-center justify-between p-3 rounded-lg border transition-colors ${c.selected ? "border-violet-600/60 bg-violet-950/30" : "border-zinc-700/40 bg-zinc-800/20"}`}>
                <div className="flex items-center gap-3">
                  {c.selected && <span className="text-violet-400 text-xs">✓ preferred</span>}
                  <span className="text-sm font-semibold text-zinc-200">{c.name}</span>
                </div>
                <div className="text-right">
                  <div className="text-xs font-mono text-zinc-300">{c.rate}</div>
                  <div className="text-xs text-zinc-500">{c.eta}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-zinc-700/40 bg-zinc-900/60 p-5">
        <h3 className="text-sm font-semibold text-zinc-200 uppercase tracking-widest mb-4">Label Generation Queue</h3>
        <div className="space-y-2">
          {MOCK_ORDERS.filter(o => o.status === "processing").map((o, i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-zinc-800/40 rounded-lg border border-zinc-700/30">
              <div className="flex items-center gap-4">
                <span className="text-xs font-mono text-violet-300">{o.id}</span>
                <span className="text-sm text-zinc-300">{o.customer}</span>
              </div>
              <div className="flex items-center gap-3">
                <AIGenerating label="Generating label" onDone={() => {}} />
                <button className="text-xs text-zinc-500 hover:text-zinc-300 font-mono">Download</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Complaints() {
  const [complaints, setComplaints] = useState(MOCK_COMPLAINTS);
  const [responding, setResponding] = useState(null);

  const aiRespond = (id) => {
    setResponding(id);
    setTimeout(() => {
      setComplaints(c => c.map(comp => comp.id === id ? {
        ...comp, status: "resolved",
        ai_response: "Thank you for reaching out. We've reviewed your order and are issuing an immediate replacement with expedited shipping at no cost. You'll receive tracking details within 2 hours. We deeply apologize for the inconvenience."
      } : comp));
      setResponding(null);
    }, 2800);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-zinc-300 uppercase tracking-widest">Customer Complaints</h2>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
          <span className="text-xs text-zinc-400 font-mono">ResolutionBot active</span>
        </div>
      </div>

      <div className="space-y-3">
        {complaints.map(c => (
          <div key={c.id} className={`rounded-xl border p-5 transition-colors ${c.status === "resolved" ? "border-emerald-700/30 bg-emerald-950/10" : "border-zinc-700/40 bg-zinc-900/60"}`}>
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-xs font-mono text-violet-300">{c.id}</span>
                  <StatusBadge status={c.priority} />
                  <StatusBadge status={c.status} />
                </div>
                <div className="text-base font-semibold text-white">{c.customer}</div>
                <div className="text-sm text-zinc-400 mt-0.5">{c.issue}</div>
                <div className="text-xs text-zinc-600 font-mono mt-1">Order: {c.order}</div>
              </div>
              {c.status === "open" && (
                <button onClick={() => aiRespond(c.id)} disabled={responding === c.id} className="px-4 py-1.5 bg-violet-700 hover:bg-violet-600 disabled:opacity-50 text-white text-xs font-semibold rounded-lg transition-colors">
                  {responding === c.id ? "AI Responding..." : "AI Resolve"}
                </button>
              )}
            </div>

            {responding === c.id && (
              <div className="mt-3 p-3 rounded-lg bg-violet-950/30 border border-violet-700/30">
                <AIGenerating label="Composing resolution" onDone={() => {}} />
              </div>
            )}

            {c.ai_response && (
              <div className="mt-3 p-3 rounded-lg bg-zinc-800/40 border border-zinc-700/30">
                <div className="text-xs text-violet-400 font-mono mb-1">AI Response sent:</div>
                <p className="text-sm text-zinc-300">{c.ai_response}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function Website() {
  const [theme, setTheme] = useState("dark");
  const [layout, setLayout] = useState("grid");
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [storeName, setStoreName] = useState("Artisan Co.");

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => { setGenerating(false); setGenerated(true); }, 3000);
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-4" style={{ gridTemplateColumns: "1fr 1fr" }}>
        <div className="rounded-xl border border-zinc-700/40 bg-zinc-900/60 p-5 space-y-4">
          <h3 className="text-sm font-semibold text-zinc-200 uppercase tracking-widest">Store Builder</h3>

          <div>
            <label className="text-xs text-zinc-400 uppercase tracking-wide">Store Name</label>
            <input value={storeName} onChange={e => setStoreName(e.target.value)} className="mt-1 w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500" />
          </div>

          <div>
            <label className="text-xs text-zinc-400 uppercase tracking-wide">Theme</label>
            <div className="flex gap-2 mt-1">
              {["dark", "light", "minimal", "bold"].map(t => (
                <button key={t} onClick={() => setTheme(t)} className={`px-3 py-1 rounded text-xs font-mono capitalize transition-colors ${theme === t ? "bg-violet-600 text-white" : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"}`}>{t}</button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs text-zinc-400 uppercase tracking-wide">Product Layout</label>
            <div className="flex gap-2 mt-1">
              {["grid", "masonry", "list"].map(l => (
                <button key={l} onClick={() => setLayout(l)} className={`px-3 py-1 rounded text-xs font-mono capitalize transition-colors ${layout === l ? "bg-violet-600 text-white" : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"}`}>{l}</button>
              ))}
            </div>
          </div>

          <button onClick={handleGenerate} disabled={generating} className="w-full py-2 bg-violet-600 hover:bg-violet-500 disabled:opacity-60 text-white text-sm font-semibold rounded-lg transition-colors">
            {generating ? "WebWeaver generating..." : generated ? "Regenerate Website" : "Generate with AI"}
          </button>
        </div>

        <div className="rounded-xl border border-zinc-700/40 bg-zinc-900/60 p-5">
          <h3 className="text-sm font-semibold text-zinc-200 uppercase tracking-widest mb-4">Website Preview</h3>
          <div className={`rounded-lg overflow-hidden border ${generated ? "border-violet-600/40" : "border-zinc-700/30"} h-64 relative`} style={{ background: theme === "light" ? "#f9f6f0" : "#0f0f12" }}>
            {!generated && !generating && (
              <div className="absolute inset-0 flex items-center justify-center text-zinc-600 text-sm">Configure & generate your store</div>
            )}
            {generating && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                <div className="w-8 h-8 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
                <span className="text-xs text-violet-400 font-mono">Building your store...</span>
              </div>
            )}
            {generated && (
              <div className="p-4 h-full overflow-hidden" style={{ color: theme === "light" ? "#111" : "#eee" }}>
                <div className="text-lg font-bold mb-2">{storeName}</div>
                <div className={`grid gap-2 ${layout === "list" ? "" : "grid-cols-3"}`}>
                  {MOCK_PRODUCTS.slice(0, layout === "list" ? 3 : 6).map((p, i) => (
                    <div key={i} className="rounded p-2 text-center" style={{ background: theme === "light" ? "#ede8e0" : "#1a1a22", fontSize: "10px" }}>
                      <div className="w-full h-8 rounded mb-1" style={{ background: theme === "light" ? "#d4ccbf" : "#2a2a35" }} />
                      <div>{p.name.split(" ").slice(0, 2).join(" ")}</div>
                      <div className="font-mono">${p.price}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          {generated && (
            <div className="mt-3 flex gap-2">
              <button className="flex-1 py-1.5 bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold rounded-lg transition-colors">Publish</button>
              <button className="flex-1 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs rounded-lg transition-colors">A/B Test</button>
              <button className="flex-1 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs rounded-lg transition-colors">Analytics</button>
            </div>
          )}
        </div>
      </div>

      <div className="rounded-xl border border-zinc-700/40 bg-zinc-900/60 p-5">
        <h3 className="text-sm font-semibold text-zinc-200 uppercase tracking-widest mb-3">SEO & Content Automation</h3>
        <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
          {[
            { label: "Meta titles", status: "Auto-generated", count: "5/5" },
            { label: "Product descriptions", status: "AI-written", count: "3/5" },
            { label: "Alt text", status: "Auto-generated", count: "5/5" },
            { label: "Blog posts", status: "Scheduled", count: "2 pending" },
            { label: "Social previews", status: "Generated", count: "5/5" },
            { label: "Sitemap", status: "Auto-updated", count: "Live" },
          ].map((item, i) => (
            <div key={i} className="p-3 rounded-lg bg-zinc-800/40 border border-zinc-700/30">
              <div className="text-xs font-semibold text-zinc-300">{item.label}</div>
              <div className="text-xs text-violet-400 mt-0.5">{item.status}</div>
              <div className="text-xs text-zinc-500 font-mono">{item.count}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AIConfig() {
  const [agents, setAgents] = useState(AI_AGENTS);
  const toggle = (name) => setAgents(a => a.map(ag => ag.name === name ? { ...ag, active: !ag.active } : ag));

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-violet-700/30 bg-violet-950/10 p-4 flex items-start gap-3">
        <span className="text-violet-400 text-lg mt-0.5">◆</span>
        <div>
          <div className="text-sm font-semibold text-violet-300">AI Orchestration Layer</div>
          <p className="text-xs text-zinc-400 mt-0.5">Each agent runs autonomously and reports to the central orchestrator. Agents share context, hand off tasks, and escalate edge cases to human operators.</p>
        </div>
      </div>

      <div className="space-y-3">
        {agents.map((agent, i) => (
          <div key={i} className={`rounded-xl border p-5 transition-colors ${agent.active ? "border-zinc-700/40 bg-zinc-900/60" : "border-zinc-800/30 bg-zinc-900/20 opacity-60"}`}>
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <span className="font-mono font-bold text-violet-300 text-base">{agent.name}</span>
                  {agent.active && <span className="text-xs text-emerald-400 font-mono">● running</span>}
                </div>
                <p className="text-xs text-zinc-400">{agent.role}</p>
                <div className="text-xs text-zinc-600 font-mono mt-1">{agent.tasks.toLocaleString()} tasks completed</div>
              </div>
              <button onClick={() => toggle(agent.name)} className={`relative w-10 h-5 rounded-full transition-colors flex-shrink-0 ${agent.active ? "bg-violet-600" : "bg-zinc-700"}`}>
                <span className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${agent.active ? "translate-x-5" : ""}`} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-zinc-700/40 bg-zinc-900/60 p-5">
        <h3 className="text-sm font-semibold text-zinc-200 uppercase tracking-widest mb-3">Model Configuration</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-zinc-300">Primary Model</span>
            <span className="text-xs font-mono bg-zinc-800 px-2 py-1 rounded text-violet-300">claude-sonnet-4-20250514</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-zinc-300">Escalation Threshold</span>
            <span className="text-xs font-mono bg-zinc-800 px-2 py-1 rounded text-zinc-300">0.75 confidence</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-zinc-300">Human-in-loop</span>
            <span className="text-xs font-mono bg-emerald-900/50 px-2 py-1 rounded text-emerald-300">Enabled for refunds</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-zinc-300">Max auto-refund</span>
            <span className="text-xs font-mono bg-zinc-800 px-2 py-1 rounded text-zinc-300">$150.00</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const PANELS = { Dashboard, Products, Orders, Shipping, Complaints, Website, "AI Config": AIConfig };

export default function App() {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [sidebarOpen] = useState(true);
  const Panel = PANELS[activeTab];

  return (
    <div style={{ minHeight: "100vh", background: "#080810", color: "#e4e4e7", fontFamily: "'DM Mono', 'Fira Code', monospace", display: "flex" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Syne:wght@400;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #080810; }
        ::-webkit-scrollbar { width: 4px; } 
        ::-webkit-scrollbar-track { background: #111118; }
        ::-webkit-scrollbar-thumb { background: #3d3d5a; border-radius: 2px; }
        .stat-card { transition: transform 0.2s, box-shadow 0.2s; }
        .stat-card:hover { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(139,92,246,0.12); }
        table { font-family: 'DM Mono', monospace; }
        h1, h2, .brand { font-family: 'Syne', sans-serif; }
      `}</style>

      {/* Sidebar */}
      <div style={{ width: 220, minHeight: "100vh", borderRight: "1px solid #1e1e2e", background: "#09090f", flexShrink: 0, display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "24px 20px 20px", borderBottom: "1px solid #1e1e2e" }}>
          <div className="brand" style={{ fontSize: 18, fontWeight: 800, color: "#a78bfa", letterSpacing: "-0.5px" }}>◆ MarketMind</div>
          <div style={{ fontSize: 10, color: "#52525b", marginTop: 4, letterSpacing: "0.1em" }}>AI MARKETPLACE OS</div>
        </div>
        <nav style={{ padding: "12px 10px", flex: 1 }}>
          {TABS.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{
              display: "block", width: "100%", textAlign: "left", padding: "9px 12px", borderRadius: 8, marginBottom: 2,
              background: activeTab === tab ? "rgba(139,92,246,0.15)" : "transparent",
              color: activeTab === tab ? "#a78bfa" : "#71717a",
              border: activeTab === tab ? "1px solid rgba(139,92,246,0.25)" : "1px solid transparent",
              fontSize: 13, fontFamily: "'Syne', sans-serif", fontWeight: activeTab === tab ? 600 : 400,
              cursor: "pointer", transition: "all 0.15s",
            }}>
              {tab}
            </button>
          ))}
        </nav>
        <div style={{ padding: "16px 20px", borderTop: "1px solid #1e1e2e" }}>
          <div style={{ fontSize: 10, color: "#3f3f5a", fontFamily: "monospace" }}>Open Source · MIT License</div>
          <div style={{ fontSize: 10, color: "#3f3f5a", marginTop: 2 }}>github.com/marketmind</div>
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Top bar */}
        <div style={{ padding: "16px 28px", borderBottom: "1px solid #1a1a26", display: "flex", alignItems: "center", justifyContent: "space-between", background: "#09090f" }}>
          <div>
            <h1 className="brand" style={{ fontSize: 22, fontWeight: 700, color: "#f4f4f5", letterSpacing: "-0.5px" }}>{activeTab}</h1>
            <div style={{ fontSize: 11, color: "#52525b", marginTop: 1 }}>Fully automated AI marketplace management</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 12px", borderRadius: 8, background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.2)" }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#10b981", boxShadow: "0 0 6px #10b981" }} />
              <span style={{ fontSize: 11, color: "#34d399", fontFamily: "monospace" }}>4 agents running</span>
            </div>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg,#7c3aed,#a855f7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: "white" }}>M</div>
          </div>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflowY: "auto", padding: "24px 28px" }}>
          <Panel />
        </div>
      </div>
    </div>
  );
}
