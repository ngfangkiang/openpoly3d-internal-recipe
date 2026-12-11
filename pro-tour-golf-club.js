// Asset: pro_tour_golf_club | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted chunky vinyl_chibi golf club with switchable Driver, Cavity-Back Iron, and Winged Mallet Putter heads.

export const meta = {
    id: 'pro_tour_golf_club',
    name: 'Pro Tour Golf Club',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['sports', 'golf', 'club', 'driver', 'iron', 'putter', 'handheld', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        clubType: { type: 'select', group: 'structure', default: 'driver', options: ['driver', 'iron', 'putter'] },
        finish: { type: 'select', group: 'style', default: 'tour_pro', options: ['tour_pro', 'classic_heritage', 'cyber_carbon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.84, min: 0.66, max: 1.02, step: 0.06 },
        hasWeightKit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tour Pro Driver', values: { clubType: 'driver', finish: 'tour_pro', accentColor: '', shaftLength: 0.84, hasWeightKit: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Heritage Mallet Putter', values: { clubType: 'putter', finish: 'classic_heritage', accentColor: '', shaftLength: 0.66, hasWeightKit: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Long-Drive Titanium', values: { clubType: 'driver', finish: 'tour_pro', accentColor: '#D4A24C', shaftLength: 1.02, hasWeightKit: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Cyber Night Driver', values: { clubType: 'driver', finish: 'cyber_carbon', accentColor: '#00E5FF', shaftLength: 0.88, hasWeightKit: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Forged 7-Iron', values: { clubType: 'iron', finish: 'classic_heritage', accentColor: '#FF9E2C', shaftLength: 0.78, hasWeightKit: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golf_ball_tee_set', 'pro_tour_golf_bag', 'golf_flagstick_cup', 'stylized_golf_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeLoftSurface,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
        makeFaceted, makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const clubType = pick(options.clubType, ['driver', 'iron', 'putter'], 'driver');
    const finish = pick(options.finish, ['tour_pro', 'classic_heritage', 'cyber_carbon'], 'tour_pro');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.66, 1.02, 0.84);
    const hasWeightKit = options.hasWeightKit !== undefined ? Boolean(options.hasWeightKit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ clubType, finish, accentColor, shaftLength, hasWeightKit, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: finish === 'cyber_carbon' ? 'epic' : 'legendary'
    });

    const PALETTES = {
        tour_pro: {
            metal: '#DCE4EC', dark: '#2E3440', carbon: '#363D4A', shaft: '#C2CCD6',
            grip: '#2B3038', gripWrap: '#48505C', accent: '#C93B4B', weight: '#D4A24C', glow: '#FF9E2C'
        },
        classic_heritage: {
            metal: '#D4B07A', dark: '#3A414A', carbon: '#6E4726', shaft: '#B8C4D0',
            grip: '#5A3A22', gripWrap: '#855834', accent: '#2E6F40', weight: '#D4A24C', glow: '#FF9E2C'
        },
        cyber_carbon: {
            metal: '#B8C4D0', dark: '#232832', carbon: '#2F3644', shaft: '#3D4656',
            grip: '#22262E', gripWrap: '#2F6FD6', accent: '#2F6FD6', weight: '#00E5FF', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[finish] || PALETTES.tour_pro;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripHalfLen: 0.145 * S,
        rGripBot: 0.0185 * S,
        rGripMid: 0.0165 * S,
        rGripTop: 0.0140 * S,
        shaftLen: shaftLength * S,
        rShaftBot: 0.0112 * S,
        rShaftTip: 0.0080 * S,
        rFerrule: 0.0128 * S,
        hoselY: (0.145 + shaftLength) * S,
        headY: (0.145 + shaftLength + 0.072) * S,
        rWeight: 0.0135 * S
    });

    const matMetal = makeMat('mat_golf_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matDark = makeMat('mat_golf_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matCarbon = makeMat('mat_golf_carbon', 'secondary_trim', {
        color: pal.carbon, roughness: 0.44, metalness: 0.18, microKind: finish === 'classic_heritage' ? 'wood' : 'carbon_weave'
    });
    const matShaft = makeMat('mat_golf_shaft', 'metal_hardware', {
        color: pal.shaft, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_golf_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.78, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matGripWrap = makeMat('mat_golf_wrap', 'cloth_accent', {
        color: pal.gripWrap, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matAccent = makeMat('mat_golf_accent', 'primary_surface', {
        color: pal.accent, roughness: 0.36, metalness: 0.28, hdrMetalness: 0.58
    });
    const matWeight = makeMat('mat_golf_weight', 'metal_hardware', {
        color: pal.weight, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGem = makeMat('mat_golf_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.tour_pro;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_golf_metal) matByName.mat_golf_metal.color.set(p.metal);
        if (matByName.mat_golf_dark) matByName.mat_golf_dark.color.set(p.dark);
        if (matByName.mat_golf_carbon) matByName.mat_golf_carbon.color.set(p.carbon);
        if (matByName.mat_golf_shaft) matByName.mat_golf_shaft.color.set(p.shaft);
        if (matByName.mat_golf_grip) matByName.mat_golf_grip.color.set(p.grip);
        if (matByName.mat_golf_wrap) matByName.mat_golf_wrap.color.set(p.gripWrap);
        if (matByName.mat_golf_accent) matByName.mat_golf_accent.color.set(p.accent);
        if (matByName.mat_golf_weight) matByName.mat_golf_weight.color.set(p.weight);
        if (matByName.mat_golf_core) {
            matByName.mat_golf_core.color.set(g);
            setDayEmissive(matByName.mat_golf_core, g, 0.30);
            setNightEmissive(matByName.mat_golf_core, g, 1.45);
        }
    });

    // --- 1. Ergonomic Golf Grip (Centered at [0, 0, 0]) ---
    const gripBotY = -L.gripHalfLen;
    const gripTopY = L.gripHalfLen;

    const gripGeo = makeLatheProfile([
        [0, gripBotY],
        [L.rGripBot * 0.96, gripBotY],
        [L.rGripBot, gripBotY + 0.015 * S],
        [L.rGripMid, 0],
        [L.rGripTop * 1.03, gripTopY - 0.020 * S],
        [L.rGripTop, gripTopY - 0.004 * S],
        [0, gripTopY]
    ], 18);
    const gripMesh = markNamedPart(makeMesh('golf_grip_core', gripGeo, matGrip));
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(
        (_y, t) => L.rGripBot + (L.rGripTop - L.rGripBot) * t,
        gripBotY + 0.020 * S, gripTopY - 0.022 * S,
        { turns: 7.0, samples: 44, thickness: 0.0030 * S, width: 0.016 * S, embed: 0.0012 * S, profile: 'strap' }
    );
    const wrapMesh = makeMesh('golf_grip_spiral_wrap', wrapGeo, matGripWrap);
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    const buttGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, gripBotY - 0.022 * S],
        [L.rGripBot * 1.02, gripBotY - 0.022 * S],
        [L.rGripBot * 1.18, gripBotY - 0.014 * S],
        [L.rGripBot * 1.18, gripBotY + 0.004 * S],
        [L.rGripBot * 1.04, gripBotY + 0.010 * S],
        [0, gripBotY + 0.010 * S]
    ], 18), 0.12);
    const buttCap = markNamedPart(makeMesh('golf_butt_cap', buttGeo, matDark));
    animGroup.add(buttCap);
    buttGeo.dispose();

    const buttDecalMat = makeCanvasDecal('mat_golf_butt_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.dark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.weight;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.accent;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.25, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PT', w * 0.5, h * 0.52, w * 0.42);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.30 });
    mountSurfaceDecal('golf_butt_medallion', buttCap, buttDecalMat, [L.rGripBot * 1.65, L.rGripBot * 1.65], {
        face: '-y', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const gripCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, gripTopY - 0.014 * S],
        [L.rGripTop * 1.14, gripTopY - 0.014 * S],
        [L.rGripTop * 1.16, gripTopY + 0.002 * S],
        [L.rShaftBot * 1.16, gripTopY + 0.012 * S],
        [0, gripTopY + 0.012 * S]
    ], 16), 0.12);
    animGroup.add(makeMesh('golf_grip_collar', gripCollarGeo, matAccent));
    gripCollarGeo.dispose();

    const buttRingGeo = makeLatheProfile([
        [0, gripBotY + 0.008 * S],
        [L.rGripBot * 1.12, gripBotY + 0.008 * S],
        [L.rGripBot * 1.12, gripBotY + 0.017 * S],
        [0, gripBotY + 0.017 * S]
    ], 16);
    animGroup.add(makeMesh('golf_butt_trim_ring', buttRingGeo, matAccent));
    buttRingGeo.dispose();

    const thumbGeo = makeRoundedBox(0.007 * S, 0.036 * S, 0.012 * S, 0.0025 * S, 2, 2.3);
    for (const [idx, ty] of [-0.075, -0.025, 0.025, 0.075].entries()) {
        const pad = makeMesh(`golf_grip_thumb_pad_${idx + 1}`, thumbGeo, matAccent);
        const rAtY = L.rGripBot + (L.rGripTop - L.rGripBot) * ((ty * S - gripBotY) / (gripTopY - gripBotY));
        pad.position.set(rAtY + 0.001 * S, ty * S, 0);
        animGroup.add(pad);
    }
    thumbGeo.dispose();

    // --- 2. Tapered Shaft, Graphics Band & Adjustable Hosel ---
    const shaftBotY = gripTopY - 0.010 * S;
    const shaftGeo = makeLatheProfile([
        [0, shaftBotY],
        [L.rShaftBot, shaftBotY],
        [L.rShaftBot * 0.94, shaftBotY + L.shaftLen * 0.30],
        [L.rShaftBot * 0.84, shaftBotY + L.shaftLen * 0.65],
        [L.rShaftTip, L.hoselY + 0.012 * S],
        [0, L.hoselY + 0.012 * S]
    ], 16);
    const shaftMesh = markNamedPart(makeMesh('golf_shaft_main', shaftGeo, matShaft));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const bandY0 = gripTopY + L.shaftLen * 0.22;
    const bandY1 = bandY0 + 0.115 * S;
    const rBand = L.rShaftBot * 0.94 + 0.0022 * S;
    const bandGeo = makeLatheProfile([
        [0, bandY0], [rBand, bandY0], [rBand, bandY1], [0, bandY1]
    ], 16);
    const shaftBand = makeMesh('golf_shaft_graphic_band', bandGeo, matCarbon);
    animGroup.add(shaftBand);
    bandGeo.dispose();

    const shaftRingGeo = makeLatheProfile([
        [0, -0.004 * S], [rBand + 0.0016 * S, -0.004 * S], [rBand + 0.0016 * S, 0.004 * S], [0, 0.004 * S]
    ], 16);
    for (const [idx, ry] of [bandY0 - 0.003 * S, bandY1 + 0.003 * S].entries()) {
        const ring = makeMesh(`golf_shaft_trim_ring_${idx + 1}`, shaftRingGeo, matWeight);
        ring.position.set(0, ry, 0);
        animGroup.add(ring);
    }
    shaftRingGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.hoselY - 0.056 * S],
        [L.rShaftTip * 1.18, L.hoselY - 0.056 * S],
        [L.rFerrule, L.hoselY - 0.004 * S],
        [L.rFerrule, L.hoselY + 0.008 * S],
        [0, L.hoselY + 0.008 * S]
    ], 16), 0.12);
    animGroup.add(markNamedPart(makeMesh('golf_hosel_ferrule', ferruleGeo, matDark)));
    ferruleGeo.dispose();

    const ferrStripeGeo = makeLatheProfile([
        [0, -0.0035 * S], [L.rFerrule * 1.04, -0.0035 * S], [L.rFerrule * 1.04, 0.0035 * S], [0, 0.0035 * S]
    ], 16);
    for (const [idx, dy] of [-0.018, -0.008].entries()) {
        const stripe = makeMesh(`golf_ferrule_stripe_${idx + 1}`, ferrStripeGeo, idx === 0 ? matAccent : matWeight);
        stripe.position.set(0, L.hoselY + dy * S, 0);
        animGroup.add(stripe);
    }
    ferrStripeGeo.dispose();

    const adapterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.hoselY - 0.004 * S],
        [L.rFerrule * 1.16, L.hoselY - 0.004 * S],
        [L.rFerrule * 1.24, L.hoselY + 0.010 * S],
        [L.rFerrule * 1.24, L.hoselY + 0.034 * S],
        [L.rFerrule * 1.08, L.hoselY + 0.044 * S],
        [0, L.hoselY + 0.044 * S]
    ], 16), 0.14);
    animGroup.add(markNamedPart(makeMesh('golf_hosel_adapter', adapterGeo, matMetal)));
    adapterGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(0.0042 * S, 0.0042 * S, 0.006 * S, 6);
    for (const sx of [-1, 1]) {
        const bolt = makeMesh(`golf_hosel_bolt_${sx > 0 ? 'f' : 'b'}`, boltGeo, matDark);
        bolt.rotation.z = Math.PI * 0.5;
        bolt.position.set(sx * (L.rFerrule * 1.22), L.hoselY + 0.022 * S, 0);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const hoselNeckGeo = makeTaperedTube([
        [0, L.hoselY + 0.022 * S, 0],
        [0, L.hoselY + 0.052 * S, 0.010 * S],
        [0, L.headY - 0.006 * S, 0.032 * S]
    ], [L.rFerrule * 1.08, L.rFerrule * 1.04, L.rFerrule * 1.00], 10, 12);
    animGroup.add(makeMesh('golf_hosel_neck', hoselNeckGeo, matMetal));
    hoselNeckGeo.dispose();

    // --- 3. Sculpted Clubhead (Driver / Forged Iron / Winged Mallet Putter) ---
    let headTipY = L.headY + 0.048 * S;
    let headTipZ = 0.175 * S;
    let headCenterZ = 0.090 * S;
    let headHalfX = 0.062 * S;
    let headHalfY = 0.052 * S;
    let headHalfZ = 0.096 * S;
    let corePos = [-0.056 * S, L.headY + 0.024 * S, 0.092 * S];

    const faceDecalMat = makeCanvasDecal('mat_golf_face_grooves', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.metal;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.dark;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        const lineCount = clubType === 'putter' ? 11 : 9;
        for (let i = 0; i < lineCount; i++) {
            const ly = h * (0.20 + (i / (lineCount - 1)) * 0.60);
            ctx2d.strokeStyle = i === Math.floor(lineCount / 2) ? pal.accent : pal.dark;
            ctx2d.lineWidth = i === Math.floor(lineCount / 2) ? 9 : 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.14, ly);
            ctx2d.lineTo(w * 0.86, ly);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = pal.weight;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, Math.min(w, h) * 0.16, 0, Math.PI * 2);
        ctx2d.stroke();
    }, { width: 512, height: 256, roughness: 0.26, metalness: 0.45 });

    if (clubType === 'driver') {
        const makeDriverSection = (frontX, rearX, topY, botY) => [
            [frontX, topY * 0.68],
            [frontX * 0.45, topY],
            [rearX * 0.35, topY * 0.94],
            [rearX * 0.86, topY * 0.54],
            [rearX, 0],
            [rearX * 0.88, botY * 0.58],
            [rearX * 0.30, botY * 0.96],
            [frontX * 0.45, botY],
            [frontX, botY * 0.70],
            [frontX * 1.04, 0]
        ];
        const driverStations = [
            { t: 0.00, profile: makeDriverSection(0.022 * S, -0.024 * S, 0.024 * S, -0.024 * S) },
            { t: 0.22, profile: makeDriverSection(0.044 * S, -0.056 * S, 0.042 * S, -0.038 * S) },
            { t: 0.55, profile: makeDriverSection(0.048 * S, -0.072 * S, 0.048 * S, -0.044 * S) },
            { t: 0.84, profile: makeDriverSection(0.044 * S, -0.058 * S, 0.042 * S, -0.038 * S) },
            { t: 1.00, profile: makeDriverSection(0.022 * S, -0.026 * S, 0.022 * S, -0.020 * S) }
        ];
        const driverGeo = bakeConvexEdgeHighlight(makeLoftSurface([
            [0, L.headY, 0.000],
            [0, L.headY, 0.048 * S],
            [0, L.headY, 0.100 * S],
            [0, L.headY, 0.152 * S],
            [0, L.headY, 0.188 * S]
        ], driverStations, {
            tubularSeg: 18, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
        }), 0.14);
        const driverBody = markNamedPart(makeMesh('golf_driver_head', driverGeo, matMetal));
        animGroup.add(driverBody);
        driverGeo.dispose();

        const faceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.068 * S, 0.126 * S, 0.008 * S, 2, 2.4), 0.12);
        const faceMesh = markNamedPart(makeMesh('golf_driver_face_insert', faceGeo, matDark));
        faceMesh.position.set(0.045 * S, L.headY, 0.098 * S);
        animGroup.add(faceMesh);
        faceGeo.dispose();

        mountSurfaceDecal('golf_driver_face_grooves', faceMesh, faceDecalMat, [0.114 * S, 0.058 * S], {
            face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const crownGeo = makeRoundedBox(0.082 * S, 0.016 * S, 0.124 * S, 0.007 * S, 2, 2.4);
        const crownMesh = markNamedPart(makeMesh('golf_driver_carbon_crown', crownGeo, matCarbon));
        crownMesh.position.set(-0.012 * S, L.headY + 0.042 * S, 0.100 * S);
        animGroup.add(crownMesh);
        crownGeo.dispose();

        const crownDecalMat = makeCanvasDecal('mat_golf_crown_align', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.fillStyle = pal.accent;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.80, h * 0.5);
            ctx2d.lineTo(w * 0.48, h * 0.24);
            ctx2d.lineTo(w * 0.56, h * 0.5);
            ctx2d.lineTo(w * 0.48, h * 0.76);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.fillStyle = pal.weight;
            ctx2d.fillRect(w * 0.20, h * 0.44, w * 0.28, h * 0.12);
        }, { width: 256, height: 256, roughness: 0.30, metalness: 0.20 });
        mountSurfaceDecal('golf_driver_crown_chevron', crownMesh, crownDecalMat, [0.062 * S, 0.062 * S], {
            face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const keelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.032 * S, -0.014 * S], [0.158 * S, -0.012 * S],
            [0.142 * S, 0.012 * S], [0.044 * S, 0.014 * S]
        ], 0.046 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.12);
        const keelMesh = makeMesh('golf_driver_sole_keel', keelGeo, matDark);
        keelMesh.position.set(-0.008 * S, L.headY - 0.040 * S, 0);
        animGroup.add(keelMesh);
        keelGeo.dispose();

        const rearBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.032 * S, 0.082 * S, 0.009 * S, 2, 2.4), 0.14);
        const rearBumper = makeMesh('golf_driver_rear_bumper', rearBumperGeo, matAccent);
        rearBumper.position.set(-0.064 * S, L.headY - 0.004 * S, 0.100 * S);
        animGroup.add(rearBumper);
        rearBumperGeo.dispose();

        const bezelGeo = makeRoundedBox(0.022 * S, 0.024 * S, 0.036 * S, 0.006 * S, 2, 2.4);
        const coreBezel = makeMesh('golf_driver_core_bezel', bezelGeo, matDark);
        coreBezel.position.set(-0.056 * S, L.headY + 0.020 * S, 0.100 * S);
        animGroup.add(coreBezel);
        bezelGeo.dispose();

        corePos = [-0.066 * S, L.headY + 0.020 * S, 0.100 * S];
        headTipY = L.headY + 0.052 * S;
        headTipZ = 0.188 * S;
        headCenterZ = 0.094 * S;
        headHalfX = 0.072 * S;
        headHalfY = 0.052 * S;
        headHalfZ = 0.096 * S;
    } else if (clubType === 'iron') {
        const ironGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.008 * S, -0.034 * S],
            [0.150 * S, -0.040 * S],
            [0.166 * S, 0.018 * S],
            [0.144 * S, 0.048 * S],
            [0.016 * S, 0.028 * S]
        ], 0.032 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.16);
        const ironBody = markNamedPart(makeMesh('golf_iron_blade', ironGeo, matMetal));
        ironBody.position.set(0, L.headY, 0);
        animGroup.add(ironBody);
        ironGeo.dispose();

        const cavityGeo = makeRecessedPanel(0.022 * S, 0.054 * S, 0.114 * S, 0.010 * S, 0.011 * S, 0.004 * S, { face: '-x' });
        const cavityMesh = markNamedPart(makeMesh('golf_iron_back_cavity', cavityGeo, matDark));
        cavityMesh.position.set(-0.014 * S, L.headY + 0.002 * S, 0.088 * S);
        animGroup.add(cavityMesh);
        cavityGeo.dispose();

        const badgeGeo = makeRoundedBox(0.012 * S, 0.034 * S, 0.082 * S, 0.004 * S, 2, 2.3);
        const badgeMesh = makeMesh('golf_iron_cavity_badge', badgeGeo, matAccent);
        badgeMesh.position.set(-0.018 * S, L.headY + 0.002 * S, 0.088 * S);
        animGroup.add(badgeMesh);
        badgeGeo.dispose();

        const ironNumMat = makeCanvasDecal('mat_golf_iron_num', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.accent;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.weight;
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 96px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('7 IRON', w * 0.5, h * 0.52, w * 0.78);
        }, { width: 256, height: 128, roughness: 0.30, metalness: 0.25 });
        mountSurfaceDecal('golf_iron_number_decal', badgeMesh, ironNumMat, [0.072 * S, 0.028 * S], {
            face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const soleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.020 * S, 0.132 * S, 0.006 * S, 2, 2.4), 0.12);
        const soleBar = makeMesh('golf_iron_tungsten_sole', soleGeo, matCarbon);
        soleBar.position.set(-0.002 * S, L.headY - 0.036 * S, 0.082 * S);
        animGroup.add(soleBar);
        soleGeo.dispose();

        const faceGeo = makeRoundedBox(0.012 * S, 0.058 * S, 0.124 * S, 0.005 * S, 2, 2.3);
        const faceMesh = markNamedPart(makeMesh('golf_iron_face_plate', faceGeo, matMetal));
        faceMesh.position.set(0.016 * S, L.headY + 0.002 * S, 0.088 * S);
        animGroup.add(faceMesh);
        faceGeo.dispose();

        mountSurfaceDecal('golf_iron_face_grooves', faceMesh, faceDecalMat, [0.112 * S, 0.050 * S], {
            face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const toeCapGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.016 * S, 8);
        const toeScrew = makeMesh('golf_iron_toe_screw', toeCapGeo, matWeight);
        toeScrew.rotation.x = Math.PI * 0.5;
        toeScrew.position.set(0, L.headY - 0.006 * S, 0.160 * S);
        animGroup.add(toeScrew);
        toeCapGeo.dispose();

        corePos = [-0.028 * S, L.headY + 0.024 * S, 0.128 * S];
        headTipY = L.headY + 0.048 * S;
        headTipZ = 0.168 * S;
        headCenterZ = 0.086 * S;
        headHalfX = 0.032 * S;
        headHalfY = 0.048 * S;
        headHalfZ = 0.086 * S;
    } else {
        const malletGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.010 * S, -0.024 * S],
            [0.156 * S, -0.024 * S],
            [0.164 * S, 0.024 * S],
            [0.004 * S, 0.024 * S]
        ], 0.048 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
        const malletBody = markNamedPart(makeMesh('golf_putter_mallet_body', malletGeo, matMetal));
        malletBody.position.set(0.004 * S, L.headY, 0);
        animGroup.add(malletBody);
        malletGeo.dispose();

        const fangGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.038 * S, 0.034 * S, 0.009 * S, 2, 2.4), 0.14);
        for (const [idx, fz] of [0.028 * S, 0.142 * S].entries()) {
            const fang = markNamedPart(makeMesh(`golf_putter_fang_${idx === 0 ? 'heel' : 'toe'}`, fangGeo, matDark));
            fang.position.set(-0.044 * S, L.headY, fz);
            animGroup.add(fang);
        }
        fangGeo.dispose();

        const bridgeGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.092 * S, 0.006 * S, 2, 2.3);
        const bridge = makeMesh('golf_putter_rear_bridge', bridgeGeo, matCarbon);
        bridge.position.set(-0.068 * S, L.headY - 0.008 * S, 0.085 * S);
        animGroup.add(bridge);
        bridgeGeo.dispose();

        const faceGeo = makeRoundedBox(0.014 * S, 0.038 * S, 0.132 * S, 0.005 * S, 2, 2.3);
        const faceMesh = markNamedPart(makeMesh('golf_putter_face_insert', faceGeo, matAccent));
        faceMesh.position.set(0.028 * S, L.headY, 0.085 * S);
        animGroup.add(faceMesh);
        faceGeo.dispose();

        mountSurfaceDecal('golf_putter_face_milling', faceMesh, faceDecalMat, [0.122 * S, 0.032 * S], {
            face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const alignGeo = makeRoundedBox(0.056 * S, 0.010 * S, 0.054 * S, 0.003 * S, 2, 2.3);
        const alignDeck = makeMesh('golf_putter_align_deck', alignGeo, matCarbon);
        alignDeck.position.set(-0.016 * S, L.headY + 0.024 * S, 0.085 * S);
        animGroup.add(alignDeck);
        alignGeo.dispose();

        const alignMat = makeCanvasDecal('mat_golf_putter_sight', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.carbon;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.fillRect(w * 0.12, h * 0.44, w * 0.76, h * 0.12);
            ctx2d.fillStyle = pal.accent;
            ctx2d.fillRect(w * 0.12, h * 0.24, w * 0.76, h * 0.07);
            ctx2d.fillRect(w * 0.12, h * 0.69, w * 0.76, h * 0.07);
        }, { width: 256, height: 256, roughness: 0.34, metalness: 0.15 });
        mountSurfaceDecal('golf_putter_sightline', alignDeck, alignMat, [0.048 * S, 0.046 * S], {
            face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        corePos = [-0.044 * S, L.headY + 0.010 * S, 0.085 * S];
        headTipY = L.headY + 0.032 * S;
        headTipZ = 0.166 * S;
        headCenterZ = 0.085 * S;
        headHalfX = 0.062 * S;
        headHalfY = 0.032 * S;
        headHalfZ = 0.085 * S;
    }

    // --- 4. Core Pivot Energy Emblem ---
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, corePos, {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
    corePivot.add(makeMesh('golf_core_emblem', gemGeo, matGem, false));
    gemGeo.dispose();

    // --- 5. Optional Weight Kit & Skinned Tour Bag-Tag Lanyard ---
    if (hasWeightKit) {
        const puckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.008 * S], [L.rWeight * 0.85, -0.008 * S],
            [L.rWeight, -0.004 * S], [L.rWeight, 0.005 * S],
            [L.rWeight * 0.80, 0.008 * S], [0, 0.008 * S]
        ], 14), 0.12);

        if (clubType === 'driver') {
            const trackGeo = makeRoundedBox(0.022 * S, 0.012 * S, 0.094 * S, 0.004 * S, 2, 2.3);
            const track = makeMesh('golf_sole_weight_track', trackGeo, matCarbon);
            track.position.set(0.010 * S, L.headY - 0.045 * S, 0.098 * S);
            animGroup.add(track);
            trackGeo.dispose();

            for (const [idx, wz] of [0.062 * S, 0.132 * S].entries()) {
                const puck = makeMesh(`golf_sole_weight_pod_${idx + 1}`, puckGeo, matWeight);
                puck.position.set(0.010 * S, L.headY - 0.049 * S, wz);
                animGroup.add(puck);
            }
        } else if (clubType === 'iron') {
            for (const [idx, wz] of [0.042 * S, 0.128 * S].entries()) {
                const puck = makeMesh(`golf_iron_weight_pod_${idx + 1}`, puckGeo, matWeight);
                puck.position.set(-0.004 * S, L.headY - 0.042 * S, wz);
                animGroup.add(puck);
            }
        } else {
            for (const [idx, wz] of [0.028 * S, 0.142 * S].entries()) {
                const puck = makeMesh(`golf_putter_weight_pod_${idx + 1}`, puckGeo, matWeight);
                puck.rotation.z = Math.PI * 0.5;
                puck.position.set(-0.084 * S, L.headY, wz);
                animGroup.add(puck);
            }
        }
        puckGeo.dispose();

        const balCollarGeo = makeLatheProfile([
            [0, gripTopY + 0.012 * S],
            [L.rShaftBot * 1.28, gripTopY + 0.012 * S],
            [L.rShaftBot * 1.28, gripTopY + 0.032 * S],
            [0, gripTopY + 0.032 * S]
        ], 16);
        animGroup.add(makeMesh('golf_counterbalance_collar', balCollarGeo, matWeight));
        balCollarGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
        const lanyardRing = makeMesh('golf_butt_lanyard_ring', ringGeo, matMetal);
        lanyardRing.position.set(0, gripBotY - 0.028 * S, 0);
        animGroup.add(lanyardRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripBotY - 0.034 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('golf_tour_lanyard', [
            [0, 0, 0], [0.006 * S, -0.062 * S, -0.008 * S], [0.012 * S, -0.128 * S, -0.014 * S]
        ], [0.012 * S, 0.018 * S, 0.008 * S], matAccent, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // --- 6. Sockets & Analytical Colliders ---
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, headTipY, headTipZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_golf_club_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addCollider({
        name: 'col_golf_club_head', type: 'box', parentNode: animGroup,
        center: [0, L.headY, headCenterZ],
        halfExtents: [headHalfX, headHalfY, headHalfZ],
        layer: 'equipment'
    });

    if (roleProfile.enableEnergyCore && clubType === 'driver') {
        const tipAccentGeo = makeRoundedBox(0.014 * S, 0.016 * S, 0.022 * S, 0.004 * S, 2, 2.3);
        const toeAccent = makeMesh('golf_driver_toe_accent', tipAccentGeo, matWeight);
        toeAccent.position.set(-0.004 * S, L.headY, 0.178 * S);
        animGroup.add(toeAccent);
        tipAccentGeo.dispose();
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}