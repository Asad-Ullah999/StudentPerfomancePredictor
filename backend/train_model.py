import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
import joblib
import os

DATASET_PATH = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'dataset', 'student_performance.csv')
MODEL_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'model')
MODEL_PATH = os.path.join(MODEL_DIR, 'model.pkl')
SCALER_PATH = os.path.join(MODEL_DIR, 'scaler.pkl')

def load_data():
    """Load the student performance dataset."""
    print("Loading dataset...")
    df = pd.read_csv(DATASET_PATH)
    print(f"Dataset shape: {df.shape}")
    print(f"Columns: {list(df.columns)}")
    return df

def preprocess_data(df):
    """Preprocess data: separate features and target."""
    feature_columns = [
        'study_hours_per_day',
        'attendance_percentage',
        'previous_exam_score',
        'assignment_score',
        'quiz_score',
        'sleep_hours'
    ]
    X = df[feature_columns]
    y = df['final_percentage']
    return X, y, feature_columns

def train_model():
    """Train the Random Forest Regressor model."""
    df = load_data()
    X, y, feature_columns = preprocess_data(df)

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )
    print(f"Training set size: {X_train.shape[0]}")
    print(f"Test set size: {X_test.shape[0]}")

    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)

    model = RandomForestRegressor(
        n_estimators=200,
        max_depth=15,
        min_samples_split=5,
        min_samples_leaf=2,
        random_state=42,
        n_jobs=-1
    )

    print("Training Random Forest Regressor...")
    model.fit(X_train_scaled, y_train)

    y_pred = model.predict(X_test_scaled)

    mae = mean_absolute_error(y_test, y_pred)
    mse = mean_squared_error(y_test, y_pred)
    rmse = np.sqrt(mse)
    r2 = r2_score(y_test, y_pred)

    print("\n" + "="*50)
    print("MODEL EVALUATION RESULTS")
    print("="*50)
    print(f"Mean Absolute Error (MAE):  {mae:.4f}")
    print(f"Mean Squared Error (MSE):   {mse:.4f}")
    print(f"Root Mean Squared Error:    {rmse:.4f}")
    print(f"R² Score:                   {r2:.4f}")
    print("="*50)

    print("\nFeature Importances:")
    importances = model.feature_importances_
    for feat, imp in sorted(zip(feature_columns, importances), key=lambda x: -x[1]):
        print(f"  {feat:30s}: {imp:.4f}")

    os.makedirs(MODEL_DIR, exist_ok=True)
    joblib.dump(model, MODEL_PATH)
    joblib.dump(scaler, SCALER_PATH)
    print(f"\nModel saved to: {MODEL_PATH}")
    print(f"Scaler saved to: {SCALER_PATH}")

    return model, scaler, mae, r2

if __name__ == '__main__':
    train_model()
