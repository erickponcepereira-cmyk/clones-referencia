export interface Prospecto {
  id: number
  nome: string
  email: string
  celular: string
  unidade: string
  origem: string
  campanha: string
  cadastradoEm: string
  convertido: boolean
}

/** Fixture sintética: a captura original veio sem linhas. */
export const prospectos: Prospecto[] = [
  { id: 1, nome: 'Prospecto Exemplo 01', email: 'prospecto01@exemplo.test', celular: '(00) 90000-0001', unidade: 'Unidade Central', origem: 'busca', campanha: 'campanha-a', cadastradoEm: '03/11/2026 09:12', convertido: false },
  { id: 2, nome: 'Prospecto Exemplo 02', email: 'prospecto02@exemplo.test', celular: '(00) 90000-0002', unidade: 'Unidade Central', origem: 'social', campanha: 'campanha-b', cadastradoEm: '05/11/2026 14:40', convertido: true },
  { id: 3, nome: 'Prospecto Exemplo 03', email: 'prospecto03@exemplo.test', celular: '(00) 90000-0003', unidade: 'Unidade Norte', origem: 'indicacao', campanha: '', cadastradoEm: '08/11/2026 11:05', convertido: false },
  { id: 4, nome: 'Prospecto Exemplo 04', email: 'prospecto04@exemplo.test', celular: '(00) 90000-0004', unidade: 'Unidade Norte', origem: 'social', campanha: 'campanha-a', cadastradoEm: '12/11/2026 16:22', convertido: true },
  { id: 5, nome: 'Prospecto Exemplo 05', email: 'prospecto05@exemplo.test', celular: '(00) 90000-0005', unidade: 'Unidade Central', origem: 'busca', campanha: 'campanha-c', cadastradoEm: '17/11/2026 10:30', convertido: false },
  { id: 6, nome: 'Prospecto Exemplo 06', email: 'prospecto06@exemplo.test', celular: '(00) 90000-0006', unidade: 'Unidade Sul', origem: 'direto', campanha: '', cadastradoEm: '21/11/2026 18:03', convertido: false },
]
