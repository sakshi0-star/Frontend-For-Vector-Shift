import React from "react";
import ReactFlow, { useNodesState, useEdgesState } from "reactflow";
import SubmitPipeline from "./SubmitPipeline";
import "reactflow/dist/style.css";

export default function PipelineUI() {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  return (
    <>
      <div style={{ height: "80vh" }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
        />
      </div>

      <SubmitPipeline nodes={nodes} edges={edges} />
    </>
  );
}
