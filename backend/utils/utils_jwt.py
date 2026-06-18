import datetime
import hashlib
import hmac
import time
import json
import base64
import os
from typing import Optional

# 用于签名 token 的 HMAC-SHA256 盐值，可通过 JWT_SECRET 环境变量覆盖
SALT = (os.environ.get("JWT_SECRET") or "337f003f2c034d5f414a821f7a841dc7f2d71b6a9369f3434c1c6f36441b9e74").encode("utf-8")
EXPIRE_IN_SECONDS = 60 * 60 * 24 * 1  # 1 天
ALT_CHARS = "-_".encode("utf-8")


def b64url_encode(s):
    if isinstance(s, str):
        return base64.b64encode(s.encode("utf-8"), altchars=ALT_CHARS).decode("utf-8").strip("=")
    else:
        return base64.b64encode(s, altchars=ALT_CHARS).decode("utf-8").strip("=")

def b64url_decode(s: str, decode_to_str=True):
    s += "=" * (4 - len(s) % 4)  # 补齐被去除的 padding

    if decode_to_str:
        return base64.b64decode(s, altchars=ALT_CHARS).decode("utf-8")
    else:
        return base64.b64decode(s, altchars=ALT_CHARS)


def generate_jwt_token(username: str):
    header = {
        "alg": "HS256",
        "typ": "JWT"
    }
    # 序列化为字符串，去掉换行和冒号后的空格
    header_str = json.dumps(header, separators=(",", ":"))
    # 使用 base64url（而非 base64）编码
    header_b64 = b64url_encode(header_str)

    payload = {
        "iat": int(time.time()),
        "exp": int(time.time()) + EXPIRE_IN_SECONDS,
        "data": {
            "username": username
        }
    }
    payload_str = json.dumps(payload, separators=(",", ":"))
    payload_b64 = b64url_encode(payload_str)

    signature_raw = header_b64 + "." + payload_b64
    signature = hmac.new(SALT, signature_raw.encode("utf-8"), digestmod=hashlib.sha256).digest()
    signature_b64 = b64url_encode(signature)

    return header_b64 + "." + payload_b64 + "." + signature_b64


def check_jwt_token(token: str) -> Optional[dict]:
    try:
        header_b64, payload_b64, signature_b64 = token.split(".")
    except:
        return None

    payload_str = b64url_decode(payload_b64)

    signature_str_check = header_b64 + "." + payload_b64
    signature_check = hmac.new(SALT, signature_str_check.encode("utf-8"), digestmod=hashlib.sha256).digest()
    signature_b64_check = b64url_encode(signature_check)

    if signature_b64_check != signature_b64:
        return None

    payload = json.loads(payload_str)
    if payload["exp"] < time.time():
        return None

    return payload["data"]
