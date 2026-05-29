class Person:
    def __init__(self, name: str, age: int):
        if not name:
            raise ValueError("Name cannot be empty")
        if age < 0:
            raise ValueError("Age cannot be negative")
        self.name = name
        self.age  = age

def exercise_2():
    person_1 = Person("Daniel", 20)
    person_2 = Person("Ana",    22)
    person_3 = Person("Luis",   19)

    return [
        "Instanciar 3 objetos diferentes de la clase Person:",
        f"Name: {person_1.name} | Age: {person_1.age}",
        f"Name: {person_2.name} | Age: {person_2.age}",
        f"Name: {person_3.name} | Age: {person_3.age}",
    ]