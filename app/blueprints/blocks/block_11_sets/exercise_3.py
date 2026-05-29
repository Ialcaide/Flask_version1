
# Ejercicio 3 ------------------------------------------------------------
def exercise_3():
    A, B         = {1, 2, 3, 4}, {3, 4, 5, 6}
    union        = A | B
    interseccion = A & B
    resultado    = union - interseccion
 
    return {"status": "success", "resultado": [
        f"A = {sorted(A)}  |  B = {sorted(B)}",
        f"Union        (A | B) = {sorted(union)}",
        f"Interseccion (A & B) = {sorted(interseccion)}",
        f"Diferencia   (1 - 2) = {sorted(resultado)}",
        f"Comprobacion A ^ B   = {sorted(A ^ B)}",
    ]}

