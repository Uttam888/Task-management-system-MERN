
import React from 'react';
import { ICONS } from '../constants';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-center space-x-2 mt-8">
      <button 
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="p-2 rounded-md border border-slate-200 text-slate-500 hover:bg-white hover:text-indigo-600 disabled:opacity-40 transition-colors bg-slate-50"
      >
        <ICONS.ChevronLeft />
      </button>
      
      {[...Array(totalPages)].map((_, i) => (
        <button
          key={i}
          onClick={() => onPageChange(i + 1)}
          className={`w-10 h-10 rounded-md text-sm font-medium transition-colors ${
            currentPage === i + 1 
              ? 'bg-indigo-600 text-white shadow-md' 
              : 'border border-slate-200 text-slate-600 hover:bg-white hover:text-indigo-600 bg-slate-50'
          }`}
        >
          {i + 1}
        </button>
      ))}

      <button 
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className="p-2 rounded-md border border-slate-200 text-slate-500 hover:bg-white hover:text-indigo-600 disabled:opacity-40 transition-colors bg-slate-50"
      >
        <ICONS.ChevronRight />
      </button>
    </div>
  );
};

export default Pagination;
