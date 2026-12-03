import type { Filters } from '../utils/filterJobs';

interface JobFiltersProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
}

export function JobFilters({ filters, onChange }: JobFiltersProps) {
  return (
    <section className="filters" aria-label="Filtros de vagas">
      <div className="filter-field">
        <label htmlFor="search">Pesquisar vaga</label>

        <input
          id="search"
          type="search"
          placeholder="Cargo, empresa ou tecnologia..."
          value={filters.search}
          onChange={(event) =>
            onChange({ ...filters, search: event.target.value })
          }
        />
      </div>

      <div className="filter-field">
        <label htmlFor="modality">Modalidade</label>

        <select
          id="modality"
          value={filters.modality}
          onChange={(event) =>
            onChange({ ...filters, modality: event.target.value })
          }
        >
          <option value="">Todas</option>
          <option value="Remoto">Remoto</option>
          <option value="Híbrido">Híbrido</option>
          <option value="Presencial">Presencial</option>
        </select>
      </div>

      <div className="filter-field">
        <label htmlFor="seniority">Senioridade</label>

        <select
          id="seniority"
          value={filters.seniority}
          onChange={(event) =>
            onChange({ ...filters, seniority: event.target.value })
          }
        >
          <option value="">Todos os níveis</option>
          <option value="Júnior">Júnior</option>
          <option value="Pleno">Pleno</option>
          <option value="Sênior">Sênior</option>
        </select>
      </div>

      <button
        className="secondary-button"
        type="button"
        onClick={() =>
          onChange({
            search: '',
            modality: '',
            seniority: '',
          })
        }
      >
        Limpar filtros
      </button>
    </section>
  );
}
