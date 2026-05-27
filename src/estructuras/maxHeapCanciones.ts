import type { Cancion } from '../datos/canciones'

export class MaxHeapCanciones {
  private elementos: Cancion[] = []

  insertar(cancion: Cancion) {
    this.elementos.push(cancion)
    this.subir(this.elementos.length - 1)
  }

  obtenerTop(cantidad: number) {
    const copia = new MaxHeapCanciones()

    for (const cancion of this.elementos) {
      copia.insertar(cancion)
    }

    const top: Cancion[] = []

    while (top.length < cantidad && copia.elementos.length > 0) {
      const cancion = copia.extraerMaximo()

      if (cancion) {
        top.push(cancion)
      }
    }

    return top
  }

  private extraerMaximo() {
    if (this.elementos.length === 0) {
      return null
    }

    const maximo = this.elementos[0]
    const ultimo = this.elementos.pop()

    if (this.elementos.length > 0 && ultimo) {
      this.elementos[0] = ultimo
      this.bajar(0)
    }

    return maximo
  }

  private subir(indice: number) {
    let actual = indice

    while (actual > 0) {
      const padre = Math.floor((actual - 1) / 2)

      if (this.elementos[padre].escuchas >= this.elementos[actual].escuchas) {
        break
      }

      this.intercambiar(padre, actual)
      actual = padre
    }
  }

  private bajar(indice: number) {
    let actual = indice

    while (true) {
      const izquierdo = actual * 2 + 1
      const derecho = actual * 2 + 2
      let mayor = actual

      if (
        izquierdo < this.elementos.length &&
        this.elementos[izquierdo].escuchas > this.elementos[mayor].escuchas
      ) {
        mayor = izquierdo
      }

      if (
        derecho < this.elementos.length &&
        this.elementos[derecho].escuchas > this.elementos[mayor].escuchas
      ) {
        mayor = derecho
      }

      if (mayor === actual) {
        break
      }

      this.intercambiar(actual, mayor)
      actual = mayor
    }
  }

  private intercambiar(a: number, b: number) {
    const temporal = this.elementos[a]
    this.elementos[a] = this.elementos[b]
    this.elementos[b] = temporal
  }
}
