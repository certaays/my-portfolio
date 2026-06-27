// src/types.ts

export type Project = {
    name: string;
    url: string;
};

export type DictionaryWord = {
    id: string;
    word: string;
    definition: string;
    project: Project | null; // The project can be an object, or null if there isn't one!
};
