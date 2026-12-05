package com.lumen.app.data.db

import androidx.room.Database
import androidx.room.RoomDatabase
import androidx.sqlite.db.SupportSQLiteDatabase
import androidx.room.migration.Migration

@Database(
    entities = [
        DailySummaryEntity::class,
        AppUsageDayEntity::class,
        FocusSessionEntity::class,
        PeerDayEntity::class,
    ],
    version = 3,
    exportSchema = false,
)
abstract class LumenDatabase : RoomDatabase() {
    abstract fun dailySummaryDao(): DailySummaryDao
    abstract fun appUsageDayDao(): AppUsageDayDao
    abstract fun focusSessionDao(): FocusSessionDao
    abstract fun peerDayDao(): PeerDayDao

    companion object {
        val MIGRATION_1_2 = object : Migration(1, 2) {
            override fun migrate(db: SupportSQLiteDatabase) {
                db.execSQL(
                    "CREATE TABLE IF NOT EXISTS `peer_day` (" +
                        "`peerId` TEXT NOT NULL, " +
                        "`dateEpochDay` INTEGER NOT NULL, " +
                        "`screenTimeMs` INTEGER NOT NULL, " +
                        "`unlocks` INTEGER NOT NULL, " +
                        "`notificationCount` INTEGER NOT NULL, " +
                        "`focusMinutes` INTEGER NOT NULL, " +
                        "`syncedAtMs` INTEGER NOT NULL, " +
                        "PRIMARY KEY(`peerId`, `dateEpochDay`))",
                )
                db.execSQL("CREATE INDEX IF NOT EXISTS `index_peer_day_peerId` ON `peer_day` (`peerId`)")
            }
        }

        val MIGRATION_2_3 = object : Migration(2, 3) {
            override fun migrate(db: SupportSQLiteDatabase) {
                db.execSQL("DROP TABLE IF EXISTS `notification_event`")

                db.execSQL(
                    "CREATE TABLE IF NOT EXISTS `daily_summary_new` (" +
                        "`dateEpochDay` INTEGER NOT NULL, " +
                        "`screenTimeMs` INTEGER NOT NULL, " +
                        "`unlocks` INTEGER NOT NULL, " +
                        "`focusMinutes` INTEGER NOT NULL, " +
                        "PRIMARY KEY(`dateEpochDay`))",
                )
                db.execSQL(
                    "INSERT INTO `daily_summary_new` (`dateEpochDay`, `screenTimeMs`, `unlocks`, `focusMinutes`) " +
                        "SELECT `dateEpochDay`, `screenTimeMs`, `unlocks`, `focusMinutes` FROM `daily_summary`",
                )
                db.execSQL("DROP TABLE `daily_summary`")
                db.execSQL("ALTER TABLE `daily_summary_new` RENAME TO `daily_summary`")

                db.execSQL(
                    "CREATE TABLE IF NOT EXISTS `app_usage_day_new` (" +
                        "`dateEpochDay` INTEGER NOT NULL, " +
                        "`packageName` TEXT NOT NULL, " +
                        "`label` TEXT NOT NULL, " +
                        "`timeMs` INTEGER NOT NULL, " +
                        "PRIMARY KEY(`dateEpochDay`, `packageName`))",
                )
                db.execSQL(
                    "INSERT INTO `app_usage_day_new` (`dateEpochDay`, `packageName`, `label`, `timeMs`) " +
                        "SELECT `dateEpochDay`, `packageName`, `label`, `timeMs` FROM `app_usage_day`",
                )
                db.execSQL("DROP TABLE `app_usage_day`")
                db.execSQL("ALTER TABLE `app_usage_day_new` RENAME TO `app_usage_day`")
                db.execSQL(
                    "CREATE INDEX IF NOT EXISTS `index_app_usage_day_dateEpochDay` " +
                        "ON `app_usage_day` (`dateEpochDay`)",
                )

                db.execSQL(
                    "CREATE TABLE IF NOT EXISTS `peer_day_new` (" +
                        "`peerId` TEXT NOT NULL, " +
                        "`dateEpochDay` INTEGER NOT NULL, " +
                        "`screenTimeMs` INTEGER NOT NULL, " +
                        "`unlocks` INTEGER NOT NULL, " +
                        "`focusMinutes` INTEGER NOT NULL, " +
                        "`syncedAtMs` INTEGER NOT NULL, " +
                        "PRIMARY KEY(`peerId`, `dateEpochDay`))",
                )
                db.execSQL(
                    "INSERT INTO `peer_day_new` (`peerId`, `dateEpochDay`, `screenTimeMs`, `unlocks`, `focusMinutes`, `syncedAtMs`) " +
                        "SELECT `peerId`, `dateEpochDay`, `screenTimeMs`, `unlocks`, `focusMinutes`, `syncedAtMs` FROM `peer_day`",
                )
                db.execSQL("DROP TABLE `peer_day`")
                db.execSQL("ALTER TABLE `peer_day_new` RENAME TO `peer_day`")
                db.execSQL("CREATE INDEX IF NOT EXISTS `index_peer_day_peerId` ON `peer_day` (`peerId`)")
            }
        }
    }
}