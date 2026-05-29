from flask import Blueprint, render_template
from flask import render_template, redirect, url_for, request
from flask import Flask, request, jsonify


# Creamos el blueprint principal
main = Blueprint('main', __name__)

app = Flask(__name__)

# Ruta principal
@main.route('/')
def index():
    return render_template('index.html')

@main.route('/menu')
def menu():
    return render_template('menu.html')

@main.route('/simulador')
def simulador():
    nivel         = request.args.get('nivel', None)
    solo_ejercicios = request.args.get('solo_ejercicios', 'false')
    if nivel is None:
        return render_template('simulador_menu.html')
    return render_template('simulador.html',
        nivel=nivel,
        solo_ejercicios=solo_ejercicios)

@main.route('/tips')
def tips():
    return render_template('tips.html')

