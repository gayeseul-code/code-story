from dotenv import load_dotenv
import os

load_dotenv()

from flask import Flask, request, jsonify, render_template
from crew_ai_logic import generate_emotional_text

from openai import OpenAI
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))


app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")  # templates 폴더에서 index.html 불러오기

@app.route("/generate", methods=["POST"])
def generate():
    try:
        data = request.get_json(force=True)
        text = data.get("text", "") if data else ""
        if not text:
            return jsonify({"error": "`text` field is required"}), 400

        result = generate_emotional_text(text)
        print("Input:", text)
        print("Output:", result)
        return jsonify({"result": result})
    
    except Exception as e:
        # 로그를 콘솔에 출력하고 JSON으로 에러를 반환합니다
        print("Error in /generate:", repr(e), flush=True)
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(host=os.getenv("HOST", "127.0.0.1"), port=int(os.getenv("PORT", 5001)), debug=True)