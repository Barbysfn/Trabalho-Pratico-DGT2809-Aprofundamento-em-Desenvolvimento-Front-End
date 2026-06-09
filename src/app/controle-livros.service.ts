import { Injectable } from '@angular/core';
import { Livro } from './livro';

@Injectable()
export class ControleLivrosService {
  // Chave usada para gravar/ler os dados no localStorage do navegador
  private readonly chaveArmazenamento = 'livros-angular:livros';

  // Dados iniciais (usados na primeira execução, quando ainda não há nada salvo)
  private livros: Array<Livro> = [
    {
      codigo: 1,
      codEditora: 1,
      titulo: 'Análise de Algoritmos',
      resumo: 'Introdução ao estudo e à análise de algoritmos.',
      autores: ['Thomas H. Cormen', 'Charles E. Leiserson']
    },
    {
      codigo: 2,
      codEditora: 2,
      titulo: 'Engenharia de Software',
      resumo: 'Conceitos e práticas da engenharia de software moderna.',
      autores: ['Ian Sommerville']
    },
    {
      codigo: 3,
      codEditora: 3,
      titulo: 'Padrões de Projeto',
      resumo: 'Soluções reutilizáveis para problemas recorrentes de software.',
      autores: ['Erich Gamma', 'Richard Helm', 'Ralph Johnson', 'John Vlissides']
    }
  ];

  constructor() {
    this.carregar();
  }

  obterLivros(): Array<Livro> {
    return this.livros;
  }

  incluir(livro: Livro): void {
    let maiorCodigo = 0;
    this.livros.forEach((item) => {
      if (item.codigo > maiorCodigo) {
        maiorCodigo = item.codigo;
      }
    });
    livro.codigo = maiorCodigo + 1;
    this.livros.push(livro);
    this.salvar();
  }

  excluir(codigo: number): void {
    const indice = this.livros.findIndex((livro) => livro.codigo === codigo);
    this.livros.splice(indice, 1);
    this.salvar();
  }

  // Lê os livros gravados no localStorage; se não houver, grava os dados iniciais
  private carregar(): void {
    const dados = localStorage.getItem(this.chaveArmazenamento);
    if (dados) {
      this.livros = JSON.parse(dados);
    } else {
      this.salvar();
    }
  }

  // Grava o vetor de livros no localStorage do navegador
  private salvar(): void {
    localStorage.setItem(this.chaveArmazenamento, JSON.stringify(this.livros));
  }
}
