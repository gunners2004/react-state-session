import type {Character} from "../types/Character.ts";

export default function CharacterCard({character}: {character: Character}) {
    return (
        <div className="border border-black p-4 w-fit">
            <p>Name: {character.name}</p>
            <p>Species: {character.species}</p>
            <img src={character.image} alt={character.name} width="125" height="125" />
        </div>
    );
}