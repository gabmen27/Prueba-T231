'use client'
import { useTrivia } from './providers/TriviaProvider';
import { useState } from 'react';

export default function TriviaPage() {
    const { preguntas, indice, responder, siguiente } = useTrivia();
    const [mensaje, setMensaje] = useState("");
    const [mostrandoBoton, setMostrandoBoton] = useState(false);

    // Si todavía no cargan las preguntas del useEffect
    if (preguntas.length === 0) return <p>Cargando...</p>;

    // Si ya terminó las 5 preguntas
    if (indice >= 5) return <h1>Juego Terminado</h1>;

    const preguntaActual = preguntas[indice];

    function check(valor: boolean) {
        if (valor === preguntaActual.respuestaCorrecta) {
            setMensaje("¡Correcto!");
            responder(true, preguntaActual.puntajePregunta);
        } else {
            setMensaje("Incorrecto");
        }
        setMostrandoBoton(true);
    }

    function pasarSiguiente() {
        setMensaje("");
        setMostrandoBoton(false);
        siguiente();
    }

    return (
        <div style={{ padding: '20px' }}>
            <h3>{preguntaActual.DescripcionPregunta}</h3>
            
            <button onClick={() => check(true)}>Verdadero</button>
            <button onClick={() => check(false)} style={{ marginLeft: '10px' }}>Falso</button>

            <p>{mensaje}</p>

            {mostrandoBoton && (
                <button onClick={pasarSiguiente} style={{ marginTop: '20px', display: 'block' }}>
                    Siguiente Pregunta
                </button>
            )}
        </div>
    );
}