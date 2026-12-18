# Validation

## Automated checks
- ESLint: passed.
- TypeScript: passed.
- Final Next.js production build: passed; homepage statically prerendered, 115 kB first-load JavaScript reported by Next.js.
- Git whitespace check: passed with the repository's Windows line-ending behavior.
- 21/21 video URLs: HTTP 206 byte-range responses with video/mp4 content type.
- 35/35 graphic and poster URLs: HTTP 200 with image/webp content type.
- All 35 project IDs are unique, and every manifest source/poster path exists.
- Four existing web-project links returned HTTP 200.
- All internal anchor targets resolve.

## Browser review
Reviewed actual production-rendered screenshots at the default desktop viewport, a 768 x 1024 tablet viewport, and 390 x 844 and 320 x 740 phone viewports.
- No horizontal overflow found at the checked sizes, including the contact section.
- Featured landscape video and vertical video played with native controls and correct proportions.
- No video is mounted before opening a preview; only the selected video is mounted.
- Closing video previews removes the player, restores page scrolling, and restores focus to the opener.
- Image filters, next/previous controls, arrow-key navigation, and Escape closing were checked.
- Expanded collections expose all 21 videos and 14 graphics.
- Mobile navigation opens and closes when a destination is selected.
- The final image viewer reserves the artwork's aspect ratio before loading and displays images without cropping.
- No browser console warnings or errors were captured.
- Unconfirmed turnaround estimates do not appear on the page.

## Refinements from visual review
Reserved image space to prevent layout jumps, used eager loading for explicitly opened artwork, stacked viewer controls on narrow screens, balanced the initial video grid, and removed duplicated anchor offset spacing.

## Scope and limits
Browser checks used responsive desktop-browser viewports, not physical phones. Reduced-motion behavior is implemented in CSS and the observer; OS-level preference emulation was not part of the manual checks.
Turnaround estimates still require the owner's confirmation. The owner subsequently approved pushing this validated update to GitHub and deploying it to production.
