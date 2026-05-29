
# ejercicio 1-------------------------------------------------
def exercise_1():
    my_tuple  = (10, 20, 30, 40)
    resultado = [f"Tupla: {my_tuple}", "Intentando modificar my_tuple[0] = 99 ..."]
    try:
        my_tuple[0] = 99
    except TypeError as e:
        resultado.append(f"Error: {e}")
        resultado.append("Las tuplas son INMUTABLES.")
        resultado.append("No se pueden modificar despues de crearse.")
    return {"status": "success", "resultado": resultado}
