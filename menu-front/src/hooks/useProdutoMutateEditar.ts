import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ProdutoDados } from "../interfaces/ProdutoDados";

const API_URL = "http://localhost:8080";

export function useProdutoEditar() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (produto: ProdutoDados) => {
            return await axios.put(`${API_URL}/produtos/${produto.id}`, produto);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["produto-dados"] });
        }
    });
}