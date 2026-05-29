from typing import Dict, Any, Optional, List

def exercise_4():
    class Student:
        def __init__(self, name: str, grades: Optional[List[float]] = None):
            if not name.strip(): raise ValueError("El nombre no puede estar vacio")
            self.name   = name
            self.grades = grades if grades is not None else []
 
        @classmethod
        def from_dictionary(cls, data: Dict[str, Any]):
            if "name" not in data:
                raise KeyError("El diccionario debe incluir la llave 'name'")
            return cls(name=data["name"], grades=data.get("grades", None))
 
    sample_data = {"name": "Carlos Perez", "grades": [8.5, 9.0, 10.0]}
    new_student = Student.from_dictionary(sample_data)
 
    return {"status": "success", "resultado": [
        "Creando una instancia a partir de un diccionario de datos:",
        f"Diccionario de entrada: {sample_data}",
        f"Objeto creado -> Estudiante: {new_student.name}",
        f"Objeto creado -> Notas: {new_student.grades}",
    ]}
