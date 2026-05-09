'use client'
import React, { createContext, useContext, useState, useEffect } from 'react';

// El contrato (Contexto)
export const TriviaContext = createContext({
    puntaje: 0,
    indice: 0,
    preguntas: [] as any[],
    responder: (esCorrecto: boolean, puntos: number) => {},
    siguiente: () => {},
});

export default function TriviaProvider({ children }: any) {
    const [puntaje, setPuntaje] = useState(0);
    const [indice, setIndice] = useState(0); // Para saber en qué pregunta vamos
    const [listaPreguntas, setListaPreguntas] = useState<any[]>([]);

    // El useEffect que pidió el Lic para cargar las preguntas simuladas
    useEffect(() => {
        const datosSimulados = [
            { idPreguntas: "1", DescripcionPregunta: "¿2+2 es 4?", opcionRespuesta1: true, opcionRespuesta2: false, respuestaCorrecta: true, puntajePregunta: 1 },
            { idPreguntas: "2", DescripcionPregunta: "¿Honduras tiene 2 océanos?", opcionRespuesta1: true, opcionRespuesta2: false, respuestaCorrecta: true, puntajePregunta: 1 },
            { idPreguntas: "3", DescripcionPregunta: "¿El sol es verde?", opcionRespuesta1: true, opcionRespuesta2: false, respuestaCorrecta: false, puntajePregunta: 1 },
            { idPreguntas: "4", DescripcionPregunta: "¿Java es lo mismo que JavaScript?", opcionRespuesta1: true, opcionRespuesta2: false, respuestaCorrecta: false, puntajePregunta: 1 },
            { idPreguntas: "5", DescripcionPregunta: "¿React es una librería?", opcionRespuesta1: true, opcionRespuesta2: false, respuestaCorrecta: true, puntajePregunta: 1 },
        ];
        setListaPreguntas(datosSimulados);
    }, []);

    function responder(gano: boolean, puntos: number) {
        if (gano) {
            setPuntaje(puntaje + puntos);
        }
    }

    function siguiente() {
        setIndice(indice + 1);
    }

    return (
        <TriviaContext.Provider value={{ 
            puntaje, 
            indice, 
            preguntas: listaPreguntas, 
            responder, 
            siguiente 
        }}>
            {children}
        </TriviaContext.Provider>
    );
}

export const useTrivia = () => useContext(TriviaContext);