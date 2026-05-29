# ejercicio 2-------------------------------------------------
def exercise_2():
    my_tuple     = (100, 200, 300, 400)
    a, b, *rest  = my_tuple
    return {"status": "success", "resultado": [
        f"Tupla original : {my_tuple}",
        "a, b, *rest = my_tuple",
        f"a    = {a}",
        f"b    = {b}",
        f"rest = {rest}",
    ]}