import React, { useEffect, useRef, useState } from 'react';
import './App.css';

function App() {
  const [mostrarReloj, setMostrarReloj] = useState(true);
  const [usuarioId, setUsuarioId] = useState(1);

  return (
    <main className="app">
      <header className="encabezado">
        <p className="eyebrow">Laboratorio de React</p>
        <h1>useEffect y ciclo de vida</h1>
        <p className="introduccion">
          Cuatro ejemplos para observar montaje, actualizacion y desmontaje desde la consola.
        </p>
      </header>

      <div className="grid">
        <section className="panel">
          <div className="panel-heading"><span className="numero">01</span><h2>Reloj</h2></div>
          <p className="descripcion">El intervalo se detiene cuando el componente desaparece.</p>
          <button onClick={() => setMostrarReloj((visible) => !visible)}>
            {mostrarReloj ? 'Ocultar reloj' : 'Mostrar reloj'}
          </button>
          {mostrarReloj && <Reloj />}
        </section>

        <section className="panel">
          <div className="panel-heading"><span className="numero">02</span><h2>Contador automatico</h2></div>
          <p className="descripcion">La actualizacion funcional evita una closure obsoleta.</p>
          <ContadorAutomatico />
        </section>

        <section className="panel">
          <div className="panel-heading"><span className="numero">03</span><h2>Ancho de ventana</h2></div>
          <p className="descripcion">Un solo listener permanece activo durante la vida del componente.</p>
          <RastreadorVentana />
        </section>

        <section className="panel">
          <div className="panel-heading"><span className="numero">04</span><h2>Perfil de usuario</h2></div>
          <p className="descripcion">El efecto reacciona cuando cambia la prop <code>id</code>.</p>
          <div className="botones-usuario">
            <button className={usuarioId === 1 ? 'activo' : ''} onClick={() => setUsuarioId(1)}>Usuario 1</button>
            <button className={usuarioId === 2 ? 'activo' : ''} onClick={() => setUsuarioId(2)}>Usuario 2</button>
          </div>
          <PerfilUsuario id={usuarioId} />
        </section>

        <section className="panel panel-experimento">
          <div className="panel-heading"><span className="numero">05</span><h2>Experimento de fases</h2></div>
          <p className="descripcion">Mira la consola y cambia los clics para ver el orden de cada mensaje.</p>
          <ExperimentoFases />
        </section>
      </div>
    </main>
  );
}

function Reloj() {
  const [segundos, setSegundos] = useState(0);

  useEffect(() => {
    console.log('Reloj montado');
    const id = setInterval(() => {
      setSegundos((segundosActuales) => {
        console.log('tick, segundos:', segundosActuales + 1);
        return segundosActuales + 1;
      });
    }, 1000);

    return () => clearInterval(id);
  }, []);

  return <p className="valor">Segundos: <strong>{segundos}</strong></p>;
}

function ContadorAutomatico() {
  const [contador, setContador] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setContador((contadorActual) => {
        console.log('El contador segun el efecto es:', contadorActual + 1);
        return contadorActual + 1;
      });
    }, 1000);

    return () => clearInterval(id);
  }, []);

  return <p className="valor">Contador: <strong>{contador}</strong></p>;
}

function RastreadorVentana() {
  const [ancho, setAncho] = useState(window.innerWidth);

  useEffect(() => {
    function manejarResize() {
      console.log('Resize detectado, ancho:', window.innerWidth);
      setAncho(window.innerWidth);
    }

    window.addEventListener('resize', manejarResize);
    return () => window.removeEventListener('resize', manejarResize);
  }, []);

  return <p className="valor">Ancho actual: <strong>{ancho}px</strong></p>;
}

function PerfilUsuario({ id }) {
  const [nombre, setNombre] = useState('');

  useEffect(() => {
    console.log('Buscando datos del usuario', id);
    const nombres = { 1: 'Ana', 2: 'Luis' };
    setNombre(nombres[id]);
  }, [id]);

  return <p className="valor">Nombre: <strong>{nombre}</strong></p>;
}

function ExperimentoFases() {
  const [clics, setClics] = useState(0);
  const esPrimeraVez = useRef(true);

  useEffect(() => {
    if (esPrimeraVez.current) {
      console.log('MONTADO');
      esPrimeraVez.current = false;
    } else {
      console.log('ACTUALIZADO, clics:', clics);
    }

    return () => console.log('LIMPIEZA (antes del proximo efecto, o al desmontar)');
  }, [clics]);

  return (
    <div className="experimento">
      <p className="valor">Clics: <strong>{clics}</strong></p>
      <button onClick={() => setClics((valorActual) => valorActual + 1)}>Clickeame</button>
    </div>
  );
}

export default App;