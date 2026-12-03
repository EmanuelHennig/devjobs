import { describe, expect, it } from 'vitest';
import { filterJobs } from '../../src/utils/filterJobs';
import jobs from '../../src/data/jobs.json';

const defaultFilters = {
  search: '',
  modality: '',
  seniority: '',
};

describe('filterJobs', () => {
  it('deve retornar todas as vagas sem filtros', () => {
    const result = filterJobs(jobs, defaultFilters);

    expect(result).toHaveLength(9);
  });

  it('deve pesquisar vagas pelo cargo', () => {
    const result = filterJobs(jobs, {
      ...defaultFilters,
      search: 'Front-end',
    });

    expect(result).toHaveLength(1);
    expect(result[0].title).toBe('Desenvolvedor Front-end');
  });

  it('deve pesquisar vagas pela empresa', () => {
    const result = filterJobs(jobs, {
      ...defaultFilters,
      search: 'QualityLab',
    });

    expect(result).toHaveLength(1);
    expect(result[0].company).toBe('QualityLab');
  });

  it('deve pesquisar vagas pela tecnologia', () => {
    const result = filterJobs(jobs, {
      ...defaultFilters,
      search: 'React',
    });

    expect(result).toHaveLength(2);
  });

  it('deve ignorar letras maiúsculas e minúsculas', () => {
    const result = filterJobs(jobs, {
      ...defaultFilters,
      search: 'QUALITYLAB',
    });

    expect(result).toHaveLength(1);
  });

  it('deve ignorar espaços no início e no final', () => {
    const result = filterJobs(jobs, {
      ...defaultFilters,
      search: '  React  ',
    });

    expect(result).toHaveLength(2);
  });

  it('deve filtrar vagas remotas', () => {
    const result = filterJobs(jobs, {
      ...defaultFilters,
      modality: 'Remoto',
    });

    expect(result).toHaveLength(5);
    expect(result.every((job) => job.modality === 'Remoto')).toBe(true);
  });

  it('deve filtrar vagas presenciais', () => {
    const result = filterJobs(jobs, {
      ...defaultFilters,
      modality: 'Presencial',
    });

    expect(result).toHaveLength(1);
  });

  it('deve filtrar vagas híbridas', () => {
    const result = filterJobs(jobs, {
      ...defaultFilters,
      modality: 'Híbrido',
    });

    expect(result).toHaveLength(3);
  });

  it('deve filtrar vagas de nível júnior', () => {
    const result = filterJobs(jobs, {
      ...defaultFilters,
      seniority: 'Júnior',
    });

    expect(result).toHaveLength(3);
  });

  it('deve combinar modalidade e senioridade', () => {
    const result = filterJobs(jobs, {
      ...defaultFilters,
      modality: 'Remoto',
      seniority: 'Pleno',
    });

    expect(result).toHaveLength(3);
  });

  it('deve combinar pesquisa, modalidade e senioridade', () => {
    const result = filterJobs(jobs, {
      search: 'React',
      modality: 'Remoto',
      seniority: 'Júnior',
    });

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe(1);
  });

  it('deve retornar uma lista vazia quando não encontrar vagas', () => {
    const result = filterJobs(jobs, {
      ...defaultFilters,
      search: 'xyz123',
    });

    expect(result).toEqual([]);
  });

  it('deve retornar uma lista vazia quando não existirem vagas', () => {
    expect(filterJobs([], defaultFilters)).toEqual([]);
  });

  it('não deve modificar a lista original', () => {
    const original = JSON.stringify(jobs);

    filterJobs(jobs, {
      ...defaultFilters,
      modality: 'Remoto',
    });

    expect(JSON.stringify(jobs)).toBe(original);
  });
});
