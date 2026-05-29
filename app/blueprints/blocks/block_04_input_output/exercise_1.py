def exercise_1(nombre="", edad=0):
    resultado = []
    resultado.append("=== Ejercicio 1: input() y f-string ===")
    resultado.append("")
    resultado.append(f"Nombre ingresado : {nombre}")
    resultado.append(f"Edad ingresada   : {edad}")
    resultado.append("")
    resultado.append(f"→ Hola {nombre}, tienes {edad} años.")
    resultado.append(f"→ El año que cumples {int(edad)+1} años tienes más experiencia.")
    return resultado