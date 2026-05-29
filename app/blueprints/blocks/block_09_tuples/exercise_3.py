# ejercicio 3-------------------------------------------------
def exercise_3():
    coordinates = [(1, 2), (3, 4), (5, 6), (7, 8)]
    return {"status": "success", "resultado": [
        f"Coordenadas: {coordinates}",
    ] + [f"x = {x} | y = {y}" for x, y in coordinates]}