from app import app

client = app.test_client()
for path in ['/', '/login', '/home', '/dashboard']:
    response = client.get(path)
    print(path, response.status_code)
    print(response.data.decode('utf-8')[:200])
    print('---')
