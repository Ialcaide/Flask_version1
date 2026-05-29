def exercise_3():
    # El minijuego ahora retorna preguntas para el frontend
    return {
        "tipo": "quiz",
        "explicacion": [
            "¿Que es una clase? Es un tipo de dato definido por el programador.",
            "Es una estructura logica que agrupa atributos y metodos.",
            "¿Que es un objeto? Es una instancia de esa clase.",
            "Clase → es el QUE ES (la estructura)",
            "Objeto → es el QUIEN ES (la entidad con datos propios)",
        ],
        "desafios": [
            {"pregunta": "El plano de un Ferrari rojo:", "respuesta": "clase"},
            {"pregunta": "El perro Bobby que ladra en tu jardin:", "respuesta": "objeto"},
            {"pregunta": "La receta secreta de una pizza:", "respuesta": "clase"},
            {"pregunta": "El iPhone 15 con numero de serie SN-999:", "respuesta": "objeto"},
        ]
    }