# BDMA Assignment 2: OTT Platform Analytics

**Business context:** Netflix Global Top 10  
**Course:** Big Data Management & Analytics  
**Project type:** Academic analytics exercise using simulated data

## Project overview

This project analyses a simulated four-week weekly chart dataset (40 title-week records) to demonstrate aggregation, comparison, and interpretation for an OTT platform.

## Business questions

1. **Language performance:** How do English and non-English titles compare in total viewing hours and share of total viewing hours?
2. **Chart position and retention:** Do titles ranked 1 to 5 return to the following week's chart more often than titles ranked 6 to 10?

## Verified results

- English: 1,301.3 million viewing hours (51.54%).
- Non-English: 1,223.7 million viewing hours (48.46%).
- Top 5 following-week return rate: 15/15 (100%).
- Ranks 6-10 following-week return rate: 15/15 (100%).

Return status is derived by matching the same title in the immediately following week's chart. Week 4 is excluded from return eligibility because Week 5 is not present. The pre-filled return flag in the CSV has 13 mismatches against this direct comparison and is not used as the source of truth.

## Repository structure

- `Dataset/`: simulated weekly chart data.
- `Analysis/`: business analysis and verified calculation notes.
- `MongoDB/`: illustrative MongoDB aggregation pipelines.
- `Report/`: assignment report and supporting submission files.

## Data status and limitations

All records and results are simulated. They are not official Netflix data and do not represent verified Netflix viewing figures. The small four-week dataset demonstrates an analytical method only. No live MongoDB database was created or populated.
