const Pagination = ({ onPrev, onNext, prevDisabled, nextDisabled }) => {
  return (
    <div className="flex justify-center gap-4 mt-8 mb-4">
      <button 
        onClick={onPrev} 
        disabled={prevDisabled}
        className="px-4 py-2 bg-blue-600 text-white rounded disabled:bg-gray-600 disabled:cursor-not-allowed hover:bg-blue-700 transition"
      >
        &#8592; Previous
      </button>
      <button 
        onClick={onNext} 
        disabled={nextDisabled}
        className="px-4 py-2 bg-blue-600 text-white rounded disabled:bg-gray-600 disabled:cursor-not-allowed hover:bg-blue-700 transition"
      >
        Next &#8594;
      </button>
    </div>
  );
};

export default Pagination;