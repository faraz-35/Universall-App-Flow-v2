
import React from 'react';
import { NodeType } from '../types';
import { NODE_TYPE_MAP } from '../constants';

interface ToolbarProps {
  onAddNode: (nodeType: NodeType) => void;
}

const Toolbar: React.FC<ToolbarProps> = ({ onAddNode }) => {
  return (
    <aside className="w-64 bg-white border-r border-gray-200 p-4 space-y-4 z-10 shadow-md">
      <h2 className="text-sm font-semibold text-gray-600 uppercase tracking-wider">Elements</h2>
      <div className="grid grid-cols-2 gap-3">
        {(Object.keys(NODE_TYPE_MAP) as NodeType[]).map((type) => {
          const { name, icon: Icon, color } = NODE_TYPE_MAP[type];
          return (
            <button
              key={type}
              onClick={() => onAddNode(type)}
              className={`flex flex-col items-center justify-center p-3 space-y-1 text-center rounded-lg border-2 transition-all duration-150 ease-in-out
                bg-${color}-50 border-${color}-200 text-${color}-700 
                hover:bg-${color}-100 hover:border-${color}-400 hover:shadow-lg hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-${color}-500`}
              title={`Add ${name}`}
            >
              <Icon />
              <span className="text-xs font-medium">{name.split(' / ')[0]}</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
};

export default Toolbar;
