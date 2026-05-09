'use client'
import { useTrivia } from '../providers/TriviaProvider';

export default function PuntajeHeader() {
    const { puntaje, indice } = useTrivia();

    return (
       <header className="bg-indigo-700 text-white p-5 flex justify-between items-center shadow-md">
            <h1 className="text-xl font-bold">Mi Examen de Trivia</h1>
            <div className="bg-indigo-900 px-4 py-2 rounded-lg border border-indigo-400">
                <span className="mr-4">Puntos: <b>{puntaje}</b></span>
                <span>Respondidas: <b>{indice}/5</b></span>
            </div>
        </header>
    );
}