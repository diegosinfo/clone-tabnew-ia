import { Suspense } from "react";
import ConfettiAnimation from "./components/ConfettiAnimation";

export const revalidate = 60;

const numberFormatter = new Intl.NumberFormat("pt-BR");

async function getTotalPublishedContents() {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1",
      {
        next: { revalidate: 60 },
        signal: AbortSignal.timeout(5000),
      }
    );

    if (!response.ok) {
      return null;
    }

    const totalRows = response.headers.get("x-pagination-total-rows");
    await response.body?.cancel();

    return totalRows ? Number(totalRows) : null;
  } catch {
    return null;
  }
}

async function TotalContentsValue() {
  const totalContents = await getTotalPublishedContents();

  return (
    <strong className="stats-value">
      {totalContents !== null
        ? numberFormatter.format(totalContents)
        : "Indisponível no momento"}
    </strong>
  );
}

const statsFallback = (
  <strong className="stats-value stats-loading" aria-busy="true">
    Carregando...
  </strong>
);

export default function Home() {
  return (
    <main className="construction-container">
      <ConfettiAnimation />

      <div className="construction-card">
        <span className="badge">🚧 Em Construção</span>

        <h1>Em Construção</h1>

        <p className="description">
          Estamos neste exato momento reconstruindo o TabNews, um lugar na
          internet para quem trabalha com tecnologia e precisa consumir
          conteúdos com valor concreto
        </p>

        <div className="stats-box">
          <span className="stats-label">
            Total de conteúdos publicados no TabNews
          </span>
          <Suspense fallback={statsFallback}>
            <TotalContentsValue />
          </Suspense>
        </div>

        <a
          href="https://www.tabnews.com.br"
          target="_blank"
          rel="noopener noreferrer"
          className="official-link"
        >
          Acessar o site oficial do TabNews ↗
        </a>
      </div>
    </main>
  );
}

