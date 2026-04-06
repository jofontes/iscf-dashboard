// import Image from "next/image";

// export default function Home() {
//   return (
//     <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
//       <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
//         <Image
//           className="dark:invert"
//           src="/next.svg"
//           alt="Next.js logo"
//           width={100}
//           height={20}
//           priority
//         />
//         <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
//           <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
//             To get started, edit the page.tsx file.
//           </h1>
//           <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
//             Looking for a starting point or more instructions? Head over to{" "}
//             <a
//               href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Templates
//             </a>{" "}
//             or the{" "}
//             <a
//               href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Learning
//             </a>{" "}
//             center.
//           </p>
//         </div>
//         <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
//           <a
//             className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
//             href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             <Image
//               className="dark:invert"
//               src="/vercel.svg"
//               alt="Vercel logomark"
//               width={16}
//               height={16}
//             />
//             Deploy Now
//           </a>
//           <a
//             className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
//             href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             Documentation
//           </a>
//         </div>
//       </main>
//     </div>
//   );
// }



//-------------------

// 'use client'

// import { useEffect, useState, useCallback } from 'react'
// import { supabase } from '@/lib/supabase'
// import { Line } from 'react-chartjs-2'
// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   PointElement,
//   LineElement,
//   Title,
//   Tooltip,
//   Legend,
// } from 'chart.js'

// ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend)

// export default function Dashboard() {
//   const [measurements, setMeasurements] = useState<any[]>([])
//   const [interval, setInterval] = useState(1000)
//   const [loading, setLoading] = useState(false)

//   const fetchData = useCallback(async () => {
//     setLoading(true)
//     try {
//       const { data } = await supabase
//         .from('measurements')
//         .select('timestamp, acc_x, acc_y, acc_z, temperature')
//         .order('timestamp', { ascending: false })
//         .limit(100)
//       setMeasurements(data || [])
//     } catch (error) {
//       console.error('Erro ao buscar dados:', error)
//     } finally {
//       setLoading(false)
//     }
//   }, [])

//   useEffect(() => {
//     fetchData()
//     const timer = setInterval(fetchData, interval)
//     return () => clearInterval(timer)
//   }, [fetchData, interval])

//   const chartData = {
//     labels: measurements.map((d: any) => 
//       new Date(d.timestamp).toLocaleTimeString('pt-PT', { 
//         hour: '2-digit', 
//         minute: '2-digit', 
//         second: '2-digit' 
//       })
//     ),
//     datasets: [
//       {
//         label: 'Acc X (m/s²)',
//         data: measurements.map((d: any) => d.acc_x || 0),
//         borderColor: 'rgb(255, 99, 132)',
//         backgroundColor: 'rgba(255, 99, 132, 0.1)',
//         tension: 0.4,
//       },
//       {
//         label: 'Acc Y (m/s²)',
//         data: measurements.map((d: any) => d.acc_y || 0),
//         borderColor: 'rgb(54, 162, 235)',
//         backgroundColor: 'rgba(54, 162, 235, 0.1)',
//         tension: 0.4,
//       },
//       {
//         label: 'Acc Z (m/s²)',
//         data: measurements.map((d: any) => d.acc_z || 0),
//         borderColor: 'rgb(75, 192, 192)',
//         backgroundColor: 'rgba(75, 192, 192, 0.1)',
//         tension: 0.4,
//       },
//     ],
//   }

//   const stats = measurements.reduce((acc: any, d: any) => {
//     acc.count += 1
//     acc.acc_x_sum += d.acc_x || 0
//     acc.acc_y_sum += d.acc_y || 0
//     acc.acc_z_sum += d.acc_z || 0
//     acc.temp_sum += d.temperature || 0
//     return acc
//   }, { count: 0, acc_x_sum: 0, acc_y_sum: 0, acc_z_sum: 0, temp_sum: 0 })

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
//       <div className="container mx-auto px-6 max-w-7xl">
//         <div className="text-center mb-12">
//           <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
//             🚀 ISCF Lab1 Dashboard
//           </h1>
//           <p className="text-xl text-gray-600">Monitorização em tempo real - UR5 + OpenWeather</p>
//         </div>

//         {/* Controles */}
//         <div className="bg-white p-6 rounded-xl shadow-lg mb-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
//           <label className="text-lg font-medium">Intervalo de update:</label>
//           <select 
//             value={interval} 
//             onChange={(e) => setInterval(Number(e.target.value))}
//             className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//           >
//             <option value={1000}>1 segundo</option>
//             <option value={2000}>2 segundos</option>
//             <option value={5000}>5 segundos</option>
//             <option value={10000}>10 segundos</option>
//           </select>
//           <button 
//             onClick={fetchData}
//             disabled={loading}
//             className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 font-medium"
//           >
//             {loading ? '⏳ Atualizando...' : '🔄 Refresh Manual'}
//           </button>
//         </div>

//         <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
//           {/* Gráfico principal */}
//           <div className="bg-white p-8 rounded-2xl shadow-xl">
//             <h2 className="text-2xl font-bold mb-6 text-gray-800">📊 Acelerações em Tempo Real</h2>
//             <div className="h-96">
//               <Line 
//                 data={chartData} 
//                 options={{
//                   responsive: true,
//                   maintainAspectRatio: false,
//                   plugins: {
//                     legend: { position: 'top' as const },
//                   },
//                   scales: {
//                     y: { 
//                       title: { display: true, text: 'Aceleração (m/s²)' }
//                     }
//                   }
//                 }} 
//               />
//             </div>
//           </div>

//           {/* Stats + Últimas */}
//           <div className="space-y-6">
//             <div className="bg-gradient-to-r from-green-50 to-blue-50 p-8 rounded-2xl shadow-xl border">
//               <h3 className="text-2xl font-bold mb-6 text-gray-800">📈 Estatísticas (últimos {measurements.length} pontos)</h3>
//               <div className="grid grid-cols-2 gap-6 text-center">
//                 <div>
//                   <div className="text-3xl font-bold text-blue-600">{stats.acc_x_sum.toFixed(1)}</div>
//                   <div className="text-gray-600">Soma Acc X</div>
//                 </div>
//                 <div>
//                   <div className="text-3xl font-bold text-green-600">{(stats.temp_sum / stats.count || 0).toFixed(1)}°C</div>
//                   <div className="text-gray-600">Média Temperatura</div>
//                 </div>
//               </div>
//             </div>

