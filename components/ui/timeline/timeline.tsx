import { ReactNode } from 'react';

interface TimelineItemProps {
  title: string;
  subtitle?: string;
  dateText?: string;
  icon?: ReactNode;
  children: ReactNode;
  index: number;
}

export function TimelineItem({ title, subtitle, dateText, icon, children, index }: TimelineItemProps) {
  const isEven = index % 2 === 0;
  const liClass = `mb-10 w-1/2 relative ${isEven ? 'left-0 pr-8' : 'left-1/2 pl-8'}`;
  const iconClass = `absolute top-0 transform -translate-y-1/2 flex items-center justify-center w-8 h-8 bg-primary text-white rounded-full ring-4 ring-white dark:ring-gray-900 z-10 ${isEven ? 'right-0 translate-x-1/2' : 'left-0 -translate-x-1/2'}`;

  return (
    <li className={liClass}>
      <span className={iconClass}>{icon}</span>
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow text-left">      
        <h3 className="mb-1 text-lg font-semibold">{title}</h3>
        {subtitle && <h4 className="mb-1 text-sm text-gray-500 dark:text-gray-400">{subtitle}</h4>}
        {dateText && (
          <time className="block mb-2 text-sm text-gray-500 dark:text-gray-400">{dateText}</time>
        )}
        <div className="text-sm text-gray-600 dark:text-gray-300">{children}</div>
      </div>
    </li>
  );
}
