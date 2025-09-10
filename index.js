import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";

const app = express();
app.use(express.json());
dotenv.config();

app.post("/zeroheight-feedback", async (req, res) => {
  const feedback = req.body;

  const title = `Zeroheight Feedback: ${feedback.pageTitle || "General"}`;
  const body = `
**Page:** ${feedback.pageUrl}
**User:** ${feedback.user?.email || "Anonymous"}

**Feedback:**
${feedback.comment}
`;

  await fetch("https://api.github.com/repos/OWNER/REPO/issues", {
    method: "POST",
    headers: {
      "Authorization": `token ${process.env.GITHUB_TOKEN}`,
      "Accept": "application/vnd.github.v3+json",
    },
    body: JSON.stringify({
      title,
      body,
      labels: ["zeroheight-feedback"]
    })
  });

  res.status(200).send("Issue created in GitHub");
});
console.log(`GitHub Token:, ${process.env.GITHUB_TOKEN}`);
app.listen(3000, () => console.log("Listening on port 3000"));
