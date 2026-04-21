import { useState, useMemo } from "react";

// ------------------ DATA (SMART READY) ------------------
const data = [
  { id: 1, name: "Rahul Patel", class: "10-A", totalFee: 15000, paidAmount: 15000, monthsPending: 0 },
  { id: 2, name: "Priya Shah", class: "9-B", totalFee: 12000, paidAmount: 5000, monthsPending: 1 },
  { id: 3, name: "Amit Verma", class: "8-C", totalFee: 10000, paidAmount: 10000, monthsPending: 0 },
  { id: 4, name: "Sneha Joshi", class: "7-A", totalFee: 9000, paidAmount: 2000, monthsPending: 3 },
];

// ------------------ SMART STATUS ------------------
function getStatus(row) {
  const pending = row.totalFee - row.paidAmount;
  if (pending === 0) return "Paid";
  if (pending > 0 && row.monthsPending >= 2) return "Overdue";
  return "Pending";
}

function StatusBadge({ status }) {
  const styles = {
    Paid: "bg-green-500/20 text-green-400",
    Pending: "bg-yellow-500/20 text-yellow-400",
    Overdue: "bg-red-500/20 text-red-400",
  };
  return <span className={`px-3 py-1 text-xs rounded-full font-medium ${styles[status]}`}>{status}</span>;
}

// ------------------ SUMMARY ------------------
function SummaryCards({ data }) {
  const total = data.reduce((sum, d) => sum + d.totalFee, 0);
  const totalPaid = data.reduce((sum, d) => sum + d.paidAmount, 0);
  const totalPending = total - totalPaid;
  const overdueCount = data.filter((d) => getStatus(d) === "Overdue").length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <Card title="Total Fees" value={`₹${total}`} />
      <Card title="Paid" value={`₹${totalPaid}`} valueClass="text-green-400" />
      <Card title="Pending" value={`₹${totalPending}`} valueClass="text-yellow-400" />
      <Card title="Overdue Students" value={`${overdueCount}`} valueClass="text-red-400" />
    </div>
  );
}

function Card({ title, value, valueClass = "text-white" }) {
  return (
    <div className="bg-white/5 backdrop-blur-xl p-5 rounded-2xl border border-white/10">
      <p className="text-gray-400 text-sm">{title}</p>
      <h2 className={`text-2xl font-bold ${valueClass}`}>{value}</h2>
    </div>
  );
}

// ------------------ RISK INSIGHTS (FINAL USP) ------------------
function RiskInsights({ data }) {
  const insights = useMemo(() => {
    const withPending = data.map((d) => ({ ...d, pending: d.totalFee - d.paidAmount }));

    const highRisk = withPending.filter((d) => d.pending >= 10000);

    const topDefaulters = [...withPending]
      .sort((a, b) => b.pending - a.pending)
      .slice(0, 3);

    const classRevenueMap = withPending.reduce((acc, d) => {
      acc[d.class] = (acc[d.class] || 0) + d.paidAmount;
      return acc;
    }, {});

    const topClass = Object.entries(classRevenueMap).sort((a, b) => b[1] - a[1])[0];

    return { highRisk, topDefaulters, topClass };
  }, [data]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      {/* High Risk */}
      <div className="bg-white/5 backdrop-blur-xl p-5 rounded-2xl border border-white/10">
        <h3 className="text-white font-semibold mb-2">⚠️ High Risk (≥ ₹10k pending)</h3>
        {insights.highRisk.length ? (
          insights.highRisk.map((s) => (
            <p key={s.id} className="text-sm text-gray-300">{s.name} — ₹{s.totalFee - s.paidAmount}</p>
          ))
        ) : (
          <p className="text-sm text-gray-400">No high risk</p>
        )}
      </div>

      {/* Top Defaulters */}
      <div className="bg-white/5 backdrop-blur-xl p-5 rounded-2xl border border-white/10">
        <h3 className="text-white font-semibold mb-2">📉 Top Defaulters</h3>
        {insights.topDefaulters.map((s) => (
          <p key={s.id} className="text-sm text-gray-300">{s.name} — ₹{s.pending}</p>
        ))}
      </div>

      {/* Top Class Revenue */}
      <div className="bg-white/5 backdrop-blur-xl p-5 rounded-2xl border border-white/10">
        <h3 className="text-white font-semibold mb-2">📈 Top Class Revenue</h3>
        {insights.topClass ? (
          <p className="text-sm text-gray-300">{insights.topClass[0]} — ₹{insights.topClass[1]}</p>
        ) : (
          <p className="text-sm text-gray-400">No data</p>
        )}
      </div>
    </div>
  );
}

// ------------------ TABLE ------------------
function Table({ data }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-white">
        <thead>
          <tr className="border-b border-white/10 text-gray-400">
            <th className="p-3">Student</th>
            <th className="p-3">Class</th>
            <th className="p-3">Total</th>
            <th className="p-3">Paid</th>
            <th className="p-3">Pending</th>
            <th className="p-3">Months</th>
            <th className="p-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => {
            const pending = row.totalFee - row.paidAmount;
            const status = getStatus(row);
            return (
              <tr key={row.id} className="border-b border-white/5 hover:bg-white/5">
                <td className="p-3">{row.name}</td>
                <td className="p-3">{row.class}</td>
                <td className="p-3 text-indigo-400">₹{row.totalFee}</td>
                <td className="p-3 text-green-400">₹{row.paidAmount}</td>
                <td className="p-3 text-yellow-400">₹{pending}</td>
                <td className="p-3">{row.monthsPending}</td>
                <td className="p-3"><StatusBadge status={status} /></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

// ------------------ MAIN ------------------
export default function FeesReport() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filtered = data.filter((d) => {
    const q = search.toLowerCase();
    const nameMatch = d.name.toLowerCase().includes(q);
    const classMatch = d.class.toLowerCase().includes(q);
    const status = getStatus(d);
    const statusMatch = statusFilter === "All" || status === statusFilter;
    return (nameMatch || classMatch) && statusMatch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 to-slate-800 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-white">Smart Fees Dashboard</h1>
          <p className="text-gray-400 text-sm">Revenue Intelligence System</p>
        </div>

        {/* Summary */}
        <SummaryCards data={filtered} />

        {/* Insights (FINAL USP) */}
        <RiskInsights data={filtered} />

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <input
            placeholder="🔍 Search..."
            className="px-4 py-2 rounded-xl bg-white/10 text-white border border-white/20 w-full md:w-80"
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="px-4 py-2 rounded-xl bg-white/10 text-white border border-white/20"
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All</option>
            <option value="Paid">Paid</option>
            <option value="Pending">Pending</option>
            <option value="Overdue">Overdue</option>
          </select>
        </div>

        {/* Table */}
        <div className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10">
          <Table data={filtered} />
        </div>
      </div>
    </div>
  );
}
