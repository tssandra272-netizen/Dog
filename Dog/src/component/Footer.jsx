import { PawPrint, Heart } from "lucide-react";

export default function Footer() {

  return (

    <footer className="bg-[#101322] border-t border-white/10 px-6 py-10">

      <div className="max-w-[1400px] mx-auto">

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          {/* Logo */}
          <div className="flex items-center gap-3">

            <div className="bg-[#FFC400] p-2 rounded-full">

              <PawPrint
                size={28}
                className="text-black"
              />

            </div>

            <h2 className="text-white text-2xl font-bold">
              Dog Gallery
            </h2>

          </div>

          <p className="text-gray-400 text-center">
            Discover, Explore and Love Every Dog.
          </p>

        </div>

        <div className="border-t border-white/10 mt-8 pt-6">

          <p className="text-gray-500 text-center flex items-center justify-center gap-2">

            Made with

            <Heart
              size={17}
              className="text-[#FFC400]"
              fill="#FFC400"
            />

            for Dog Lovers.

          </p>

          <p className="text-gray-600 text-center text-sm mt-3">
            © 2026 Dog Gallery. All Rights Reserved.
          </p>

        </div>

      </div>

    </footer>

  );

}