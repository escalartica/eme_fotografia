import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Page from './page';
import { mascotas } from '@/content/mascotas';

describe('/mascotas', () => {
  /*
   * La página de Eme & Compañía mandaba a sus visitantes al Instagram de
   * BODAS (el del pie común) y nunca al suyo propio, @emeycompania.
   */
  it('enlaza el Instagram de la submarca, @emeycompania', () => {
    render(<Page />);
    const enlace = screen.getByRole('link', { name: /@emeycompania/ });
    expect(enlace).toHaveAttribute('href', mascotas.instagramUrl);
    expect(enlace).toHaveAttribute('target', '_blank');
  });
});
