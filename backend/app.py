from flask import Flask, jsonify, send_from_directory
from flask_cors import CORS
from services.inference_service import load_model
from routes.classification_routes import bp as classify_bp
from database.models import db, ClassificationResult
from database.database import init_db
import os

app = Flask(__name__)
CORS(app)

# Initialize database
init_db(app)

try:
    print("[INFO] Loading Swin Transformer...")
    model = load_model()
    print("[INFO] Model loaded successfully.")
except Exception as e:
    print(f"[ERROR] Failed to load model: {e}")
    raise

app.register_blueprint(classify_bp)


@app.route("/", methods=["GET"])
def home():
    return jsonify({"message": "CrackNet Backend Running"})


@app.route("/api/health", methods=["GET"])
def health_check():
    """Health check endpoint for React ↔ Flask connectivity validation."""
    return jsonify({
        "status": "ok",
        "message": "CrackNet Backend Running"
    }), 200


@app.route("/uploads/<path:filename>")
def serve_upload(filename):
    """Serve uploaded images so React can load them via <img src>."""
    uploads_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), "uploads"))
    return send_from_directory(uploads_dir, filename)


@app.route("/api/test-db", methods=["POST"])
def test_db_insert():
    """Insert dummy classification result to validate database INSERT."""
    try:
        dummy = ClassificationResult(
            image_path="test_images/dummy_crack.jpg",
            predicted_class="Moderate",
            confidence_hairline=0.05,
            confidence_moderate=0.85,
            confidence_small=0.10,
            model_name="Swin Transformer",
        )
        db.session.add(dummy)
        db.session.commit()

        return jsonify({
            "status": "success",
            "message": "Dummy data inserted successfully",
            "id": dummy.id,
            "data": dummy.to_dict()
        }), 201

    except Exception as e:
        db.session.rollback()
        return jsonify({
            "status": "error",
            "message": str(e)
        }), 500


@app.route("/api/classifications", methods=["GET"])
def get_classifications():
    """Retrieve all classification results, ordered by created_at descending."""
    try:
        results = (
            ClassificationResult.query
            .order_by(ClassificationResult.created_at.desc())
            .all()
        )
        return jsonify([r.to_dict() for r in results]), 200
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500


@app.route("/api/classifications/<int:id>", methods=["GET"])
def get_classification_by_id(id):
    """Retrieve a single classification result by ID."""
    record = ClassificationResult.query.get(id)
    if record is None:
        return jsonify({"error": "Classification result not found"}), 404
    return jsonify(record.to_dict()), 200


@app.route("/api/classifications/<int:id>", methods=["DELETE"])
def delete_classification(id):
    """Delete a classification result by ID and its associated image file."""
    record = ClassificationResult.query.get(id)
    if record is None:
        return jsonify({"error": "Classification result not found"}), 404

    # Delete associated image file from uploads directory
    image_filename = record.image_path.split("/")[-1].split("\\")[-1]
    image_path = os.path.join(os.path.dirname(__file__), "uploads", image_filename)
    if os.path.exists(image_path):
        os.remove(image_path)

    db.session.delete(record)
    db.session.commit()
    return jsonify({"status": "success", "message": "Classification result deleted"}), 200


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
