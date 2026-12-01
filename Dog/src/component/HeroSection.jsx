import { useEffect, useState } from "react";
import { PawPrint, ArrowRight, RefreshCw } from "lucide-react";
import { Link } from "react-router-dom";

export default function HeroSection() {

  const [randomDog, setRandomDog] = useState("");

  const fetchRandomDog = async () => {
    try {
      const response = await fetch(
        "https://dog.ceo/api/breeds/image/random"
      );

      const data = await response.json();

      setRandomDog(data.message);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchRandomDog();
  }, []);

  return (
    <section className="bg-[#101322] px-6 py-12">

      <div className="max-w-[1400px] mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>

          <div className="flex items-center gap-2 text-[#FFC400] mb-5">
            <PawPrint size={25} />
            <span className="font-semibold tracking-widest">
              WELCOME TO DOG GALLERY
            </span>
          </div>

          <h1 className="text-white text-5xl md:text-6xl font-extrabold leading-tight">

            Discover Your Favourite

            <span className="text-[#FFC400]"> Dogs</span>

          </h1>

          <p className="text-gray-300 text-lg mt-6 max-w-lg leading-relaxed">

            Explore adorable dogs from different breeds around
            the world. Find your favourite furry friends!

          </p>

          <Link
            to="/"
            className="inline-flex items-center gap-3 bg-[#FFC400] text-black font-bold px-8 py-4 rounded-full mt-8 hover:bg-yellow-300 transition"
          >
            <PawPrint size={22} />
            Explore Gallery
            <ArrowRight size={20} />
          </Link>

        </div>

        {/* Right Random Dog */}
        <div className="bg-[#191E32] border border-white/10 rounded-3xl p-5 shadow-2xl">

          <div className="flex items-center justify-between mb-5">

            <h2 className="text-white text-xl font-bold">
              🐾 Random Dog
            </h2>

          </div>

          {randomDog ? (

            <img
              src={randomDog}
              alt="Random Dog"
              className="w-full h-64 object-cover rounded-2xl"
            />

          ) : (

            <div className="h-64 flex items-center justify-center text-white">
              Loading dog...
            </div>

          )}

          <button
            onClick={fetchRandomDog}
            className="w-full mt-5 bg-[#FFC400] text-black py-3 rounded-full font-bold flex justify-center items-center gap-2 hover:bg-yellow-300 transition"
          >
            <RefreshCw size={20} />
            Generate New Dog
          </button>

        </div>

      </div>

    </section>
  );
}