import { Produto } from "../model/Produto";

export interface IProdutoRepository {

	// CRUD do Produto
	listarTodos(): void;
	adicionar(produto: Produto): void;
	atualizar(produto: Produto): void;
	excluir(numero: number): void;
}