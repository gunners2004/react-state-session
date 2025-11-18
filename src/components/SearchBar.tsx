import type {SearchBarProps} from "../types/SearchBarProps.ts";

export default function SearchBar({value, onSearch, onReset}: SearchBarProps) {

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        onSearch(value);
    };

    return (
        <form onSubmit={handleSubmit} className="flex gap-4">
            <input
                type="text"
                placeholder="Search Character"
                value={value}
                onChange={(event) => onSearch(event.target.value)}
                className="border border-black p-2"
            />
            <button type="submit" className="border border-black p-2">Search</button>
            <button type="button" onClick={onReset} className="border border-black p-2">Reset</button>
        </form>
    );
}