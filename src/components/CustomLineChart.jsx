import {
    Area,
    AreaChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;

  const data = payload[0].payload;

  return (
    <div className="bg-white shadow-lg border border-gray-100 rounded-xl p-3">
      <p className="font-semibold text-gray-800">
        {data.displayDate}
      </p>

      <p className="text-green-600 font-medium mt-1">
        Total: ₹{data.totalAmount.toLocaleString()}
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

const CustomLineChart = ({ data }) => {
  return (
    <div className="h-[320px] w-full">
      <ResponsiveContainer
        width="100%"
        height="100%"
      >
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
            <linearGradient
              id="incomeGradient"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="5%"
                stopColor="#22c55e"
                stopOpacity={0.35}
              />

              <stop
                offset="95%"
                stopColor="#22c55e"
                stopOpacity={0}
              />
            </linearGradient>
          </defs>

          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#f1f5f9"
          />

          <XAxis
            dataKey="displayDate"
            tick={{
              fontSize: 12,
            }}
            tickLine={false}
            axisLine={false}
          />

          <YAxis
            tickFormatter={(value) =>
              `₹${(value / 1000).toFixed(0)}k`
            }
            tick={{
              fontSize: 12,
            }}
            tickLine={false}
            axisLine={false}
          />

          <Tooltip content={<CustomTooltip />} />

          <Area
            type="monotone"
            dataKey="totalAmount"
            stroke="#22c55e"
            strokeWidth={3}
            fill="url(#incomeGradient)"
            dot={false}
            activeDot={{
              r: 6,
              strokeWidth: 2,
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CustomLineChart;