# Verified Findings and Calculation Notes

Dataset: `Dataset/netflix_global_top10_simulated.csv`

- Records: 40 title-week rows across 4 weeks.
- English viewing hours: 1,301.3 million across 20 rows.
- Non-English viewing hours: 1,223.7 million across 20 rows.
- Overall viewing hours: 2,525.0 million.
- English share: 51.54%.
- Non-English share: 48.46%.
- Eligible return observations: 30 (Weeks 1 to 3 only).
- Top 5: 15 eligible, 15 returned, 100%.
- Ranks 6-10: 15 eligible, 15 returned, 100%.
- Pre-filled `returned_next_week` flags that disagree with adjacent-week title matching: 13.

Return status is calculated from title presence in the immediately following week's chart. Week 4 is not eligible because Week 5 is absent. All data and results are simulated for academic demonstration and are not official Netflix statistics.
