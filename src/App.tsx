import { type FormEvent, useMemo, useState } from 'react'
import {
  type Cancion,
  cancionesIniciales,
  relacionesIniciales,
} from './datos/canciones'
import { GrafoCanciones } from './estructuras/grafoCanciones'
import { MaxHeapCanciones } from './estructuras/maxHeapCanciones'
import { TrieCanciones } from './estructuras/trieCanciones'
import './estilos/principal.scss'

const crearId = (titulo: string) =>
  titulo
    .trim()
    .toLocaleLowerCase('es')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

function App() {
  const [canciones, setCanciones] = useState(cancionesIniciales)
  const [busqueda, setBusqueda] = useState('ba')
  const [seleccionada, setSeleccionada] = useState(cancionesIniciales[1].id)
  const [formulario, setFormulario] = useState({
    titulo: '',
    artista: '',
    genero: '',
    escuchas: '5000',
  })
  const [mensaje, setMensaje] = useState('')

  const trie = useMemo(() => {
    const nuevoTrie = new TrieCanciones()
    canciones.forEach((cancion) => nuevoTrie.insertar(cancion.titulo))
    return nuevoTrie
  }, [canciones])

  const heap = useMemo(() => {
    const nuevoHeap = new MaxHeapCanciones()
    canciones.forEach((cancion) => nuevoHeap.insertar(cancion))
    return nuevoHeap
  }, [canciones])

  const grafo = useMemo(() => {
    const nuevoGrafo = new GrafoCanciones()
    canciones.forEach((cancion) => nuevoGrafo.agregarVertice(cancion.id))
    relacionesIniciales.forEach(([origen, destino]) =>
      nuevoGrafo.conectar(origen, destino),
    )

    return nuevoGrafo
  }, [canciones])

  const sugerencias = busqueda ? trie.sugerir(busqueda) : []
  const existeCancion = busqueda ? trie.existe(busqueda) : false
  const topCanciones = heap.obtenerTop(5)
  const cancionActiva =
    canciones.find((cancion) => cancion.id === seleccionada) ?? canciones[0]
  const recomendaciones = grafo
    .relacionados(cancionActiva.id)
    .map((id) => canciones.find((cancion) => cancion.id === id))
    .filter((cancion): cancion is Cancion => Boolean(cancion))

  const agregarCancion = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const titulo = formulario.titulo.trim()
    const id = crearId(titulo)

    if (canciones.some((cancion) => cancion.id === id)) {
      setMensaje('La cancion ya existe en el Trie.')
      return
    }

    const nuevaCancion: Cancion = {
      id,
      titulo,
      artista: formulario.artista.trim(),
      genero: formulario.genero.trim(),
      escuchas: Number(formulario.escuchas),
    }

    setCanciones((actuales) => [nuevaCancion, ...actuales])
    setSeleccionada(id)
    setBusqueda(titulo)
    setFormulario({ titulo: '', artista: '', genero: '', escuchas: '5000' })
    setMensaje('Cancion insertada en Trie, Heap y grafo.')
  }

  const actualizarFormulario = (
    campo: keyof typeof formulario,
    valor: string,
  ) => {
    setFormulario((actual) => ({ ...actual, [campo]: valor }))
  }

  return (
    <main className="plataforma">
      <section className="cabecera">
        <div>
          <h1>Spotify</h1>
        </div>
        <nav className="navegacion" aria-label="Secciones principales">
          <a href="#buscador">Buscador</a>
          <a href="#insertar">Insertar</a>
          <a href="#ranking">Ranking</a>
          <a href="#recomendaciones">Recomendaciones</a>
        </nav>
      </section>

      <section className="tablero">
        <article className="panel buscador" id="buscador">
          <div className="titulo-panel">
            <h2>Buscador predictivo</h2>
          </div>

          <label htmlFor="busqueda">Prefijo o titulo</label>
          <input
            id="busqueda"
            value={busqueda}
            onChange={(event) => setBusqueda(event.target.value)}
            placeholder="Escribe: baby, work, air..."
          />

          <div className={existeCancion ? 'estado existe' : 'estado'}>
            {existeCancion
              ? 'La cancion existe en el Trie'
              : 'Aun no hay coincidencia exacta'}
          </div>

          <div className="lista-sugerencias">
            {sugerencias.map((titulo) => (
              <button
                type="button"
                key={titulo}
                onClick={() => setBusqueda(titulo)}
              >
                {titulo}
              </button>
            ))}
          </div>
        </article>

        <article className="panel" id="insertar">
          <div className="titulo-panel">
            <h2>Insertar cancion</h2>
          </div>

          <form className="formulario" onSubmit={agregarCancion}>
            <input
              value={formulario.titulo}
              onChange={(event) =>
                actualizarFormulario('titulo', event.target.value)
              }
              placeholder="Titulo"
              required
            />
            <input
              value={formulario.artista}
              onChange={(event) =>
                actualizarFormulario('artista', event.target.value)
              }
              placeholder="Artista"
              required
            />
            <input
              value={formulario.genero}
              onChange={(event) =>
                actualizarFormulario('genero', event.target.value)
              }
              placeholder="Genero educativo"
              required
            />
            <input
              type="number"
              min="1"
              value={formulario.escuchas}
              onChange={(event) =>
                actualizarFormulario('escuchas', event.target.value)
              }
              placeholder="Escuchas"
              required
            />
            <button type="submit">Agregar</button>
          </form>

          {mensaje && <p className="mensaje">{mensaje}</p>}
        </article>

        <article className="panel ranking" id="ranking">
          <div className="titulo-panel">
            <h2>Top canciones</h2>
          </div>

          <ol>
            {topCanciones.map((cancion) => (
              <li key={cancion.id}>
                <button
                  type="button"
                  onClick={() => setSeleccionada(cancion.id)}
                  className={
                    cancion.id === cancionActiva.id ? 'activo' : undefined
                  }
                >
                  <strong>{cancion.titulo}</strong>
                  <span>{cancion.escuchas.toLocaleString('es-CO')}</span>
                </button>
              </li>
            ))}
          </ol>

          <section className="detalle-cancion" aria-label="Cancion seleccionada">
            <div>
              <span>Cancion seleccionada</span>
              <strong>{cancionActiva.titulo}</strong>
            </div>
            <dl>
              <div>
                <dt>Artista</dt>
                <dd>{cancionActiva.artista}</dd>
              </div>
              <div>
                <dt>Genero</dt>
                <dd>{cancionActiva.genero}</dd>
              </div>
              <div>
                <dt>Escuchas</dt>
                <dd>{cancionActiva.escuchas.toLocaleString('es-CO')}</dd>
              </div>
            </dl>
          </section>
        </article>

        <article className="panel grafo" id="recomendaciones">
          <div className="titulo-panel">
            <h2>Recomendaciones</h2>
          </div>

          <div className="cancion-activa">
            <strong>{cancionActiva.titulo}</strong>
            <span>{cancionActiva.artista}</span>
          </div>

          <div className="red">
            <div className="nodo-principal">{cancionActiva.titulo}</div>
            {recomendaciones.map((cancion) => (
              <button
                type="button"
                className="nodo"
                key={cancion.id}
                onClick={() => setSeleccionada(cancion.id)}
              >
                {cancion.titulo}
              </button>
            ))}
          </div>

          <p className="detalle-grafo">
            {grafo.conexiones().length} conexiones no dirigidas activas
          </p>
        </article>
      </section>
    </main>
  )
}

export default App
