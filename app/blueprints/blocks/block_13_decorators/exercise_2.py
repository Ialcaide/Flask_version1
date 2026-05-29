
# Ejercicio 2 ------------------------------------------------------------
def exercise_2():
    log = []
 
    def validate_positive(func):
        def wrapper(x):
            if x < 0:
                log.append(f"[Error]: El valor {x} no es positivo.")
                return None
            return func(x)
        return wrapper
 
    @validate_positive
    def square(x):
        result = x ** 2
        log.append(f"Funcion: El cuadrado de {x} es {result}")
        return result
 
    log.append("ESCENARIO A: Valor positivo (5)")
    square(5)
    log.append("ESCENARIO B: Valor negativo (-3)")
    square(-3)
 
    return {"status": "success", "resultado": log}