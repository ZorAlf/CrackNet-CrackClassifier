from flask import Blueprint, jsonify, request
from services.inference_service import predict_image
from services.image_service import save_uploaded_image
from database.models import db, ClassificationResult

bp = Blueprint("classify", __name__, url_prefix="/api")


@bp.route("/classify", methods=["POST"])
def classify():
    """
    Accept image upload and return crack classification.

    Request: multipart/form-data with field "image"
    """
    # 1. Check if file exists in request
    if "image" not in request.files:
        return jsonify({"error": "No image uploaded"}), 400

    file = request.files["image"]

    # 2. Validate and save file
    try:
        filepath = save_uploaded_image(file)
    except ValueError as e:
        return jsonify({"error": str(e)}), 400

    # 3. Run inference
    try:
        result = predict_image(filepath)
    except Exception as e:
        return jsonify({"error": f"Inference failed: {str(e)}"}), 500

    # 4. Save result to database
    record = ClassificationResult(
        image_path=filepath,
        predicted_class=result["predicted_class"],
        confidence_hairline=result["confidence"]["Hairline"],
        confidence_moderate=result["confidence"]["Moderate"],
        confidence_small=result["confidence"]["Small"],
        model_name="Swin Transformer",
    )
    db.session.add(record)
    db.session.commit()

    return jsonify(result)
