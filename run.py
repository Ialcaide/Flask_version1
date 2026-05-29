from app import create_app

# Creamos la instancia de Flask
app = create_app()

# Ejecutamos el servidor
if __name__ == '__main__':
    app.run(debug=True)