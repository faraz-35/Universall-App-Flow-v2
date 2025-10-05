
import React from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { NodeData, NodeType } from '../../types';
import { NODE_TYPE_MAP } from '../../constants';

const CustomNode: React.FC<NodeProps<NodeData>> = ({ data, selected }) => {
  const { nodeType, label } = data;
  const { icon: Icon, color, shapeClasses, textClasses } = NODE_TYPE_MAP[nodeType];
  
  const isLogic = nodeType === NodeType.Logic;
  const width = isLogic ? 'w-48' : 'w-56';
  const height = isLogic ? 'h-48' : 'min-h-[6rem]';

  const baseClasses = `
    flex items-center justify-center p-4 shadow-lg
    border-2 transition-all duration-150
    ${width} ${height}
  `;

  const colorClasses = `
    bg-${color}-50 text-${color}-800 border-${color}-400
    ${selected ? `ring-2 ring-offset-2 ring-${color}-500 shadow-xl` : ''}
  `;

  return (
    <div className={isLogic ? `${width} ${height}` : ''}>
      <div className={`${baseClasses} ${colorClasses} ${shapeClasses}`}>
        <Handle type="target" position={Position.Top} className="!bg-gray-500" />
        <div className={`text-center space-y-2 ${textClasses}`}>
          <div className="flex justify-center items-center">
            <Icon />
          </div>
          <p className="font-semibold text-sm">{label}</p>
        </div>
        <Handle type="source" position={Position.Bottom} className="!bg-gray-500" />
        <Handle type="source" position={Position.Left} className="!bg-gray-500" />
        <Handle type="source" position={Position.Right} className="!bg-gray-500" />
      </div>
    </div>
  );
};

export default React.memo(CustomNode);
