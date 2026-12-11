// Asset: orbital_dropship_flight_cockpit | Pack: cockpit_driver_pack | OpenPoly3D V1.0 Recipe
// Archetype: #3 fps_cockpit | Rig: fps_rig | Pivot: camera-origin (-Z forward, locked)
// Features: Recessed 512px orbital MFDs, collimated HUD combiner, twin-horn flight yoke, HOTAS throttle, optional overhead rollbar

export const meta = {
    id: 'orbital_dropship_flight_cockpit',
    name: 'Orbital Dropship Flight Cockpit',
    pack: 'cockpit_driver_pack',
    archetype: 'fps_cockpit',
    rigClass: 'fps_rig',
    pivot: 'camera-origin',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '-Z', upAxis: '+Y' },
    affordances: ['first_person_cockpit', 'flight_yoke', 'throttle_quadrant', 'holographic_hud', 'equippable_sockets'],
    sceneTags: ['fps', 'cockpit', 'dropship', 'orbital', 'scifi', 'flight', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 155, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_slate', options: ['orbital_slate', 'vanguard_olive', 'rescue_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cockpitWidth: { type: 'number', group: 'proportion', default: 0.92, min: 0.82, max: 1.04, step: 0.02 },
        screenCount: { type: 'select', group: 'structure', default: 'triple_mfd', options: ['single_mfd', 'triple_mfd'] },
        hasOverheadRollbar: { type: 'boolean', group: 'structure', default: true },
        throttleTilt: { type: 'number', group: 'state', default: 0.18, min: -0.25, max: 0.45, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Orbital Drop Ready',
            values: { colorway: 'orbital_slate', accentColor: '', cockpitWidth: 0.92, screenCount: 'triple_mfd', hasOverheadRollbar: true, throttleTilt: 0.18, nightMode: false }
        },
        compact_min: {
            label: 'Compact Recon Pod',
            values: { colorway: 'vanguard_olive', accentColor: '', cockpitWidth: 0.82, screenCount: 'single_mfd', hasOverheadRollbar: false, throttleTilt: -0.10, nightMode: false }
        },
        grand_max: {
            label: 'Wide Rescue Heavy',
            values: { colorway: 'rescue_white', accentColor: '', cockpitWidth: 1.04, screenCount: 'triple_mfd', hasOverheadRollbar: true, throttleTilt: 0.35, nightMode: false }
        },
        night_or_state: {
            label: 'Night Atmospheric Entry',
            values: { colorway: 'orbital_slate', accentColor: '#00E5FF', cockpitWidth: 0.94, screenCount: 'triple_mfd', hasOverheadRollbar: true, throttleTilt: 0.40, nightMode: true }
        },
        alt_silhouette: {
            label: 'Tactical Single-MFD Cage',
            values: { colorway: 'vanguard_olive', accentColor: '#FF9E2C', cockpitWidth: 0.88, screenCount: 'single_mfd', hasOverheadRollbar: true, throttleTilt: 0.0, nightMode: false }
        }
    },
    relatedAssets: ['orbital_pilot_fps_hands', 'dropship_flight_helmet', 'tactical_flight_seat', 'orbital_drop_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_slate', 'vanguard_olive', 'rescue_white'], 'orbital_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cockpitWidth = clamp(options.cockpitWidth, 0.82, 1.04, 0.92);
    const screenCount = pick(options.screenCount, ['single_mfd', 'triple_mfd'], 'triple_mfd');
    const hasOverheadRollbar = options.hasOverheadRollbar !== undefined ? Boolean(options.hasOverheadRollbar) : true;
    const throttleTilt = clamp(options.throttleTilt, -0.25, 0.45, 0.18);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, cockpitWidth, screenCount, hasOverheadRollbar, throttleTilt, nightMode });

    const PALETTES = {
        orbital_slate: { primary: '#495464', trim: '#282E38', metal: '#B8C4D0', brass: '#D4A24C', glow: '#00E5FF', warn: '#FF9E2C' },
        vanguard_olive: { primary: '#4C5B46', trim: '#262B24', metal: '#A8B2A4', brass: '#D9A441', glow: '#3FB950', warn: '#FF8C24' },
        rescue_white: { primary: '#DDE5EE', trim: '#2E3540', metal: '#B4C0CC', brass: '#E26D2E', glow: '#00D4FF', warn: '#FF4B3E' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        W: cockpitWidth,
        halfW: cockpitWidth * 0.5,
        dashY: -0.24,
        dashMainZ: -0.71,
        dashDepth: 0.20,
        dashH: 0.22,
        glareY: -0.108,
        glareZ: -0.68,
        glareD: 0.24,
        glareH: 0.036,
        glareTopY: -0.090,
        mfdY: -0.205,
        mfdCenterZ: -0.59,
        mfdW: 0.22,
        mfdH: 0.145,
        mfdD: 0.036,
        wingMfdX: cockpitWidth * 0.275,
        wingMfdZ: -0.56,
        wingMfdW: 0.155,
        wingMfdH: 0.125,
        wingMfdD: 0.032,
        sideConsoleX: cockpitWidth * 0.365,
        sideConsoleY: -0.355,
        sideConsoleZ: -0.46,
        sideConsoleD: 0.38,
        armX: cockpitWidth * 0.375,
        armY: -0.335,
        armZ: -0.295,
        rYoke: 0.132,
        yokeY: -0.34,
        yokeZ: -0.44,
        rColumn: 0.026,
        leverX: -cockpitWidth * 0.355,
        leverY: -0.325,
        leverZ: -0.43,
        leverH: 0.125,
        hudY: -0.092,
        hudZ: -0.62,
        pillarBotX: cockpitWidth * 0.44,
        pillarBotY: -0.12,
        pillarBotZ: -0.66,
        pillarTopX: cockpitWidth * 0.35,
        pillarTopY: 0.25,
        pillarTopZ: -0.46,
        rPillar: 0.024,
        rBolt: 0.0085
    });

    const matHull = makeMat('mat_cockpit_hull', 'primary_surface', {
        color: pal.primary, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_cockpit_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_cockpit_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matGrip = makeMat('mat_cockpit_grip', 'secondary_trim', {
        color: '#1E222A', roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matBrass = makeMat('mat_cockpit_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matHudGlass = makeMat('mat_hud_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.30, depthWrite: false
    });
    const matGlow = makeMat('mat_cockpit_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matWarn = makeMat('mat_cockpit_warn', 'emissive_core', {
        color: pal.warn, roughness: 0.14, metalness: 0.10,
        emissive: pal.warn, emissiveIntensity: nightMode ? 1.35 : 0.35,
        dayEmissive: pal.warn, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.warn, nightEmissiveIntensity: 1.35
    });

    const matMfdCenter = makeCanvasDecal('mat_mfd_center_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#09111B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#11253A';
        ctx2d.fillRect(16, 16, w - 32, 34);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('ORBITAL DROP // ALT 42.8KM', 26, 40, 320);
        ctx2d.fillStyle = pal.warn;
        ctx2d.fillText('MACH 6.4', w - 132, 40, 112);

        const cx = w * 0.5;
        const cy = h * 0.57;
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 62, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(cx - 52, cy);
        ctx2d.lineTo(cx + 52, cy);
        ctx2d.moveTo(cx - 28, cy - 24);
        ctx2d.lineTo(cx + 28, cy - 24);
        ctx2d.moveTo(cx - 28, cy + 24);
        ctx2d.lineTo(cx + 28, cy + 24);
        ctx2d.stroke();

        ctx2d.fillStyle = pal.warn;
        ctx2d.fillRect(28, 72, 110, 18);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, 102, 86, 14);
        ctx2d.fillRect(28, 128, 98, 14);
        ctx2d.fillRect(28, 154, 72, 14);
        ctx2d.font = 'bold 16px monospace';
        ctx2d.fillText('SHIELD 94%', 28, 212, 120);
        ctx2d.fillText('THRUST 82%', w - 142, 212, 120);
        ctx2d.fillRect(w - 138, 72, 108, 18);
        ctx2d.fillRect(w - 138, 102, 84, 14);
        ctx2d.fillRect(w - 138, 128, 94, 14);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matMfdWingL = makeCanvasDecal('mat_mfd_wing_l_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0A131D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('VTOL THRUSTERS', 28, 46, 260);
        const bars = [148, 162, 154, 142];
        for (let i = 0; i < bars.length; i++) {
            const bx = 38 + i * 74;
            ctx2d.strokeStyle = '#2A4A66';
            ctx2d.lineWidth = 3;
            ctx2d.strokeRect(bx, 68, 46, 156);
            ctx2d.fillStyle = i % 2 === 0 ? glowHex : pal.warn;
            ctx2d.fillRect(bx + 5, 220 - bars[i], 36, bars[i]);
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('RCS 98%', 352, 102, 130);
        ctx2d.fillText('FUEL 76%', 352, 144, 130);
        ctx2d.fillStyle = pal.warn;
        ctx2d.fillText('ATMO HOT', 352, 192, 130);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matMfdWingR = makeCanvasDecal('mat_mfd_wing_r_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0A131D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('LZ RADAR // BAY 01', 28, 46, 300);
        ctx2d.beginPath();
        ctx2d.arc(146, 148, 72, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(146, 148, 40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(146, 148);
        ctx2d.lineTo(198, 104);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.warn;
        ctx2d.beginPath();
        ctx2d.arc(178, 122, 8, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 19px monospace';
        ctx2d.fillText('HULL: 100%', 256, 104, 210);
        ctx2d.fillText('SQUAD: 08/08', 256, 144, 210);
        ctx2d.fillText('DROP: ARMED', 256, 184, 210);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matHudReticle = makeCanvasDecal('mat_hud_reticle', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(76, 36);
        ctx2d.lineTo(w - 76, 36);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('HDG 270', w * 0.5 - 52, 28, 120);
        const cx = w * 0.5;
        const cy = h * 0.54;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 42, 0.25, Math.PI * 2 - 0.25);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(cx - 110, cy);
        ctx2d.lineTo(cx - 56, cy);
        ctx2d.moveTo(cx + 56, cy);
        ctx2d.lineTo(cx + 110, cy);
        ctx2d.moveTo(cx - 82, cy - 38);
        ctx2d.lineTo(cx - 46, cy - 38);
        ctx2d.moveTo(cx + 46, cy - 38);
        ctx2d.lineTo(cx + 82, cy - 38);
        ctx2d.moveTo(cx - 82, cy + 38);
        ctx2d.lineTo(cx - 46, cy + 38);
        ctx2d.moveTo(cx + 46, cy + 38);
        ctx2d.lineTo(cx + 82, cy + 38);
        ctx2d.stroke();
    }, {
        width: 512, height: 256, transparent: true, alphaTest: 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matYokeDial = makeCanvasDecal('mat_yoke_hub_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#111822';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.stroke();
        ctx2d.fillStyle = '#1A3E5C';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.34, Math.PI, 0);
        ctx2d.fill();
        ctx2d.fillStyle = '#52341D';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.warn;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(cx - 56, cy);
        ctx2d.lineTo(cx + 56, cy);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true, transparent: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matOverheadStatus = makeCanvasDecal('mat_overhead_status', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B1018';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.warn;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        const cells = [
            { x: 24, y: 26, c: glowHex, t: 'HEAT SHIELD' },
            { x: 264, y: 26, c: glowHex, t: 'VTOL LOCK' },
            { x: 24, y: 134, c: pal.warn, t: 'ATMO ENTRY' },
            { x: 264, y: 134, c: pal.warn, t: 'BAY ARMED' }
        ];
        ctx2d.font = 'bold 24px monospace';
        for (const cell of cells) {
            ctx2d.fillStyle = '#14202E';
            ctx2d.fillRect(cell.x, cell.y, 222, 92);
            ctx2d.strokeStyle = cell.c;
            ctx2d.lineWidth = 4;
            ctx2d.strokeRect(cell.x, cell.y, 222, 92);
            ctx2d.fillStyle = cell.c;
            ctx2d.fillText(cell.t, cell.x + 18, cell.y + 56, 186);
        }
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: pal.warn, dayEmissiveIntensity: 0.40,
        nightEmissive: pal.warn, nightEmissiveIntensity: 1.25
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cockpit_hull) matByName.mat_cockpit_hull.color.set(p.primary);
        if (matByName.mat_cockpit_trim) matByName.mat_cockpit_trim.color.set(p.trim);
        if (matByName.mat_cockpit_metal) matByName.mat_cockpit_metal.color.set(p.metal);
        if (matByName.mat_cockpit_brass) matByName.mat_cockpit_brass.color.set(p.brass);
        if (matByName.mat_cockpit_glow) {
            matByName.mat_cockpit_glow.color.set(g);
            setDayEmissive(matByName.mat_cockpit_glow, g, 0.40);
            setNightEmissive(matByName.mat_cockpit_glow, g, 1.45);
        }
        if (matByName.mat_cockpit_warn) {
            matByName.mat_cockpit_warn.color.set(p.warn);
            setDayEmissive(matByName.mat_cockpit_warn, p.warn, 0.35);
            setNightEmissive(matByName.mat_cockpit_warn, p.warn, 1.35);
        }
        for (const mName of ['mat_mfd_center_screen', 'mat_mfd_wing_l_screen', 'mat_mfd_wing_r_screen', 'mat_hud_reticle', 'mat_yoke_hub_dial']) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, 0.45);
                setNightEmissive(matByName[mName], g, 1.35);
            }
        }
    });

    const cockpitRoot = markNamedPart(makeGroup('cockpit_structure'));
    animGroup.add(cockpitRoot);

    const dashMain = markNamedPart(makeMesh(
        'dash_main_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.W * 0.94, L.dashH, L.dashDepth, 0.024, 2, 2.45)),
        matHull
    ));
    dashMain.position.set(0, L.dashY, L.dashMainZ);
    cockpitRoot.add(dashMain);

    const dashLower = markNamedPart(makeMesh(
        'dash_lower_console',
        bakeConvexEdgeHighlight(makeRoundedBox(L.W * 0.62, 0.14, 0.24, 0.020, 2, 2.40)),
        matTrim
    ));
    dashLower.position.set(0, -0.37, -0.64);
    cockpitRoot.add(dashLower);

    const dashGlare = markNamedPart(makeMesh(
        'dash_glare_shield',
        bakeConvexEdgeHighlight(makeRoundedBox(L.W * 0.98, L.glareH, L.glareD, 0.016, 2, 2.50)),
        matTrim
    ));
    dashGlare.position.set(0, L.glareY, L.glareZ);
    dashGlare.userData.aoOccluder = false;
    cockpitRoot.add(dashGlare);

    const glareBridge = makeMesh(
        'dash_glare_bridge',
        makeRoundedBox(L.W * 0.88, 0.045, 0.14, 0.010, 2, 2.40),
        matHull
    );
    glareBridge.position.set(0, -0.132, -0.72);
    cockpitRoot.add(glareBridge);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const shoulder = makeMesh(
            `dash_shoulder_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.25, 0.23, 0.018, 2, 2.45)),
            matHull
        );
        shoulder.position.set(sgn * (L.halfW - 0.045), -0.235, -0.68);
        cockpitRoot.add(shoulder);

        const ventPanel = makeMesh(
            `dash_top_vent_${tag}`,
            makeRecessedPanel(0.14, 0.022, 0.095, 0.012, 0.010, 0.004, { upAxis: '+y' }),
            matMetal
        );
        ventPanel.position.set(sgn * (L.halfW * 0.56), L.glareTopY + 0.004, -0.68);
        cockpitRoot.add(ventPanel);

        const sideConsole = markNamedPart(makeMesh(
            `side_console_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.12, L.sideConsoleD, 0.018, 2, 2.45)),
            matHull
        ));
        sideConsole.position.set(sgn * L.sideConsoleX, L.sideConsoleY, L.sideConsoleZ);
        cockpitRoot.add(sideConsole);

        const consoleRail = makeMesh(
            `side_console_rail_${tag}`,
            makeRoundedBox(0.024, 0.026, L.sideConsoleD * 0.88, 0.007, 1, 2.4),
            matMetal
        );
        consoleRail.position.set(sgn * (L.sideConsoleX + 0.068), L.sideConsoleY + 0.056, L.sideConsoleZ + 0.01);
        cockpitRoot.add(consoleRail);

        const bolt = makeMesh(`glare_bolt_${tag}`, makeFaceted(makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt, 0.010], [0, 0.010]], 6)), matBrass);
        bolt.position.set(sgn * (L.halfW * 0.82), L.glareTopY - 0.002, -0.59);
        cockpitRoot.add(bolt);
    }

    const rearBulkhead = makeMesh(
        'nose_rear_bulkhead_rib',
        bakeConvexEdgeHighlight(makeRoundedBox(L.W * 0.78, 0.18, 0.045, 0.012, 2, 2.4)),
        matTrim
    );
    rearBulkhead.position.set(0, L.dashY, -0.815);
    cockpitRoot.add(rearBulkhead);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const louver = makeMesh(
            `nose_cooling_louver_${tag}`,
            makeRecessedPanel(0.18, 0.11, 0.032, 0.014, 0.012, 0.005, { upAxis: '-z' }),
            matMetal
        );
        louver.position.set(sgn * (L.halfW * 0.44), L.dashY, -0.822);
        cockpitRoot.add(louver);

        const conduit = makeMesh(
            `nose_power_conduit_${tag}`,
            makeTaperedTube([
                [sgn * 0.08, -0.17, -0.81],
                [sgn * 0.16, -0.24, -0.835],
                [sgn * 0.24, -0.34, -0.80]
            ], 0.011, 10, 8),
            matBrass
        );
        cockpitRoot.add(conduit);
    }

    const mfdCenterBracket = makeMesh(
        'mfd_center_mount',
        makeRoundedBox(L.mfdW * 0.84, L.mfdH * 0.82, 0.048, 0.010, 1, 2.3),
        matTrim
    );
    mfdCenterBracket.position.set(0, L.mfdY, -0.618);
    cockpitRoot.add(mfdCenterBracket);

    const mfdCenterHousing = markNamedPart(makeMesh(
        'mfd_center_housing',
        makeRecessedPanel(L.mfdW, L.mfdH, L.mfdD, 0.014, 0.014, 0.006),
        matTrim
    ));
    mfdCenterHousing.position.set(0, L.mfdY, L.mfdCenterZ);
    mfdCenterHousing.userData.aoOccluder = false;
    cockpitRoot.add(mfdCenterHousing);

    mountSurfaceDecal('mfd_center_screen', mfdCenterHousing, matMfdCenter, [L.mfdW - 0.034, L.mfdH - 0.032], {
        face: '+z', insideRecess: true, surfaceOffset: 0.0045, parent: cockpitRoot
    });

    for (let i = -2; i <= 2; i++) {
        const btn = makeMesh(
            `mfd_center_btn_${i + 2}`,
            makeRoundedBox(0.022, 0.012, 0.014, 0.003, 1, 2.3),
            i === 0 ? matWarn : matMetal
        );
        btn.position.set(i * 0.036, L.mfdY - L.mfdH * 0.5 - 0.012, L.mfdCenterZ + 0.006);
        cockpitRoot.add(btn);
    }

    if (screenCount === 'triple_mfd') {
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const wingGroup = makeGroup(`mfd_wing_${tag}_group`);
            wingGroup.position.set(sgn * L.wingMfdX, L.mfdY, L.wingMfdZ);
            wingGroup.rotation.set(0, sgn * -0.24, 0);
            cockpitRoot.add(wingGroup);

            const wingMount = makeMesh(
                `mfd_wing_mount_${tag}`,
                makeRoundedBox(L.wingMfdW * 0.78, L.wingMfdH * 0.74, 0.068, 0.010, 1, 2.3),
                matHull
            );
            wingMount.position.set(0, 0, -0.044);
            wingGroup.add(wingMount);

            const wingHousing = markNamedPart(makeMesh(
                `mfd_wing_${tag}_housing`,
                makeRecessedPanel(L.wingMfdW, L.wingMfdH, L.wingMfdD, 0.012, 0.012, 0.005),
                matTrim
            ));
            wingHousing.userData.aoOccluder = false;
            wingGroup.add(wingHousing);

            mountSurfaceDecal(
                `mfd_wing_${tag}_screen`,
                wingHousing,
                sgn < 0 ? matMfdWingL : matMfdWingR,
                [L.wingMfdW - 0.028, L.wingMfdH - 0.028],
                { face: '+z', insideRecess: true, surfaceOffset: 0.0045, parent: wingGroup }
            );

            const statusLed = makeMesh(
                `mfd_wing_led_${tag}`,
                makeRoundedBox(0.036, 0.009, 0.010, 0.003, 1, 2.3),
                sgn < 0 ? matGlow : matWarn
            );
            statusLed.position.set(0, L.wingMfdH * 0.5 + 0.009, 0.006);
            wingGroup.add(statusLed);
        }
    }

    const hudGroup = markNamedPart(mountPivotAtLocal('hud_group', cockpitRoot, [0, L.hudY, L.hudZ], {
        role: 'hud_combiner', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-12, 12] }
    }));

    const hudProjector = markNamedPart(makeMesh(
        'hud_projector_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.034, 0.10, 0.010, 2, 2.45)),
        matTrim
    ));
    hudProjector.position.set(0, 0.006, 0);
    hudProjector.userData.aoOccluder = false;
    hudGroup.add(hudProjector);

    const hudLens = makeMesh(
        'hud_projector_lens',
        makeLatheProfile([[0, 0], [0.028, 0], [0.028, 0.010], [0, 0.010]], 14),
        matGlow
    );
    hudLens.position.set(0, 0.019, 0.005);
    hudGroup.add(hudLens);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        makeStrutBetween(
            `hud_combiner_strut_${tag}`,
            [sgn * 0.068, 0.006, 0.010],
            [sgn * 0.088, 0.135, 0.032],
            0.0075,
            matMetal,
            { parent: hudGroup, embed: 0.014 }
        );
    }

    const hudGlass = markNamedPart(makeMesh(
        'hud_combiner_glass',
        makeRoundedBox(0.195, 0.115, 0.006, 0.003, 1, 2.2),
        matHudGlass,
        false
    ));
    hudGlass.position.set(0, 0.098, 0.024);
    hudGlass.rotation.set(-0.22, 0, 0);
    hudGlass.userData.aoOccluder = false;
    hudGroup.add(hudGlass);

    mountSurfaceDecal('hud_reticle_decal', hudGlass, matHudReticle, [0.175, 0.096], {
        face: '+z', surfaceOffset: 0.0045, parent: hudGroup
    });

    const yokeColumn = makeMesh(
        'yoke_steering_column',
        makeLatheProfile([[0, 0], [L.rColumn * 1.18, 0], [L.rColumn, 0.21], [0, 0.21]], 14),
        matMetal
    );
    yokeColumn.rotation.x = Math.PI * 0.5;
    yokeColumn.position.set(0, L.yokeY, -0.65);
    cockpitRoot.add(yokeColumn);

    const steeringPivot = markNamedPart(mountPivotAtLocal('steering_pivot', cockpitRoot, [0, L.yokeY, L.yokeZ], {
        role: 'flight_yoke', order: 'YXZ', axes: ['x', 'z'],
        limitsDeg: { x: [-18, 18], z: [-45, 45] }
    }));

    const yokeHub = markNamedPart(makeMesh(
        'yoke_center_hub',
        bakeConvexEdgeHighlight(makeRoundedBox(0.118, 0.086, 0.056, 0.016, 2, 2.45)),
        matHull
    ));
    steeringPivot.add(yokeHub);

    const yokeDialBezel = makeMesh(
        'yoke_dial_bezel',
        makeLatheProfile([[0, 0], [0.032, 0], [0.032, 0.012], [0, 0.012]], 16),
        matTrim
    );
    yokeDialBezel.rotation.x = Math.PI * 0.5;
    yokeDialBezel.position.set(0, 0, 0.024);
    steeringPivot.add(yokeDialBezel);

    mountSurfaceDecal('yoke_hub_attitude_dial', yokeDialBezel, matYokeDial, [0.054, 0.054], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: steeringPivot
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const crossbar = makeMesh(
            `yoke_arm_${tag}`,
            makeRoundedBox(0.095, 0.032, 0.034, 0.010, 2, 2.4),
            matMetal
        );
        crossbar.position.set(sgn * 0.088, -0.008, 0);
        steeringPivot.add(crossbar);

        const grip = markNamedPart(makeMesh(
            `yoke_grip_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.038, 0.132, 0.044, 0.014, 2, 2.5)),
            matGrip
        ));
        grip.position.set(sgn * L.rYoke, 0.016, 0.008);
        grip.rotation.set(0, 0, sgn * -0.10);
        steeringPivot.add(grip);

        const hatSwitch = makeMesh(
            `yoke_hat_${tag}`,
            makeFaceted(makeLatheProfile([[0, 0], [0.012, 0], [0.015, 0.012], [0, 0.014]], 8)),
            sgn > 0 ? matWarn : matBrass
        );
        hatSwitch.rotation.x = Math.PI * 0.5;
        hatSwitch.position.set(sgn * (L.rYoke - 0.008), 0.056, 0.026);
        steeringPivot.add(hatSwitch);
    }

    const throttleBase = makeMesh(
        'throttle_quadrant_base',
        bakeConvexEdgeHighlight(makeRoundedBox(0.115, 0.044, 0.155, 0.012, 2, 2.4)),
        matTrim
    );
    throttleBase.position.set(L.leverX, L.leverY - 0.012, L.leverZ);
    cockpitRoot.add(throttleBase);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', cockpitRoot, [L.leverX, L.leverY, L.leverZ], {
        role: 'throttle_lever', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-28, 28] }
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [-throttleTilt, 0, 0] });

    for (const dx of [-0.024, 0.024]) {
        const tag = dx < 0 ? 'l' : 'r';
        const stalk = makeMesh(
            `throttle_stalk_${tag}`,
            makeRoundedBox(0.014, L.leverH, 0.022, 0.005, 1, 2.3),
            matMetal
        );
        stalk.position.set(dx, L.leverH * 0.5, 0);
        leverOffset.add(stalk);
    }

    const throttleGrip = markNamedPart(makeMesh(
        'throttle_handle_grip',
        bakeConvexEdgeHighlight(makeRoundedBox(0.102, 0.036, 0.046, 0.013, 2, 2.5)),
        matGrip
    ));
    throttleGrip.position.set(0, L.leverH, 0);
    leverOffset.add(throttleGrip);

    const throttleStrip = makeMesh(
        'throttle_afterburner_led',
        makeRoundedBox(0.072, 0.008, 0.010, 0.003, 1, 2.2),
        matGlow
    );
    throttleStrip.position.set(0, L.leverH + 0.018, 0.014);
    leverOffset.add(throttleStrip);

    const switchBank = makeMesh(
        'right_console_switch_bank',
        bakeConvexEdgeHighlight(makeRoundedBox(0.115, 0.032, 0.145, 0.010, 2, 2.4)),
        matTrim
    );
    switchBank.position.set(L.sideConsoleX, L.sideConsoleY + 0.068, -0.44);
    cockpitRoot.add(switchBank);

    for (let i = 0; i < 4; i++) {
        const sw = makeMesh(
            `right_toggle_switch_${i}`,
            makeRoundedBox(0.016, 0.024, 0.012, 0.004, 1, 2.2),
            i === 0 ? matWarn : matBrass
        );
        sw.position.set(L.sideConsoleX - 0.032 + i * 0.022, L.sideConsoleY + 0.090, -0.45);
        sw.rotation.x = i % 2 === 0 ? -0.25 : 0.25;
        cockpitRoot.add(sw);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'r' ? 1 : -1;
        const armPivot = markNamedPart(mountPivotAtLocal(`arm_${side}_pivot`, cockpitRoot, [sgn * L.armX, L.armY, L.armZ], {
            role: 'fps_arm', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-18, 28], y: [-15, 15], z: [-12, 12] }
        }));

        const cradleBase = makeMesh(
            `wrist_cradle_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.108, 0.036, 0.102, 0.012, 2, 2.45)),
            matTrim
        );
        cradleBase.position.set(0, 0.012, 0);
        armPivot.add(cradleBase);

        const cradlePad = makeMesh(
            `wrist_pad_${side}`,
            makeRoundedBox(0.088, 0.018, 0.082, 0.008, 2, 2.5),
            matGrip
        );
        cradlePad.position.set(0, 0.032, 0);
        armPivot.add(cradlePad);

        const rearTrim = makeMesh(
            `wrist_rear_cap_${side}`,
            makeRoundedBox(0.096, 0.028, 0.016, 0.006, 1, 2.3),
            matMetal
        );
        rearTrim.position.set(0, 0.012, 0.052);
        armPivot.add(rearTrim);

        addSocket(`hand_${side}`, armPivot, [0, 0.045, -0.14], [0, Math.PI, 0], {
            accepts: ['weapon_ranged', 'weapon_melee', 'tool']
        });
    }

    if (hasOverheadRollbar) {
        const rollbarGroup = markNamedPart(makeGroup('overhead_rollbar_assembly'));
        cockpitRoot.add(rollbarGroup);

        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const pillar = makeStrutBetween(
                `canopy_pillar_${tag}`,
                [sgn * L.pillarBotX, L.pillarBotY, L.pillarBotZ],
                [sgn * L.pillarTopX, L.pillarTopY, L.pillarTopZ],
                [L.rPillar * 1.15, L.rPillar],
                matHull,
                { parent: rollbarGroup, embed: 0.020 }
            );
            pillar.userData.aoOccluder = false;

            const grabHandle = makeStrutBetween(
                `canopy_grab_handle_${tag}`,
                [sgn * (L.pillarBotX - 0.045), 0.01, -0.59],
                [sgn * (L.pillarTopX - 0.025), 0.16, -0.50],
                0.009,
                matBrass,
                { parent: rollbarGroup, embed: 0.016 }
            );
            grabHandle.userData.aoOccluder = false;
        }

        const topArch = makeMesh(
            'overhead_rollbar_arch',
            makeTaperedTube([
                [-L.pillarTopX, L.pillarTopY, L.pillarTopZ],
                [-L.pillarTopX * 0.45, L.pillarTopY + 0.028, L.pillarTopZ - 0.012],
                [0, L.pillarTopY + 0.036, L.pillarTopZ - 0.016],
                [L.pillarTopX * 0.45, L.pillarTopY + 0.028, L.pillarTopZ - 0.012],
                [L.pillarTopX, L.pillarTopY, L.pillarTopZ]
            ], L.rPillar, 14, 10),
            matHull
        );
        topArch.userData.aoOccluder = false;
        rollbarGroup.add(topArch);

        const overheadConsole = markNamedPart(makeMesh(
            'overhead_drop_console',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.052, 0.11, 0.014, 2, 2.45)),
            matTrim
        ));
        overheadConsole.position.set(0, L.pillarTopY - 0.012, L.pillarTopZ - 0.014);
        overheadConsole.rotation.set(0.32, 0, 0);
        overheadConsole.userData.aoOccluder = false;
        rollbarGroup.add(overheadConsole);

        mountSurfaceDecal('overhead_status_screen', overheadConsole, matOverheadStatus, [0.24, 0.034], {
            face: '+z', surfaceOffset: 0.0045, parent: rollbarGroup
        });

        const dropBeacon = makeMesh(
            'overhead_drop_beacon',
            makeRoundedBox(0.072, 0.016, 0.018, 0.005, 1, 2.3),
            matWarn
        );
        dropBeacon.position.set(0, L.pillarTopY - 0.044, L.pillarTopZ + 0.024);
        rollbarGroup.add(dropBeacon);
    }

    addSocket('hud_anchor', hudGroup, [0, 0.10, 0.03], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_orbital_cockpit', type: 'box', parentNode: animGroup, layer: 'cockpit' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}