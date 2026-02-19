# -*- coding: utf-8 -*-
import sys, io
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8', errors='replace')

"""
===============================================================================
  TradePulse ML Module 5: Digital Twin Simulator
===============================================================================
  WHAT THIS WOULD DO IN PRODUCTION:
    - A physics-inspired simulation model for global trade scenario what-if analysis
    - Takes slider parameters (Supply Volume, Tariff, Logistics Friction, Diaspora Demand)
    - Runs thousands of Monte Carlo simulations to produce probability distributions
    - Outputs: Expected profit, transit risk, recommended alternate routes,
               estimated delivery date range

  THIS FILE: Simulates the Digital Twin engine using the exact slider labels from
             DTSliders.jsx and produces outputs matching DTLiveMetrics.jsx and
             DTScenarioRecs.jsx shown on the /digital-twin page.
===============================================================================
"""

import random
import math
import json
from datetime import datetime, timedelta


# ─────────────────────────────────────────────────────────────────────────────
# SLIDER PARAMETERS (match DTSliders.jsx exactly)
# ─────────────────────────────────────────────────────────────────────────────
DEFAULT_SCENARIO = {
    "Supply Volume":        125,   # % of baseline (100 = normal, 125 = 25% surplus)
    "Tariff Change":         50,   # slider 0-200 → maps to -10% to +10% tariff
    "Logistics Friction":    20,   # slider 0-200 → maps to Very Low to Very High
    "Diaspora Demand":       85,   # % of baseline demand (100=normal, 85=slight drop)
}

# Port / Corridor data used in simulation (matches DTMap.jsx city labels)
GLOBAL_PORTS = {
    "Port of Rotterdam":     {"throughput": 98.4, "congestion": "Low",    "avg_delay_days": 0.5},
    "Port of Dubai (Jebel Ali)": {"throughput": 95.1, "congestion": "Low",    "avg_delay_days": 1.0},
    "Port of Mumbai (JNPT)": {"throughput": 87.3, "congestion": "Medium", "avg_delay_days": 2.5},
    "Port of Lagos (Apapa)": {"throughput": 74.2, "congestion": "High",   "avg_delay_days": 5.0},
    "Port of Mombasa":       {"throughput": 88.7, "congestion": "Low",    "avg_delay_days": 1.5},
}

ACTIVE_CORRIDORS = [
    {"name": "India → UAE (Dubai)",     "base_transit_days": 5,  "risk_score": 12, "route": "via Arabian Sea"},
    {"name": "India → Vietnam (HCMC)",  "base_transit_days": 7,  "risk_score": 18, "route": "via Bay of Bengal"},
    {"name": "India → UK (London)",     "base_transit_days": 18, "risk_score": 22, "route": "via Suez Canal"},
    {"name": "India → Kenya (Mombasa)", "base_transit_days": 10, "risk_score": 25, "route": "via Indian Ocean"},
    {"name": "India → USA (New York)",  "base_transit_days": 22, "risk_score": 20, "route": "via Cape of Good Hope or Suez"},
]


