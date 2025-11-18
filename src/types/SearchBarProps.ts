export type SearchBarProps = {
    value: string;
    onSearch: (term: string) => void;
    onReset: () => void;
};