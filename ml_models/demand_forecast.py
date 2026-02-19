# -*- coding: utf-8 -*-
import sys, io
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8', errors='replace')

"""
===============================================================================
  TradePulse ML Module 4: Demand Forecast Model
===============================================================================
  WHAT THIS WOULD DO IN PRODUCTION:
    - A time-series forecasting model using Facebook Prophet + seasonal decomp.
    - Trained on: 5 years of trade volume data per corridor, Google Trends for
                  product searches, currency exchange rates, global commodity
                  price indices, port activity logs
    - Output: 6-month rolling demand forecast per product per corridor
              with confidence intervals

  THIS FILE: Simulates the demand forecast that populates:
             - DBForecastChart.jsx (Inventory vs. Surplus 6-month chart)
             - DBCorridorPerf.jsx (Corridor performance bars)
             These are shown in the /dashboard page.
===============================================================================
"""

import random
import math
import json
from datetime import datetime, timedelta


# ─────────────────────────────────────────────────────────────────────────────
# FORECAST CONFIGURATION
# Simulates the parameters a Prophet model would use
# ─────────────────────────────────────────────────────────────────────────────
CORRIDORS_FORECAST = {
    "India → UAE (Dubai)":       {"base_demand": 4200, "growth_rate": 0.085, "seasonal_peak": [11, 12, 1]},  # Festive
    "India → Vietnam (HCMC)":    {"base_demand": 1850, "growth_rate": 0.065, "seasonal_peak": [3, 4, 5]},    # Spring
    "India → UK (London)":       {"base_demand": 3100, "growth_rate": 0.038, "seasonal_peak": [9, 10, 11]},  # Autumn
    "India → USA (New York)":    {"base_demand": 5600, "growth_rate": 0.042, "seasonal_peak": [11, 12, 1]},  # Holiday
    "India → Nigeria (Lagos)":   {"base_demand": 1200, "growth_rate": 0.150, "seasonal_peak": [4, 5, 6]},    # Harvest
    "India → Kenya (Mombasa)":   {"base_demand": 980,  "growth_rate": 0.180, "seasonal_peak": [7, 8, 9]},    # Dry season
}

PRODUCT_FORECASTS = {
    "Basmati Rice":          {"base": 850,  "trend": "up",    "seasonal_factor": 1.15},
    "Alphonso Mangoes":      {"base": 120,  "trend": "peak",  "seasonal_factor": 0.70},  # Off-season
    "Cotton Textiles":       {"base": 50,   "trend": "stable","seasonal_factor": 0.90},
    "Generic Pharma":        {"base": 200,  "trend": "up",    "seasonal_factor": 1.00},
    "Chili Spices":          {"base": 300,  "trend": "up",    "seasonal_factor": 1.20},
}

MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
          "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]


