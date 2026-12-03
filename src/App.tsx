import { useState } from 'react';
import { JobCard } from './components/JobCard';
import { JobFilters } from './components/JobFilters';
import { useFavorites } from './hooks/useFavorites';
import { filterJobs } from './utils/filterJobs';
import type { Filters } from './utils/filterJobs';
import jobs from './data/jobs.json';
import './App.css';

function App() {
  const [filters, setFilters] = useState<Filters>({
    search: '',
    modality: '',
    seniority: '',
  });

  const [showFavorites, setShowFavorites] = useState(false);

  const { favorites, toggleFavorite, isFavorite } = useFavorites();

  const filteredJobs = filterJobs(jobs, filters);

  const displayedJobs = showFavorites
    ? filteredJobs.filter((job) => favorites.includes(job.id))
    : filteredJobs;

  return (
    <>
      <header className="header">
        <nav className="navbar">
          <a className="brand" href="#inicio">
            Dev<span>Jobs</span>
          </a>

          <div className="nav-links">
            <button
              className={!showFavorites ? 'selected' : ''}
              aria-pressed={!showFavorites}
              onClick={() => setShowFavorites(false)}
            >
              Explorar vagas
            </button>

            <button
              className={showFavorites ? 'selected' : ''}
              aria-pressed={showFavorites}
              onClick={() => setShowFavorites(true)}
            >
              ♡ Favoritos ({favorites.length})
            </button>
          </div>
        </nav>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-content">
          <span className="hero-label">
            OPORTUNIDADES EM TECNOLOGIA
          </span>

          <h1>Encontre sua próxima oportunidade.</h1>

          <p>
            Explore vagas, descubra novas empresas e dê o próximo
            passo na sua carreira em tecnologia.
          </p>

          <div className="hero-stats">
            <div>
              <strong>{jobs.length}</strong>
              <span>Vagas disponíveis</span>
            </div>

            <div>
              <strong>
                {new Set(jobs.map((job) => job.company)).size}
              </strong>
              <span>Empresas</span>
            </div>

            <div>
              <strong>
                {jobs.filter((job) => job.modality === 'Remoto').length}
              </strong>
              <span>Vagas remotas</span>
            </div>
          </div>
        </div>
      </section>

      <main className="main-content">
        <JobFilters filters={filters} onChange={setFilters} />

        <div className="results-header">
          <div>
            <h2>
              {showFavorites ? 'Minhas vagas favoritas' : 'Vagas disponíveis'}
            </h2>

            <p data-testid="results-count" aria-live="polite">
              {displayedJobs.length}{' '}
              {displayedJobs.length === 1
                ? 'vaga encontrada'
                : 'vagas encontradas'}
            </p>
          </div>
        </div>

        {displayedJobs.length > 0 ? (
          <section className="jobs-grid" aria-label="Lista de vagas">
            {displayedJobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                favorite={isFavorite(job.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </section>
        ) : (
          <section className="empty-state">
            <h2>Nenhuma vaga encontrada</h2>

            <p>
              {showFavorites
                ? 'Favorite novas vagas ou altere os filtros.'
                : 'Tente alterar os filtros da sua pesquisa.'}
            </p>

            <button
              className="primary-button"
              onClick={() => {
                setFilters({
                  search: '',
                  modality: '',
                  seniority: '',
                });

                setShowFavorites(false);
              }}
            >
              Explorar todas as vagas
            </button>
          </section>
        )}

        <aside className="advertisement">
          <span>PUBLICIDADE</span>
          <h3>Sua empresa pode aparecer aqui</h3>
          <p>
            Espaço reservado para anúncios e oportunidades patrocinadas.
          </p>
        </aside>
      </main>

      <footer className="footer">
        <strong>DevJobs</strong>

        <p>Projeto acadêmico de Integração Contínua — UTFPR.</p>

        <p>
          Aplicação demonstrativa. As vagas e empresas são fictícias.
        </p>

        <small>© 2026 DevJobs</small>
      </footer>
    </>
  );
}

export default App;
