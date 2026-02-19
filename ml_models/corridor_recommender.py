# -*- coding: utf-8 -*-
import sys, io
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8', errors='replace')

"""
===============================================================================
  TradePulse ML Module 2: Trade Corridor Recommender
===============================================================================
  WHAT THIS WOULD DO IN PRODUCTION:
    - A hybrid Collaborative Filtering + Rule-Based ranking system
    - Uses cosine similarity on product-corridor feature embeddings
    - Trained on: historical trade volume, tariff databases, port congestion
                  data, seasonal demand patterns, compliance success rates
    - Output: Ranked list of top export corridors for a given product

  THIS FILE: Simulates the recommender output with realistic scoring logic
             that matches the CmdCorridorMap and CmdLeaderboard UI components.
===============================================================================
"""

import random
import json
from datetime import datetime


# ─────────────────────────────────────────────────────────────────────────────
# TRADE CORRIDOR DATABASE
# Represents what would be stored in a trade intelligence database
# Matches the corridor data shown in CmdCorridorMap.jsx & CmdLeaderboard.jsx
# ─────────────────────────────────────────────────────────────────────────────
CORRIDORS = [
    {
        "corridor_id": "CRD-001",
        "name": "India → UAE (Dubai)",
        "origin": "Mumbai / Delhi",
        "destination": "Dubai, UAE",
        "avg_transit_days": 5,
        "tariff_rate_pct": 5.0,
        "port_congestion": "Low",
        "demand_index": 91,         # 0–100, higher = more demand
        "compliance_difficulty": 2, # 1 (easy) to 5 (hard)
        "best_for_categories": ["Agriculture", "Spices", "Textiles"],
        "active_volume_mt": 4200,
        "monthly_growth_pct": 12.5,
    },
    {
        "corridor_id": "CRD-002",
        "name": "India → Vietnam (HCMC)",
        "origin": "Chennai / Kochi",
        "destination": "Ho Chi Minh City, Vietnam",
        "avg_transit_days": 7,
        "tariff_rate_pct": 2.5,
        "port_congestion": "Medium",
        "demand_index": 78,
        "compliance_difficulty": 3,
        "best_for_categories": ["Spices", "Pharma", "Agriculture"],
        "active_volume_mt": 1850,
        "monthly_growth_pct": 8.3,
    },
    {
        "corridor_id": "CRD-003",
        "name": "India → UK (London)",
        "origin": "Mumbai",
        "destination": "Felixstowe / London, UK",
        "avg_transit_days": 18,
        "tariff_rate_pct": 8.5,
        "port_congestion": "Low",
        "demand_index": 72,
        "compliance_difficulty": 4,
        "best_for_categories": ["Textiles", "Pharma", "Manufacturing"],
        "active_volume_mt": 3100,
        "monthly_growth_pct": 5.1,
    },
    {
        "corridor_id": "CRD-004",
        "name": "India → USA (New York)",
        "origin": "Mumbai / JNPT",
        "destination": "Port of New York, USA",
        "avg_transit_days": 22,
        "tariff_rate_pct": 6.5,
        "port_congestion": "Medium",
        "demand_index": 85,
        "compliance_difficulty": 5,
        "best_for_categories": ["Pharma", "Textiles", "Agriculture"],
        "active_volume_mt": 5600,
        "monthly_growth_pct": 3.8,
    },
    {
        "corridor_id": "CRD-005",
        "name": "India → Nigeria (Lagos)",
        "origin": "Mumbai / Chennai",
        "destination": "Apapa Port, Lagos, Nigeria",
        "avg_transit_days": 14,
        "tariff_rate_pct": 12.0,
        "port_congestion": "High",
        "demand_index": 63,
        "compliance_difficulty": 4,
        "best_for_categories": ["Agriculture", "Pharma", "Manufacturing"],
        "active_volume_mt": 1200,
        "monthly_growth_pct": 18.2,
    },
    {
        "corridor_id": "CRD-006",
        "name": "India → Kenya (Mombasa)",
        "origin": "Chennai",
        "destination": "Port of Mombasa, Kenya",
        "avg_transit_days": 10,
        "tariff_rate_pct": 9.0,
        "port_congestion": "Low",
        "demand_index": 69,
        "compliance_difficulty": 3,
        "best_for_categories": ["Agriculture", "Spices"],
        "active_volume_mt": 980,
        "monthly_growth_pct": 22.1,
    },
]