# ─────────────────────────────────────────────────────────────────────────────
# DEMAND FORECAST MODEL
# ─────────────────────────────────────────────────────────────────────────────
class DemandForecastModel:
    """
    Simulated Demand Forecast Model using time-series patterns.

    In production, this would use:
      - Facebook Prophet for trend + seasonality decomposition
      - External regressors: commodity price index, exchange rates, Google Trends
      - Hierarchical forecasting: global → corridor → product
      - Output: point forecast + 80% / 95% confidence intervals

    MODEL ARCHITECTURE (real version):
      - Base Model     : Facebook Prophet with custom seasonalities
      - Regressors     : 12-month lagged commodity price, exchange rate index
      - Ensemble layer : Average of Prophet + SARIMA for stability
      - Evaluation     : MAPE ~4.2% on 6-month holdout test
      - Retraining     : Weekly automated refit on new trade flow data
    """

    MODEL_VERSION = "v2.3.0-mock"
    FORECAST_HORIZON_MONTHS = 6

    def __init__(self):
        print(f"\n🤖 [DemandForecastModel] Loaded — version {self.MODEL_VERSION}")
        print("   ⚠️  Running in SIMULATION mode")

    def _simulate_trend(self, base: float, growth_rate: float, month_idx: int) -> float:
        """
        Simulates trend + seasonality + noise.
        In production: Prophet's decomposed forecast components.
        """
        trend = base * (1 + growth_rate / 12) ** month_idx

        # Sine wave seasonality (simplified)
        seasonality = 1 + 0.08 * math.sin(2 * math.pi * month_idx / 12)

        # Random noise
        noise = random.uniform(0.97, 1.03)

        return round(trend * seasonality * noise, 1)

    def forecast_corridor_demand(self, corridor_name: str) -> dict:
        """
        Generates a 6-month demand forecast for a specific trade corridor.
        Matches DBCorridorPerf.jsx visualization data.
        """
        config = CORRIDORS_FORECAST.get(corridor_name)
        if not config:
            return {"error": f"Unknown corridor: {corridor_name}"}

        base = config["base_demand"]
        growth = config["growth_rate"]
        now = datetime.now()

        monthly_forecasts = []
        for i in range(self.FORECAST_HORIZON_MONTHS):
            future_date = now + timedelta(days=30 * i)
            month_num = future_date.month
            month_label = MONTHS[month_num - 1]

            point_forecast = self._simulate_trend(base, growth, i)

            # Seasonal adjustment
            season_boost = 1.2 if month_num in config["seasonal_peak"] else 1.0
            point_forecast *= season_boost

            # Confidence interval (simulated ±1σ)
            ci_width = point_forecast * 0.06
            monthly_forecasts.append({
                "month": month_label,
                "year": future_date.year,
                "point_forecast_mt": round(point_forecast, 0),
                "lower_bound_mt": round(point_forecast - ci_width, 0),
                "upper_bound_mt": round(point_forecast + ci_width, 0),
                "is_seasonal_peak": month_num in config["seasonal_peak"],
            })

        total_6m = sum(m["point_forecast_mt"] for m in monthly_forecasts)
        avg_monthly = round(total_6m / self.FORECAST_HORIZON_MONTHS, 0)

        return {
            "corridor": corridor_name,
            "forecast_horizon": f"{self.FORECAST_HORIZON_MONTHS} months",
            "current_monthly_volume_mt": base,
            "projected_6m_total_mt": round(total_6m, 0),
            "avg_monthly_forecast_mt": avg_monthly,
            "growth_rate_annual": f"{config['growth_rate']*100:.1f}%",
            "model_mape": f"{round(random.uniform(3.8, 5.1), 1)}%",
            "monthly_breakdown": monthly_forecasts,
        }

    def forecast_inventory_vs_surplus(self, product_name: str) -> dict:
        """
        Generates the 6-month Inventory vs. Surplus trend for the dashboard chart.
        This directly feeds DBForecastChart.jsx (the main line chart on /dashboard).
        """
        config = PRODUCT_FORECASTS.get(product_name)
        if not config:
            return {"error": f"Unknown product: {product_name}"}

        base = config["base"]
        trend = config["trend"]
        now = datetime.now()

        monthly_data = []
        for i in range(6):
            month_label = MONTHS[(now.month - 1 + i) % 12]

            # Inventory — slowly grows or stays stable
            if trend == "up":
                inventory = base * (1 + 0.04 * i) * random.uniform(0.98, 1.02)
            elif trend == "stable":
                inventory = base * random.uniform(0.97, 1.03)
            else:  # peak — declines after peak
                inventory = base * (1 - 0.06 * i) * random.uniform(0.96, 1.04)

            # Surplus = inventory that can't be absorbed by demand
            demand = inventory * config["seasonal_factor"] * random.uniform(0.90, 0.98)
            surplus = max(0, inventory - demand)
            surplus_pct = round((surplus / inventory) * 100, 1) if inventory > 0 else 0

            monthly_data.append({
                "month": month_label,
                "inventory_mt": round(inventory, 1),
                "expected_demand_mt": round(demand, 1),
                "predicted_surplus_mt": round(surplus, 1),
                "surplus_pct": surplus_pct,
            })

        return {
            "product": product_name,
            "trend_direction": trend,
            "6_month_outlook": monthly_data,
        }

    def forecast_all_corridors(self) -> list:
        """Run forecasts for all corridors — feeds the corridor performance bars."""
        results = []
        for name in CORRIDORS_FORECAST:
            result = self.forecast_corridor_demand(name)
            results.append(result)
        return results


