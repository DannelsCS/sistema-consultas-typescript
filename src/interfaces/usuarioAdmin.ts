export interface usuarioAdmin {
    id: number;
    nome: string;
    email: string;
    nivelAcesso: "total" | "operacional" | "financeiro";
}