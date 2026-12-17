from flask import Flask, render_template
import requests

app = Flask(__name__)
app.secret_key = "A0Zr98j/3yX R~XHH!jmN]LWX/,?RT"

@app.route("/")
@app.route("/home/")
@app.route("/index/")
def index():
    return render_template("index.html")