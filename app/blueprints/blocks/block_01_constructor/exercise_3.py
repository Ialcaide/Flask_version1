from typing import List, Optional

def exercise_3():
    class Student:
        def __init__(self, name: str, grades: Optional[List[float]] = None):
            if not name.strip(): raise ValueError("El nombre no puede estar vacio")
            self.name   = name
            self.grades = grades if grades is not None else []
 
    s1 = Student("Daniel")
    s2 = Student("Ana", [10.0, 9.0])
 
    return {"status": "success", "resultado": [
        "Instancias con y sin lista de notas iniciales:",
        f"Estudiante 1: {s1.name} -> Notas: {s1.grades}",
        f"Estudiante 2: {s2.name} -> Notas: {s2.grades}",
    ]}