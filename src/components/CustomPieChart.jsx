import { useState } from "react";
import {
    Cell, Pie, PieChart, ResponsiveContainer, Sector, Tooltip,
} from "recharts";

const fmtINR = (n) => `₹${Math.abs(Number(n)).toLocaleString("en-IN")}`;

const renderActiveShape = ({ cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill }) => (
  <Sector
    cx={cx} cy={cy}
    innerRadius={innerRadius - 4}
    outerRadius={outerRadius + 8}
    startAngle={startAngle} endAngle={endAngle}
    fill={fill}
  />
);

const CustomPieChart = ({ totalBalance, totalIncome, totalExpense }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  const data = [
    { name: "Income",  amount: totalIncome,  color: "#22C55E" },
    { name: "Expense", amount: totalExpense, color: "#EF4444" },
  ];

  const isEmpty     = totalIncome === 0 && totalExpense === 0;
  const total       = totalIncome + totalExpense;
  const pct         = (v) => (total > 0 ? ((v / total) * 100).toFixed(1) : "0.0");

  const active      = activeIndex !== null ? data[activeIndex] : null;
  const isNeg       = !active && totalBalance < 0;
  const centerColor = active?.color ?? (isNeg ? "#EF4444" : "#111827");
  const centerVal   = active ? active.amount : totalBalance;
  const centerLabel = active ? active.name   : "Balance";

  return (
    <div className="w-full select-none">
      <div className="w-full h-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            {isEmpty ? (
              <Pie
                data={[{ amount: 1 }]} dataKey="amount"
                innerRadius={70} outerRadius={100}
                isAnimationActive={false}
              >
                <Cell fill="#E5E7EB" />
              </Pie>
            ) : (
              <Pie
                data={data} dataKey="amount"
                innerRadius={70} outerRadius={100} paddingAngle={4}
                activeIndex={activeIndex ?? undefined}
                activeShape={renderActiveShape}
                onMouseEnter={(_, idx) => setActiveIndex(idx)}
                onMouseLeave={() => setActiveIndex(null)}
              >
                {data.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
            )}

            {!isEmpty && (
              <Tooltip
                formatter={(v, n) => [fmtINR(v), n]}
                contentStyle={{
                  borderRadius: "10px", border: "none",
                  boxShadow: "0 4px 16px rgba(0,0,0,.10)",
                  fontSize: "13px", padding: "8px 14px",
                }}
              />
            )}

            {/* ✅ Fix: SVG <text> needs style={}, not className */}
            <text x="50%" y="46%" textAnchor="middle" dominantBaseline="middle"
              style={{ fill: centerColor, fontSize: "1.18rem", fontWeight: 700, fontFamily: "inherit" }}
            >
              {isNeg ? "−" : ""}{fmtINR(centerVal)}
            </text>
            <text x="50%" y="57%" textAnchor="middle" dominantBaseline="middle"
              style={{ fill: "#9CA3AF", fontSize: "0.68rem", letterSpacing: "0.09em", fontFamily: "inherit" }}
            >
              {centerLabel.toUpperCase()}
            </text>
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex justify-center gap-10 mt-1">
        {data.map((entry, idx) => (
          <div key={entry.name} className="flex flex-col items-center gap-0.5 cursor-pointer"
            onMouseEnter={() => setActiveIndex(idx)}
            onMouseLeave={() => setActiveIndex(null)}
          >
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full" style={{
                backgroundColor: entry.color,
                transform: activeIndex === idx ? "scale(1.5)" : "scale(1)",
                transition: "transform 0.15s ease",
              }} />
              <span className="text-[11px] text-gray-500 uppercase tracking-wider font-medium">
                {entry.name}
              </span>
            </div>
            <span className="text-[13px] font-bold" style={{ color: entry.color }}>
              {fmtINR(entry.amount)}
            </span>
            <span className="text-[11px] text-gray-400">{pct(entry.amount)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CustomPieChart;