# Student Performance Predictor

AI-powered web application that predicts student academic performance using machine learning.

## Tech Stack

**Frontend:** React.js + Vite, Tailwind CSS, Framer Motion, Axios  
**Backend:** Python Flask, Scikit-learn, Pandas, NumPy, Joblib  
**ML Model:** Random Forest Regressor

## Features

- Beautiful responsive landing page with animations
- Prediction form with input validation
- Performance category classification (Excellent / Good / Average / Poor)
- Prediction history saved in localStorage
- Download prediction results as PDF
- Toast notifications
- Mobile responsive design

## Project Structure

```
student-performance-predictor/
├── frontend/           # React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── PredictionForm.jsx
│   │   │   ├── ResultCard.jsx
│   │   │   └── Footer.jsx
│   │   ├── pages/
│   │   │   └── History.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   └── package.json
├── backend/
│   ├── app.py          # Flask API
│   ├── train_model.py  # Model training script
│   └── requirements.txt
├── model/              # Saved model files (generated after training)
│   ├── model.pkl
│   └── scaler.pkl
├── dataset/
│   ├── student_performance.csv
│   └── generate_dataset.py
└── README.md
```

## Setup Instructions

### Backend

```bash
cd backend
pip install -r requirements.txt

# Generate dataset (first time only)
cd ../dataset
python generate_dataset.py

# Train the model
cd ../backend
python train_model.py

# Start the Flask server
python app.py
```

The backend runs on `http://localhost:5000`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:5173`

## API Endpoints

| Method | Endpoint   | Description          |
|--------|-----------|----------------------|
| GET    | /health   | Health check         |
| POST   | /predict  | Predict performance  |

### POST /predict Request Body

```json
{
  "student_name": "John Doe",
  "study_hours_per_day": 6,
  "attendance_percentage": 85,
  "previous_exam_score": 78,
  "assignment_score": 82,
  "quiz_score": 75,
  "sleep_hours": 7
}
```

### POST /predict Response

```json
{
  "success": true,
  "predicted_percentage": 76.54,
  "performance_category": "Good",
  "student_name": "John Doe",
  "input_data": { ... }
}
```

## Performance Categories

| Category   | Score Range |
|-----------|-------------|
| Excellent | 85 - 100    |
| Good      | 70 - 84     |
| Average   | 50 - 69     |
| Poor      | 0 - 49      |
