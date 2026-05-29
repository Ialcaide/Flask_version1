def exercise_1(numero=15):
    try:
        numero = int(numero)
    except ValueError:
        return {"status": "error", "resultado": ["Error: ingresa un número entero válido."]}

    resultado = "PAR" if numero % 2 == 0 else "IMPAR"

    return {"status": "success", "resultado": [
        "=== Ejercicio 1: Par o Impar ===",
        "",
        f"Número ingresado : {numero}",
        f"numero % 2       : {numero % 2}",
        "",
        f"→ El número {numero} es {resultado}",
        "",
        "EXPLICACION:",
        "  if numero % 2 == 0 → PAR  (residuo cero)",
        "  if numero % 2 != 0 → IMPAR (residuo uno)",
        f"  {numero} % 2 = {numero % 2} → {resultado}",
    ]}