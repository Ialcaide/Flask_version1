def exercise_1(texto="abc"):
    resultado = [
        "=== Ejercicio 1: Captura de ValueError ===",
        "",
        f"Valor ingresado : '{texto}'",
        "",
    ]

    try:
        numero = int(texto)
        resultado.append(f"✓ Conversión exitosa: int('{texto}') = {numero}")
        resultado.append("")
        resultado.append("No se lanzó excepción porque el valor es convertible.")
    except ValueError as e:
        resultado.append(f"✗ ValueError atrapado: {e}")
        resultado.append(f"  int('{texto}') falló porque no es un número válido.")
        resultado.append("")
        resultado.append("EXPLICACION:")
        resultado.append("  int() lanza ValueError si el string no es numérico.")
        resultado.append("  Usa try/except para atrapar el error y no crashear.")

    return {"status": "success", "resultado": resultado}