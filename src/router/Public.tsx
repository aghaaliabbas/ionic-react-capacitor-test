import React from "react";

interface PublicProps {
  children: React.ReactNode;
}

const Public: React.FC<PublicProps> = ({ children }) => {
  return <>{children}</>;
};

export default Public;

