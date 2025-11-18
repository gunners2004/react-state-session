import {useState} from "react";
import {response} from "./data/response.ts";
import CharacterCard from "./components/CharacterCard.tsx";
import type {Character} from "./types/Character.ts";
import SearchBar from "./components/SearchBar.tsx";

export default function App() {
    const [counter, setCounter] = useState<number>(0);
    const [characters, setCharacters] = useState<Character[]>(response.results);
    const [searchedCharacter, setSearchedCharacter] = useState<string>("");

    const handleSearch = (term: string) => {
        setSearchedCharacter(term);
        const trimmed = term.trim().toLowerCase();
        if (trimmed === "") {
            setCharacters(response.results);
            return;
        }

        const filtered = response.results.filter((character) => character.name.toLowerCase().includes(trimmed));
        setCharacters(filtered);
    };

    const handleReset = () => {
        setCharacters(response.results);
        setSearchedCharacter("");
    };

    return (
        <>
            <div className="text-2xl">
                <p>Counter: {counter}</p>
                <div className="flex gap-4">
                    <button onClick={() => setCounter(counter + 1)} className="border border-black p-2">Up</button>
                    <button onClick={() => setCounter(counter - 1)} className="border border-black p-2">Down</button>
                </div>
            </div>
            <div>
                <SearchBar value={searchedCharacter} onSearch={handleSearch} onReset={handleReset} />
            </div>
            <div>
                {
                    characters.length > 0 ? characters.map((character) => (
                        <CharacterCard character={character}/>
                    )) : <p className="text-2xl text-red-500 font-bold">Keine Characters!</p>

                    /* A ? B : C */
                }
            </div>
        </>
    );
}