# -*- coding: utf-8 -*-
import sys, io
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8', errors='replace')

"""
===============================================================================
  TradePulse ML Module 3: SECV Score Calculator
===============================================================================
  SECV = Supplier Export Capability Verification

  WHAT THIS WOULD DO IN PRODUCTION:
    - A multi-factor scoring model that assesses an SME's readiness to export
    - Combines: compliance history, documentation quality, logistics capability,
                financial credibility, product certifications, past export record
    - Uses a weighted scoring matrix + trained Random Forest classifier
    - Output: SECV score (0–100) + category breakdown + improvement suggestions

  THIS FILE: Simulates the SECV calculation engine with realistic sub-scores
             that match the TradePulse Dashboard UI (DBStatCards, DBCompliance).
===============================================================================
"""

import random
import json
from datetime import datetime


# ─────────────────────────────────────────────────────────────────────────────
# SECV SCORING FACTORS
# Each factor has a max weight. Total = 100 points.
# ─────────────────────────────────────────────────────────────────────────────
SECV_FACTORS = {
    "Regulatory Compliance":     {"weight": 25, "description": "Trade laws, customs, FSSAI/FDA"},
    "Documentation Quality":     {"weight": 20, "description": "Invoice, CoO, BoL, SDS accuracy"},
    "Logistics Capability":      {"weight": 20, "description": "Cold chain, warehousing, carrier network"},
    "Financial Credibility":     {"weight": 15, "description": "Credit score, payment history, insurance"},
    "Product Certifications":    {"weight": 12, "description": "ISO, HACCP, organic, Halal, FDA"},
    "Past Export Performance":   {"weight": 8,  "description": "Track record of successful shipments"},
}

# Mock SME profiles (match the UI data in DBStatCards.jsx)
SME_PROFILES = [
    {
        "sme_id": "SME-001",
        "company_name": "AgroPunjab Coop",
        "product_category": "Agriculture",
        "years_in_business": 12,
        "target_corridor": "India → UAE",
        "raw_factor_scores": {
            "Regulatory Compliance":   96,  # Full compliance
            "Documentation Quality":   94,
            "Logistics Capability":    88,
            "Financial Credibility":   92,
            "Product Certifications":  90,
            "Past Export Performance": 95,
        }
    },
    {
        "sme_id": "SME-002",
        "company_name": "Ratnagiri Exports",
        "product_category": "Perishables",
        "years_in_business": 5,
        "target_corridor": "India → USA",
        "raw_factor_scores": {
            "Regulatory Compliance":   70,
            "Documentation Quality":   60,
            "Logistics Capability":    75,   # Cold chain issues
            "Financial Credibility":   65,
            "Product Certifications":  55,   # Missing FDA paperwork
            "Past Export Performance": 60,
        }
    },
    {
        "sme_id": "SME-003",
        "company_name": "Tirupur Mills",
        "product_category": "Textiles",
        "years_in_business": 20,
        "target_corridor": "India → UK",
        "raw_factor_scores": {
            "Regulatory Compliance":   88,
            "Documentation Quality":   92,
            "Logistics Capability":    85,
            "Financial Credibility":   90,
            "Product Certifications":  80,
            "Past Export Performance": 92,
        }
    },
    {
        "sme_id": "SME-004",
        "company_name": "MedLife Solutions",
        "product_category": "Pharma",
        "years_in_business": 8,
        "target_corridor": "India → USA",
        "raw_factor_scores": {
            "Regulatory Compliance":   98,   # FDA approved
            "Documentation Quality":   96,
            "Logistics Capability":    92,
            "Financial Credibility":   94,
            "Product Certifications":  98,   # Multiple certs
            "Past Export Performance": 97,
        }
    },
    {
        "sme_id": "SME-005",
        "company_name": "Guntur Trading Co.",
        "product_category": "Spices",
        "years_in_business": 3,
        "target_corridor": "India → Vietnam",
        "raw_factor_scores": {
            "Regulatory Compliance":   40,   # Non-compliant in several areas
            "Documentation Quality":   38,
            "Logistics Capability":    55,
            "Financial Credibility":   45,
            "Product Certifications":  30,   # Very few certs
            "Past Export Performance": 25,   # No track record
        }
    },
]


