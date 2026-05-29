
# Ejercicio 3 ------------------------------------------------------------
def exercise_3():
    log = []
 
    def log_advanced(func):
        def wrapper(*args, **kwargs):
            log.append(f"[Decorador]: Llamando a '{func.__name__}'...")
            result = func(*args, **kwargs)
            log.append(f"[Decorador]: Resultado retornado: {result}")
            return result
        return wrapper
 
    @log_advanced
    def suma(a, b):
        log.append(f"Funcion: Sumando {a} + {b}")
        return a + b
 
    suma(2, 3)
    return {"status": "success", "resultado": log}