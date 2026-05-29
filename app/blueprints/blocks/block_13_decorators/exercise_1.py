
# Ejercicio 1 ------------------------------------------------------------
def exercise_1():
    log = []
 
    def log_simple(func):
        def wrapper(*args, **kwargs):
            log.append("[Decorador]: Iniciando...")
            result = func(*args, **kwargs)
            return result
        return wrapper
 
    @log_simple
    def saludar():
        log.append("Funcion: Hola mundo!")
 
    saludar()
    return {"status": "success", "resultado": log}
 