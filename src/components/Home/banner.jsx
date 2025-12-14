import { Link } from "react-router-dom";
import { Button } from 'flowbite-react';


const Banner = () => {
  return (
    <section className="py-24 md:py-32 bg-gray-900 text-center px-4">
      <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
        Discover Games Worldwide
      </h1>

      <p className="text-gray-300 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
        Explore thousands of titles from the RAWG video game database API.
      </p>

        <div className="flex justify-center">
          <Link to="/explore">
            <Button color="dark" size="lg">
              Explore Games
            </Button>
          </Link>
        </div>
    </section>
  );
};
export default Banner;