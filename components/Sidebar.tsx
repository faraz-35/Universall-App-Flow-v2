
import React from 'react';
import { Node } from 'reactflow';
import { NodeData, ActionNodeData, PageNodeData, LogicNodeData, NodeType } from '../types';
import { NODE_TYPE_MAP } from '../constants';

interface SidebarProps {
  selectedNode: Node<NodeData> | null;
  onUpdateNode: (nodeId: string, data: Partial<NodeData>) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ selectedNode, onUpdateNode }) => {
  if (!selectedNode) {
    return (
      <aside className="w-80 bg-white border-l border-gray-200 p-6 flex flex-col items-center justify-center text-center z-10 shadow-inner">
        <div className="text-gray-400">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="mx-auto mb-2"><path d="M4 12h.01M12 4v.01M20 12h.01M4 12a8 8 0 0 1 8-8M20 12a8 8 0 0 1-8 8m-4.24-1.76a8 8 0 0 0 11.32-11.32"/><path d="M12 20v.01"/></svg>
            <h3 className="text-lg font-medium text-gray-700">No node selected</h3>
            <p className="text-sm text-gray-500 mt-1">Click on a node in the graph to see its details.</p>
        </div>
      </aside>
    );
  }

  const { id, data } = selectedNode;
  const nodeInfo = NODE_TYPE_MAP[data.nodeType];
  const Icon = nodeInfo.icon;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    onUpdateNode(id, { [name]: value });
  };
  
  const renderFields = () => {
    switch(data.nodeType) {
      case NodeType.Action: {
        const actionData = data as ActionNodeData;
        return (
          <>
            <InputField label="Inputs" name="inputs" value={actionData.inputs || ''} onChange={handleInputChange} placeholder="e.g., email, password" isTextarea/>
            <InputField label="Validations" name="validations" value={actionData.validations || ''} onChange={handleInputChange} placeholder="e.g., password min 8 chars" isTextarea/>
            <InputField label="Outcome" name="outcome" value={actionData.outcome || ''} onChange={handleInputChange} placeholder="e.g., If valid -> Verification Page" isTextarea/>
          </>
        )
      }
      case NodeType.Page: {
        const pageData = data as PageNodeData;
        return <InputField label="Purpose" name="purpose" value={pageData.purpose || ''} onChange={handleInputChange} placeholder="Describe this page's goal" isTextarea/>
      }
      case NodeType.Logic: {
        const logicData = data as LogicNodeData;
        return (
          <>
            <InputField label="Condition" name="condition" value={logicData.condition || ''} onChange={handleInputChange} placeholder="e.g., Is user verified?" isTextarea/>
            <InputField label="Path if True" name="truePath" value={logicData.truePath || ''} onChange={handleInputChange} placeholder="e.g., Go to Dashboard" />
            <InputField label="Path if False" name="falsePath" value={logicData.falsePath || ''} onChange={handleInputChange} placeholder="e.g., Show Error Message" />
          </>
        )
      }
      default:
        return null;
    }
  }

  return (
    <aside className="w-80 bg-white border-l border-gray-200 p-6 space-y-6 overflow-y-auto z-10 shadow-inner">
      <div className="flex items-center space-x-3">
        <div className={`w-10 h-10 flex items-center justify-center rounded-lg bg-${nodeInfo.color}-100 text-${nodeInfo.color}-600`}>
            <Icon />
        </div>
        <div>
            <h2 className="text-lg font-semibold text-gray-900">{nodeInfo.name}</h2>
            <p className="text-xs text-gray-500">ID: {id}</p>
        </div>
      </div>
      <div className="space-y-4">
        <InputField label="Label" name="label" value={data.label} onChange={handleInputChange} />
        {renderFields()}
        <InputField label="Notes" name="notes" value={data.notes || ''} onChange={handleInputChange} isTextarea placeholder="Add context or comments..."/>
      </div>
    </aside>
  );
};

interface InputFieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  placeholder?: string;
  isTextarea?: boolean;
}

const InputField: React.FC<InputFieldProps> = ({ label, name, value, onChange, placeholder, isTextarea = false }) => {
    const commonClasses = "block w-full px-3 py-2 bg-white border border-gray-300 rounded-md text-sm shadow-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500";
    return (
        <div>
            <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
            {isTextarea ? (
                <textarea id={name} name={name} value={value} onChange={onChange} rows={3} placeholder={placeholder} className={commonClasses}></textarea>
            ) : (
                <input type="text" id={name} name={name} value={value} onChange={onChange} placeholder={placeholder} className={commonClasses}/>
            )}
        </div>
    )
};

export default Sidebar;
