function Estudiante(props) {
  const { nombre, edad, carrera } = props;

  return (
    <div className="estudiante-card">
      <p><strong>Nombre:</strong> {nombre}</p>
      <p><strong>Edad:</strong> {edad}</p>
      {carrera && <p><strong>Carrera:</strong> {carrera}</p>}
      {edad >= 18 ? <p className="badge adult">Mayor de edad</p> : null}
    </div>
  );
}

export default Estudiante;
