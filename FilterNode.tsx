import React, { useState } from "react";
import { BaseNode } from "./BaseNode";

export const FilterNode: React.FC = () => {
  const [condition, setCondition] = useState<string>("");

  return (
    <BaseNode title="Filter" inputs={["input"]} outputs={["output"]}>
      <input
        type="text"
        value={condition}
        onChange={(e) => setCondition(e.target.value)}
        placeholder="Filter condition"
        style={{ width: "100%" }}
      />
    </BaseNode>
  );
};
