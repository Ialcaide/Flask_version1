def exercise_3(numero="10"):
    try:
        numero_str = str(numero)
        numero_int = int(numero)
    except ValueError:
        return {"status": "error", "resultado": ["Error: ingresa un número entero válido."]}

    return {"status": "success", "resultado": [
        "=== Ejercicio 3: str vs int con input() ===",
        "",
        f"Valor capturado como str : '{numero_str}'",
        "",
        "--- Sin casting (como llega del input) ---",
        f"  '{numero_str}' + '5'  = '{numero_str + '5'}'   ← concatenacion",
        "",
        "--- Con casting a int ---",
        f"  int('{numero_str}') + 5 = {numero_int + 5}   ← suma matematica",
        "",
        "EXPLICACION:",
        "  input() SIEMPRE retorna str (texto).",
        "  str + str = concatenacion, NO suma.",
        f"  Por eso '{numero_str}' + '5' = '{numero_str + '5'}'",
        "  Para sumar debes usar: int(input())",
    ]}