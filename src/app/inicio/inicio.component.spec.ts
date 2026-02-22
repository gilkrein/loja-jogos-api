import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProdutoService } from '../services/produto.service';
import { Produto } from '../models/produto.model';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.css']
})
export class InicioComponent implements OnInit {
  public produtos: Produto[] = [];

  constructor(
    private _produtoService: ProdutoService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.listarProdutos();
  }

  listarProdutos(): void {
    this._produtoService.obterProdutos().subscribe((dados: any) => {
      this.produtos = dados;
    });
  }

  excluirProduto(id: number): void {
    if (confirm("Deseja realmente excluir este produto?")) {
      this._produtoService.deletarProduto(id).subscribe(() => {
        alert("Produto excluído com sucesso!");
        this.listarProdutos();
      });
    }
  }

  editarProduto(id: number): void {
    this.router.navigate(['/cadastro-produto', id]);
  }
}