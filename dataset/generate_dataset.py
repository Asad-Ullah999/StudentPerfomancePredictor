import pandas as pd
import numpy as np
import random

random.seed(42)
np.random.seed(42)

n_samples = 1000

study_hours = np.random.uniform(0.5, 12, n_samples)
attendance = np.random.uniform(30, 100, n_samples)
previous_score = np.random.uniform(20, 100, n_samples)
assignment_score = np.random.uniform(10, 100, n_samples)
quiz_score = np.random.uniform(10, 100, n_samples)
sleep_hours = np.random.uniform(3, 10, n_samples)

final_percentage = (
    0.25 * (study_hours / 12 * 100) +
    0.15 * attendance +
    0.20 * previous_score +
    0.15 * assignment_score +
    0.10 * quiz_score +
    0.05 * (sleep_hours / 10 * 100) +
    np.random.normal(0, 5, n_samples)
)

final_percentage = np.clip(final_percentage, 0, 100)

df = pd.DataFrame({
    'study_hours_per_day': np.round(study_hours, 2),
    'attendance_percentage': np.round(attendance, 2),
    'previous_exam_score': np.round(previous_score, 2),
    'assignment_score': np.round(assignment_score, 2),
    'quiz_score': np.round(quiz_score, 2),
    'sleep_hours': np.round(sleep_hours, 2),
    'final_percentage': np.round(final_percentage, 2)
})

df.to_csv('c:/Users/TEMP/Desktop/project/student-performance-predictor/dataset/student_performance.csv', index=False)
print(f"Dataset created with {n_samples} samples")
print(df.describe())
