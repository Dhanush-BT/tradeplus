# 🤖 TradePulse — ML Models (Simulation Layer)

This folder contains **simulated Python ML models** that demonstrate how the TradePulse platform would work when integrated with real machine learning backends.

> ⚠️ **Note:** These are **mock/demo models**. They do NOT use real training data or real AI inference.
> They are designed to show realistic outputs that match what the TradePulse UI displays.

---

## 📦 Models in This Folder

| File | Model | What It Simulates |
|------|-------|-------------------|
| `surplus_detection.py` | Surplus Detection Engine | Detects inventory surplus % for each product/SME |
| `corridor_recommender.py` | Trade Corridor Recommender | Recommends best export corridors for a product |
| `secv_scorer.py` | SECV Score Calculator | Calculates Supplier Export Capability score |
| `demand_forecast.py` | Demand Forecast Model | Forecasts 6-month demand trends by corridor |
| `digital_twin_simulator.py` | Digital Twin Simulator | Simulates trade scenario outcomes from slider inputs |
| `run_all_demos.py` | Demo Runner | Runs all 5 models and prints formatted outputs |

---

## ▶️ How to Run

Make sure Python 3.8+ is installed.

```bash
# Run all models at once (recommended for demo)
python ml_models/run_all_demos.py

# Or run each model individually
python ml_models/surplus_detection.py
python ml_models/corridor_recommender.py
python ml_models/secv_scorer.py
python ml_models/demand_forecast.py
python ml_models/digital_twin_simulator.py
```

No external libraries required — uses only Python's standard library.

---

## 🔗 How These Connect to the UI

| Python Model | TradePulse Page | UI Component |
|---|---|---|
| `surplus_detection.py` | `/surplus-detection` | `SDInventoryTable`, `SDStatCards` |
| `corridor_recommender.py` | `/command-centre` | `CmdCorridorMap`, `CmdLeaderboard` |
| `secv_scorer.py` | `/dashboard` | `DBStatCards`, `DBCompliance` |
| `demand_forecast.py` | `/dashboard` | `DBForecastChart`, `DBCorridorPerf` |
| `digital_twin_simulator.py` | `/digital-twin` | `DTSliders`, `DTScenarioRecs`, `DTLiveMetrics` |
