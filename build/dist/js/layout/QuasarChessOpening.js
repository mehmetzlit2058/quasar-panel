let quasarChessElements = {
    "redSet": {
        "sah": `
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -8 100 106">
                  <defs>
                    <linearGradient id="g-sah-r" gradientUnits="userSpaceOnUse" x1="8" y1="0" x2="92" y2="0"><stop offset="0" stop-color="#3a0408"/><stop offset=".24" stop-color="#f0525f"/><stop offset=".5" stop-color="#b01422"/><stop offset=".84" stop-color="#3a0408"/><stop offset="1" stop-color="#3a0408"/></linearGradient>
                    <linearGradient id="g-sah-rv" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="96"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></linearGradient>
                  </defs>
                  <g stroke="#0d0204" stroke-width="2.2" stroke-linejoin="miter" stroke-miterlimit="12" fill="url(#g-sah-r)"><path d="M50,22 L41,36 L33,26 L24,38 L29,50 C34,53,38,57,38,63 C38,71,34,76,30,80 L50,80 L70,80 C66,76 62,71 62,63 C62,57 66,53 71,50 L76,38 L67,26 L59,36 L50,22 Z"/><path d="M50,-4 L46,6 L38,8 L46,12 L46,22 L50,30 L54,22 L54,12 L62,8 L54,6 L50,-4 Z"/><path d="M50,96 L8,96 L8,91 L15,86 L50,86 L85,86 L92,91 L92,96 L50,96 Z"/><path d="M50,86 L19,86 L23,80 L50,80 L77,80 L81,86 L50,86 Z"/></g>
                  <g fill="url(#g-sah-rv)" stroke="none"><path d="M50,22 L41,36 L33,26 L24,38 L29,50 C34,53,38,57,38,63 C38,71,34,76,30,80 L50,80 L70,80 C66,76 62,71 62,63 C62,57 66,53 71,50 L76,38 L67,26 L59,36 L50,22 Z"/><path d="M50,-4 L46,6 L38,8 L46,12 L46,22 L50,30 L54,22 L54,12 L62,8 L54,6 L50,-4 Z"/><path d="M50,96 L8,96 L8,91 L15,86 L50,86 L85,86 L92,91 L92,96 L50,96 Z"/><path d="M50,86 L19,86 L23,80 L50,80 L77,80 L81,86 L50,86 Z"/></g>
                  <g fill="none" stroke="#0d0204" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M29,50 L71,50 M41,36 L50,50 L59,36"/><path fill="#ffd9a8" d="M50,57 L54,63 L50,71 L46,63 Z"/><circle cx="33" cy="26" r="2.2" fill="#ffd9a8"/><circle cx="67" cy="26" r="2.2" fill="#ffd9a8"/><path d="M14,91 L18,87.5 L22,91 L26,87.5 L30,91 L34,87.5 L38,91 L42,87.5 L46,91 L50,87.5 L54,91 L58,87.5 L62,91 L66,87.5 L70,91 L74,87.5 L78,91 L82,87.5 L86,91" stroke-width="1.2"/><path d="M23,80 L77,80 M15,86 L85,86"/></g>
                </svg>
            `,
        "vezir": `
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -8 100 106">
                  <defs>
                    <linearGradient id="g-vezir-r" gradientUnits="userSpaceOnUse" x1="8" y1="0" x2="92" y2="0"><stop offset="0" stop-color="#3a0408"/><stop offset=".24" stop-color="#f0525f"/><stop offset=".5" stop-color="#b01422"/><stop offset=".84" stop-color="#3a0408"/><stop offset="1" stop-color="#3a0408"/></linearGradient>
                    <linearGradient id="g-vezir-rv" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="96"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></linearGradient>
                  </defs>
                  <g stroke="#0d0204" stroke-width="2.2" stroke-linejoin="miter" stroke-miterlimit="12" fill="url(#g-vezir-r)"><path d="M50,0 L42,40 L35,4 L29,46 L20,12 L27,51 C33,53,38,57,38,63 C38,71,34,76,30,80 L50,80 L70,80 C66,76 62,71 62,63 C62,57 67,53 73,51 L80,12 L71,46 L65,4 L58,40 L50,0 Z"/><path d="M50,96 L8,96 L8,91 L15,86 L50,86 L85,86 L92,91 L92,96 L50,96 Z"/><path d="M50,86 L19,86 L23,80 L50,80 L77,80 L81,86 L50,86 Z"/></g>
                  <g fill="url(#g-vezir-rv)" stroke="none"><path d="M50,0 L42,40 L35,4 L29,46 L20,12 L27,51 C33,53,38,57,38,63 C38,71,34,76,30,80 L50,80 L70,80 C66,76 62,71 62,63 C62,57 67,53 73,51 L80,12 L71,46 L65,4 L58,40 L50,0 Z"/><path d="M50,96 L8,96 L8,91 L15,86 L50,86 L85,86 L92,91 L92,96 L50,96 Z"/><path d="M50,86 L19,86 L23,80 L50,80 L77,80 L81,86 L50,86 Z"/></g>
                  <g fill="none" stroke="#0d0204" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M27,51 L73,51 M42,40 L50,51 L58,40"/><path fill="#ffd9a8" d="M50,57 L54,63 L50,71 L46,63 Z"/><circle cx="20" cy="12" r="2.2" fill="#ffd9a8"/><circle cx="35" cy="4" r="2.2" fill="#ffd9a8"/><circle cx="50" cy="0" r="2.2" fill="#ffd9a8"/><circle cx="65" cy="4" r="2.2" fill="#ffd9a8"/><circle cx="80" cy="12" r="2.2" fill="#ffd9a8"/><path d="M14,91 L18,87.5 L22,91 L26,87.5 L30,91 L34,87.5 L38,91 L42,87.5 L46,91 L50,87.5 L54,91 L58,87.5 L62,91 L66,87.5 L70,91 L74,87.5 L78,91 L82,87.5 L86,91" stroke-width="1.2"/><path d="M23,80 L77,80 M15,86 L85,86"/></g>
                </svg>
            `,
        "kale": `
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
                  <defs><clipPath id="g-kale-r"><rect x="50" y="0" width="50" height="100"/></clipPath></defs>
                  <g stroke="#0d0204" stroke-width="2.2" stroke-linejoin="miter" stroke-miterlimit="12">
                    <path fill="#b01422" d="M26,36 L26,14 L32,4 L38,14 L38,24 L44,24 L44,14 L50,2 L56,14 L56,24 L62,24 L62,14 L68,4 L74,14 L74,36 L64,41 C66,54 64,68 70,80 L30,80 C36,68 34,54 36,41 Z"/>
                    <path fill="#b01422" d="M10,95 L90,95 L84,87 L16,87 Z"/>
                    <path fill="#b01422" d="M22,87 L78,87 L72,79 L28,79 Z"/>
                    <g fill="#000000" opacity=".42" stroke="none"><path d="M26,36 L26,14 L32,4 L38,14 L38,24 L44,24 L44,14 L50,2 L56,14 L56,24 L62,24 L62,14 L68,4 L74,14 L74,36 L64,41 C66,54 64,68 70,80 L30,80 C36,68 34,54 36,41 Z" clip-path="url(#g-kale-r)"/><path d="M10,95 L90,95 L84,87 L16,87 Z" clip-path="url(#g-kale-r)"/><path d="M22,87 L78,87 L72,79 L28,79 Z" clip-path="url(#g-kale-r)"/></g>
                    <g fill="none" stroke-width="1.8"><path d="M26,36 L74,36"/><path fill="#0d0204" d="M50,50 C53,54 54,58 54,66 L46,66 C46,58 47,54 50,50 Z"/></g>
                  </g>
                </svg>
            `,
        "fil": `
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
                  <defs><clipPath id="g-fil-r"><rect x="50" y="0" width="50" height="100"/></clipPath></defs>
                  <g stroke="#0d0204" stroke-width="2.2" stroke-linejoin="miter" stroke-miterlimit="12">
                    <path fill="#b01422" d="M50,3 C58,16 64,26 62,36 C61,42 57,45 56,48 L67,52 L65,58 L56,56 C58,66 62,74 68,80 L32,80 C38,74 42,66 44,56 L35,58 L33,52 L44,48 C43,45 39,42 38,36 C36,26 42,16 50,3 Z"/>
                    <path fill="#b01422" d="M10,95 L90,95 L84,87 L16,87 Z"/>
                    <path fill="#b01422" d="M22,87 L78,87 L72,79 L28,79 Z"/>
                    <g fill="#000000" opacity=".42" stroke="none"><path d="M50,3 C58,16 64,26 62,36 C61,42 57,45 56,48 L67,52 L65,58 L56,56 C58,66 62,74 68,80 L32,80 C38,74 42,66 44,56 L35,58 L33,52 L44,48 C43,45 39,42 38,36 C36,26 42,16 50,3 Z" clip-path="url(#g-fil-r)"/><path d="M10,95 L90,95 L84,87 L16,87 Z" clip-path="url(#g-fil-r)"/><path d="M22,87 L78,87 L72,79 L28,79 Z" clip-path="url(#g-fil-r)"/></g>
                    <g fill="none" stroke-width="1.8"><path fill="#0d0204" d="M43,32 L58,22 L58,28 L43,38 Z"/><path d="M40,50 L60,50"/></g>
                  </g>
                </svg>
            `,
        "at": `
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
                  <defs><clipPath id="g-at-r"><rect x="50" y="0" width="50" height="100"/></clipPath></defs>
                  <g stroke="#0d0204" stroke-width="2.2" stroke-linejoin="miter" stroke-miterlimit="12">
                    <path fill="#b01422" d="M30,80 C28,70 31,63 38,59 L24,62 L14,56 L11,47 L36,20 L42,2 L52,16 L60,2 L64,20 L76,24 L68,34 L82,42 L72,52 L84,66 L74,72 L72,80 Z"/>
                    <path fill="#b01422" d="M10,95 L90,95 L84,87 L16,87 Z"/>
                    <path fill="#b01422" d="M22,87 L78,87 L72,79 L28,79 Z"/>
                    <g fill="#000000" opacity=".42" stroke="none"><path d="M52,16 L60,2 L64,20 L76,24 L68,34 L82,42 L72,52 L84,66 L74,72 L72,80 L56,80 L58,58 L54,34 Z"/><path d="M10,95 L90,95 L84,87 L16,87 Z" clip-path="url(#g-at-r)"/><path d="M22,87 L78,87 L72,79 L28,79 Z" clip-path="url(#g-at-r)"/></g>
                    <g fill="none" stroke-width="1.8"><path fill="#0d0204" d="M28,33 L42,30 L36,39 Z"/><path d="M14,50 L20,52 M14,56 L28,58 M38,59 L48,46"/></g>
                  </g>
                </svg>
            `,
        "piyon": `
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
                  <defs><clipPath id="g-piyon-r"><rect x="50" y="0" width="50" height="100"/></clipPath></defs>
                  <g stroke="#0d0204" stroke-width="2.2" stroke-linejoin="miter" stroke-miterlimit="12">
                    <path fill="#b01422" d="M42,54 C44,64 40,72 33,80 L67,80 C60,72 56,64 58,54 Z"/>
                    <path fill="#b01422" d="M50,6 C54,16 61,20 61,30 C61,37 57,41 50,43 C43,41 39,37 39,30 C39,20 46,16 50,6 Z"/>
                    <path fill="#b01422" d="M28,51 L40,43 L60,43 L72,51 L60,55 L40,55 Z"/>
                    <path fill="#b01422" d="M10,95 L90,95 L84,87 L16,87 Z"/>
                    <path fill="#b01422" d="M22,87 L78,87 L72,79 L28,79 Z"/>
                    <g fill="#000000" opacity=".42" stroke="none"><path d="M42,54 C44,64 40,72 33,80 L67,80 C60,72 56,64 58,54 Z" clip-path="url(#g-piyon-r)"/><path d="M50,6 C54,16 61,20 61,30 C61,37 57,41 50,43 C43,41 39,37 39,30 C39,20 46,16 50,6 Z" clip-path="url(#g-piyon-r)"/><path d="M28,51 L40,43 L60,43 L72,51 L60,55 L40,55 Z" clip-path="url(#g-piyon-r)"/><path d="M10,95 L90,95 L84,87 L16,87 Z" clip-path="url(#g-piyon-r)"/><path d="M22,87 L78,87 L72,79 L28,79 Z" clip-path="url(#g-piyon-r)"/></g>
                    <g fill="none" stroke-width="1.8"><path d="M40,55 L60,55 M50,16 L50,36"/></g>
                  </g>
                </svg>
            `,
    },
    "blackSet": {
        "sah": `
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -8 100 106" >
                  <defs>
                    <linearGradient id="g-sah-b" gradientUnits="userSpaceOnUse" x1="8" y1="0" x2="92" y2="0"><stop offset="0" stop-color="#020001"/><stop offset=".24" stop-color="#58262d"/><stop offset=".5" stop-color="#17090c"/><stop offset=".84" stop-color="#020001"/><stop offset="1" stop-color="#020001"/></linearGradient>
                    <linearGradient id="g-sah-bv" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="96"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></linearGradient>
                  </defs>
                  <g stroke="#ff2b3d" stroke-width="2.2" stroke-linejoin="miter" stroke-miterlimit="12" fill="url(#g-sah-b)"><path d="M50,22 L41,36 L33,26 L24,38 L29,50 C34,53,38,57,38,63 C38,71,34,76,30,80 L50,80 L70,80 C66,76 62,71 62,63 C62,57 66,53 71,50 L76,38 L67,26 L59,36 L50,22 Z"/><path d="M50,-4 L46,6 L38,8 L46,12 L46,22 L50,30 L54,22 L54,12 L62,8 L54,6 L50,-4 Z"/><path d="M50,96 L8,96 L8,91 L15,86 L50,86 L85,86 L92,91 L92,96 L50,96 Z"/><path d="M50,86 L19,86 L23,80 L50,80 L77,80 L81,86 L50,86 Z"/></g>
                  <g fill="url(#g-sah-bv)" stroke="none"><path d="M50,22 L41,36 L33,26 L24,38 L29,50 C34,53,38,57,38,63 C38,71,34,76,30,80 L50,80 L70,80 C66,76 62,71 62,63 C62,57 66,53 71,50 L76,38 L67,26 L59,36 L50,22 Z"/><path d="M50,-4 L46,6 L38,8 L46,12 L46,22 L50,30 L54,22 L54,12 L62,8 L54,6 L50,-4 Z"/><path d="M50,96 L8,96 L8,91 L15,86 L50,86 L85,86 L92,91 L92,96 L50,96 Z"/><path d="M50,86 L19,86 L23,80 L50,80 L77,80 L81,86 L50,86 Z"/></g>
                  <g fill="none" stroke="#ff2b3d" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M29,50 L71,50 M41,36 L50,50 L59,36"/><path fill="#ff2b3d" d="M50,57 L54,63 L50,71 L46,63 Z"/><circle cx="33" cy="26" r="2.2" fill="#ff2b3d"/><circle cx="67" cy="26" r="2.2" fill="#ff2b3d"/><path d="M14,91 L18,87.5 L22,91 L26,87.5 L30,91 L34,87.5 L38,91 L42,87.5 L46,91 L50,87.5 L54,91 L58,87.5 L62,91 L66,87.5 L70,91 L74,87.5 L78,91 L82,87.5 L86,91" stroke-width="1.2"/><path d="M23,80 L77,80 M15,86 L85,86"/></g>
                </svg>
            `,
        "vezir": `
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -8 100 106">
                  <defs>
                    <linearGradient id="g-vezir-b" gradientUnits="userSpaceOnUse" x1="8" y1="0" x2="92" y2="0"><stop offset="0" stop-color="#020001"/><stop offset=".24" stop-color="#58262d"/><stop offset=".5" stop-color="#17090c"/><stop offset=".84" stop-color="#020001"/><stop offset="1" stop-color="#020001"/></linearGradient>
                    <linearGradient id="g-vezir-bv" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="96"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></linearGradient>
                  </defs>
                  <g stroke="#ff2b3d" stroke-width="2.2" stroke-linejoin="miter" stroke-miterlimit="12" fill="url(#g-vezir-b)"><path d="M50,0 L42,40 L35,4 L29,46 L20,12 L27,51 C33,53,38,57,38,63 C38,71,34,76,30,80 L50,80 L70,80 C66,76 62,71 62,63 C62,57 67,53 73,51 L80,12 L71,46 L65,4 L58,40 L50,0 Z"/><path d="M50,96 L8,96 L8,91 L15,86 L50,86 L85,86 L92,91 L92,96 L50,96 Z"/><path d="M50,86 L19,86 L23,80 L50,80 L77,80 L81,86 L50,86 Z"/></g>
                  <g fill="url(#g-vezir-bv)" stroke="none"><path d="M50,0 L42,40 L35,4 L29,46 L20,12 L27,51 C33,53,38,57,38,63 C38,71,34,76,30,80 L50,80 L70,80 C66,76 62,71 62,63 C62,57 67,53 73,51 L80,12 L71,46 L65,4 L58,40 L50,0 Z"/><path d="M50,96 L8,96 L8,91 L15,86 L50,86 L85,86 L92,91 L92,96 L50,96 Z"/><path d="M50,86 L19,86 L23,80 L50,80 L77,80 L81,86 L50,86 Z"/></g>
                  <g fill="none" stroke="#ff2b3d" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M27,51 L73,51 M42,40 L50,51 L58,40"/><path fill="#ff2b3d" d="M50,57 L54,63 L50,71 L46,63 Z"/><circle cx="20" cy="12" r="2.2" fill="#ff2b3d"/><circle cx="35" cy="4" r="2.2" fill="#ff2b3d"/><circle cx="50" cy="0" r="2.2" fill="#ff2b3d"/><circle cx="65" cy="4" r="2.2" fill="#ff2b3d"/><circle cx="80" cy="12" r="2.2" fill="#ff2b3d"/><path d="M14,91 L18,87.5 L22,91 L26,87.5 L30,91 L34,87.5 L38,91 L42,87.5 L46,91 L50,87.5 L54,91 L58,87.5 L62,91 L66,87.5 L70,91 L74,87.5 L78,91 L82,87.5 L86,91" stroke-width="1.2"/><path d="M23,80 L77,80 M15,86 L85,86"/></g>
                </svg>
            `,
        "kale": `
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
                  <defs><clipPath id="g-kale-b"><rect x="50" y="0" width="50" height="100"/></clipPath></defs>
                  <g stroke="#ff2b3d" stroke-width="2.2" stroke-linejoin="miter" stroke-miterlimit="12">
                    <path fill="#17090c" d="M26,36 L26,14 L32,4 L38,14 L38,24 L44,24 L44,14 L50,2 L56,14 L56,24 L62,24 L62,14 L68,4 L74,14 L74,36 L64,41 C66,54 64,68 70,80 L30,80 C36,68 34,54 36,41 Z"/>
                    <path fill="#17090c" d="M10,95 L90,95 L84,87 L16,87 Z"/>
                    <path fill="#17090c" d="M22,87 L78,87 L72,79 L28,79 Z"/>
                    <g fill="#000000" opacity=".42" stroke="none"><path d="M26,36 L26,14 L32,4 L38,14 L38,24 L44,24 L44,14 L50,2 L56,14 L56,24 L62,24 L62,14 L68,4 L74,14 L74,36 L64,41 C66,54 64,68 70,80 L30,80 C36,68 34,54 36,41 Z" clip-path="url(#g-kale-b)"/><path d="M10,95 L90,95 L84,87 L16,87 Z" clip-path="url(#g-kale-b)"/><path d="M22,87 L78,87 L72,79 L28,79 Z" clip-path="url(#g-kale-b)"/></g>
                    <g fill="none" stroke-width="1.8"><path d="M26,36 L74,36"/><path fill="#ff2b3d" d="M50,50 C53,54 54,58 54,66 L46,66 C46,58 47,54 50,50 Z"/></g>
                  </g>
                </svg>
            `,
        "fil": `
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
                  <defs><clipPath id="g-fil-b"><rect x="50" y="0" width="50" height="100"/></clipPath></defs>
                  <g stroke="#ff2b3d" stroke-width="2.2" stroke-linejoin="miter" stroke-miterlimit="12">
                    <path fill="#17090c" d="M50,3 C58,16 64,26 62,36 C61,42 57,45 56,48 L67,52 L65,58 L56,56 C58,66 62,74 68,80 L32,80 C38,74 42,66 44,56 L35,58 L33,52 L44,48 C43,45 39,42 38,36 C36,26 42,16 50,3 Z"/>
                    <path fill="#17090c" d="M10,95 L90,95 L84,87 L16,87 Z"/>
                    <path fill="#17090c" d="M22,87 L78,87 L72,79 L28,79 Z"/>
                    <g fill="#000000" opacity=".42" stroke="none"><path d="M50,3 C58,16 64,26 62,36 C61,42 57,45 56,48 L67,52 L65,58 L56,56 C58,66 62,74 68,80 L32,80 C38,74 42,66 44,56 L35,58 L33,52 L44,48 C43,45 39,42 38,36 C36,26 42,16 50,3 Z" clip-path="url(#g-fil-b)"/><path d="M10,95 L90,95 L84,87 L16,87 Z" clip-path="url(#g-fil-b)"/><path d="M22,87 L78,87 L72,79 L28,79 Z" clip-path="url(#g-fil-b)"/></g>
                    <g fill="none" stroke-width="1.8"><path fill="#ff2b3d" d="M43,32 L58,22 L58,28 L43,38 Z"/><path d="M40,50 L60,50"/></g>
                  </g>
                </svg>
            `,
        "at": `
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
                  <defs><clipPath id="g-at-b"><rect x="50" y="0" width="50" height="100"/></clipPath></defs>
                  <g stroke="#ff2b3d" stroke-width="2.2" stroke-linejoin="miter" stroke-miterlimit="12">
                    <path fill="#17090c" d="M30,80 C28,70 31,63 38,59 L24,62 L14,56 L11,47 L36,20 L42,2 L52,16 L60,2 L64,20 L76,24 L68,34 L82,42 L72,52 L84,66 L74,72 L72,80 Z"/>
                    <path fill="#17090c" d="M10,95 L90,95 L84,87 L16,87 Z"/>
                    <path fill="#17090c" d="M22,87 L78,87 L72,79 L28,79 Z"/>
                    <g fill="#000000" opacity=".42" stroke="none"><path d="M52,16 L60,2 L64,20 L76,24 L68,34 L82,42 L72,52 L84,66 L74,72 L72,80 L56,80 L58,58 L54,34 Z"/><path d="M10,95 L90,95 L84,87 L16,87 Z" clip-path="url(#g-at-b)"/><path d="M22,87 L78,87 L72,79 L28,79 Z" clip-path="url(#g-at-b)"/></g>
                    <g fill="none" stroke-width="1.8"><path fill="#ff2b3d" d="M28,33 L42,30 L36,39 Z"/><path d="M14,50 L20,52 M14,56 L28,58 M38,59 L48,46"/></g>
                  </g>
                </svg>
            `,
        "piyon": `
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
                  <defs><clipPath id="g-piyon-b"><rect x="50" y="0" width="50" height="100"/></clipPath></defs>
                  <g stroke="#ff2b3d" stroke-width="2.2" stroke-linejoin="miter" stroke-miterlimit="12">
                    <path fill="#17090c" d="M42,54 C44,64 40,72 33,80 L67,80 C60,72 56,64 58,54 Z"/>
                    <path fill="#17090c" d="M50,6 C54,16 61,20 61,30 C61,37 57,41 50,43 C43,41 39,37 39,30 C39,20 46,16 50,6 Z"/>
                    <path fill="#17090c" d="M28,51 L40,43 L60,43 L72,51 L60,55 L40,55 Z"/>
                    <path fill="#17090c" d="M10,95 L90,95 L84,87 L16,87 Z"/>
                    <path fill="#17090c" d="M22,87 L78,87 L72,79 L28,79 Z"/>
                    <g fill="#000000" opacity=".42" stroke="none"><path d="M42,54 C44,64 40,72 33,80 L67,80 C60,72 56,64 58,54 Z" clip-path="url(#g-piyon-b)"/><path d="M50,6 C54,16 61,20 61,30 C61,37 57,41 50,43 C43,41 39,37 39,30 C39,20 46,16 50,6 Z" clip-path="url(#g-piyon-b)"/><path d="M28,51 L40,43 L60,43 L72,51 L60,55 L40,55 Z" clip-path="url(#g-piyon-b)"/><path d="M10,95 L90,95 L84,87 L16,87 Z" clip-path="url(#g-piyon-b)"/><path d="M22,87 L78,87 L72,79 L28,79 Z" clip-path="url(#g-piyon-b)"/></g>
                    <g fill="none" stroke-width="1.8"><path d="M40,55 L60,55 M50,16 L50,36"/></g>
                  </g>
                </svg>
            `,
    }
}
let quasarChessArray = [
    {"H1": "redSet.kale"}, {"G1": "redSet.at"}, {"F1": "redSet.fil"}, {"E1": "redSet.sah"}, {"D1": "redSet.vezir"},
    {"C1": "redSet.fil"}, {"B1": "redSet.at"}, {"A1": "redSet.kale"}, {"H2": "redSet.piyon"}, {"G2": "redSet.piyon"},
    {"F2": "redSet.piyon"}, {"E2": "redSet.piyon"}, {"D2": "redSet.piyon"}, {"C2": "redSet.piyon"}, {"B2": "redSet.piyon"},
    {"A2": "redSet.piyon"}, {"H8": "blackSet.kale"}, {"G8": "blackSet.at"}, {"F8": "blackSet.fil"}, {"E8": "blackSet.sah"},
    {"D8": "blackSet.vezir"}, {"C8": "blackSet.fil"}, {"B8": "blackSet.at"}, {"A8": "blackSet.kale"}, {"H7": "blackSet.piyon"},
    {"G7": "blackSet.piyon"}, {"F7": "blackSet.piyon"}, {"E7": "blackSet.piyon"}, {"D7": "blackSet.piyon"},
    {"C7": "blackSet.piyon"}, {"B7": "blackSet.piyon"}, {"A7": "blackSet.piyon"},
]
const quasarChessArrayVariants = [
    {
        opening: "İtalyan-Açılışı",
        black: false,
        variants: [
            {
                title: "Giuoco Piano",
                aim: "taşları hızla geliştirerek merkezi kontrol etmek, güvenli bir şekilde rok atmak ve siyahın en zayıf karesi olan f7'ye baskı kurmak",
                moves: "1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5",
                steps: [
                    "Merkezi tutar, vezir ile filin yolunu açar.",
                    "Siyah merkeze ortak olur ve taşlarına yol açar.",
                    "At gelişirken e5 piyonuna saldırır.",
                    "At gelişir ve e5 piyonunu savunur.",
                    "Fil, siyahın en zayıf karesi f7'yi hedefler.",
                    "Fil aktifleşir ve beyazın f2 karesine bakar."
                ],
                arrows: "c4-f7 c2-c3"
            },
            {
                title: "Evans Gambiti",
                aim: "b4 piyonunu feda ederek fili c4'ten uzaklaştırmak, c3 ve d4 ile dev bir merkez kurmak ve şah kanadında hızlı saldırı başlatmak",
                moves: "1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.b4",
                steps: [
                    "Merkezi tutar, vezir ile filin yolunu açar.",
                    "Siyah merkeze ortak olur ve taşlarına yol açar.",
                    "At gelişirken e5 piyonuna saldırır.",
                    "At gelişir ve e5 piyonunu savunur.",
                    "Fil, siyahın en zayıf karesi f7'yi hedefler.",
                    "Fil aktifleşir ve beyazın f2 karesine bakar.",
                    "Piyon feda edip fili çeker, merkez için tempo kazanır."
                ],
                arrows: "b4-c5 c2-c3 d2-d4"
            },
            {
                title: "Giuoco Pianissimo",
                aim: "acele etmeden piyon zinciri ve taş koordinasyonu kurmak, uzun vadeli merkez ve kanat dengesiyle oyun ortasına geçmek",
                moves: "1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.d3 Nf6",
                steps: [
                    "Merkezi tutar, vezir ile filin yolunu açar.",
                    "Siyah merkeze ortak olur ve taşlarına yol açar.",
                    "At gelişirken e5 piyonuna saldırır.",
                    "At gelişir ve e5 piyonunu savunur.",
                    "Fil, siyahın en zayıf karesi f7'yi hedefler.",
                    "Fil aktifleşir ve beyazın f2 karesine bakar.",
                    "e4'ü sağlamlaştırır, c1 filine yol açar.",
                    "At gelişir, e4'e baskı kurar ve rok hazırlar."
                ],
                arrows: "c4-f7 c2-c3 b1-d2"
            },
            {
                title: "İki At Savunması (Traxler / Saldırgan Ruh)",
                aim: "siyahın 3...Nf6 ile karşı baskı kurması; beyazın f7'ye inmesi halinde şahı merkezde yakalayıp çift saldırı ve mat ağları aramak",
                moves: "1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6",
                steps: [
                    "Merkezi tutar, vezir ile filin yolunu açar.",
                    "Siyah merkeze ortak olur ve taşlarına yol açar.",
                    "At gelişirken e5 piyonuna saldırır.",
                    "At gelişir ve e5 piyonunu savunur.",
                    "Fil, siyahın en zayıf karesi f7'yi hedefler.",
                    "At gelişir, e4'e saldırıp karşı oyun arar."
                ],
                arrows: "f3-g5 c4-f7 f6-e4"
            },
            {
                title: "Macar Savunması",
                aim: "3...Be7 ile açmaz ve taktik tuzaklardan kaçınmak, esnek gelişimle sağlam bir savunma ve karşı oyun kurmak",
                moves: "1.e4 e5 2.Nf3 Nc6 3.Bc4 Be7",
                steps: [
                    "Merkezi tutar, vezir ile filin yolunu açar.",
                    "Siyah merkeze ortak olur ve taşlarına yol açar.",
                    "At gelişirken e5 piyonuna saldırır.",
                    "At gelişir ve e5 piyonunu savunur.",
                    "Fil, siyahın en zayıf karesi f7'yi hedefler.",
                    "Sakin gelişim: g5 karesini tutar ve at saldırısını engeller."
                ],
                arrows: "d2-d4 c4-f7"
            },
            {
                title: "Fried Liver (Kızarmış Karaciğer) Saldırısı",
                aim: "Ng5 ve Nxf7 ile siyah şahını merkeze çekmek, çatal/şiş ve açmaz fikirleriyle erken hücum başlatmak",
                moves: "1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5 d5 5.exd5 Nxd5 6.Nxf7",
                steps: [
                    "Merkezi tutar, vezir ile filin yolunu açar.",
                    "Siyah merkeze ortak olur ve taşlarına yol açar.",
                    "At gelişirken e5 piyonuna saldırır.",
                    "At gelişir ve e5 piyonunu savunur.",
                    "Fil, siyahın en zayıf karesi f7'yi hedefler.",
                    "At gelişir, e4'e saldırıp karşı oyun arar.",
                    "At ve fil birlikte f7'ye yüklenir.",
                    "Filin çaprazını keserek f7'yi korur.",
                    "Piyonu alır ve c6 atına saldırır.",
                    "Piyonu geri alır, ama f7'yi zayıf bırakan riskli bir hamledir.",
                    "At feda ederek vezir ile kaleye çatal atar, şahı dışarı çeker."
                ],
                arrows: "f7-d8 f7-h8"
            },
            {
                title: "Lolli Saldırısı",
                aim: "Fried Liver'ın daha keskin devamında f7 karesini vezir ve atla zorlayarak şah kanadında mat ağı kurmak",
                moves: "1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5 d5 5.exd5 Na5",
                steps: [
                    "Merkezi tutar, vezir ile filin yolunu açar.",
                    "Siyah merkeze ortak olur ve taşlarına yol açar.",
                    "At gelişirken e5 piyonuna saldırır.",
                    "At gelişir ve e5 piyonunu savunur.",
                    "Fil, siyahın en zayıf karesi f7'yi hedefler.",
                    "At gelişir, e4'e saldırıp karşı oyun arar.",
                    "At ve fil birlikte f7'ye yüklenir.",
                    "Filin çaprazını keserek f7'yi korur.",
                    "Piyonu alır ve c6 atına saldırır.",
                    "Piyonu geri almak yerine c4 filini kovalar. Güvenli ana yoldur."
                ],
                arrows: "a5-c4 c4-b5"
            },
            {
                title: "İtalyan Gambiti (Jerome / Rousseau Ruhlu)",
                aim: "erken piyon fedasıyla gelişim temposu kazanmak ve siyahın şahını roksuz bırakarak taktik karmaşa yaratmak",
                moves: "1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.Bxf7+",
                steps: [
                    "Merkezi tutar, vezir ile filin yolunu açar.",
                    "Siyah merkeze ortak olur ve taşlarına yol açar.",
                    "At gelişirken e5 piyonuna saldırır.",
                    "At gelişir ve e5 piyonunu savunur.",
                    "Fil, siyahın en zayıf karesi f7'yi hedefler.",
                    "Fil aktifleşir ve beyazın f2 karesine bakar.",
                    "Fil feda edilir; amaç şahı roksuz bırakmak. Riskli bir fedadır."
                ],
                arrows: "f7-e8 f3-e5"
            },
            {
                title: "Greco Gambiti / Merkezli c3 Planı",
                aim: "c3 ve d4 sürüşleriyle merkezde piyon üstünlüğü kurmak, fili d3'e çekip e5 hattında baskı üretmek",
                moves: "1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.c3 Nf6 5.d4",
                steps: [
                    "Merkezi tutar, vezir ile filin yolunu açar.",
                    "Siyah merkeze ortak olur ve taşlarına yol açar.",
                    "At gelişirken e5 piyonuna saldırır.",
                    "At gelişir ve e5 piyonunu savunur.",
                    "Fil, siyahın en zayıf karesi f7'yi hedefler.",
                    "Fil aktifleşir ve beyazın f2 karesine bakar.",
                    "d4 sürüşünü hazırlar.",
                    "At gelişir ve e4 piyonuna saldırır.",
                    "Merkezi açar ve c5 filine saldırır."
                ],
                arrows: "d4-c5 d4-e5"
            },
            {
                title: "Rousseau Gambiti (Siyah Karşı Saldırısı)",
                aim: "siyahın 3...f5 ile beyazın e4 piyonuna yüklenip merkezi açması ve hızlı taktik fırsatlar araması",
                moves: "1.e4 e5 2.Nf3 Nc6 3.Bc4 f5",
                steps: [
                    "Merkezi tutar, vezir ile filin yolunu açar.",
                    "Siyah merkeze ortak olur ve taşlarına yol açar.",
                    "At gelişirken e5 piyonuna saldırır.",
                    "At gelişir ve e5 piyonunu savunur.",
                    "Fil, siyahın en zayıf karesi f7'yi hedefler.",
                    "e4'e kanattan vurup f hattını açmayı hedefler; riskli bir gambittir."
                ],
                arrows: "f5-e4 d2-d3"
            },
            {
                title: "Anti-Fried Liver (3...Bc5 / 4...Na5 Yan Yolu)",
                aim: "siyahın 4...Na5 ile fili değişip merkezde dengeyi koruması ve erken mat tuzaklarını söndürmesi",
                moves: "1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5 Na5",
                steps: [
                    "Merkezi tutar, vezir ile filin yolunu açar.",
                    "Siyah merkeze ortak olur ve taşlarına yol açar.",
                    "At gelişirken e5 piyonuna saldırır.",
                    "At gelişir ve e5 piyonunu savunur.",
                    "Fil, siyahın en zayıf karesi f7'yi hedefler.",
                    "At gelişir, e4'e saldırıp karşı oyun arar.",
                    "At ve fil birlikte f7'ye yüklenir.",
                    "Dikkat, bu bir hatadır: f7 korunmaz, beyaz fil f7'yi alıp şah çekerek üstünlük kazanır."
                ],
                arrows: "a5-c4 g5-f7"
            }
        ]
    },
    {
        opening: "Sicilya-Savunması",
        black: true,
        variants: [
            {
                title: "Najdorf Varyantı",
                aim: "5...a6 ile b5 sürüşünü hazırlamak, merkezde esnek kalmak ve e5/b5/d5 kırılımlarıyla keskin karşı oyun üretmek",
                moves: "1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 a6",
                steps: [
                    "Merkezi tutar, vezir ile filin yolunu açar.",
                    "Kanattan d4 karesini kontrol eder, dengesiz bir oyun ister.",
                    "At gelişir ve d4 sürüşünü destekler.",
                    "e5 karesini tutar, f6 atına rahat yer hazırlar.",
                    "Merkezi açıp taşlara alan kazandırır.",
                    "Kanat piyonunu merkez piyonuyla değişir, c hattını açar.",
                    "At merkeze yerleşerek piyonu geri alır.",
                    "e4 piyonuna saldırarak gelişir.",
                    "e4'ü savunurken at geliştirir.",
                    "b5 karesini beyazın taşlarına kapatır ve b5 sürüşünü hazırlar."
                ],
                arrows: "b7-b5 e7-e5"
            },
            {
                title: "Ejderha (Dragon) Varyantı",
                aim: "g6 ve Bg7 ile uzun çapraza batarya kurmak, c hattında baskı oluşturmak ve beyazın şah kanadı hücumuna karşı merkez/vezir kanadından vurmak",
                moves: "1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 g6",
                steps: [
                    "Merkezi tutar, vezir ile filin yolunu açar.",
                    "Kanattan d4 karesini kontrol eder, dengesiz bir oyun ister.",
                    "At gelişir ve d4 sürüşünü destekler.",
                    "e5 karesini tutar, f6 atına rahat yer hazırlar.",
                    "Merkezi açıp taşlara alan kazandırır.",
                    "Kanat piyonunu merkez piyonuyla değişir, c hattını açar.",
                    "At merkeze yerleşerek piyonu geri alır.",
                    "e4 piyonuna saldırarak gelişir.",
                    "e4'ü savunurken at geliştirir.",
                    "Filin g7'ye yerleşip uzun çapraza hâkim olmasını hazırlar."
                ],
                arrows: "f8-g7"
            },
            {
                title: "Klasik Varyant",
                aim: "5...Nc6 ile d4 ve e5 karelerini doğrudan kontrol etmek, dengeli gelişimle hem taktik hem konum savaşlarına açık kalmak",
                moves: "1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 Nc6",
                steps: [
                    "Merkezi tutar, vezir ile filin yolunu açar.",
                    "Kanattan d4 karesini kontrol eder, dengesiz bir oyun ister.",
                    "At gelişir ve d4 sürüşünü destekler.",
                    "e5 karesini tutar, f6 atına rahat yer hazırlar.",
                    "Merkezi açıp taşlara alan kazandırır.",
                    "Kanat piyonunu merkez piyonuyla değişir, c hattını açar.",
                    "At merkeze yerleşerek piyonu geri alır.",
                    "e4 piyonuna saldırarak gelişir.",
                    "e4'ü savunurken at geliştirir.",
                    "At geliştirir, d4 atına ve e5 karesine baskı kurar."
                ],
                arrows: "c6-d4 c6-e5"
            },
            {
                title: "Scheveningen Varyantı",
                aim: "e6 ve d6 ile sağlam bir küçük merkez kurmak, taşları esnek şekilde yerleştirip beyazın planına göre karşı saldırı seçmek",
                moves: "1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 e6",
                steps: [
                    "Merkezi tutar, vezir ile filin yolunu açar.",
                    "Kanattan d4 karesini kontrol eder, dengesiz bir oyun ister.",
                    "At gelişir ve d4 sürüşünü destekler.",
                    "e5 karesini tutar, f6 atına rahat yer hazırlar.",
                    "Merkezi açıp taşlara alan kazandırır.",
                    "Kanat piyonunu merkez piyonuyla değişir, c hattını açar.",
                    "At merkeze yerleşerek piyonu geri alır.",
                    "e4 piyonuna saldırarak gelişir.",
                    "e4'ü savunurken at geliştirir.",
                    "d5 ve f5 karelerini tutan esnek bir küçük merkez kurar."
                ],
                arrows: "f8-e7 e6-d5 d6-e5"
            },
            {
                title: "Sveshnikov Varyantı",
                aim: "5...e5 ile merkezde erken çatışma yaratmak, d5 karesindeki zayıflığı dinamik taş aktivitesi ve karşı saldırıyla telafi etmek",
                moves: "1.e4 c5 2.Nf3 Nc6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 e5",
                steps: [
                    "Merkezi tutar, vezir ile filin yolunu açar.",
                    "Kanattan d4 karesini kontrol eder, dengesiz bir oyun ister.",
                    "At gelişir ve d4 sürüşünü destekler.",
                    "d4 ve e5 karelerini kontrol ederek gelişir.",
                    "Merkezi açar ve gelişim hızını kullanır.",
                    "c piyonunu merkez piyonuyla değişir.",
                    "At merkezde piyonu geri alır.",
                    "At gelişir ve e4'e saldırır.",
                    "e4'ü savunur.",
                    "d4 atını kovalar; karşılığında d5 karesi zayıflar."
                ],
                arrows: "e5-d4 d4-b5"
            },
            {
                title: "Kapalı Sicilya",
                aim: "d4'ü geciktirip Nc3, g3 ve Bg2 ile sakin ama zehirli bir şah kanadı hücumu hazırlamak",
                moves: "1.e4 c5 2.Nc3 Nc6 3.g3 g6 4.Bg2 Bg7",
                steps: [
                    "Merkezi tutar, vezir ile filin yolunu açar.",
                    "Kanattan d4 karesini kontrol eder, dengesiz bir oyun ister.",
                    "e4'ü destekler, merkezi hemen açmaz.",
                    "Gelişirken d4 karesini kontrol eder.",
                    "Filin g2'ye gelmesini hazırlar.",
                    "Siyah da filini uzun çapraza hazırlar.",
                    "Fil uzun çaprazdan d5 karesine baskı kurar.",
                    "Fil d4 ve c3 yönünü gözetler."
                ],
                arrows: "g7-c3 f2-f4"
            },
            {
                title: "Alapin Varyantı",
                aim: "2.c3 ile d4 sürüşünü desteklemek, merkezde sağlam bir piyon yapısı kurup sicilya'nın klasik taktik karmaşasını azaltmak",
                moves: "1.e4 c5 2.c3",
                steps: [
                    "Merkezi tutar, vezir ile filin yolunu açar.",
                    "Kanattan d4 karesini kontrol eder, dengesiz bir oyun ister.",
                    "d4 sürüşünü piyonla destekler."
                ],
                arrows: "d2-d4"
            },
            {
                title: "Grand Prix Saldırısı",
                aim: "Nc3, f4 ve Nf3 ile beyazın şah kanadında hızlı mat ve vezir hücumu düzenlemek",
                moves: "1.e4 c5 2.Nc3 Nc6 3.f4",
                steps: [
                    "Merkezi tutar, vezir ile filin yolunu açar.",
                    "Kanattan d4 karesini kontrol eder, dengesiz bir oyun ister.",
                    "e4'ü destekler, merkezi hemen açmaz.",
                    "Gelişirken d4 karesini kontrol eder.",
                    "e5 karesini tutar ve şah kanadı saldırısını hazırlar."
                ],
                arrows: "g1-f3 f4-f5"
            },
            {
                title: "Smith-Morra Gambiti",
                aim: "c3 ve d4 piyonlarını feda ederek açık hatlar ve hızlı taş gelişimiyle erken taktik fırsatlar aramak",
                moves: "1.e4 c5 2.d4 cxd4 3.c3",
                steps: [
                    "Merkezi tutar, vezir ile filin yolunu açar.",
                    "Kanattan d4 karesini kontrol eder, dengesiz bir oyun ister.",
                    "Hızlı gelişim için merkezi hemen açar.",
                    "Sunulan piyonu alır.",
                    "Piyon feda ederek açık hat ve gelişim temposu ister."
                ],
                arrows: "d4-c3"
            }
        ]
    },
    {
        opening: "İskoç-Açılışı",
        black: false,
        variants: [
            {
                title: "Klasik İskoç (3...exd4 4.Nxd4)",
                aim: "merkezde açık hatlar ve aktif taşlarla hızlı gelişim sağlamak, d4 atını merkezde tutarak karşı oyun üretmek",
                moves: "1.e4 e5 2.Nf3 Nc6 3.d4 exd4 4.Nxd4",
                steps: [
                    "Merkezi tutar, vezir ile filin yolunu açar.",
                    "Siyah merkeze ortak olur ve taşlarına yol açar.",
                    "At gelişirken e5 piyonuna saldırır.",
                    "At gelişir ve e5 piyonunu savunur.",
                    "Merkeze hemen vurur ve fil ile vezire yol açar.",
                    "Merkezdeki gerilimi çözer ve piyonu alır.",
                    "At merkeze yerleşerek piyonu geri alır."
                ],
                arrows: "d4-c6 b1-c3"
            },
            {
                title: "İskoç Gambiti",
                aim: "d4 piyonunu feda ederek gelişim temposu kazanmak, c3/Bc4 ile f7 ve merkez karelerine baskı kurmak",
                moves: "1.e4 e5 2.Nf3 Nc6 3.d4 exd4 4.Bc4",
                steps: [
                    "Merkezi tutar, vezir ile filin yolunu açar.",
                    "Siyah merkeze ortak olur ve taşlarına yol açar.",
                    "At gelişirken e5 piyonuna saldırır.",
                    "At gelişir ve e5 piyonunu savunur.",
                    "Merkeze hemen vurur ve fil ile vezire yol açar.",
                    "Merkezdeki gerilimi çözer ve piyonu alır.",
                    "Piyonu hemen geri almaz; gelişip f7'yi hedefler."
                ],
                arrows: "c4-f7 c2-c3"
            },
            {
                title: "Göring Gambiti",
                aim: "c3 ile ikinci piyonu da merkez/hat üstünlüğüne çevirmek, siyahın taşlarını sıkıştırıp erken taktik fırsatlar aramak",
                moves: "1.e4 e5 2.Nf3 Nc6 3.d4 exd4 4.c3",
                steps: [
                    "Merkezi tutar, vezir ile filin yolunu açar.",
                    "Siyah merkeze ortak olur ve taşlarına yol açar.",
                    "At gelişirken e5 piyonuna saldırır.",
                    "At gelişir ve e5 piyonunu savunur.",
                    "Merkeze hemen vurur ve fil ile vezire yol açar.",
                    "Merkezdeki gerilimi çözer ve piyonu alır.",
                    "Piyon teklif ederek hızlı gelişim arar."
                ],
                arrows: "c3-d4 f1-c4"
            },
            {
                title: "Mieses Varyantı",
                aim: "4...Nf6 sonrasında e5 veya d5 kırılımıyla merkezdeki gerilimi artırıp siyahın şahını güvenli alandan uzaklaştırmak",
                moves: "1.e4 e5 2.Nf3 Nc6 3.d4 exd4 4.Nxd4 Nf6 5.Nxc6 bxc6",
                steps: [
                    "Merkezi tutar, vezir ile filin yolunu açar.",
                    "Siyah merkeze ortak olur ve taşlarına yol açar.",
                    "At gelişirken e5 piyonuna saldırır.",
                    "At gelişir ve e5 piyonunu savunur.",
                    "Merkeze hemen vurur ve fil ile vezire yol açar.",
                    "Merkezdeki gerilimi çözer ve piyonu alır.",
                    "At merkeze yerleşerek piyonu geri alır.",
                    "At gelişir ve e4'e saldırır.",
                    "At değişimiyle siyahın piyon yapısını değiştirir.",
                    "Merkeze doğru alır, d5 sürüşünü destekler."
                ],
                arrows: "e4-e5 e5-f6"
            },
            {
                title: "Schmidt Varyantı",
                aim: "4...Nf6 5.Nxc6 d5 ile siyahın merkezde karşı hamle yapmasına izin verip taş koordinasyonu ve açık hatlarla denge/üstünlük aramak",
                moves: "1.e4 e5 2.Nf3 Nc6 3.d4 exd4 4.Nxd4 Nf6 5.Nxc6 bxc6 6.e5 Qe7",
                steps: [
                    "Merkezi tutar, vezir ile filin yolunu açar.",
                    "Siyah merkeze ortak olur ve taşlarına yol açar.",
                    "At gelişirken e5 piyonuna saldırır.",
                    "At gelişir ve e5 piyonunu savunur.",
                    "Merkeze hemen vurur ve fil ile vezire yol açar.",
                    "Merkezdeki gerilimi çözer ve piyonu alır.",
                    "At merkeze yerleşerek piyonu geri alır.",
                    "At gelişir ve e4'e saldırır.",
                    "At değişimiyle siyahın piyon yapısını değiştirir.",
                    "Merkeze doğru alır, d5 sürüşünü destekler.",
                    "f6 atını kovalayıp alan kazanır.",
                    "e5 piyonunu açmaza alır, atın kaçması için zaman kazanır."
                ],
                arrows: "e5-f6 e7-e5"
            },
            {
                title: "Malaniuk / Potter Çizgisi (4...Bc5)",
                aim: "siyahın filini aktif kareye çıkarmasına karşılık Be3 ve Nxc6 ile piyon yapısını bozup uzun vadeli baskı kurmak",
                moves: "1.e4 e5 2.Nf3 Nc6 3.d4 exd4 4.Nxd4 Bc5",
                steps: [
                    "Merkezi tutar, vezir ile filin yolunu açar.",
                    "Siyah merkeze ortak olur ve taşlarına yol açar.",
                    "At gelişirken e5 piyonuna saldırır.",
                    "At gelişir ve e5 piyonunu savunur.",
                    "Merkeze hemen vurur ve fil ile vezire yol açar.",
                    "Merkezdeki gerilimi çözer ve piyonu alır.",
                    "At merkeze yerleşerek piyonu geri alır.",
                    "Gelişirken d4 atına baskı kurar."
                ],
                arrows: "c5-d4 c1-e3 d4-c6"
            },
            {
                title: "Steinitz / 3...d6 Yan Yolu",
                aim: "siyahın merkezi kapalı tutma isteğine karşı d4'ü koruyarak alan üstünlüğü ve gelişim avantajı toplamak",
                moves: "1.e4 e5 2.Nf3 Nc6 3.d4 d6",
                steps: [
                    "Merkezi tutar, vezir ile filin yolunu açar.",
                    "Siyah merkeze ortak olur ve taşlarına yol açar.",
                    "At gelişirken e5 piyonuna saldırır.",
                    "At gelişir ve e5 piyonunu savunur.",
                    "Merkeze hemen vurur ve fil ile vezire yol açar.",
                    "e5'i sağlam tutar, merkezi teslim etmez."
                ],
                arrows: "d4-e5 b1-c3"
            }
        ]
    }
];

