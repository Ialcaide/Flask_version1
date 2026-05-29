from flask import Flask
from app.routes import main
from app.blueprints.blocks.routes import blocks_bp
from app.blueprints.exercises.routers import exercises_bp

def create_app():
    app = Flask(__name__)
    app.secret_key = 'unemi_desarrolladores_clave_secreta'
    app.register_blueprint(main)
    app.register_blueprint(blocks_bp)
    app.register_blueprint(exercises_bp)
    return app