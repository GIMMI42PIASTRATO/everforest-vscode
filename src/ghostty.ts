/*---------------------------------------------------------------
 *  Homepage:   https://github.com/GIMMI42PIASTRATO/everforest-vscode
 *  License:    MIT
 *--------------------------------------------------------------*/

import { Configuration } from "./interface";
import { getWorkbench } from "./workbench";
import { getSyntax } from "./syntax";
import { getSemantic } from "./semantic";

// Colors copied from Ghostty's "Everforest Dark Hard" theme.
const ghosttyColors = {
  "selection.background": "#4c3743",
  "editor.selectionBackground": "#4c3743",
  "editor.selectionHighlightBackground": "#4c374380",
  "editorCursor.foreground": "#e69875",
  "editorCursor.background": "#4c3743",
  "terminal.background": "#1e2326",
  "terminal.foreground": "#d3c6aa",
  "terminal.selectionBackground": "#4c3743",
  "terminal.selectionForeground": "#d3c6aa",
  "terminalCursor.foreground": "#e69875",
  "terminalCursor.background": "#4c3743",
  "terminal.ansiBlack": "#7a8478",
  "terminal.ansiRed": "#e67e80",
  "terminal.ansiGreen": "#a7c080",
  "terminal.ansiYellow": "#dbbc7f",
  "terminal.ansiBlue": "#7fbbb3",
  "terminal.ansiMagenta": "#d699b6",
  "terminal.ansiCyan": "#83c092",
  "terminal.ansiWhite": "#f2efdf",
  "terminal.ansiBrightBlack": "#a6b0a0",
  "terminal.ansiBrightRed": "#f85552",
  "terminal.ansiBrightGreen": "#8da101",
  "terminal.ansiBrightYellow": "#dfa000",
  "terminal.ansiBrightBlue": "#3a94c5",
  "terminal.ansiBrightMagenta": "#df69ba",
  "terminal.ansiBrightCyan": "#35a77c",
  "terminal.ansiBrightWhite": "#fffbef",
};

// The contrast, cursor and selection are fixed, all other options still apply.
export function getGhosttyTheme(userConfiguration: Configuration) {
  const configuration = { ...userConfiguration, darkContrast: "ghostty" };
  return {
    name: "Everforest Dark Hard (Ghostty)",
    type: "dark",
    semanticHighlighting: true,
    semanticTokenColors: getSemantic(configuration, "dark"),
    colors: { ...getWorkbench(configuration, "dark"), ...ghosttyColors },
    tokenColors: getSyntax(configuration, "dark"),
  };
}
