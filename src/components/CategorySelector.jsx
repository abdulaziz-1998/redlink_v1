import React from 'react';

const CategorySelector = ({ categories, selected, onSelect }) => {
  return (
    <div className="flex justify-center mb-8 gap-4 flex-wrap">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`px-5 py-2 rounded-full border-2 font-semibold ${
            selected === cat
              ? 'bg-red-600 text-white border-red-600'
              : 'text-red-600 border-red-600 hover:bg-red-50'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default CategorySelector;
