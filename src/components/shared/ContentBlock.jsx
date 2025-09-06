import React from 'react';

const ContentBlock = ({ title, content, isEditing, onChange, name }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold text-gray-800 mb-4">{title}</h2>
      {isEditing ? (
        <textarea
          name={name}
          value={content}
          onChange={onChange}
          rows="6"
          className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
        />
      ) : (
        <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">
          {content}
        </p>
      )}
    </div>
  );
};

export default ContentBlock;