//             <div className="bg-white p-6 rounded-2xl shadow-xl">
//               <h3 className="text-xl font-semibold mb-4 text-gray-800">📋 Últimas 10 medições</h3>
//               <div className="max-h-64 overflow-y-auto space-y-2">
//                 {measurements.slice(0, 10).map((m: any, i: number) => (
//                   <div key={i} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
//                     <span className="font-mono text-sm text-gray-600">
//                       {new Date(m.timestamp).toLocaleTimeString('pt-PT')}
//                     </span>
//                     <span className="font-mono text-sm">
//                       X:{m.acc_x?.toFixed(2)} Y:{m.acc_y?.toFixed(2)} Z:{m.acc_z?.toFixed(2)} 
//                       <span className="ml-2 text-orange-600">T:{m.temperature?.toFixed(1)}°C</span>
//                     </span>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }



// ultima versao minha


// 'use client'

// import { useEffect, useState, useCallback } from 'react'
// import { supabase } from '@/lib/supabase'
// import { Line } from 'react-chartjs-2'
// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   PointElement,
//   LineElement,
//   Title,
//   Tooltip,
//   Legend,
// } from 'chart.js'

// ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend)

// export default function Dashboard() {
//   const [measurements, setMeasurements] = useState<any[]>([])
//   const [interval, setInterval] = useState(1000)
//   const [timeFilter, setTimeFilter] = useState(60) // minutos
//   const [loading, setLoading] = useState(false)
//   const [stats, setStats] = useState({
//     count: 0,
//     acc_x_avg: 0,
//     acc_x_max: 0,
//     acc_x_min: 0,
//     temp_avg: 0,
//   })

//   const fetchData = useCallback(async () => {
//     setLoading(true)
//     try {
//       const cutoff = new Date(Date.now() - timeFilter * 60 * 1000).toISOString()
//       const { data } = await supabase
//         .from('measurements')
//         .select('timestamp, acc_x, acc_y, acc_z, temperature')
//         .gte('timestamp', cutoff)
//         .order('timestamp', { ascending: false })
//         .limit(100)
      
//       setMeasurements(data || [])

//       if (data && data.length > 0) {
//         const acc_x_vals = data.map((d: any) => d.acc_x || 0)
//         const temp_vals = data.map((d: any) => d.temperature || 0)
//         setStats({
//           count: data.length,
//           acc_x_avg: acc_x_vals.reduce((a: number, b: number) => a + b, 0) / data.length,
//           acc_x_max: Math.max(...acc_x_vals),
//           acc_x_min: Math.min(...acc_x_vals),
//           temp_avg: temp_vals.reduce((a: number, b: number) => a + b, 0) / data.length,
//         })
//       }
//     } catch (error) {
//       console.error('Erro ao buscar dados:', error)
//     } finally {
//       setLoading(false)
//     }
//   }, [timeFilter])

//   useEffect(() => {
//     fetchData()
//     const timer = setInterval(fetchData, interval)
//     return () => clearInterval(timer)
//   }, [fetchData, interval])

//   const downloadReport = () => {
//     const csv = [
//       'Timestamp,Acc_X,Acc_Y,Acc_Z,Temperature',
//       ...measurements.map(m => 
//         `"${new Date(m.timestamp).toLocaleString('pt-PT')}",${m.acc_x},${m.acc_y},${m.acc_z},${m.temperature}`
//       )
//     ].join('\n')
    
//     const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
//     const url = URL.createObjectURL(blob)
//     const a = document.createElement('a')
//     a.href = url
//     a.download = `iscf_lab1_report_${new Date().toISOString().slice(0, 10)}_${timeFilter}min.csv`
//     a.click()
//     URL.revokeObjectURL(url)
//   }

//   const chartData = {
//     labels: measurements.map((d: any) => 
//       new Date(d.timestamp).toLocaleTimeString('pt-PT', { 
//         hour: '2-digit', 
//         minute: '2-digit', 
//         second: '2-digit' 
//       })
//     ),
//     datasets: [
//       {
//         label: 'Acc X (m/s²)',
//         data: measurements.map((d: any) => d.acc_x || 0),
//         borderColor: 'rgb(255, 99, 132)',
//         backgroundColor: 'rgba(255, 99, 132, 0.1)',
//         tension: 0.4,
//         fill: true,
//       },
//       {
//         label: 'Acc Y (m/s²)',
//         data: measurements.map((d: any) => d.acc_y || 0),
//         borderColor: 'rgb(54, 162, 235)',
//         backgroundColor: 'rgba(54, 162, 235, 0.1)',
//         tension: 0.4,
//         fill: true,
//       },
//       {
//         label: 'Acc Z (m/s²)',
//         data: measurements.map((d: any) => d.acc_z || 0),
//         borderColor: 'rgb(75, 192, 192)',
//         backgroundColor: 'rgba(75, 192, 192, 0.1)',
//         tension: 0.4,
//         fill: true,
//       },
//     ],
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
//       <div className="container mx-auto px-6 max-w-7xl">
//         <div className="text-center mb-12">
//           <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
//             🚀 ISCF Lab1 Dashboard
//           </h1>
//           <p className="text-xl text-gray-600 mb-2">Monitorização UR5 + OpenWeather em tempo real</p>
//           <div className="text-sm text-gray-500">
//             {measurements.length} pontos | Update {interval / 1000}s | {timeFilter}min
//           </div>
//         </div>

//         {/* Controles */}
//         <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-xl mb-8 flex flex-col lg:flex-row gap-4 justify-center items-center border border-white/50">
//           <div className="flex items-center gap-4">
//             <label className="text-lg font-medium">Intervalo:</label>
//             <select 
//               value={interval} 
//               onChange={(e) => setInterval(Number(e.target.value))}
//               className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white"
//             >
//               <option value={1000}>1s</option>
//               <option value={2000}>2s</option>
//               <option value={5000}>5s</option>
//               <option value={10000}>10s</option>
//             </select>
//           </div>
          
