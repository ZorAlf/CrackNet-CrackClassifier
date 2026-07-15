import torch
import timm
import torch.nn.functional as F
from PIL import Image
from torchvision import transforms
from config import MODEL_PATH

DEVICE = torch.device("cpu")

LABEL_MAP = {
    0: "Hairline",
    1: "Moderate",
    2: "Small",
}

IMAGENET_MEAN = [0.485, 0.456, 0.406]
IMAGENET_STD  = [0.229, 0.224, 0.225]

transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize(IMAGENET_MEAN, IMAGENET_STD),
])

_model = None


def _load_model():
    """Internal: build architecture + load checkpoint."""
    model = timm.create_model(
        "swin_tiny_patch4_window7_224",
        pretrained=False,
        num_classes=3,
    )
    checkpoint = torch.load(MODEL_PATH, map_location=DEVICE)
    model.load_state_dict(checkpoint)
    model.eval()
    return model


def load_model():
    """Load model once, cache in module-level _model."""
    global _model
    if _model is None:
        _model = _load_model()
    return _model


def predict_image(image_path):
    """
    Run inference on a single image file.
    Returns prediction and confidence scores.
    """
    model = load_model()

    image = Image.open(image_path).convert("RGB")
    tensor = transform(image).unsqueeze(0)

    with torch.no_grad():
        output = model(tensor)
        probs = F.softmax(output, dim=1)
        predicted_class = torch.argmax(probs, dim=1).item()

    confidence = {
        LABEL_MAP[i]: round(probs[0][i].item(), 4)
        for i in range(len(LABEL_MAP))
    }

    return {
        "predicted_class": LABEL_MAP[predicted_class],
        "confidence": confidence,
    }
