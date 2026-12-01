import { useEffect, useState } from "react";

import DogCard from "./DogCard";
import BreedFilter from "./BreedFilter";
import Pagination from "./Pagination";

export default function DogGallery() {

  const [dogs, setDogs] = useState([]);
  const [breeds, setBreeds] = useState([]);

  const [selectedBreed, setSelectedBreed] = useState("all");

  const [search, setSearch] = useState("");

  const [favorites, setFavorites] = useState(() => {
    return JSON.parse(localStorage.getItem("favorites")) || [];
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [page, setPage] = useState(1);

  const dogsPerPage = 12;

  // Fetch All Breeds
  useEffect(() => {

    const fetchBreeds = async () => {

      try {

        const response = await fetch(
          "https://dog.ceo/api/breeds/list/all"
        );

        if (!response.ok) {
          throw new Error("Unable to fetch breeds");
        }

        const data = await response.json();

        setBreeds(Object.keys(data.message));

      } catch (error) {

        console.log(error);

      }

    };

    fetchBreeds();

  }, []);

  // Fetch Dog Images
  const fetchDogs = async () => {

    setLoading(true);
    setError("");

    try {

      let api;

      if (selectedBreed === "all") {

        api = "https://dog.ceo/api/breeds/image/random/50";

      } else {

        api = `https://dog.ceo/api/breed/${selectedBreed}/images`;

      }

      const response = await fetch(api);

      if (!response.ok) {
        throw new Error("Unable to fetch dogs");
      }

      const data = await response.json();

      if (data.status !== "success") {
        throw new Error("Dog images not available");
      }

      setDogs(data.message);

      setPage(1);

    } catch (error) {

      setError("Something went wrong. Please try again!");

    } finally {

      setLoading(false);

    }

  };

  useEffect(() => {
    fetchDogs();
  }, [selectedBreed]);

  // Toggle Favorites
  const toggleFavorite = (image) => {

    let updatedFavorites;

    if (favorites.includes(image)) {

      updatedFavorites = favorites.filter(
        (item) => item !== image
      );

    } else {

      updatedFavorites = [...favorites, image];

    }

    setFavorites(updatedFavorites);

    localStorage.setItem(
      "favorites",
      JSON.stringify(updatedFavorites)
    );

  };

  // Search Filter
  const filteredDogs = dogs.filter((dog) => {

    const breedName = dog.split("/")[4];

    return breedName
      .toLowerCase()
      .includes(search.toLowerCase().replace(/\s+/g, ""));

  });

  // Pagination Logic
  const totalPages = Math.ceil(
    filteredDogs.length / dogsPerPage
  );

  const firstIndex = (page - 1) * dogsPerPage;

  const currentDogs = filteredDogs.slice(
    firstIndex,
    firstIndex + dogsPerPage
  );

  // Reset page when search changes
  useEffect(() => {
    setPage(1);
  }, [search]);

  return (

    <section id="gallery" className="bg-[#101322] px-6 py-12">

      <div className="max-w-[1450px] mx-auto">

        {/* Heading */}
        <div className="mb-8">

          <h2 className="text-white text-3xl font-bold">
            Explore Dogs
          </h2>

          <p className="text-gray-400 mt-2">
            Discover adorable dogs from different breeds.
          </p>

        </div>

        {/* Filters */}
        <BreedFilter
          breeds={breeds}
          selectedBreed={selectedBreed}
          setSelectedBreed={setSelectedBreed}
          search={search}
          setSearch={setSearch}
        />

        {/* Loading */}
        {loading && (

          <div className="text-center py-20">

            <div className="w-12 h-12 border-4 border-[#FFC400] border-t-transparent rounded-full animate-spin mx-auto"></div>

            <p className="text-white mt-4">
              Loading adorable dogs...
            </p>

          </div>

        )}

        {/* Error */}
        {error && (

          <div className="text-center py-12">

            <p className="text-red-400 text-lg mb-4">
              {error}
            </p>

            <button
              onClick={fetchDogs}
              className="bg-[#FFC400] text-black px-6 py-3 rounded-full font-bold"
            >
              Try Again
            </button>

          </div>

        )}

        {/* Dog Cards */}
        {!loading && !error && (

          <>

            {currentDogs.length > 0 ? (

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">

                {currentDogs.map((dog, index) => (

                  <DogCard
                    key={dog + index}
                    image={dog}
                    isFavorite={favorites.includes(dog)}
                    onToggleFavorite={toggleFavorite}
                  />

                ))}

              </div>

            ) : (

              <div className="text-center text-white py-20">
                No dogs found. Try another breed!
              </div>

            )}

            {/* Separate Pagination Component */}
            <Pagination
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />

          </>

        )}

      </div>

    </section>

  );

}