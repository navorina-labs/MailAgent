// Aggregate only. Use a read-only reporting connection.
import "./load-env.mjs";
import { neon } from "@neondatabase/serverless";

if (!process.env.DATABASE_URL) throw new Error("Set DATABASE_URL for the reporting database");
const sql = neon(process.env.DATABASE_URL);
const [report] = await sql`
  WITH attributed AS (
    SELECT DISTINCT team_id FROM audit_events
    WHERE action = 'team.key.created' AND meta->>'campaign' = 'sejal_trial'
  )
  SELECT COUNT(*) AS signups,
    COUNT(*) FILTER (WHERE EXISTS (
      SELECT 1 FROM audit_events a WHERE a.team_id = t.id AND a.action = 'inbox.created'
    )) AS activated,
    COUNT(*) FILTER (WHERE t.plan = 'pro') AS current_pro
  FROM attributed JOIN teams t ON t.id = attributed.team_id
`;
console.table([report]);
