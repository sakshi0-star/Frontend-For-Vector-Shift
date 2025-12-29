import React from "react";
import { BaseNode } from "./BaseNode";

export const MathNode: React.FC = () => (
  <BaseNode title="Math" inputs={["a", "b"]} outputs={["result"]}>
    <div>Math Node Content</div>
  </BaseNode>
);
