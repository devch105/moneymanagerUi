import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const formatCurrencyShort = (value) => {
  if (value < 1000) {
    return `₹${value}`;
  }

  if (value < 100000) {
    const k = value / 1000;
    return `₹${k % 1 === 0 ? k.toFixed(0) : k.toFixed(1)}K`;
  }

  if (value < 10000000) {
    const l = value / 100000;
    return `₹${l % 1 === 0 ? l.toFixed(0) : l.toFixed(1)}L`;
  }

  const cr = value / 10000000;
  return `₹${cr % 1 === 0 ? cr.toFixed(0) : cr.toFixed(1)}Cr`;
};

const CustomTooltip = ({ active, payload, type = "income" }) => {
  if (!active || !payload?.length) return null;

  const data = payload[0].payload;

  return (
    <div className="bg-white shadow-lg border border-gray-100 rounded-xl p-3">
      <p className="font-semibold text-gray-800">{data.displayDate}</p>

      <p
        className={`font-medium mt-1 ${
          type === "income" ? "text-green-600" : "text-red-600"
        }`}
      >
        Total: ₹{data.totalAmount.toLocaleString("en-IN")}
      </p>

      <p className="text-xs text-gray-500 mt-2">
        Transactions: {data.transactionCount}
      </p>

      <p className="text-xs text-gray-500">
        Categories: {data.categories.join(", ")}
      </p>
    </div>
  );
};

const CustomLineChart = ({ data, type = "income" }) => {
  const chartConfig = {
    income: {
      color: "#22c55e",
      gradientId: "incomeGradient",
    },
    expense: {
      color: "#ef4444",
      gradientId: "expenseGradient",
    },
  };

  const config = chartConfig[type] || chartConfig.income;

  return (
    <div className="h-[320px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{
            top: 10,
            right: 20,
            left: 0,
            bottom: 0,
          }}
        >
          <defs>
            <linearGradient id={config.gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={config.color} stopOpacity={0.35} />
              <stop offset="95%" stopColor={config.color} stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#f1f5f9"
          />

          <XAxis
            dataKey="displayDate"
            tick={{ fontSize: 12 }}
            tickLine={false}
            axisLine={false}
          />

          <YAxis
            tickFormatter={formatCurrencyShort}
            tick={{ fontSize: 12 }}
            tickLine={false}
            axisLine={false}
            allowDecimals={false}
            domain={[0, "dataMax"]}
          />

          <Tooltip content={<CustomTooltip type={type} />} />

          <Area
            type="monotone"
            dataKey="totalAmount"
            stroke={config.color}
            strokeWidth={3}
            fill={`url(#${config.gradientId})`}
            dot={false}
            activeDot={{
              r: 6,
              stroke: config.color,
              strokeWidth: 2,
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CustomLineChart;

// import {
//   Area,
//   AreaChart,
//   CartesianGrid,
//   ResponsiveContainer,
//   Tooltip,
//   XAxis,
//   YAxis,
// } from "recharts";

// const CustomTooltip = ({
//   active,
//   payload,
//   type = "income",
// }) => {
//   if (!active || !payload?.length) return null;

//   const data = payload[0].payload;

//   return (
//     <div className="bg-white shadow-lg border border-gray-100 rounded-xl p-3">
//       <p className="font-semibold text-gray-800">
//         {data.displayDate}
//       </p>

//       <p
//         className={`font-medium mt-1 ${
//           type === "income"
//             ? "text-green-600"
//             : "text-red-600"
//         }`}
//       >
//         Total: ₹{data.totalAmount.toLocaleString()}
//       </p>

//       <p className="text-xs text-gray-500 mt-2">
//         Transactions: {data.transactionCount}
//       </p>

//       <p className="text-xs text-gray-500">
//         Categories: {data.categories.join(", ")}
//       </p>
//     </div>
//   );
// };

// const CustomLineChart = ({
//   data,
//   type = "income",
// }) => {
//   const chartConfig = {
//     income: {
//       color: "#22c55e",
//       gradientId: "incomeGradient",
//     },
//     expense: {
//       color: "#ef4444",
//       gradientId: "expenseGradient",
//     },
//   };

//   const config =
//     chartConfig[type] || chartConfig.income;

//   return (
//     <div className="h-[320px] w-full">
//       <ResponsiveContainer
//         width="100%"
//         height="100%"
//       >
//         <AreaChart
//           data={data}
//           margin={{
//             top: 10,
//             right: 20,
//             left: 0,
//             bottom: 0,
//           }}
//         >
//           <defs>
//             <linearGradient
//               id={config.gradientId}
//               x1="0"
//               y1="0"
//               x2="0"
//               y2="1"
//             >
//               <stop
//                 offset="5%"
//                 stopColor={config.color}
//                 stopOpacity={0.35}
//               />

//               <stop
//                 offset="95%"
//                 stopColor={config.color}
//                 stopOpacity={0}
//               />
//             </linearGradient>
//           </defs>

//           <CartesianGrid
//             strokeDasharray="3 3"
//             vertical={false}
//             stroke="#f1f5f9"
//           />

//           <XAxis
//             dataKey="displayDate"
//             tick={{
//               fontSize: 12,
//             }}
//             tickLine={false}
//             axisLine={false}
//           />

//           <YAxis
//             tickFormatter={(value) =>
//               `₹${(value / 1000).toFixed(0)}k`
//             }
//             tick={{
//               fontSize: 12,
//             }}
//             tickLine={false}
//             axisLine={false}
//           />

//           <Tooltip
//             content={
//               <CustomTooltip type={type} />
//             }
//           />

//           <Area
//             type="monotone"
//             dataKey="totalAmount"
//             stroke={config.color}
//             strokeWidth={3}
//             fill={`url(#${config.gradientId})`}
//             dot={false}
//             activeDot={{
//               r: 6,
//               stroke: config.color,
//               strokeWidth: 2,
//             }}
//           />
//         </AreaChart>
//       </ResponsiveContainer>
//     </div>
//   );
// };

// export default CustomLineChart;
