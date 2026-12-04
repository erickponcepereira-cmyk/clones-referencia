import type { Banner } from './tipos'

export const banners: Banner[] = [
  { id: 'b1', titulo: 'Titulo do banner um', subtitulo: 'Subtitulo de exemplo', descricao: 'Descricao curta de exemplo.', pagina: 'inicio', categoria: 'destaque', imagem: null, largura: 1440, altura: 480, ativo: true, ordem: 1 },
  { id: 'b2', titulo: 'Titulo do banner dois', subtitulo: 'Subtitulo de exemplo', descricao: 'Descricao curta de exemplo.', pagina: 'inicio', categoria: 'destaque', imagem: null, largura: 1440, altura: 480, ativo: true, ordem: 2 },
  { id: 'b3', titulo: 'Chamada para candidatura', subtitulo: '', descricao: 'Texto de apoio convidando a se candidatar a uma vaga.', pagina: 'trabalhe-conosco', categoria: 'recrutamento', imagem: null, largura: 1440, altura: 455, ativo: true, ordem: 1 },
]
