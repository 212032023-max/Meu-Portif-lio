from flask import Flask, render_template, jsonify

app = Flask(__name__)

@app.route('/')
def home():
    # Aqui você buscaria os produtos do banco de dados
    return render_template('index.html')

@app.route('/api/carrinho', methods=['POST'])
def add_carrinho():
    return jsonify({"status": "sucesso"}), 200

if __name__ == '__main__':
    app.run(debug=True)
