import Estudiante from "./Estudiante";

function Lista() {
  const estudiantes = [
    { nombre: "Carlos", edad: 21, carrera: "Ingeniería" },
    { nombre: "Ana", edad: 19, carrera: "Medicina" },
    { nombre: "Luis", edad: 17, carrera: "Derecho" },
  ];

  const mayores = estudiantes.filter((e) => e.edad >= 18);

  return (
    <div>
      <h2>Todos los estudiantes</h2>
      {estudiantes.map((est, index) => (
        <Estudiante
          key={index}
          nombre={est.nombre}
          edad={est.edad}
          carrera={est.carrera}
        />
      ))}

      <h2>Mayores de edad</h2>
      {mayores.length > 0 ? (
        mayores.map((est, i) => (
          <Estudiante
            key={`m-${i}`}
            nombre={est.nombre}
            edad={est.edad}
            carrera={est.carrera}
          />
        ))
      ) : (
        <p>No hay mayores de edad</p>
      )}
    </div>
  );
}

export default Lista;
