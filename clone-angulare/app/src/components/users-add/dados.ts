export const paisesOpcoes = ['Brasil', 'Portugal', 'Estados Unidos', 'Espanha']
export const generos = ['Feminino', 'Masculino', 'Outro', 'Prefiro não informar']
export const titulares = ['Não', 'Sim']

export interface Consentimento {
  id: string
  titulo: string
  descricao: string
  obrigatorio?: boolean
}

export const consentimentos: Consentimento[] = [
  { id: 'termos', titulo: 'Termos de uso do serviço', descricao: 'Texto de exemplo sobre as condições gerais de uso da plataforma.', obrigatorio: true },
  { id: 'privacidade', titulo: 'Política de privacidade e tratamento de dados', descricao: 'Texto de exemplo sobre como os dados pessoais são coletados e usados.' },
  { id: 'email', titulo: 'Receber comunicações por email', descricao: 'Texto de exemplo sobre o envio de novidades e avisos por email.' },
  { id: 'imagem', titulo: 'Uso de imagem em materiais internos', descricao: 'Texto de exemplo sobre autorização de uso de imagem em materiais.' },
  { id: 'pesquisa', titulo: 'Participar de pesquisas de satisfação', descricao: 'Texto de exemplo sobre convites para responder pesquisas curtas.' },
  { id: 'saude', titulo: 'Declaração de aptidão para atividades', descricao: 'Texto de exemplo sobre a declaração de condições de saúde do cliente.' },
]
