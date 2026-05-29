def exercise_2():
    a = [1, 2]
    b = [1, 2]
    return {"status": "success", "resultado": [
        f"Listas instanciadas -> a = {a} | b = {b}",
        f"a == b : {a == b}   (Mismo contenido estructurado)",
        f"a is b : {a is b}   (Diferente objeto en memoria)",
    ]}