# ─────────────────────────────────────────────────────────────────────────────
# DIGITAL TWIN SIMULATOR ENGINE
# ─────────────────────────────────────────────────────────────────────────────
class DigitalTwinSimulator:
    """
    Simulated Digital Twin Simulator for global trade scenario modeling.

    In production, this would:
      1. Run Monte Carlo simulations (N=10,000 iterations) across uncertainty zones
      2. Use real-time port congestion APIs, weather routing models
      3. Apply geopolitical risk indexes (conflict zones, sanctions)
      4. Generate probability distributions for profit, transit time, customs risk
      5. Recommend optimal routing using dynamic programming (Bellman-Ford on graph)

    MODEL ARCHITECTURE (real version):
      - Simulation Engine : Monte Carlo with Latin Hypercube Sampling (N=10,000)
      - Risk Model        : Bayesian Network for cascading risk propagation
      - Route Optimizer   : Modified Dijkstra's on weighted port-edge graph
      - Demand Estimator  : LSTM sequence model on diaspora demand time series
      - Evaluation        : Backtested against 3 years of actual trade outcomes
                            Route accuracy: 79% match with optimal historical paths

    PARAMETERS (from DTSliders.jsx):
      - Supply Volume     : % above/below baseline inventory
      - Tariff Change     : Simulated policy change impact
      - Logistics Friction: Port congestion + carrier availability index
      - Diaspora Demand   : Community-driven demand patterns in destination market
    """

    MODEL_VERSION = "v4.0.0-mock"
    MONTE_CARLO_RUNS = 10000   # In simulation mode, we skip the actual iterations

    def __init__(self):
        print(f"\n🤖 [DigitalTwinSimulator] Loaded — version {self.MODEL_VERSION}")
        print(f"   Monte Carlo runs configured: {self.MONTE_CARLO_RUNS:,}")
        print("   ⚠️  Running in SIMULATION mode (skipping MC loop)")

    def _map_slider_to_value(self, slider_label: str, raw_value: int) -> dict:
        """
        Converts raw slider values (0–200 scale) to meaningful model inputs.
        Matches the slider logic in DTSliders.jsx.
        """
        if slider_label == "Supply Volume":
            # 100 = baseline, 200 = double supply
            actual_pct = raw_value
            text = f"{actual_pct}% of baseline"
            impact = "surplus" if actual_pct > 110 else "normal" if actual_pct >= 90 else "low"

        elif slider_label == "Tariff Change":
            # 100 = no change, 0 = -10%, 200 = +10%
            tariff_delta = (raw_value - 100) / 10.0
            actual_pct = tariff_delta
            text = f"{'+' if tariff_delta >= 0 else ''}{tariff_delta:.1f}%"
            impact = "high_cost" if tariff_delta > 2 else "normal" if tariff_delta >= 0 else "opportunity"

        elif slider_label == "Logistics Friction":
            # 0 = Very Low, 100 = Medium, 200 = Very High
            if raw_value < 40:
                text, impact = "Very Low", "smooth"
            elif raw_value < 80:
                text, impact = "Low", "minor_delay"
            elif raw_value < 120:
                text, impact = "Medium", "moderate_delay"
            elif raw_value < 160:
                text, impact = "High", "significant_delay"
            else:
                text, impact = "Very High", "critical_delay"
            actual_pct = raw_value

        elif slider_label == "Diaspora Demand":
            actual_pct = raw_value
            if raw_value >= 150:
                text, impact = "Extreme Spike", "very_high_demand"
            elif raw_value >= 110:
                text, impact = "Spike", "high_demand"
            elif raw_value >= 90:
                text, impact = "Normal", "standard"
            elif raw_value >= 70:
                text, impact = "Moderate Drop", "low_demand"
            else:
                text, impact = "Crash", "very_low_demand"
        else:
            actual_pct = raw_value
            text = str(raw_value)
            impact = "unknown"

        return {"raw": raw_value, "display": text, "impact": impact}

    def simulate(self, scenario: dict, product: str = "Basmati Rice", target_corridor: str = "India → UAE (Dubai)") -> dict:
        """
        Run a full single scenario simulation.
        Returns: live metrics, corridor risk analysis, and AI recommendations.
        """
        print(f"\n   🔄 Initializing simulation...")
        print(f"   📦 Product: {product}")
        print(f"   🗺  Corridor: {target_corridor}")
        print(f"   ⚙️  Running {self.MONTE_CARLO_RUNS:,} Monte Carlo iterations... (simulated)")

        # Map all slider inputs
        mapped_inputs = {}
        for label, raw_val in scenario.items():
            mapped_inputs[label] = self._map_slider_to_value(label, raw_val)

        # ── SIMULATION CORE (what MC would compute) ──────────────────────────
        supply_factor = mapped_inputs["Supply Volume"]["raw"] / 100.0
        tariff_delta = (mapped_inputs["Tariff Change"]["raw"] - 100) / 10.0
        friction_raw = mapped_inputs["Logistics Friction"]["raw"]
        demand_factor = mapped_inputs["Diaspora Demand"]["raw"] / 100.0

        # Corridor selection
        corridor = next((c for c in ACTIVE_CORRIDORS if c["name"] == target_corridor), ACTIVE_CORRIDORS[0])

        # Transit time with friction applied
        friction_multiplier = 1 + (friction_raw / 200.0) * 0.5
        simulated_transit = round(corridor["base_transit_days"] * friction_multiplier + random.uniform(-0.5, 1.5), 1)

        # Risk score
        risk_score: int = int(corridor["risk_score"])
        if tariff_delta > 3:
            risk_score += 12
        if friction_raw > 120:
            risk_score += 10
        if demand_factor < 0.8:
            risk_score += 8
        risk_score = min(99, int(round(risk_score + random.uniform(-2, 2), 0)))

        # Profit margin simulation
        base_margin_pct = 18.0
        demand_boost = (demand_factor - 1.0) * 15
        tariff_drag = tariff_delta * 2.5
        supply_drag = (supply_factor - 1.0) * 8 if supply_factor > 1.2 else 0
        margin = round(base_margin_pct + demand_boost - tariff_drag - supply_drag + random.uniform(-1, 1), 1)
        margin = max(-5.0, min(40.0, margin))

        # Port metrics (feeds DTLiveMetrics.jsx)
        live_metrics = self._generate_live_metrics(friction_raw, demand_factor)

        # Scenario recommendations (feeds DTScenarioRecs.jsx)
        recommendations = self._generate_recommendations(mapped_inputs, margin, risk_score, target_corridor)

        # Build result
        return {
            "simulation_id": f"SIM-{random.randint(10000, 99999)}",
            "product": product,
            "target_corridor": target_corridor,
            "scenario_inputs": {k: v["display"] for k, v in mapped_inputs.items()},
            "results": {
                "simulated_transit_days": simulated_transit,
                "estimated_profit_margin_pct": margin,
                "route_risk_score": int(risk_score),
                "risk_level": "HIGH" if risk_score > 50 else "MEDIUM" if risk_score > 25 else "LOW",
                "optimal_departure_window": self._get_departure_window(),
                "confidence_interval_95": f"[{margin - 3.5:.1f}%, {margin + 3.5:.1f}%]",
            },
            "live_metrics": live_metrics,
            "ai_recommendations": recommendations,
            "simulated_at": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        }

    def _generate_live_metrics(self, friction_raw: int, demand_factor: float) -> list:
        """
        Simulates live corridor metrics shown in DTLiveMetrics.jsx.
        """
        rotterdam_throughput = round(98.4 - (friction_raw / 200.0) * 15 + random.uniform(-0.5, 0.5), 1)
        jebel_throughput = round(95.1 - (friction_raw / 200.0) * 10 + random.uniform(-0.5, 0.5), 1)
        redsea_risk = "HIGH" if friction_raw > 140 else "MEDIUM" if friction_raw > 80 else "LOW"
        redsea_delay = round((friction_raw / 200.0) * 96 + random.uniform(-5, 5))

        return [
            {
                "port": "Port of Rotterdam",
                "metric": "Throughput",
                "value": f"{rotterdam_throughput}%",
                "status": "Operational",
                "congestion": "Low" if friction_raw < 100 else "Medium",
            },
            {
                "port": "Port of Dubai (Jebel Ali)",
                "metric": "Throughput",
                "value": f"{jebel_throughput}%",
                "status": "Operational",
                "congestion": "Low" if friction_raw < 120 else "Medium",
            },
            {
                "corridor": "Red Sea Corridor",
                "metric": "Risk Level",
                "value": redsea_risk,
                "delay_hours": f"+{redsea_delay}h" if redsea_delay > 0 else "On time",
                "status": "Alert" if redsea_risk == "HIGH" else "Monitor",
            },
            {
                "corridor": "Suez Canal",
                "metric": "Utilization",
                "value": f"{round(75 + demand_factor * 10 + random.uniform(-3, 3), 1)}%",
                "status": "Active",
                "congestion": "Medium",
            }
        ]

    def _generate_recommendations(self, inputs: dict, margin: float, risk: float, corridor: str) -> list:
        """
        AI scenario recommendations (feeds DTScenarioRecs.jsx).
        Simulates what an LLM + optimization model would recommend.
        """
        recs = []

        if risk > 50:
            recs.append({
                "type": "REROUTE",
                "priority": "HIGH",
                "title": "Alternative Route Detected",
                "detail": "Cape of Good Hope route avoids Red Sea risk zone. +4 days transit but -18% risk score.",
                "action": "Switch to CG Route",
                "estimated_impact": f"Risk: {int(risk)} → {int(risk * 0.65)} | Margin: {margin:.1f}% → {margin - 2:.1f}%"
            })

        if inputs["Tariff Change"]["impact"] == "high_cost":
            recs.append({
                "type": "TIMING",
                "priority": "MEDIUM",
                "title": "Delay Shipment by 45 Days",
                "detail": "Tariff review expected next quarter. Holding stock costs less than current tariff penalty.",
                "action": "Schedule for Next Quarter",
                "estimated_impact": f"Margin improvement: +{round(abs((inputs['Tariff Change']['raw'] - 100) / 5), 1)}%"
            })

        if inputs["Supply Volume"]["raw"] > 130:
            recs.append({
                "type": "SPLIT_SHIPMENT",
                "priority": "MEDIUM",
                "title": "Split into Dual-Corridor Shipment",
                "detail": f"60% via {corridor}, 40% via India → Vietnam. Reduces corridor oversupply risk.",
                "action": "Split Shipment",
                "estimated_impact": "Surplus absorption: +22% | Price stability: maintained"
            })

        if inputs["Diaspora Demand"]["impact"] in ("high_demand", "very_high_demand"):
            recs.append({
                "type": "ACCELERATE",
                "priority": "HIGH",
                "title": "Diaspora Demand Spike — Expedite Shipment",
                "detail": "AI detected elevated community demand in destination market. Premium pricing window: 2–3 weeks.",
                "action": "Fast-Track via Air Freight",
                "estimated_impact": f"Revenue uplift: +12–18% on premium batch"
            })

        if not recs:
            recs.append({
                "type": "PROCEED",
                "priority": "LOW",
                "title": "Optimal Conditions Detected",
                "detail": "All parameters within normal range. Proceed with standard shipment plan.",
                "action": "Confirm Shipment",
                "estimated_impact": f"Expected margin: {margin:.1f}%"
            })

        return recs

    def _get_departure_window(self) -> str:
        """Suggest optimal departure date (simulated)."""
        today = datetime.now()
        opt_days = random.randint(3, 12)
        opt_date = today + timedelta(days=opt_days)
        return opt_date.strftime("%d %b %Y") + f" (in {opt_days} days)"


