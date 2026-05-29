import os



# Ejercicio 2 ------------------------------------------------------------
def exercise_2():
    person    = {"name": "Ileana", "age": 21, "city": "Baba"}
    resultado = [f"Diccionario base: {person}", "Iterando con .items():"]
    for key, value in person.items():
        resultado.append(f"{key} : {value}")
    return {"status": "success", "resultado": resultado}
