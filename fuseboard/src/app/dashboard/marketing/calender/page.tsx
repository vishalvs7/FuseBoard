// /src/app/dashboard/marketing/calendar/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Plus, Save, Calendar as CalendarIcon } from 'lucide-react';

type CalendarDay = {
  date: Date;
  notes: string;
  tasks: string[];
  isToday: boolean;
  isCurrentMonth: boolean;
};

export default function MarketingCalendarPage() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [days, setDays] = useState<CalendarDay[]>([]);
  const [editingDay, setEditingDay] = useState<Date | null>(null);
  const [tempNotes, setTempNotes] = useState('');

  // Initialize calendar
  useEffect(() => {
    generateCalendarDays();
  }, [currentMonth]);

  const generateCalendarDays = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - startDate.getDay());
    
    const endDate = new Date(lastDay);
    endDate.setDate(endDate.getDate() + (6 - endDate.getDay()));
    
    const daysArray: CalendarDay[] = [];
    const currentDate = new Date(startDate);
    const today = new Date();
    
    while (currentDate <= endDate) {
      const date = new Date(currentDate);
      daysArray.push({
        date,
        notes: getStoredNotes(date),
        tasks: getStoredTasks(date),
        isToday: date.toDateString() === today.toDateString(),
        isCurrentMonth: date.getMonth() === month
      });
      
      currentDate.setDate(currentDate.getDate() + 1);
    }
    
    setDays(daysArray);
  };

  // Mock storage functions (replace with Firestore)
  const getStoredNotes = (date: Date): string => {
    const key = `calendar_notes_${date.toISOString().split('T')[0]}`;
    return localStorage.getItem(key) || '';
  };

  const getStoredTasks = (date: Date): string[] => {
    const key = `calendar_tasks_${date.toISOString().split('T')[0]}`;
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : [];
  };

  const saveNotes = (date: Date, notes: string) => {
    const key = `calendar_notes_${date.toISOString().split('T')[0]}`;
    localStorage.setItem(key, notes);
    
    // TODO: Save to Firestore
    console.log('Saving notes for', date.toDateString(), ':', notes);
  };

  const saveTasks = (date: Date, tasks: string[]) => {
    const key = `calendar_tasks_${date.toISOString().split('T')[0]}`;
    localStorage.setItem(key, JSON.stringify(tasks));
    
    // TODO: Save to Firestore
    console.log('Saving tasks for', date.toDateString(), ':', tasks);
  };

  // Navigation
  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const goToToday = () => {
    const today = new Date();
    setCurrentMonth(new Date(today.getFullYear(), today.getMonth(), 1));
    setSelectedDate(today);
  };

  // Day click handler
  const handleDayClick = (day: CalendarDay) => {
    setSelectedDate(day.date);
    setEditingDay(day.date);
    setTempNotes(day.notes);
  };

  // Save edited notes
  const handleSaveNotes = () => {
    if (editingDay) {
      saveNotes(editingDay, tempNotes);
      generateCalendarDays(); // Refresh
      setEditingDay(null);
    }
  };

  // Add task
  const handleAddTask = (date: Date, task: string) => {
    const tasks = getStoredTasks(date);
    tasks.push(task);
    saveTasks(date, tasks);
    generateCalendarDays(); // Refresh
  };

  // Month/year display
  const monthYear = currentMonth.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric'
  });

  // Weekday headers
  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="h-screen flex flex-col bg-gray-900">
      {/* Header */}
      <div className="p-6 border-b border-gray-800">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Marketing Calendar</h1>
            <p className="text-gray-400 mt-2">Plan and organize team activities</p>
          </div>
          
          <div className="flex items-center gap-4">
            <button
              onClick={goToToday}
              className="px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-gray-300 hover:text-white transition-colors"
            >
              Today
            </button>
            
            <div className="flex items-center gap-2">
              <button
                onClick={prevMonth}
                className="p-2 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-white transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              
              <h2 className="text-xl font-semibold text-white min-w-[200px] text-center">
                {monthYear}
              </h2>
              
              <button
                onClick={nextMonth}
                className="p-2 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-white transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
            
            <select className="px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50">
              <option>Month View</option>
              <option>Week View</option>
              <option>Day View</option>
            </select>
          </div>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="flex-1 overflow-auto p-6">
        <div className="h-full border border-gray-800 rounded-xl overflow-hidden">
          {/* Weekday Headers */}
          <div className="grid grid-cols-7 bg-gray-800/50 border-b border-gray-800">
            {weekdays.map((day) => (
              <div key={day} className="p-4 text-center font-medium text-gray-400">
                {day}
              </div>
            ))}
          </div>
          
          {/* Calendar Days Grid */}
          <div className="grid grid-cols-7 grid-rows-6 h-[calc(100%-60px)] divide-x divide-y divide-gray-800">
            {days.map((day, index) => (
              <div
                key={index}
                onClick={() => handleDayClick(day)}
                className={`p-3 overflow-y-auto cursor-pointer transition-colors ${
                  day.isToday
                    ? 'bg-orange-500/10 border-l-4 border-l-orange-500'
                    : 'hover:bg-gray-800/30'
                } ${!day.isCurrentMonth ? 'opacity-40' : ''}`}
              >
                {/* Date Header */}
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-sm font-medium ${
                    day.isToday
                      ? 'text-orange-500'
                      : day.isCurrentMonth
                        ? 'text-white'
                        : 'text-gray-500'
                  }`}>
                    {day.date.getDate()}
                  </span>
                  {day.isToday && (
                    <span className="text-xs px-2 py-1 bg-orange-500/20 text-orange-400 rounded-full">
                      Today
                    </span>
                  )}
                </div>
                
                {/* Notes Preview */}
                {day.notes && (
                  <div className="mb-2">
                    <div className="text-xs text-gray-400 mb-1">Notes:</div>
                    <p className="text-sm text-gray-300 line-clamp-3">
                      {day.notes}
                    </p>
                  </div>
                )}
                
                {/* Tasks Preview */}
                {day.tasks.length > 0 && (
                  <div>
                    <div className="text-xs text-gray-400 mb-1">Tasks:</div>
                    <ul className="space-y-1">
                      {day.tasks.slice(0, 2).map((task, idx) => (
                        <li key={idx} className="text-sm text-gray-300 flex items-center">
                          <div className="h-1.5 w-1.5 bg-blue-500 rounded-full mr-2" />
                          <span className="truncate">{task}</span>
                        </li>
                      ))}
                      {day.tasks.length > 2 && (
                        <li className="text-xs text-gray-500">
                          +{day.tasks.length - 2} more
                        </li>
                      )}
                    </ul>
                  </div>
                )}
                
                {/* Empty State */}
                {!day.notes && day.tasks.length === 0 && (
                  <div className="text-center py-4">
                    <Plus className="h-5 w-5 text-gray-600 mx-auto mb-2" />
                    <span className="text-sm text-gray-500">Click to add notes</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Editor Sidebar */}
      {selectedDate && (
        <div className="absolute right-0 top-0 h-full w-96 bg-gray-900 border-l border-gray-800 shadow-xl">
          <div className="p-6 h-full flex flex-col">
            {/* Sidebar Header */}
            <div className="mb-6">
              <h3 className="text-xl font-bold text-white mb-2">
                {selectedDate.toLocaleDateString('en-US', {
                  weekday: 'long',
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </h3>
              <div className="flex items-center gap-2">
                <CalendarIcon className="h-4 w-4 text-orange-500" />
                <span className="text-sm text-gray-400">Marketing Team</span>
              </div>
            </div>
            
            {/* Notes Editor */}
            <div className="flex-1 mb-6">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Daily Notes
              </label>
              <textarea
                value={tempNotes}
                onChange={(e) => setTempNotes(e.target.value)}
                placeholder="Plan your day, add meeting notes, campaign ideas, or reminders..."
                className="w-full h-64 px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-transparent resize-none"
              />
            </div>
            
            {/* Tasks Section */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Tasks
              </label>
              <div className="space-y-2">
                {getStoredTasks(selectedDate).map((task, index) => (
                  <div key={index} className="flex items-center p-2 bg-gray-800/30 rounded">
                    <div className="h-3 w-3 border border-gray-600 rounded-full mr-3" />
                    <span className="text-gray-300 flex-1">{task}</span>
                    <button className="text-gray-500 hover:text-red-400">
                      ×
                    </button>
                  </div>
                ))}
                <div className="flex items-center">
                  <input
                    type="text"
                    placeholder="Add a new task..."
                    className="flex-1 px-3 py-2 bg-gray-800/30 border border-gray-700 rounded-l-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-transparent"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        const input = e.target as HTMLInputElement;
                        if (input.value.trim()) {
                          handleAddTask(selectedDate, input.value.trim());
                          input.value = '';
                        }
                      }
                    }}
                  />
                  <button className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-r-lg text-gray-300 hover:text-white transition-colors">
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={handleSaveNotes}
                className="flex-1 py-2.5 bg-orange-500 hover:bg-orange-600 rounded-lg text-white font-medium transition-colors flex items-center justify-center"
              >
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </button>
              <button
                onClick={() => setSelectedDate(null)}
                className="px-4 py-2.5 bg-gray-800 hover:bg-gray-700 rounded-lg text-gray-300 hover:text-white transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}