import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

export default function TaskChart({ data }) {
  const chart = [
    { name: "Pending", value: data.pending },
    { name: "In Progress", value: data.progress },
    { name: "Completed", value: data.completed }
  ];
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={chart} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={85} label>
            {chart.map((_, i) => <Cell key={i} />)}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
