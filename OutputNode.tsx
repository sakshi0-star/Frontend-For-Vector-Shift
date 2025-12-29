import React from "react";
import { BaseNode } from "./BaseNode";

export const OutputNode: React.FC = () => (
  <BaseNode title="Output" inputs={["input"]}>
    <div>Output Node Content</div>
  </BaseNode>
);
