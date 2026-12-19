# Business Analysis

## Questions and measures

### 1. Language performance

Group records by `language_group` and calculate:
- Total viewing hours.
- Share of total viewing hours.

Formula:

`Viewing-hour share (%) = (group viewing hours / overall viewing hours) * 100`

### 2. Rank group and following-week return

Classify ranks 1 to 5 as `Top 5` and ranks 6 to 10 as `Ranks 6-10`.

For each chart appearance with a following week available:
- Count one eligible appearance.
- Check whether the same title appears in the immediately following week.
- Count it as returning when a match exists.

Formula:

`Return rate (%) = (returning appearances / eligible appearances) * 100`

## Data handling

The final week is excluded from return-rate eligibility because the dataset does not contain a subsequent week for comparison. Matching is based on title identity across adjacent weeks.

## Data status

All records are simulated. They are not official Netflix data. Calculated outputs should be described as simulated results only.