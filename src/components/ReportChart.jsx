import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function ReportChart({ data }) {
  const chartData = {
    labels: ['Total Applications', 'Placed Students', 'Success Rate (%)', 'Total Drives'],
    datasets: [
      {
        label: 'Placement Metrics',
        data: [data.totalApplications, data.placedStudents, data.successRate, data.totalDrives],
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
      },
    ],
  };

  return <Bar data={chartData} />;
}

export default ReportChart;