# ─────────────────────────────────────────────────────────────────────────────
# SECV SCORING ENGINE
# ─────────────────────────────────────────────────────────────────────────────
class SECVScorer:
    """
    Simulated SECV (Supplier Export Capability Verification) Scoring Model.

    In production, this would:
      1. Pull compliance records from government API (DGFT, customs)
      2. Parse uploaded documents via NLP to assess quality
      3. Query financial APIs for creditworthiness
      4. Apply Random Forest classifier to predict score category
      5. Auto-generate a gap analysis report

    MODEL ARCHITECTURE (real version):
      - Document Quality NLP : DistilBERT fine-tuned on trade documents
      - Compliance Checker   : Rules engine + penalty matrix from DGFT database
      - Financial Scorer     : Gradient Boosted Trees on payment/credit features
      - Final Scorer         : Weighted average with confidence bounds
      - Certification DB     : Lookup against ISO/FDA/HACCP registries
    """

    MODEL_VERSION = "v3.0.0-mock"

    # SECV Tier thresholds (matches UI badge labels)
    TIERS = [
        (90, "Platinum", "🏆", "Eligible for all corridors + priority clearance"),
        (80, "Gold",     "🥇", "Eligible for most corridors — minor gaps"),
        (65, "Silver",   "🥈", "Limited corridors — improve 2-3 areas"),
        (50, "Bronze",   "🥉", "High-risk corridors blocked — needs improvement"),
        (0,  "Unrated",  "⚠️",  "Export not recommended — significant compliance gaps"),
    ]

    def __init__(self):
        print(f"\n🤖 [SECVScorer] Loaded — version {self.MODEL_VERSION}")
        print("   ⚠️  Running in SIMULATION mode")

    def calculate(self, profile: dict) -> dict:
        """
        Calculate the SECV score for an SME profile.
        Returns full breakdown with sub-scores, tier, and improvement plan.
        """
        factor_scores = profile["raw_factor_scores"]
        weighted_scores = {}
        total_score = 0.0

        for factor, config in SECV_FACTORS.items():
            raw = factor_scores.get(factor, 50)
            # Add slight noise (simulates model input uncertainty)
            noisy_raw = min(100, max(0, raw + random.uniform(-1, 1)))
            weighted = round((noisy_raw / 100) * config["weight"], 2)
            weighted_scores[factor] = {
                "raw_score": round(noisy_raw, 1),
                "weighted_score": weighted,
                "max_weight": config["weight"],
                "description": config["description"],
            }
            total_score += weighted

        total_score = round(total_score, 1)

        # Determine tier
        tier_label, tier_icon, tier_desc = "Unrated", "⚠️", "No tier"
        for threshold, label, icon, desc in self.TIERS:
            if total_score >= threshold:
                tier_label, tier_icon, tier_desc = label, icon, desc
                break

        # Gap analysis — find weakest areas
        gaps = sorted(
            weighted_scores.items(),
            key=lambda x: (x[1]["raw_score"] / 100) - (x[1]["max_weight"] / 25)
        )
        improvement_plan = self._generate_improvement_plan(gaps[:2], profile)

        return {
            "sme_id": profile["sme_id"],
            "company_name": profile["company_name"],
            "product_category": profile["product_category"],
            "target_corridor": profile["target_corridor"],
            "secv_score": total_score,
            "tier": tier_label,
            "tier_icon": tier_icon,
            "tier_description": tier_desc,
            "factor_breakdown": weighted_scores,
            "weakest_areas": [g[0] for g in gaps[:2]],
            "improvement_plan": improvement_plan,
            "scored_at": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        }

    def _generate_improvement_plan(self, weak_factors: list, profile: dict) -> list:
        """
        Generates actionable improvement steps based on the weakest factors.
        In production: generated by an LLM + regulatory knowledge base.
        """
        action_map = {
            "Regulatory Compliance":
                "📋 File pending compliance declarations with DGFT. Enroll in AEO (Authorized Economic Operator) scheme.",
            "Documentation Quality":
                "📄 Digitize BoL and CoO documents. Use TradePulse's AI document checker to validate before submission.",
            "Logistics Capability":
                "🚚 Partner with a 3PL provider that covers cold chain to your target market. Verify IICL container standards.",
            "Financial Credibility":
                "💳 Register for ECGC coverage. Submit last 3 years of audited financials to corridor authority.",
            "Product Certifications":
                "✅ Apply for FSSAI Export Licence + target-market certification (e.g., FDA for USA, CE for EU).",
            "Past Export Performance":
                "📊 Start with a trial micro-shipment via an established freight forwarder to build track record.",
        }
        plan = []
        for factor_name, _ in weak_factors:
            plan.append({
                "area": factor_name,
                "action": action_map.get(factor_name, "Consult a trade compliance expert."),
                "estimated_score_gain": f"+{random.randint(5, 15)} points"
            })
        return plan


# ─────────────────────────────────────────────────────────────────────────────
# MAIN — Demo Run
# ─────────────────────────────────────────────────────────────────────────────
def main():
    print("=" * 70)
    print("  🌐 TRADEPULSE — SECV Score Calculator (SIMULATION)")
    print("=" * 70)

    scorer = SECVScorer()
    all_results = []

    for profile in SME_PROFILES:
        result = scorer.calculate(profile)
        all_results.append(result)

        print(f"\n{'─'*70}")
        print(f"{result['tier_icon']}  {result['company_name']}  [{result['product_category']}]")
        print(f"   Target Corridor : {result['target_corridor']}")
        print(f"   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━")
        print(f"   SECV Score      : {result['secv_score']} / 100   →  {result['tier']} Tier")
        print(f"   Status          : {result['tier_description']}")
        print(f"\n   📊 Factor Breakdown:")
        for factor, data in result["factor_breakdown"].items():
            bar = "█" * int(data["raw_score"] / 10) + "░" * (10 - int(data["raw_score"] / 10))
            print(f"      {factor:<30} [{bar}] {data['raw_score']:>5}/100  (weighted: {data['weighted_score']}/{data['max_weight']})")
        if result["improvement_plan"]:
            print(f"\n   🔧 Improvement Plan:")
            for step in result["improvement_plan"]:
                print(f"      ⚡ {step['area']}: {step['action']}")
                print(f"         Expected gain: {step['estimated_score_gain']}")

    # Aggregate dashboard metric (matches DBStatCards.jsx: "Avg. SECV Score: 84.2")
    avg_score = round(sum(r["secv_score"] for r in all_results) / len(all_results), 1)
    print(f"\n{'=' * 70}")
    print("📈  DASHBOARD AGGREGATE (feeds DBStatCards.jsx in TradePulse UI)")
    print(f"    Average SECV Score across all SMEs : {avg_score} / 100")
    print(f"    Platinum Tier SMEs : {sum(1 for r in all_results if r['tier'] == 'Platinum')}")
    print(f"    Gold Tier SMEs     : {sum(1 for r in all_results if r['tier'] == 'Gold')}")
    print(f"    Below Silver (risk): {sum(1 for r in all_results if r['secv_score'] < 65)}")
    print("=" * 70)


if __name__ == "__main__":
    main()
