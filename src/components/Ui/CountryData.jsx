import React from "react";
import CountryFacts from "../../api/Country.json";

const CountryData = () => {
  return (
    <div className="min-h-screen bg-black dark:bg-gray-900 py-10 px-6 mb-6">
      <h1 className="text-3xl font-bold text-center mb-8 text-white dark:text-white">
        🌍 Explore Countries and Their Facts
      </h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {CountryFacts.map((country) => {
          const { id, countryName, capital, population, interestingFact } =
            country;
          return (
            <div
              key={id}
              className="p-6 bg-black border border-gray-600 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 dark:bg-gray-800 dark:border-gray-700"
            >
              <h2 className="text-xl font-semibold text-white dark:text-white mb-2">
                {countryName}
              </h2>
              <p className="text-white dark:text-gray-300 mb-1">
                <span className="font-medium text-gray-400">Capital:</span>{" "}
                {capital}
              </p>
              <p className="text-white dark:text-gray-300 mb-1">
                <span className="font-medium text-gray-400">Population:</span>{" "}
                {population}
              </p>
              <p className="text-white dark:text-gray-300">
                <span className="font-medium text-gray-400">Fact:</span>{" "}
                {interestingFact}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CountryData;
