const cron = require("node-cron");

const Article = require("../models/Article");
const Magazine = require("../models/Magazine");

const startScheduler = () => {
  cron.schedule(
    "* * * * *",
    async () => {
      try {
        const now = new Date();

        console.log(
          "⏰ Checking scheduled content:",
          now
        );

        // ARTICLES
        const scheduledArticles =
          await Article.find({
            status: "scheduled",
            scheduledPublishDate: {
              $lte: now,
            },
          });

        for (const article of scheduledArticles) {
          article.status = "published";
          article.publishDate = now;
          article.scheduledPublishDate =
            null;

          await article.save();

          console.log(
            `✅ Article Published: ${article.title}`
          );
        }

        // MAGAZINES
        const scheduledMagazines =
          await Magazine.find({
            status: "scheduled",
            scheduledPublishDate: {
              $lte: now,
            },
          });

        for (const magazine of scheduledMagazines) {
          magazine.status =
            "published";
          magazine.publishDate =
            now;
          magazine.scheduledPublishDate =
            null;

          await magazine.save();

          console.log(
            `✅ Magazine Published: ${magazine.title}`
          );
        }
      } catch (error) {
        console.error(
          "CRON ERROR:",
          error
        );
      }
    },
    {
      timezone: "Asia/Kolkata",
    }
  );
};

module.exports = startScheduler;