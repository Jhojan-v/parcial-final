export class GrafoCanciones {
  private adyacencias = new Map<string, Set<string>>()

  agregarVertice(id: string) {
    if (!this.adyacencias.has(id)) {
      this.adyacencias.set(id, new Set())
    }
  }

  conectar(origen: string, destino: string) {
    this.agregarVertice(origen)
    this.agregarVertice(destino)
    this.adyacencias.get(origen)!.add(destino)
    this.adyacencias.get(destino)!.add(origen)
  }

  relacionados(id: string) {
    return [...(this.adyacencias.get(id) ?? [])]
  }

  conexiones() {
    const aristas: Array<[string, string]> = []

    for (const [origen, destinos] of this.adyacencias.entries()) {
      for (const destino of destinos) {
        if (origen.localeCompare(destino) < 0) {
          aristas.push([origen, destino])
        }
      }
    }

    return aristas
  }
}
