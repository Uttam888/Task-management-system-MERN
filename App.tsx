
import React, { useState, useEffect, useCallback } from 'react';
import { User, Task, TaskStatus, Priority, UserRole } from './types';
import { getTasks, saveTasks, getUsers, saveUsers } from './services/storageService';
import Layout from './components/Layout';
import Auth from './components/Auth';
import TaskBoard from './components/TaskBoard';
import TaskForm from './components/TaskForm';
import UserManagement from './components/UserManagement';
import { ICONS } from './constants';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [activeTab, setActiveTab] = useState<'tasks' | 'users'>('tasks');
  const [isTaskFormOpen, setIsTaskFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // Load initial data
  useEffect(() => {
    const loadedTasks = getTasks();
    const loadedUsers = getUsers();
    setTasks(loadedTasks);
    setUsers(loadedUsers);
  }, []);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    // Persistent login can be added with localStorage if needed
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const handleTaskSubmit = (taskData: Partial<Task>) => {
    if (editingTask) {
      const updatedTasks = tasks.map(t => 
        t.id === editingTask.id ? { ...t, ...taskData } as Task : t
      );
      setTasks(updatedTasks);
      saveTasks(updatedTasks);
    } else {
      const newTask: Task = {
        ...taskData as Task,
        id: Math.random().toString(36).substr(2, 9),
        createdBy: currentUser!.id,
        createdAt: new Date().toISOString(),
      };
      const updatedTasks = [newTask, ...tasks];
      setTasks(updatedTasks);
      saveTasks(updatedTasks);
    }
    setEditingTask(null);
  };

  const handleDeleteTask = (taskId: string) => {
    if (window.confirm('Are you sure you want to delete this task? This action cannot be undone.')) {
      const updatedTasks = tasks.filter(t => t.id !== taskId);
      setTasks(updatedTasks);
      saveTasks(updatedTasks);
    }
  };

  const handleStatusChange = (taskId: string, status: TaskStatus) => {
    const updatedTasks = tasks.map(t => t.id === taskId ? { ...t, status } : t);
    setTasks(updatedTasks);
    saveTasks(updatedTasks);
  };

  const handlePriorityChange = (taskId: string, priority: Priority) => {
    const updatedTasks = tasks.map(t => t.id === taskId ? { ...t, priority } : t);
    setTasks(updatedTasks);
    saveTasks(updatedTasks);
  };

  const handleAddUser = (userData: Partial<User>) => {
    const newUser: User = {
      ...userData as User,
      id: Math.random().toString(36).substr(2, 9),
    };
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    saveUsers(updatedUsers);
  };

  const handleDeleteUser = (userId: string) => {
    if (window.confirm('Remove this team member? All their assignments will be orphaned.')) {
      const updatedUsers = users.filter(u => u.id !== userId);
      setUsers(updatedUsers);
      saveUsers(updatedUsers);
    }
  };

  const openEditForm = (task: Task) => {
    setEditingTask(task);
    setIsTaskFormOpen(true);
  };

  // Filter tasks based on role: Admins see all, Users see their assigned tasks
  const filteredTasks = currentUser?.role === UserRole.ADMIN 
    ? tasks 
    : tasks.filter(t => t.assignedUserId === currentUser?.id);

  if (!currentUser) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <Layout 
      user={currentUser} 
      onLogout={handleLogout} 
      activeTab={activeTab} 
      setActiveTab={setActiveTab}
    >
      {activeTab === 'tasks' && (
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                {currentUser.role === UserRole.ADMIN ? 'Global Workspace' : 'My Personal Board'}
              </h2>
              <p className="text-slate-500 mt-1">
                {currentUser.role === UserRole.ADMIN 
                  ? `Overview of all ${tasks.length} tasks across the organization`
                  : `You have ${filteredTasks.length} active tasks assigned`}
              </p>
            </div>
            <button 
              onClick={() => {
                setEditingTask(null);
                setIsTaskFormOpen(true);
              }}
              className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold shadow-xl shadow-indigo-100 hover:bg-indigo-700 hover:shadow-indigo-200 transition-all transform active:scale-95 group"
            >
              <div className="group-hover:rotate-90 transition-transform duration-300">
                <ICONS.Plus />
              </div>
              Create New Task
            </button>
          </div>

          <TaskBoard 
            tasks={filteredTasks} 
            users={users}
            onEdit={openEditForm}
            onDelete={handleDeleteTask}
            onStatusChange={handleStatusChange}
            onPriorityChange={handlePriorityChange}
          />
        </div>
      )}

      {activeTab === 'users' && currentUser.role === UserRole.ADMIN && (
        <UserManagement 
          users={users} 
          onAddUser={handleAddUser} 
          onDeleteUser={handleDeleteUser} 
        />
      )}

      <TaskForm 
        isOpen={isTaskFormOpen}
        onClose={() => setIsTaskFormOpen(false)}
        onSubmit={handleTaskSubmit}
        initialData={editingTask}
        users={users}
        currentUserId={currentUser.id}
      />
    </Layout>
  );
};

export default App;
