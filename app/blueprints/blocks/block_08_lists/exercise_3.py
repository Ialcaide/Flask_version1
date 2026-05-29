
# Ejercicio 3-------------------------------------------------
def exercise_3():
    my_list        = [1, 2, 3]
    reference_copy = my_list
    real_copy      = my_list.copy()
    reference_copy.append(4)
 
    return {"status": "success", "resultado": [
        "reference_copy = my_list  (Mismo puntero)",
        "real_copy = my_list.copy() (Objeto nuevo)",
        "Despues de reference_copy.append(4):",
        f"my_list        : {my_list}",
        f"reference_copy : {reference_copy}",
        f"real_copy      : {real_copy}",
        "my_list cambio porque reference_copy apunta al mismo objeto.",
        "real_copy NO cambio porque es un objeto nuevo.",
    ]}
