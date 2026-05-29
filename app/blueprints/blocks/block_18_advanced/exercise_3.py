def exercise_3():
    class Animal:
        def __init__(self, nombre: str, edad: int):
            if not nombre.strip():
                raise ValueError("El nombre no puede estar vacío")
            if edad < 0:
                raise ValueError("La edad no puede ser negativa")
            self.nombre = nombre
            self.edad   = edad

        def sonido(self) -> str:
            return "..."

        def descripcion(self) -> str:
            return (f"{self.__class__.__name__} | "
                    f"Nombre: {self.nombre} | "
                    f"Edad: {self.edad} años | "
                    f"Sonido: {self.sonido()}")

    class Perro(Animal):
        def sonido(self): return "¡Guau! 🐶"

    class Gato(Animal):
        def sonido(self): return "¡Miau! 🐱"

    class Vaca(Animal):
        def sonido(self): return "¡Muuu! 🐄"

    animales = [
        Perro("Bobby",  3),
        Gato("Luna",    5),
        Vaca("Lola",    4),
        Perro("Max",    2),
        Gato("Simba",   1),
        Vaca("Clarita", 6),
    ]

    resultado = [
        "=== Jerarquía: Animal → Perro, Gato, Vaca ===",
        "",
        "Cada subclase sobreescribe sonido() — esto es POLIMORFISMO.",
        "",
    ]

    for animal in animales:
        resultado.append(f"  {animal.descripcion()}")

    resultado.append("")
    resultado.append("=== Polimorfismo en acción ===")
    for animal in animales:
        resultado.append(f"  {animal.nombre} ({type(animal).__name__}) → {animal.sonido()}")

    resultado.append("")
    resultado.append("isinstance() verifica la jerarquía:")
    perro = animales[0]
    resultado.append(f"  isinstance(Bobby, Perro)  = {isinstance(perro, Perro)}")
    resultado.append(f"  isinstance(Bobby, Animal) = {isinstance(perro, Animal)}")
    resultado.append(f"  isinstance(Bobby, Gato)   = {isinstance(perro, Gato)}")

    return resultado