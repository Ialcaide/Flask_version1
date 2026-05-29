import os



# Ejercicio 3 ------------------------------------------------------------
def exercise_3():
    data           = {"a": 1}
    reference_copy = data
    real_copy      = data.copy()
    reference_copy["b"] = 2
 
    return {"status": "success", "resultado": [
        "data = {'a': 1}",
        "reference_copy = data       (Mismo objeto)",
        "real_copy = data.copy()     (Objeto nuevo)",
        "Despues de reference_copy['b'] = 2:",
        f"data           : {data}",
        f"reference_copy : {reference_copy}",
        f"real_copy      : {real_copy}",
    ]}
