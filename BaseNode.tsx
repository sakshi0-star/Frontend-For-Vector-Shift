import React, { ReactNode } from "react";

interface BaseNodeProps {
  title: string;
  inputs?: string[];
  outputs?: string[];
  children?: ReactNode;
}

export const BaseNode: React.FC<BaseNodeProps> = ({
  title,
  inputs = [],
  outputs = [],
  children,
}) => {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "10px",
        minWidth: "120px",
        minHeight: "80px",
        backgroundColor: "#f8f8f8",
      }}
    >
      <h3>{title}</h3>
      {children}
    </div>
  );
};
