import os

BASE_DIR = os.path.abspath(os.path.dirname(__file__))

MODEL_PATH = os.path.join(
    BASE_DIR,
    "model_weights",
    "best_swin_model.pth"
)

UPLOAD_FOLDER = os.path.join(
    BASE_DIR,
    "uploads"
)