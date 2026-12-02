import { ChangeDetectorRef, Component } from '@angular/core';

import { Livro } from '../models/livro';
import { LivrosService } from '../services/livros.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  livros: Livro[] = [];
  livroSelecionado: Livro | null = null;
  carregando = false;
  erro: string | null = null;
  jaBuscou = false;

  constructor(
    private livrosService: LivrosService,
    private cdr: ChangeDetectorRef,
  ) {}

  /**
   * A consulta à API só acontece quando o usuário clica em "Buscar Livros".
   */
  buscarLivros(): void {
    this.carregando = true;
    this.erro = null;
    this.jaBuscou = true;
    this.livroSelecionado = null;

    this.livrosService.listarLivros().subscribe({
      next: (livros) => {
        this.livros = livros;
        this.carregando = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.livros = [];
        this.erro =
          'Não foi possível carregar os livros. Verifique sua conexão e tente novamente.';
        this.carregando = false;
        this.cdr.detectChanges();
      },
    });
  }

  selecionarLivro(livro: Livro): void {
    this.livroSelecionado = livro;
  }

  trackByNumero(_indice: number, livro: Livro): number {
    return livro.number;
  }
}
