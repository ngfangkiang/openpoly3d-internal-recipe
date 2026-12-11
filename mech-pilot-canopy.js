// Asset: mech_pilot_canopy | Pack: cockpit_driver_pack | OpenPoly3D V1.0 Recipe
// First-person armored mech pilot canopy with recessed 512px MFDs, holographic HUD, and dual HOTAS controls.
// Strictly camera-origin locked (-Z forward, z <= -0.22m near-plane clearance, zeroed rest-pose pivots).

export const meta = {
    id: 'mech_pilot_canopy',
    name: 'Mech Pilot Canopy',
    pack: 'cockpit_driver_pack',
    archetype: 'fps_cockpit',
    rigClass: 'fps_rig',
    pivot: 'camera-origin',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.92,
        canStackOnTop: false,
        defaultForwardAxis: '-Z',
        upAxis: '+Y'
    },
    affordances: ['first_person_cockpit', 'mech_canopy_frame', 'dual_hotas_controls', 'backlit_mfd_hud'],
    sceneTags: ['mech', 'cockpit', 'canopy', 'scifi', 'hud', 'pilot', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 155, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_slate', options: ['vanguard_slate', 'hazard_amber', 'crimson_ace'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canopyWidth: { type: 'number', group: 'proportion', default: 0.96, min: 0.84, max: 1.08, step: 0.04 },
        screenCount: { type: 'select', group: 'structure', default: 'triple_mfd', options: ['single_core', 'triple_mfd'] },
        hasRollCage: { type: 'boolean', group: 'structure', default: true },
        throttleTilt: { type: 'number', group: 'state', default: 6, min: -18, max: 22, step: 4 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Vanguard Mech Canopy',
            values: { colorway: 'vanguard_slate', accentColor: '', canopyWidth: 0.96, screenCount: 'triple_mfd', hasRollCage: true, throttleTilt: 6, nightMode: false }
        },
        compact_min: {
            label: 'Light Scout Cockpit',
            values: { colorway: 'hazard_amber', accentColor: '', canopyWidth: 0.84, screenCount: 'single_core', hasRollCage: false, throttleTilt: -10, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Titan Command',
            values: { colorway: 'crimson_ace', accentColor: '', canopyWidth: 1.08, screenCount: 'triple_mfd', hasRollCage: true, throttleTilt: 18, nightMode: false }
        },
        night_or_state: {
            label: 'Night Combat HUD',
            values: { colorway: 'vanguard_slate', accentColor: '#00E5FF', canopyWidth: 1.00, screenCount: 'triple_mfd', hasRollCage: true, throttleTilt: 14, nightMode: true }
        },
        alt_silhouette: {
            label: 'Recon Canopy Frame',
            values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', canopyWidth: 0.92, screenCount: 'single_core', hasRollCage: true, throttleTilt: -14, nightMode: false }
        }
    },
    relatedAssets: ['titan_mech_walker', 'mech_pilot_suit', 'mech_plasma_cannon', 'hangar_mech_bay'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeGroup, makeOffsetGroup, makeMat, makeMesh,
        mountPivotAtLocal, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions,
        finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_slate', 'hazard_amber', 'crimson_ace'], 'vanguard_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canopyWidth = clamp(options.canopyWidth, 0.84, 1.08, 0.96);
    const screenCount = pick(options.screenCount, ['single_core', 'triple_mfd'], 'triple_mfd');
    const hasRollCage = options.hasRollCage !== undefined ? Boolean(options.hasRollCage) : true;
    const throttleTilt = clamp(options.throttleTilt, -18, 22, 6);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, canopyWidth, screenCount, hasRollCage, throttleTilt, nightMode });

    const PALETTES = {
        vanguard_slate: { hull: '#525964', trim: '#252A33', metal: '#B8C4D0', brass: '#D4A24C', pad: '#363C47', glow: '#00E5FF', warn: '#FF9E2C' },
        hazard_amber: { hull: '#D8962C', trim: '#282C34', metal: '#A6B2BF', brass: '#E2B857', pad: '#3A322A', glow: '#FF9E2C', warn: '#FF3B6B' },
        crimson_ace: { hull: '#B43846', trim: '#232730', metal: '#C2CDD8', brass: '#D8A84E', pad: '#323640', glow: '#FF3B6B', warn: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        halfW: canopyWidth * 0.5,
        dashW: canopyWidth * 0.92,
        dashH: 0.24,
        dashD: 0.22,
        dashY: -0.22,
        dashZ: -0.68,
        glareY: -0.078,
        glareZ: -0.64,
        mfdCenterW: 0.24,
        mfdCenterH: 0.145,
        mfdCenterD: 0.044,
        mfdCenterY: -0.185,
        mfdCenterZ: -0.525,
        mfdWingW: 0.175,
        mfdWingH: 0.125,
        mfdWingD: 0.040,
        mfdWingZ: -0.495,
        bolsterX: canopyWidth * 0.41,
        bolsterW: 0.135,
        bolsterH: 0.14,
        bolsterD: 0.50,
        bolsterY: -0.34,
        bolsterZ: -0.49,
        controlX: canopyWidth * 0.36,
        controlY: -0.265,
        controlZ: -0.37,
        cradleY: -0.268,
        cradleZ: -0.272,
        canopyTopY: 0.33,
        canopyFrontZ: -0.76,
        canopyHeaderZ: -0.52,
        canopyRearZ: -0.255,
        rPillar: 0.022,
        rBolt: 0.008,
        rStick: 0.015,
        rHandle: 0.011,
        hasTripleMfd: screenCount === 'triple_mfd',
        hasRollCage
    });

    const matHull = makeMat('mat_canopy_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.54, metalness: 0.18, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_canopy_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.04, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_canopy_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_canopy_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matPad = makeMat('mat_canopy_pad', 'cloth_accent', {
        color: pal.pad, roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matGlass = makeMat('mat_canopy_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.18, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_canopy_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matWarn = makeMat('mat_canopy_warn', 'emissive_core', {
        color: pal.warn, roughness: 0.18, metalness: 0.08,
        emissive: pal.warn, emissiveIntensity: nightMode ? 1.30 : 0.30,
        dayEmissive: pal.warn, dayEmissiveIntensity: 0.30,
        nightEmissive: pal.warn, nightEmissiveIntensity: 1.30
    });

    const matMfdCenter = makeCanvasDecal('mat_mfd_center_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B121C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = 'rgba(0,229,255,0.35)';
        ctx2d.lineWidth = 2;
        for (let y = 52; y < h - 30; y += 36) {
            ctx2d.beginPath(); ctx2d.moveTo(28, y); ctx2d.lineTo(w - 28, y); ctx2d.stroke();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(116, 48, 40, 26);
        ctx2d.fillRect(98, 82, 76, 62);
        ctx2d.fillRect(68, 86, 22, 54);
        ctx2d.fillRect(182, 86, 22, 54);
        ctx2d.fillRect(102, 152, 26, 60);
        ctx2d.fillRect(144, 152, 26, 60);
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillStyle = glowHex;
        ctx2d.fillText('REACTOR 96%', 242, 74, 236);
        ctx2d.fillStyle = pal.warn;
        ctx2d.fillRect(242, 92, 188, 22);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(242, 130, 214, 18);
        ctx2d.fillRect(242, 162, 164, 18);
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('ARMOR NOMINAL', 242, 216, 236);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const matMfdLeft = makeCanvasDecal('mat_mfd_left_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0A131A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.beginPath(); ctx2d.arc(140, 128, 82, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.beginPath(); ctx2d.arc(140, 128, 46, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.beginPath(); ctx2d.moveTo(140, 128); ctx2d.lineTo(205, 76); ctx2d.stroke();
        ctx2d.fillStyle = pal.warn;
        ctx2d.beginPath(); ctx2d.arc(178, 92, 9, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.beginPath(); ctx2d.arc(110, 160, 7, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('RADAR LOCK', 256, 72, 224);
        ctx2d.fillText('AC-20 : 48', 256, 124, 224);
        ctx2d.fillText('LRM-6 : 12', 256, 174, 224);
        ctx2d.fillStyle = pal.warn;
        ctx2d.fillText('TGT 420M', 256, 220, 224);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matMfdRight = makeCanvasDecal('mat_mfd_right_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0C121B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        const bars = [0.82, 0.64, 0.91, 0.55, 0.78];
        for (let i = 0; i < bars.length; i++) {
            const bh = Math.round(bars[i] * 140);
            ctx2d.fillStyle = i === 2 ? pal.warn : glowHex;
            ctx2d.fillRect(42 + i * 44, 206 - bh, 28, bh);
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('THERMAL OK', 274, 72, 210);
        ctx2d.beginPath(); ctx2d.arc(374, 154, 52, -Math.PI * 0.7, Math.PI * 0.9); ctx2d.stroke();
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('88%', 348, 162, 80);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matHudReticle = makeCanvasDecal('mat_hud_reticle', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.fillStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.54, 52, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5 - 86, h * 0.54); ctx2d.lineTo(w * 0.5 - 32, h * 0.54); ctx2d.stroke();
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5 + 32, h * 0.54); ctx2d.lineTo(w * 0.5 + 86, h * 0.54); ctx2d.stroke();
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.54 - 72); ctx2d.lineTo(w * 0.5, h * 0.54 - 30); ctx2d.stroke();
        ctx2d.beginPath(); ctx2d.moveTo(74, 42); ctx2d.lineTo(w - 74, 42); ctx2d.stroke();
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('000   N   015', w * 0.5 - 88, 32, 180);
        ctx2d.fillText('ALT 12M', 48, h - 26, 130);
        ctx2d.fillText('SPD 48', w - 152, h - 26, 120);
    }, {
        width: 512, height: 256, transparent: true, alphaTest: 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_canopy_hull) matByName.mat_canopy_hull.color.set(p.hull);
        if (matByName.mat_canopy_trim) matByName.mat_canopy_trim.color.set(p.trim);
        if (matByName.mat_canopy_metal) matByName.mat_canopy_metal.color.set(p.metal);
        if (matByName.mat_canopy_brass) matByName.mat_canopy_brass.color.set(p.brass);
        if (matByName.mat_canopy_pad) matByName.mat_canopy_pad.color.set(p.pad);
        if (matByName.mat_canopy_glow) {
            matByName.mat_canopy_glow.color.set(g);
            setDayEmissive(matByName.mat_canopy_glow, g, 0.42);
            setNightEmissive(matByName.mat_canopy_glow, g, 1.50);
        }
        if (matByName.mat_canopy_warn) {
            matByName.mat_canopy_warn.color.set(p.warn);
            setDayEmissive(matByName.mat_canopy_warn, p.warn, 0.30);
            setNightEmissive(matByName.mat_canopy_warn, p.warn, 1.30);
        }
        for (const mName of ['mat_mfd_center_screen', 'mat_mfd_left_screen', 'mat_mfd_right_screen', 'mat_hud_reticle']) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, mName === 'mat_hud_reticle' ? 0.72 : 0.46);
                setNightEmissive(matByName[mName], g, 1.45);
            }
        }
    });

    const dashGroup = makeGroup('dash_assembly');
    animGroup.add(dashGroup);

    // Primary dashboard deck (strictly behind MFD plane: dashMaxZ = -0.57 < -0.547)
    const dashDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dashW, L.dashH, L.dashD, 0.024, 2, 2.45));
    const dashDeck = markNamedPart(makeMesh('dash_main_deck', dashDeckGeo, matHull));
    dashDeck.position.set(0, L.dashY, L.dashZ);
    dashDeck.userData.aoOccluder = false;
    dashGroup.add(dashDeck);
    dashDeckGeo.dispose();

    // Lower armored knee bolster apron & exterior nose cooling louver (back-3/4 & top-down detail)
    const apronGeo = makeRoundedBox(L.dashW * 0.86, 0.11, 0.14, 0.016, 2, 2.4);
    const apron = makeMesh('dash_lower_apron', apronGeo, matTrim);
    apron.position.set(0, L.dashY - L.dashH * 0.56, L.dashZ + 0.02);
    apron.userData.aoOccluder = false;
    dashGroup.add(apron);
    apronGeo.dispose();

    const noseShroudGeo = makeRecessedPanel(L.dashW * 0.68, 0.15, 0.056, 0.016, 0.018, 0.008, { upAxis: '-z' });
    const noseShroud = makeMesh('dash_nose_louver', noseShroudGeo, matMetal);
    noseShroud.position.set(0, L.dashY + 0.01, L.dashZ - L.dashD * 0.5 - 0.018);
    noseShroud.userData.aoOccluder = false;
    dashGroup.add(noseShroud);
    noseShroudGeo.dispose();

    // Glare shield brow & top sensor pods
    const glareGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dashW * 0.90, 0.044, 0.24, 0.014, 2, 2.5));
    const glareShield = markNamedPart(makeMesh('dash_glare_shield', glareGeo, matTrim));
    glareShield.position.set(0, L.glareY, L.glareZ);
    glareShield.userData.aoOccluder = false;
    dashGroup.add(glareShield);
    glareGeo.dispose();

    const sensorPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.036, 0.088, 0.010, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const pod = makeMesh(`dash_sensor_pod_${sgn < 0 ? 'l' : 'r'}`, sensorPodGeo, matMetal);
        pod.position.set(sgn * (L.dashW * 0.34), L.glareY + 0.028, L.glareZ - 0.05);
        pod.userData.aoOccluder = false;
        dashGroup.add(pod);
    }
    sensorPodGeo.dispose();

    // Center MFD display housing + solid rear mount + 512px screen + tactile bezel buttons
    const mfdCenterBracketGeo = makeRoundedBox(L.mfdCenterW * 0.62, L.mfdCenterH * 0.66, 0.072, 0.008, 1, 2.3);
    const mfdCenterBracket = makeMesh('mfd_center_mount', mfdCenterBracketGeo, matMetal);
    mfdCenterBracket.position.set(0, L.mfdCenterY, L.mfdCenterZ - 0.045);
    dashGroup.add(mfdCenterBracket);
    mfdCenterBracketGeo.dispose();

    const mfdCenterGeo = makeRecessedPanel(L.mfdCenterW, L.mfdCenterH, L.mfdCenterD, 0.015, 0.012, 0.006);
    const mfdCenter = markNamedPart(makeMesh('mfd_center_housing', mfdCenterGeo, matTrim));
    mfdCenter.position.set(0, L.mfdCenterY, L.mfdCenterZ);
    mfdCenter.rotation.x = -0.14;
    mfdCenter.userData.aoOccluder = false;
    dashGroup.add(mfdCenter);
    mfdCenterGeo.dispose();

    mountSurfaceDecal('mfd_center_screen', mfdCenter, matMfdCenter, [L.mfdCenterW - 0.034, L.mfdCenterH - 0.034], {
        face: '+z', insideRecess: true, surfaceOffset: 0.0045, parent: mfdCenter
    });

    const btnGeo = makeRoundedBox(0.016, 0.008, 0.012, 0.002, 1, 2.3);
    for (let i = -2; i <= 2; i++) {
        const btn = makeMesh(`mfd_center_btn_${i + 3}`, btnGeo, i === 0 ? matWarn : matBrass);
        btn.position.set(i * 0.034, -L.mfdCenterH * 0.5 + 0.008, L.mfdCenterD * 0.5 + 0.004);
        mfdCenter.add(btn);
    }
    btnGeo.dispose();

    // Optional twin angled Wing MFDs (controlled by structure knob screenCount)
    if (L.hasTripleMfd) {
        const mfdWingGeo = makeRecessedPanel(L.mfdWingW, L.mfdWingH, L.mfdWingD, 0.012, 0.011, 0.005);
        for (const side of ['l', 'r']) {
            const sgn = side === 'r' ? 1 : -1;
            const wx = sgn * (L.mfdCenterW * 0.5 + L.mfdWingW * 0.54);
            const wingMfd = markNamedPart(makeMesh(`mfd_wing_${side}_housing`, mfdWingGeo, matTrim));
            wingMfd.position.set(wx, L.mfdCenterY + 0.006, L.mfdWingZ);
            wingMfd.rotation.set(-0.12, -sgn * 0.28, 0);
            wingMfd.userData.aoOccluder = false;
            dashGroup.add(wingMfd);

            mountSurfaceDecal(`mfd_wing_${side}_screen`, wingMfd, side === 'l' ? matMfdLeft : matMfdRight, [L.mfdWingW - 0.028, L.mfdWingH - 0.028], {
                face: '+z', insideRecess: true, surfaceOffset: 0.0045, parent: wingMfd
            });
            makeStrutBetween(`mfd_wing_${side}_strut`, [wx - sgn * 0.02, L.mfdCenterY, L.dashZ + L.dashD * 0.42], [wx, L.mfdCenterY + 0.004, L.mfdWingZ - 0.012], 0.012, matMetal, { parent: dashGroup, embed: 0.015 });
        }
        mfdWingGeo.dispose();
    } else {
        // Armored side switch banks when in single_core scout configuration
        const switchBankGeo = makeRoundedBox(0.11, 0.085, 0.036, 0.008, 2, 2.4);
        for (const side of ['l', 'r']) {
            const sgn = side === 'r' ? 1 : -1;
            const bank = makeMesh(`dash_switch_bank_${side}`, switchBankGeo, matMetal);
            bank.position.set(sgn * (L.mfdCenterW * 0.5 + 0.085), L.mfdCenterY, L.mfdCenterZ - 0.02);
            bank.rotation.y = -sgn * 0.22;
            dashGroup.add(bank);
            makeStrutBetween(`dash_bank_brace_${side}`, [sgn * (L.mfdCenterW * 0.5 + 0.08), L.mfdCenterY, L.dashZ + L.dashD * 0.42], [sgn * (L.mfdCenterW * 0.5 + 0.085), L.mfdCenterY, L.mfdCenterZ - 0.02], 0.010, matTrim, { parent: dashGroup, embed: 0.012 });
        }
        switchBankGeo.dispose();
    }

    // Center Holographic HUD Combiner (hud_group anchored directly into dash_glare_shield)
    const hudGroup = markNamedPart(mountPivotAtLocal('hud_group', animGroup, [0, L.glareY + 0.022, L.glareZ + 0.04], {
        role: 'hud_combiner', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-12, 12] }
    }));
    const hudProjGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145, 0.042, 0.092, 0.009, 2, 2.45));
    const hudProjector = markNamedPart(makeMesh('hud_projector_housing', hudProjGeo, matTrim));
    hudProjector.position.set(0, 0.012, 0);
    hudProjector.userData.aoOccluder = false;
    hudGroup.add(hudProjector);
    hudProjGeo.dispose();

    const hudLensGeo = makeLatheProfile([[0, 0], [0.036, 0], [0.036, 0.012], [0.028, 0.016], [0, 0.016]], 16);
    const hudLens = makeMesh('hud_projector_lens', hudLensGeo, matGlow);
    hudLens.position.set(0, 0.028, 0);
    hudGroup.add(hudLens);
    hudLensGeo.dispose();

    const hudGlassGeo = makeRoundedBox(0.175, 0.112, 0.007, 0.003, 1, 2.4);
    const hudCombiner = markNamedPart(makeMesh('hud_combiner_glass', hudGlassGeo, matGlass));
    hudCombiner.position.set(0, 0.096, -0.018);
    hudCombiner.rotation.x = 0.24;
    hudCombiner.userData.aoOccluder = false;
    hudGroup.add(hudCombiner);
    hudGlassGeo.dispose();

    mountSurfaceDecal('hud_reticle_decal', hudCombiner, matHudReticle, [0.155, 0.092], {
        face: '+z', surfaceOffset: 0.0045, parent: hudCombiner
    });

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `hud_combiner_strut_${sgn < 0 ? 'l' : 'r'}`,
            [sgn * 0.062, 0.016, 0.008],
            [sgn * 0.082, 0.132, -0.032],
            0.007, matMetal, { parent: hudGroup, embed: 0.014 }
        );
    }

    // Side Console Bolsters + Left Throttle Quadrant + Right HOTAS Flight Stick + Wrist Cradles
    const consoleGroups = {};
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bolsterW, L.bolsterH, L.bolsterD, 0.018, 2, 2.45));
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.028, 0.064, 0.010, 2, 2.5));
    const ledStripGeo = makeRoundedBox(0.010, 0.008, 0.22, 0.003, 1, 2.3);
    const boltGeo = makeFaceted(makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt, 0.008], [L.rBolt * 0.72, 0.012], [0, 0.012]], 6));

    for (const side of ['l', 'r']) {
        const sgn = side === 'r' ? 1 : -1;
        const cGroup = makeGroup(`side_console_${side}`);
        animGroup.add(cGroup);
        consoleGroups[side] = cGroup;

        const bolster = markNamedPart(makeMesh(`side_bolster_${side}`, bolsterGeo, matHull));
        bolster.position.set(sgn * L.bolsterX, L.bolsterY, L.bolsterZ);
        bolster.userData.aoOccluder = false;
        cGroup.add(bolster);

        const strip = makeMesh(`side_led_strip_${side}`, ledStripGeo, matGlow);
        strip.position.set(sgn * (L.bolsterX - L.bolsterW * 0.48), L.bolsterY + L.bolsterH * 0.34, L.bolsterZ - 0.06);
        cGroup.add(strip);

        // Bridge bolster cleanly into dash_main_deck
        makeStrutBetween(
            `bolster_dash_bridge_${side}`,
            [sgn * L.bolsterX, L.bolsterY + 0.02, L.bolsterZ - L.bolsterD * 0.42],
            [sgn * (L.dashW * 0.42), L.dashY - 0.04, L.dashZ + 0.02],
            0.024, matTrim, { parent: cGroup, embed: 0.02 }
        );

        // Tactile faceted bolts along bolster top
        for (const bz of [-0.66, -0.49, -0.32]) {
            const bolt = makeMesh(`bolster_bolt_${side}_${Math.round(-bz * 100)}`, boltGeo, matBrass);
            bolt.position.set(sgn * (L.bolsterX + L.bolsterW * 0.36), L.bolsterY + L.bolsterH * 0.5 + 0.001, bz);
            cGroup.add(bolt);
        }

        // Ergonomic wrist-cradle pivot (arm_l_pivot / arm_r_pivot) strictly z <= -0.22m and clear of throttle/stick
        const armPivot = markNamedPart(mountPivotAtLocal(`arm_${side}_pivot`, animGroup, [sgn * L.controlX, L.cradleY, L.cradleZ], {
            role: 'fps_arm', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-18, 28], y: [-15, 15], z: [-12, 12] }
        }));
        const cradlePad = markNamedPart(makeMesh(`wrist_cradle_${side}`, cradleGeo, matPad));
        cradlePad.position.set(0, 0.012, 0);
        const cradleBracketGeo = makeRoundedBox(0.064, 0.032, 0.044, 0.006, 1, 2.3);
        const cradleBracket = makeMesh(`wrist_cradle_base_${side}`, cradleBracketGeo, matMetal);
        cradleBracket.position.set(0, -0.012, 0);
        armPivot.add(cradlePad, cradleBracket);
        cradleBracketGeo.dispose();

        addSocket(`hand_${side}`, armPivot, [0, 0.042, -0.095], [0, Math.PI, 0], {
            accepts: ['weapon_ranged', 'weapon_melee', 'tool']
        });
    }
    bolsterGeo.dispose(); cradleGeo.dispose(); ledStripGeo.dispose(); boltGeo.dispose();

    // Left Mech Dual-Thrust Throttle Quadrant (lever_pivot on -X)
    const throttleBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105, 0.044, 0.086, 0.010, 2, 2.4));
    const throttleBase = markNamedPart(makeMesh('throttle_quadrant_base', throttleBaseGeo, matTrim));
    throttleBase.position.set(-L.controlX, L.controlY - 0.006, L.controlZ);
    consoleGroups.l.add(throttleBase);
    throttleBaseGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.controlX, L.controlY + 0.008, L.controlZ], {
        role: 'throttle_lever', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-24, 28] }
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [-THREE.MathUtils.degToRad(throttleTilt), 0, 0] });
    const leverArmGeo = makeRoundedBox(0.022, 0.105, 0.024, 0.006, 2, 2.4);
    for (const dx of [-0.022, 0.022]) {
        const lArm = makeMesh(`throttle_arm_${dx < 0 ? 'outer' : 'inner'}`, leverArmGeo, matMetal);
        lArm.position.set(dx, 0.052, 0);
        leverOffset.add(lArm);
    }
    leverArmGeo.dispose();

    const throttleGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098, 0.036, 0.042, 0.012, 2, 2.5));
    const throttleGrip = markNamedPart(makeMesh('throttle_grip_handle', throttleGripGeo, matTrim));
    throttleGrip.position.set(0, 0.102, 0);
    const throttleLedGeo = makeRoundedBox(0.052, 0.008, 0.010, 0.003, 1, 2.3);
    const throttleLed = makeMesh('throttle_grip_led', throttleLedGeo, matGlow);
    throttleLed.position.set(0, 0.118, 0.014);
    leverOffset.add(throttleGrip, throttleLed);
    throttleGripGeo.dispose(); throttleLedGeo.dispose();

    // Asymmetric Hero Accent 1 (Left Console): Emergency Eject Pull-Handle
    const ejectBaseGeo = makeRoundedBox(0.044, 0.022, 0.052, 0.006, 1, 2.3);
    const ejectBase = makeMesh('eject_housing_l', ejectBaseGeo, matTrim);
    ejectBase.position.set(-L.bolsterX - 0.022, L.bolsterY + L.bolsterH * 0.5 + 0.006, -0.56);
    consoleGroups.l.add(ejectBase);
    ejectBaseGeo.dispose();

    const ejectLoopGeo = makeTaperedTube([
        [-0.016, 0, -0.014], [-0.016, 0.034, -0.014], [0.016, 0.034, 0.014], [0.016, 0, 0.014]
    ], 0.007, 16, 8);
    const ejectLoop = makeMesh('eject_pull_handle_l', ejectLoopGeo, matWarn);
    ejectLoop.position.set(-L.bolsterX - 0.022, L.bolsterY + L.bolsterH * 0.5 + 0.012, -0.56);
    consoleGroups.l.add(ejectLoop);
    ejectLoopGeo.dispose();

    // Right Mech HOTAS Flight Stick (steering_pivot on +X)
    const stickBaseGeo = makeLatheProfile([[0, 0], [0.048, 0], [0.044, 0.026], [0.032, 0.042], [0, 0.042]], 14);
    const stickBase = markNamedPart(makeMesh('flight_stick_gimbal', stickBaseGeo, matTrim));
    stickBase.position.set(L.controlX, L.controlY - 0.022, L.controlZ);
    consoleGroups.r.add(stickBase);
    stickBaseGeo.dispose();

    const steeringPivot = markNamedPart(mountPivotAtLocal('steering_pivot', animGroup, [L.controlX, L.controlY + 0.010, L.controlZ], {
        role: 'flight_stick', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-20, 20] }
    }));
    const steeringOffset = makeOffsetGroup(steeringPivot, 'steering_offset', { rot: [0.06, 0, -0.05] });
    const stickShaftGeo = makeLatheProfile([[0, 0], [L.rStick * 1.1, 0], [L.rStick, 0.045], [L.rStick * 1.25, 0.105], [L.rStick * 1.15, 0.125], [0, 0.125]], 12);
    const stickShaft = markNamedPart(makeMesh('flight_stick_grip', stickShaftGeo, matTrim));
    const stickHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.036, 0.048, 0.010, 2, 2.45));
    const stickHead = makeMesh('flight_stick_head', stickHeadGeo, matMetal);
    stickHead.position.set(0, 0.124, -0.006);
    const stickTriggerGeo = makeRoundedBox(0.010, 0.026, 0.018, 0.003, 1, 2.3);
    const stickTrigger = makeMesh('flight_stick_trigger', stickTriggerGeo, matWarn);
    stickTrigger.position.set(0, 0.096, -0.024);
    const stickHatGeo = makeLatheProfile([[0, 0], [0.010, 0], [0.012, 0.010], [0, 0.012]], 8);
    const stickHat = makeMesh('flight_stick_hat', stickHatGeo, matBrass);
    stickHat.position.set(0, 0.142, 0.004);
    steeringOffset.add(stickShaft, stickHead, stickTrigger, stickHat);
    stickShaftGeo.dispose(); stickHeadGeo.dispose(); stickTriggerGeo.dispose(); stickHatGeo.dispose();

    // Asymmetric Hero Accent 2 (Right Console): Armored Tactical Data Cartridge Slot
    const dataSlotGeo = makeRecessedPanel(0.054, 0.034, 0.072, 0.008, 0.010, 0.004, { upAxis: '+y' });
    const dataSlot = makeMesh('comms_data_slot_r', dataSlotGeo, matMetal);
    dataSlot.position.set(L.bolsterX + 0.014, L.bolsterY + L.bolsterH * 0.5 + 0.012, -0.56);
    consoleGroups.r.add(dataSlot);
    dataSlotGeo.dispose();

    const dataLedGeo = makeRoundedBox(0.024, 0.006, 0.008, 0.002, 1, 2.2);
    const dataLed = makeMesh('comms_data_led_r', dataLedGeo, matGlow);
    dataLed.position.set(L.bolsterX + 0.014, L.bolsterY + L.bolsterH * 0.5 + 0.030, -0.528);
    consoleGroups.r.add(dataLed);
    dataLedGeo.dispose();

    // Armored Canopy Roll-Cage & Tinted Canopy Glass (controlled by structure knob hasRollCage)
    let canopyGroup = null;
    if (L.hasRollCage) {
        canopyGroup = makeGroup('canopy_roll_cage');
        animGroup.add(canopyGroup);

        for (const side of ['l', 'r']) {
            const sgn = side === 'r' ? 1 : -1;
            const pBot = [sgn * (L.halfW * 0.94), L.dashY + 0.05, L.canopyFrontZ];
            const pTop = [sgn * (L.halfW * 0.72), L.canopyTopY, L.canopyHeaderZ];
            const pRear = [sgn * (L.halfW * 0.86), L.canopyTopY - 0.035, L.canopyRearZ];
            const pSillRear = [sgn * (L.bolsterX + L.bolsterW * 0.38), L.bolsterY + L.bolsterH * 0.45, L.canopyRearZ];

            const aPillar = markNamedPart(makeStrutBetween(`canopy_pillar_a_${side}`, pBot, pTop, [L.rPillar * 1.15, L.rPillar], matHull, { parent: canopyGroup, embed: 0.02 }));
            aPillar.userData.aoOccluder = false;
            const sideRail = makeStrutBetween(`canopy_side_rail_${side}`, pTop, pRear, L.rPillar * 0.95, matHull, { parent: canopyGroup, embed: 0.02 });
            sideRail.userData.aoOccluder = false;
            const rearBrace = makeStrutBetween(`canopy_rear_brace_${side}`, pSillRear, pRear, L.rPillar * 0.85, matMetal, { parent: canopyGroup, embed: 0.02 });
            rearBrace.userData.aoOccluder = false;

            // Chunky grab handle under canopy header
            const grabGeo = makeTaperedTube([
                [sgn * (L.halfW * 0.60), L.canopyTopY - 0.012, L.canopyHeaderZ + 0.01],
                [sgn * (L.halfW * 0.58), L.canopyTopY - 0.056, L.canopyHeaderZ + 0.015],
                [sgn * (L.halfW * 0.36), L.canopyTopY - 0.056, L.canopyHeaderZ + 0.015],
                [sgn * (L.halfW * 0.34), L.canopyTopY - 0.012, L.canopyHeaderZ + 0.01]
            ], L.rHandle, 16, 8);
            const grabHandle = makeMesh(`canopy_grab_handle_${side}`, grabGeo, matBrass);
            grabHandle.userData.aoOccluder = false;
            canopyGroup.add(grabHandle);
            grabGeo.dispose();
        }

        // Upper canopy header arch + overhead tactical caution bar
        const archPts = [
            [-L.halfW * 0.72, L.canopyTopY, L.canopyHeaderZ],
            [-L.halfW * 0.36, L.canopyTopY + 0.048, L.canopyHeaderZ - 0.02],
            [0, L.canopyTopY + 0.062, L.canopyHeaderZ - 0.028],
            [L.halfW * 0.36, L.canopyTopY + 0.048, L.canopyHeaderZ - 0.02],
            [L.halfW * 0.72, L.canopyTopY, L.canopyHeaderZ]
        ];
        const archGeo = makeTaperedTube(archPts, L.rPillar * 1.18, 20, 10, { profile: 'd_trim', aspect: 0.78, normalHint: [0, 1, 0] });
        const topArch = markNamedPart(makeMesh('canopy_top_arch', archGeo, matHull));
        topArch.userData.aoOccluder = false;
        canopyGroup.add(topArch);
        archGeo.dispose();

        const overheadBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.042, 0.072, 0.010, 2, 2.4));
        const overheadBar = markNamedPart(makeMesh('canopy_overhead_bar', overheadBoxGeo, matTrim));
        overheadBar.position.set(0, L.canopyTopY + 0.028, L.canopyHeaderZ - 0.012);
        overheadBar.userData.aoOccluder = false;
        canopyGroup.add(overheadBar);
        overheadBoxGeo.dispose();

        const cautionGeo = makeRoundedBox(0.046, 0.012, 0.010, 0.003, 1, 2.3);
        for (const cx of [-0.056, 0, 0.056]) {
            const lamp = makeMesh(`canopy_caution_lamp_${cx < 0 ? 'l' : cx > 0 ? 'r' : 'c'}`, cautionGeo, cx === 0 ? matWarn : matGlow);
            lamp.position.set(cx, L.canopyTopY + 0.024, L.canopyHeaderZ + 0.024);
            canopyGroup.add(lamp);
        }
        cautionGeo.dispose();

        // Tinted armored canopy front windscreen (FrontSide, depthWrite: false, aoOccluder: false)
        const frontGlassGeo = makeRoundedBox(L.halfW * 1.48, 0.44, 0.008, 0.004, 1, 2.4);
        const frontGlass = makeMesh('canopy_front_glass', frontGlassGeo, matGlass, false);
        frontGlass.position.set(0, 0.105, -0.648);
        frontGlass.rotation.x = 0.56;
        frontGlass.userData.aoOccluder = false;
        canopyGroup.add(frontGlass);
        frontGlassGeo.dispose();
    }

    addSocket('hud_anchor', hudGroup, [0, 0.096, -0.018], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(dashGroup, { name: 'col_cockpit_dash', type: 'box', parentNode: animGroup, layer: 'cockpit' });
    addAutoCollider(consoleGroups.l, { name: 'col_cockpit_console_l', type: 'box', parentNode: animGroup, layer: 'cockpit' });
    addAutoCollider(consoleGroups.r, { name: 'col_cockpit_console_r', type: 'box', parentNode: animGroup, layer: 'cockpit' });
    if (canopyGroup) {
        addAutoCollider(canopyGroup, { name: 'col_cockpit_canopy', type: 'box', parentNode: animGroup, layer: 'cockpit' });
    }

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