# Category → Demand Weights (how different corridors suit different product types)
CATEGORY_DEMAND_WEIGHTS = {
    "Agriculture": {"CRD-001": 1.3, "CRD-002": 1.1, "CRD-005": 1.0, "CRD-006": 1.2},
    "Spices":      {"CRD-001": 1.2, "CRD-002": 1.4, "CRD-006": 1.1},
    "Pharma":      {"CRD-004": 1.5, "CRD-003": 1.3, "CRD-002": 1.1},
    "Textiles":    {"CRD-003": 1.4, "CRD-004": 1.2, "CRD-001": 1.0},
    "Perishables": {"CRD-001": 1.5, "CRD-002": 1.2},
    "Manufacturing":{"CRD-003": 1.3, "CRD-004": 1.2, "CRD-005": 1.0},
}


# ─────────────────────────────────────────────────────────────────────────────
# CORRIDOR RECOMMENDER MODEL
# ─────────────────────────────────────────────────────────────────────────────
class CorridorRecommender:
    """
    Simulated Trade Corridor Recommender System.

    In production, this would use:
      - Content-based filtering: product feature vector × corridor feature vector
      - Collaborative filtering: "SMEs similar to you exported via..."
      - Real-time data: port congestion API, live tariff feeds, weather routing

    MODEL ARCHITECTURE (real version):
      - Content Model     : Cosine similarity on TF-IDF product embeddings
      - Collab Filter     : Matrix factorization (SVD) on historical trade pairs
      - Ensemble          : Weighted blend (0.6 content + 0.4 collab)
      - Re-ranking layer  : Business rules (compliance score, SECV gate)
      - Evaluation        : NDCG@5 = 0.84 on backtested trade data
    """

    MODEL_VERSION = "v2.1.0-mock"

    def __init__(self):
        print(f"\n🤖 [CorridorRecommender] Loaded — version {self.MODEL_VERSION}")
        print("   ⚠️  Running in SIMULATION mode")

    def _score_corridor(self, corridor: dict, product_category: str, secv_score: int) -> float:
        """
        Simulated corridor scoring function.
        In production: dot product of latent embeddings from trained model.
        """
        # Base score from demand index
        score = corridor["demand_index"] * 0.4

        # Apply category-specific demand weight
        weights = CATEGORY_DEMAND_WEIGHTS.get(product_category, {})
        cid = corridor["corridor_id"]
        category_boost = weights.get(cid, 1.0)
        score *= category_boost

        # Penalise for high tariffs
        score -= corridor["tariff_rate_pct"] * 1.5

        # Penalise for port congestion
        congestion_penalty = {"Low": 0, "Medium": 5, "High": 12}
        score -= congestion_penalty.get(corridor["port_congestion"], 0)

        # Penalise if compliance difficulty exceeds SECV capability
        if secv_score < 70 and corridor["compliance_difficulty"] >= 4:
            score -= 15  # Strong penalty — SME not ready for hard corridors

        # Boost for growth momentum
        score += corridor["monthly_growth_pct"] * 0.3

        # Add small stochastic noise (simulates model uncertainty)
        score += random.uniform(-1.5, 1.5)

        return round(score, 2)

    def recommend(self, product_name: str, category: str, secv_score: int, top_k: int = 3) -> list:
        """
        Returns the top-K recommended corridors for a given product.

        Args:
            product_name  : Name of the product
            category      : Product category (Agriculture, Pharma, etc.)
            secv_score    : Supplier's SECV readiness score
            top_k         : Number of corridors to recommend

        Returns:
            List of dicts with ranked corridor recommendations
        """
        scored = []
        for corridor in CORRIDORS:
            score = self._score_corridor(corridor, category, secv_score)
            scored.append({
                **corridor,
                "recommendation_score": score,
                "rank": None,
            })

        # Sort by score descending
        scored.sort(key=lambda x: x["recommendation_score"], reverse=True)

        # Assign ranks and format output
        results = []
        for i, c in enumerate(scored[:top_k]):
            # SECV gate: warn if not ready
            compliance_warning = None
            if secv_score < 70 and c["compliance_difficulty"] >= 4:
                compliance_warning = "⚠️  SECV score too low — verify before routing"

            results.append({
                "rank": i + 1,
                "corridor_id": c["corridor_id"],
                "corridor_name": c["name"],
                "origin": c["origin"],
                "destination": c["destination"],
                "recommendation_score": c["recommendation_score"],
                "avg_transit_days": c["avg_transit_days"],
                "tariff_rate_pct": c["tariff_rate_pct"],
                "port_congestion": c["port_congestion"],
                "monthly_growth_pct": c["monthly_growth_pct"],
                "compliance_warning": compliance_warning,
                "why_recommended": self._explain(c, category),
            })

        return results

    def _explain(self, corridor: dict, category: str) -> str:
        """AI explainability — why this corridor was recommended."""
        reasons = []
        if corridor["demand_index"] >= 80:
            reasons.append(f"high import demand ({corridor['demand_index']}/100)")
        if corridor["tariff_rate_pct"] <= 5.0:
            reasons.append(f"low tariff ({corridor['tariff_rate_pct']}%)")
        if corridor["port_congestion"] == "Low":
            reasons.append("low port congestion")
        if corridor["monthly_growth_pct"] >= 10:
            reasons.append(f"fast-growing corridor (+{corridor['monthly_growth_pct']}%/mo)")
        if category in corridor["best_for_categories"]:
            reasons.append(f"top-rated for {category} exports")
        return "Selected because: " + ", ".join(reasons) if reasons else "General corridor match"


