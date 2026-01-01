
import { Task, User, UserRole } from '../types';

const TASKS_KEY = 'taskmaster_tasks';
const USERS_KEY = 'taskmaster_users';

const DEFAULT_USERS: User[] = [
  { id: '1', name: 'Admin User', email: 'admin@taskmaster.com', role: UserRole.ADMIN, password: 'password' },
  { id: '2', name: 'John Doe', email: 'john@taskmaster.com', role: UserRole.USER, password: 'password' },
  { id: '3', name: 'Jane Smith', email: 'jane@taskmaster.com', role: UserRole.USER, password: 'password' },
];

export const getTasks = (): Task[] => {
  const tasks = localStorage.getItem(TASKS_KEY);
  return tasks ? JSON.parse(tasks) : [];
};

export const saveTasks = (tasks: Task[]) => {
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
};

export const getUsers = (): User[] => {
  const users = localStorage.getItem(USERS_KEY);
  if (!users) {
    saveUsers(DEFAULT_USERS);
    return DEFAULT_USERS;
  }
  return JSON.parse(users);
};

export const saveUsers = (users: User[]) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};
