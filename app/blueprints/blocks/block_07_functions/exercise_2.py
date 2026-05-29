
# ejercicio 2 ------------------------------------------------------------
def exercise_2():
    def sum_all(*numbers):
        return sum(numbers)
    number_list = [1, 2, 3, 4]
    return {"status": "success", "resultado": [
        "def sum_all(*numbers): return sum(numbers)",
        f"Lista     : {number_list}",
        f"Resultado : {sum_all(*number_list)}",
    ]}
