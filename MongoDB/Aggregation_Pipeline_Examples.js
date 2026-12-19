// Illustrative MongoDB aggregation examples for the simulated OTT dataset.
// Collection name: weekly_chart
// These pipelines are examples only. No live database was created or populated.

// Problem 1: viewing hours and share by language group.
db.weekly_chart.aggregate([
  {
    $group: {
      _id: "$language_group",
      total_viewing_hours: { $sum: "$viewing_hours_millions" }
    }
  },
  {
    $setWindowFields: {
      output: {
        overall_viewing_hours: {
          $sum: "$total_viewing_hours",
          window: { documents: ["unbounded", "unbounded"] }
        }
      }
    }
  },
  {
    $project: {
      _id: 0,
      language_group: "$_id",
      total_viewing_hours: 1,
      viewing_hour_share_pct: {
        $multiply: [
          { $divide: ["$total_viewing_hours", "$overall_viewing_hours"] },
          100
        ]
      }
    }
  },
  { $sort: { language_group: 1 } }
]);

// Problem 2: rank-group eligibility and following-week return.
// The application logic should first pair each record with the same title
// in the immediately following week, then aggregate by rank_group.
// This pipeline assumes a prepared field named returned_next_week.
db.weekly_chart.aggregate([
  {
    $set: {
      rank_group: {
        $cond: [{ $lte: ["$rank", 5] }, "Top 5", "Ranks 6-10"]
      }
    }
  },
  {
    $match: { has_following_week: true }
  },
  {
    $group: {
      _id: "$rank_group",
      eligible_appearances: { $sum: 1 },
      returning_appearances: {
        $sum: { $cond: ["$returned_next_week", 1, 0] }
      }
    }
  },
  {
    $project: {
      _id: 0,
      rank_group: "$_id",
      eligible_appearances: 1,
      returning_appearances: 1,
      return_rate_pct: {
        $multiply: [
          { $divide: ["$returning_appearances", "$eligible_appearances"] },
          100
        ]
      }
    }
  },
  { $sort: { rank_group: 1 } }
]);