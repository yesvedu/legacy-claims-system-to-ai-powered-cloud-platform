from flask import Flask, render_template, request, redirect, url_for, jsonify, session

app = Flask(__name__)
app.secret_key = "claims-admin-secret"

claims = [
    {
        "id": 1,
        "claimant_name": "Alice Brown",
        "policy_number": "POL-1001",
        "incident_type": "Accident",
        "claim_amount": 3200,
        "description": "Rear-end collision with vehicle damage",
        "status": "Approved",
        "risk_score": 62,
    },
    {
        "id": 2,
        "claimant_name": "John Smith",
        "policy_number": "POL-1002",
        "incident_type": "Medical",
        "claim_amount": 7800,
        "description": "High-value medical treatment claim",
        "status": "Review",
        "risk_score": 84,
    },
    {
        "id": 3,
        "claimant_name": "Sara Kim",
        "policy_number": "POL-1003",
        "incident_type": "Property",
        "claim_amount": 1500,
        "description": "Water damage in apartment",
        "status": "Submitted",
        "risk_score": 45,
    },
]


@app.route("/")
def index():
    return render_template("index.html", error=None)


@app.route("/home")
def home():
    if not session.get("admin_logged_in"):
        return redirect(url_for("login"))
    return render_template("home.html", claims=claims)


@app.route("/login", methods=["GET", "POST"])
def login():
    error = None
    if request.method == "POST":
        username = request.form.get("username", "")
        password = request.form.get("password", "")
        if username == "admin" and password == "admin123":
            session["admin_logged_in"] = True
            return redirect(url_for("dashboard"))
        error = "Invalid username or password"
    return render_template("index.html", error=error)


@app.route("/logout")
def logout():
    session.pop("admin_logged_in", None)
    return redirect(url_for("login"))


@app.route("/submit_claim", methods=["POST"])
def submit_claim():
    claim_amount = int(request.form.get("claim_amount", 0))
    incident_type = request.form.get("incident_type", "General")
    risk_score = 45
    if incident_type.lower() == "accident":
        risk_score = 60
    if claim_amount > 5000:
        risk_score += 20

    claim = {
        "id": len(claims) + 1,
        "claimant_name": request.form.get("claimant_name", "Unknown"),
        "policy_number": request.form.get("policy_number", "N/A"),
        "incident_type": incident_type,
        "claim_amount": claim_amount,
        "description": request.form.get("description", "No description"),
        "status": "Submitted",
        "risk_score": min(risk_score, 95),
    }
    claims.append(claim)
    return redirect(url_for("dashboard"))


@app.route("/dashboard")
def dashboard():
    if not session.get("admin_logged_in"):
        return redirect(url_for("login"))

    total_claims = len(claims)
    approved = sum(1 for claim in claims if claim["status"] == "Approved")
    pending = sum(1 for claim in claims if claim["status"] == "Submitted")
    high_risk = sum(1 for claim in claims if claim["risk_score"] >= 70)

    return render_template(
        "dashboard.html",
        claims=claims,
        total_claims=total_claims,
        approved=approved,
        pending=pending,
        high_risk=high_risk,
    )


@app.route("/api/claims")
def api_claims():
    return jsonify({"claims": claims})


if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)
