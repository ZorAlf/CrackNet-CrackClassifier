from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()


class ClassificationResult(db.Model):
    """Stores crack classification results."""
    __tablename__ = "classification_results"

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    image_path = db.Column(db.String(500), nullable=False)
    predicted_class = db.Column(db.String(50), nullable=False)
    confidence_hairline = db.Column(db.Float, nullable=False)
    confidence_moderate = db.Column(db.Float, nullable=False)
    confidence_small = db.Column(db.Float, nullable=False)
    model_name = db.Column(db.String(100), nullable=False, default="Swin Transformer")
    created_at = db.Column(db.DateTime, nullable=False, default=db.func.current_timestamp())

    def to_dict(self):
        return {
            "id": self.id,
            "image_path": self.image_path,
            "predicted_class": self.predicted_class,
            "confidence_hairline": self.confidence_hairline,
            "confidence_moderate": self.confidence_moderate,
            "confidence_small": self.confidence_small,
            "model_name": self.model_name,
            "created_at": self.created_at.isoformat() if self.created_at else None,
        }
