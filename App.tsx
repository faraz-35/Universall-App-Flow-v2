
import React, { useState, useCallback, useMemo } from 'react';
import ReactFlow, {
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Edge,
  Node,
  Background,
  Controls,
  MiniMap,
  NodeTypes,
} from 'reactflow';
import { NodeData, NodeType } from './types';
import { INITIAL_EDGES, INITIAL_NODES, NODE_TYPE_MAP } from './constants';
import Header from './components/Header';
import Toolbar from './components/Toolbar';
import Sidebar from './components/Sidebar';
import CustomNode from './components/nodes/CustomNode';

const App: React.FC = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState<NodeData>(INITIAL_NODES);
  const [edges, setEdges, onEdgesChange] = useEdgesState(INITIAL_EDGES);
  const [selectedNode, setSelectedNode] = useState<Node<NodeData> | null>(null);

  const onConnect = useCallback(
    (params: Connection | Edge) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const addNode = useCallback(
    (nodeType: NodeType) => {
      const newNodeId = `${nodeType}-${nodes.length + 1}`;
      const newNode: Node<NodeData> = {
        id: newNodeId,
        type: 'custom',
        position: { x: Math.random() * 400, y: Math.random() * 400 },
        data: {
          nodeType,
          label: `New ${NODE_TYPE_MAP[nodeType].name}`,
          notes: '',
        },
      };
      setNodes((nds) => nds.concat(newNode));
    },
    [nodes.length, setNodes]
  );
  
  const onNodeClick = useCallback(
    (_: React.MouseEvent, node: Node<NodeData>) => {
      setSelectedNode(node);
    },
    []
  );

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
  }, []);

  const updateNodeData = useCallback(
    (nodeId: string, newData: Partial<NodeData>) => {
      setNodes((nds) =>
        nds.map((node) => {
          if (node.id === nodeId) {
            const updatedData = { ...node.data, ...newData };
            return { ...node, data: updatedData };
          }
          return node;
        })
      );
      // Also update the selectedNode state if it's the one being edited
      if (selectedNode && selectedNode.id === nodeId) {
        setSelectedNode(prev => prev ? ({...prev, data: {...prev.data, ...newData}}) : null);
      }
    },
    [setNodes, selectedNode]
  );
  
  const nodeTypes: NodeTypes = useMemo(() => ({ custom: CustomNode }), []);

  return (
    <div className="flex flex-col h-screen font-sans text-gray-800">
      <Header />
      <div className="flex flex-grow overflow-hidden">
        <Toolbar onAddNode={addNode} />
        <main className="flex-grow relative">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={onNodeClick}
            onPaneClick={onPaneClick}
            nodeTypes={nodeTypes}
            fitView
            className="bg-gray-100"
          >
            <Controls />
            <MiniMap nodeStrokeWidth={3} zoomable pannable />
            <Background gap={16} color="#e0e0e0" />
          </ReactFlow>
        </main>
        <Sidebar selectedNode={selectedNode} onUpdateNode={updateNodeData} />
      </div>
    </div>
  );
};

export default App;
