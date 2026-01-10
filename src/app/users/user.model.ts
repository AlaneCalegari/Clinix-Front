export interface User {
  id?: number;
  nome: string;
  usuario: string; // email / login
  role: string;    // perfil no back
  ativo: boolean;
}
