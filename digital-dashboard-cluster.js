// Asset: digital_dashboard_cluster | Pack: cockpit_driver_pack | OpenPoly3D V1.0 Recipe
// First-person vinyl_chibi digital automotive/aero dashboard cluster (-Z view-space, camera-origin)
// Features 512px backlit MFD gauges, toggleable triple-MFD wings, HUD combiner, GT butterfly yoke & drive stalk

export const meta = {
    id: 'digital_dashboard_cluster',
    name: 'Digital Dashboard Cluster',
    pack: 'cockpit_driver_pack',
    archetype: 'fps_cockpit',
    rigClass: 'fps_rig',
    pivot: 'camera-origin',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '-Z', upAxis: '+Y' },
    affordances: ['first_person_cockpit', 'digital_gauges', 'steering_control', 'hud_combiner'],
    sceneTags: ['cockpit', 'dashboard', 'digital', 'cluster', 'driver', 'automotive', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 155, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apex_obsidian', options: ['apex_obsidian', 'rally_titanium', 'aero_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        clusterWidth: { type: 'number', group: 'proportion', default: 0.64, min: 0.52, max: 0.76, step: 0.04 },
        screenLayout: { type: 'select', group: 'structure', default: 'triple_mfd', options: ['single_wide', 'triple_mfd'] },
        hasHudCombiner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Apex Triple-MFD Cluster', values: { colorway: 'apex_obsidian', accentColor: '', clusterWidth: 0.64, screenLayout: 'triple_mfd', hasHudCombiner: true, nightMode: false } },
        compact_min: { label: 'Compact Rally Single-Wide', values: { colorway: 'rally_titanium', accentColor: '', clusterWidth: 0.52, screenLayout: 'single_wide', hasHudCombiner: false, nightMode: false } },
        grand_max: { label: 'Grand Aero Wide-Deck', values: { colorway: 'aero_cobalt', accentColor: '', clusterWidth: 0.76, screenLayout: 'triple_mfd', hasHudCombiner: true, nightMode: false } },
        night_or_state: { label: 'Night Drive Backlit HUD', values: { colorway: 'apex_obsidian', accentColor: '#00E5FF', clusterWidth: 0.68, screenLayout: 'triple_mfd', hasHudCombiner: true, nightMode: true } },
        alt_silhouette: { label: 'Panoramic HUD Deck', values: { colorway: 'rally_titanium', accentColor: '#FF9E2C', clusterWidth: 0.60, screenLayout: 'single_wide', hasHudCombiner: true, nightMode: false } }
    },
    relatedAssets: ['tactical_steering_yoke', 'cockpit_throttle_quadrant', 'pilot_hud_visor', 'racing_bucket_seat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apex_obsidian', 'rally_titanium', 'aero_cobalt'], 'apex_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const clusterWidth = clamp(options.clusterWidth, 0.52, 0.76, 0.64);
    const screenLayout = pick(options.screenLayout, ['single_wide', 'triple_mfd'], 'triple_mfd');
    const hasHudCombiner = options.hasHudCombiner !== undefined ? Boolean(options.hasHudCombiner) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, clusterWidth, screenLayout, hasHudCombiner, nightMode });

    const PALETTES = {
        apex_obsidian: { shell: '#2B313B', trim: '#1E232B', metal: '#B8C4D0', rubber: '#191D24', glow: '#00E5FF', warn: '#FF5A36' },
        rally_titanium: { shell: '#4E5663', trim: '#2A303A', metal: '#D4A24C', rubber: '#22262E', glow: '#FF9E2C', warn: '#E84855' },
        aero_cobalt: { shell: '#253852', trim: '#182436', metal: '#C6D4E2', rubber: '#1B2028', glow: '#38F2B2', warn: '#FF6B4A' }
    };
    const pal = PALETTES[colorway] || PALETTES.apex_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isTriple = screenLayout === 'triple_mfd';
    const L = strictLayout({
        clusterW: clusterWidth,
        deckH: 0.175,
        deckD: 0.21,
        deckY: -0.155,
        deckZ: -0.66,
        glareH: 0.030,
        glareD: 0.28,
        glareY: -0.056,
        glareZ: -0.625,
        mfdCenterW: isTriple ? clusterWidth * 0.44 : clusterWidth * 0.66,
        mfdCenterH: 0.118,
        mfdDepth: 0.054,
        mfdCenterY: -0.132,
        mfdCenterZ: -0.532,
        wingW: clusterWidth * 0.23,
        wingH: 0.098,
        wingD: 0.044,
        wingOffsetX: clusterWidth * 0.375,
        wingZ: -0.512,
        plinthH: 0.068,
        plinthD: 0.16,
        plinthY: -0.264,
        plinthZ: -0.58,
        steerY: -0.258,
        steerZ: -0.355,
        yokeHalfW: 0.138,
        yokeH: 0.112,
        rColumn: 0.036,
        rHub: 0.044,
        rDial: 0.017,
        rPort: 0.022,
        rBolt: 0.0065,
        leverX: clusterWidth * 0.39,
        leverY: -0.238,
        leverZ: -0.455,
        hudBaseY: -0.041,
        hudZ: -0.585
    });

    const matShell = makeMat('mat_dash_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.80, metalness: 0.04, microKind: 'leather', aoMode: 'cool'
    });
    const matTrim = makeMat('mat_dash_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.62, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_dash_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_dash_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_dash_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_dash_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matWarn = makeMat('mat_dash_warn', 'emissive_core', {
        color: pal.warn, roughness: 0.20, metalness: 0.08,
        emissive: pal.warn, emissiveIntensity: nightMode ? 1.15 : 0.28,
        dayEmissive: pal.warn, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.warn, nightEmissiveIntensity: 1.15
    });

    const matCenterScreen = makeCanvasDecal('mat_mfd_center_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#090F18';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);

        const cx = w * 0.5;
        const cy = h * 0.56;
        ctx2d.strokeStyle = '#1E2C3E';
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 86, Math.PI * 0.82, Math.PI * 2.18);
        ctx2d.stroke();

        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 86, Math.PI * 0.82, Math.PI * 1.88);
        ctx2d.stroke();

        ctx2d.strokeStyle = pal.warn;
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 86, Math.PI * 1.90, Math.PI * 2.18);
        ctx2d.stroke();

        ctx2d.fillStyle = '#F2F7FF';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('128', cx, cy + 12, 140);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('KM/H  |  D4', cx, cy + 44, 150);

        ctx2d.fillStyle = '#243448';
        ctx2d.fillRect(32, 46, 84, 18);
        ctx2d.fillRect(32, 82, 84, 18);
        ctx2d.fillRect(32, 118, 84, 18);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(32, 46, 68, 18);
        ctx2d.fillRect(32, 82, 54, 18);
        ctx2d.fillRect(32, 118, 76, 18);
        ctx2d.font = 'bold 16px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillStyle = '#C9D8EB';
        ctx2d.fillText('PWR 86%', 32, 168, 96);
        ctx2d.fillText('BAT 94%', 32, 198, 96);

        ctx2d.textAlign = 'right';
        ctx2d.fillStyle = glowHex;
        ctx2d.fillText('SPORT+', w - 32, 62, 100);
        ctx2d.fillStyle = '#C9D8EB';
        ctx2d.fillText('TMP 82C', w - 32, 98, 100);
        ctx2d.fillText('PSI 34', w - 32, 134, 100);
        ctx2d.fillStyle = pal.warn;
        ctx2d.fillText('ABS ON', w - 32, 198, 100);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const matLeftScreen = makeCanvasDecal('mat_mfd_left_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#090F18';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = '#253952';
        ctx2d.lineWidth = 3;
        for (let r = 34; r <= 96; r += 31) {
            ctx2d.beginPath();
            ctx2d.arc(w * 0.36, h * 0.54, r, 0, Math.PI * 2);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.36, h * 0.54);
        ctx2d.lineTo(w * 0.36 + 52, h * 0.54 - 58);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E8F2FF';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('NAV', w * 0.64, 68, 140);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('420 M', w * 0.64, 114, 140);
        ctx2d.fillStyle = '#AFC4DC';
        ctx2d.fillText('NW 315', w * 0.64, 158, 140);
        ctx2d.fillText('ETA 08m', w * 0.64, 202, 140);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matRightScreen = makeCanvasDecal('mat_mfd_right_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#090F18';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#E8F2FF';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('TELEMETRY', 36, 56, 220);
        const bars = [0.84, 0.68, 0.92, 0.56, 0.78, 0.88];
        for (let i = 0; i < bars.length; i++) {
            const bx = 40 + i * 72;
            const bh = Math.round(bars[i] * 116);
            ctx2d.fillStyle = '#1D2D40';
            ctx2d.fillRect(bx, 82, 44, 118);
            ctx2d.fillStyle = i === 2 ? pal.warn : glowHex;
            ctx2d.fillRect(bx, 200 - bh, 44, bh);
        }
        ctx2d.fillStyle = '#AFC4DC';
        ctx2d.font = 'bold 18px sans-serif';
        ctx2d.fillText('SYS OK  |  TRQ 420 NM', 36, 232, 420);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matHudReticle = makeCanvasDecal('mat_hud_reticle', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(46, 76); ctx2d.lineTo(46, 36); ctx2d.lineTo(116, 36);
        ctx2d.moveTo(w - 46, 76); ctx2d.lineTo(w - 46, 36); ctx2d.lineTo(w - 116, 36);
        ctx2d.moveTo(46, h - 76); ctx2d.lineTo(46, h - 36); ctx2d.lineTo(116, h - 36);
        ctx2d.moveTo(w - 46, h - 76); ctx2d.lineTo(w - 46, h - 36); ctx2d.lineTo(w - 116, h - 36);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('128', w * 0.5, h * 0.56, 180);
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('HDG 315  ^  D4', w * 0.5, h * 0.80, 260);
    }, {
        width: 512, height: 256, transparent: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSteerBadge = makeCanvasDecal('mat_steer_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 16;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.24);
        ctx2d.lineTo(w * 0.72, h * 0.68);
        ctx2d.lineTo(w * 0.28, h * 0.68);
        ctx2d.closePath();
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, transparent: true, roughness: 0.28, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apex_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dash_shell) matByName.mat_dash_shell.color.set(p.shell);
        if (matByName.mat_dash_trim) matByName.mat_dash_trim.color.set(p.trim);
        if (matByName.mat_dash_metal) matByName.mat_dash_metal.color.set(p.metal);
        if (matByName.mat_dash_rubber) matByName.mat_dash_rubber.color.set(p.rubber);
        if (matByName.mat_dash_glow) {
            matByName.mat_dash_glow.color.set(g);
            setDayEmissive(matByName.mat_dash_glow, g, 0.38);
            setNightEmissive(matByName.mat_dash_glow, g, 1.45);
        }
        if (matByName.mat_dash_warn) {
            matByName.mat_dash_warn.color.set(p.warn);
            setDayEmissive(matByName.mat_dash_warn, p.warn, 0.28);
            setNightEmissive(matByName.mat_dash_warn, p.warn, 1.15);
        }
        for (const sName of ['mat_mfd_center_screen', 'mat_mfd_left_screen', 'mat_mfd_right_screen', 'mat_hud_reticle']) {
            if (matByName[sName]) {
                setDayEmissive(matByName[sName], g, 0.45);
                setNightEmissive(matByName[sName], g, 1.40);
            }
        }
    });

    // Primary Chassis: Main Deck, Binnacle Glare Shield, Lower Plinth & Side Cheeks
    const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clusterW, L.deckH, L.deckD, 0.022, 2, 2.45));
    const dashMainDeck = markNamedPart(makeMesh('dash_main_deck', deckGeo, matShell));
    dashMainDeck.position.set(0, L.deckY, L.deckZ);
    dashMainDeck.userData.aoOccluder = false;
    animGroup.add(dashMainDeck);

    const glareGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clusterW * 0.96, L.glareH, L.glareD, 0.014, 2, 2.55, 0.94));
    const dashGlareShield = markNamedPart(makeMesh('dash_glare_shield', glareGeo, matShell));
    dashGlareShield.position.set(0, L.glareY, L.glareZ);
    dashGlareShield.userData.aoOccluder = false;
    animGroup.add(dashGlareShield);

    const glareTrimGeo = makeRoundedBox(L.clusterW * 0.88, 0.009, 0.018, 0.003, 1, 2.3);
    const glareTrim = makeMesh('dash_glare_trim', glareTrimGeo, matMetal);
    glareTrim.position.set(0, L.glareY - 0.008, L.glareZ + L.glareD * 0.5 - 0.004);
    animGroup.add(glareTrim);

    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clusterW * 0.84, L.plinthH, L.plinthD, 0.016, 2, 2.4));
    const dashPlinth = markNamedPart(makeMesh('dash_lower_plinth', plinthGeo, matTrim));
    dashPlinth.position.set(0, L.plinthY, L.plinthZ);
    dashPlinth.userData.aoOccluder = false;
    animGroup.add(dashPlinth);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, L.deckH * 0.94, L.deckD * 0.88, 0.012, 2, 2.4));
    for (const side of ['l', 'r']) {
        const sgn = side === 'r' ? 1 : -1;
        const cheek = markNamedPart(makeMesh(`dash_side_cheek_${side}`, cheekGeo, matMetal));
        cheek.position.set(sgn * (L.clusterW * 0.5 + 0.006), L.deckY - 0.004, L.deckZ + 0.01);
        animGroup.add(cheek);
    }

    // Center Recessed MFD Display (Strictly proud of dash_main_deck +Z face)
    const mfdCenterGeo = makeRecessedPanel(L.mfdCenterW, L.mfdCenterH, L.mfdDepth, 0.013, 0.014, 0.005);
    const mfdCenterHousing = markNamedPart(makeMesh('mfd_center_housing', mfdCenterGeo, matTrim));
    mfdCenterHousing.position.set(0, L.mfdCenterY, L.mfdCenterZ);
    mfdCenterHousing.userData.aoOccluder = false;
    animGroup.add(mfdCenterHousing);

    mountSurfaceDecal('mfd_center_screen', mfdCenterHousing, matCenterScreen, [L.mfdCenterW - 0.030, L.mfdCenterH - 0.030], {
        face: '+z', insideRecess: true, recessDepth: 0.014, surfaceOffset: 0.0045, parent: animGroup
    });

    const shiftBarGeo = makeRoundedBox(L.mfdCenterW * 0.62, 0.008, 0.010, 0.003, 1, 2.2);
    const shiftBar = markNamedPart(makeMesh('dash_shift_led_bar', shiftBarGeo, matGlow));
    shiftBar.position.set(0, L.mfdCenterY + L.mfdCenterH * 0.5 + 0.006, L.mfdCenterZ + L.mfdDepth * 0.5 - 0.006);
    animGroup.add(shiftBar);

    // Conditional Triple-MFD Wings vs Single-Wide Shoulder Encoders
    if (isTriple) {
        const wingGeo = makeRecessedPanel(L.wingW, L.wingH, L.wingD, 0.010, 0.011, 0.004);
        for (const side of ['l', 'r']) {
            const sgn = side === 'r' ? 1 : -1;
            const wingGroup = makeOffsetGroup(animGroup, `mfd_wing_${side}_group`, {
                rot: [0, -sgn * 0.22, 0],
                pos: [sgn * L.wingOffsetX, L.mfdCenterY - 0.004, L.wingZ]
            });
            const wingHousing = markNamedPart(makeMesh(`mfd_wing_${side}_housing`, wingGeo, matTrim));
            wingHousing.userData.aoOccluder = false;
            wingGroup.add(wingHousing);
            mountSurfaceDecal(`mfd_wing_${side}_screen`, wingHousing, side === 'l' ? matLeftScreen : matRightScreen, [L.wingW - 0.024, L.wingH - 0.024], {
                face: '+z', insideRecess: true, recessDepth: 0.011, surfaceOffset: 0.0045, parent: wingGroup
            });
            makeStrutBetween(
                `mfd_wing_arm_${side}`,
                [sgn * (L.clusterW * 0.34), L.deckY, L.deckZ + L.deckD * 0.42],
                [sgn * (L.wingOffsetX - sgn * 0.012), L.mfdCenterY - 0.004, L.wingZ - L.wingD * 0.35],
                0.012, matMetal, { parent: animGroup, embed: 0.014 }
            );
        }
    } else {
        const encBaseGeo = makeLatheProfile([[0, 0], [L.rDial * 1.38, 0], [L.rDial * 1.32, 0.014], [0, 0.014]], lodSeg(14, 10));
        encBaseGeo.rotateX(Math.PI * 0.5);
        const encKnobGeo = makeLatheProfile([[0, 0], [L.rDial * 1.05, 0], [L.rDial * 1.05, 0.024], [L.rDial * 0.88, 0.028], [0, 0.028]], lodSeg(14, 10));
        encKnobGeo.rotateX(Math.PI * 0.5);
        for (const side of ['l', 'r']) {
            const sgn = side === 'r' ? 1 : -1;
            const sx = sgn * (L.clusterW * 0.415);
            const encBase = makeMesh(`dash_shoulder_enc_base_${side}`, encBaseGeo, matMetal);
            encBase.position.set(sx, L.mfdCenterY, L.deckZ + L.deckD * 0.5 - 0.002);
            const encKnob = markNamedPart(makeMesh(`dash_shoulder_enc_knob_${side}`, encKnobGeo, matRubber));
            encKnob.position.set(sx, L.mfdCenterY, L.deckZ + L.deckD * 0.5 + 0.010);
            animGroup.add(encBase, encKnob);
        }
    }

    // Lower Switch Bank, Tactile Buttons, Knurled Climate Dials & Air Vents
    const btnGeo = makeRoundedBox(0.022, 0.016, 0.018, 0.004, 1, 2.3);
    const btnLedGeo = makeRoundedBox(0.014, 0.004, 0.006, 0.001, 1, 2.1);
    for (let i = 0; i < 5; i++) {
        const bx = (i - 2) * 0.036;
        const btn = makeMesh(`dash_tactile_btn_${i}`, btnGeo, matRubber);
        btn.position.set(bx, L.plinthY + 0.012, L.plinthZ + L.plinthD * 0.5 + 0.002);
        const led = makeMesh(`dash_tactile_led_${i}`, btnLedGeo, i === 2 ? matWarn : matGlow);
        led.position.set(bx, L.plinthY + 0.018, L.plinthZ + L.plinthD * 0.5 + 0.011);
        animGroup.add(btn, led);
    }

    const dialGeo = makeLatheProfile([[0, 0], [L.rDial, 0], [L.rDial, 0.020], [L.rDial * 0.85, 0.024], [0, 0.024]], lodSeg(14, 10));
    dialGeo.rotateX(Math.PI * 0.5);
    const dialCollarGeo = makeLatheProfile([[0, 0], [L.rDial * 1.24, 0], [L.rDial * 1.24, 0.009], [0, 0.009]], lodSeg(14, 10));
    dialCollarGeo.rotateX(Math.PI * 0.5);
    for (const side of ['l', 'r']) {
        const sgn = side === 'r' ? 1 : -1;
        const dx = sgn * (L.clusterW * 0.25);
        const collar = makeMesh(`dash_dial_collar_${side}`, dialCollarGeo, matMetal);
        collar.position.set(dx, L.plinthY + 0.008, L.plinthZ + L.plinthD * 0.5 - 0.002);
        const dial = markNamedPart(makeMesh(`dash_rotary_dial_${side}`, dialGeo, matRubber));
        dial.position.set(dx, L.plinthY + 0.008, L.plinthZ + L.plinthD * 0.5 + 0.006);
        animGroup.add(collar, dial);
    }

    const ventFrameGeo = makeRecessedPanel(0.068, 0.036, 0.022, 0.006, 0.010, 0.003);
    const louverGeo = makeRoundedBox(0.052, 0.004, 0.010, 0.001, 1, 2.0);
    for (const side of ['l', 'r']) {
        const sgn = side === 'r' ? 1 : -1;
        const vx = sgn * (L.clusterW * 0.375);
        const vent = makeMesh(`dash_vent_frame_${side}`, ventFrameGeo, matTrim);
        vent.position.set(vx, L.deckY - 0.064, L.deckZ + L.deckD * 0.5 - 0.004);
        vent.userData.aoOccluder = false;
        animGroup.add(vent);
        for (let k = 0; k < 2; k++) {
            const louver = makeMesh(`dash_vent_louver_${side}_${k}`, louverGeo, matMetal);
            louver.position.set(vx, L.deckY - 0.069 + k * 0.010, L.deckZ + L.deckD * 0.5 + 0.002);
            animGroup.add(louver);
        }
    }

    // HUD Combiner Assembly (Anchored directly into dash_glare_shield)
    let hudHost = animGroup;
    if (hasHudCombiner) {
        const hudGroup = markNamedPart(mountPivotAtLocal('hud_group', animGroup, [0, L.hudBaseY, L.hudZ], {
            role: 'hud_combiner', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-12, 24] }
        }));
        const projGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155, 0.028, 0.088, 0.008, 2, 2.4));
        const projHousing = markNamedPart(makeMesh('hud_projector_housing', projGeo, matTrim));
        projHousing.position.set(0, 0.004, 0);
        projHousing.userData.aoOccluder = false;
        hudGroup.add(projHousing);

        const lensGeo = makeRoundedBox(0.108, 0.006, 0.044, 0.002, 1, 2.2);
        const projLens = makeMesh('hud_projector_lens', lensGeo, matGlow);
        projLens.position.set(0, 0.019, 0.004);
        hudGroup.add(projLens);

        for (const side of ['l', 'r']) {
            const sgn = side === 'r' ? 1 : -1;
            makeStrutBetween(
                `hud_combiner_strut_${side}`,
                [sgn * 0.064, 0.008, 0.012],
                [sgn * 0.068, 0.072, -0.008],
                0.006, matMetal, { parent: hudGroup, embed: 0.012 }
            );
        }

        const combinerOffset = makeOffsetGroup(hudGroup, 'hud_combiner_offset', { rot: [-0.26, 0, 0], pos: [0, 0.072, -0.008] });
        const glassGeo = makeRoundedBox(0.148, 0.078, 0.006, 0.004, 2, 2.2);
        const combinerGlass = markNamedPart(makeMesh('hud_combiner_glass', glassGeo, matGlass, false));
        combinerGlass.userData.aoOccluder = false;
        combinerOffset.add(combinerGlass);

        mountSurfaceDecal('hud_combiner_reticle', combinerGlass, matHudReticle, [0.132, 0.064], {
            face: '+z', surfaceOffset: 0.0045, parent: combinerOffset
        });
        hudHost = hudGroup;
    }

    // Steering Column & Compact Flat-Top GT Butterfly Yoke (Clear of -0.22m near-plane & MFD sightline)
    const colGeo = makeLatheProfile([[0, 0], [L.rColumn * 1.18, 0], [L.rColumn * 1.05, 0.14], [L.rColumn * 0.88, 0.22], [0, 0.22]], lodSeg(14, 10));
    colGeo.rotateX(Math.PI * 0.5);
    const steerCol = markNamedPart(makeMesh('steering_column', colGeo, matTrim));
    steerCol.position.set(0, L.steerY, L.plinthZ + 0.01);
    animGroup.add(steerCol);

    const bellowsGeo = makeLatheProfile([
        [0, 0], [L.rColumn * 1.30, 0], [L.rColumn * 1.18, 0.025],
        [L.rColumn * 1.32, 0.050], [L.rColumn * 1.16, 0.075], [0, 0.075]
    ], lodSeg(14, 10));
    bellowsGeo.rotateX(Math.PI * 0.5);
    const colBellows = makeMesh('steering_column_bellows', bellowsGeo, matRubber);
    colBellows.position.set(0, L.steerY, L.plinthZ + 0.055);
    animGroup.add(colBellows);

    const steeringPivot = markNamedPart(mountPivotAtLocal('steering_pivot', animGroup, [0, L.steerY, L.steerZ], {
        role: 'steering_wheel', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    }));
    const steerTiltOffset = makeOffsetGroup(steeringPivot, 'steering_tilt_offset', { rot: [-0.18, 0, 0], pos: [0, 0, 0] });

    const hubGeo = makeLatheProfile([[0, 0], [L.rHub, 0], [L.rHub * 0.96, 0.032], [L.rHub * 0.84, 0.042], [0, 0.042]], lodSeg(16, 10));
    hubGeo.rotateX(Math.PI * 0.5);
    const steerHub = markNamedPart(makeMesh('steering_hub', hubGeo, matTrim));
    steerHub.position.set(0, 0, -0.012);
    steerTiltOffset.add(steerHub);

    mountSurfaceDecal('steering_hub_badge', steerHub, matSteerBadge, [L.rHub * 1.48, L.rHub * 1.48], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: steerTiltOffset
    });

    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 1.88, 0.028, 0.024, 0.008, 2, 2.4));
    const yokeBridge = makeMesh('steering_yoke_bridge', bridgeGeo, matMetal);
    yokeBridge.position.set(0, -0.032, 0.006);
    steerTiltOffset.add(yokeBridge);

    const gripPts = [[0, -0.048, 0], [0.012, -0.010, 0.006], [0.008, 0.036, 0.004], [-0.008, 0.056, -0.002]];
    const gripGeoR = makeTaperedTube(gripPts, [0.015, 0.018, 0.017, 0.014], lodSeg(12, 8), lodSeg(10, 8), { capEnds: true });
    const gripPtsL = gripPts.map(([x, y, z]) => [-x, y, z]);
    const gripGeoL = makeTaperedTube(gripPtsL, [0.015, 0.018, 0.017, 0.014], lodSeg(12, 8), lodSeg(10, 8), { capEnds: true });
    const paddleGeo = makeRoundedBox(0.042, 0.054, 0.008, 0.003, 1, 2.2);

    for (const side of ['l', 'r']) {
        const sgn = side === 'r' ? 1 : -1;
        const grip = markNamedPart(makeMesh(`steering_grip_${side}`, side === 'r' ? gripGeoR : gripGeoL, matRubber));
        grip.position.set(sgn * L.yokeHalfW, 0, 0.008);
        steerTiltOffset.add(grip);

        makeStrutBetween(
            `steering_spoke_${side}`,
            [sgn * 0.028, 0.002, 0.006],
            [sgn * L.yokeHalfW, 0.006, 0.010],
            0.011, matMetal, { parent: steerTiltOffset, embed: 0.012 }
        );

        const paddle = makeMesh(`steering_paddle_${side}`, paddleGeo, matMetal);
        paddle.position.set(sgn * (L.yokeHalfW * 0.66), 0.008, -0.018);
        steerTiltOffset.add(paddle);
    }

    // Drive-Mode / Gear Selector Lever (Clear of steering yoke & wing MFDs)
    const gateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.024, 0.088, 0.007, 2, 2.3));
    const leverGate = makeMesh('lever_gate_base', gateGeo, matTrim);
    leverGate.position.set(L.leverX, L.leverY - 0.012, L.leverZ);
    animGroup.add(leverGate);

    makeStrutBetween(
        'lever_mount_arm',
        [L.clusterW * 0.34, L.plinthY, L.plinthZ + 0.02],
        [L.leverX, L.leverY - 0.014, L.leverZ],
        0.014, matMetal, { parent: animGroup, embed: 0.014 }
    );

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX, L.leverY, L.leverZ], {
        role: 'gear_lever', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 28] }
    }));
    const leverStalkGeo = makeLatheProfile([[0, 0], [0.009, 0], [0.008, 0.082], [0, 0.082]], lodSeg(10, 8));
    const leverStalk = makeMesh('lever_stalk', leverStalkGeo, matMetal);
    const leverKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.024, 0.032, 0.008, 2, 2.5));
    const leverKnob = markNamedPart(makeMesh('lever_grip', leverKnobGeo, matRubber));
    leverKnob.position.set(0, 0.082, 0);
    const leverLedGeo = makeRoundedBox(0.024, 0.005, 0.008, 0.002, 1, 2.1);
    const leverLed = makeMesh('lever_led', leverLedGeo, matGlow);
    leverLed.position.set(0, 0.095, 0.006);
    leverPivot.add(leverStalk, leverKnob, leverLed);

    // Back-3/4 & Top-Down Hardware Detail: Cooling Fins, Bulkhead Ports, Cables & Faceted Bolts
    const finGeo = makeRoundedBox(0.012, L.deckH * 0.68, 0.032, 0.003, 1, 2.1);
    for (let i = 0; i < 4; i++) {
        const fx = (i - 1.5) * 0.044;
        const fin = makeMesh(`dash_heatsink_fin_${i}`, finGeo, matMetal);
        fin.position.set(fx, L.deckY + 0.006, L.deckZ - L.deckD * 0.5 - 0.010);
        animGroup.add(fin);
    }

    const portGeo = makeLatheProfile([[0, 0], [L.rPort, 0], [L.rPort, 0.026], [L.rPort * 0.78, 0.030], [0, 0.030]], lodSeg(12, 8));
    portGeo.rotateX(-Math.PI * 0.5);
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.088, 0.046, 0.006, 1, 2.2));
    for (const side of ['l', 'r']) {
        const sgn = side === 'r' ? 1 : -1;
        const px = sgn * (L.clusterW * 0.30);
        const port = makeMesh(`dash_bulkhead_port_${side}`, portGeo, matMetal);
        port.position.set(px, L.deckY - 0.012, L.deckZ - L.deckD * 0.5 + 0.004);
        animGroup.add(port);

        const cablePts = [
            [px, L.deckY - 0.012, L.deckZ - L.deckD * 0.5 - 0.020],
            [px + sgn * 0.018, L.deckY - 0.056, L.deckZ - L.deckD * 0.5 - 0.048],
            [sgn * (L.clusterW * 0.16), L.plinthY - 0.004, L.plinthZ - L.plinthD * 0.44]
        ];
        const cableGeo = makeTaperedTube(cablePts, [0.010, 0.009, 0.010], lodSeg(10, 6), lodSeg(8, 6), { capEnds: true });
        animGroup.add(makeMesh(`dash_data_cable_${side}`, cableGeo, matRubber));

        const bracket = makeMesh(`dash_rear_bracket_${side}`, bracketGeo, matTrim);
        bracket.position.set(sgn * (L.clusterW * 0.40), L.deckY - 0.024, L.deckZ - L.deckD * 0.5 - 0.010);
        animGroup.add(bracket);
    }

    const boltGeo = makeFaceted(makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt, 0.009], [0, 0.009]], 6));
    const boltCoords = [
        [-L.clusterW * 0.42, L.glareY + L.glareH * 0.5 - 0.002, L.glareZ - 0.075],
        [L.clusterW * 0.42, L.glareY + L.glareH * 0.5 - 0.002, L.glareZ - 0.075],
        [-L.clusterW * 0.42, L.glareY + L.glareH * 0.5 - 0.002, L.glareZ + 0.068],
        [L.clusterW * 0.42, L.glareY + L.glareH * 0.5 - 0.002, L.glareZ + 0.068]
    ];
    for (let i = 0; i < boltCoords.length; i++) {
        const bolt = makeMesh(`dash_top_bolt_${i}`, boltGeo, matMetal);
        bolt.position.set(...boltCoords[i]);
        animGroup.add(bolt);
    }

    // Standard FPS Rig Sockets & Analytical Colliders
    addSocket('hand_l', steerTiltOffset, [-L.yokeHalfW, 0.006, 0.012], [0, Math.PI, 0], {
        accepts: ['weapon_ranged', 'weapon_melee', 'tool']
    });
    addSocket('hand_r', steerTiltOffset, [L.yokeHalfW, 0.006, 0.012], [0, Math.PI, 0], {
        accepts: ['weapon_ranged', 'weapon_melee', 'tool']
    });
    addSocket('hud_anchor', hudHost, [0, hasHudCombiner ? 0.088 : L.glareY + 0.04, hasHudCombiner ? 0 : L.glareZ], [0, 0, 0], {
        accepts: ['vfx_status']
    });

    addAutoCollider([dashMainDeck, dashGlareShield, mfdCenterHousing, dashPlinth], {
        name: 'col_dash_cluster', type: 'box', parentNode: animGroup, layer: 'cockpit'
    });
    addAutoCollider(steerTiltOffset, {
        name: 'col_steering_yoke', type: 'box', parentNode: steeringPivot, layer: 'cockpit'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}