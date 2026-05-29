import os



# Ejercicio 2 ------------------------------------------------------------
def exercise_2():
    clear()
    my_list       = [1, 2, 2, 3, 3, 3, 4]
    no_duplicates = sorted(list(set(my_list)))
    return {"status": "success", "resultado": [
        f"Lista original con duplicados : {my_list}",
        f"Sin duplicados list(set())    : {no_duplicates}",
        "set() elimina duplicados porque los conjuntos no permiten elementos repetidos.",
    ]}