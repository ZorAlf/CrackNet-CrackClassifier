import os
from .models import db


def init_db(app):
    """Initialize SQLAlchemy with Flask app."""
    db_path = os.path.join(
        os.path.abspath(os.path.dirname(__file__)),
        "cracknet.db"
    )
    app.config["SQLALCHEMY_DATABASE_URI"] = f"sqlite:///{db_path}"
    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

    db.init_app(app)

    with app.app_context():
        db.create_all()
        print("[INFO] Database tables created/verified.")
