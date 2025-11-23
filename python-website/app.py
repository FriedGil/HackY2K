from bottle import route, run, template

@route('/')
def home():
    return "Home Page!"

@route('/<name>')
def index(name):
    return template('<b>{{name}} is the maddest hacker</b>!', name=name)

run(host='localhost', port=8080)