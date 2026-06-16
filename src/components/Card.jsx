import React, { useState } from "react";
import DeleteModal from "./DeleteModal";

const Card = ({ title, id, getAll }) => {
  const [delModal, setDelModal] = useState(false);
  const [todoId, setTodoId] = useState();

  const handleDel = () => {
    setDelModal(true);
    setTodoId(id);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <div className="bg-white rounded-lg shadow-md border border-gray-200">
        <div className="border-b border-gray-200 py-4 px-6 flex items-center justify-between gap-4">
          <div className="text-gray-700 font-medium truncate flex-1 min-w-0">
            {title}
          </div>
          <div className="flex gap-2 flex-shrink-0">
            <button className="px-3 py-1.5 text-blue-600 hover:text-blue-800 hover:bg-blue-50 text-sm font-medium rounded-md transition-colors">
              Edit
            </button>
            <button
              onClick={() => handleDel()}
              className="px-3 py-1.5 text-red-600 hover:text-red-800 hover:bg-red-50 text-sm font-medium rounded-md transition-colors"
            >
              Delete
            </button>
          </div>
          {delModal && (
            <DeleteModal
              id={todoId}
              getAll={getAll}
              setDelModal={setDelModal}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Card;