//           <div className="flex items-center gap-4">
//             <label className="text-lg font-medium">Período:</label>
//             <select 
//               value={timeFilter} 
//               onChange={(e) => setTimeFilter(Number(e.target.value))}
//               className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 bg-white"
//             >
//               <option value={10}>10 min</option>
//               <option value={30}>30 min</option>
//               <option value={60}>1 hora</option>
//               <option value={120}>2 horas</option>
//             </select>
//           </div>

//           <div className="flex gap-2">
//             <button 
//               onClick={fetchData}
//               disabled={loading}
//               className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 font-medium transition-all"
//             >
//               {loading ? '⏳ Atualizando...' : '🔄 Refresh'}
//             </button>
//             <button 
//               onClick={downloadReport}
//               className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 font-medium transition-all"
//               title="Download CSV com estatísticas"
//             >
//               📊 Relatório CSV
//             </button>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
//           {/* Gráfico */}
//           <div className="bg-white/80 backdrop-blur-md p-8 rounded-2xl shadow-xl border border-white/50">
//             <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-2">
//               📊 Acelerações em Tempo Real
//               <span className="text-sm text-gray-500">({measurements.length} pontos)</span>
//             </h2>
//             <div className="h-96">
//               <Line 
//                 data={chartData} 
//                 options={{
//                   responsive: true,
//                   maintainAspectRatio: false,
//                   plugins: {
//                     legend: { 
//                       position: 'top' as const,
//                       labels: { padding: 20 }
//                     },
//                   },
//                   scales: {
//                     y: { 
//                       title: { 
//                         display: true, 
//                         text: 'Aceleração (m/s²)', 
//                         font: { size: 14 }
//                       },
//                       grid: { color: 'rgba(0,0,0,0.05)' }
//                     },
//                     x: {
//                       title: { 
//                         display: true, 
//                         text: 'Tempo', 
//                         font: { size: 14 }
//                       }
//                     }
//                   },
//                   animation: { duration: 1000 }
//                 }} 
//               />
//             </div>
//           </div>

//           {/* Stats + Últimas */}
//           <div className="space-y-6">
//             {/* Card Estatísticas */}
//             <div className="bg-gradient-to-r from-emerald-50 to-blue-50 p-8 rounded-2xl shadow-xl border border-white/50">
//               <h3 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-2">
//                 📈 Estatísticas
//                 <span className="text-sm bg-yellow-200 px-2 py-1 rounded-full text-xs">
//                   {timeFilter} min
//                 </span>
//               </h3>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-center">
//                 <div className="p-4 bg-white rounded-xl shadow-sm">
//                   <div className="text-3xl font-bold text-blue-600">{stats.acc_x_avg.toFixed(2)}</div>
//                   <div className="text-gray-600 mt-1">Média Acc X (m/s²)</div>
//                 </div>
//                 <div className="p-4 bg-white rounded-xl shadow-sm">
//                   <div className="text-3xl font-bold text-orange-600">{stats.temp_avg.toFixed(1)}°C</div>
//                   <div className="text-gray-600 mt-1">Média Temperatura</div>
//                 </div>
//                 <div className="p-4 bg-white rounded-xl shadow-sm">
//                   <div className="text-3xl font-bold text-red-600">{stats.acc_x_max.toFixed(2)}</div>
//                   <div className="text-gray-600 mt-1">Acc X Máx</div>
//                 </div>
//                 <div className="p-4 bg-white rounded-xl shadow-sm">
//                   <div className="text-3xl font-bold text-green-600">{stats.acc_x_min.toFixed(2)}</div>
//                   <div className="text-gray-600 mt-1">Acc X Mín</div>
//                 </div>
//               </div>
//             </div>

//             {/* Últimas medições */}
//             <div className="bg-white p-6 rounded-2xl shadow-xl border border-white/50">
//               <h3 className="text-xl font-semibold mb-4 text-gray-800">📋 Últimas 10 medições</h3>
//               <div className="max-h-80 overflow-y-auto space-y-2">
//                 {measurements.slice(0, 10).map((m: any, i: number) => (
//                   <div key={i} className="flex justify-between items-center p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl hover:shadow-md transition-all">
//                     <span className="font-mono text-sm text-gray-600 font-medium min-w-[120px]">
//                       {new Date(m.timestamp).toLocaleTimeString('pt-PT')}
//                     </span>
//                     <div className="font-mono text-sm flex gap-4">
//                       <span>X: <strong>{(m.acc_x || 0).toFixed(2)}</strong></span>
//                       <span>Y: <strong>{(m.acc_y || 0).toFixed(2)}</strong></span>
//                       <span>Z: <strong>{(m.acc_z || 0).toFixed(2)}</strong></span>
//                       <span className="ml-2 px-2 py-1 bg-orange-100 text-orange-800 rounded-full text-xs">
//                         T: {(m.temperature || 0).toFixed(1)}°C
//                       </span>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }







//-----backup sem slide cadencia


// 'use client'

// import { useEffect, useMemo, useState } from 'react'
// import { supabase } from '@/lib/supabase'
// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
//   Legend,
// } from 'recharts'

// type Reading = {
//   id?: string
//   timestamp: string
//   acc_x: number
//   acc_y: number
//   acc_z: number
//   temperature: number
// }

// export default function Dashboard() {
//   const [readings, setReadings] = useState<Reading[]>([])
//   const [currentTemp, setCurrentTemp] = useState<number | null>(null)
//   const [reportInterval, setReportInterval] = useState(10)
//   const [loading, setLoading] = useState(true)

//   useEffect(() => {
//     const fetchInitial = async () => {
//       setLoading(true)
//       const { data, error } = await supabase
//         .from('measurements')
//         .select('*')
//         .order('timestamp', { ascending: false })
//         .limit(20)

//       if (!error && data) {
//         const ordered = [...data].reverse() as Reading[]
//         setReadings(ordered)
//         if (ordered.length > 0) {
//           setCurrentTemp(ordered[ordered.length - 1].temperature ?? null)
//         }
//       }

//       setLoading(false)
//     }

//     fetchInitial()

