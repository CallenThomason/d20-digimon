"use client";

import { getDigimon } from "@/lib/digimon";
import { Digimon } from "@/types/digimon";
import { FormEvent, useEffect, useState } from "react";
import DigimonCard from "./DigimonCard";

const DigimonList = () => {
  const [digimonList, setDigimonList] = useState<Digimon[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setQuery(search);
  }

  const matches = digimonList.filter((digimon) =>
    digimon.name.toLowerCase().includes(query.toLowerCase().trim())
  );

  useEffect(() => {
    const loadDigimon = async () => {
      const data = await getDigimon();

      setDigimonList(data);
      setLoading(false);
    }
    loadDigimon();
  }, []);

  if (loading) {
    return <p className="text-zinc-500 italic">Loading the List... </p>
  }
  if (digimonList.length === 0) {
    return <p className="text-zinc-500 italic">No Digimon Found</p>
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="mb-6 flex gap-2">
        <input
          type="text"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search By Name"
          className="flex-1 rounded-sm border border-zinc-300 px-3 py-2"
        />
        <button
          type="submit"
          className="rounded-sm bg-zinc-900 px-4 py-2 text-white"
        >
          Search
        </button>
      </form>
      <p>{search === "Callenmon" ? "You Found the SECRET MON" : "Search for the secret mon" }</p>
      {
        matches.length === 0 ? (
          <p className="text-zinc-500 italic">Nothing matched {query}</p>
        )
          :
          (
          <ul className="space-y-2">
            {
              matches.map((digimon) => (
                <DigimonCard key={digimon.name} name={digimon.name} level={digimon.level} />
              ))
            }
          </ul>
        )}
    </div>
  )
}

export default DigimonList
