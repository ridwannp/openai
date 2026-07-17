import { Pie } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'

ChartJS.register(ArcElement, Tooltip, Legend)

export default function PieChart({ data }) {
  const labels = Object.keys(data).map(label => label.charAt(0).toUpperCase() + label.slice(1))
  const values = Object.values(data)
  return (
    <div className='max-w-sm mx-auto'>
      <Pie
        data={{
          labels,
          datasets: [{ data: values, backgroundColor: ['#52c41a', '#faad14', '#f5222d'] }]
        }}
        options={{
          plugins: {
            legend: {
              labels: {
                color: '#ffffff' // ✅ Label putih
              }
            },
            tooltip: {
              bodyColor: '#ffffff',
              titleColor: '#ffffff',
              backgroundColor: '#1f1f1f'
            }
          }
        }}
      />
    </div>
  )
}