//     const channel = supabase
//       .channel('realtime-measurements')
//       .on(
//         'postgres_changes',
//         { event: 'INSERT', schema: 'public', table: 'measurements' },
//         (payload) => {
//           const newRow = payload.new as Reading
//           setReadings((prev) => [...prev, newRow].slice(-20))
//           setCurrentTemp(newRow.temperature ?? null)
//         }
//       )
//       .subscribe()

//     return () => {
//       supabase.removeChannel(channel)
//     }
//   }, [])

//   const generateAutomaticReport = async () => {
//     const now = new Date()
//     const startTime = new Date(now.getTime() - reportInterval * 60000).toISOString()

//     const { data, error } = await supabase
//       .from('measurements')
//       .select('*')
//       .gte('timestamp', startTime)

//     if (error || !data || data.length === 0) {
//       alert('Sem dados no período.')
//       return
//     }

//     const getStats = (arr: number[]) => ({
//       avg: (arr.reduce((a, b) => a + b, 0) / arr.length).toFixed(4),
//       max: Math.max(...arr).toFixed(4),
//       min: Math.min(...arr).toFixed(4),
//     })

//     const x = getStats(data.map((r) => r.acc_x))
//     const y = getStats(data.map((r) => r.acc_y))
//     const z = getStats(data.map((r) => r.acc_z))

//     const reportBody = `RELATÓRIO
// Intervalo: ${reportInterval} min
// Amostras: ${data.length}

// Eixo X: AVG=${x.avg} MAX=${x.max} MIN=${x.min}
// Eixo Y: AVG=${y.avg} MAX=${y.max} MIN=${y.min}
// Eixo Z: AVG=${z.avg} MAX=${z.max} MIN=${z.min}`

//     const element = document.createElement('a')
//     element.href = URL.createObjectURL(
//       new Blob([reportBody], { type: 'text/plain' })
//     )
//     element.download = `relatorio_${reportInterval}min.txt`
//     element.click()
//   }

//   const sensorChart = (
//     title: string,
//     dataKey: keyof Reading,
//     color: string
//   ) => (
//     <div className="bg-white p-4 rounded-xl shadow border border-gray-100 h-64">
//       <h3 className="text-xs font-bold text-gray-400 mb-2 uppercase">{title}</h3>
//       <ResponsiveContainer width="100%" height="100%">
//         <LineChart data={readings}>
//           <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
//           <XAxis dataKey="timestamp" hide />
//           <YAxis domain={['auto', 'auto']} fontSize={10} />
//           <Tooltip />
//           <Legend />
//           <Line
//             type="monotone"
//             dataKey={dataKey}
//             stroke={color}
//             strokeWidth={2.5}
//             dot={false}
//             isAnimationActive={false}
//           />
//         </LineChart>
//       </ResponsiveContainer>
//     </div>
//   )

//   const latestRows = useMemo(() => readings.slice().reverse(), [readings])

//   if (loading) {
//     return (
//       <div className="p-20 text-center font-bold text-gray-600 uppercase tracking-widest">
//         A carregar sistema...
//       </div>
//     )
//   }

//   return (
//     <main className="p-8 bg-gray-50 min-h-screen font-sans text-gray-900">
//       <div className="max-w-7xl mx-auto">
//         <div className="flex justify-between items-center mb-8 pb-6 border-b border-gray-200">
//           <div>
//             <h1 className="text-4xl font-black text-gray-900 tracking-tighter uppercase">
//               Robot Dashboard
//             </h1>
//             <p className="text-xs font-bold text-blue-500 uppercase tracking-widest">
//               Monitorização em tempo real
//             </p>
//           </div>

//           <div className="flex items-center gap-3">
//             <div className="flex items-center gap-3 bg-white p-3 rounded-xl shadow-sm border">
//               <select
//                 value={reportInterval}
//                 onChange={(e) => setReportInterval(parseInt(e.target.value))}
//                 className="bg-transparent font-bold text-sm outline-none"
//               >
//                 <option value={10}>Últimos 10 min</option>
//                 <option value={30}>Últimos 30 min</option>
//                 <option value={60}>Última 1 hora</option>
//               </select>

//               <button
//                 onClick={generateAutomaticReport}
//                 className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition shadow-md text-sm uppercase"
//               >
//                 Exportar
//               </button>
//             </div>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
//           {sensorChart('Aceleração X', 'acc_x', '#3b82f6')}
//           {sensorChart('Aceleração Y', 'acc_y', '#10b981')}
//           {sensorChart('Aceleração Z', 'acc_z', '#f59e0b')}
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//           <div className="md:col-span-3 bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
//             <h3 className="text-lg font-bold text-gray-800 mb-2">Últimas medições</h3>
//             <div className="overflow-x-auto">
//               <table className="w-full text-sm">
//                 <thead>
//                   <tr className="text-left text-gray-500 border-b">
//                     <th className="py-2">Hora</th>
//                     <th className="py-2">X</th>
//                     <th className="py-2">Y</th>
//                     <th className="py-2">Z</th>
//                     <th className="py-2">Temp</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {latestRows.map((r, i) => (
//                     <tr key={i} className="border-b last:border-b-0">
//                       <td className="py-2">
//                         {new Date(r.timestamp).toLocaleTimeString('pt-PT')}
//                       </td>
//                       <td className="py-2">{r.acc_x?.toFixed(2)}</td>
//                       <td className="py-2">{r.acc_y?.toFixed(2)}</td>
//                       <td className="py-2">{r.acc_z?.toFixed(2)}</td>
//                       <td className="py-2">{r.temperature?.toFixed(1)}°C</td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           <div className="md:col-span-1 bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl shadow-xl flex flex-col justify-center text-white relative overflow-hidden text-center">
//             <div className="relative z-10">
//               <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
//                 Temperatura Lisboa
//               </h3>
//               <p className="text-6xl font-black tracking-tighter">
//                 {currentTemp !== null ? `${currentTemp.toFixed(1)}°` : '--'}
//               </p>
//             </div>
//             <div className="absolute -right-4 -bottom-4 text-8xl text-white/5 font-black">
//               °C
//             </div>
//           </div>
//         </div>
//       </div>
//     </main>
//   )
// }



