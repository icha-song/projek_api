import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="p-4 bg-white md:p-8 lg:p-10 dark:bg-gray-950">
  <div class="mx-auto max-w-screen-xl text-center">
        <Link to="/" className="flex justify-center items-center text-2xl font-semibold">
          <img src="/logo.png" className="h-8 px-2" alt="HallofGames Logo" />
          <span className="text-2xl font-bold text-white">Hall of Games</span>
        </Link>
      <p class="my-6 text-gray-500 dark:text-gray-400">Explore thousands of video games in Hall of Games.

</p>
      <ul class="flex flex-wrap justify-center items-center mb-6 text-gray-900 dark:text-white">
          <li>
              <Link to="/" class="mr-4 hover:underline md:mr-6 ">Home</Link>
          </li>
          <li>
              <Link to="/explore" class="mr-4 hover:underline md:mr-6">Games</Link>
          </li>
          {/* <li>
              <Link to="/api-docs" class="mr-4 hover:underline md:mr-6">API Docs</Link>
          </li> */}
      </ul>
      <span class="text-sm text-gray-500 sm:text-center dark:text-gray-400">© 2021-2022 <a href="#" class="hover:underline">Flowbite™</a>. All Rights Reserved.</span>
  </div>
</footer>
    );
}
