
# Ejercicio 2 ------------------------------------------------------------
def exercise_2():
    def multiply(a, b, c):
        return a * b * c
 
    my_list = [2, 3, 4]
    result  = multiply(*my_list)
 
    return {"status": "success", "resultado": [
        f"Lista de elementos : {my_list}",
        f"multiply(*my_list) = {result}",
    ]}
 