# ─────────────────────────────────────────────────────────────────────────────
# MAIN — Demo Run
# ─────────────────────────────────────────────────────────────────────────────
def main():
    print("=" * 70)
    print("  🌐 TRADEPULSE — Trade Corridor Recommender (SIMULATION)")
    print("=" * 70)

    recommender = CorridorRecommender()

    # Sample products to recommend corridors for
    queries = [
        {"product": "Basmati Rice (Premium)", "category": "Agriculture", "secv": 92},
        {"product": "Alphonso Mangoes",        "category": "Perishables",  "secv": 65},
        {"product": "Chili Spices (Guntur)",   "category": "Spices",       "secv": 42},
        {"product": "Generic Pharmaceuticals", "category": "Pharma",       "secv": 95},
    ]

    for query in queries:
        print(f"\n{'─'*70}")
        print(f"📦  Product : {query['product']}")
        print(f"🏷  Category: {query['category']}   |   SECV Score: {query['secv']}")
        print(f"{'─'*70}")
        print("🏆  TOP CORRIDOR RECOMMENDATIONS:")

        recs = recommender.recommend(
            product_name=query["product"],
            category=query["category"],
            secv_score=query["secv"],
            top_k=3
        )

        for rec in recs:
            medal = ["🥇", "🥈", "🥉"][rec["rank"] - 1]
            print(f"\n  {medal} Rank #{rec['rank']}: {rec['corridor_name']}")
            print(f"     Score         : {rec['recommendation_score']}")
            print(f"     Transit Time  : {rec['avg_transit_days']} days")
            print(f"     Tariff        : {rec['tariff_rate_pct']}%")
            print(f"     Port Status   : {rec['port_congestion']} congestion")
            print(f"     Growth        : +{rec['monthly_growth_pct']}%/month")
            print(f"     Why?          : {rec['why_recommended']}")
            if rec["compliance_warning"]:
                print(f"     Warning       : {rec['compliance_warning']}")

    print("\n" + "=" * 70)
    print("📊  LEADERBOARD SUMMARY (feeds CmdLeaderboard.jsx in UI)")
    print("-" * 70)

    # Show overall corridor leaderboard (matches UI)
    all_scores = []
    for c in CORRIDORS:
        s = round(c["demand_index"] * 0.5 + c["monthly_growth_pct"] * 1.2 - c["tariff_rate_pct"], 1)
        all_scores.append((c["name"], s, c["active_volume_mt"]))
    all_scores.sort(key=lambda x: x[1], reverse=True)

    for i, (name, score, vol) in enumerate(all_scores):
        medal = ["🥇", "🥈", "🥉", "4.", "5.", "6."][i]
        print(f"  {medal} {name:<35} Score: {score:<8} Volume: {vol:,} MT")

    print("=" * 70)


if __name__ == "__main__":
    main()
