# -*- coding: utf-8 -*-
import sys, io
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8', errors='replace')

"""
===============================================================================
  TradePulse -- ML Demo Runner
  Runs ALL 5 simulated ML models and prints a unified demo output.
===============================================================================
  Run this file to see all AI outputs as if the full ML backend was integrated.

  Usage:
      python ml_models/run_all_demos.py

  What runs:
    1. Surplus Detection Engine    — predicts which products have excess inventory
    2. Trade Corridor Recommender  — suggests best export routes per product
    3. SECV Score Calculator       — scores supplier export readiness (0–100)
    4. Demand Forecast Model       — 6-month demand forecast per corridor
    5. Digital Twin Simulator      — what-if scenario modeling with slider inputs
===============================================================================
"""

import time

DIVIDER = "=" * 70
SECTION = "─" * 70

def print_banner():
    print(f"""
{DIVIDER}
  ████████╗██████╗  █████╗ ██████╗ ███████╗    ██████╗ ██╗   ██╗██╗     ███████╗███████╗
     ██╔══╝ ██╔══██╗██╔══██╗██╔══██╗██╔════╝    ██╔══██╗██║   ██║██║     ██╔════╝██╔════╝
     ██║    ██████╔╝███████║██║  ██║█████╗      ██████╔╝██║   ██║██║     ███████╗█████╗  
     ██║    ██╔══██╗██╔══██║██║  ██║██╔══╝      ██╔═══╝ ██║   ██║██║     ╚════██║██╔══╝  
     ██║    ██║  ██║██║  ██║██████╔╝███████╗    ██║     ╚██████╔╝███████╗███████║███████╗
     ╚═╝    ╚═╝  ╚═╝╚═╝  ╚═╝╚═════╝ ╚══════╝    ╚═╝      ╚═════╝ ╚══════╝╚══════╝╚══════╝
{DIVIDER}
                    🌐  AI/ML Backend — Full Demo Runner
                    ⚠️  SIMULATION MODE — No real model loaded
{DIVIDER}
""")

def run_module(title: str, module_file: str, fn):
    """Runs a single module with timing and formatting."""
    print(f"\n\n{'█'*70}")
    print(f"  MODULE: {title}")
    print(f"  File  : ml_models/{module_file}")
    print(f"{'█'*70}")
    start = time.time()
    fn()
    elapsed = time.time() - start
    print(f"\n  ✅ Module completed in {elapsed:.2f}s")
    print(f"{'─'*70}")


# ─────────────────────────────────────────────────────────────────────────────
# IMPORT & RUN ALL MODULES
# ─────────────────────────────────────────────────────────────────────────────

def run_surplus():
    from surplus_detection import SurplusDetectionModel, INVENTORY_DATASET
    model = SurplusDetectionModel()
    results = model.run_batch(INVENTORY_DATASET)
    print("\n📊 Quick Summary:")
    for r in results:
        print(f"  {r['alert_color']}  {r['product_name']:<35} Surplus: +{r['predicted_surplus_pct']}%  Risk: {r['risk_level']}")
    critical = [r for r in results if r["risk_level"] in ("HIGH", "CRITICAL")]
    print(f"\n  🚨 {len(critical)} item(s) need immediate action: {', '.join(r['product_name'] for r in critical)}")


def run_corridors():
    from corridor_recommender import CorridorRecommender
    rec = CorridorRecommender()
    queries = [
        ("Basmati Rice (Premium)", "Agriculture", 92),
        ("Chili Spices",           "Spices",       42),
    ]
    for product, category, secv in queries:
        recs = rec.recommend(product, category, secv, top_k=2)
        print(f"\n  📦 {product} (SECV: {secv})  →  Top routes:")
        for r in recs:
            medal = ["  🥇", "  🥈"][r["rank"]-1]
            print(f"{medal} {r['corridor_name']}  (Score: {r['recommendation_score']})")
            print(f"       Transit: {r['avg_transit_days']}d | Tariff: {r['tariff_rate_pct']}% | Growth: +{r['monthly_growth_pct']}%/mo")


def run_secv():
    from secv_scorer import SECVScorer, SME_PROFILES
    scorer = SECVScorer()
    results = [scorer.calculate(p) for p in SME_PROFILES]
    print("\n  📊 SECV Score Summary:")
    for r in results:
        bar = "▓" * int(r["secv_score"] / 10) + "░" * (10 - int(r["secv_score"] / 10))
        print(f"  {r['tier_icon']}  {r['company_name']:<30} [{bar}] {r['secv_score']}/100  ({r['tier']})")
    avg = round(sum(r["secv_score"] for r in results) / len(results), 1)
    print(f"\n  📈 Platform Average SECV Score: {avg}/100  → Shown on /dashboard as DBStatCards")


