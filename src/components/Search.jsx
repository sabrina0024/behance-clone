const Search = ()=> {
  return(
    <form className="grid grid-cols-[20px_1fr] gap-3 items-center p-2.5 bg-[#F9F9F9] border border-r-0 border-[#CCCCCC] rounded-l-full">
      <button>
        <img src="./Search.svg" alt="search" />
      </button>
      <input type="search" placeholder="Search the creative world at work" className="font-bold" />
    </form>
  );
};

export default Search;