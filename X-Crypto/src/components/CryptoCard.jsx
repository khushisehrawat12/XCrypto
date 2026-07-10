import { motion } from "framer-motion";

export default function CryptoCard({ coin }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-gray-200 dark:bg-gray-800 p-5 rounded-xl shadow-md"
    >
      <img src={coin.image} alt="" className="w-14 mb-3 mx-auto" />

      <h2 className="text-xl font-semibold text-center">
        {coin.name}
      </h2>

      <p className="text-gray-700 dark:text-gray-300 text-center">
        ₹ {coin.current_price.toLocaleString()}
      </p>

      <p
        className={`text-center mt-2 font-bold ${
          coin.price_change_percentage_24h > 0
            ? "text-green-400"
            : "text-red-400"
        }`}
      >
        {/* {coin.price_change_percentage_24h.toFixed(2)}% */}
      </p>
    </motion.div>
  );
}
