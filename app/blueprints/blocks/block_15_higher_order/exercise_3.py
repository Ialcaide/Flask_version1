from functools import reduce
# Ejercicio 3 ------------------------------------------------------------
def exercise_3():
    my_list = [1, 2, 3, 4]
    result  = reduce(lambda x, y: x * y, my_list)
    return {"status": "success", "resultado": [
        f"Lista original : {my_list}",
        "reduce(lambda x, y: x * y, my_list)",
        f"Resultado      : {result}",
    ]}
