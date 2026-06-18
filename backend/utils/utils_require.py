from functools import wraps

from utils.utils_request import request_failed

MAX_CHAR_LENGTH = 255


def CheckRequire(check_fn):
    @wraps(check_fn)
    def decorated(*args, **kwargs):
        try:
            return check_fn(*args, **kwargs)
        except Exception as e:
            error_code = -2 if len(e.args) < 2 else e.args[1]
            return request_failed(error_code, e.args[0], 400)
    return decorated


# err_code == -2 表示「请求体错误」，err_code == -1 表示「URL 解析错误」
def require(body, key, type="string", err_msg=None, err_code=-2):

    if key not in body.keys():
        raise KeyError(err_msg if err_msg is not None
                       else f"Invalid parameters. Expected `{key}`, but not found.", err_code)

    val = body[key]

    err_msg = f"Invalid parameters. Expected `{key}` to be `{type}` type."\
                if err_msg is None else err_msg

    if type == "int":
        try:
            val = int(val)
            return val
        except:
            raise KeyError(err_msg, err_code)

    elif type == "float":
        try:
            val = float(val)
            return val
        except:
            raise KeyError(err_msg, err_code)

    elif type == "string":
        try:
            val = str(val)
            return val
        except:
            raise KeyError(err_msg, err_code)

    elif type == "list":
        try:
            assert isinstance(val, list)
            return val
        except:
            raise KeyError(err_msg, err_code)

    else:
        raise NotImplementedError(f"Type `{type}` not implemented.", err_code)
