import { act, fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('keeps the active combat and stopwatch when switching tabs and screen sizes', async () => {
  const originalMatchMedia = window.matchMedia;
  let desktop = false;
  const listeners = new Set<() => void>();
  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    writable: true,
    value: (query: string) => ({
      get matches() {
        return query.includes('min-width') && desktop;
      },
      addListener(listener: () => void) {
        if (query.includes('min-width')) listeners.add(listener);
      },
      removeListener(listener: () => void) {
        listeners.delete(listener);
      }
    })
  });

  function resize(isDesktop: boolean) {
    desktop = isDesktop;
    act(() => listeners.forEach(listener => listener()));
  }

  const { unmount } = render(<App />);
  try {
    fireEvent.change(screen.getByRole('textbox', { name: 'Nome' }), { target: { value: 'Bardo' } });
    fireEvent.click(screen.getByRole('button', { name: 'Adicionar personagem' }));
    fireEvent.change(screen.getByRole('textbox', { name: 'Iniciativa de Bardo' }), { target: { value: '15' } });
    fireEvent.click(screen.getByRole('tab', { name: 'Iniciativa' }));
    fireEvent.click(screen.getByRole('button', { name: 'Atualizar' }));
    fireEvent.click(screen.getByRole('button', { name: 'Iniciar' }));
    expect(screen.getByRole('group', { name: 'Ações do turno' }).children).toHaveLength(3);
    const finishTurn = screen.getByRole('button', { name: 'Finalizar turno' });
    expect(finishTurn.textContent).toBe('');
    fireEvent.mouseOver(finishTurn);
    expect(await screen.findByRole('tooltip')).toHaveTextContent('Finalizar turno');
    fireEvent.mouseOut(finishTurn);
    fireEvent.click(finishTurn);
    fireEvent.click(screen.getByRole('button', { name: 'Iniciar cronômetro' }));
    const stopwatch = screen.getByRole('timer');

    fireEvent.click(screen.getByRole('tab', { name: 'Participantes' }));
    fireEvent.change(screen.getByRole('textbox', { name: 'Nome' }), { target: { value: 'Rascunho' } });
    resize(true);
    expect(screen.getByRole('textbox', { name: 'Nome' })).toHaveValue('Rascunho');
    expect(screen.getByRole('timer')).toBe(stopwatch);
    expect(screen.getByRole('button', { name: 'Pausar cronômetro' })).toBeEnabled();
    expect(screen.getByRole('tabpanel', { name: 'Combate' })).toHaveTextContent('Rodada 2');

    resize(false);
    expect(screen.getByRole('tab', { name: 'Participantes' })).toHaveAttribute('aria-selected', 'true');
    fireEvent.click(screen.getByRole('tab', { name: 'Combate' }));
    expect(screen.getByRole('timer')).toBe(stopwatch);
    expect(screen.getByRole('tabpanel', { name: 'Combate' })).toHaveTextContent('00:06');
  } finally {
    unmount();
    window.matchMedia = originalMatchMedia;
  }
});
