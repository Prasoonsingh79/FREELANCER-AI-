import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

const PIE_COLORS = ['#f472b6', '#fb7185', '#fb923c', '#e879f9', '#2dd4bf'];

export const ExpensePieChart = ({ data }) => {
  const chartData = data.map((item) => ({
    name: item.category,
    value: parseFloat(item.total),
  }));

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={5}
            dataKey="value"
            stroke="none"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
            formatter={(value) => `$${value}`} 
            contentStyle={{ backgroundColor: '#ffffff', border: '1px solid rgba(244,114,182,0.3)', borderRadius: '12px', color: '#4c0519', boxShadow: '0 10px 25px -5px rgba(244,114,182,0.2)' }}
          />
          <Legend wrapperStyle={{ paddingTop: '20px' }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export const MarketTrendChart = ({ data }) => {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#fbcfe8" vertical={false} />
          <XAxis dataKey="category" stroke="#f472b6" />
          <YAxis stroke="#f472b6" />
          <Tooltip 
            cursor={{ fill: '#fce7f3', opacity: 0.6 }}
            contentStyle={{ backgroundColor: '#ffffff', border: '1px solid rgba(244,114,182,0.3)', borderRadius: '12px', color: '#4c0519', boxShadow: '0 10px 25px -5px rgba(244,114,182,0.2)' }}
          />
          <Legend />
          <Bar dataKey="user_avg" name="Your Avg Spend" fill="#f472b6" radius={[6, 6, 0, 0]} />
          <Bar dataKey="market_avg" name="Market Avg" fill="#fb7185" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
