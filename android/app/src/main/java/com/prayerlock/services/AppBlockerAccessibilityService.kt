package com.prayerlock.services

import android.accessibilityservice.AccessibilityService
import android.accessibilityservice.AccessibilityServiceInfo
import android.content.Intent
import android.view.accessibility.AccessibilityEvent
import com.prayerlock.modules.AppBlockerModule

class AppBlockerAccessibilityService : AccessibilityService() {

    companion object {
        private var blockedPackages: Set<String> = emptySet()
        private var unlockUntil: Long = 0
        private var instance: AppBlockerAccessibilityService? = null
        
        fun updateBlockedApps(packages: Set<String>) {
            blockedPackages = packages
        }
        
        fun setUnlockTime(timestamp: Long) {
            unlockUntil = timestamp
        }
        
        fun isUnlocked(): Boolean {
            return System.currentTimeMillis() < unlockUntil
        }
    }

    override fun onServiceConnected() {
        super.onServiceConnected()
        instance = this
        
        val info = AccessibilityServiceInfo().apply {
            eventTypes = AccessibilityEvent.TYPE_WINDOW_STATE_CHANGED
            feedbackType = AccessibilityServiceInfo.FEEDBACK_GENERIC
            flags = AccessibilityServiceInfo.FLAG_INCLUDE_NOT_IMPORTANT_VIEWS
            notificationTimeout = 100
        }
        serviceInfo = info
    }

    override fun onAccessibilityEvent(event: AccessibilityEvent?) {
        if (event?.eventType != AccessibilityEvent.TYPE_WINDOW_STATE_CHANGED) return
        if (isUnlocked()) return // Apps are currently unlocked
        
        val packageName = event.packageName?.toString() ?: return
        
        // Check if this package is blocked
        if (packageName in blockedPackages) {
            // Launch the prayer overlay
            launchPrayerOverlay(packageName)
        }
    }

    private fun launchPrayerOverlay(blockedPackage: String) {
        try {
            // Intent to open Prayer Lock app with prayer flow
            val intent = packageManager.getLaunchIntentForPackage(packageName)?.apply {
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                addFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP)
                putExtra("blocked_app", blockedPackage)
                putExtra("show_prayer_flow", true)
            }
            
            if (intent != null) {
                startActivity(intent)
            }
        } catch (e: Exception) {
            e.printStackTrace()
        }
    }

    override fun onInterrupt() {
        // Required override
    }

    override fun onDestroy() {
        super.onDestroy()
        instance = null
    }
}
