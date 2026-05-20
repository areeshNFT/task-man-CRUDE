'use client';
import React, { useState, useEffect } from 'react';
import { Plus, Trash2, CheckCircle2, Circle, Calendar, AlertCircle } from 'lucide-react';

const TaskManager = () => {
  // State Management
  const [tasks, setTasks] = useState([]);
  const [formData, setFormData] = useState({ title: '', description: '', dueDate: '', priority: 'medium' });
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState('all');
  const [errors, setErrors] = useState({});
  const [showForm, setShowForm] = useState(false);

  // Load tasks from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('tasks');
    if (saved) {
      try {
        setTasks(JSON.parse(saved));
      } catch (err) {
        console.error('Error loading tasks:', err);
      }
    }
  }, []);

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Form Validation
  const validateForm = () => {
    const newErrors = {};
    if (!formData.title.trim()) {
      newErrors.title = 'Task title is required';
    }
    if (formData.title.trim().length < 3) {
      newErrors.title = 'Title must be at least 3 characters';
    }
    if (formData.description.trim().length > 500) {
      newErrors.description = 'Description must be under 500 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // CRUD Operations
  const handleAddTask = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    if (editingId) {
      setTasks(tasks.map(t => 
        t.id === editingId 
          ? { ...t, ...formData, updatedAt: new Date().toISOString() }
          : t
      ));
      setEditingId(null);
    } else {
      const newTask = {
        id: Date.now(),
        ...formData,
        completed: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setTasks([newTask, ...tasks]);
    }

    setFormData({ title: '', description: '', dueDate: '', priority: 'medium' });
    setShowForm(false);
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const handleToggleComplete = (id) => {
    setTasks(tasks.map(t =>
      t.id === id
        ? { ...t, completed: !t.completed, updatedAt: new Date().toISOString() }
        : t
    ));
  };

  const handleEditTask = (task) => {
    setFormData({
      title: task.title,
      description: task.description,
      dueDate: task.dueDate,
      priority: task.priority,
    });
    setEditingId(task.id);
    setShowForm(true);
    setErrors({});
  };

  const handleCancel = () => {
    setFormData({ title: '', description: '', dueDate: '', priority: 'medium' });
    setEditingId(null);
    setShowForm(false);
    setErrors({});
  };

  // Filtering Logic
  const filteredTasks = tasks.filter(task => {
    if (filter === 'completed') return task.completed;
    if (filter === 'pending') return !task.completed;
    if (filter === 'high') return task.priority === 'high' && !task.completed;
    return true;
  });

  // Sorting by due date
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (a.dueDate && b.dueDate) {
      return new Date(a.dueDate) - new Date(b.dueDate);
    }
    return 0;
  });

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    pending: tasks.filter(t => !t.completed).length,
    highPriority: tasks.filter(t => t.priority === 'high' && !t.completed).length,
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return 'from-red-500/20 to-red-600/20 border-red-500/40';
      case 'medium': return 'from-amber-500/20 to-amber-600/20 border-amber-500/40';
      case 'low': return 'from-blue-500/20 to-blue-600/20 border-blue-500/40';
      default: return 'from-slate-500/20 to-slate-600/20 border-slate-500/40';
    }
  };

  const getPriorityBadge = (priority) => {
    switch(priority) {
      case 'high': return 'bg-red-500/20 text-red-300 border border-red-500/40';
      case 'medium': return 'bg-amber-500/20 text-amber-300 border border-amber-500/40';
      case 'low': return 'bg-blue-500/20 text-blue-300 border border-blue-500/40';
      default: return 'bg-slate-500/20 text-slate-300';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100 p-6 md:p-8">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-4xl mx-auto neon-panel">
        {/* Header */}
        <div className="mb-8 animate-fadeIn">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center shadow-neon">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight neon-text">Task Manager</h1>
          </div>
          <p className="text-slate-400">Stay organized and boost your productivity</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Tasks', value: stats.total, icon: '📋', color: 'from-slate-700 to-slate-600' },
            { label: 'Completed', value: stats.completed, icon: '✓', color: 'from-green-700 to-emerald-600' },
            { label: 'Pending', value: stats.pending, icon: '⏳', color: 'from-amber-700 to-yellow-600' },
            { label: 'High Priority', value: stats.highPriority, icon: '🔥', color: 'from-red-700 to-rose-600' },
          ].map((stat, idx) => (
            <div
              key={idx}
              className={`bg-gradient-to-br ${stat.color} rounded-lg p-4 border border-white/10 backdrop-blur-sm hover:border-white/20 transition-colors`}
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              <div className="text-2xl mb-2">{stat.icon}</div>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-xs text-slate-300 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-6 pb-4 border-b border-slate-700/50">
          {[
            { id: 'all', label: 'All Tasks' },
            { id: 'pending', label: 'Pending' },
            { id: 'completed', label: 'Completed' },
            { id: 'high', label: 'High Priority' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                filter === tab.id
                  ? 'bg-cyan-600 text-white'
                  : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700/50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Add Task Button */}
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="neon-button mb-6 w-full flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Add New Task
          </button>
        )}

        {/* Add/Edit Task Form */}
        {showForm && (
          <form
            onSubmit={handleAddTask}
            className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 mb-6 backdrop-blur-sm animate-slideDown"
          >
            <h3 className="text-xl font-semibold mb-4">{editingId ? 'Edit Task' : 'Create New Task'}</h3>
            
            {/* Title Field */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2 text-slate-200">Task Title *</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="What needs to be done?"
                className={`w-full bg-slate-900/50 border rounded-lg px-4 py-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all ${
                  errors.title ? 'border-red-500' : 'border-slate-600'
                }`}
              />
              {errors.title && (
                <p className="mt-1 text-sm text-red-400 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" /> {errors.title}
                </p>
              )}
            </div>

            {/* Description Field */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2 text-slate-200">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Add task details (optional)"
                className={`w-full bg-slate-900/50 border border-slate-600 rounded-lg px-4 py-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all resize-none h-20`}
              />
              <p className="text-xs text-slate-400 mt-1">{formData.description.length}/500</p>
            </div>

            {/* Priority and Due Date */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-slate-200">Priority</label>
                <select
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                  className="w-full bg-slate-900/50 border border-slate-600 rounded-lg px-4 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-slate-200">Due Date</label>
                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                  className="w-full bg-slate-900/50 border border-slate-600 rounded-lg px-4 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>
            </div>

            {/* Form Actions */}
            <div className="flex gap-3">
              <button
                type="submit"
                className="neon-button flex-1 justify-center"
              >
                {editingId ? 'Update Task' : 'Create Task'}
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="neon-button flex-1 justify-center border-slate-600 bg-slate-800/90 text-slate-100"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* Tasks List */}
        <div className="space-y-3">
          {sortedTasks.length === 0 ? (
            <div className="text-center py-12 bg-slate-800/30 rounded-lg border border-slate-700/50">
              <CheckCircle2 className="w-12 h-12 text-slate-500 mx-auto mb-3" />
              <p className="text-slate-400">
                {tasks.length === 0 ? 'No tasks yet. Create one to get started!' : 'No tasks match this filter.'}
              </p>
            </div>
          ) : (
            sortedTasks.map((task, idx) => (
              <div
                key={task.id}
                className={`bg-gradient-to-r ${getPriorityColor(task.priority)} border rounded-lg p-4 backdrop-blur-sm hover:border-white/30 transition-all animate-slideIn group`}
                style={{ animationDelay: `${idx * 30}ms` }}
              >
                <div className="flex gap-4">
                  {/* Checkbox */}
                  <button
                    onClick={() => handleToggleComplete(task.id)}
                    className="flex-shrink-0 pt-1 text-slate-400 hover:text-cyan-400 transition-colors"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="w-6 h-6 text-green-400" />
                    ) : (
                      <Circle className="w-6 h-6" />
                    )}
                  </button>

                  {/* Task Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start gap-3">
                      <div className="flex-1">
                        <h4
                          className={`font-semibold transition-all ${
                            task.completed
                              ? 'text-slate-500 line-through'
                              : 'text-slate-100'
                          }`}
                        >
                          {task.title}
                        </h4>
                        {task.description && (
                          <p className={`text-sm mt-1 ${task.completed ? 'text-slate-600' : 'text-slate-400'}`}>
                            {task.description}
                          </p>
                        )}
                      </div>
                      <span className={`flex-shrink-0 px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getPriorityBadge(task.priority)}`}>
                        {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                      </span>
                    </div>

                    {/* Task Meta */}
                    <div className="flex items-center gap-4 mt-3 text-xs text-slate-400">
                      {task.dueDate && (
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {formatDate(task.dueDate)}
                        </div>
                      )}
                      <span>Created {formatDate(task.createdAt)}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleEditTask(task)}
                      className="p-2 hover:bg-slate-600/50 rounded-lg transition-colors text-slate-300 hover:text-slate-100"
                      title="Edit task"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => handleDeleteTask(task.id)}
                      className="p-2 hover:bg-red-600/20 rounded-lg transition-colors text-slate-400 hover:text-red-300"
                      title="Delete task"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Info */}
        {tasks.length > 0 && (
          <div className="mt-8 pt-6 border-t border-slate-700/50 text-center text-sm text-slate-400">
            <p>
              You've completed <span className="text-green-400 font-semibold">{stats.completed}</span> of{' '}
              <span className="text-cyan-400 font-semibold">{stats.total}</span> tasks
            </p>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-10px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out;
        }

        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }

        .animate-slideIn {
          animation: slideIn 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default TaskManager;
