def exercise_3():
    pasos = [
        {"titulo": "Expresion", "calculo": "x = 2 + 1 * 2 % 2 + (2**1)//2"},
        {"titulo": "Paso 1: Potencias **", "calculo": f"2 ** 1 = {2 ** 1}"},
        {"titulo": "Paso 2: Multiplicacion *", "calculo": f"1 * 2 = {1 * 2}"},
        {"titulo": "Paso 3: Modulo %", "calculo": f"2 % 2 = {2 % 2}"},
        {"titulo": "Paso 4: Division entera //", "calculo": f"2 // 2 = {2 // 2}"},
        {"titulo": "Paso 5: Suma +", "calculo": f"2 + 0 + 1 = {2 + 0 + 1}"},
        {"titulo": "Resultado final", "calculo": f"x = {2 + 1 * 2 % 2 + (2 ** 1) // 2}"},
    ]
    return {"status": "success", "resultado": [f"{p['titulo']}: {p['calculo']}" for p in pasos]}