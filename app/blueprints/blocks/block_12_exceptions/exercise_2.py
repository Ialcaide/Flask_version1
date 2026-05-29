def exercise_2(indice=5):
    try:
        indice = int(indice)
    except ValueError:
        return {"status": "error", "resultado": ["Error: ingresa un número entero como índice."]}

    my_list = [10, 20, 30]

    resultado = [
        "=== Ejercicio 2: Captura de IndexError ===",
        "",
        f"Lista           : {my_list}",
        f"Índices válidos : 0, 1, 2  (o -3, -2, -1)",
        f"Índice ingresado: {indice}",
        "",
    ]

    try:
        valor = my_list[indice]
        resultado.append(f"✓ Acceso exitoso: my_list[{indice}] = {valor}")
        resultado.append("")
        resultado.append("No se lanzó excepción porque el índice existe.")
    except IndexError as e:
        resultado.append(f"✗ IndexError atrapado: {e}")
        resultado.append(f"  my_list[{indice}] falló porque la lista tiene solo 3 elementos.")
        resultado.append("")
        resultado.append("EXPLICACION:")
        resultado.append("  IndexError ocurre cuando el índice está fuera de rango.")
        resultado.append(f"  Rango válido: -3 a 2 para una lista de {len(my_list)} elementos.")

    return {"status": "success", "resultado": resultado}