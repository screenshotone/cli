import type { Options } from "yargs";

export const globalOptions: Record<string, Options> = {
    "access-key": {
        type: "string",
        description: "ScreenshotOne access key",
    },
    "secret-key": {
        type: "string",
        description: "ScreenshotOne secret key",
    },
};

export const outputOptions: Record<string, Options> = {
    output: {
        alias: "o",
        type: "string",
        description: "Output file path",
    },
    stdout: {
        type: "boolean",
        description: "Output binary to stdout",
        default: false,
    },
    json: {
        type: "boolean",
        description: "Output JSON response with URL",
        default: false,
    },
};

export const takeOptions: Record<string, Options> = {
    selector: {
        type: "string",
        description: "CSS selector of element to screenshot",
    },
    "response-type": {
        type: "string",
        choices: ["by_format", "empty", "json"],
        description: "Response type",
    },
    "error-on-selector-not-found": {
        type: "boolean",
        description: "Error if selector not found",
    },
    "capture-beyond-viewport": {
        type: "boolean",
        description: "Capture beyond viewport",
    },
    "reduced-motion": {
        type: "boolean",
        description: "Request reduced motion",
    },
    "media-type": {
        type: "string",
        choices: ["screen", "print"],
        description: "Media type for rendering",
    },
    "dark-mode": {
        type: "boolean",
        description: "Render in dark mode",
    },
    "hide-selectors": {
        type: "array",
        string: true,
        description: "CSS selectors to hide",
    },
    "scripts-wait-until": {
        type: "array",
        string: true,
        description: "Wait until events after scripts",
    },
    styles: {
        type: "string",
        description: "Custom CSS styles",
    },
    scripts: {
        type: "string",
        description: "Custom JavaScript",
    },
    "full-page": {
        type: "boolean",
        description: "Render full page",
    },
    "full-page-max-height": {
        type: "number",
        description: "Max height for full page",
    },
    "full-page-algorithm": {
        type: "string",
        description: "Full page algorithm",
    },
    "full-page-scroll": {
        type: "boolean",
        description: "Scroll page before screenshot",
    },
    "full-page-scroll-delay": {
        type: "number",
        description: "Delay between scroll steps",
    },
    format: {
        type: "string",
        choices: ["png", "jpg", "jpeg", "webp", "gif", "jp2", "tiff", "avif", "heif", "pdf", "html"],
        description: "Output format",
        default: "png",
    },
    "ignore-host-errors": {
        type: "boolean",
        description: "Ignore host errors",
    },
    "wait-until": {
        type: "array",
        string: true,
        description: "Wait until events",
    },
    "ip-country-code": {
        type: "string",
        description: "IP country code",
    },
    "image-quality": {
        type: "number",
        description: "Image quality (1-100)",
    },
    "omit-background": {
        type: "boolean",
        description: "Transparent background",
    },
    "viewport-device": {
        type: "string",
        description: "Device to emulate",
    },
    "viewport-width": {
        type: "number",
        description: "Viewport width in pixels",
    },
    "viewport-height": {
        type: "number",
        description: "Viewport height in pixels",
    },
    "clip-x": {
        type: "number",
        description: "Clip X coordinate",
    },
    "clip-y": {
        type: "number",
        description: "Clip Y coordinate",
    },
    "clip-width": {
        type: "number",
        description: "Clip width",
    },
    "clip-height": {
        type: "number",
        description: "Clip height",
    },
    "device-scale-factor": {
        type: "number",
        choices: [1, 2, 3],
        description: "Device scale factor",
    },
    "viewport-mobile": {
        type: "boolean",
        description: "Mobile viewport",
    },
    "viewport-has-touch": {
        type: "boolean",
        description: "Touch support",
    },
    "viewport-landscape": {
        type: "boolean",
        description: "Landscape orientation",
    },
    "geolocation-latitude": {
        type: "number",
        description: "Geolocation latitude",
    },
    "geolocation-longitude": {
        type: "number",
        description: "Geolocation longitude",
    },
    "geolocation-accuracy": {
        type: "number",
        description: "Geolocation accuracy in meters",
    },
    "block-ads": {
        type: "boolean",
        description: "Block ads",
    },
    "block-banners-by-heuristics": {
        type: "boolean",
        description: "Block banners by heuristics",
    },
    "block-cookie-banners": {
        type: "boolean",
        description: "Block cookie banners",
    },
    "block-chats": {
        type: "boolean",
        description: "Block chat widgets",
    },
    "block-trackers": {
        type: "boolean",
        description: "Block trackers",
    },
    "block-requests": {
        type: "array",
        string: true,
        description: "Block requests by URL pattern",
    },
    "block-resources": {
        type: "array",
        string: true,
        description: "Block resources by type",
    },
    cache: {
        type: "boolean",
        description: "Enable caching",
    },
    "cache-ttl": {
        type: "number",
        description: "Cache TTL in seconds",
    },
    "cache-key": {
        type: "string",
        description: "Custom cache key",
    },
    "user-agent": {
        type: "string",
        description: "Custom user agent",
    },
    authorization: {
        type: "string",
        description: "Authorization header",
    },
    "scroll-into-view": {
        type: "string",
        description: "Selector to scroll into view",
    },
    "scroll-into-view-adjust-top": {
        type: "number",
        description: "Adjust scroll position",
    },
    proxy: {
        type: "string",
        description: "Proxy URL",
    },
    cookies: {
        type: "array",
        string: true,
        description: "Cookies to set",
    },
    headers: {
        type: "array",
        string: true,
        description: "Extra headers",
    },
    "time-zone": {
        type: "string",
        description: "Time zone",
    },
    delay: {
        type: "number",
        description: "Delay before screenshot (ms)",
    },
    timeout: {
        type: "number",
        description: "Timeout (ms)",
    },
    "navigation-timeout": {
        type: "number",
        description: "Navigation timeout (ms)",
    },
    store: {
        type: "boolean",
        description: "Store to S3",
    },
    "storage-path": {
        type: "string",
        description: "Storage path",
    },
    "storage-acl": {
        type: "string",
        description: "Storage ACL",
    },
    "storage-bucket": {
        type: "string",
        description: "Storage bucket",
    },
    "storage-access-key-id": {
        type: "string",
        description: "Storage access key ID",
    },
    "storage-secret-access-key": {
        type: "string",
        description: "Storage secret access key",
    },
    "storage-endpoint": {
        type: "string",
        description: "Storage endpoint",
    },
    "storage-class": {
        type: "string",
        description: "Storage class",
    },
    "storage-return-location": {
        type: "boolean",
        description: "Return storage location",
    },
    "image-width": {
        type: "number",
        description: "Image width for thumbnails",
    },
    "image-height": {
        type: "number",
        description: "Image height for thumbnails",
    },
    "request-gpu-rendering": {
        type: "boolean",
        description: "Request GPU rendering",
    },
    "pdf-print-background": {
        type: "boolean",
        description: "Print background for PDF",
    },
    "pdf-fit-one-page": {
        type: "boolean",
        description: "Fit PDF to one page",
    },
    "openai-api-key": {
        type: "string",
        description: "OpenAI API key for vision",
    },
    "vision-prompt": {
        type: "string",
        description: "Vision prompt",
    },
    "vision-max-tokens": {
        type: "number",
        description: "Vision max tokens",
    },
    "bypass-csp": {
        type: "boolean",
        description: "Bypass Content Security Policy",
    },
    "wait-for-selector": {
        type: "string",
        description: "Wait for selector",
    },
    "metadata-image-size": {
        type: "boolean",
        description: "Include image size metadata",
    },
    "metadata-fonts": {
        type: "boolean",
        description: "Include fonts metadata",
    },
    "metadata-open-graph": {
        type: "boolean",
        description: "Include Open Graph metadata",
    },
    "metadata-page-title": {
        type: "boolean",
        description: "Include page title metadata",
    },
    "metadata-content": {
        type: "boolean",
        description: "Include content metadata",
    },
    "metadata-http-response-status-code": {
        type: "boolean",
        description: "Include HTTP status code",
    },
    "metadata-http-response-headers": {
        type: "boolean",
        description: "Include HTTP headers",
    },
    async: {
        type: "boolean",
        description: "Execute asynchronously",
    },
    "webhook-url": {
        type: "string",
        description: "Webhook URL",
    },
    "webhook-sign": {
        type: "boolean",
        description: "Sign webhook request",
    },
    "fail-if-content-contains": {
        type: "string",
        description: "Fail if content contains text",
    },
    "fail-if-gpu-rendering-fails": {
        type: "boolean",
        description: "Fail if GPU rendering fails",
    },
};

