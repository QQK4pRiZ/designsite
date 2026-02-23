// hooks/useBookState.ts
"use client";

import { useReducer, useCallback } from "react";

export type Chapter = "cover" | "studio" | "servizi" | "progetti" | "metodo" | "contatti";

type Action =
  | { type: "OPEN_BOOK" }
  | { type: "GO_TO_CHAPTER"; chapter: Chapter }
  | { type: "SET_TRANSITIONING"; value: boolean }
  | { type: "OPEN_PROJECT"; id: string }
  | { type: "CLOSE_PROJECT" };

interface State {
  isOpen: boolean;
  activeChapter: Chapter;
  previousChapter: Chapter | null;
  isTransitioning: boolean;
  activeProjectId: string | null;
}

const initialState: State = {
  isOpen: false,
  activeChapter: "cover",
  previousChapter: null,
  isTransitioning: false,
  activeProjectId: null,
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "OPEN_BOOK":
      return { ...state, isOpen: true, activeChapter: "studio" };
    case "GO_TO_CHAPTER":
      return {
        ...state,
        previousChapter: state.activeChapter,
        activeChapter: action.chapter,
        isTransitioning: true,
      };
    case "SET_TRANSITIONING":
      return { ...state, isTransitioning: action.value };
    case "OPEN_PROJECT":
      return { ...state, activeProjectId: action.id };
    case "CLOSE_PROJECT":
      return { ...state, activeProjectId: null };
    default:
      return state;
  }
}

export function useBookState() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const openBook = useCallback(() => dispatch({ type: "OPEN_BOOK" }), []);
  const goToChapter = useCallback(
    (chapter: Chapter) => dispatch({ type: "GO_TO_CHAPTER", chapter }),
    []
  );
  const setTransitioning = useCallback(
    (value: boolean) => dispatch({ type: "SET_TRANSITIONING", value }),
    []
  );
  const openProject = useCallback(
    (id: string) => dispatch({ type: "OPEN_PROJECT", id }),
    []
  );
  const closeProject = useCallback(() => dispatch({ type: "CLOSE_PROJECT" }), []);

  return { ...state, openBook, goToChapter, setTransitioning, openProject, closeProject };
}