// backup

// 'use client'

// import { useEffect, useMemo, useState } from 'react'
// import { supabase } from '@/lib/supabase'
// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
//   Legend,
// } from 'recharts'

// type Reading = {
//   id?: string
//   timestamp: string
//   acc_x: number
//   acc_y: number
//   acc_z: number
//   temperature: number
// }

// export default function Dashboard() {
//   const [readings, setReadings] = useState<Reading[]>([])
//   const [currentTemp, setCurrentTemp] = useState<number | null>(null)
//   const [reportInterval, setReportInterval] = useState(10)
//   const [cadence, setCadence] = useState(1)
//   const [loading, setLoading] = useState(true)

//   useEffect(() => {
//     const fetchInitial = async () => {
//       setLoading(true)
//       const { data, error } = await supabase
//         .from('measurements')
//         .select('*')
//         .order('timestamp', { ascending: false })
//         .limit(20)

//       if (!error && data) {
//         const ordered = [...data].reverse() as Reading[]
//         setReadings(ordered)
//         if (ordered.length > 0) {
//           setCurrentTemp(ordered[ordered.length - 1].temperature ?? null)
//         }
//       }

//       setLoading(false)
//     }

//     fetchInitial()

//     const channel = supabase
//       .channel('realtime-measurements')
//       .on(
//         'postgres_changes',
//         { event: 'INSERT', schema: 'public', table: 'measurements' },
//         (payload) => {
//           const newRow = payload.new as Reading
//           setReadings((prev) => [...prev, newRow].slice(-20))
//           setCurrentTemp(newRow.temperature ?? null)
//         }
//       )
//       .subscribe()

//     return () => {
//       supabase.removeChannel(channel)
//     }
//   }, [])

// const updateApiCadence = async (newVal: number) => {
//   setCadence(newVal)

//   try {
//     const res = await fetch('http://127.0.0.1:8000/set-interval', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify({ interval: newVal }),
//     })

//     if (!res.ok) {
//       const text = await res.text()
//       console.error('Backend respondeu mal:', res.status, text)
//     }
//   } catch (error) {
//     console.error('Erro na API Local:', error)
//   }
// }

//   const generateAutomaticReport = async () => {
//     const now = new Date()
//     const startTime = new Date(now.getTime() - reportInterval * 60000).toISOString()

//     const { data, error } = await supabase
//       .from('measurements')
//       .select('*')
//       .gte('timestamp', startTime)

//     if (error || !data || data.length === 0) {
//       alert('Sem dados no período.')
//       return
//     }

//     const getStats = (arr: number[]) => ({
//       avg: (arr.reduce((a, b) => a + b, 0) / arr.length).toFixed(4),
//       max: Math.max(...arr).toFixed(4),
//       min: Math.min(...arr).toFixed(4),
//     })

//     const x = getStats(data.map((r) => r.acc_x))
//     const y = getStats(data.map((r) => r.acc_y))
//     const z = getStats(data.map((r) => r.acc_z))

//     const reportBody = `RELATÓRIO
// Intervalo: ${reportInterval} min
// Amostras: ${data.length}

// Eixo X: AVG=${x.avg} MAX=${x.max} MIN=${x.min}
// Eixo Y: AVG=${y.avg} MAX=${y.max} MIN=${y.min}
// Eixo Z: AVG=${z.avg} MAX=${z.max} MIN=${z.min}`

//     const element = document.createElement('a')
//     element.href = URL.createObjectURL(
//       new Blob([reportBody], { type: 'text/plain' })
//     )
//     element.download = `relatorio_${reportInterval}min.txt`
//     element.click()
//   }

//   const sensorChart = (
//     title: string,
//     dataKey: keyof Reading,
//     color: string
//   ) => (
//     <div className="bg-white p-4 rounded-xl shadow border border-gray-100 h-64">
//       <h3 className="text-xs font-bold text-gray-400 mb-2 uppercase">{title}</h3>
//       <ResponsiveContainer width="100%" height="100%">
//         <LineChart data={readings}>
//           <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
//           <XAxis dataKey="timestamp" hide />
//           <YAxis domain={['auto', 'auto']} fontSize={10} />
//           <Tooltip />
//           <Legend />
//           <Line
//             type="monotone"
//             dataKey={dataKey}
//             stroke={color}
//             strokeWidth={2.5}
//             dot={false}
//             isAnimationActive={false}
//           />
//         </LineChart>
//       </ResponsiveContainer>
//     </div>
//   )

//   const latestRows = useMemo(() => readings.slice().reverse(), [readings])

//   if (loading) {
//     return (
//       <div className="p-20 text-center font-bold text-gray-600 uppercase tracking-widest">
//         A carregar sistema...
//       </div>
//     )
//   }

//   return (
//     <main className="p-8 bg-gray-50 min-h-screen font-sans text-gray-900">
//       <div className="max-w-7xl mx-auto">
//         <div className="flex justify-between items-center mb-8 pb-6 border-b border-gray-200">
//           <div>
//             <h1 className="text-4xl font-black text-gray-900 tracking-tighter uppercase">
//               Robot Dashboard
//             </h1>
//             <p className="text-xs font-bold text-blue-500 uppercase tracking-widest">
//               Monitorização em tempo real
//             </p>
//           </div>

//           <div className="flex items-center gap-3">
//             <div className="flex items-center gap-3 bg-white p-3 rounded-xl shadow-sm border">
//               <select
//                 value={reportInterval}
//                 onChange={(e) => setReportInterval(parseInt(e.target.value))}
//                 className="bg-transparent font-bold text-sm outline-none"
//               >
//                 <option value={10}>Últimos 10 min</option>
//                 <option value={30}>Últimos 30 min</option>
//                 <option value={60}>Última 1 hora</option>
//               </select>

