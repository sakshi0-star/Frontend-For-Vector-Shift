import React from "react";
import { BaseNode } from "./BaseNode";

export const InputNode: React.FC = () => (
  <BaseNode title="Input" outputs={["output"]}>
    <div>Input Node Content</div>
  </BaseNode>
);
