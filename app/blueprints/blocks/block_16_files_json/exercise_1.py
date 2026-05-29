import os
import json

def exercise_1():
    data_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'data')
    os.makedirs(data_path, exist_ok=True)
    file_path = os.path.join(data_path, "exercise_1_bl16.txt")
 
    data = {"lenguaje": "Python", "ejercicio": 1, "bloque": 16}
 
    with open(file_path, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2)
 
    with open(file_path, "r", encoding="utf-8") as f:
        loaded = json.load(f)
 
    return {"status": "success", "resultado": [
        f"Guardado en: {file_path}",
        f"Dato guardado   : {data}",
        f"Dato cargado    : {loaded}",
    ]}