export const animateOptions: Record<string, Options> = {
    duration: {
        type: "number",
        description: "Animation duration (seconds)",
    },
    scenario: {
        type: "string",
        description: "Animation scenario",
    },
    width: {
        type: "number",
        description: "Animation width",
    },
    height: {
        type: "number",
        description: "Animation height",
    },
    "aspect-ratio": {
        type: "string",
        description: "Aspect ratio",
    },
    "scroll-delay": {
        type: "number",
        description: "Scroll delay",
    },
    "scroll-duration": {
        type: "number",
        description: "Scroll duration",
    },
    "scroll-start-immediately": {
        type: "boolean",
        description: "Start scrolling immediately",
    },
    "scroll-back": {
        type: "boolean",
        description: "Scroll back after",
    },
    "scroll-back-after-duration": {
        type: "number",
        description: "Scroll back after duration",
    },
    "scroll-start-delay": {
        type: "number",
        description: "Scroll start delay",
    },
    "scroll-complete": {
        type: "boolean",
        description: "Complete scroll",
    },
    "scroll-by": {
        type: "number",
        description: "Scroll by pixels",
    },
    "scroll-easing": {
        type: "string",
        description: "Scroll easing function",
    },
    "scroll-try-navigate": {
        type: "boolean",
        description: "Try to navigate while scrolling",
    },
    "scroll-navigate-after": {
        type: "number",
        description: "Navigate after duration",
    },
    "scroll-navigate-to-url": {
        type: "string",
        description: "URL to navigate to",
    },
    "scroll-navigate-link-hints": {
        type: "array",
        string: true,
        description: "Link hints for navigation",
    },
    "scroll-back-algorithm": {
        type: "string",
        description: "Scroll back algorithm",
    },
    "scroll-stop-after-duration": {
        type: "number",
        description: "Stop scrolling after duration",
    },
};

export const animateFormatOptions: Record<string, Options> = {
    format: {
        type: "string",
        choices: ["mp4", "avi", "webm", "mov", "gif"],
        description: "Output format",
        default: "mp4",
    },
};

