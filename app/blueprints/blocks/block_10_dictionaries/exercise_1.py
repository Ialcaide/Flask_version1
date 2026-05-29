# Ejercicio 1 ------------------------------------------------------------
def exercise_1():
    person = {"name": "Ileana", "age": 21, "city": "Baba"}
    return {"status": "success", "resultado": [
        f"Diccionario base: {person}",
        "Acceso con []:",
        f"person['name'] = {person['name']}",
        f"person['age']  = {person['age']}",
        f"person['city'] = {person['city']}",
        "Acceso con get():",
        f"person.get('name')           = {person.get('name')}",
        f"person.get('phone', 'N/A')   = {person.get('phone', 'N/A')}",
    ]}