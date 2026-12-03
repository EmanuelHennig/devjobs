import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { JobCard } from '../../src/components/JobCard';
import jobs from '../../src/data/jobs.json';

const job = jobs[0];

describe('JobCard', () => {
  it('deve exibir as informações da vaga', () => {
    render(
      <JobCard
        job={job}
        favorite={false}
        onToggleFavorite={vi.fn()}
      />,
    );

    expect(screen.getByText(job.title)).toBeInTheDocument();
    expect(screen.getByText(job.company)).toBeInTheDocument();
    expect(screen.getByText(job.location)).toBeInTheDocument();
    expect(screen.getByText(job.salary)).toBeInTheDocument();
    expect(screen.getByText(job.modality)).toBeInTheDocument();
    expect(screen.getByText(job.seniority)).toBeInTheDocument();
  });

  it('deve exibir as tecnologias da vaga', () => {
    render(
      <JobCard
        job={job}
        favorite={false}
        onToggleFavorite={vi.fn()}
      />,
    );

    job.technologies.forEach((technology) => {
      expect(screen.getByText(technology)).toBeInTheDocument();
    });
  });

  it('deve exibir e ocultar os detalhes da vaga', async () => {
    const user = userEvent.setup();

    render(
      <JobCard
        job={job}
        favorite={false}
        onToggleFavorite={vi.fn()}
      />,
    );

    expect(screen.queryByText(job.description)).not.toBeInTheDocument();

    await user.click(
      screen.getByRole('button', { name: 'Ver detalhes' }),
    );

    expect(screen.getByText(job.description)).toBeInTheDocument();

    await user.click(
      screen.getByRole('button', { name: 'Ocultar detalhes' }),
    );

    expect(screen.queryByText(job.description)).not.toBeInTheDocument();
  });

  it('deve chamar a função de favoritar', async () => {
    const user = userEvent.setup();
    const onToggleFavorite = vi.fn();

    render(
      <JobCard
        job={job}
        favorite={false}
        onToggleFavorite={onToggleFavorite}
      />,
    );

    await user.click(
      screen.getByRole('button', {
        name: `Favoritar ${job.title}`,
      }),
    );

    expect(onToggleFavorite).toHaveBeenCalledWith(job.id);
  });

  it('deve indicar quando a vaga está favoritada', () => {
    render(
      <JobCard
        job={job}
        favorite={true}
        onToggleFavorite={vi.fn()}
      />,
    );

    expect(
      screen.getByRole('button', {
        name: `Remover ${job.title} dos favoritos`,
      }),
    ).toHaveAttribute('aria-pressed', 'true');
  });
});
