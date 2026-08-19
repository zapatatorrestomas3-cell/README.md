# Taller: useEffect y ciclo de vida

Proyecto realizado el 2026-08-19. La aplicacion permite observar montaje, actualizacion y desmontaje desde la consola del navegador.

## Correcciones aplicadas

### Bug 1: el reloj sigue corriendo

- **Comportamiento observado:** los mensajes `tick` continuaban despues de ocultar el reloj.
- **Log de confirmacion:** `tick, segundos:` seguia apareciendo tras desmontar `Reloj`.
- **Correccion:** el efecto devuelve `() => clearInterval(id)`.
- **Fase relacionada:** desmontaje; el recurso iniciado durante el montaje debe limpiarse.

### Bug 2: contador pegado en 1

- **Comportamiento observado:** el contador visual llegaba a 1 y no avanzaba.
- **Log de confirmacion:** el efecto siempre leia el valor inicial de `contador`.
- **Correccion:** se usa `setContador((contadorActual) => contadorActual + 1)`, que recibe el estado mas reciente.
- **Fase relacionada:** actualizacion; la closure del intervalo no debe depender de un valor viejo.

### Bug 3: listeners duplicados

- **Comportamiento observado:** cada cambio de ancho podia producir multiples mensajes de resize.
- **Log de confirmacion:** `Resize detectado, ancho:` se repetia mas veces despues de varios cambios.
- **Correccion:** el efecto usa `[]` y devuelve `() => window.removeEventListener('resize', manejarResize)`.
- **Fase relacionada:** montaje y limpieza; el listener se registra una vez y se retira al desmontar.

### Bug 4: nombre de usuario desactualizado

- **Comportamiento observado:** el boton cambiaba, pero el nombre permanecia en Ana.
- **Log de confirmacion:** `Buscando datos del usuario` no volvia a imprimirse al cambiar el id.
- **Correccion:** `id` se incluye en las dependencias: `[id]`.
- **Fase relacionada:** actualizacion; el efecto debe repetirse cuando cambia la prop que usa.

## Experimento de fases

1. Con `[clics]`, aparece `MONTADO` al montar. Cada clic ejecuta primero `LIMPIEZA` y luego `ACTUALIZADO` con el nuevo valor.
2. Con `[]`, el efecto se ejecuta al montar y no vuelve a actualizarse al hacer clic. El cleanup ocurre al desmontar.
3. Sin arreglo de dependencias, el efecto se ejecuta despues de cada render; su cleanup ocurre antes de cada nueva ejecucion y al desmontar.
4. Al ocultar y volver a mostrar el componente, ocurre el cleanup del desmontaje y despues un nuevo montaje.

En desarrollo, `React.StrictMode` puede mostrar una secuencia adicional de montaje y cleanup para detectar efectos que no sean reversibles. Eso no cambia la regla: todo recurso externo debe devolverse a su estado anterior en el cleanup.

## Ejecutar

```bash
npm install
npm run dev
```

Para finalizar el taller desde la raiz del repositorio:

```bash
git add 2026-08-19
git commit -m "Taller useEffect y ciclo de vida"
git push
```