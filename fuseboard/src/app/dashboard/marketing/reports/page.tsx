'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import { 
  Download, Printer, Filter, Calendar,
  FileText, BarChart3, TrendingUp, Users,
  PieChart, Globe, Mail, DollarSign
} from 'lucide-react';

export default function ReportsPage() {
  const [selectedReport, setSelectedReport] = useState('overview');
  const [dateRange, setDateRange] = useState('last-30');

  const reports = [
    { id: 'overview', name: 'Marketing Overview', icon: <BarChart3 className="h-5 w-5" />, desc: 'Complete marketing performance' },
    { id: 'campaign', name: 'Campaign Analysis', icon: <Mail className="h-5 w-5" />, desc: 'Email campaign performance' },
    { id: 'website', name: 'Website Analytics', icon: <Globe className="h-5 w-5" />, desc: 'Visitor behavior and traffic' },
    { id: 'lead', name: 'Lead Generation', icon: <Users className="h-5 w-5" />, desc: 'Lead sources and conversion' },
    { id: 'roi', name: 'ROI Report', icon: <DollarSign className="h-5 w-5" />, desc: 'Revenue and return on investment' },
    { id: 'custom', name: 'Custom Report', icon: <FileText className="h-5 w-5" />, desc: 'Build your own report' },
  ];

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2 heading-font">Marketing Reports</h1>
          <p className="text-gray-400 body-font">Generate and download detailed marketing performance reports</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" icon={<Printer className="h-4 w-4" />}>
            Print
          </Button>
          <Button variant="primary" icon={<Download className="h-4 w-4" />}>
            Export PDF
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Report Selector Sidebar */}
        <div className="lg:col-span-1">
          <div className="glass-effect p-6 rounded-2xl">
            <div className="flex items-center gap-3 mb-6">
              <Filter className="h-5 w-5 text-accent" />
              <h2 className="text-lg font-semibold heading-font">Report Types</h2>
            </div>
            
            <div className="space-y-3 mb-8">
              {reports.map((report) => (
                <button
                  key={report.id}
                  onClick={() => setSelectedReport(report.id)}
                  className={`w-full text-left p-4 rounded-xl transition-all ${
                    selectedReport === report.id
                      ? 'bg-accent text-primary-dark'
                      : 'hover:bg-primary-light text-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`p-2 rounded-lg ${
                      selectedReport === report.id ? 'bg-primary-dark/20' : 'bg-accent/10'
                    }`}>
                      {report.icon}
                    </div>
                    <span className="font-medium body-font">{report.name}</span>
                  </div>
                  <p className={`text-sm ${
                    selectedReport === report.id ? 'text-primary-dark/80' : 'text-gray-500'
                  } body-font`}>
                    {report.desc}
                  </p>
                </button>
              ))}
            </div>

            <div className="border-t border-primary-light pt-6">
              <h3 className="font-medium mb-4 body-font">Date Range</h3>
              <div className="space-y-2">
                {['last-7', 'last-30', 'last-90', 'this-month', 'custom'].map((range) => (
                  <label key={range} className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="dateRange"
                      value={range}
                      checked={dateRange === range}
                      onChange={(e) => setDateRange(e.target.value)}
                      className="text-accent focus:ring-accent focus:ring-offset-primary"
                    />
                    <span className="text-gray-300 body-font">
                      {range === 'last-7' ? 'Last 7 days' :
                       range === 'last-30' ? 'Last 30 days' :
                       range === 'last-90' ? 'Last 90 days' :
                       range === 'this-month' ? 'This month' : 'Custom range'}
                    </span>
                  </label>
                ))}
              </div>
              {dateRange === 'custom' && (
                <div className="mt-4 space-y-3">
                  <input
                    type="date"
                    className="w-full p-2 bg-primary-light border border-primary-light/50 rounded-lg text-white"
                  />
                  <input
                    type="date"
                    className="w-full p-2 bg-primary-light border border-primary-light/50 rounded-lg text-white"
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Report Content */}
        <div className="lg:col-span-3">
          <div className="glass-effect p-6 rounded-2xl mb-8">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-2xl font-bold mb-2 heading-font">
                  {reports.find(r => r.id === selectedReport)?.name}
                </h2>
                <p className="text-gray-400 body-font">
                  Generated on {new Date().toLocaleDateString()} • {dateRange.replace('-', ' ')} • PDF Ready
                </p>
              </div>
              <Button variant="outline" icon={<Calendar className="h-4 w-4" />}>
                Schedule Report
              </Button>
            </div>

            {/* Report Preview */}
            <div className="border border-primary-light rounded-xl p-8 mb-8">
              <div className="flex items-center justify-center h-96">
                <div className="text-center">
                  <FileText className="h-24 w-24 text-gray-600 mx-auto mb-6" />
                  <h3 className="text-2xl font-bold mb-3 heading-font">Report Preview</h3>
                  <p className="text-gray-400 mb-6 max-w-md mx-auto body-font">
                    This is a preview of your {reports.find(r => r.id === selectedReport)?.name?.toLowerCase()} report.
                    The actual report will include detailed charts, graphs, and analysis.
                  </p>
                  <div className="flex gap-4 justify-center">
                    <Button variant="primary" icon={<Download className="h-4 w-4" />}>
                      Download PDF
                    </Button>
                    <Button variant="outline" icon={<Printer className="h-4 w-4" />}>
                      Print Report
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Report Sections */}
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-4 heading-font">Executive Summary</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-4 bg-primary/50 rounded-xl">
                    <div className="flex items-center gap-3 mb-3">
                      <TrendingUp className="h-5 w-5 text-green-400" />
                      <span className="font-medium body-font">Overall Performance</span>
                    </div>
                    <p className="text-2xl font-bold mb-1">Excellent</p>
                    <p className="text-sm text-gray-500 body-font">+24% from previous period</p>
                  </div>
                  <div className="p-4 bg-primary/50 rounded-xl">
                    <div className="flex items-center gap-3 mb-3">
                      <Users className="h-5 w-5 text-blue-400" />
                      <span className="font-medium body-font">Lead Generation</span>
                    </div>
                    <p className="text-2xl font-bold mb-1">142 New Leads</p>
                    <p className="text-sm text-gray-500 body-font">From all marketing channels</p>
                  </div>
                  <div className="p-4 bg-primary/50 rounded-xl">
                    <div className="flex items-center gap-3 mb-3">
                      <DollarSign className="h-5 w-5 text-accent" />
                      <span className="font-medium body-font">ROI</span>
                    </div>
                    <p className="text-2xl font-bold mb-1">4.8x Return</p>
                    <p className="text-sm text-gray-500 body-font">On marketing investment</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-4 heading-font">Key Metrics</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-primary-light/30">
                        <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">Metric</th>
                        <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">Current</th>
                        <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">Previous</th>
                        <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">Change</th>
                        <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">Target</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { metric: 'Website Visitors', current: '12,847', previous: '10,324', change: '+24%', target: '12,000' },
                        { metric: 'Email Open Rate', current: '42.8%', previous: '38.5%', change: '+11%', target: '40%' },
                        { metric: 'Conversion Rate', current: '4.8%', previous: '4.1%', change: '+17%', target: '4.5%' },
                        { metric: 'Cost per Lead', current: '$24.50', previous: '$28.75', change: '-15%', target: '$25.00' },
                        { metric: 'Marketing ROI', current: '4.8x', previous: '4.2x', change: '+14%', target: '4.5x' },
                      ].map((row, idx) => (
                        <tr key={idx} className="border-b border-primary-light/10 hover:bg-primary-light/20">
                          <td className="py-4 font-medium body-font">{row.metric}</td>
                          <td className="py-4 body-font">{row.current}</td>
                          <td className="py-4 text-gray-500 body-font">{row.previous}</td>
                          <td className="py-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                              row.change.startsWith('+') 
                                ? 'bg-green-500/20 text-green-400' 
                                : 'bg-red-500/20 text-red-400'
                            } body-font`}>
                              {row.change}
                            </span>
                          </td>
                          <td className="py-4">
                            <div className="flex items-center">
                              <span className="body-font">{row.target}</span>
                              {parseFloat(row.current.replace(/[^0-9.]/g, '')) > parseFloat(row.target.replace(/[^0-9.]/g, '')) ? (
                                <span className="text-green-400 text-sm ml-2">✓ Exceeded</span>
                              ) : (
                                <span className="text-yellow-400 text-sm ml-2">In progress</span>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}