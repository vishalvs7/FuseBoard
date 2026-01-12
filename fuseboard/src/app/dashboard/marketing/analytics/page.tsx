'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import { 
  BarChart3, TrendingUp, Users, MousePointer, 
  Calendar, Filter, Download, Eye,
  ArrowUpRight, ArrowDownRight
} from 'lucide-react';

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState('30d');

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2 heading-font">Marketing Analytics</h1>
          <p className="text-gray-400 body-font">Deep dive into your marketing performance and metrics</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" icon={<Calendar className="h-4 w-4" />}>
            Last {timeRange === '7d' ? '7' : timeRange === '30d' ? '30' : '90'} days
          </Button>
          <Button variant="outline" icon={<Filter className="h-4 w-4" />}>
            Filter
          </Button>
          <Button variant="primary" icon={<Download className="h-4 w-4" />}>
            Export
          </Button>
        </div>
      </div>

      {/* Metrics Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Visits', value: '12.8K', change: '+24%', icon: <Eye />, color: 'blue' },
          { label: 'Avg. Session', value: '3m 42s', change: '+12%', icon: <BarChart3 />, color: 'green' },
          { label: 'Bounce Rate', value: '42%', change: '-8%', icon: <TrendingUp />, color: 'yellow' },
          { label: 'Conversion', value: '4.8%', change: '+18%', icon: <MousePointer />, color: 'purple' },
        ].map((metric, idx) => (
          <div key={idx} className="glass-effect p-4 rounded-xl">
            <div className="flex items-center justify-between mb-3">
              <div className={`p-2 rounded-lg bg-${metric.color}-500/20`}>
                <div className={`text-${metric.color}-400`}>{metric.icon}</div>
              </div>
              <div className={`flex items-center ${metric.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                {metric.change.startsWith('+') ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
                <span className="text-sm font-medium">{metric.change}</span>
              </div>
            </div>
            <p className="text-2xl font-bold mb-1">{metric.value}</p>
            <p className="text-sm text-gray-500 body-font">{metric.label}</p>
          </div>
        ))}
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Traffic Chart */}
        <div className="glass-effect p-6 rounded-2xl">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold heading-font">Website Traffic</h2>
            <div className="flex gap-2">
              {['7d', '30d', '90d'].map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={`px-3 py-1 rounded text-sm ${
                    timeRange === range
                      ? 'bg-accent text-primary-dark font-medium'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>
          <div className="h-64 flex flex-col justify-end">
            <div className="flex items-end h-48 gap-2">
              {[65, 80, 45, 90, 75, 85, 95, 70, 85, 90, 75, 80, 95, 85, 75, 90, 85, 95, 80, 75, 85, 90, 95, 85, 75, 80, 90, 95, 85, 75].map((height, i) => (
                <div
                  key={i}
                  className="flex-1 bg-gradient-to-t from-accent to-accent-light rounded-t"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
            <div className="flex justify-between mt-4 text-sm text-gray-500">
              <span>Week 1</span>
              <span>Week 2</span>
              <span>Week 3</span>
              <span>Week 4</span>
            </div>
          </div>
        </div>

        {/* Traffic Sources */}
        <div className="glass-effect p-6 rounded-2xl">
          <h2 className="text-xl font-semibold mb-6 heading-font">Traffic Sources</h2>
          <div className="space-y-4">
            {[
              { source: 'Organic Search', percent: 42, visits: '5,382', color: 'bg-green-500' },
              { source: 'Direct', percent: 28, visits: '3,592', color: 'bg-blue-500' },
              { source: 'Social Media', percent: 18, visits: '2,315', color: 'bg-purple-500' },
              { source: 'Email', percent: 12, visits: '1,540', color: 'bg-accent' },
            ].map((item, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex justify-between">
                  <span className="body-font">{item.source}</span>
                  <span className="font-medium body-font">{item.percent}%</span>
                </div>
                <div className="h-2 bg-primary-light rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${item.color} rounded-full`}
                    style={{ width: `${item.percent}%` }}
                  />
                </div>
                <div className="flex justify-between text-sm text-gray-500">
                  <span>{item.visits} visits</span>
                  <span>{Math.round(item.percent * 12847 / 100).toLocaleString()} total</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Page Performance */}
      <div className="glass-effect p-6 rounded-2xl">
        <h2 className="text-xl font-semibold mb-6 heading-font">Top Performing Pages</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-primary-light/30">
                <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">Page</th>
                <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">Visits</th>
                <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">Avg. Time</th>
                <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">Bounce Rate</th>
                <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">Conversions</th>
              </tr>
            </thead>
            <tbody>
              {[
                { page: '/pricing', visits: '2,841', time: '4m 12s', bounce: '32%', conversions: '128' },
                { page: '/features', visits: '2,154', time: '3m 45s', bounce: '38%', conversions: '96' },
                { page: '/blog/post-1', visits: '1,987', time: '5m 20s', bounce: '28%', conversions: '42' },
                { page: '/contact', visits: '1,542', time: '2m 15s', bounce: '45%', conversions: '84' },
                { page: '/about', visits: '1,248', time: '3m 10s', bounce: '40%', conversions: '31' },
              ].map((row, idx) => (
                <tr key={idx} className="border-b border-primary-light/10 hover:bg-primary-light/20">
                  <td className="py-4">
                    <div className="font-medium body-font">{row.page}</div>
                    <div className="text-sm text-gray-500">https://yourdomain.com{row.page}</div>
                  </td>
                  <td className="py-4 font-medium body-font">{row.visits}</td>
                  <td className="py-4 body-font">{row.time}</td>
                  <td className="py-4">
                    <div className="flex items-center">
                      <div className={`w-16 h-2 rounded-full mr-2 ${
                        parseInt(row.bounce) < 35 ? 'bg-green-500' :
                        parseInt(row.bounce) < 45 ? 'bg-yellow-500' : 'bg-red-500'
                      }`} />
                      <span className="body-font">{row.bounce}</span>
                    </div>
                  </td>
                  <td className="py-4">
                    <div className="flex items-center">
                      <span className="font-medium body-font">{row.conversions}</span>
                      <span className="text-green-400 text-sm ml-2">(+{Math.floor(Math.random() * 20) + 5}%)</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}