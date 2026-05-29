import os
import json
import csv

# === CONFIGURACIÓN DE LA RUTA HACIA 'app/data' ===
# os.path.dirname(__file__) obtiene la carpeta del archivo actual.
# Si este script ya está dentro de la carpeta 'app', apuntará directamente a 'app/data'.
# Si este script está fuera, puedes ajustar el join añadiendo 'app' antes de 'data'.
BASE_DIR = os.path.abspath(os.path.dirname(__file__))
DATA_PATH = os.path.join(BASE_DIR, "data") 

# NOTA: Si este archivo de ejercicios está en una subcarpeta (por ejemplo 'app/ejercicios/modulo.py') 
# y necesitas subir un nivel para encontrar 'app/data', cambia la línea anterior por:
# DATA_PATH = os.path.join(BASE_DIR, "..", "data")

def exercise_3():
    # Asegurar que la carpeta 'data' exista dentro de 'app' para evitar fallos
    os.makedirs(DATA_PATH, exist_ok=True)

    class ExportarMixin:
        def export_json(self, data: dict) -> str:
            return json.dumps(data, indent=2, ensure_ascii=False)
 
        def export_csv(self, data: dict) -> str:
            keys   = ",".join(data.keys())
            values = ",".join(str(v) for v in data.values())
            return f"{keys}\n{values}"
 
    class Reporte(ExportarMixin):
        def __init__(self, data: dict):
            self.data = data
 
    product_data = {"product": "Laptop ASUS", "price": 850.00, "quantity": 3}
    reporte      = Reporte(product_data)
    
    # Generar los strings estructurados usando el Mixin
    json_output  = reporte.export_json(product_data)
    csv_output   = reporte.export_csv(product_data)
 
    # Definimos los filepaths definitivos apuntando a tu carpeta app/data
    file_json = os.path.join(DATA_PATH, "report_products_17.json")
    file_csv  = os.path.join(DATA_PATH, "report_products_17.csv")

    # Guardamos los archivos físicos directamente en esa ruta
    with open(file_json, "w", encoding="utf-8") as f_json:
        f_json.write(json_output)

    with open(file_csv, "w", encoding="utf-8") as f_csv:
        f_csv.write(csv_output)

    # Retornamos los datos limpios para tu Flask
    return {
        "status": "success", 
        "message": "Archivos exportados con éxito en la carpeta 'data' de la aplicación.",
        "resultado": [
            "Datos en JSON:",
            json_output,
            "Datos en CSV:",
            csv_output,
        ]
    }