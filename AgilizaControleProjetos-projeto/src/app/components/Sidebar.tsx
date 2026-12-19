"use client"; // só precisa se for usar interações no Next.js App Router

import React from "react";

const sidebarItems = [
  { label: "Charts", onClick: () => {} },
  { label: "Create New Demand", onClick: () => {} },
  { label: "Backlog", onClick: () => {} },
];

const Sidebar: React.FC = () => {
  return (
    <aside className="w-56 h-screen bg-[#222e3c] text-white flex flex-col p-6">
      <nav>
        <ul className="space-y-4">
          {sidebarItems.map((item) => (
            <li key={item.label}>
              <button
                onClick={item.onClick}
                className="w-full px-4 py-3 bg-[#2d3a4b] rounded-md text-left text-base hover:bg-[#3a4a5e] transition-colors"
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
