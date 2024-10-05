import json

def byteStringToDic(json_byte_string):
    # Decode the byte string to a regular string
    json_string = json_byte_string.decode('utf-8')
    # Parse the JSON string to a Python dictionary
    python_object = json.loads(json_string)
    return python_object

