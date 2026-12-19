# Business Analysis

## Questions and measures

### 1. Language performance

Group records by `language_group` and calculate total viewing hours and share of total viewing hours.

**Formula:** `Viewing-hour share (%) = (group viewing hours / overall viewing hours) * 100`

**Verified result from the simulated CSV:**
- English: 1,301.3 million hours (51.54%).
- Non-English: 1,223.7 million hours (48.46%).
- Overall: 2,525.0 million hours.
- English lead: 77.6 million hours, or 3.07 percentage points of share.

### 2. Rank group and following-week return

Classify ranks 1 to 5 as `Top 5` and ranks 6 to 10 as `Ranks 6-10`.

For each chart appearance with a following week available, check whether the same title appears in the immediately following week's chart.

**Formula:** `Return rate (%) = (returning appearances / eligible appearances) * 100`

**Verified result:**
- Top 5: 15 returning appearances / 15 eligible appearances = 100%.
- Ranks 6-10: 15 returning appearances / 15 eligible appearances = 100%.

Week 4 is excluded because no following week is available. The CSV's pre-filled `returned_next_week` field has 13 mismatches when compared with direct matching of title and adjacent week. Use the direct matching method, not the pre-filled flag.

## Data status and limitation

All records and outputs are simulated, not official Netflix data. The 100% return rates are a property of this small four-week constructed sample and should not be generalised to actual platform performance.