//               <button
//                 onClick={generateAutomaticReport}
//                 className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition shadow-md text-sm uppercase"
//               >
//                 Exportar
//               </button>
//             </div>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
//           {sensorChart('Aceleração X', 'acc_x', '#3b82f6')}
//           {sensorChart('Aceleração Y', 'acc_y', '#10b981')}
//           {sensorChart('Aceleração Z', 'acc_z', '#f59e0b')}
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//           <div className="md:col-span-3 bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
//             <div className="flex justify-between items-center mb-6">
//               <div>
//                 <h3 className="text-lg font-bold text-gray-800">Cadência de Extração</h3>
//                 <p className="text-sm text-gray-400">Deslize para mudar</p>
//               </div>
//               <div className="bg-blue-50 text-blue-700 text-3xl font-black px-6 py-3 rounded-2xl border-2 border-blue-100 shadow-inner">
//                 {cadence}s
//               </div>
//             </div>

//             <input
//               type="range"
//               min="1"
//               max="5"
//               step="1"
//               value={cadence}
//               onChange={(e) => updateApiCadence(parseInt(e.target.value))}
//               className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
//             />
//           </div>

//           <div className="md:col-span-1 bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl shadow-xl flex flex-col justify-center text-white relative overflow-hidden text-center">
//             <div className="relative z-10">
//               <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
//                 Temperatura Lisboa
//               </h3>
//               <p className="text-6xl font-black tracking-tighter">
//                 {currentTemp !== null ? `${currentTemp.toFixed(1)}°` : '--'}
//               </p>
//             </div>
//             <div className="absolute -right-4 -bottom-4 text-8xl text-white/5 font-black">
//               °C
//             </div>
//           </div>
//         </div>
//       </div>
//     </main>
//   )
// }



//ultimo backup a funcionar antes da autenticacao----------------------------------------------------------------------------------

// 'use client'

// import { useEffect, useMemo, useState } from 'react'
// import { supabase } from '@/lib/supabase'
// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
//   Legend,
// } from 'recharts'

// type Reading = {
//   id?: string
//   timestamp: string
//   acc_x: number
//   acc_y: number
//   acc_z: number
//   temperature: number
// }

// export default function Dashboard() {
//   const [readings, setReadings] = useState<Reading[]>([])
//   const [currentTemp, setCurrentTemp] = useState<number | null>(null)
//   const [reportInterval, setReportInterval] = useState(10)
//   const [cadence, setCadence] = useState(1)
//   const [loading, setLoading] = useState(true)

//   useEffect(() => {
//     const fetchInitial = async () => {
//       setLoading(true)
//       const { data, error } = await supabase
//         .from('measurements')
//         .select('*')
//         .order('timestamp', { ascending: false })
//         .limit(20)

//       if (!error && data) {
//         const ordered = [...data].reverse() as Reading[]
//         setReadings(ordered)
//         if (ordered.length > 0) {
//           setCurrentTemp(ordered[ordered.length - 1].temperature ?? null)
//         }
//       }

//       setLoading(false)
//     }

//     fetchInitial()

//     const channel = supabase
//       .channel('realtime-measurements')
//       .on(
//         'postgres_changes',
//         { event: 'INSERT', schema: 'public', table: 'measurements' },
//         (payload) => {
//           const newRow = payload.new as Reading
//           setReadings((prev) => [...prev, newRow].slice(-20))
//           setCurrentTemp(newRow.temperature ?? null)
//         }
//       )
//       .subscribe()

//     return () => {
//       supabase.removeChannel(channel)
//     }
//   }, [])

//   const updateApiCadence = async (newVal: number) => {
//     setCadence(newVal)

//     try {
//       const res = await fetch('http://127.0.0.1:8000/set-interval', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({ interval: newVal }),
//       })

//       if (!res.ok) {
//         const text = await res.text()
//         console.error('Backend respondeu mal:', res.status, text)
//       }
//     } catch (error) {
//       console.error('Erro na API Local:', error)
//     }
//   }

//   const generateAutomaticReport = async () => {
//     const now = new Date()
//     const startTime = new Date(now.getTime() - reportInterval * 60000).toISOString()

//     const { data, error } = await supabase
//       .from('measurements')
//       .select('*')
//       .gte('timestamp', startTime)

//     if (error || !data || data.length === 0) {
//       alert('Sem dados no período.')
//       return
//     }

//     const getStats = (arr: number[]) => ({
//       avg: (arr.reduce((a, b) => a + b, 0) / arr.length).toFixed(4),
//       max: Math.max(...arr).toFixed(4),
//       min: Math.min(...arr).toFixed(4),
//     })

//     const x = getStats(data.map((r) => r.acc_x))
//     const y = getStats(data.map((r) => r.acc_y))
//     const z = getStats(data.map((r) => r.acc_z))

//     const reportBody = `RELATÓRIO
// Intervalo: ${reportInterval} min
// Amostras: ${data.length}

// Eixo X: AVG=${x.avg} MAX=${x.max} MIN=${x.min}
// Eixo Y: AVG=${y.avg} MAX=${y.max} MIN=${y.min}
// Eixo Z: AVG=${z.avg} MAX=${z.max} MIN=${z.min}`

//     const element = document.createElement('a')
//     element.href = URL.createObjectURL(
//       new Blob([reportBody], { type: 'text/plain' })
//     )
//     element.download = `relatorio_${reportInterval}min.txt`
//     element.click()
//   }

//   const sensorChart = (
//     title: string,
//     dataKey: keyof Reading,
//     color: string
//   ) => (
//     <div className="bg-white p-4 rounded-xl shadow border border-gray-100 h-64">
//       <h3 className="text-xs font-bold text-gray-400 mb-2 uppercase">{title}</h3>
//       <ResponsiveContainer width="100%" height="100%">
//         <LineChart data={readings}>
//           <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
//           <XAxis dataKey="timestamp" hide />
//           <YAxis domain={['auto', 'auto']} fontSize={10} />
//           <Tooltip />
//           <Legend />
//           <Line
//             type="monotone"
//             dataKey={dataKey}
//             stroke={color}
//             strokeWidth={2.5}
//             dot={false}
//             isAnimationActive={false}
//           />
//         </LineChart>
//       </ResponsiveContainer>
//     </div>
//   )

//   const latestRows = useMemo(() => readings.slice().reverse(), [readings])

//   if (loading) {
//     return (
//       <div className="p-20 text-center font-bold text-gray-600 uppercase tracking-widest">
//         A carregar sistema...
//       </div>
//     )
//   }

