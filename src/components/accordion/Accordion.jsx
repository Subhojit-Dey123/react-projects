import React, { useState } from "react";
import data from "./data";

function Accordion() {
  const [selected, setSelected] = useState(null);
  const [enableMultipleSelection, setEnableMultipleSelection] = useState(false);
  const [multiple, setMultiple] = useState([]);

  function handleSingleSelection(getCurrentId) {
    setSelected(getCurrentId === selected ? null : getCurrentId);
  }
  function handleMultiSelection(getCurrentId) {
    const cpyMultiple = [...multiple];
    const findIndexOfCurrentId = cpyMultiple.indexOf(getCurrentId);

    console.log(findIndexOfCurrentId);
    if (findIndexOfCurrentId === -1) cpyMultiple.push(getCurrentId);
    else cpyMultiple.splice(findIndexOfCurrentId, 1);

    setMultiple(cpyMultiple);
  }

  return (
    <div className="min-h-screen w-full flex justify-center items-center bg-gray-200 p-6">
      <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-2xl">
        <h1 className="text-center text-3xl font-bold border-b pb-4 mb-4">
          React Accordion
        </h1>
        <button
          onClick={() => setEnableMultipleSelection((prev) => !prev)}
          className="px-4 py-2 bg-gray-200 rounded-md mb-3 text-lg hover:bg-gray-300 transition cursor-pointer"
        >
          {enableMultipleSelection
            ? "Enable Single Selection"
            : "Enable Multiple Selection"}
        </button>

        {data && data.length > 0 ? (
          <div className="space-y-4">
            {data.map((dataItems) => (
              <div
                key={dataItems.id}
                className="border rounded-xl overflow-hidden transition-all duration-300"
              >
                {/* Title */}
                <div
                  onClick={
                    enableMultipleSelection
                      ? () => handleMultiSelection(dataItems.id)
                      : () => handleSingleSelection(dataItems.id)
                  }
                  className="flex justify-between items-center p-4 cursor-pointer hover:bg-gray-50"
                >
                  <h3 className="text-lg font-semibold text-gray-800">
                    {dataItems.question}
                  </h3>

                  <span
                    className={`text-2xl font-bold transition-transform duration-300 ${
                      selected === dataItems.id ? "rotate-45" : "rotate-0"
                    }`}
                  >
                    +
                  </span>
                </div>

                {/* Content */}
                <div
                  className={`px-4 overflow-hidden transition-all duration-300 ${
                    selected === dataItems.id ||
                    multiple.indexOf(dataItems.id) !== -1
                      ? "max-h-40 py-4"
                      : "max-h-0"
                  }`}
                >
                  <p className="text-gray-600">{dataItems.answer}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500">Data Not Found!</p>
        )}
      </div>
    </div>
  );
}

export default Accordion;
