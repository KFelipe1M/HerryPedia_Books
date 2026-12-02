import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { RouterModule } from '@angular/router';

import { HomePageModule } from './home.module';
import { HomePage } from './home.page';

const API_URL = 'https://potterapi-fedeperin.vercel.app/en/books';

describe('HomePage', () => {
  let component: HomePage;
  let fixture: ComponentFixture<HomePage>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomePageModule, RouterModule.forRoot([])],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(HomePage);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should only request the API when buscarLivros() is called', () => {
    httpMock.expectNone(API_URL);
    expect(component.livros.length).toBe(0);
    expect(component.jaBuscou).toBe(false);

    component.buscarLivros();
    expect(component.carregando).toBe(true);

    const req = httpMock.expectOne(API_URL);
    req.flush([
      {
        number: 1,
        title: "Harry Potter and the Sorcerer's Stone",
        releaseDate: 'Jun 26, 1997',
        cover: 'https://example.com/1.png',
      },
      {
        number: 2,
        title: 'Harry Potter and the Chamber of Secrets',
        releaseDate: 'Jul 2, 1998',
        cover: 'https://example.com/2.png',
      },
    ]);

    expect(component.livros.length).toBe(2);
    expect(component.livros[0].ano).toBe(1997);
    expect(component.livros[1].ano).toBe(1998);
    expect(component.carregando).toBe(false);
    expect(component.erro).toBeNull();
  });

  it('should expose an error message when the request fails', () => {
    component.buscarLivros();

    const req = httpMock.expectOne(API_URL);
    req.flush('Falha', { status: 500, statusText: 'Server Error' });

    expect(component.livros).toEqual([]);
    expect(component.carregando).toBe(false);
    expect(component.erro).toContain('Não foi possível carregar os livros');
  });

  it('should update the selected book when selecionarLivro() is called', () => {
    const livro = {
      number: 3,
      title: 'Harry Potter and the Prisoner of Azkaban',
      releaseDate: 'Jul 8, 1999',
      cover: 'https://example.com/3.png',
      ano: 1999,
    };

    component.selecionarLivro(livro);

    expect(component.livroSelecionado).toEqual(livro);
  });
});
