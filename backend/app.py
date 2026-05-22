from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/")
def home():
    return jsonify({"message": "Backend is working!"})

# NEW API (POST)
@app.route("/greet", methods=["POST"])
def greet():
    data = request.json
    name = data.get("name", "")

    return jsonify({
        "message": f"Hello {name}, from Flask!"
    })

if __name__ == "__main__":
    app.run(debug=True)