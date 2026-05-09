'use client'
import { createContext } from "react";
import { Pregunta } from "../models/Pregunta";


export const TriviaContext = createContext({
    puntaje: 0,
    respondidas: 0,
    incrementarPuntaje: (puntaje: number) => {},
    reiniciarTrivia: () => {},
});

