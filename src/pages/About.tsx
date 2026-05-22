// import React from "react";

export default function Home() {
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-6">
        <div className="bg-blue-500 text-white p-4 rounded">Column 1</div>
        <div className="bg-green-500 text-white p-4 rounded">Column 2</div>
        <div className="bg-red-500 text-white p-4 rounded">Column 3</div>
      </div>
    </>
  );
}
