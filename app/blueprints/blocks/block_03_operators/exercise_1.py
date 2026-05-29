def exercise_1():
    a, b = 20, 4
    return {"status": "success", "resultado": [
        f"Variables base -> a = {a}, b = {b}",
        f"a + b  = {a + b}   (Suma)",
        f"a - b  = {a - b}   (Resta)",
        f"a * b  = {a * b}   (Multiplicacion)",
        f"a / b  = {a / b}   (Division decimal)",
        f"a // b = {a // b}   (Division entera)",
        f"a % b  = {a % b}   (Modulo)",
        f"a ** b = {a ** b}   (Potencia)",
    ]}