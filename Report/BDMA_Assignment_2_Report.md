# BDMA Assignment 2: OTT Platform Analytics

## Business context

This project uses Netflix Global Top 10 as the business context for an academic OTT platform analytics exercise. It analyses a simulated four-week dataset containing 40 title-week records. The purpose is to demonstrate aggregation and interpretation, not to report official Netflix performance.

**Data note:** All records and statistics are simulated. They are not official Netflix data or verified viewing figures.

## Problem 1: English versus non-English viewing performance

The analysis groups chart records by language and calculates total viewing hours and each group's share of overall viewing hours.

| Language group | Viewing hours (millions) | Share |
|---|---:|---:|
| English | 1,301.3 | 51.54% |
| Non-English | 1,223.7 | 48.46% |
| **Total** | **2,525.0** | **100.00%** |

English titles contribute 77.6 million more viewing hours than non-English titles, a difference of approximately 3.07 percentage points in share. English titles therefore lead slightly in this simulated sample.

**Formula:** Viewing-hour share = (language-group viewing hours / total viewing hours) × 100.

## Problem 2: Chart position and following-week return

Ranks 1 to 5 are classified as **Top 5**, and ranks 6 to 10 as **Ranks 6-10**. An appearance is eligible when a subsequent week's chart exists. It is counted as returning only when the same title appears in that immediately following week's chart.

| Rank group | Eligible appearances | Returning appearances | Return rate |
|---|---:|---:|---:|
| Top 5 | 15 | 15 | 100% |
| Ranks 6-10 | 15 | 15 | 100% |

Weeks 1 to 3 contribute 30 eligible appearances. Week 4 is excluded because the dataset contains no Week 5 chart. Every title in each eligible week appears again in the immediately following week. The simulated sample therefore shows no difference in return rate between the two rank groups.

**Formula:** Return rate = (returning appearances / eligible appearances) × 100.

## Data validation and method

The return outcome was recalculated by matching each title to the next week's chart. The CSV's pre-filled `returned_next_week` field contains 13 mismatches against this direct title-and-week comparison, so it should not be used as the analytical source of truth. The accompanying MongoDB pipeline derives return status through a self-lookup against the following week's chart.

The language analysis uses grouping and percentage calculation. The return analysis uses a self-lookup, eligibility filtering, conditional aggregation, and percentage calculation. No live MongoDB database was created or populated for this assignment.

## Interpretation and limitations

The language totals are close in this sample, with English titles holding a modest lead. The equal return rates indicate that the constructed data does not show a rank-group difference in following-week chart presence.

The dataset is synthetic, small, and limited to four weeks. The 100% return rates are a property of this constructed sample and cannot be generalised to Netflix audiences, customer loyalty, or actual platform performance. A chart return is only a limited proxy for continued chart presence, not a direct measure of audience loyalty or satisfaction.
