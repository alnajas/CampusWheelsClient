import React, { useEffect, useState } from 'react'
import { FaUsers, FaCar, FaDollarSign, FaCalendarCheck } from "react-icons/fa"
import AdminHeader from '../components/AdminHeader'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts'
import { getadminbookingAPI } from '../../services/allAPIs'

export default function Reports() {

  const [token,setToken]=useState('')
  const chartData = [
    { month: 'Jan', revenue: 4000, bookings: 140 },
    { month: 'Feb', revenue: 5800, bookings: 120 },
    { month: 'Mar', revenue: 7200, bookings: 110 },
    { month: 'Apr', revenue: 9500, bookings: 120 },
    { month: 'May', revenue: 12000, bookings: 150 },
    { month: 'Jun', revenue: 16000, bookings: 180 }
  ]


  const [bookingData, setBookingData] = useState([])
  const [totalBookings, setTotalBookings] = useState(0)


  const getBookingDetails = async() => {
    try {
      const updatedToken = token.replace(/"/g, "")
      const reqHeader = {
        Authorization: `Bearer ${updatedToken}`
      }

      const response = await getadminbookingAPI(reqHeader)
      const bookings = response.data

      setTotalBookings(bookings.length)

   
      const statusMap = bookings.reduce((acc, booking) => {
        acc[booking.status] = (acc[booking.status] || 0) + 1
        return acc
      }, {})

      const statusChartData = Object.keys(statusMap).map(status => ({
        status,
        count: statusMap[status]
      }))

      setBookingData(statusChartData)

    } catch (err) {
      console.log(err)
    }
  }


  useEffect(() => {
    setToken(sessionStorage.getItem('token'))
    if (token) {
      
      getBookingDetails()
    }
  }, [])


  return (
    <div>
      <AdminHeader />

      <div className="min-h-screen bg-teal-50 p-8 max-w-full mx-auto mt-8">

        <h1 className="text-4xl font-bold mb-8 text-teal-900 mt-5">
          Reports & Analytics
        </h1>

      
        <section className="flex justify-center mb-12">

          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <FaCalendarCheck className="w-10 h-10 mx-auto text-teal-600 mb-3" />
            <p className="text-4xl font-black">{totalBookings}</p>
            <p className="text-lg font-semibold text-gray-600">
              Total Bookings
            </p>
          </div>

        </section>

   
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">

        
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
           
              Revenue & Bookings Trend
            </h3>

            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis tickFormatter={(v) => `₹${v / 1000}K`} />
                <Tooltip />
                <Legend />

                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#10b981"
                  strokeWidth={3}
                  name="Revenue"
                />
                <Line
                  type="monotone"
                  dataKey="bookings"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  name="Bookings"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

      
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
            
              Booking Status Distribution
            </h3>

            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={bookingData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="status" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar
                  dataKey="count"
                  fill="#10b981"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

        </section>

      </div>
    </div>
  )
}
