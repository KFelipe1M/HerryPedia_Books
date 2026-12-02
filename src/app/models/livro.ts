/**
 * Formato dos livros retornados pela PotterAPI
 * (https://potterapi-fedeperin.vercel.app/en/books).
 */
export interface LivroApi {
  number: number;
  title: string;
  originalTitle?: string;
  releaseDate: string;
  description?: string;
  pages?: number;
  cover: string;
  index?: number;
}

/**
 * Livro já tratado pela aplicação, com o ano de publicação
 * extraído do campo releaseDate da API.
 */
export interface Livro extends LivroApi {
  ano: number;
}
