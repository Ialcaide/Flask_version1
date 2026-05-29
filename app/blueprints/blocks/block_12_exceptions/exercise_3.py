def exercise_3(dividendo=20, divisor=0):
    try:
        dividendo = float(dividendo)
        divisor   = float(divisor)
    except ValueError:
        return {"status": "error", "resultado": ["Error: ingresa solo números válidos."]}

    resultado = [
        "=== Ejercicio 3: ZeroDivisionError y ValueError ===",
        "",
        f"Dividendo : {dividendo}",
        f"Divisor   : {divisor}",
        "",
    ]

    try:
        result = dividendo / divisor
        resultado.append(f"✓ División exitosa: {dividendo} / {divisor} = {result}")
        resultado.append("")
        resultado.append("No se lanzó excepción.")
    except ZeroDivisionError as e:
        resultado.append(f"✗ ZeroDivisionError: {e}")
        resultado.append("  No se puede dividir por cero.")
        resultado.append("")
        resultado.append("EXPLICACION:")
        resultado.append("  ZeroDivisionError ocurre cuando el divisor es 0.")
        resultado.append("  Prueba con divisor != 0 para ver la división exitosa.")
    except ValueError as e:
        resultado.append(f"✗ ValueError: {e}")

    return {"status": "success", "resultado": resultado}