# ─────────────────────────────────────────────────────────────────────────────
# MAIN — Demo Run
# ─────────────────────────────────────────────────────────────────────────────
def main():
    print("=" * 70)
    print("  🌐 TRADEPULSE — Digital Twin Simulator (SIMULATION)")
    print("=" * 70)

    sim = DigitalTwinSimulator()

    # Scenario 1: Default (matches DTSliders.jsx defaults)
    print("\n\n🔷 SCENARIO 1: Default Slider Values (as shown in UI)")
    result = sim.simulate(
        scenario=DEFAULT_SCENARIO,
        product="Basmati Rice (Premium)",
        target_corridor="India → UAE (Dubai)"
    )

    print(f"\n   ✅ Simulation ID   : {result['simulation_id']}")
    print(f"   📦 Product         : {result['product']}")
    print(f"   🗺  Corridor        : {result['target_corridor']}")
    print(f"\n   📊 RESULTS:")
    for k, v in result["results"].items():
        print(f"      {k.replace('_', ' ').title():<35}: {v}")

    print(f"\n   🌍 LIVE PORT METRICS (feeds DTLiveMetrics.jsx):")
    for m in result["live_metrics"]:
        loc = m.get("port") or m.get("corridor")
        print(f"      • {loc:<30} {m['metric']}: {m['value']}  [{m.get('status','')}]")

    print(f"\n   🤖 AI RECOMMENDATIONS (feeds DTScenarioRecs.jsx):")
    for rec in result["ai_recommendations"]:
        print(f"\n      [{rec['priority']}] {rec['type']} — {rec['title']}")
        print(f"      📝 {rec['detail']}")
        print(f"      🎯 Action: {rec['action']}")
        print(f"      📈 Impact: {rec['estimated_impact']}")

    # Scenario 2: High tension scenario
    print(f"\n{'='*70}")
    print("🔴 SCENARIO 2: High Stress Test (High Friction + High Tariff)")
    stress_scenario = {
        "Supply Volume": 160,
        "Tariff Change": 170,
        "Logistics Friction": 165,
        "Diaspora Demand": 45,
    }
    stress_result = sim.simulate(
        scenario=stress_scenario,
        product="Chili Spices (Guntur)",
        target_corridor="India → Vietnam (HCMC)"
    )
    print(f"\n   📊 STRESS TEST RESULTS:")
    for k, v in stress_result["results"].items():
        print(f"      {k.replace('_', ' ').title():<35}: {v}")

    print(f"\n   🤖 RECOMMENDATIONS UNDER STRESS:")
    for rec in stress_result["ai_recommendations"]:
        print(f"      [{rec['priority']}] {rec['type']}: {rec['title']}")
        print(f"      → {rec['action']}  |  {rec['estimated_impact']}")

    print(f"\n{'='*70}")
    print("📤 Export Simulation Report button (in DTSliders.jsx) would output:")
    print("   • PDF with all charts + this data")
    print("   • JSON file for downstream ERP/TMS integration")
    print("=" * 70)


if __name__ == "__main__":
    main()
