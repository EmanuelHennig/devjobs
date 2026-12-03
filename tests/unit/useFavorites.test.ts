import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useFavorites } from '../../src/hooks/useFavorites';

const STORAGE_KEY = 'devjobs-favorites';

describe('useFavorites', () => {
  it('deve iniciar sem favoritos', () => {
    const { result } = renderHook(() => useFavorites());

    expect(result.current.favorites).toEqual([]);
  });

  it('deve adicionar uma vaga aos favoritos', () => {
    const { result } = renderHook(() => useFavorites());

    act(() => {
      result.current.toggleFavorite(1);
    });

    expect(result.current.favorites).toEqual([1]);
    expect(result.current.isFavorite(1)).toBe(true);
  });

  it('deve remover uma vaga dos favoritos', () => {
    const { result } = renderHook(() => useFavorites());

    act(() => {
      result.current.toggleFavorite(1);
    });

    act(() => {
      result.current.toggleFavorite(1);
    });

    expect(result.current.favorites).toEqual([]);
    expect(result.current.isFavorite(1)).toBe(false);
  });

  it('deve permitir favoritar várias vagas', () => {
    const { result } = renderHook(() => useFavorites());

    act(() => {
      result.current.toggleFavorite(1);
      result.current.toggleFavorite(2);
      result.current.toggleFavorite(3);
    });

    expect(result.current.favorites).toEqual([1, 2, 3]);
  });

  it('deve salvar os favoritos no localStorage', () => {
    const { result } = renderHook(() => useFavorites());

    act(() => {
      result.current.toggleFavorite(5);
    });

    expect(localStorage.getItem(STORAGE_KEY)).toBe('[5]');
  });

  it('deve recuperar os favoritos armazenados', () => {
    localStorage.setItem(STORAGE_KEY, '[1,3]');

    const { result } = renderHook(() => useFavorites());

    expect(result.current.favorites).toEqual([1, 3]);
  });

  it('deve tratar um JSON inválido', () => {
    localStorage.setItem(STORAGE_KEY, 'invalid-json');

    const { result } = renderHook(() => useFavorites());

    expect(result.current.favorites).toEqual([]);
  });

  it('deve ignorar valores que não sejam arrays', () => {
    localStorage.setItem(STORAGE_KEY, '{"id":1}');

    const { result } = renderHook(() => useFavorites());

    expect(result.current.favorites).toEqual([]);
  });

  it('deve ignorar elementos que não sejam números', () => {
    localStorage.setItem(STORAGE_KEY, '[1,"abc",null,3]');

    const { result } = renderHook(() => useFavorites());

    expect(result.current.favorites).toEqual([1, 3]);
  });
});
