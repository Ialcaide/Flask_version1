import os
import json


def exercise_3():
    data_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'data')
    os.makedirs(data_path, exist_ok=True)
    file_path = os.path.join(data_path, "exercise_3_bl16.json")
 
    usuarios = [
        {"name": "Ileana",  "age": 21},
        {"name": "Caridad", "age": 18},
    ]
 
    with open(file_path, "w", encoding="utf-8") as f:
        json.dump(usuarios, f, indent=2)
 
    with open(file_path, "r", encoding="utf-8") as f:
        loaded = json.load(f)
 
    return {"status": "success", "resultado": [
        "Lista de 2 usuarios guardada en JSON:",
    ] + [f"Nombre: {u['name']} | Edad: {u['age']}" for u in loaded]}