from openai import OpenAI
import os

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

def generate_emotional_text(input_text):
    # 프롬프트에서 '질문하지 말고 감성적으로 바꿔라' 지시
    prompt = f"""
    당신은 시적이고 감성적인 글을 잘 쓰는 AI입니다.
    사용자의 문장을 받아, 인터넷에서 찾아볼 수 있는 감성적인 글, 시적 표현, 문구 등을 참고하여
    질문 없이 감성적이고 아름답게 문장으로 변환해주세요.
    
    입력: "{input_text}"
    """
    
    response = client.chat.completions.create(
        model="gpt-4.1",
        messages=[{"role": "user", "content": prompt}]
    )
    
    return response.choices[0].message.content