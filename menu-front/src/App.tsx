import { useState } from 'react';
import { useProdutoDados } from './hooks/useProdutoDados';
import { CartaoProduto } from './componentes/CartaoProduto';
import { FormularioProduto } from './componentes/FormularioProduto';
import './App.css';

export default function App() {
    const { data: produtos, isLoading, isError } = useProdutoDados();

    const [modalNovoAberto, setModalNovoAberto] = useState(false);

    if (isLoading) return <p>Carregando cardápio...</p>;
    if (isError) return <p>Erro ao carregar os dados da API.</p>;

    return (
        <div className="container">
            <header className="cabecalho">
                <h1>MenuStream - Gerenciamento</h1>
                <button
                    className="btn-novo"
                    onClick={() => setModalNovoAberto(true)}
                >
                    + Novo Produto
                </button>
            </header>

            {/* Renderizando a lista de produtos na tela */}
            <div className="grid-produtos">
                {produtos?.map(produto => (
                    <CartaoProduto
                        key={produto.id}
                        produto={produto}
                    />
                ))}
            </div>

            {/* Modal de Cadastro de Novo Produto */}
            {modalNovoAberto && (
                <div className="overlay">
                    <div className="modal">
                        <button
                            className="fechar"
                            onClick={() => setModalNovoAberto(false)}
                        >
                            X
                        </button>
                        <FormularioProduto
                            fecharModal={() => setModalNovoAberto(false)}
                        />
                    </div>
                </div>
            )}
        </div>
    );
}