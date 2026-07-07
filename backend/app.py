from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np
import os
import logging

app = Flask(__name__)
CORS(app)

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

MODEL_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'model')
MODEL_PATH = os.path.join(MODEL_DIR, 'model.pkl')
SCALER_PATH = os.path.join(MODEL_DIR, 'scaler.pkl')

model = None
scaler = None

def load_model():
    """Load the trained model and scaler."""
    global model, scaler
    try:
        model = joblib.load(MODEL_PATH)
        scaler = joblib.load(SCALER_PATH)
        logger.info("Model and scaler loaded successfully")
    except FileNotFoundError as e:
        logger.error(f"Model files not found: {e}")
        logger.error("Please run train_model.py first to generate the model files.")
        raise

def get_performance_category(percentage):
    """Determine performance category based on predicted percentage."""
    if percentage >= 85:
        return "Excellent"
    elif percentage >= 70:
        return "Good"
    elif percentage >= 50:
        return "Average"
    else:
        return "Poor"

def validate_input(data):
    """Validate the input data."""
    errors = []
    required_fields = {
        'study_hours_per_day': (0, 24, "Study hours must be between 0 and 24"),
        'attendance_percentage': (0, 100, "Attendance must be between 0 and 100"),
        'previous_exam_score': (0, 100, "Previous exam score must be between 0 and 100"),
        'assignment_score': (0, 100, "Assignment score must be between 0 and 100"),
        'quiz_score': (0, 100, "Quiz score must be between 0 and 100"),
        'sleep_hours': (0, 24, "Sleep hours must be between 0 and 24"),
    }

    for field, (min_val, max_val, msg) in required_fields.items():
        if field not in data:
            errors.append(f"Missing required field: {field}")
        else:
            try:
                val = float(data[field])
                if val < min_val or val > max_val:
                    errors.append(msg)
            except (ValueError, TypeError):
                errors.append(f"Invalid value for {field}: must be a number")

    return errors

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint."""
    return jsonify({
        'status': 'healthy',
        'model_loaded': model is not None,
        'scaler_loaded': scaler is not None
    }), 200

@app.route('/predict', methods=['POST'])
def predict():
    """Predict student performance."""
    if model is None or scaler is None:
        return jsonify({
            'error': 'Model not loaded. Please train the model first.'
        }), 503

    data = request.get_json()
    if not data:
        return jsonify({'error': 'No data provided'}), 400

    errors = validate_input(data)
    if errors:
        return jsonify({'error': 'Validation failed', 'details': errors}), 400

    try:
        features = np.array([[
            float(data['study_hours_per_day']),
            float(data['attendance_percentage']),
            float(data['previous_exam_score']),
            float(data['assignment_score']),
            float(data['quiz_score']),
            float(data['sleep_hours'])
        ]])

        features_scaled = scaler.transform(features)
        predicted_percentage = model.predict(features_scaled)[0]
        predicted_percentage = round(float(predicted_percentage), 2)
        predicted_percentage = max(0, min(100, predicted_percentage))

        category = get_performance_category(predicted_percentage)

        logger.info(f"Prediction: {predicted_percentage}% - {category}")

        return jsonify({
            'success': True,
            'predicted_percentage': predicted_percentage,
            'performance_category': category,
            'student_name': data.get('student_name', 'Unknown'),
            'input_data': {
                'study_hours_per_day': float(data['study_hours_per_day']),
                'attendance_percentage': float(data['attendance_percentage']),
                'previous_exam_score': float(data['previous_exam_score']),
                'assignment_score': float(data['assignment_score']),
                'quiz_score': float(data['quiz_score']),
                'sleep_hours': float(data['sleep_hours'])
            }
        }), 200

    except Exception as e:
        logger.error(f"Prediction error: {str(e)}")
        return jsonify({
            'error': 'Prediction failed',
            'details': str(e)
        }), 500

@app.errorhandler(404)
def not_found(e):
    return jsonify({'error': 'Endpoint not found'}), 404

@app.errorhandler(500)
def server_error(e):
    return jsonify({'error': 'Internal server error'}), 500

if __name__ == '__main__':
    load_model()
    app.run(debug=True, host='0.0.0.0', port=5000)