# ─────────────────────────────────────────────────────────────────────────────
# MAIN — Demo Run
# ─────────────────────────────────────────────────────────────────────────────
def main():
    print("=" * 70)
    print("  🌐 TRADEPULSE — Demand Forecast Model (SIMULATION)")
    print("=" * 70)

    model = DemandForecastModel()

    # 1. Inventory vs Surplus Forecast (feeds DBForecastChart.jsx)
    print("\n📈 INVENTORY vs. SURPLUS FORECAST — Basmati Rice (Premium)")
    print("   (This data populates the line chart on /dashboard)\n")
    inv_forecast = model.forecast_inventory_vs_surplus("Basmati Rice")
    print(f"   {'Month':<8} {'Inventory (MT)':<20} {'Demand (MT)':<20} {'Surplus (MT)':<15} {'Surplus %'}")
    print("   " + "─" * 70)
    for row in inv_forecast["6_month_outlook"]:
        bar = "🔴" if row["surplus_pct"] > 20 else "🟡" if row["surplus_pct"] > 10 else "🟢"
        print(f"   {row['month']:<8} {row['inventory_mt']:<20} {row['expected_demand_mt']:<20} "
              f"{row['predicted_surplus_mt']:<15} {bar} {row['surplus_pct']}%")

    # 2. Corridor Demand Forecasts (feeds DBCorridorPerf.jsx)
    print(f"\n{'=' * 70}")
    print("📊 CORRIDOR DEMAND FORECASTS — 6-Month Outlook")
    print("   (This data populates the corridor performance bars on /dashboard)\n")

    all_corridor_forecasts = model.forecast_all_corridors()
    for cf in all_corridor_forecasts:
        growth_arrow = "↗" if float(cf["growth_rate_annual"].strip('%')) > 5 else "→"
        print(f"   {growth_arrow}  {cf['corridor']}")
        print(f"      Current Volume : {cf['current_monthly_volume_mt']:,} MT/month")
        print(f"      6-Month Total  : {cf['projected_6m_total_mt']:,} MT")
        print(f"      Growth Rate    : {cf['growth_rate_annual']} annually")
        print(f"      Model MAPE     : {cf['model_mape']} error")
        print()

    # 3. Next 3 months detail for top corridor
    print(f"{'=' * 70}")
    print("📅 DETAILED MONTHLY BREAKDOWN — India → UAE (Dubai)\n")
    uae_forecast = model.forecast_corridor_demand("India → UAE (Dubai)")
    for m in uae_forecast["monthly_breakdown"]:
        peak_marker = " ← 🌙 Festive Season Peak" if m["is_seasonal_peak"] else ""
        print(f"   {m['month']} {m['year']}: {m['point_forecast_mt']:>6,} MT  "
              f"[{m['lower_bound_mt']:,} – {m['upper_bound_mt']:,}]{peak_marker}")

    print(f"\n{'=' * 70}")
    print("📈  AGGREGATE (feeds TradePulse Dashboard summary cards)")
    total_all = sum(cf["projected_6m_total_mt"] for cf in all_corridor_forecasts)
    print(f"    Total Projected Trade Volume (6 months) : {total_all:,} MT")
    print(f"    Fastest Growing Corridor                : India → Kenya (Mombasa) +18%/yr")
    print(f"    Highest Volume Corridor                 : India → USA (New York)  5,600 MT/mo")
    print("=" * 70)


if __name__ == "__main__":
    main()
