# BDMA Assignment 2: OTT Platform Analytics

## Business context

This project uses Netflix Global Top 10 as the business context for an academic OTT platform analytics exercise. The objective is to demonstrate how structured weekly chart data can be analysed to understand language-level viewing patterns and the relationship between chart position and subsequent chart retention.

**Data note:** The dataset and all resulting statistics in this project are simulated for academic demonstration. They are not official Netflix data or verified viewing figures.

## Problem 1: English versus non-English viewing performance

The first analysis groups titles into English and non-English categories and compares their total viewing hours. Each category's contribution is also expressed as a percentage of total viewing hours.

- Total viewing hours by language group = sum of viewing hours for all corresponding chart records.
- Viewing-hour share = language-group viewing hours / total viewing hours × 100.

This comparison illustrates how language categories can be evaluated using a common performance measure. It does not establish the real-world share of Netflix viewing.

## Problem 2: Chart position and following-week return

The second analysis compares titles appearing at ranks 1 to 5 with titles appearing at ranks 6 to 10.

- **Eligible appearance:** a title's chart appearance in a week for which the next week's chart is available.
- **Returning appearance:** an eligible title that also appears in the immediately following week's chart.
- **Return rate:** returning appearances / eligible appearances × 100.

This definition excludes the final week in the dataset from the denominator because no following-week chart is available for comparison.

## Method

The analysis uses grouping, conditional aggregation, distinct title matching across consecutive weeks, and percentage calculations. The accompanying MongoDB examples illustrate how equivalent operations could be expressed as aggregation stages. No live MongoDB database was created or populated for this assignment.

## Interpretation and limitations

The results are illustrative and depend entirely on the simulated records. A chart return is a limited proxy for continued chart presence, not a direct measure of audience loyalty, satisfaction, or total viewership. The small constructed dataset is suitable for demonstrating the analytical approach, but it cannot support claims about actual Netflix performance.