import { useEffect, useState } from "react";
import { getUserDailyStats } from "../api/statsApi";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const UserAnalytics = ({ userId }) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    getUserDailyStats(userId).then(setData);
  }, [userId]);

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h3 className="font-semibold mb-4">Daily Usage</h3>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <XAxis dataKey="_id" />
          <YAxis />
          <Tooltip />
          <Line dataKey="queries" stroke="#3b82f6" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default UserAnalytics;