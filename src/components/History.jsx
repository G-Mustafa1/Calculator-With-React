import React from "react";

const History = ({ history, onClose }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className={ "bg-white text-black rounded-2xl shadow-lg p-6 w-full max-w-md relative"}>
        
        {/* Close Button */}
        <button
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
          onClick={onClose}
        >
          ✖
        </button>

        <h2 className="text-xl font-bold mb-4">Calculation History</h2>
        <ul className="max-h-64 overflow-y-auto space-y-2">
          {history.length === 0 && (
            <li className="text-gray-400">No history yet</li>
          )}
          {history.map((item, i) => (
            <li
              key={i}
              className="bg-gray-100 dark:bg-gray-700 p-2 rounded-lg flex justify-between"
            >
              <span>{item.expression}</span>
              <span className="font-bold text-indigo-500">{item.result}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default History;
