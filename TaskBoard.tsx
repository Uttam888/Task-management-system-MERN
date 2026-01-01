
import React, { useState, useMemo } from 'react';
import { Task, Priority, TaskStatus, User } from '../types';
import { PRIORITY_COLORS, STATUS_COLORS, ICONS, PRIORITY_BADGE } from '../constants';
import Pagination from './Pagination';

interface TaskBoardProps {
  tasks: Task[];
  users: User[];
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onStatusChange: (taskId: string, status: TaskStatus) => void;
  onPriorityChange: (taskId: string, priority: Priority) => void;
}

const ITEMS_PER_PAGE = 5;

const TaskBoard: React.FC<TaskBoardProps> = ({ tasks, users, onEdit, onDelete, onStatusChange, onPriorityChange }) => {
  const [viewMode, setViewMode] = useState<'board' | 'list'>('board');
  const [currentPage, setCurrentPage] = useState(1);

  const paginatedTasks = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return tasks.slice(start, start + ITEMS_PER_PAGE);
  }, [tasks, currentPage]);

  const totalPages = Math.ceil(tasks.length / ITEMS_PER_PAGE);

  const getAssigneeName = (userId: string) => {
    return users.find(u => u.id === userId)?.name || 'Unassigned';
  };

  const BoardColumn = ({ title, priority, iconColor }: { title: string, priority: Priority, iconColor: string }) => {
    const columnTasks = tasks.filter(t => t.priority === priority);
    return (
      <div className="flex flex-col w-full min-h-[400px] bg-slate-100/50 rounded-xl border border-slate-200/60 p-4">
        <div className="flex items-center justify-between mb-4 px-1">
          <div className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${iconColor}`} />
            <h3 className="font-bold text-slate-700">{title}</h3>
          </div>
          <span className="px-2 py-0.5 bg-white border border-slate-200 rounded-full text-xs font-bold text-slate-500">
            {columnTasks.length}
          </span>
        </div>
        
        <div className="space-y-4">
          {columnTasks.map(task => (
            <div 
              key={task.id} 
              className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-all group"
            >
              <div className="flex justify-between items-start mb-2">
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${STATUS_COLORS[task.status]}`}>
                  {task.status.replace('_', ' ')}
                </span>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => onEdit(task)} className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-md"><ICONS.Edit /></button>
                  <button onClick={() => onDelete(task.id)} className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-md"><ICONS.Trash /></button>
                </div>
              </div>
              <h4 className="font-semibold text-slate-800 mb-1 leading-tight">{task.title}</h4>
              <p className="text-sm text-slate-500 line-clamp-2 mb-3 leading-relaxed">{task.description}</p>
              
              <div className="flex items-center justify-between pt-3 border-t border-slate-50">
                <div className="flex items-center gap-2">
                   <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px] text-indigo-600 font-bold border border-slate-200">
                    {getAssigneeName(task.assignedUserId).charAt(0)}
                  </div>
                  <span className="text-xs text-slate-600 font-medium">{getAssigneeName(task.assignedUserId)}</span>
                </div>
                <span className="text-xs text-slate-400 font-medium">{new Date(task.dueDate).toLocaleDateString()}</span>
              </div>

              <div className="mt-4 flex gap-2">
                <select 
                  value={task.status} 
                  onChange={(e) => onStatusChange(task.id, e.target.value as TaskStatus)}
                  className="text-[10px] bg-slate-50 border border-slate-200 rounded px-1 py-0.5 text-slate-600 focus:outline-none"
                >
                  <option value={TaskStatus.PENDING}>Pending</option>
                  <option value={TaskStatus.IN_PROGRESS}>In Progress</option>
                  <option value={TaskStatus.COMPLETED}>Completed</option>
                </select>
                <select 
                  value={task.priority} 
                  onChange={(e) => onPriorityChange(task.id, e.target.value as Priority)}
                  className="text-[10px] bg-slate-50 border border-slate-200 rounded px-1 py-0.5 text-slate-600 focus:outline-none"
                >
                  <option value={Priority.LOW}>Low</option>
                  <option value={Priority.MEDIUM}>Medium</option>
                  <option value={Priority.HIGH}>High</option>
                  <option value={Priority.URGENT}>Urgent</option>
                </select>
              </div>
            </div>
          ))}
          {columnTasks.length === 0 && (
            <div className="text-center py-8 text-slate-400 text-xs italic">
              No tasks
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-2">
        <div className="bg-slate-100 p-1 rounded-lg inline-flex">
          <button 
            onClick={() => setViewMode('board')}
            className={`px-4 py-1.5 rounded-md text-sm font-semibold transition-all ${viewMode === 'board' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Board View
          </button>
          <button 
            onClick={() => setViewMode('list')}
            className={`px-4 py-1.5 rounded-md text-sm font-semibold transition-all ${viewMode === 'list' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            List View (Paginated)
          </button>
        </div>
      </div>

      {viewMode === 'board' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <BoardColumn title="Urgent" priority={Priority.URGENT} iconColor={PRIORITY_BADGE[Priority.URGENT]} />
          <BoardColumn title="High" priority={Priority.HIGH} iconColor={PRIORITY_BADGE[Priority.HIGH]} />
          <BoardColumn title="Medium" priority={Priority.MEDIUM} iconColor={PRIORITY_BADGE[Priority.MEDIUM]} />
          <BoardColumn title="Low" priority={Priority.LOW} iconColor={PRIORITY_BADGE[Priority.LOW]} />
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Task Details</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Priority</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Assignee</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Due Date</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {paginatedTasks.map(task => (
                <tr key={task.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-bold text-slate-900">{task.title}</div>
                    <div className="text-xs text-slate-400 mt-0.5 line-clamp-1 max-w-[200px]">{task.description}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase ${PRIORITY_COLORS[task.priority]}`}>
                      {task.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase ${STATUS_COLORS[task.status]}`}>
                      {task.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                       <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px] text-indigo-600 font-bold">
                        {getAssigneeName(task.assignedUserId).charAt(0)}
                      </div>
                      <span className="text-xs text-slate-700 font-medium">{getAssigneeName(task.assignedUserId)}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs text-slate-600 font-medium">
                    {new Date(task.dueDate).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-1">
                      <button onClick={() => onEdit(task)} className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"><ICONS.Edit /></button>
                      <button onClick={() => onDelete(task.id)} className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"><ICONS.Trash /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {tasks.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-20 text-center text-slate-400">
                    No tasks found. Click "Add Task" to get started.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          <Pagination 
            currentPage={currentPage} 
            totalPages={totalPages} 
            onPageChange={setCurrentPage} 
          />
        </div>
      )}
    </div>
  );
};

export default TaskBoard;
