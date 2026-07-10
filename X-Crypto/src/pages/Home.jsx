import { useEffect, useState } from "react";
import CryptoCard from "../components/CryptoCard";
import SearchBar from "../components/SearchBar";
import { motion } from "framer-motion";

export default function Home() {
  const [coins, setCoins] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const fetchCoins = () => {
    fetch(
      `https://api.coingecko.com/api/v3/coins/markets?vs_currency=inr&order=market_cap_desc&per_page=100&page=${page}`
    )
      .then((res) => res.json())
      .then((data) => setCoins(data));
  };

  useEffect(() => {
    fetchCoins();
  }, [page]);

  const filteredCoins = coins.filter((coin) =>
    coin.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="mt-10">
      <motion.h2
        className="text-3xl font-bold mb-5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        Live Crypto Prices
      </motion.h2>

      {/* Search Bar */}
      <SearchBar search={search} setSearch={setSearch} />

      {/* Crypto Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredCoins.length > 0 ? (
          filteredCoins.map((coin) => (
            <CryptoCard key={coin.id} coin={coin} />
          ))
        ) : (
          <p className="text-gray-400 text-lg col-span-full text-center">
            No coins found! Try searching again.
          </p>
        )}
      </div>

      {/* Pagination */}
      <div className="flex justify-between mt-10">
        <button
          onClick={() => setPage(page > 1 ? page - 1 : 1)}
          className="px-5 py-2 bg-gray-300 dark:bg-gray-700 rounded-lg"
        >
          Previous
        </button>

        <button
          onClick={() => setPage(page + 1)}
          className="px-5 py-2 bg-gray-300 dark:bg-gray-700 rounded-lg"
        >
          Next
        </button>
      </div>
    </section>
  );
}
