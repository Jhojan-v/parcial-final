class NodoTrie {
  hijos = new Map<string, NodoTrie>()
  finDeCancion = false
  titulo = ''
}

export class TrieCanciones {
  private raiz = new NodoTrie()

  insertar(titulo: string) {
    let actual = this.raiz

    for (const caracter of this.normalizar(titulo)) {
      if (!actual.hijos.has(caracter)) {
        actual.hijos.set(caracter, new NodoTrie())
      }

      actual = actual.hijos.get(caracter)!
    }

    actual.finDeCancion = true
    actual.titulo = titulo
  }

  existe(titulo: string) {
    const nodo = this.buscarNodo(this.normalizar(titulo))
    return Boolean(nodo?.finDeCancion)
  }

  sugerir(prefijo: string, limite = 6) {
    const nodo = this.buscarNodo(this.normalizar(prefijo))

    if (!nodo) {
      return []
    }

    const sugerencias: string[] = []
    this.recorrer(nodo, sugerencias, limite)
    return sugerencias
  }

  private buscarNodo(texto: string) {
    let actual = this.raiz

    for (const caracter of texto) {
      const siguiente = actual.hijos.get(caracter)

      if (!siguiente) {
        return null
      }

      actual = siguiente
    }

    return actual
  }

  private recorrer(nodo: NodoTrie, sugerencias: string[], limite: number) {
    if (sugerencias.length >= limite) {
      return
    }

    if (nodo.finDeCancion) {
      sugerencias.push(nodo.titulo)
    }

    const hijosOrdenados = [...nodo.hijos.entries()].sort(([a], [b]) =>
      a.localeCompare(b),
    )

    for (const [, hijo] of hijosOrdenados) {
      this.recorrer(hijo, sugerencias, limite)
    }
  }

  private normalizar(texto: string) {
    return texto
      .trim()
      .toLocaleLowerCase('es')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
  }
}
