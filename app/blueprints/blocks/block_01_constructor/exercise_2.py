class ValidatedProduct:
    def __init__(self, code: str, name: str, price: float):
        if price < 0:
            raise ValueError("El precio no puede ser negativo")
        self.code  = code
        self.name  = name
        self.price = price

def exercise_2():
    resultado = ["Intentando crear un producto valido (Laptop, $900):"]

    try:
        prod_ok = ValidatedProduct("P001", "Laptop", 900.0)
        resultado.append(f"Exito! Creado: {prod_ok.name} : ${prod_ok.price}")
    except ValueError as e:
        resultado.append(f"Error inesperado: {e}")

    resultado.append("Intentando crear un producto invalido (Mouse, -$10):")

    try:
        ValidatedProduct("P002", "Mouse", -10.0)
    except ValueError as e:
        resultado.append(f"Validacion exitosa. Error atrapado: {e}")

    return resultado