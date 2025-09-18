import React from "react";

interface ResultProps {
  value: number; 
  query?: string;
  matches?: {
    word: string;
    norm: string;
    start: number;
    end: number;
    tokenIndex: number;
  }[];
  totalTokens?: number;
}

const Result: React.FC<ResultProps> = ({ value, query, matches = [], totalTokens = 0 }) => {
  return (
    <div>
      <h2>Resultado : {value}</h2>

      {query && query.trim() ? (
        matches.length > 0 ? (
          <div style={{ marginTop: 14 }}>
            <p>
              <b>Palabra encontrada</b>. Cantidad de palabras encontradas <b>{matches.length}</b> / {totalTokens}
            </p>
    
          </div>
        ) : (
          <p> <b>Palabra no encontrada</b> en el texto.</p>
        )
      ) : (
        <p>Escribe una palabra para buscar.</p>
      )}
    </div>
  );
};

export default Result;

