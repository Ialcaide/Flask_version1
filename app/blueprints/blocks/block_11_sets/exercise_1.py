
# Ejercicio 1 ------------------------------------------------------------
def exercise_1():
    
    
    A = {1, 2, 3, 4}
    B = {3, 4, 5, 6}

    return {"status": "success", "resultado": [
        f"Conjunto A = {sorted(A)}",
        f"Conjunto B = {sorted(B)}",
        f"Union          A | B  = {sorted(A | B)}",
        f"Interseccion   A & B  = {sorted(A & B)}",
        f"Diferencia     A - B  = {sorted(A - B)}",
        f"Diferencia     B - A  = {sorted(B - A)}",
    ]}