//   return (
//     <main className="p-8 bg-gray-50 min-h-screen font-sans text-gray-900">
//       <div className="max-w-7xl mx-auto">
//         <div className="flex justify-between items-center mb-8 pb-6 border-b border-gray-200">
//           <div>
//             <h1 className="text-4xl font-black text-gray-900 tracking-tighter uppercase">
//               Robot Dashboard
//             </h1>
//             <p className="text-xs font-bold text-blue-500 uppercase tracking-widest">
//               Monitorização em tempo real
//             </p>
//           </div>

//           <div className="flex items-center gap-3">
//             <div className="flex items-center gap-3 bg-white p-3 rounded-xl shadow-sm border">
//               <select
//                 value={reportInterval}
//                 onChange={(e) => setReportInterval(parseInt(e.target.value))}
//                 className="bg-transparent font-bold text-sm outline-none"
//               >
//                 <option value={10}>Últimos 10 min</option>
//                 <option value={30}>Últimos 30 min</option>
//                 <option value={60}>Última 1 hora</option>
//               </select>

//               <button
//                 onClick={generateAutomaticReport}
//                 className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition shadow-md text-sm uppercase"
//               >
//                 Exportar
//               </button>
//             </div>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
//           {sensorChart('Aceleração X', 'acc_x', '#3b82f6')}
//           {sensorChart('Aceleração Y', 'acc_y', '#10b981')}
//           {sensorChart('Aceleração Z', 'acc_z', '#f59e0b')}
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//           <div className="md:col-span-3 bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
//             <div className="flex justify-between items-center mb-6">
//               <div>
//                 <h3 className="text-lg font-bold text-gray-800">Cadência de Extração</h3>
//                 <p className="text-sm text-gray-400">Deslize para mudar</p>
//               </div>
//               <div className="bg-blue-50 text-blue-700 text-3xl font-black px-6 py-3 rounded-2xl border-2 border-blue-100 shadow-inner">
//                 {cadence}s
//               </div>
//             </div>

//             <input
//               type="range"
//               min="1"
//               max="5"
//               step="1"
//               value={cadence}
//               onChange={(e) => updateApiCadence(parseInt(e.target.value))}
//               className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
//             />
//           </div>

//           <div className="md:col-span-1 bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl shadow-xl flex flex-col justify-center text-white relative overflow-hidden text-center">
//             <div className="relative z-10">
//               <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
//                 Temperatura Lisboa
//               </h3>
//               <p className="text-6xl font-black tracking-tighter">
//                 {currentTemp !== null ? `${currentTemp.toFixed(1)}°` : '--'}
//               </p>
//             </div>
//             <div className="absolute -right-4 -bottom-4 text-8xl text-white/5 font-black">
//               °C
//             </div>
//           </div>
//         </div>
//       </div>
//     </main>
//   )
// }



//ultimo backup a funcionar antes da autenticacao----------------------------------------------------------------------------------



'use client'

import { useEffect, useMemo, useState } from 'react'
import { supabase } from '@/lib/supabase'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'

type Reading = {
  id?: string
  timestamp: string
  acc_x: number
  acc_y: number
  acc_z: number
  temperature: number
}

