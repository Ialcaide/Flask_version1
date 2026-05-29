def exercise_1():
    numero_entero  : int   = 19
    numero_decimal : float = 3.14
    cadena_texto   : str   = "Hola Python"
    booleano       : bool  = True
    nulo                   = None
    lista  : list  = [1, 2, 3, "python", True]
    tupla  : tuple = (1, "hello", 3.14)
    diccionario : dict = {"nombre": "Juan", "edad": 25}
    conjunto : set = {1, 2, 3, 4, 5}
 
    return {"status": "success", "resultado": [
        "TIPOS SIMPLES:",
        f"int   : {numero_entero}",
        f"float : {numero_decimal}",
        f"str   : {cadena_texto}",
        f"bool  : {booleano}",
        f"None  : {nulo}",
        "TIPOS COMPLEJOS:",
        f"list  : {lista}",
        f"tuple : {tupla}",
        f"dict  : {diccionario}",
        f"set   : {conjunto}",
    ]}