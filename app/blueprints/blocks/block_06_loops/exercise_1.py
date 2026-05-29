
def exercise_1():
    counter   = 1
    resultado = []
    while counter <= 10:
        resultado.append(f"Contador: {counter}")
        counter += 1
    return {"status": "success", "resultado": resultado}
 