def run_forecast():
    from demand_forecast import DemandForecastModel
    model = DemandForecastModel()
    inv = model.forecast_inventory_vs_surplus("Basmati Rice")
    print("\n  📈 Basmati Rice — 6-Month Inventory vs. Surplus Forecast:")
    print(f"  {'Month':<8} {'Inventory':<15} {'Demand':<15} {'Surplus %'}")
    print("  " + "─"*50)
    for row in inv["6_month_outlook"]:
        color = "🔴" if row["surplus_pct"] > 20 else "🟡" if row["surplus_pct"] > 10 else "🟢"
        print(f"  {row['month']:<8} {row['inventory_mt']:<15} {row['expected_demand_mt']:<15} {color} {row['surplus_pct']}%")

    print("\n  📊 Corridor Growth Leaders:")
    all_cf = model.forecast_all_corridors()
    for cf in sorted(all_cf, key=lambda x: float(x["growth_rate_annual"].strip('%')), reverse=True)[:3]:
        print(f"  ↗  {cf['corridor']:<35} +{cf['growth_rate_annual']} annually")


def run_digital_twin():
    from digital_twin_simulator import DigitalTwinSimulator, DEFAULT_SCENARIO
    sim = DigitalTwinSimulator()
    result = sim.simulate(DEFAULT_SCENARIO, "Basmati Rice (Premium)", "India → UAE (Dubai)")

    print(f"\n  🔷 Scenario: Default UI Slider Values")
    print(f"  Inputs: {result['scenario_inputs']}")
    print(f"\n  📊 Simulation Results:")
    for k, v in result["results"].items():
        print(f"    {k.replace('_',' ').title():<35}: {v}")
    print(f"\n  🤖 Top Recommendation:")
    top_rec = result["ai_recommendations"][0]
    print(f"    [{top_rec['priority']}] {top_rec['title']}")
    print(f"    → {top_rec['detail']}")
    print(f"    → Action: {top_rec['action']}")


# ─────────────────────────────────────────────────────────────────────────────
# MASTER RUNNER
# ─────────────────────────────────────────────────────────────────────────────
def main():
    print_banner()

    print("""
  This demo simulates how TradePulse's ML backend would respond to live data.
  Each module below represents a real AI model that would be:
    1. Trained on historical trade + inventory data
    2. Hosted as a REST API (FastAPI / Flask)
    3. Called by the React frontend on page load or user action

  UI → API → ML Model → JSON response → React component renders it
""")

    input("  Press ENTER to run all 5 ML modules...\n")

    modules = [
        ("Surplus Detection Engine",   "surplus_detection.py",      run_surplus),
        ("Trade Corridor Recommender", "corridor_recommender.py",    run_corridors),
        ("SECV Score Calculator",      "secv_scorer.py",             run_secv),
        ("Demand Forecast Model",      "demand_forecast.py",         run_forecast),
        ("Digital Twin Simulator",     "digital_twin_simulator.py",  run_digital_twin),
    ]

    for title, file, fn in modules:
        run_module(title, file, fn)
        time.sleep(0.3)

    print(f"""

{DIVIDER}
  ✅  ALL 5 ML MODULES COMPLETED SUCCESSFULLY
{DIVIDER}

  📋  HOW THIS MAPS TO THE TRADEPULSE REACT UI:

  ┌──────────────────────────────┬──────────────────────────────────────────┐
  │ ML Model                     │ TradePulse Page / Component              │
  ├──────────────────────────────┼──────────────────────────────────────────┤
  │ Surplus Detection Engine     │ /surplus-detection → SDInventoryTable    │
  │ Trade Corridor Recommender   │ /command-centre   → CmdCorridorMap       │
  │ SECV Score Calculator        │ /dashboard        → DBStatCards          │
  │ Demand Forecast Model        │ /dashboard        → DBForecastChart      │
  │ Digital Twin Simulator       │ /digital-twin     → DTSliders + DTMap    │
  └──────────────────────────────┴──────────────────────────────────────────┘

  📦  In a real integration:
       • Each model is a Python microservice (FastAPI)
       • React app calls: GET /api/surplus, GET /api/recommend, etc.
       • Responses are JSON → fed into React component state
       • Models retrain automatically on new trade data (weekly)

{DIVIDER}
""")


if __name__ == "__main__":
    main()