(() => {
    const root = document.querySelector('.quasar-chess-cards');
    if (!root) return;
    const aimIcon = '<svg class="quasar-aim-svg" viewBox="2 2 20 20"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 17h-2v-2h2zm2-7.8l-.9.9c-.8.7-1.1 1.2-1.1 2.4h-2c0-1.6.5-2.3 1.3-3.1l1.2-1.2c.4-.3.5-.7.5-1.2a2 2 0 00-4 0H8a4 4 0 018 0c0 .9-.4 1.6-1 2.2z"/></svg>';
    const arrow = turn => `<svg viewBox="0 0 24 24" style="transform:rotate(${turn}deg)"><path d="M7 3l11 9-11 9v-4l6-5-6-5z"/></svg>`;
    const icons = [arrow(180), '<svg viewBox="0 0 24 24"><path d="M12 5V2L7 6l5 4V7a5 5 0 11-5 5H5a7 7 0 107-7z"/></svg>', arrow(0)];

    document.head.insertAdjacentHTML('beforeend', `
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600&display=swap">
<style>
body,body *:not(svg):not(svg *){font-family:"Outfit",system-ui,sans-serif!important}
#quasar-main .quasar-chess-cards{box-sizing:border-box;padding:32px 10px 60px;gap:16px;overflow-y:auto;overflow-x:hidden;
  button{touch-action:manipulation;-webkit-tap-highlight-color:transparent;cursor:pointer}
  > *{flex-shrink:0}
  .q-opening{width:100%;max-width:640px}
  .q-opening-head{position:relative;overflow:hidden;width:100%;display:flex;align-items:center;gap:16px;padding:18px;text-align:left;color:var(--quasar);
    border:1px solid color-mix(in srgb,var(--quasar) 30%,transparent);border-radius:16px;
    background:linear-gradient(120deg,color-mix(in srgb,var(--quasar) 14%,#000),#000 62%);
    transition:border-color .3s,box-shadow .3s}
  .q-opening-head::after{content:"";position:absolute;left:12%;right:12%;bottom:0;height:1px;background:linear-gradient(90deg,transparent,var(--quasar),transparent);opacity:0;transition:opacity .3s}
  .q-opening-head:hover,.q-opening-head:focus-visible,.q-opening.open .q-opening-head{border-color:color-mix(in srgb,var(--quasar) 70%,transparent);box-shadow:0 10px 32px color-mix(in srgb,var(--quasar) 18%,transparent)}
  .q-opening.open .q-opening-head::after{opacity:1}
  .q-emblem{width:48px;height:48px;flex:none;display:grid;place-items:center;border-radius:50%;border:1px solid color-mix(in srgb,var(--quasar) 45%,transparent)}
  .q-emblem svg{width:34px;height:34px}
  .q-name{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}
  .q-name b{font:500 clamp(19px,5vw,25px)/1.3 "Outfit",sans-serif;letter-spacing:.01em}
  .q-name small{font:300 15px/1.3 "Outfit",sans-serif;opacity:.65}
  .q-opening-head i{width:32px;height:32px;flex:none;display:grid;place-items:center;border-radius:50%;background:color-mix(in srgb,var(--quasar) 12%,transparent);transition:transform .35s}
  .q-opening-head i::before{content:"";width:7px;height:7px;margin-top:-3px;border:solid currentColor;border-width:0 1.5px 1.5px 0;transform:rotate(45deg)}
  .q-opening-head[aria-expanded="true"] i{transform:rotate(180deg)}
  .q-panel-body{display:grid;grid-template-rows:0fr;visibility:hidden;transition:grid-template-rows .35s,visibility .35s}
  .q-panel-body > div{min-height:0;overflow:hidden;display:flex;flex-direction:column;gap:44px}
  .q-opening.open .q-panel-body{grid-template-rows:1fr;visibility:visible}
  .quasar-chess-card{height:auto;max-width:640px;gap:12px}
  .quasar-chess-card:first-child{margin-top:22px}
  .quasar-chess-variant-title{cursor:pointer;color:var(--quasar);font:500 clamp(18px,4.6vw,21px)/1.35 "Outfit",sans-serif;gap:10px}
  .quasar-aim-svg{width:18px;max-width:18px;flex:none}
  .quasar-chess-aim{margin:0;font:300 clamp(15px,3.8vw,17px)/1.65 "Outfit",sans-serif}
  .quasar-chess-group{height:auto}
  .quasar-chess-up{height:auto;align-items:stretch;gap:6px}
  .quasar-chess-cord-y{width:10px;height:auto;flex:none;padding:4px 0}
  .quasar-chess-cord-y .quasar-cord-el{flex:1;max-height:none}
  .quasar-chess-border-effect{flex:1;min-width:0;width:auto}
  .quasar-chess{position:relative;overflow:hidden}
  .quasar-chess-cell{min-width:0;max-width:none}
  .quasar-coordinate-text{display:none}
  .q-piece{position:absolute;left:0;top:0;margin:0;display:flex;pointer-events:none}
  .q-piece svg{width:100%;height:100%;max-width:none}
  .quasar-chess-down{padding-bottom:0;align-items:stretch}
  .quasar-chess-cord-x{width:auto;margin-left:16px;padding:0 4px}
  .quasar-chess-cord-x .quasar-cord-el{flex:1;max-width:none}
  .quasar-notatin-group{margin-top:14px;gap:clamp(8px,3vw,22px);justify-content:center}
  .quasar-notatin-group button{width:46px;height:46px;max-width:none;flex:none;padding:0;display:grid;place-items:center}
  .quasar-notatin-group button:disabled{opacity:.35;cursor:default}
  .quasar-notatin-group .q-train svg,.quasar-notatin-group .q-train svg path{width:22px;height:22px;fill:#ff2b3d!important}
  .quasar-notatin-group .q-train,.quasar-notatin-group .q-train:is(:hover,:focus,:active),.quasar-notatin-group .q-train svg{box-shadow:none!important;filter:none!important;text-shadow:none!important}
  .quasar-notatin-group .q-train[aria-pressed="true"]{background:color-mix(in srgb,#ff2b3d 22%,transparent);border-color:#ff2b3d}
  .q-status{display:block;min-height:24px;text-align:center;font-size:15px}
  .quasar-chess,.quasar-chess *{-webkit-tap-highlight-color:transparent!important;-webkit-user-select:none;user-select:none;outline:none!important}
  .q-slot{width:100%;max-width:640px;min-height:min(125vw,720px)}
  .quasar-chess .quasar-chess-cell{position:relative}
  .quasar-chess .quasar-chess-cell::before,.quasar-chess .quasar-chess-cell::after{content:none!important}
  .quasar-chess .quasar-chess-cell:is(:hover,:focus,:active){filter:none!important;box-shadow:none!important}
  .quasar-notatin-group .q-auto svg,.quasar-notatin-group .q-auto svg path{width:22px;height:22px;fill:#ff2b3d!important}
  .quasar-notatin-group .q-auto[aria-pressed="true"]{background:color-mix(in srgb,#ff2b3d 22%,transparent);border-color:#ff2b3d}
  .q-settings{width:100%;max-width:640px;display:flex;flex-wrap:wrap;justify-content:flex-end;gap:8px}
  .q-toggle{min-height:40px;padding:8px 16px;border-radius:20px;border:1px solid color-mix(in srgb,var(--quasar) 30%,transparent);background:transparent;color:var(--quasar);font-size:14px}
  .q-toggle[aria-pressed="true"]{background:color-mix(in srgb,var(--quasar) 14%,transparent);border-color:color-mix(in srgb,var(--quasar) 70%,transparent)}
}
html,body,#quasar-main,#quasar-main .quasar-chess-cards{scrollbar-width:none}
html::-webkit-scrollbar,body::-webkit-scrollbar,#quasar-main::-webkit-scrollbar,#quasar-main .quasar-chess-cards::-webkit-scrollbar{display:none}
@media (prefers-reduced-motion:reduce){#quasar-main .quasar-chess-cards *,#quasar-main .quasar-chess-cards *::after{transition:none!important;animation:none!important}}
</style>`);

    const el = (tag, cls, html = '') => {
        const e = document.createElement(tag);
        e.className = cls; e.innerHTML = html; return e;
    };
    let uid = 0;
    // Her taşa ayrı SVG id: kapalı panel yüzünden şah/vezir renginin kaybolmasını önler
    const prefs = { arrows: true, voice: false };
    try { Object.assign(prefs, JSON.parse(localStorage.getItem('quasarChessPrefs'))); } catch {}
    const canSpeak = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
    function say(text, done) {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'tr-TR';
        const voice = speechSynthesis.getVoices().find(v => v.lang.startsWith('tr'));
        if (voice) u.voice = voice;
        let ended = false, guard;
        const end = () => { if (ended) return; ended = true; clearTimeout(guard); done?.(); };
        u.onend = u.onerror = end;
        guard = setTimeout(end, 3000 + text.length * 130); // bitiş olayı gelmezse takılmasın
        speechSynthesis.speak(u);
    }
    let activeStop = null; // aynı anda yalnızca bir tahta oynar/konuşur

    function settingsBar() {
        const bar = el('div', 'q-settings');
        [['arrows', 'Oklar'], ['voice', 'Sesli anlatım']].forEach(([key, label]) => {
            if (key === 'voice' && !canSpeak) return;
            const b = el('button', 'q-toggle');
            b.type = 'button';
            const paint = () => {
                b.textContent = `${label}: ${prefs[key] ? 'açık' : 'kapalı'}`;
                b.setAttribute('aria-pressed', prefs[key]);
            };
            b.onclick = () => {
                prefs[key] = !prefs[key];
                try { localStorage.setItem('quasarChessPrefs', JSON.stringify(prefs)); } catch {}
                if (key === 'voice' && !prefs.voice) speechSynthesis.cancel();
                paint();
                document.dispatchEvent(new Event('q-prefs'));
            };
            paint();
            bar.append(b);
        });
        return bar;
    }

    const art = type => {
        const [set, name] = type.split('.'), n = ++uid;
        return quasarChessElements[set][name].replace(/g-(sah|vezir|kale|fil|at|piyon)-(rv|bv|r|b)\b/g, m => `${m}-${n}`);
    };

    const isWhite = p => p.type.startsWith('redSet');
    const kind = p => p.type.split('.')[1];

    function startBoard() {
        const b = {};
        quasarChessArray.forEach((o, id) => {
            const [sq, type] = Object.entries(o)[0];
            b[sq] = { id, type };
        });
        return b;
    }

    function apply(board, { from, to, promo }) {
        const b = { ...board }, p = b[from];
        const df = to.charCodeAt(0) - from.charCodeAt(0);
        if (kind(p) === 'piyon' && df && !b[to]) delete b[to[0] + from[1]]; // geçerken alma
        if (kind(p) === 'sah' && Math.abs(df) === 2) { // rok
            const r = from[1], a = (df > 0 ? 'H' : 'A') + r;
            b[(df > 0 ? 'F' : 'D') + r] = b[a]; delete b[a];
        }
        b[to] = promo ? { id: p.id, type: p.type.replace('piyon', promo) } : p;
        delete b[from];
        return b;
    }

    // Taş, "from" karesinden "to" karesine kurallara göre gidebilir mi?
    function reaches(b, from, to, last) {
        const p = b[from], target = b[to], white = isWhite(p), name = kind(p);
        if (from === to || (target && isWhite(target) === white)) return false;
        const dx = to.charCodeAt(0) - from.charCodeAt(0), dy = to[1] - from[1];
        const ax = Math.abs(dx), ay = Math.abs(dy);
        const clear = () => {
            for (let i = 1; i < Math.max(ax, ay); i++)
                if (b[String.fromCharCode(from.charCodeAt(0) + i * Math.sign(dx)) + (+from[1] + i * Math.sign(dy))]) return false;
            return true;
        };
        if (name === 'at') return ax * ay === 2;
        if (name === 'sah') return Math.max(ax, ay) === 1;
        if (name === 'fil') return ax === ay && clear();
        if (name === 'kale') return (!dx || !dy) && clear();
        if (name === 'vezir') return (!dx || !dy || ax === ay) && clear();
        const dir = white ? 1 : -1;
        if (!dx) return !target && (dy === dir ||
            (dy === 2 * dir && from[1] === (white ? '2' : '7') && !b[from[0] + (+from[1] + dir)]));
        if (ax !== 1 || dy !== dir) return false;
        const side = to[0] + from[1]; // geçerken alma: rakip piyon az önce iki kare ilerlemiş olmalı
        return !!target || (!!last && last.to === side && Math.abs(last.to[1] - last.from[1]) === 2 && !!b[side] && kind(b[side]) === 'piyon');
    }

    const attacked = (b, sq, byWhite) => Object.keys(b).some(f => {
        const p = b[f];
        if (isWhite(p) !== byWhite) return false;
        if (kind(p) === 'piyon')
            return Math.abs(sq.charCodeAt(0) - f.charCodeAt(0)) === 1 && sq[1] - f[1] === (byWhite ? 1 : -1);
        return reaches(b, f, sq);
    });

    const inCheck = (b, white) => {
        const king = Object.keys(b).find(s => kind(b[s]) === 'sah' && isWhite(b[s]) === white);
        return !!king && attacked(b, king, !white);
    };

    // Tek bir notasyon hamlesini (Nf3, exd5, O-O, e8=Q...) from/to'ya çevirir
    function findMove(b, san, white, last) {
        const clean = san.replace(/[+#!?]+$/g, '');
        if (/^[O0]-[O0](-[O0])?$/i.test(clean)) {
            const long = clean.length > 3, r = white ? '1' : '8';
            const from = 'E' + r, to = (long ? 'C' : 'G') + r, rook = b[(long ? 'A' : 'H') + r];
            const empty = [...(long ? 'BCD' : 'FG')].every(f => !b[f + r]);
            const safe = [...(long ? 'EDC' : 'EFG')].every(f => !attacked(b, f + r, !white));
            const ok = b[from] && kind(b[from]) === 'sah' && rook && kind(rook) === 'kale' && empty && safe;
            return ok ? { from, to } : null;
        }
        const m = clean.match(/^([KQRBN])?([a-h])?([1-8])?x?([a-h][1-8])(?:=?([QRBN]))?$/);
        if (!m) return null;
        const names = { K: 'sah', Q: 'vezir', R: 'kale', B: 'fil', N: 'at' };
        const [, letter, file, rank, dest, up] = m;
        const name = letter ? names[letter] : 'piyon', to = dest.toUpperCase();
        const promo = up && names[up];
        if (name === 'piyon' && /[18]$/.test(to) !== !!promo) return null;
        if (name !== 'piyon' && promo) return null;
        const found = Object.keys(b).filter(from =>
            isWhite(b[from]) === white && kind(b[from]) === name &&
            (!file || from[0] === file.toUpperCase()) &&
            (name !== 'piyon' || file || from[0] === to[0]) &&
            (!rank || from[1] === rank) &&
            reaches(b, from, to, last) &&
            !inCheck(apply(b, { from, to }), white));
        return found.length === 1 ? { from: found[0], to, promo } : null;
    }

    function parsePGN(pgn) {
        const tokens = pgn.replace(/\{[^}]*\}/g, ' ').replace(/\d+\s*\.+/g, ' ').split(/\s+/)
            .filter(t => t && !/^(1-0|0-1|1\/2-1\/2|\*)$/.test(t));
        const plies = [];
        let b = startBoard();
        const states = [b];
        for (const [i, san] of tokens.entries()) {
            const move = findMove(b, san, i % 2 === 0, plies[i - 1]);
            if (!move) {
                const error = `Hatalı hamle: ${(i >> 1) + 1}${i % 2 ? '...' : '.'} ${san}`;
                console.warn(error, pgn);
                return { plies, states, error };
            }
            plies.push(move);
            b = apply(b, move);
            states.push(b);
        }
        return { plies, states };
    }

    const sounds = {};
    const play = n => {
        const a = sounds[n] ??= new Audio(`build/assets/sounds/chess${n}.m4a`);
        a.currentTime = 0;
        a.play().catch(() => {});
    };

    function card({ title, aim, arrows, moves: pgn, steps = [] }, black) {
        const { plies: moves, states, error } = parsePGN(pgn);
        const c = el('div', 'quasar-chess-card');
        const head = el('span', 'quasar-chess-variant-title', aimIcon);
        head.prepend(title);
        const text = el('span', 'quasar-chess-aim'); text.textContent = aim;
        if (error) { text.textContent = error; text.classList.add('quasar-aim-active'); }
        head.onclick = () => text.classList.toggle('quasar-aim-active');

        const board = el('div', 'quasar-chess'), cells = {};
        // black: true ise tahta 180° döner, siyah altta görünür
        const ranks = [8, 7, 6, 5, 4, 3, 2, 1], files = [...'ABCDEFGH'];
        if (black) { ranks.reverse(); files.reverse(); }
        ranks.forEach(r => files.forEach(f => {
            const dark = ('ABCDEFGH'.indexOf(f) + r) % 2;
            const cell = el('div', 'quasar-chess-cell' + (dark ? ' quasar-t1' : ''), `<span class="quasar-coordinate-text">${f}${r}</span>`);
            cell.dataset.square = f + r;
            board.append(cells[f + r] = cell);
        }));

        const pieces = new Map(), total = moves.length;
        let ply = 0, training = false, picked = null, wrong = 0, timer, run = 0;

        // Kare ölçüleri yalnızca tahta boyutu değişince okunur
        const geo = {};
        let width = 0;
        const measure = () => {
            for (const [sq, c] of Object.entries(cells)) {
                const w = c.offsetWidth, h = c.offsetHeight;
                geo[sq] = [c.offsetLeft + w * .05, c.offsetTop + h * .05, w * .9, h * .9];
            }
        };

        // Oklar: varyanta yazılan arrows: "c4-f7 f3-g5" son konumda çizilir
        const ideas = (arrows?.match(/[a-h][1-8]\W?[a-h][1-8]/gi) || []).map(a => ({ from: a.slice(0, 2).toUpperCase(), to: a.slice(-2).toUpperCase() }));
        const layer = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        const grad = `q-ar-${++uid}`;
        layer.setAttribute('class', 'q-arrows');
        const host = document.createElement('div');
        host.setAttribute('style', 'all:initial!important;display:block!important;position:absolute!important;inset:0!important;z-index:4!important;pointer-events:none!important');
        const shadow = host.attachShadow({ mode: 'open' });
        shadow.innerHTML = '<style>svg{display:block;overflow:visible}.arrows{filter:drop-shadow(0 1px 2px rgba(0,0,0,.7))}.next{opacity:.8}</style>';
        shadow.append(layer);
        board.append(host);
        let arrowsHTML = '';

        // Seçili kare, son hamle, ipucu ve yanlış hamle işaretleri
        function paint() {
            let marks = '';
            for (const [sq, cell] of Object.entries(cells)) {
                const has = n => cell.classList.contains(n);
                if (!geo[sq] || !(has('q-last') || has('q-sel') || has('q-hint') || has('q-bad'))) continue;
                const size = geo[sq][2] / .9, x = geo[sq][0] - size * .05, y = geo[sq][1] - size * .05;
                const box = attrs => `<rect x="${x}" y="${y}" width="${size}" height="${size}" ${attrs}/>`;
                if (has('q-last')) marks += box('fill="#c4001d" fill-opacity=".34"');
                if (has('q-sel')) {
                    const L = size * .26, a = x + 1.5, b = y + 1.5, c = x + size - 1.5, d = y + size - 1.5;
                    marks += box(`fill="url(#${grad}-sel)"`) +
                        `<path fill="none" stroke="#ff1430" stroke-width="3" d="M${a},${b + L}V${b}H${a + L}M${c - L},${b}H${c}V${b + L}M${c},${d - L}V${d}H${c - L}M${a + L},${d}H${a}V${d - L}"/>`;
                }
                if (has('q-hint') || has('q-bad')) marks += box(`fill="url(#${grad}-sel)" stroke="#ff1430" stroke-width="2"`);
            }
            layer.innerHTML = `<defs><radialGradient id="${grad}-sel"><stop offset=".35" stop-color="#e0001f" stop-opacity=".1"/><stop offset="1" stop-color="#e0001f" stop-opacity=".75"/></radialGradient></defs>${marks}<g class="arrows">${arrowsHTML}</g>`;
        }
        new MutationObserver(paint).observe(board, { subtree: true, attributeFilter: ['class'] });

        function arrowPath({ from, to }, cls, i = 0) {
            const [x1, y1, w] = geo[from], [x2, y2] = geo[to], size = w / .9;
            const ax = x1 + w / 2, ay = y1 + w / 2, bx = x2 + w / 2, by = y2 + w / 2;
            const len = Math.hypot(bx - ax, by - ay);
            if (!len) return '';
            const ux = (bx - ax) / len, uy = (by - ay) / len;
            const at = (d, side = 0) => `${ax + ux * d - uy * side},${ay + uy * d + ux * side}`;
            const start = size * .3, tip = len + size * .08, base = tip - size * .42, notch = tip - size * .3;
            const thin = size * .012, body = size * .062, wing = size * .2, id = `${grad}-${i}`;
            const d = `M${at(start, thin)} L${at(notch, body)} L${at(base, wing)} L${at(tip)} L${at(base, -wing)} L${at(notch, -body)} L${at(start, -thin)}Z`;
            return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}"><stop offset="0" stop-color="#8b0012" stop-opacity=".2"/><stop offset=".45" stop-color="#d0001d"/><stop offset="1" stop-color="#ff1430"/></linearGradient><path class="${cls}" fill="url(#${id})" d="${d}"/>`;
        }

        function decorate() {
            Object.values(cells).forEach(c => c.classList.remove('q-last'));
            const last = moves[ply - 1];
            if (last) [last.from, last.to].forEach(sq => cells[sq].classList.add('q-last'));
            layer.setAttribute('width', board.clientWidth);
            layer.setAttribute('height', board.clientHeight);
            let paths = '';
            if (prefs.arrows && !training && width) {
                if (ply < total) paths = arrowPath(moves[ply], 'next'); // sıradaki hamle
                else paths = ideas.map((a, i) => arrowPath(a, 'idea', i)).join(''); // ana fikir
            }
            arrowsHTML = paths;
            paint();
        }

        // Taşlar tahtanın üstünde sabit kalır, yalnızca hareket eden güncellenir
        function render(animate, force) {
            const next = states[ply], alive = new Set();
            for (const [sq, { id, type }] of Object.entries(next)) {
                alive.add(id);
                let p = pieces.get(id);
                const fresh = !p;
                if (fresh) { p = el('div', 'q-piece'); pieces.set(id, p); board.append(p); }
                if (p.dataset.type !== type) { p.dataset.type = type; p.innerHTML = art(type); }
                const moved = p.dataset.sq !== sq;
                p.style.zIndex = moved && !fresh ? 3 : 1;
                if (!moved && !force) continue;
                p.dataset.sq = sq;
                const [x, y, w, h] = geo[sq];
                p.style.transition = animate && !fresh ? 'transform .22s ease' : 'none';
                p.style.width = `${w}px`;
                p.style.height = `${h}px`;
                p.style.transform = `translate(${x}px,${y}px)`;
                if (animate && fresh) p.animate([{ opacity: 0 }, { opacity: 1 }], 220);
            }
            pieces.forEach((p, id) => {
                if (alive.has(id)) return;
                pieces.delete(id);
                if (!animate) return p.remove();
                p.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: 'forwards' })
                    .onfinish = () => p.remove();
            });
            prev.disabled = training || ply === 0; fwd.disabled = training || ply === total;
            player.disabled = training || !total;
            decorate();
        }
        document.addEventListener('q-prefs', decorate);

        const group = el('div', 'quasar-notatin-group');
        const [prev, again, fwd] = ['former', 'again', 'next'].map((n, i) => {
            const btn = el('button', `quasar-${n}-button`, icons[i]);
            btn.type = 'button';
            btn.setAttribute('aria-label', ['Geri', 'Baştan', 'İleri'][i]);
            group.append(btn); return btn;
        });
        // Bekleyen hamle ve sesi iptal eder
        function halt() {
            run++;
            clearTimeout(timer);
            if (activeStop && activeStop !== stopAll) activeStop();
            activeStop = stopAll;
            if (canSpeak) speechSynthesis.cancel();
        }
        function stopAll() {
            run++;
            clearTimeout(timer);
            if (canSpeak) speechSynthesis.cancel();
            showPlayer(false);
            if (training) finish();
        }
        // Amacı okur; okuma bitince (ses kapalıysa "delay" sonra) "then" çalışır
        function narrate(then, delay = 900) {
            const id = run;
            const go = wait => { if (then && id === run) timer = setTimeout(() => id === run && then(), wait); };
            if (canSpeak && prefs.voice && steps[ply - 1]) say(steps[ply - 1], () => go(350));
            else go(delay);
        }
        function advance(then, delay) {
            const count = Object.keys(states[ply]).length;
            ply++;
            play(Object.keys(states[ply]).length < count ? 2 : 1);
            render(true);
            narrate(then, delay);
        }
        prev.onclick = () => { stopAuto(); if (ply === 0) return; ply--; play(1); render(true); if (ply) narrate(); };
        fwd.onclick = () => { stopAuto(); if (ply < total) advance(); };

        // ---- Otomatik oynatma ----
        const playIcon = '<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg>';
        const pauseIcon = '<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';
        const player = el('button', 'quasar-again-button q-auto', playIcon);
        player.type = 'button';
        const showPlayer = on => {
            player.innerHTML = on ? pauseIcon : playIcon;
            player.setAttribute('aria-pressed', on);
            player.setAttribute('aria-label', on ? 'Durdur' : 'Otomatik oynat');
        };
        showPlayer(false);
        function stopAuto() { halt(); showPlayer(false); }
        function step() {
            if (!board.isConnected || getComputedStyle(board).visibility === 'hidden') return stopAuto();
            if (ply === total) return showPlayer(false);
            advance(step);
        }
        player.onclick = () => {
            if (player.getAttribute('aria-pressed') === 'true') return stopAuto();
            stopAuto();
            if (ply === total) { ply = 0; render(true); }
            showPlayer(true);
            step(); // ilk ses dokunuş anında başlamalı (iOS)
        };

        // ---- Alıştırma modu ----
        const status = el('span', 'q-status');
        status.setAttribute('aria-live', 'polite');
        const train = el('button', 'quasar-again-button q-train', '<svg viewBox="0 0 24 24"><path d="M5 13.2v4L12 21l7-3.8v-4L12 17zM12 3L1 9l11 6 9-4.9V17h2V9z"/></svg>');
        train.type = 'button';
        train.title = 'Alıştırma';
        train.setAttribute('aria-label', 'Alıştırma');
        train.setAttribute('aria-pressed', 'false');
        const myTurn = () => (ply % 2 === 0) !== !!black; // black: true ise sen siyahsın
        const clearMarks = () => Object.values(cells).forEach(x => x.classList.remove('q-sel', 'q-hint', 'q-bad'));

        function finish() {
            clearTimeout(timer); clearMarks();
            training = false; picked = null; wrong = 0;
            train.setAttribute('aria-pressed', 'false');
            status.textContent = '';
            render(true);
        }
        function turn() {
            if (ply === total) return finish(); // bitince alıştırma kendiliğinden kapanır
            if (myTurn()) return;
            advance(turn, 600); // rakibi sistem oynar
        }
        function setTraining(on) {
            stopAuto(); clearMarks();
            training = on; picked = null; wrong = 0; ply = 0;
            train.setAttribute('aria-pressed', on);
            status.textContent = on ? `Sen ${black ? 'siyah' : 'beyaz'} taşlarla oynuyorsun` : '';
            render(true);
            if (on && !myTurn()) timer = setTimeout(turn, 600);
        }
        train.onclick = () => setTraining(!training);
        again.onclick = () => { stopAuto(); if (training) return setTraining(true); ply = 0; render(true); };

        board.onclick = e => {
            const sq = e.target.closest('.quasar-chess-cell')?.dataset.square;
            if (!sq || !training || ply === total || !myTurn()) return;
            const piece = states[ply][sq];
            if (piece && isWhite(piece) === (ply % 2 === 0)) { // kendi taşını seç
                clearMarks(); picked = sq; cells[sq].classList.add('q-sel');
                return;
            }
            if (!picked) return;
            const move = moves[ply], correct = picked === move.from && sq === move.to;
            clearMarks(); picked = null;
            if (correct) {
                wrong = 0; status.textContent = '';
                halt();
                advance(turn, 600);
                return;
            }
            wrong++;
            cells[sq].classList.add('q-bad');
            status.textContent = wrong > 1 ? '✗ Yanlış hamle. İpucu: parlayan taşı oyna' : '✗ Yanlış hamle, tekrar dene';
            if (wrong > 1) cells[move.from].classList.add('q-hint');
        };

        const up = el('div', 'quasar-chess-up'), down = el('div', 'quasar-chess-down'), wrap = el('div', 'quasar-chess-group');
        const border = el('div', 'quasar-chess-border-effect');
        const coords = (cls, list) => el('div', `${cls} quasar-cord-container`, list.map(v => `<span class="quasar-cord-el">${v}</span>`).join(''));
        border.append(board);
        up.append(coords('quasar-chess-cord-y', ranks), border);
        down.append(coords('quasar-chess-cord-x', files), group);
        wrap.append(up, down);
        c.append(head, text, wrap, status);
        if (total) again.after(train, player); // tekrar butonunun sağında
        measure();
        render(false);
        new ResizeObserver(() => {
            if (board.offsetWidth === width) return;
            width = board.offsetWidth;
            measure();
            render(false, true);
        }).observe(board);
        return c;
    }

    // Bütün tahtaları aynı anda kurmak yerine görünene kadar boş yer tutulur
    const pending = new WeakMap();
    const lazy = new IntersectionObserver(entries => entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        lazy.unobserve(target);
        target.replaceWith(pending.get(target)());
    }));

    root.textContent = '';
    root.append(settingsBar());
    quasarChessArrayVariants.forEach(o => {
        const item = el('div', 'q-opening'), body = el('div', 'q-panel-body'), list = el('div', '');
        const btn = el('button', 'q-opening-head', '<span class="q-emblem" aria-hidden="true"></span><span class="q-name"><b></b><small></small></span><i aria-hidden="true"></i>');
        btn.type = 'button';
        btn.querySelector('.q-emblem').innerHTML = art(o.icon || 'blackSet.at');
        btn.querySelector('b').textContent = o.opening.replace(/-/g, ' ');
        btn.querySelector('small').textContent = `${o.variants.length} varyant`;
        btn.setAttribute('aria-expanded', 'false');
        btn.onclick = () => {
            const open = item.classList.toggle('open');
            btn.setAttribute('aria-expanded', open);
            if (open && !list.childElementCount) o.variants.forEach(v => {
                const slot = el('div', 'q-slot');
                pending.set(slot, () => card(v, v.black ?? o.black));
                list.append(slot);
                lazy.observe(slot);
            });
        };
        body.append(list); item.append(btn, body); root.append(item);
    });
})();