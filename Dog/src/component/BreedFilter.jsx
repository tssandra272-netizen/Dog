import { Search } from "lucide-react";

export default function BreedFilter({
  breeds,
  selectedBreed,
  setSelectedBreed,
  search,
  setSearch,
}) {

  const popularBreeds = [
    "labrador",
    "germanshepherd",
    "bulldog",
    "poodle",
    "beagle",
    "dachshund",
    "goldenretriever",
  ];

  return (
    <div className="flex flex-col gap-5 mb-8">

      {/* Search */}
      <div className="flex flex-col md:flex-row gap-4">

        <div className="relative flex-1">

          <Search
            className="absolute left-4 top-4 text-gray-500"
            size={22}
          />

          <input
            type="text"
            placeholder="Search breeds..."
            value={search}
            onChange={(e) => setSearch(e.target.value.toLowerCase())}
            className="w-full bg-white text-gray-800 rounded-full py-4 pl-12 pr-5 outline-none"
          />

        </div>

        {/* Dropdown */}
        <select
          value={selectedBreed}
          onChange={(e) => setSelectedBreed(e.target.value)}
          className="bg-[#191E32] border border-gray-600 text-white rounded-full px-6 py-4 outline-none"
        >

          <option value="all">All Breeds</option>

          {breeds.map((breed) => (
            <option key={breed} value={breed}>
              {breed.replace(/-/g, " ")}
            </option>
          ))}

        </select>

      </div>

      {/* Category Buttons */}
      <div className="flex gap-3 overflow-x-auto pb-3">

        <button
          onClick={() => setSelectedBreed("all")}
          className={`px-6 py-3 rounded-full font-semibold whitespace-nowrap ${
            selectedBreed === "all"
              ? "bg-[#FFC400] text-black"
              : "bg-[#292E47] text-white"
          }`}
        >
          All
        </button>

        {popularBreeds
          .filter((breed) => breeds.includes(breed))
          .map((breed) => (

            <button
              key={breed}
              onClick={() => setSelectedBreed(breed)}
              className={`px-5 py-3 rounded-full font-semibold whitespace-nowrap ${
                selectedBreed === breed
                  ? "bg-[#FFC400] text-black"
                  : "bg-[#292E47] text-white hover:bg-[#3B4261]"
              }`}
            >
              {breed.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
            </button>

          ))}

      </div>

    </div>
  );
}