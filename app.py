from flask import Flask, jsonify, request, send_from_directory

app = Flask(__name__, static_url_path='', static_folder='.')

@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

@app.route('/api/hello')
def api_hello():
    return jsonify(
        message='Hello from the Python backend!',
        version='1.0',
        status='ok'
    )

@app.route('/api/projects')
def api_projects():
    projects = [
        {
            'title': 'Portfolio Website',
            'description': 'A responsive portfolio with smooth navigation and clean dark mode styling.',
            'tag': 'Web'
        },
        {
            'title': 'Todo App',
            'description': 'A lightweight task manager with keyboard support and interactive completion states.',
            'tag': 'JavaScript'
        },
        {
            'title': 'Creative Landing Page',
            'description': 'Modern layout designed to highlight skills, services, and a clear call to action.',
            'tag': 'Design'
        }
    ]
    return jsonify(projects=projects)

@app.route('/api/contact', methods=['POST'])
def api_contact():
    data = request.get_json(silent=True) or {}
    name = (data.get('name') or '').strip()
    email = (data.get('email') or '').strip()
    message = (data.get('message') or '').strip()

    if not name or not email or not message:
        return jsonify(error='Name, email, and message are required.'), 400

    print(f'Received contact request: name={name}, email={email}, message={message}')

    return jsonify(
        status='success',
        message=f'Thanks, {name}! Your message has been received. I will reply to {email} soon.'
    )

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
