// Asset: vanguard_gauntlets | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi armored power gauntlet with flared vambrace, sculpted knuckle-guard, energy core & optional cuff tassel.

export const meta = {
    id: 'vanguard_gauntlets',
    name: 'Vanguard Power Gauntlets',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'energy_core', 'heavy_impact'],
    sceneTags: ['weapon', 'gauntlets', 'brawler', 'paladin', 'armor', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        cuffLength: { type: 'number', group: 'proportion', default: 0.30, min: 0.22, max: 0.38, step: 0.04 },
        knuckleWidth: { type: 'number', group: 'proportion', default: 0.22, min: 0.18, max: 0.28, step: 0.02 },
        hasKnuckleSpikes: { type: 'boolean', group: 'structure', default: true },
        hasCuffTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Paladin Gauntlet', values: { rarity: 'legendary', cuffLength: 0.30, knuckleWidth: 0.22, hasKnuckleSpikes: true, hasCuffTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Brawler Cuff', values: { rarity: 'rare', cuffLength: 0.22, knuckleWidth: 0.18, hasKnuckleSpikes: false, hasCuffTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Siege Fist', values: { rarity: 'legendary', cuffLength: 0.38, knuckleWidth: 0.28, hasKnuckleSpikes: true, hasCuffTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Arcane Breaker Night', values: { rarity: 'epic', cuffLength: 0.34, knuckleWidth: 0.24, hasKnuckleSpikes: true, hasCuffTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Knuckle Duster', values: { rarity: 'epic', cuffLength: 0.26, knuckleWidth: 0.26, hasKnuckleSpikes: true, hasCuffTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'aegis_kite_shield', 'paladin_helm', 'golden_aegis_greatsword'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeFaceted,
        makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const cuffLength = clamp(options.cuffLength, 0.22, 0.38, 0.30);
    const knuckleWidth = clamp(options.knuckleWidth, 0.18, 0.28, 0.22);
    const hasKnuckleSpikes = options.hasKnuckleSpikes !== undefined ? Boolean(options.hasKnuckleSpikes) : true;
    const hasCuffTassel = options.hasCuffTassel !== undefined ? Boolean(options.hasCuffTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, cuffLength, knuckleWidth, hasKnuckleSpikes, hasCuffTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { plate: '#B8C4D0', trim: '#8E9AA8', core: '#2E3440', leather: '#4C3322', tassel: '#2F6FD6', glow: '#00E5FF' },
        epic: { plate: '#9CA8BE', trim: '#7A5EA8', core: '#242733', leather: '#3B2838', tassel: '#9B5DE5', glow: '#FF3B6B' },
        legendary: { plate: '#D4DCE4', trim: '#D4A24C', core: '#2C313A', leather: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;

    const cuffLen = cuffLength * S;
    const knuckleW = knuckleWidth * S;
    const fistD = 0.145 * S;
    const wristY = -0.085 * S;
    const cuffTopY = -0.075 * S;
    const cuffBotY = cuffTopY - cuffLen;
    const tipY = 0.175 * S + (hasKnuckleSpikes ? 0.048 * S : 0.012 * S);

    const L = strictLayout({
        S,
        cuffLen,
        knuckleW,
        fistW: knuckleW * 0.88,
        fistD,
        wristY,
        cuffTopY,
        cuffBotY,
        cuffMidY: (cuffTopY + cuffBotY) * 0.5,
        rWrist: 0.068 * S,
        rCuffTop: 0.084 * S,
        rCuffBot: 0.118 * S,
        rCore: 0.033 * S,
        tipY
    });

    const matPlate = makeMat('mat_gauntlet_plate', 'metal_hardware', {
        color: pal.plate, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_gauntlet_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_gauntlet_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matLeather = makeMat('mat_gauntlet_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_gauntlet_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_gauntlet_gem', 'emissive_core', {
        color: pal.glow, roughness: 0.10, metalness: 0.12,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.30,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        if (matByName.mat_gauntlet_plate) matByName.mat_gauntlet_plate.color.set(p.plate);
        if (matByName.mat_gauntlet_trim) matByName.mat_gauntlet_trim.color.set(p.trim);
        if (matByName.mat_gauntlet_core) matByName.mat_gauntlet_core.color.set(p.core);
        if (matByName.mat_gauntlet_leather) matByName.mat_gauntlet_leather.color.set(p.leather);
        if (matByName.mat_gauntlet_tassel) matByName.mat_gauntlet_tassel.color.set(p.tassel);
        if (matByName.mat_gauntlet_gem) {
            matByName.mat_gauntlet_gem.color.set(p.glow);
            setDayEmissive(matByName.mat_gauntlet_gem, p.glow, 0.30);
            setNightEmissive(matByName.mat_gauntlet_gem, p.glow, 1.45);
        }
    });

    // 1. Inner Leather Palm & Wrist Collar
    const innerPalmGeo = makeRoundedBox(L.fistW * 0.84, 0.165 * S, L.fistD * 0.80, 0.024 * S, 2, 2.4);
    const innerPalm = markNamedPart(makeMesh('gauntlet_inner_palm', innerPalmGeo, matLeather));
    innerPalm.position.set(0, 0.015 * S, 0);
    animGroup.add(innerPalm);
    innerPalmGeo.dispose();

    const gripBarGeo = makeRoundedBox(L.fistW * 0.72, 0.042 * S, 0.042 * S, 0.014 * S, 2, 2.5);
    const gripBar = makeMesh('gauntlet_palm_grip_bar', gripBarGeo, matCore);
    gripBar.position.set(0, 0.01 * S, -L.fistD * 0.40);
    animGroup.add(gripBar);
    gripBarGeo.dispose();

    const palmPadGeo = makeRoundedBox(L.fistW * 0.68, 0.088 * S, 0.022 * S, 0.008 * S, 2, 2.4);
    const palmPad = makeMesh('gauntlet_palm_pad', palmPadGeo, matLeather);
    palmPad.position.set(0, -0.022 * S, -L.fistD * 0.36);
    animGroup.add(palmPad);
    palmPadGeo.dispose();

    const wristCollarGeo = makeLatheProfile([
        [0, L.wristY - 0.045 * S],
        [L.rWrist * 1.06, L.wristY - 0.045 * S],
        [L.rWrist * 0.94, L.wristY - 0.012 * S],
        [L.rWrist * 0.90, L.wristY + 0.012 * S],
        [L.rWrist * 1.08, L.wristY + 0.046 * S],
        [0, L.wristY + 0.046 * S]
    ], 14, [1.14, 1.0, 0.92]);
    const wristCollar = markNamedPart(makeMesh('gauntlet_wrist_collar', wristCollarGeo, matCore));
    animGroup.add(wristCollar);
    wristCollarGeo.dispose();

    // 2. Flared Vambrace Forearm Cuff & Trim
    const vambraceGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.cuffBotY],
        [L.rCuffBot * 0.96, L.cuffBotY],
        [L.rCuffBot * 1.02, L.cuffBotY + 0.028 * S],
        [L.rCuffBot * 0.93, L.cuffBotY + L.cuffLen * 0.34],
        [L.rCuffTop * 1.04, L.cuffTopY - 0.036 * S],
        [L.rCuffTop * 0.96, L.cuffTopY],
        [0, L.cuffTopY]
    ], 16, [1.12, 1.0, 0.94]), 0.12);
    const vambrace = markNamedPart(makeMesh('gauntlet_vambrace_shell', vambraceGeo, matPlate));
    animGroup.add(vambrace);
    vambraceGeo.dispose();

    const cuffTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.cuffBotY - 0.014 * S],
        [L.rCuffBot * 1.06, L.cuffBotY - 0.014 * S],
        [L.rCuffBot * 1.11, L.cuffBotY + 0.010 * S],
        [L.rCuffBot * 1.06, L.cuffBotY + 0.032 * S],
        [0, L.cuffBotY + 0.032 * S]
    ], 16, [1.13, 1.0, 0.95]), 0.14);
    const cuffTrim = markNamedPart(makeMesh('gauntlet_cuff_rim_trim', cuffTrimGeo, matTrim));
    animGroup.add(cuffTrim);
    cuffTrimGeo.dispose();

    const wristRingGeo = makeLatheProfile([
        [0, L.cuffTopY - 0.024 * S],
        [L.rCuffTop * 1.08, L.cuffTopY - 0.024 * S],
        [L.rCuffTop * 1.11, L.cuffTopY - 0.008 * S],
        [L.rCuffTop * 1.06, L.cuffTopY + 0.010 * S],
        [0, L.cuffTopY + 0.010 * S]
    ], 14, [1.12, 1.0, 0.94]);
    const wristRing = makeMesh('gauntlet_wrist_guard_ring', wristRingGeo, matTrim);
    animGroup.add(wristRing);
    wristRingGeo.dispose();

    // Dorsal Vambrace Armor Plate + Recessed Heraldry Bay
    const dvH = L.cuffLen * 0.72;
    const dvW = L.rCuffBot * 1.04;
    const dorsalPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-dvW * 0.42, -dvH * 0.50],
        [dvW * 0.42, -dvH * 0.50],
        [dvW * 0.56, -dvH * 0.12],
        [dvW * 0.46, dvH * 0.46],
        [0, dvH * 0.56],
        [-dvW * 0.46, dvH * 0.46],
        [-dvW * 0.56, -dvH * 0.12]
    ], 0.032 * S, 0.009 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const dorsalPlate = markNamedPart(makeMesh('gauntlet_dorsal_vambrace_plate', dorsalPlateGeo, matTrim));
    dorsalPlate.position.set(0, L.cuffMidY + 0.008 * S, L.rCuffBot * 0.84);
    dorsalPlate.rotation.x = -0.10;
    animGroup.add(dorsalPlate);
    dorsalPlateGeo.dispose();

    const crestMat = makeCanvasDecal('mat_gauntlet_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.glow;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.16);
        ctx2d.lineTo(w * 0.78, h * 0.44);
        ctx2d.lineTo(w * 0.64, h * 0.84);
        ctx2d.lineTo(w * 0.50, h * 0.68);
        ctx2d.lineTo(w * 0.36, h * 0.84);
        ctx2d.lineTo(w * 0.22, h * 0.44);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('gauntlet_dorsal_crest', dorsalPlate, crestMat, [dvW * 0.62, dvH * 0.52], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Asymmetric Ulna Fin on -X Side
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.025 * S, -L.cuffLen * 0.40],
        [0.036 * S, -L.cuffLen * 0.34],
        [0.052 * S, L.cuffLen * 0.14],
        [0.018 * S, L.cuffLen * 0.38],
        [-0.022 * S, L.cuffLen * 0.26]
    ], 0.026 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const ulnaFin = markNamedPart(makeMesh('gauntlet_ulna_fin', finGeo, matPlate));
    ulnaFin.position.set(-L.rCuffBot * 1.04, L.cuffMidY, 0.012 * S);
    ulnaFin.rotation.z = 0.12;
    animGroup.add(ulnaFin);
    finGeo.dispose();

    // Inner Forearm Leather Cinch Straps & Brass Buckles (Back-3/4 Polish)
    const buckleGeo = makeRoundedBox(0.024 * S, 0.034 * S, 0.036 * S, 0.006 * S, 2, 2.4);
    for (let i = 0; i < 2; i++) {
        const sy = L.cuffBotY + L.cuffLen * (0.28 + i * 0.40);
        const rLocal = L.rCuffBot * (1.0 - (0.28 + i * 0.40) * 0.22);
        const strapPts = [];
        for (let k = 0; k <= 6; k++) {
            const a = Math.PI * (0.62 + (k / 6) * 0.76);
            strapPts.push([Math.sin(a) * rLocal * 1.15, sy, Math.cos(a) * rLocal * 0.98]);
        }
        const strapGeo = makeTaperedTube(strapPts, 0.013 * S, 10, 6, { profile: 'strap', aspect: 0.45 });
        animGroup.add(makeMesh(`gauntlet_inner_strap_${i + 1}`, strapGeo, matLeather));
        strapGeo.dispose();

        const bkl = makeMesh(`gauntlet_strap_buckle_${i + 1}`, buckleGeo, matTrim);
        bkl.position.set(-rLocal * 1.06, sy, -rLocal * 0.38);
        bkl.rotation.y = 0.36;
        animGroup.add(bkl);
    }
    buckleGeo.dispose();

    // 3. Articulated Lame Plates, Metacarpal Armor & Heavy Knuckle Guard
    for (let i = 0; i < 2; i++) {
        const lameGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.fistW * (0.86 + i * 0.08),
            0.036 * S,
            0.044 * S,
            0.010 * S,
            2,
            2.5
        ), 0.12);
        const lame = makeMesh(`gauntlet_lame_plate_${i + 1}`, lameGeo, i === 0 ? matCore : matPlate);
        lame.position.set(0, -0.048 * S + i * 0.032 * S, L.fistD * 0.36 + i * 0.010 * S);
        lame.rotation.x = -0.14;
        animGroup.add(lame);
        lameGeo.dispose();
    }

    const metaW = L.knuckleW * 0.46;
    const metaGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-metaW * 0.86, -0.056 * S],
        [metaW * 0.86, -0.056 * S],
        [metaW * 1.04, 0.010 * S],
        [metaW * 0.94, 0.068 * S],
        [0, 0.084 * S],
        [-metaW * 0.94, 0.068 * S],
        [-metaW * 1.04, 0.010 * S]
    ], 0.046 * S, 0.011 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.15);
    const metaPlate = markNamedPart(makeMesh('gauntlet_metacarpal_plate', metaGeo, matPlate));
    metaPlate.position.set(0, 0.036 * S, L.fistD * 0.42);
    animGroup.add(metaPlate);
    metaGeo.dispose();

    const coreBayGeo = makeRecessedPanel(0.086 * S, 0.086 * S, 0.022 * S, 0.014 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' });
    const coreBay = makeMesh('gauntlet_core_bay', coreBayGeo, matCore);
    coreBay.position.set(0, 0.036 * S, L.fistD * 0.56);
    animGroup.add(coreBay);
    coreBayGeo.dispose();

    const kHalfW = L.knuckleW * 0.5;
    const knuckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-kHalfW, -0.048 * S],
        [kHalfW, -0.048 * S],
        [kHalfW * 0.92, 0.036 * S],
        [kHalfW * 0.42, 0.062 * S],
        [-kHalfW * 0.42, 0.062 * S],
        [-kHalfW * 0.92, 0.036 * S]
    ], 0.064 * S, 0.012 * S, { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.15);
    const knuckleGuard = markNamedPart(makeMesh('gauntlet_knuckle_guard', knuckleGeo, matTrim));
    knuckleGuard.position.set(0, 0.118 * S, 0.028 * S);
    animGroup.add(knuckleGuard);
    knuckleGeo.dispose();

    // 4 Clenched Armored Fingers
    const fingerSpan = L.knuckleW * 0.72;
    for (let f = 0; f < 4; f++) {
        const u = (f / 3) - 0.5;
        const fx = u * fingerSpan;
        const fScale = 1.0 - Math.abs(u) * 0.18;
        const proxGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            (fingerSpan / 4) * 0.86,
            0.062 * S * fScale,
            0.056 * S,
            0.012 * S,
            2,
            2.4
        ), 0.12);
        const prox = makeMesh(`gauntlet_finger_prox_${f + 1}`, proxGeo, matPlate);
        prox.position.set(fx, 0.136 * S - Math.abs(u) * 0.016 * S, 0.008 * S);
        prox.rotation.x = 0.42;
        animGroup.add(prox);
        proxGeo.dispose();

        const distGeo = makeRoundedBox(
            (fingerSpan / 4) * 0.78,
            0.056 * S * fScale,
            0.044 * S,
            0.011 * S,
            2,
            2.4
        );
        const dist = makeMesh(`gauntlet_finger_dist_${f + 1}`, distGeo, matCore);
        dist.position.set(fx, 0.104 * S - Math.abs(u) * 0.014 * S, -0.040 * S);
        dist.rotation.x = 1.48;
        animGroup.add(dist);
        distGeo.dispose();
    }

    // Opposable Armored Thumb (+X Asymmetric Focal Mass)
    const thumbBaseGeo = makeRoundedBox(0.056 * S, 0.066 * S, 0.054 * S, 0.014 * S, 2, 2.4);
    const thumbBase = markNamedPart(makeMesh('gauntlet_thumb_base', thumbBaseGeo, matCore));
    thumbBase.position.set(L.fistW * 0.46, 0.012 * S, -0.012 * S);
    thumbBase.rotation.set(0.28, -0.35, -0.44);
    animGroup.add(thumbBase);
    thumbBaseGeo.dispose();

    const thumbPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.072 * S, 0.046 * S, 0.013 * S, 2, 2.5), 0.14);
    const thumbPlate = makeMesh('gauntlet_thumb_plate', thumbPlateGeo, matPlate);
    thumbPlate.position.set(L.fistW * 0.50, 0.062 * S, -0.046 * S);
    thumbPlate.rotation.set(0.74, -0.52, -0.62);
    animGroup.add(thumbPlate);
    thumbPlateGeo.dispose();

    const thumbTipGeo = makeRoundedBox(0.044 * S, 0.046 * S, 0.038 * S, 0.011 * S, 2, 2.5);
    const thumbTip = makeMesh('gauntlet_thumb_tip', thumbTipGeo, matTrim);
    thumbTip.position.set(L.fistW * 0.30, 0.088 * S, -0.072 * S);
    thumbTip.rotation.set(0.32, -0.24, -1.28);
    animGroup.add(thumbTip);
    thumbTipGeo.dispose();

    // 4. Energy Core Pivot & Localized Emissive Vents
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0.036 * S, L.fistD * 0.62], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    corePivot.add(makeMesh('gauntlet_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.008 * S, 6, 12);
    const coreBezel = makeMesh('gauntlet_core_bezel', bezelGeo, matTrim);
    coreBezel.position.set(0, 0.036 * S, L.fistD * 0.59);
    animGroup.add(coreBezel);
    bezelGeo.dispose();

    const ventGeo = makeRoundedBox(0.014 * S, 0.052 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const vent = makeMesh(`gauntlet_power_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matGem, false);
        vent.position.set(sx * (dvW * 0.52), L.cuffMidY + 0.02 * S, L.rCuffBot * 0.72);
        vent.rotation.y = sx * 0.45;
        animGroup.add(vent);
    }
    ventGeo.dispose();

    // Chunky Domed Brass Rivets
    const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
    const rivetPosList = [
        [-dvW * 0.36, L.cuffBotY + 0.014 * S, L.rCuffBot * 0.98],
        [dvW * 0.36, L.cuffBotY + 0.014 * S, L.rCuffBot * 0.98],
        [-L.rCuffBot * 1.08, L.cuffBotY + 0.014 * S, 0],
        [L.rCuffBot * 1.08, L.cuffBotY + 0.014 * S, 0],
        [-kHalfW * 0.78, 0.118 * S, 0.068 * S],
        [kHalfW * 0.78, 0.118 * S, 0.068 * S]
    ];
    for (let rIdx = 0; rIdx < rivetPosList.length; rIdx++) {
        const riv = makeMesh(`gauntlet_rivet_${rIdx + 1}`, rivetGeo, matPlate);
        riv.position.set(rivetPosList[rIdx][0], rivetPosList[rIdx][1], rivetPosList[rIdx][2]);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // 5. Optional Knuckle Spikes & Side Impact Flanges (Structure Knob 1)
    if (hasKnuckleSpikes) {
        const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.018 * S, 0.056 * S, 4)));
        for (let k = 0; k < 4; k++) {
            const u = (k / 3) - 0.5;
            const spk = makeMesh(`gauntlet_knuckle_spike_${k + 1}`, spikeGeo, matPlate);
            spk.position.set(u * (L.knuckleW * 0.68), 0.162 * S - Math.abs(u) * 0.012 * S, 0.044 * S);
            spk.rotation.set(0.38, Math.PI * 0.25, -u * 0.20);
            animGroup.add(spk);
        }
        spikeGeo.dispose();

        const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.068 * S, 0.048 * S, 0.009 * S, 2, 2.5), 0.14);
        for (const sx of [-1, 1]) {
            const flg = makeMesh(`gauntlet_side_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matTrim);
            flg.position.set(sx * (kHalfW + 0.008 * S), 0.114 * S, 0.022 * S);
            flg.rotation.z = -sx * 0.22;
            animGroup.add(flg);
        }
        flangeGeo.dispose();
    }

    // 6. Optional Skinned Cuff War-Tassel (Structure Knob 2)
    if (hasCuffTassel) {
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 12);
        const cuffRing = makeMesh('gauntlet_cuff_ring', ringGeo, matTrim);
        cuffRing.position.set(0, L.cuffBotY - 0.014 * S, -L.rCuffBot * 0.88);
        cuffRing.rotation.y = Math.PI * 0.5;
        animGroup.add(cuffRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.cuffBotY - 0.020 * S, -L.rCuffBot * 0.88], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('gauntlet_cuff_tassel', [
            [0, 0, 0],
            [0.008 * S, -0.068 * S, -0.012 * S],
            [0.014 * S, -0.140 * S, -0.018 * S]
        ], [0.018 * S, 0.026 * S, 0.009 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 7. Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0.024 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_gauntlet_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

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