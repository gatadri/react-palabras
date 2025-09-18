import { useMemo, useState } from "react";
import Result from "./Result";
import Text from "./Text";


const normalize = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

type Token = {
  word: string;
  norm: string;
  start: number;
  end: number;   
  tokenIndex: number;
};


function tokenizeWithPos(text: string): Token[] {
  const tokens: Token[] = [];
  const re = /\p{L}+/gu; 
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text)) !== null) {
    const word = m[0];
    tokens.push({
      word,
      norm: normalize(word),
      start: m.index,
      end: m.index + word.length,
      tokenIndex: i++,
    });
  }
  return tokens;
}

function lowerBound(arr: string[], target: string) {
  let l = 0, r = arr.length;
  while (l < r) {
    const m = (l + r) >>> 1;
    if (arr[m] < target) l = m + 1;
    else r = m;
  }
  return l;
}

function upperBound(arr: string[], target: string) {
  let l = 0, r = arr.length;
  while (l < r) {
    const m = (l + r) >>> 1;
    if (arr[m] <= target) l = m + 1;
    else r = m;
  }
  return l;
}

export default function Busqueda() {
  const [text, setText] = useState<string>("");
  const [query, setQuery] = useState<string>("");

  const tokens = useMemo(() => tokenizeWithPos(text), [text]);

  const sortedIdx = useMemo(
    () =>
      [...tokens.keys()].sort((i, j) =>
        tokens[i].norm < tokens[j].norm ? -1 : tokens[i].norm > tokens[j].norm ? 1 : 0
      ),
    [tokens]
  );


  const sortedNorms = useMemo(() => sortedIdx.map((i) => tokens[i].norm), [sortedIdx, tokens]);


  const matches = useMemo(() => {
    const q = query.trim();
    if (!q) return [];
    const target = normalize(q);
    const lb = lowerBound(sortedNorms, target);
    const ub = upperBound(sortedNorms, target);
    return sortedIdx.slice(lb, ub).map((i) => tokens[i]);
  }, [query, sortedNorms, sortedIdx, tokens]);

  return (
    <div style={{ maxWidth: 900, margin: "24px auto", padding: 16 }}>
      <h2>Búsqueda binaria de palabra en el texto</h2>

      <Text value={text} onChange={setText} />

      <div style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 12 }}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Palabra a buscar "
          style={{ flex: 1, borderRadius: 8, padding: 10 }}
        />
      </div>

      <Result query={query} matches={matches} totalTokens={tokens.length} />
      <p style={{ fontSize: 12, opacity: 0.8 }}>
      </p>
    </div>
  );
}
