class Product:
    def __init__(self, code: str, name: str, price: float):
        self.code  = code
        self.name  = name
        self.price = price

def exercise_1():
    p1 = Product("P001", "Laptop", 900.0)
    p2 = Product("P002", "Mouse",  25.0)

    return [
        "Creacion e impresion de instancias de la clase Product:",
        f"Producto 1 -> Codigo: {p1.code} | Nombre: {p1.name} | Precio: ${p1.price}",
        f"Producto 2 -> Codigo: {p2.code} | Nombre: {p2.name} | Precio: ${p2.price}",
    ]