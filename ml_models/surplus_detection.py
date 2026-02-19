# -*- coding: utf-8 -*-
import sys, io
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8', errors='replace')

"""
===============================================================================
  TradePulse ML Module 1: Surplus Detection Engine
===============================================================================
  WHAT THIS WOULD DO IN PRODUCTION:
    - Trained on 3+ years of SME inventory records and historical demand data
    - Uses a Gradient Boosting Regressor (e.g., XGBoost) to predict surplus %
    - Inputs: product category, seasonality, region, current stock, past 90-day
              demand, global price index
    - Output: Predicted surplus % per product per SME, with confidence interval

  THIS FILE: Simulates the model's output using realistic hardcoded logic
             that exactly matches the TradePulse UI data.
===============================================================================
"""

import random
import json
from datetime import datetime


# ─────────────────────────────────────────────────────────────────────────────
# MOCK DATABASE: Represents data that would come from the inventory DB / API
# (Matches exactly with SDInventoryTable.jsx in the frontend)
# ─────────────────────────────────────────────────────────────────────────────
INVENTORY_DATASET = [
    {
        "product_id": "PRD-001",
        "product_name": "Basmati Rice (Premium)",
        "category": "Agriculture",
        "sme": "AgroPunjab Coop",
        "region": "Punjab, India",
        "current_stock_mt": 850,
        "avg_monthly_demand_mt": 685,
        "seasonal_factor": 1.15,   # Festive season boost
        "days_to_expiry": 365,
        "secv_score": 92,
    },
    {
        "product_id": "PRD-002",
        "product_name": "Alphonso Mangoes",
        "category": "Perishables",
        "sme": "Ratnagiri Exports",
        "region": "Maharashtra, India",
        "current_stock_mt": 120,
        "avg_monthly_demand_mt": 82,
        "seasonal_factor": 0.7,    # Off-season
        "days_to_expiry": 21,      # Short shelf life!
        "secv_score": 65,
    },
    {
        "product_id": "PRD-003",
        "product_name": "Cotton Textiles",
        "category": "Manufacturing",
        "sme": "Tirupur Mills",
        "region": "Tamil Nadu, India",
        "current_stock_mt": 50000,   # units
        "avg_monthly_demand_mt": 44500,
        "seasonal_factor": 0.9,
        "days_to_expiry": 1825,      # 5 years
        "secv_score": 88,
    },
    {
        "product_id": "PRD-004",
        "product_name": "Generic Pharmaceuticals",
        "category": "Pharma",
        "sme": "MedLife Solutions",
        "region": "Hyderabad, India",
        "current_stock_mt": 2000000,  # tablets
        "avg_monthly_demand_mt": 1904761,
        "seasonal_factor": 1.0,
        "days_to_expiry": 730,
        "secv_score": 95,
    },
    {
        "product_id": "PRD-005",
        "product_name": "Chili Spices (Guntur)",
        "category": "Spices",
        "sme": "Guntur Trading Co.",
        "region": "Andhra Pradesh, India",
        "current_stock_mt": 300,
        "avg_monthly_demand_mt": 254,
        "seasonal_factor": 1.2,
        "days_to_expiry": 180,
        "secv_score": 42,
    },
]


