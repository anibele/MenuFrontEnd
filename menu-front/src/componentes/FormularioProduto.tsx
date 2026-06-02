import { useState } from "react";
import type { ProdutoDados } from "../interfaces/ProdutoDados";
import { useProdutoDadosMutate } from "../hooks/useProdutoDadosMutate.ts";
import { useProdutoEditar } from "../hooks/useProdutoMutateEditar.ts";
import "./formularioProduto.css";

interface FormularioProps {
    produtoParaEditar?: ProdutoDados;
    fecharModal: () => void;
}

export function FormularioProduto({ produtoParaEditar, fecharModal }: FormularioProps) {
    // Inicializa com os dados existentes se houver, senão vazio
    const [nome, setNome] = useState(produtoParaEditar?.nome || "");
    const [descricao, setDescricao] = useState(produtoParaEditar?.descricao || "");
    const [preco, setPreco] = useState(produtoParaEditar?.preco.toString() || "");
    const [categoria, setCategoria] = useState(produtoParaEditar?.categoria || "");
    const [imagem, setImagem] = useState(produtoParaEditar?.imagem || "");
    const [disponibilidade, setDisponibilidade] = useState(produtoParaEditar?.disponibilidade ?? true);

    const { mutate: cadastrar } = useProdutoDadosMutate();
    const { mutate: editar } = useProdutoEditar();

    function enviarFormulario(event: React.FormEvent) {
        event.preventDefault();

        const produto: ProdutoDados = {
            id: produtoParaEditar?.id,
            nome,
            descricao,
            preco: Number(preco),
            categoria,
            imagem,
            disponibilidade
        };

        if (produtoParaEditar) {
            editar(produto);
        } else {
            cadastrar(produto);
        }

        fecharModal();
    }

    return (
        <form className="formulario" onSubmit={enviarFormulario}>
            <h2>{produtoParaEditar ? "Editar Produto" : "Novo Produto"}</h2>

            <input type="text" placeholder="Nome" value={nome} onChange={(e) => setNome(e.target.value)} required />
            <textarea placeholder="Descrição" value={descricao} onChange={(e) => setDescricao(e.target.value)} required />
            <input type="number" placeholder="Preço" value={preco} onChange={(e) => setPreco(e.target.value)} required />
            <input type="text" placeholder="Categoria" value={categoria} onChange={(e) => setCategoria(e.target.value)} required />
            <input type="text" placeholder="URL da imagem" value={imagem} onChange={(e) => setImagem(e.target.value)} required />

            <label>
                <input type="checkbox" checked={disponibilidade} onChange={(e) => setDisponibilidade(e.target.checked)} />
                Produto disponível
            </label>

            <button type="submit">
                {produtoParaEditar ? "Atualizar Produto" : "Salvar Produto"}
            </button>
        </form>
    );
}