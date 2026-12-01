import { useState, useEffect } from "react";

import DogCard from "../component/DogCard";

import { Heart } from "lucide-react";

export default function Favorites() {

  const [favorites, setFavorites] = useState([]);

  useEffect(() => {

    const saved = JSON.parse(
      localStorage.getItem("favorites")
    ) || [];

    setFavorites(saved);

  }, []);

  const removeFavorite = (image) => {

    const updated = favorites.filter(
      (dog) => dog !== image
    );

    setFavorites(updated);

    localStorage.setItem(
      "favorites",
      JSON.stringify(updated)
    );

  };

  return (

    <section className="min-h-screen bg-[#101322] px-6 py-12">

      <div className="max-w-[1450px] mx-auto">

        <div className="mb-10">

          <div className="flex items-center gap-3">

            <Heart
              size={32}
              className="text-[#FFC400]"
            />

            <h1 className="text-white text-3xl font-bold">
              My Favorites
            </h1>

          </div>

          <p className="text-gray-400 mt-3">
            Your favourite adorable dogs.
          </p>

        </div>

        {favorites.length > 0 ? (

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-5">

            {favorites.map((dog, index) => (

              <DogCard
                key={dog + index}
                image={dog}
                isFavorite={true}
                onToggleFavorite={removeFavorite}
              />

            ))}

          </div>

        ) : (

          <div className="text-center py-24">

            <Heart
              size={65}
              className="text-gray-600 mx-auto mb-5"
            />

            <h2 className="text-white text-2xl font-bold">
              No Favorites Yet!
            </h2>

            <p className="text-gray-400 mt-3">
              Click the heart icon on a dog to add it here.
            </p>

          </div>

        )}

      </div>

    </section>

  );

}