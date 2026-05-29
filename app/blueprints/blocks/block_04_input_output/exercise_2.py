def exercise_2(num1=0.0, num2=0.0):
    try:
        num1 = float(num1)
        num2 = float(num2)
    except ValueError:
        return {"status": "error", "resultado": ["Error: ingresa solo números válidos."]}

    suma     = num1 + num2
    promedio = suma / 2

    return {"status": "success", "resultado": [
        "=== Ejercicio 2: Suma y Promedio ===",
        "",
        f"Número 1  : {num1}",
        f"Número 2  : {num2}",
        "",
        f"Suma      : {suma}",
        f"Promedio  : {promedio}",
        "",
        "# Casting usado:",
        "# num1 = float(input('Número 1: '))",
        "# num2 = float(input('Número 2: '))",
        "# suma = num1 + num2",
        "# promedio = suma / 2",
    ]}