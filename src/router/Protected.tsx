import React from "react";

interface ProtectedProps {
  children: React.ReactNode;
}

const Protected: React.FC<ProtectedProps> = ({ children }) => {
  return <>{children}</>;
};

export default Protected;

