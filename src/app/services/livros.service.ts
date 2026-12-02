import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { Livro, LivroApi } from '../models/livro';

@Injectable({
  providedIn: 'root',
})
export class LivrosService {
  private readonly apiUrl = 'https://potterapi-fedeperin.vercel.app/en/books';

  constructor(private http: HttpClient) {}

  /**
   * Consulta a PotterAPI e devolve os livros com o ano de publicação
   * já extraído do campo releaseDate (ex.: "Jun 26, 1997" -> 1997).
   */
  listarLivros(): Observable<Livro[]> {
    return this.http.get<LivroApi[]>(this.apiUrl).pipe(
      map((livros) =>
        livros.map((livro) => ({
          ...livro,
          ano: this.extrairAno(livro.releaseDate),
        })),
      ),
    );
  }

  private extrairAno(releaseDate: string): number {
    const ano = releaseDate?.match(/\d{4}/)?.[0];
    return ano ? Number(ano) : 0;
  }
}
