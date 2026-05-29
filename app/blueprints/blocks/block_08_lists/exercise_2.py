
# Ejercicio 2-------------------------------------------------
def exercise_2():
    number_list = [5, 3, 8, 1, 9, 3]
    return {"status": "success", "resultado": [
        f"Lista analizada : {number_list}",
        f"sum(lista)      : {sum(number_list)}",
        f"max(lista)      : {max(number_list)}",
        f"min(lista)      : {min(number_list)}",
    ]}

