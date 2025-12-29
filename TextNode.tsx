import React, { useState } from "react";
import { BaseNode } from "./BaseNode";

export const TextNode: React.FC = () => {
  const [text, setText] = useState<string>("");

  return (
    <BaseNode title="Text" inputs={[]} outputs={["output"]}>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ width: "100%", minHeight: "50px" }}
      />
    </BaseNode>
  );
};
