import React, { useState } from "react";
import { BaseNode } from "./BaseNode";

export const LoggerNode: React.FC = () => {
  const [message, setMessage] = useState<string>("");

  return (
    <BaseNode title="Logger" inputs={["input"]} outputs={["output"]}>
      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Log message"
        style={{ width: "100%" }}
      />
    </BaseNode>
  );
};
