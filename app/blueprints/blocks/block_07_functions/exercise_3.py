
# ejercicio 3 ------------------------------------------------------------
def exercise_3():
    def factorial(n):
        if n == 0: return 1
        return n * factorial(n - 1)
 
    number = 5
    result = factorial(number)
    proceso = " x ".join(str(i) for i in range(number, 0, -1)) + f" x 1 = {result}"
 
    return {"status": "success", "resultado": [
        "def factorial(n):",
        "    if n == 0: return 1",
        "    return n * factorial(n - 1)",
        f"factorial({number}) = {result}",
        f"Proceso: {proceso}",
    ]}