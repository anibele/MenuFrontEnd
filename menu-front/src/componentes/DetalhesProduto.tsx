import "./detalhesProduto.css";
import type { ProdutoDados } from "../interfaces/ProdutoDados";

interface DetalhesProdutoProps {
    produto: ProdutoDados;
}

export function DetalhesProduto({ produto }: DetalhesProdutoProps) {
    return (
        <div className="detalhes-container">
            <img src={produto.imagem} alt={`Imagem de ${produto.nome}`} />

            <div className="detalhes-info">
                <h2>{produto.nome}</h2>
                <p><strong>Categoria:</strong> {produto.categoria}</p>

                <div className="detalhes-descricao">
                    <strong>Descrição:</strong>
                    <p>{produto.descricao}</p>
                </div>

                <div className="detalhes-meta">
                    <p><strong>Preço:</strong> R$ {produto.preco.toFixed(2)}</p>
                    <p><strong>Status:</strong> {produto.disponibilidade ? "Disponível" : "Indisponível"}</p>
                </div>
            </div>
        </div>
    );
}