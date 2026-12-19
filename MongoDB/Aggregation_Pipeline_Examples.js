// MongoDB aggregation pipelines for the simulated OTT chart dataset.
// Collection: weekly_chart
// No live database was created or populated for this assignment.
// Expected fields: week (e.g. "2026-W01"), title, language_group,
// rank, viewing_hours_millions.

// PROBLEM 1: Compare total viewing hours and share by language group.
db.weekly_chart.aggregate([
  {
    $group: {
      _id: "$language_group",
      total_viewing_hours: { $sum: "$viewing_hours_millions" }
    }
  },
  {
    $group: {
      _id: null,
      overall_viewing_hours: { $sum: "$total_viewing_hours" },
      groups: {
        $push: {
          language_group: "$_id",
          total_viewing_hours: "$total_viewing_hours"
        }
      }
    }
  },
  { $unwind: "$groups" },
  {
    $project: {
      _id: 0,
      language_group: "$groups.language_group",
      total_viewing_hours: "$groups.total_viewing_hours",
      viewing_hour_share_pct: {
        $multiply: [
          { $divide: ["$groups.total_viewing_hours", "$overall_viewing_hours"] },
          100
        ]
      }
    }
  },
  { $sort: { language_group: 1 } }
]);

// PROBLEM 2: Compare following-week return rates for Top 5 and ranks 6-10.
// First derive the next week's label, then retrieve the complete next-week chart.
// An appearance is eligible only when that next-week chart exists.
// It is a return only when the same title is present in that chart.
db.weekly_chart.aggregate([
  {
    $set: {
      week_prefix: { $substrBytes: ["$week", 0, 5] },
      week_number: { $toInt: { $substrBytes: ["$week", 6, 2] } },
      rank_number: { $toInt: "$rank" }
    }
  },
  {
    $set: {
      next_week_number: { $add: ["$week_number", 1] }
    }
  },
  {
    $set: {
      next_week: {
        $concat: [
          "$week_prefix",
          "W",
          {
            $cond: [
              { $lt: ["$next_week_number", 10] },
              { $concat: ["0", { $toString: "$next_week_number" }] },
              { $toString: "$next_week_number" }
            ]
          }
        ]
      },
      rank_group: {
        $cond: [
          { $lte: ["$rank_number", 5] },
          "Top 5",
          "Ranks 6-10"
        ]
      }
    }
  },
  {
    $lookup: {
      from: "weekly_chart",
      let: { nextWeekLabel: "$next_week" },
      pipeline: [
        { $match: { $expr: { $eq: ["$week", "$$nextWeekLabel"] } } },
        { $project: { _id: 0, title: 1 } }
      ],
      as: "next_week_chart"
    }
  },
  {
    $set: {
      has_following_week_chart: {
        $gt: [{ $size: "$next_week_chart" }, 0]
      },
      returned_next_week: {
        $gt: [
          {
            $size: {
              $filter: {
                input: "$next_week_chart",
                as: "nextTitle",
                cond: { $eq: ["$$nextTitle.title", "$title"] }
              }
            }
          },
          0
        ]
      }
    }
  },
  { $match: { has_following_week_chart: true } },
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

// Note: the next-week label calculation is scoped to the supplied 2026-W01
// through 2026-W04 sample. A production pipeline should handle ISO week/year
// rollover explicitly (for example, by storing a true date/week-start field).
