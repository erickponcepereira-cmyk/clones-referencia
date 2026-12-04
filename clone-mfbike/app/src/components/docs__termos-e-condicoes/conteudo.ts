export type ItemLista = { rotulo?: string; texto: string }

export type Bloco =
  | { tipo: 'p'; rotulo?: string; texto: string }
  | { tipo: 'ul'; itens: ItemLista[] }

export type SecaoContrato = {
  id: string
  titulo: string
  pagina: number
  blocos: Bloco[]
}

const frases = [
  'Texto sintético de exemplo que descreve de forma genérica as condições de uso do Aplicativo e os direitos e deveres das partes.',
  'O usuário reconhece que as regras aqui descritas podem ser atualizadas periodicamente, mediante aviso publicado na plataforma.',
  'Quando aplicável, as condições específicas de cada plano, sessão ou parceiro prevalecem sobre as disposições gerais deste documento.',
  'Em caso de dúvida, o usuário deve procurar o canal de atendimento indicado no Aplicativo antes de tomar qualquer providência.',
  'As partes concordam em cooperar de boa-fé para a solução de eventuais divergências relacionadas ao uso dos serviços oferecidos.',
  'A utilização continuada da plataforma após a publicação de alterações representa a concordância com as novas condições vigentes.',
]

let contador = 0

// Texto genérico com aproximadamente `linhas` linhas em 1120 a 1152 px de largura (~150 caracteres por linha).
function texto(linhas: number, rotulo = ''): string {
  const alvo = (linhas === 1 ? 95 : (linhas - 1) * 150 + 70) - rotulo.length
  let saida = ''
  while (saida.length < alvo) {
    saida += `${frases[contador++ % frases.length]} `
  }
  const corte = saida.slice(0, alvo)
  const ultimo = corte.lastIndexOf(' ')
  const base = ultimo > 0 ? corte.slice(0, ultimo) : corte
  return `${base.replace(/[,;:\s]+$/, '')}.`
}

const p = (linhas: number, rotulo?: string): Bloco => ({ tipo: 'p', rotulo, texto: texto(linhas, rotulo) })
const ul = (...itens: Array<[number, string?]>): Bloco => ({
  tipo: 'ul',
  itens: itens.map(([linhas, rotulo]) => ({ rotulo, texto: texto(linhas, rotulo) })),
})

export const pontosImportantes: ItemLista[] = [
  { rotulo: 'Navegação:', texto: texto(3, 'Navegação:') },
  { rotulo: 'Mudança de termos:', texto: texto(3, 'Mudança de termos:') },
  { rotulo: 'Privacidade:', texto: texto(3, 'Privacidade:') },
  { rotulo: 'Atividade física:', texto: texto(4, 'Atividade física:') },
]

export const secoesContrato: SecaoContrato[] = [
  { id: 'definicoes', titulo: 'Definições', pagina: 2, blocos: [
    p(2, 'Aplicativo.'), p(1, 'Usuário.'), p(1, 'Dispositivo.'), p(2, 'Plano.'),
    p(1, 'Sessão.'), p(2, 'Crédito.'), p(1, 'Desenvolvedora.'),
  ] },
  { id: 'disposicoes-iniciais', titulo: 'Disposições iniciais', pagina: 2, blocos: [
    p(3, 'Do produto.'), p(3, 'Capacidade legal:'), p(1),
    ul([2, 'Seja verdadeiro:'], [2, 'Mantenha-se seguro:'], [3, 'Seja responsável:'], [2, 'Seja ético:']),
    p(2, 'Compromisso da empresa:'),
  ] },
  { id: 'propriedade-intelectual', titulo: 'Propriedade intelectual', pagina: 3, blocos: [
    p(2), p(3), p(1), ul([2], [1], [2], [4], [4]), p(3),
  ] },
  { id: 'direito-de-imagem', titulo: 'Direito de imagem', pagina: 4, blocos: [p(4)] },
  { id: 'codigo-de-conduta', titulo: 'Código de conduta do usuário', pagina: 4, blocos: [
    p(1), ul([1], [2], [2], [1], [1], [1], [1], [1], [1], [1]), p(3),
  ] },
  { id: 'parcerias', titulo: 'Parcerias na plataforma', pagina: 5, blocos: [p(4)] },
  { id: 'isencoes', titulo: 'Isenções importantes', pagina: 5, blocos: [p(2), ul([1], [1])] },
  { id: 'utilizacao', titulo: 'Da utilização do website e/ou aplicativo', pagina: 5, blocos: [
    p(3, 'Do cadastro.'),
    ul([2, 'Documento:'], [2, 'Email:'], [1, 'Senha:'], [1, 'Endereço:'], [1, 'Telefone:'], [2, 'Data de nascimento:'], [3, 'Foto:']),
    p(1), ul([2], [3], [3]),
    p(1), ul([2], [2], [2], [1], [1], [3], [2], [3], [3], [1]),
    p(1), ul([1], [1], [3]),
    p(1), ul([2], [2], [3]),
    p(1), ul([1], [2], [1], [1], [2], [3]),
    p(1), ul([1], [2], [2]),
    p(1), ul([1], [1], [2]),
    p(1), ul([1], [1], [1], [2], [2]),
  ] },
  { id: 'disposicoes-finais', titulo: 'Disposições finais', pagina: 9, blocos: [
    ul([2], [2], [1], [2], [2], [1]),
  ] },
  { id: 'foro', titulo: 'Foro', pagina: 10, blocos: [p(2)] },
]
