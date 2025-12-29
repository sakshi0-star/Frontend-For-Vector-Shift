import React from "react";
import { BaseNode } from "./BaseNode";

export const LLMNode: React.FC = () => (
  <BaseNode title="LLM" inputs={["input"]} outputs={["output"]}>
    <div>LLM Node Content</div>
  </BaseNode>
);
