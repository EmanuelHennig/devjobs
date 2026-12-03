import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from '../../src/App';

describe('DevJobs App', () => {
  it('deve renderizar a aplicação', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', {
        name: 'Encontre sua próxima oportunidade.',
      }),
    ).toBeInTheDocument();

    expect(screen.getAllByTestId('job-card')).toHaveLength(9);
  });

  it('deve pesquisar uma vaga', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.type(
      screen.getByLabelText('Pesquisar vaga'),
      'QualityLab',
    );

    expect(screen.getAllByTestId('job-card')).toHaveLength(1);

    expect(
      screen.getByText('Analista de Automação de Testes'),
    ).toBeInTheDocument();

    expect(screen.getByTestId('results-count')).toHaveTextContent(
      '1 vaga encontrada',
    );
  });

  it('deve filtrar por modalidade', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.selectOptions(
      screen.getByLabelText('Modalidade'),
      'Remoto',
    );

    expect(screen.getAllByTestId('job-card')).toHaveLength(5);
  });

  it('deve filtrar por senioridade', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.selectOptions(
      screen.getByLabelText('Senioridade'),
      'Júnior',
    );

    expect(screen.getAllByTestId('job-card')).toHaveLength(3);
  });

  it('deve limpar os filtros', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.selectOptions(
      screen.getByLabelText('Modalidade'),
      'Remoto',
    );

    await user.click(
      screen.getByRole('button', { name: 'Limpar filtros' }),
    );

    expect(screen.getAllByTestId('job-card')).toHaveLength(9);
  });

  it('deve exibir apenas vagas favoritas', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(
      screen.getByRole('button', {
        name: 'Favoritar Desenvolvedor Front-end',
      }),
    );

    await user.click(
      screen.getByRole('button', { name: /Favoritos/ }),
    );

    expect(screen.getAllByTestId('job-card')).toHaveLength(1);

    expect(
      screen.getByText('Desenvolvedor Front-end'),
    ).toBeInTheDocument();
  });

  it('deve remover uma vaga dos favoritos', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(
      screen.getByRole('button', {
        name: 'Favoritar Desenvolvedor Front-end',
      }),
    );

    await user.click(
      screen.getByRole('button', { name: /Favoritos/ }),
    );

    await user.click(
      screen.getByRole('button', {
        name: 'Remover Desenvolvedor Front-end dos favoritos',
      }),
    );

    expect(
      screen.getByText('Nenhuma vaga encontrada'),
    ).toBeInTheDocument();

    expect(
      screen.getByText('Favorite novas vagas ou altere os filtros.'),
    ).toBeInTheDocument();
  });

  it('deve exibir mensagem quando não encontrar vagas', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.type(
      screen.getByLabelText('Pesquisar vaga'),
      'xyz123',
    );

    expect(
      screen.getByText('Nenhuma vaga encontrada'),
    ).toBeInTheDocument();
  });

  it('deve permitir voltar à listagem completa', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.type(
      screen.getByLabelText('Pesquisar vaga'),
      'xyz123',
    );

    await user.click(
      screen.getByRole('button', {
        name: 'Explorar todas as vagas',
      }),
    );

    expect(screen.getAllByTestId('job-card')).toHaveLength(9);
  });

  it('deve permitir navegar dos favoritos para todas as vagas', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(
      screen.getByRole('button', { name: /Favoritos/ }),
    );

    await user.click(
      screen.getByRole('button', { name: 'Explorar vagas' }),
    );

    expect(screen.getAllByTestId('job-card')).toHaveLength(9);
  });
});
