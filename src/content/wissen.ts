// Einzige Wissensquelle des Assistenten ist yusef.md. Notizen in <!-- --> gehen nicht an das Modell.
import roh from './yusef.md?raw';
export const wissen = roh.replace(/<!--[\s\S]*?-->/g, '').trim();
