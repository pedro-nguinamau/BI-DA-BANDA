type status = 'Off' | 'On'
type haveEmail = 'sem email' | string
type numeroTelefone = number | 'sem telefone'

export interface ICidadao {
    id: number
    nome: string,
    idade: number
    email: haveEmail,
    numeroTelefone: numeroTelefone
    BIstatus: status
}

export interface ISondagem {
    id: number
    mes: string
    totalCidadaos: number
    totSemBi: number
    totComBi: number
}

export interface Iestatistica {
    totalCidadaos: number,
    totalCidadaosSemBi: number,
    totalCidadaosComBi: number 
}