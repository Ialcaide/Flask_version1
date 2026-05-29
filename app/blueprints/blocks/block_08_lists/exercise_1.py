
# Ejercicio 1-------------------------------------------------
def exercise_1():
    my_list = ["banana", "manzana", "uva"]
    original = list(my_list)
    my_list.append("pera")
    my_list.append("kiwi")
    my_list.append("mango")
    after_append = list(my_list)
    my_list.sort()
 
    return {"status": "success", "resultado": [
        f"Lista inicial          : {original}",
        f"Despues de append()    : {after_append}",
        f"Despues de .sort()     : {my_list}",
    ]}

