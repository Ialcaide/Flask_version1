import os



def get_input(prompt: str) -> str:
    cols    = Display.get_cols()
    padding = (cols - Display.WIDTH) // 2
    print(" " * (padding + 2), end="")

# ejercicio 1 ------------------------------------------------------------
def exercise_1():
    clear()

    def double(x):
        return x * 2

    Display.header("Ejercicio 1 - Funcion que calcula el doble")
    Display.footer()

    while True:
        try:
            number = float(get_input("Ingresa un numero:"))
            break
        except ValueError:
            Display.header("Error")
            Display.footer()

    result = double(number)

    Display.header("Resultado")
    Display.footer()