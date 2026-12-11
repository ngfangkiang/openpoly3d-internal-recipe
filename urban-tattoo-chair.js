// Asset: urban_tattoo_chair | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Hydraulic urban tattoo parlor chair with reclining backrest, articulated legrest, foot pump lever & optional artist work caddy.

export const meta = {
    id: 'urban_tattoo_chair',
    name: 'Urban Tattoo Chair',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_chair', 'reclining_backrest', 'openable_drawer', 'studio_workstation'],
    sceneTags: ['tattoo', 'chair', 'urban', 'parlor', 'studio', 'leather', 'hydraulic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_chrome', options: ['obsidian_chrome', 'oxblood_brass', 'slate_neon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.62, min: 0.54, max: 0.72, step: 0.02 },
        hasWorkCaddy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.10, step: 0.02 }
    },
    presets: {
        default_hero: { label: 'Obsidian Studio Chair', values: { colorway: 'obsidian_chrome', accentColor: '', seatWidth: 0.62, hasWorkCaddy: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Parlor Chair', values: { colorway: 'slate_neon', accentColor: '', seatWidth: 0.54, hasWorkCaddy: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Reclined Master Rig', values: { colorway: 'oxblood_brass', accentColor: '', seatWidth: 0.72, hasWorkCaddy: true, openAmount: 0.8, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Late Night Ink Session', values: { colorway: 'obsidian_chrome', accentColor: '#FF3B6B', seatWidth: 0.64, hasWorkCaddy: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Oxblood Chair', values: { colorway: 'oxblood_brass', accentColor: '#FF9E2C', seatWidth: 0.66, hasWorkCaddy: false, openAmount: 0.2, nightMode: false, scale: 1.02 } }
    },
    relatedAssets: ['tattoo_ink_trolley', 'neon_parlor_sign', 'artist_rolling_stool', 'flash_art_display_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_chrome', 'oxblood_brass', 'slate_neon'], 'obsidian_chrome');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.54, 0.72, 0.62);
    const hasWorkCaddy = options.hasWorkCaddy !== undefined ? Boolean(options.hasWorkCaddy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.10, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasWorkCaddy, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_chrome: { leather: '#24272E', bolster: '#333842', frame: '#3A414A', chrome: '#C6D1DC', rubber: '#1C1F24', glow: '#FF3B6B', inkA: '#00E5FF', inkB: '#FF9E2C', inkC: '#C93B4B' },
        oxblood_brass: { leather: '#5E232A', bolster: '#46181E', frame: '#2E333B', chrome: '#D4A24C', rubber: '#1F1C1B', glow: '#FF9E2C', inkA: '#FF9E2C', inkB: '#3B8C5A', inkC: '#2F6FD6' },
        slate_neon: { leather: '#3B4452', bolster: '#2B323D', frame: '#262B34', chrome: '#B8C4D0', rubber: '#1A1E24', glow: '#00E5FF', inkA: '#00E5FF', inkB: '#FF3B6B', inkC: '#FFF6E5' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_chrome;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rBase: 0.33 * S,
        baseH: 0.058 * S,
        rColOuter: 0.056 * S,
        rColInner: 0.036 * S,
        seatPanY: 0.365 * S,
        seatPanH: 0.046 * S,
        seatW: seatWidth * S,
        seatD: 0.54 * S,
        seatCushionH: 0.092 * S,
        seatTopY: 0.48 * S,
        backW: (seatWidth - 0.04) * S,
        backH: 0.62 * S,
        backThick: 0.088 * S,
        headW: 0.28 * S,
        headH: 0.145 * S,
        headD: 0.095 * S,
        armW: 0.095 * S,
        armH: 0.052 * S,
        armD: 0.36 * S,
        armY: 0.66 * S,
        legRestW: (seatWidth - 0.10) * S,
        legRestH: 0.34 * S,
        footPlateW: (seatWidth - 0.14) * S,
        footPlateD: 0.16 * S,
        caddyW: 0.26 * S,
        caddyH: 0.13 * S,
        caddyD: 0.34 * S,
        drawerW: 0.21 * S,
        drawerH: 0.072 * S,
        drawerD: 0.28 * S,
        drawerStroke: 0.18 * S,
        reclineRad: -openAmount * 0.78,
        legLiftRad: -openAmount * 0.96,
        smooth: roleProfile.smoothness || 2.4
    });

    const matLeather = makeMat('mat_chair_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.62, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matBolster = makeMat('mat_chair_bolster', 'cloth_accent', {
        color: pal.bolster, roughness: 0.56, metalness: 0.04, microKind: 'leather'
    });
    const matFrame = makeMat('mat_chair_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matChrome = makeMat('mat_chair_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matRubber = makeMat('mat_chair_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matInkA = makeMat('mat_ink_cyan', 'glass_clear', { color: pal.inkA, roughness: 0.16, metalness: 0.08 });
    const matInkB = makeMat('mat_ink_amber', 'glass_clear', { color: pal.inkB, roughness: 0.16, metalness: 0.08 });
    const matInkC = makeMat('mat_ink_crimson', 'glass_clear', { color: pal.inkC, roughness: 0.16, metalness: 0.08 });

    const decalBadgeMat = makeCanvasDecal('mat_studio_badge_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E222A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.chrome;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('INK STUDIO', w * 0.5, h * 0.36, w - 80);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 34px monospace';
        ctx.fillText('SERIES · 07', w * 0.5, h * 0.68, w - 96);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.25, transparent: false });

    const decalVoltageMat = makeCanvasDecal('mat_power_readout_decal', (ctx, w, h) => {
        ctx.fillStyle = '#10141B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#33404F';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 84px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('8.4V', w * 0.5, h * 0.44, w - 36);
        ctx.fillStyle = '#8FD3F4';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('LINER · 115HZ', w * 0.5, h * 0.78, w - 36);
    }, {
        width: 256, height: 192, roughness: 0.16, metalness: 0.08, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_chrome;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_leather) matByName.mat_chair_leather.color.set(p.leather);
        if (matByName.mat_chair_bolster) matByName.mat_chair_bolster.color.set(p.bolster);
        if (matByName.mat_chair_frame) matByName.mat_chair_frame.color.set(p.frame);
        if (matByName.mat_chair_chrome) matByName.mat_chair_chrome.color.set(p.chrome);
        if (matByName.mat_chair_rubber) matByName.mat_chair_rubber.color.set(p.rubber);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.22);
            setNightEmissive(matByName.mat_chair_glow, g, 1.55);
        }
        if (matByName.mat_power_readout_decal) {
            setDayEmissive(matByName.mat_power_readout_decal, g, 0.35);
            setNightEmissive(matByName.mat_power_readout_decal, g, 1.35);
        }
    });

    // 1. Heavy Hydraulic Base & Telescoping Column
    const baseRingGeo = makeLatheProfile([
        [0, 0], [L.rBase, 0], [L.rBase, 0.016 * S], [L.rBase * 0.94, 0.024 * S], [0, 0.024 * S]
    ], 16);
    const baseRing = markNamedPart(makeMesh('chair_base_rubber_ring', baseRingGeo, matRubber));
    animGroup.add(baseRing);

    const basePlateGeo = makeLatheProfile([
        [0, 0.014 * S], [L.rBase * 0.92, 0.014 * S], [L.rBase * 0.88, L.baseH * 0.65],
        [L.rBase * 0.52, L.baseH], [L.rColOuter * 1.45, L.baseH + 0.024 * S], [0, L.baseH + 0.024 * S]
    ], 16);
    const basePlate = markNamedPart(makeMesh('chair_base_plate', basePlateGeo, matChrome));
    animGroup.add(basePlate);

    const boltGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.012 * S], [0.008 * S, 0.016 * S], [0, 0.016 * S]], 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const bolt = makeMesh(`chair_base_bolt_${i}`, boltGeo, matFrame);
        bolt.position.set(Math.cos(ang) * L.rBase * 0.72, L.baseH * 0.62, Math.sin(ang) * L.rBase * 0.72);
        animGroup.add(bolt);
    }

    const colOuterGeo = makeLatheProfile([
        [0, L.baseH + 0.012 * S], [L.rColOuter * 1.18, L.baseH + 0.012 * S],
        [L.rColOuter, L.baseH + 0.04 * S], [L.rColOuter, 0.22 * S],
        [L.rColOuter * 1.10, 0.232 * S], [0, 0.232 * S]
    ], 14);
    const colOuter = markNamedPart(makeMesh('chair_hydraulic_housing', colOuterGeo, matFrame));
    const colInnerGeo = makeLatheProfile([
        [0, 0.21 * S], [L.rColInner, 0.21 * S], [L.rColInner, L.seatPanY + 0.01 * S], [0, L.seatPanY + 0.01 * S]
    ], 14);
    const colInner = markNamedPart(makeMesh('chair_hydraulic_piston', colInnerGeo, matChrome));
    const collarGeo = makeLatheProfile([
        [0, 0.225 * S], [L.rColOuter * 0.92, 0.225 * S], [L.rColInner * 1.18, 0.258 * S], [0, 0.258 * S]
    ], 12);
    const colDustSeal = makeMesh('chair_hydraulic_seal', collarGeo, matRubber);
    const baseLedStrip = makeMesh('chair_base_status_led', makeRoundedBox(0.11 * S, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.5), matGlow, false);
    baseLedStrip.position.set(0, L.baseH + 0.025 * S, -L.rBase * 0.48);
    animGroup.add(colOuter, colInner, colDustSeal, baseLedStrip);
    baseRingGeo.dispose(); basePlateGeo.dispose(); boltGeo.dispose(); colOuterGeo.dispose(); colInnerGeo.dispose(); collarGeo.dispose();

    // Foot-operated Hydraulic Pump Lever (lever_pivot)
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.rColOuter * 0.85, 0.135 * S, -L.rColOuter * 0.65], {
        role: 'pump_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-22, 12] }
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_rest_offset', { rot: [0, 0, 0] });
    makeStrutBetween('chair_pump_arm_l', [0, 0, 0], [-0.04 * S, -0.025 * S, -0.22 * S], 0.010 * S, matChrome, { parent: leverOff, embed: 0.012 * S });
    makeStrutBetween('chair_pump_arm_r', [0.10 * S, 0, 0], [0.14 * S, -0.025 * S, -0.22 * S], 0.010 * S, matChrome, { parent: leverOff, embed: 0.012 * S });
    makeStrutBetween('chair_pump_crossbar', [-0.045 * S, -0.025 * S, -0.22 * S], [0.145 * S, -0.025 * S, -0.22 * S], 0.011 * S, matChrome, { parent: leverOff, embed: 0.008 * S });
    const pedalSleeve = makeMesh('chair_pump_pedal_grip', makeRoundedBox(0.14 * S, 0.028 * S, 0.036 * S, 0.010 * S, 2, 2.3), matRubber);
    pedalSleeve.position.set(0.05 * S, -0.025 * S, -0.22 * S);
    leverOff.add(pedalSleeve);

    // 2. Under-Seat Yoke, Steel Chassis Pan & Plush Bolstered Seat Cushion
    const seatYoke = makeMesh('chair_seat_yoke', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.062 * S, 0.26 * S, 0.014 * S, 2, 2.4)), matFrame);
    seatYoke.position.set(0, L.seatPanY - 0.028 * S, -0.01 * S);
    const seatPan = markNamedPart(makeMesh('chair_seat_chassis', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW + 0.024 * S, L.seatPanH, L.seatD + 0.02 * S, 0.016 * S, 2, 2.45)), matFrame));
    seatPan.position.set(0, L.seatPanY, 0);
    const seatTrimFront = makeMesh('chair_seat_trim_front', makeRoundedBox(L.seatW - 0.06 * S, 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.5), matChrome);
    seatTrimFront.position.set(0, L.seatPanY, L.seatD * 0.5 + 0.012 * S);
    animGroup.add(seatYoke, seatPan, seatTrimFront);

    const seatCushionCenterY = L.seatTopY - L.seatCushionH * 0.5;
    const seatCushion = markNamedPart(makeMesh('chair_seat_cushion', makeRoundedBox(L.seatW - 0.09 * S, L.seatCushionH, L.seatD - 0.02 * S, 0.042 * S, 3, 2.2), matLeather));
    seatCushion.position.set(0, seatCushionCenterY, 0.01 * S);
    const seatFrontRoll = makeMesh('chair_seat_front_roll', makeRoundedBox(L.seatW - 0.04 * S, L.seatCushionH * 0.82, 0.088 * S, 0.036 * S, 2, 2.2), matBolster);
    seatFrontRoll.position.set(0, seatCushionCenterY - 0.008 * S, L.seatD * 0.5 - 0.025 * S);
    animGroup.add(seatCushion, seatFrontRoll);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bolster = makeMesh(`chair_seat_bolster_${tag}`, makeRoundedBox(0.082 * S, L.seatCushionH + 0.022 * S, L.seatD - 0.05 * S, 0.034 * S, 2, 2.2), matBolster);
        bolster.position.set(sgn * (L.seatW * 0.5 - 0.036 * S), seatCushionCenterY + 0.012 * S, -0.005 * S);
        animGroup.add(bolster);
    }

    // 3. Dual Heavy-Duty Urban Armrests
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armX = sgn * (L.seatW * 0.5 + 0.052 * S);
        const mountX = sgn * (L.seatW * 0.5 - 0.015 * S);
        makeStrutBetween(`chair_arm_strut_low_${tag}`, [mountX, L.seatPanY, -0.06 * S], [armX, L.seatPanY + 0.02 * S, -0.06 * S], 0.016 * S, matChrome, { parent: animGroup, embed: 0.016 * S });
        makeStrutBetween(`chair_arm_strut_up_${tag}`, [armX, L.seatPanY + 0.015 * S, -0.06 * S], [armX, L.armY - 0.02 * S, -0.04 * S], 0.016 * S, matChrome, { parent: animGroup, embed: 0.016 * S });
        makeStrutBetween(`chair_arm_strut_fwd_${tag}`, [mountX, L.seatPanY, 0.14 * S], [armX, L.armY - 0.025 * S, 0.12 * S], 0.013 * S, matFrame, { parent: animGroup, embed: 0.016 * S });
        const armPlate = makeMesh(`chair_arm_plate_${tag}`, makeRoundedBox(L.armW * 0.88, 0.018 * S, L.armD * 0.90, 0.006 * S, 1, 2.5), matFrame);
        armPlate.position.set(armX, L.armY - 0.022 * S, 0.03 * S);
        const armPad = markNamedPart(makeMesh(`chair_arm_pad_${tag}`, makeRoundedBox(L.armW, L.armH, L.armD, 0.024 * S, 2, 2.2), matLeather));
        armPad.position.set(armX, L.armY + 0.008 * S, 0.03 * S);
        const armCap = makeMesh(`chair_arm_endcap_${tag}`, makeRoundedBox(L.armW * 0.72, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.5), matChrome);
        armCap.position.set(armX, L.armY + 0.002 * S, 0.03 * S + L.armD * 0.5 + 0.004 * S);
        animGroup.add(armPlate, armPad, armCap);
    }

    // 4. Articulated Reclining Backrest & Headrest (backrest_pivot)
    const backPivotY = L.seatPanY + L.seatPanH * 0.4;
    const backPivotZ = -L.seatD * 0.44;
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [0, backPivotY, backPivotZ], {
        role: 'backrest_recline', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-55, 5] }, defaultOpenRatio: openAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_recline_offset', { rot: [L.reclineRad, 0, 0] });

    // Hinge knuckles connecting seat pan to backrest
    for (const sgn of [-1, 1]) {
        const knuckle = makeMesh(`chair_back_hinge_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.038 * S, 0.068 * S, 0.068 * S, 0.014 * S, 2, 2.4), matChrome);
        knuckle.position.set(sgn * (L.backW * 0.36), 0.01 * S, 0);
        backrestOff.add(knuckle);
    }

    // Recessed Steel Back Shell (-Z face for rich BACK 3/4 view)
    const backShell = markNamedPart(makeMesh('chair_back_shell', makeRecessedPanel(L.backW, L.backH, 0.052 * S, 0.038 * S, 0.024 * S, 0.008 * S, { upAxis: '-z' }), matFrame));
    backShell.position.set(0, L.backH * 0.5 + 0.03 * S, -0.028 * S);
    backrestOff.add(backShell);

    // 4 Louvered Ventilation Slats on Lower Rear Bay (-Z)
    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`chair_back_louver_${i}`, makeRoundedBox(L.backW * 0.62, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.5), matChrome);
        slat.position.set(0, 0.14 * S + i * 0.042 * S, -0.044 * S);
        slat.rotation.x = 0.28;
        backrestOff.add(slat);
    }

    // Rear Urban Studio Nameplate (mounted cleanly proud of recessed back bay)
    const plaqueFrame = makeMesh('chair_rear_plaque_frame', makeRoundedBox(0.24 * S, 0.115 * S, 0.016 * S, 0.005 * S, 1, 2.5), matChrome);
    mountOnBounds(plaqueFrame, backShell, '-z', -0.002 * S, [0, 0.12 * S, 0], backrestOff);
    mountSurfaceDecal('chair_rear_plaque_decal', plaqueFrame, decalBadgeMat, [0.22 * S, 0.098 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: backrestOff
    });

    // Rear Chrome Push/Grab Handle Bar on Upper Back
    const grabY = L.backH - 0.02 * S;
    makeStrutBetween('chair_grab_post_l', [L.backW * 0.32, grabY, -0.045 * S], [L.backW * 0.32, grabY, -0.105 * S], 0.010 * S, matChrome, { parent: backrestOff, embed: 0.012 * S });
    makeStrutBetween('chair_grab_post_r', [-L.backW * 0.32, grabY, -0.045 * S], [-L.backW * 0.32, grabY, -0.105 * S], 0.010 * S, matChrome, { parent: backrestOff, embed: 0.012 * S });
    makeStrutBetween('chair_grab_bar', [-L.backW * 0.33, grabY, -0.105 * S], [L.backW * 0.33, grabY, -0.105 * S], 0.012 * S, matChrome, { parent: backrestOff, embed: 0.008 * S });

    // Front Plush 3-Tier Ribbed Leather Backrest Cushions + Side Wings
    const tierHeights = [0.16 * S, 0.175 * S, 0.175 * S];
    let curY = 0.065 * S;
    for (let i = 0; i < 3; i++) {
        const th = tierHeights[i];
        const tierPad = makeMesh(`chair_back_pad_${i}`, makeRoundedBox(L.backW - 0.10 * S, th, 0.068 * S, 0.028 * S, 2, 2.2), matLeather);
        tierPad.position.set(0, curY + th * 0.5, 0.024 * S);
        backrestOff.add(tierPad);
        curY += th + 0.012 * S;
    }
    for (const sgn of [-1, 1]) {
        const sideWing = makeMesh(`chair_back_bolster_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.072 * S, L.backH - 0.06 * S, 0.082 * S, 0.030 * S, 2, 2.2), matBolster);
        sideWing.position.set(sgn * (L.backW * 0.5 - 0.034 * S), L.backH * 0.5 + 0.03 * S, 0.028 * S);
        backrestOff.add(sideWing);
    }

    // Twin-Post Sculpted Leather Headrest
    const headBaseY = L.backH + 0.03 * S;
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`chair_headrest_post_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.075 * S, headBaseY - 0.03 * S, -0.015 * S], [sgn * 0.075 * S, headBaseY + 0.08 * S, -0.005 * S], 0.010 * S, matChrome, { parent: backrestOff, embed: 0.016 * S });
    }
    const headrestPad = markNamedPart(makeMesh('chair_headrest_cushion', makeRoundedBox(L.headW, L.headH, L.headD, 0.038 * S, 3, 2.2), matLeather));
    headrestPad.position.set(0, headBaseY + 0.115 * S, 0.015 * S);
    const headrestBand = makeMesh('chair_headrest_band', makeRoundedBox(L.headW * 0.86, 0.024 * S, L.headD + 0.010 * S, 0.008 * S, 1, 2.5), matBolster);
    headrestBand.position.set(0, headBaseY + 0.115 * S, 0.012 * S);
    backrestOff.add(headrestPad, headrestBand);

    // 5. Articulated Legrest & Diamond-Tread Footrest (legrest_pivot)
    const legPivot = markNamedPart(mountPivotAtLocal('legrest_pivot', animGroup, [0, L.seatPanY - 0.008 * S, L.seatD * 0.45], {
        role: 'legrest_lift', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-75, 0] }, defaultOpenRatio: openAmount
    }));
    const legOff = makeOffsetGroup(legPivot, 'legrest_lift_offset', { rot: [L.legLiftRad, 0, 0] });

    for (const sgn of [-1, 1]) {
        const rx = sgn * (L.legRestW * 0.42);
        makeStrutBetween(`chair_legrest_rail_${sgn > 0 ? 'l' : 'r'}`, [rx, 0.01 * S, 0], [rx, -L.legRestH + 0.03 * S, 0.03 * S], 0.013 * S, matFrame, { parent: legOff, embed: 0.015 * S });
    }
    const calfBacking = makeMesh('chair_calf_backing', makeRoundedBox(L.legRestW, L.legRestH * 0.68, 0.024 * S, 0.008 * S, 1, 2.5), matFrame);
    calfBacking.position.set(0, -L.legRestH * 0.42, 0.024 * S);
    const calfPad = markNamedPart(makeMesh('chair_calf_cushion', makeRoundedBox(L.legRestW - 0.02 * S, L.legRestH * 0.62, 0.058 * S, 0.024 * S, 2, 2.2), matLeather));
    calfPad.position.set(0, -L.legRestH * 0.42, 0.052 * S);
    legOff.add(calfBacking, calfPad);

    const footPlateY = -L.legRestH + 0.032 * S;
    const footPlate = markNamedPart(makeMesh('chair_footrest_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.footPlateW, 0.022 * S, L.footPlateD, 0.008 * S, 2, 2.5)), matChrome));
    footPlate.position.set(0, footPlateY, 0.088 * S);
    legOff.add(footPlate);
    for (let i = -1; i <= 1; i++) {
        const rib = makeMesh(`chair_footrest_grip_${i + 1}`, makeRoundedBox(L.footPlateW * 0.78, 0.008 * S, 0.018 * S, 0.003 * S, 1, 2.5), matRubber);
        rib.position.set(0, footPlateY + 0.014 * S, 0.088 * S + i * 0.042 * S);
        legOff.add(rib);
    }
    makeStrutBetween('chair_footrest_front_bar', [-L.footPlateW * 0.48, footPlateY, 0.088 * S + L.footPlateD * 0.52], [L.footPlateW * 0.48, footPlateY, 0.088 * S + L.footPlateD * 0.52], 0.011 * S, matFrame, { parent: legOff, embed: 0.008 * S });

    // 6. Optional Urban Artist Work Caddy, Pull-Out Ink Drawer & Studio Lamp (hasWorkCaddy)
    let caddyGroup = null;
    let drawerOff = null;
    if (hasWorkCaddy) {
        caddyGroup = makeGroup('artist_work_caddy');
        animGroup.add(caddyGroup);
        const caddyX = -(L.seatW * 0.5 + 0.23 * S);
        const caddyY = L.seatPanY + 0.14 * S;
        const caddyZ = 0.02 * S;

        makeStrutBetween('caddy_arm_lower', [-(L.seatW * 0.5 - 0.02 * S), L.seatPanY, -0.02 * S], [caddyX + 0.04 * S, L.seatPanY + 0.01 * S, caddyZ], 0.015 * S, matFrame, { parent: caddyGroup, embed: 0.018 * S });
        makeStrutBetween('caddy_arm_riser', [caddyX + 0.04 * S, L.seatPanY, caddyZ], [caddyX, caddyY - L.caddyH * 0.45, caddyZ], 0.015 * S, matChrome, { parent: caddyGroup, embed: 0.018 * S });

        const caddyBody = markNamedPart(makeMesh('caddy_housing', makeRecessedPanel(L.caddyW, L.caddyH, L.caddyD, 0.018 * S, L.caddyD * 0.82, 0.006 * S, { upAxis: '+z' }), matFrame));
        caddyBody.position.set(caddyX, caddyY, caddyZ);
        caddyGroup.add(caddyBody);

        // Pull-Out Stainless Ink & Supply Drawer (prismatic_slide)
        const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', caddyGroup, [caddyX, caddyY, caddyZ + L.caddyD * 0.5 - 0.01 * S], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
        }));
        drawerOff = makeOffsetGroup(drawerPivot, 'drawer_supply_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
        const drawerTray = markNamedPart(makeMesh('caddy_drawer_tray', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.014 * S, L.drawerH * 0.75, 0.004 * S, { upAxis: '+y' }), matChrome));
        drawerTray.position.set(0, 0, -L.drawerD * 0.5);
        const drawerFront = makeMesh('caddy_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.012 * S, 0.018 * S, 0.006 * S, 1, 2.5)), matFrame);
        drawerFront.position.set(0, 0, 0.004 * S);
        const drawerPull = makeMesh('caddy_drawer_pull', makeRoundedBox(0.088 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.5), matChrome);
        drawerPull.position.set(0, 0, 0.020 * S);
        drawerOff.add(drawerTray, drawerFront, drawerPull);

        // 3 Tattoo Pigment Bottles inside the pull-out tray
        const inkMats = [matInkA, matInkB, matInkC];
        const bottleGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.044 * S], [0.008 * S, 0.056 * S], [0, 0.056 * S]], 10);
        const capGeo = makeLatheProfile([[0, 0.052 * S], [0.009 * S, 0.052 * S], [0.004 * S, 0.072 * S], [0, 0.072 * S]], 8);
        for (let i = 0; i < 3; i++) {
            const bx = (i - 1) * 0.048 * S;
            const bz = -L.drawerD * 0.34;
            const bottle = makeMesh(`caddy_ink_bottle_${i}`, bottleGeo, inkMats[i]);
            bottle.position.set(bx, -L.drawerH * 0.34, bz);
            const cap = makeMesh(`caddy_ink_cap_${i}`, capGeo, matRubber);
            cap.position.set(bx, -L.drawerH * 0.34, bz);
            drawerOff.add(bottle, cap);
        }
        bottleGeo.dispose(); capGeo.dispose();

        // Digital Tattoo Power Supply Unit on Caddy Top
        const caddyTopY = caddyY + L.caddyH * 0.5;
        const psuBox = markNamedPart(makeMesh('caddy_power_supply', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.052 * S, 0.11 * S, 0.010 * S, 2, 2.5)), matFrame));
        psuBox.position.set(caddyX, caddyTopY + 0.026 * S, caddyZ + 0.04 * S);
        caddyGroup.add(psuBox);
        mountSurfaceDecal('caddy_psu_screen', psuBox, decalVoltageMat, [0.095 * S, 0.072 * S], {
            face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: caddyGroup
        });

        // Articulated Urban Studio LED Work Lamp rising from Caddy Rear
        const lampBasePos = [caddyX - 0.05 * S, caddyTopY, caddyZ - L.caddyD * 0.36];
        const lampElbowPos = [caddyX - 0.14 * S, caddyTopY + 0.34 * S, caddyZ - 0.12 * S];
        const lampHeadPos = [caddyX + 0.04 * S, caddyTopY + 0.58 * S, caddyZ + 0.02 * S];
        makeStrutBetween('studio_lamp_arm_low', lampBasePos, lampElbowPos, 0.010 * S, matChrome, { parent: caddyGroup, embed: 0.014 * S });
        makeStrutBetween('studio_lamp_arm_up', lampElbowPos, lampHeadPos, 0.009 * S, matChrome, { parent: caddyGroup, embed: 0.014 * S });
        const lampJoint = makeMesh('studio_lamp_elbow', makeRoundedBox(0.032 * S, 0.032 * S, 0.032 * S, 0.010 * S, 1, 2.4), matFrame);
        lampJoint.position.set(lampElbowPos[0], lampElbowPos[1], lampElbowPos[2]);
        const lampHousing = markNamedPart(makeMesh('studio_lamp_head', makeRoundedBox(0.15 * S, 0.026 * S, 0.15 * S, 0.012 * S, 2, 2.4), matFrame));
        lampHousing.position.set(lampHeadPos[0], lampHeadPos[1], lampHeadPos[2]);
        lampHousing.rotation.set(0.18, 0, -0.32);
        const lampDiffuser = makeMesh('studio_lamp_led_core', makeRoundedBox(0.115 * S, 0.012 * S, 0.115 * S, 0.005 * S, 1, 2.5), matGlow, false);
        lampDiffuser.position.set(0, -0.014 * S, 0);
        lampHousing.add(lampDiffuser);
        caddyGroup.add(lampJoint, lampHousing);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.02 * S], [0, 0, 0], {
        accepts: ['character_rider', 'pickup', 'prop_small', 'vfx_status']
    });
    if (drawerOff) {
        addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], {
            accepts: ['pickup', 'prop_small']
        });
        addSocket('tabletop_center', caddyGroup, [-(L.seatW * 0.5 + 0.23 * S), L.seatPanY + 0.14 * S + L.caddyH * 0.5, 0.02 * S], [0, 0, 0], {
            accepts: ['prop_small', 'pickup']
        });
    } else {
        addSocket('interior_socket', animGroup, [0, L.seatTopY + 0.01 * S, 0.02 * S], [0, 0, 0], {
            accepts: ['pickup', 'prop_small']
        });
    }

    addAutoCollider([basePlate, seatPan, seatCushion], { name: 'col_chair_base_seat', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backrestOff, { name: 'col_chair_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });
    if (caddyGroup) {
        addAutoCollider(caddyGroup, { name: 'col_chair_caddy', type: 'box', parentNode: caddyGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}