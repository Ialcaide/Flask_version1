
# Ejercicio 1 ------------------------------------------------------------
def exercise_1():
    my_tuple             = (10, 20, 30, 40)
    primera, *mitad, ultima = my_tuple
    return {"status": "success", "resultado": [
        f"Tupla original : {my_tuple}",
        "primera, *mitad, ultima = my_tuple",
        f"primera = {primera}",
        f"mitad   = {mitad}",
        f"ultima  = {ultima}",
    ]}