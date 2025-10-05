
import React from 'react';
import { Edge, Node } from 'reactflow';
import { NodeData, NodeType } from './types';

// SVG Icons as React Components
const PageIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect></svg>
);
const ActionIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2c-3.3 0-6 2.7-6 6s2.7 6 6 6 6-2.7 6-6-2.7-6-6-6zM12 16.5c-4.4 0-8 1.8-8 4v2h16v-2c0-2.2-3.6-4-8-4z"></path></svg>
);
const LogicIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 12l10 10 10-10L12 2z"></path></svg>
);
const EntityIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
);
const ModalIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path></svg>
);
const ExternalIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path></svg>
);
const NoteIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15.5 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3z"></path><polyline points="15 3 15 9 21 9"></polyline></svg>
);

export const NODE_TYPE_MAP: Record<NodeType, { name: string; icon: React.FC; color: string; shapeClasses: string; textClasses: string; }> = {
  [NodeType.Page]: { name: 'Page / Screen', icon: PageIcon, color: 'blue', shapeClasses: 'rounded-lg', textClasses: '' },
  [NodeType.Action]: { name: 'Action / Trigger', icon: ActionIcon, color: 'yellow', shapeClasses: 'rounded-xl', textClasses: '' },
  [NodeType.Logic]: { name: 'Logic / Condition', icon: LogicIcon, color: 'purple', shapeClasses: 'transform rotate-45', textClasses: 'transform -rotate-45' },
  [NodeType.Entity]: { name: 'Entity / Data', icon: EntityIcon, color: 'green', shapeClasses: 'rounded-lg', textClasses: '' },
  [NodeType.Modal]: { name: 'Modal / Component', icon: ModalIcon, color: 'indigo', shapeClasses: 'rounded-lg border-dashed', textClasses: '' },
  [NodeType.External]: { name: 'External Interaction', icon: ExternalIcon, color: 'red', shapeClasses: 'rounded-full', textClasses: '' },
  [NodeType.Note]: { name: 'Note / Annotation', icon: NoteIcon, color: 'gray', shapeClasses: 'rounded-lg', textClasses: '' },
};

export const INITIAL_NODES: Node<NodeData>[] = [
  {
    id: '1',
    type: 'custom',
    position: { x: 50, y: 150 },
    data: { nodeType: NodeType.Page, label: 'Landing Page' },
  },
  {
    id: '2',
    type: 'custom',
    position: { x: 350, y: 150 },
    data: {
      nodeType: NodeType.Action,
      label: 'Submit Signup Form',
      inputs: 'email, password, confirm password',
      validations: 'email unique, password min 8 chars',
      outcome: 'If valid -> Verification Page. If invalid -> Error Message',
    },
  },
  {
    id: '3',
    type: 'custom',
    position: { x: 650, y: 150 },
    data: {
      nodeType: NodeType.Logic,
      label: 'Is Email Unique?',
      condition: 'Check database for email existence',
    },
  },
  {
    id: '4',
    type: 'custom',
    position: { x: 950, y: 50 },
    data: {
      nodeType: NodeType.Page,
      label: 'Verification Page',
      purpose: 'Verify user\'s email with a code.',
    },
  },
  {
    id: '5',
    type: 'custom',
    position: { x: 950, y: 250 },
    data: {
      nodeType: NodeType.Modal,
      label: 'Show Error Message',
      notes: '"Email already exists" popup'
    },
  },
];

export const INITIAL_EDGES: Edge[] = [
  { id: 'e1-2', source: '1', target: '2', label: 'Click "Sign Up"', animated: true },
  { id: 'e2-3', source: '2', target: '3', label: 'On Submit' },
  { id: 'e3-4', source: '3', target: '4', label: 'Yes' },
  { id: 'e3-5', source: '3', target: '5', label: 'No' },
];
