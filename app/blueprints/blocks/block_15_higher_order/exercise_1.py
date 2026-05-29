
    # Ejercicio 1 ------------------------------------------------------------
def exercise_1():
    my_list = [2, 4, 6]
    result  = list(map(lambda x: x + 1, my_list))
    return {"status": "success", "resultado": [
        f"Lista original : {my_list}",
        "map(lambda x: x + 1, my_list)",
        f"Resultado      : {result}",
    ]}
