import { sql } from "drizzle-orm";
import db from "../database";

const LEGACY_PROJECT_COLOR_MIGRATION_HASH =
  "67def0ff01175a21e7fe27a9e5de12c77daf545a35ce982255ccb3e257d6b1a4";
const LEGACY_PROJECT_COLOR_MIGRATION_CREATED_AT = 1795092313829;
const UPSTREAM_0054_CREATED_AT = 1790438033113;

// The old custom 0055 project-color migration was generated after upstream
// 0055-0073. Drizzle compares only the greatest created_at, so this row must
// not hide those upstream migrations during upgrades from the old fork.
export async function reconcileLegacyProjectColorMigration() {
  const tableExists = await db.execute(sql`
		SELECT EXISTS (
			SELECT 1
			FROM information_schema.tables
			WHERE table_schema = 'drizzle'
			AND table_name = '__drizzle_migrations'
		) AS exists;
	`);

  const exists =
    tableExists.rows[0]?.exists === true || tableExists.rows[0]?.exists === "t";
  if (!exists) return;

  const updated = await db.execute(sql`
		UPDATE drizzle.__drizzle_migrations
		SET created_at = ${UPSTREAM_0054_CREATED_AT}
		WHERE hash = ${LEGACY_PROJECT_COLOR_MIGRATION_HASH}
		AND created_at = ${LEGACY_PROJECT_COLOR_MIGRATION_CREATED_AT};
	`);

  if ((updated.rowCount ?? 0) > 0) {
    console.log(
      "✅ Reconciled legacy project color migration ordering for upgrade.",
    );
  }
}
