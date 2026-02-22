import type { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
}

function Layout({ children }: LayoutProps) {
  return (
    <div>
      <header style={headerStyle}>🐾 PawMatch</header>

      <main style={mainStyle}>{children}</main>
    </div>
  );
}

const headerStyle: React.CSSProperties = {
  padding: "1rem",
  height: "6vh",
  fontSize: "3vh",
  fontWeight: "bold",
};

const mainStyle: React.CSSProperties = {
  padding: "3vh",
};

export default Layout;
