import os
import json

def exercise_2():
    data_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'data')
    os.makedirs(data_path, exist_ok=True)
    file_path = os.path.join(data_path, "exercise_2_bl16.json")
 
    datos = {"x": 10, "y": 20}
 
    with open(file_path, "w", encoding="utf-8") as f:
        json.dump(datos, f, indent=2)
 
    with open(file_path, "r", encoding="utf-8") as f:
        cargado = json.load(f)
 
    return {"status": "success", "resultado": [
        f"Guardado: {datos}",
        f"Cargado x: {cargado['x']}",
        f"Cargado y: {cargado['y']}",
    ]}