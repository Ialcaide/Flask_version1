

# Ejercicio 2 ------------------------------------------------------------
def exercise_2():
    my_list = [1, 2, 3, 4, 5]
    result  = list(filter(lambda x: x > 3, my_list))
    return {"status": "success", "resultado": [
        f"Lista original : {my_list}",
        "filter(lambda x: x > 3, my_list)",
        f"Resultado      : {result}",
    ]}