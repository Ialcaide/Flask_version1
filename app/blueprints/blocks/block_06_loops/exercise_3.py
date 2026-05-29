
# Ejercicio 3------------------------------------------------------
def exercise_3():
    even_squares = [x ** 2 for x in range(1, 11) if x % 2 == 0]
    return {"status": "success", "resultado": [
        "Cuadrados de pares del 1 al 10:",
        f"Resultado: {even_squares}",
    ]}