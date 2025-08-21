import React from 'react';
import { cn } from '../utils/cn';

const DataTable = ({ 
  data, 
  columns, 
  variant = 'default',
  className 
}) => {
  const variants = {
    default: '',
    striped: '[&_tbody_tr:nth-child(odd)]:bg-gray-50',
    compact: '[&_td]:py-2 [&_th]:py-2',
  };

  return (
    <div className={cn("overflow-x-auto", className)}>
      <table className={cn("min-w-full divide-y divide-gray-200", variants[variant])}>
        <thead className="bg-gray-50">
          <tr>
            {columns.map((column, index) => (
              <th
                key={index}
                className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider"
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-surface divide-y divide-gray-200">
          {data.map((row, rowIndex) => (
            <tr key={rowIndex} className="hover:bg-gray-50 transition-colors">
              {columns.map((column, colIndex) => (
                <td
                  key={colIndex}
                  className="px-6 py-4 whitespace-nowrap text-sm text-text-primary"
                >
                  {column.accessor ? row[column.accessor] : column.cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;