
export enum NodeType {
  Page = 'page',
  Action = 'action',
  Logic = 'logic',
  Entity = 'entity',
  Modal = 'modal',
  External = 'external',
  Note = 'note',
}

export interface BaseNodeData {
  nodeType: NodeType;
  label: string;
  notes?: string;
}

export interface PageNodeData extends BaseNodeData {
  purpose?: string;
}

export interface ActionNodeData extends BaseNodeData {
  inputs?: string;
  validations?: string;
  outcome?: string;
}

export interface LogicNodeData extends BaseNodeData {
  condition?: string;
  truePath?: string;
  falsePath?: string;
}

export type NodeData = BaseNodeData | PageNodeData | ActionNodeData | LogicNodeData;
