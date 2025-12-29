import React, { useState } from "react";
import { BaseNode } from "./BaseNode";

export const APIInputNode: React.FC = () => {
  const [endpoint, setEndpoint] = useState<string>("");

  return (
    <BaseNode title="API Input" outputs={["output"]}>
      <input
        type="text"
        value={endpoint}
        onChange={(e) => setEndpoint(e.target.value)}
        placeholder="API URL"
        style={{ width: "100%" }}
      />
    </BaseNode>
  );
};
