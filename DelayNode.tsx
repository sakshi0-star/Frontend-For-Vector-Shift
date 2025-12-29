import React, { useState } from "react";
import { BaseNode } from "./BaseNode";

export const DelayNode: React.FC = () => {
  const [delay, setDelay] = useState<number>(1000);

  return (
    <BaseNode title="Delay" inputs={["input"]} outputs={["output"]}>
      <label>
        Delay (ms):
        <input
          type="number"
          value={delay}
          onChange={(e) => setDelay(Number(e.target.value))}
          style={{ width: "60px", marginLeft: "5px" }}
        />
      </label>
    </BaseNode>
  );
};
