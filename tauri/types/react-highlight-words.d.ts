declare module "react-highlight-words" {
  import React from "react";

  interface HighlighterProps {
    activeClassName?: string;
    activeIndex?: number;
    activeStyle?: React.CSSProperties;
    autoEscape?: boolean;
    caseSensitive?: boolean;
    className?: string;
    findChunks?: (args: {
      autoEscape?: boolean;
      caseSensitive?: boolean;
      searchWords: string[];
      textToHighlight: string;
    }) => Array<{
      highlight: boolean;
      start: number;
      end: number;
    }>;
    highlightClassName?: string;
    highlightStyle?: React.CSSProperties;
    highlightTag?: keyof JSX.IntrinsicElements | React.ComponentType<any>;
    sanitize?: (text: string) => string;
    searchWords: string[];
    textToHighlight: string;
    unhighlightClassName?: string;
    unhighlightStyle?: React.CSSProperties;
    unhighlightTag?: keyof JSX.IntrinsicElements | React.ComponentType<any>;
  }

  const Highlighter: React.FC<HighlighterProps>;
  export default Highlighter;
}
