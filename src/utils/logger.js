export function logEvent(event, message) {
    const timestamp = new Date().toISOString()
    const logMessage = `[${timestamp}] ${event}: ${message}`

    if (event === 'ERROR') {
        console.error(logMessage)
    } else {
        console.info(logMessage)
    }
}
