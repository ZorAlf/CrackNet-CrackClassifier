import os
from werkzeug.utils import secure_filename

UPLOAD_FOLDER = os.path.join(os.path.dirname(__file__), "..", "uploads")
ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg", "bmp", "tiff", "webp"}

os.makedirs(UPLOAD_FOLDER, exist_ok=True)


def allowed_file(filename):
    """Check if file has an allowed extension."""
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS


def save_uploaded_image(file):
    """
    Save an uploaded file to the uploads folder.

    Args:
        file: Werkzeug FileStorage object from request.files

    Returns:
        str: Full path to the saved file

    Raises:
        ValueError: If file is empty or has invalid extension
    """
    if not file or file.filename == "":
        raise ValueError("No file uploaded")

    if not allowed_file(file.filename):
        raise ValueError(f"Jenis file tidak dapat digunakan. Yang bisa digunakan: {ALLOWED_EXTENSIONS}")

    filename = secure_filename(file.filename)
    filepath = os.path.join(UPLOAD_FOLDER, filename)
    file.save(filepath)

    return filepath
