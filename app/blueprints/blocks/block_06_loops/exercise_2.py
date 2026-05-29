
# Ejercicio 2------------------------------------------------------
def exercise_2():
    fruit_list = ["manzana", "pera", "uva", "sandia", "mango"]
    return {"status": "success", "resultado": [
        f"[{index}] {fruit}" for index, fruit in enumerate(fruit_list)
    ]}
