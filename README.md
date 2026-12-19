# BDMA Assignment 2: OTT Platform Analytics

**Business context:** Netflix Global Top 10  
**Course:** Big Data Management & Analytics  
**Project type:** Academic analytics exercise using simulated data

## Project overview

This project explores two business questions using a simulated dataset modelled on the structure of weekly global streaming charts. It is designed to demonstrate data preparation, aggregation, comparison, and interpretation relevant to OTT platform analytics.

## Business questions

1. **Language performance:** How do English and non-English titles compare in total viewing hours, and what share of total viewing hours does each language group contribute?
2. **Chart position and retention:** Do titles ranked 1 to 5 return to the following week's chart more often than titles ranked 6 to 10? The comparison uses eligible appearances, returning appearances, and return rates.

## Data and methodology

- The dataset in `Dataset/` is simulated for academic demonstration.
- It is not an official Netflix dataset and does not represent verified Netflix viewing figures.
- A chart appearance is eligible for the return analysis when a following-week chart is available.
- A title is counted as returning when it appears in the immediately following week's chart.
- Return rate = returning appearances / eligible appearances × 100.

## Repository structure

- `Dataset/`: simulated weekly chart data.
- `Analysis/`: calculations, findings, and interpretation.
- `MongoDB/`: illustrative aggregation pipeline examples.
- `Report/`: assignment report and supporting submission files.

## Reproducibility and limitations

All figures and findings must be interpreted as outputs from the simulated academic dataset. The analysis demonstrates a method, not actual Netflix audience behaviour.