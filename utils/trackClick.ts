export async function trackClick(page: string) {
  try {
    await fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        page,
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent,
        deviceType:
          /Mobi|Android/i.test(navigator.userAgent) ? "mobile" :
          /Tablet|iPad/i.test(navigator.userAgent) ? "tablet" :
          "desktop"
      }),
    })
  } catch (err) {
    console.error("Tracking failed:", err)
  }
}