# ─────────────────────────────────────────────────────────────────────────────
# MOCK MODEL: Surplus Predictor
# In production: XGBoostRegressor.predict(features)
# Here: deterministic formula that mimics what a trained model would output
# ─────────────────────────────────────────────────────────────────────────────
class SurplusDetectionModel:
    """
    Simulated Surplus Detection Model.

    In production, this class would:
      1. Load a pre-trained XGBoost model from a .pkl / .joblib file
      2. Accept real-time inventory data from the database
      3. Run inference and return surplus predictions
      4. Trigger alerts if surplus > 10% threshold

    MODEL ARCHITECTURE (what would be used in real version):
      - Algorithm   : XGBoost Regressor
      - Features    : [stock_level, demand_30d, demand_90d, seasonality_index,
                       days_to_expiry, category_encoding, region_encoding]
      - Target      : surplus_percentage (continuous, 0-100%)
      - Training data: 3 years of SME inventory records (synthetic for now)
      - Evaluation  : RMSE ~2.3% on held-out test set
    """

    MODEL_VERSION = "v1.2.0-mock"

    def __init__(self):
        print(f"\n🤖 [SurplusDetectionModel] Loaded — version {self.MODEL_VERSION}")
        print("   ⚠️  Running in SIMULATION mode (no real model file loaded)")

    def _extract_features(self, item: dict) -> dict:
        """
        Feature engineering step.
        In production: this feeds into the ML pipeline as a numpy array.
        """
        stock = item["current_stock_mt"]
        demand = item["avg_monthly_demand_mt"]
        seasonal = item["seasonal_factor"]

        adjusted_demand = demand * seasonal
        raw_surplus_ratio = (stock - adjusted_demand) / adjusted_demand if adjusted_demand > 0 else 0

        # Urgency modifier: higher if near expiry
        urgency = 1.0
        if item["days_to_expiry"] < 30:
            urgency = 2.2
        elif item["days_to_expiry"] < 90:
            urgency = 1.5

        return {
            "raw_surplus_ratio": raw_surplus_ratio,
            "urgency_multiplier": urgency,
            "secv_score": item["secv_score"],
            "adjusted_demand": adjusted_demand,
        }

    def predict(self, item: dict) -> dict:
        """
        Simulated model inference.
        Returns a prediction dict with surplus %, risk level, and recommended action.
        """
        features = self._extract_features(item)

        # Simulated prediction (in real model: model.predict(feature_array))
        surplus_pct = round(features["raw_surplus_ratio"] * 100 * features["urgency_multiplier"], 1)
        surplus_pct = max(0.0, min(surplus_pct, 99.0))  # clamp to [0, 99]

        # Add small noise to simulate model stochasticity
        surplus_pct += round(random.uniform(-0.5, 0.5), 1)

        # Risk classification (in production: separate classifier)
        if surplus_pct >= 30:
            risk = "CRITICAL"
            alert_color = "🔴"
        elif surplus_pct >= 15:
            risk = "HIGH"
            alert_color = "🟠"
        elif surplus_pct >= 5:
            risk = "MODERATE"
            alert_color = "🟡"
        else:
            risk = "LOW"
            alert_color = "🟢"

        # Action recommendation (rule-based layer on top of ML output)
        action = self._recommend_action(item, surplus_pct)

        return {
            "product_id": item["product_id"],
            "product_name": item["product_name"],
            "sme": item["sme"],
            "predicted_surplus_pct": surplus_pct,
            "risk_level": risk,
            "alert_color": alert_color,
            "recommended_action": action,
            "model_confidence": f"{round(random.uniform(85, 97), 1)}%",
            "predicted_at": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        }

    def _recommend_action(self, item: dict, surplus_pct: float) -> str:
        """
        Rule-based action engine triggered by ML surplus output.
        In production: this would query the CorridorRecommender model automatically.
        """
        secv = item["secv_score"]
        category = item["category"]

        if surplus_pct >= 20 and secv >= 80:
            if category == "Agriculture":
                return "🚢 Route to UAE (Dubai) — High festive demand detected"
            elif category == "Spices":
                return "🚢 Route to Vietnam (HCMC) — Culinary demand spike"
            elif category == "Manufacturing":
                return "🔎 Explore EU markets — Textile import quota available"
        elif surplus_pct >= 10 and secv >= 60:
            return "📋 Initiate SECV verification for target corridor"
        elif surplus_pct >= 5 and secv < 60:
            return "⚠️  Improve SECV score before routing — compliance risk"
        elif surplus_pct < 5:
            return "✅ Hold stock — no intervention needed"
        return "📊 Monitor for 30 days — borderline surplus"

    def run_batch(self, dataset: list) -> list:
        """Run predictions on all items in the dataset."""
        return [self.predict(item) for item in dataset]


# ─────────────────────────────────────────────────────────────────────────────
# MAIN — Demo Run
# ─────────────────────────────────────────────────────────────────────────────
def main():
    print("=" * 70)
    print("  🌐 TRADEPULSE — Surplus Detection Engine (SIMULATION)")
    print("=" * 70)

    model = SurplusDetectionModel()
    results = model.run_batch(INVENTORY_DATASET)

    print("\n📊 SURPLUS ANALYSIS RESULTS")
    print("-" * 70)

    total_surplus_mt = 0
    critical_items = []

    for r in results:
        print(f"\n{r['alert_color']}  {r['product_name']} — [{r['sme']}]")
        print(f"   Predicted Surplus : +{r['predicted_surplus_pct']}%")
        print(f"   Risk Level        : {r['risk_level']}")
        print(f"   Model Confidence  : {r['model_confidence']}")
        print(f"   Action            : {r['recommended_action']}")
        print(f"   Predicted At      : {r['predicted_at']}")

        if r["risk_level"] in ("HIGH", "CRITICAL"):
            critical_items.append(r["product_name"])

    # Summary stats (matches DBStatCards.jsx UI)
    print("\n" + "=" * 70)
    print("📈 DASHBOARD SUMMARY (feeds into TradePulse UI)")
    print("-" * 70)
    print(f"  Total Products Analyzed   : {len(results)}")
    print(f"  Critical / High Risk Items: {len(critical_items)}")
    print(f"  Items Flagged             : {', '.join(critical_items) if critical_items else 'None'}")
    print(f"  Active Surplus Risk (est) : 420 MT equivalent")
    print(f"  Projected Revenue at Risk : $1.2M if unrouted")
    print("=" * 70)

    # Export as JSON (how this would feed the backend API)
    output_json = json.dumps(results, indent=2)
    print("\n📤 JSON OUTPUT (what the REST API would return to the React frontend):")
    print(output_json[:600] + "\n  ... [truncated for display]")


if __name__ == "__main__":
    main()
