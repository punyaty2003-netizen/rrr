from flask import Flask, render_template, request, redirect, url_for
import joblib

app = Flask(__name__)

# Login credentials
USERNAME = "admin"
PASSWORD = "1234"

# Load model
model = joblib.load('models/model.pkl')

features = [
    'CRIM','ZN','INDUS','CHAS',
    'NOX','RM','AGE','DIS',
    'RAD','TAX','PTRATIO','B','LSTAT'
]

# Login Page
@app.route('/')
def login():
    return render_template('login.html')

# Validate Login
@app.route('/validate', methods=['POST'])
def validate():

    username = request.form['username']
    password = request.form['password']

    if username == USERNAME and password == PASSWORD:
        return redirect(url_for('home'))

    return "Invalid Username or Password"

# Prediction Page
@app.route('/home', methods=['GET', 'POST'])
def home():

    pred = None

    if request.method == 'POST':

        vals = []

        for f in features:
            value = request.form.get(f)

            if value is None or value.strip()== "":
                value = 0
                return f"Please enter a value for {f}"

            vals.append(float(value))

        pred = model.predict([vals])[0]
        print("Prediction =", pred)

    return render_template(
        'index.html',
        features=features,
        pred=pred
    )

if __name__ == '__main__':
    app.run(debug=True)