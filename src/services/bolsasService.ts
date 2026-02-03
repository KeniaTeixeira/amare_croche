import { bolsas } from "../mocks/bolsas"

export async function getBolsas() {
return bolsas
}

export async function getBolsaById(id: number) {
return bolsas.find(bolsa => bolsa.id === id)
}