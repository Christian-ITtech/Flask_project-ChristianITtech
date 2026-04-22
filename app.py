from flask import Flask, render_template,request


app = Flask(__name__)

@app.route('/')
def home():
    return '''
    <span style="text-align:center">
    <h2>Welcome to my Flask app!</h2>
    <h3>This is the default path</h3>
    <h4>Serge is my best friend and Mr Jean Dibaka is my little brother</h4>
    <h5>Quefaire is the manager of this web site</h5>
       <h4 style="size: 50%">Christian Gram</h4>
    a href="https://google.com">Go to Google</a>
    </span>
    '''
@app.route('/a', methods=['GET', 'POST'])

def a():
    return render_template('index.html')

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)