export default function Dashboard() {
  const [readings, setReadings] = useState<Reading[]>([])
  const [currentTemp, setCurrentTemp] = useState<number | null>(null)
  const [reportInterval, setReportInterval] = useState(10)
  const [cadence, setCadence] = useState(1)
  const [loading, setLoading] = useState(true)

  const [user, setUser] = useState<any>(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSignUpOpen, setIsSignUpOpen] = useState(false)

  useEffect(() => {
    const initAuth = async () => {
      const { data } = await supabase.auth.getSession()
      setUser(data.session?.user || null)
      setLoading(false)
    }

    initAuth()

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null)
    })

    return () => {
      authListener.subscription.unsubscribe()
    }
  }, [])

  useEffect(() => {
    if (!user) {
      setReadings([])
      setCurrentTemp(null)
      return
    }

    const fetchInitial = async () => {
      setLoading(true)
      const { data, error } = await supabase
        .from('measurements')
        .select('*')
        .order('timestamp', { ascending: false })
        .limit(20)

      if (!error && data) {
        const ordered = [...data].reverse() as Reading[]
        setReadings(ordered)
        if (ordered.length > 0) {
          setCurrentTemp(ordered[ordered.length - 1].temperature ?? null)
        }
      }

      setLoading(false)
    }

    fetchInitial()

    const channel = supabase
      .channel('realtime-measurements')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'measurements' },
        (payload) => {
          const newRow = payload.new as Reading
          setReadings((prev) => [...prev, newRow].slice(-20))
          setCurrentTemp(newRow.temperature ?? null)
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [user])

  const handleLogin = async () => {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) alert('Erro de Acesso: ' + error.message)
  }

  const handleSignUp = async () => {
    const { error } = await supabase.auth.signUp({ email, password })
    if (error) alert('Erro ao criar conta: ' + error.message)
    else {
      alert('Conta criada com sucesso! Se o Supabase pedir confirmação por email, confirma o email antes de entrar.')
      setIsSignUpOpen(false)
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    setUser(null)
    setReadings([])
    setCurrentTemp(null)
  }

  const updateApiCadence = async (newVal: number) => {
    setCadence(newVal)

    try {
      const res = await fetch('http://127.0.0.1:8000/set-interval', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ interval: newVal }),
      })

      if (!res.ok) {
        const text = await res.text()
        console.error('Backend respondeu mal:', res.status, text)
      }
    } catch (error) {
      console.error('Erro na API Local:', error)
    }
  }

  const generateAutomaticReport = async () => {
    const now = new Date()
    const startTime = new Date(now.getTime() - reportInterval * 60000).toISOString()

    const { data, error } = await supabase
      .from('measurements')
      .select('*')
      .gte('timestamp', startTime)

    if (error || !data || data.length === 0) {
      alert('Sem dados no período.')
      return
    }

    const getStats = (arr: number[]) => ({
      avg: (arr.reduce((a, b) => a + b, 0) / arr.length).toFixed(4),
      max: Math.max(...arr).toFixed(4),
      min: Math.min(...arr).toFixed(4),
    })

    const x = getStats(data.map((r) => r.acc_x))
    const y = getStats(data.map((r) => r.acc_y))
    const z = getStats(data.map((r) => r.acc_z))

    const reportBody = `RELATÓRIO
Intervalo: ${reportInterval} min
Amostras: ${data.length}

Eixo X: AVG=${x.avg} MAX=${x.max} MIN=${x.min}
Eixo Y: AVG=${y.avg} MAX=${y.max} MIN=${y.min}
Eixo Z: AVG=${z.avg} MAX=${z.max} MIN=${z.min}`

    const element = document.createElement('a')
    element.href = URL.createObjectURL(new Blob([reportBody], { type: 'text/plain' }))
    element.download = `relatorio_${reportInterval}min.txt`
    element.click()
  }

  const sensorChart = (title: string, dataKey: keyof Reading, color: string) => (
    <div className="bg-white p-4 rounded-xl shadow border border-gray-100 h-64">
      <h3 className="text-xs font-bold text-gray-400 mb-2 uppercase">{title}</h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={readings}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
          <XAxis dataKey="timestamp" hide />
          <YAxis domain={['auto', 'auto']} fontSize={10} />
          <Tooltip />
          <Legend />
          <Line
            type="monotone"
            dataKey={dataKey}
            stroke={color}
            strokeWidth={2.5}
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )

  const latestRows = useMemo(() => readings.slice().reverse(), [readings])

  if (loading) {
    return (
      <div className="p-20 text-center font-bold text-gray-600 uppercase tracking-widest">
        A carregar sistema...
      </div>
    )
  }

  if (!user) {
    return (
      <main className="flex items-center justify-center min-h-screen bg-blue-50 p-6 relative">
        {isSignUpOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-6">
            <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md border border-gray-100">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">
                  Criar Nova Conta
                </h2>
                <button onClick={() => setIsSignUpOpen(false)} className="text-gray-400 hover:text-red-500 text-2xl">
                  ✕
                </button>
              </div>
              <div className="space-y-4 text-left">
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Email para Registo</label>
                  <input
                    type="email"
                    placeholder="example@gmail.com"
                    className="w-full p-4 bg-gray-50 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-green-500 transition text-black font-medium"
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Password (Min. 6 caracteres)</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full p-4 bg-gray-50 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-green-500 transition text-black"
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <button
                  onClick={handleSignUp}
                  className="w-full bg-green-600 text-white font-black py-4 rounded-xl hover:bg-green-700 transition shadow-lg uppercase tracking-widest text-sm"
                >
                  Finalizar Registo
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md border border-gray-100 text-center">
          <span className="text-5xl">🛡️</span>
          <h1 className="text-3xl font-black text-gray-900 mt-4 tracking-tighter uppercase">Acesso</h1>
          <p className="text-sm text-gray-500 mt-1 mb-8 text-balance text-black font-medium">
            Inicie sessão para monitorizar.
          </p>

          <div className="space-y-4 text-left">
            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Email</label>
              <input
                type="email"
                placeholder="exemplo@robot.com"
                className="w-full p-4 bg-gray-50 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition text-black font-medium"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full p-4 bg-gray-50 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition text-black"
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <button
              onClick={handleLogin}
              className="w-full bg-blue-600 text-white font-black py-4 rounded-xl hover:bg-blue-700 transition shadow-lg uppercase tracking-widest text-sm"
            >
              Entrar no Sistema
            </button>
            <button
              onClick={() => setIsSignUpOpen(true)}
              className="w-full text-blue-600 font-bold py-2 text-xs hover:underline uppercase tracking-widest"
            >
              Ainda não tem conta? Registe-se aqui
            </button>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="p-8 bg-gray-50 min-h-screen font-sans text-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8 pb-6 border-b border-gray-200">
          <div>
            <h1 className="text-4xl font-black text-gray-900 tracking-tighter uppercase">
              Robot Dashboard
            </h1>
            <p className="text-xs font-bold text-blue-500 uppercase tracking-widest">
              Sessão Ativa: {user.email}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-3 bg-white p-3 rounded-xl shadow-sm border">
              <select
                value={reportInterval}
                onChange={(e) => setReportInterval(parseInt(e.target.value))}
                className="bg-transparent font-bold text-sm outline-none"
              >
                <option value={10}>Últimos 10 min</option>
                <option value={30}>Últimos 30 min</option>
                <option value={60}>Última 1 hora</option>
              </select>

              <button
                onClick={generateAutomaticReport}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition shadow-md text-sm uppercase"
              >
                Exportar
              </button>
            </div>

            <button
              onClick={handleLogout}
              className="bg-red-50 text-red-600 border border-red-100 font-bold py-3 px-6 rounded-xl hover:bg-red-100 transition text-sm uppercase"
            >
              Sair
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {sensorChart('Aceleração X', 'acc_x', '#3b82f6')}
          {sensorChart('Aceleração Y', 'acc_y', '#10b981')}
          {sensorChart('Aceleração Z', 'acc_z', '#f59e0b')}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="md:col-span-3 bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-lg font-bold text-gray-800">Cadência de Extração</h3>
                <p className="text-sm text-gray-400">Deslize para mudar</p>
              </div>
              <div className="bg-blue-50 text-blue-700 text-3xl font-black px-6 py-3 rounded-2xl border-2 border-blue-100 shadow-inner">
                {cadence}s
              </div>
            </div>

            <input
              type="range"
              min="1"
              max="5"
              step="1"
              value={cadence}
              onChange={(e) => updateApiCadence(parseInt(e.target.value))}
              className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          <div className="md:col-span-1 bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl shadow-xl flex flex-col justify-center text-white relative overflow-hidden text-center">
            <div className="relative z-10">
              <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                Temperatura Lisboa
              </h3>
              <p className="text-6xl font-black tracking-tighter">
                {currentTemp !== null ? `${currentTemp.toFixed(1)}°` : '--'}
              </p>
            </div>
            <div className="absolute -right-4 -bottom-4 text-8xl text-white/5 font-black">
              °C
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}