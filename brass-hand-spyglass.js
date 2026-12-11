// Asset: brass_hand_spyglass | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'brass_hand_spyglass',
    name: 'Brass Hand Spyglass',
    pack: 'detective_mystery_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'telescoping_optic', 'handheld_tool'],
    sceneTags: ['spyglass', 'telescope', 'brass', 'nautical', 'detective', 'explorer', 'optical', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'aged_brass', options: ['aged_brass', 'polished_gold', 'verdigris_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extensionRatio: { type: 'number', group: 'proportion', default: 0.75, min: 0.05, max: 1.0, step: 0.05 },
        hasCompassAndCap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Explorer Spyglass', values: { finish: 'aged_brass', accentColor: '', extensionRatio: 0.75, hasCompassAndCap: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Collapsed Pocket Glass', values: { finish: 'aged_brass', accentColor: '', extensionRatio: 0.05, hasCompassAndCap: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Captain Grand Spyglass', values: { finish: 'polished_gold', accentColor: '#2F6FD6', extensionRatio: 1.0, hasCompassAndCap: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night Navigator Optic', values: { finish: 'verdigris_bronze', accentColor: '#00E5FF', extensionRatio: 0.80, hasCompassAndCap: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Field Brass Tube', values: { finish: 'polished_gold', accentColor: '#C93B4B', extensionRatio: 0.55, hasCompassAndCap: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['nautical_brass_compass', 'captains_chart_scroll', 'detective_magnifying_glass', 'brass_ship_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        mountPivotAtLocal, makeOffsetGroup, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['aged_brass', 'polished_gold', 'verdigris_bronze'], 'aged_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extensionRatio = clamp(options.extensionRatio, 0.05, 1.0, 0.75);
    const hasCompassAndCap = options.hasCompassAndCap !== undefined ? Boolean(options.hasCompassAndCap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ finish, accentColor, extensionRatio, hasCompassAndCap, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'rare'
    });

    const PALETTES = {
        aged_brass: { brass: '#D4A24C', brassDark: '#8C6226', leather: '#5A3A22', reticle: '#FF9E2C', dialBg: '#F4E8CE' },
        polished_gold: { brass: '#E6BC5A', brassDark: '#9E7328', leather: '#6B3426', reticle: '#FFD166', dialBg: '#FFF6E5' },
        verdigris_bronze: { brass: '#B68A4A', brassDark: '#4D6B62', leather: '#47362A', reticle: '#00E5FF', dialBg: '#E4EFEA' }
    };
    const pal = PALETTES[finish] || PALETTES.aged_brass;
    const reticleHex = resolveHex(accentColor, pal.reticle);
    const leatherHex = accentColor ? resolveHex(accentColor, pal.leather) : pal.leather;

    const L = strictLayout({
        S,
        rOuter: 0.044 * S,
        rLeather: 0.047 * S,
        rCollar: 0.052 * S,
        outerHalfZ: 0.102 * S,
        rMid: 0.036 * S,
        rMidCollar: 0.042 * S,
        midStroke: 0.112 * S,
        rFront: 0.029 * S,
        rObj: 0.050 * S,
        objFrontZ: 0.194 * S,
        frontStroke: 0.102 * S,
        rEyeCup: 0.034 * S,
        rEyeGlass: 0.019 * S,
        eyeRearZ: -0.168 * S,
        rCompass: 0.024 * S,
        capOpenRad: -1.88
    });

    const matBrass = makeMat('mat_spyglass_brass', 'primary_surface', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', weathering: 'subtle', aoAxis: 'radial_y'
    });
    const matBrassDark = makeMat('mat_spyglass_brass_dark', 'metal_hardware', {
        color: pal.brassDark, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
        microKind: 'knurled_grip', weathering: 'subtle', aoAxis: 'radial_y'
    });
    const matLeather = makeMat('mat_spyglass_leather', 'secondary_trim', {
        color: leatherHex, roughness: 0.76, metalness: 0.02,
        microKind: 'leather', aoMode: 'warm', aoAxis: 'radial_y'
    });
    const matBaffle = makeMat('mat_spyglass_baffle', 'cloth_accent', {
        color: '#252930', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_spyglass_glass', 'glass_clear', {
        color: '#AEE4FF', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.40, side: THREE.FrontSide, depthWrite: false
    });
    const matReticle = makeMat('mat_spyglass_reticle', 'emissive_core', {
        color: reticleHex, roughness: 0.16, metalness: 0.12,
        emissive: reticleHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: reticleHex, dayEmissiveIntensity: 0.22,
        nightEmissive: reticleHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalPlateMat = makeCanvasDecal('decal_spyglass_plate', (ctx, w, h) => {
        ctx.fillStyle = pal.brass;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#4A3416';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#3B2810';
        ctx.font = 'bold 26px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ROYAL OPTICS', w * 0.5, h * 0.40, w * 0.80);
        ctx.font = 'bold 18px serif';
        ctx.fillText('NO. 1842 · LONDON', w * 0.5, h * 0.68, w * 0.78);
    }, { width: 256, height: 128, roughness: 0.30, metalness: 0.48, transparent: false });

    const decalCapCompassMat = makeCanvasDecal('decal_cap_compass', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'maritime_compass', {
            bgColor: pal.brassDark, primaryColor: pal.brass, accentColor: '#FFF6E5'
        });
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.46 });

    const decalSideDialMat = makeCanvasDecal('decal_side_dial', (ctx, w, h) => {
        ctx.fillStyle = pal.dialBg;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3A414A';
        ctx.lineWidth = 5;
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i * Math.PI) / 6;
            ctx.beginPath();
            ctx.moveTo(w * 0.5 + Math.cos(a) * w * 0.36, h * 0.5 + Math.sin(a) * h * 0.36);
            ctx.lineTo(w * 0.5 + Math.cos(a) * w * 0.44, h * 0.5 + Math.sin(a) * h * 0.44);
            ctx.stroke();
        }
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.14);
        ctx.lineTo(w * 0.58, h * 0.50);
        ctx.lineTo(w * 0.42, h * 0.50);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#2E333B';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.86);
        ctx.lineTo(w * 0.58, h * 0.50);
        ctx.lineTo(w * 0.42, h * 0.50);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#2E333B';
        ctx.font = 'bold 24px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('N', w * 0.5, h * 0.10, w * 0.25);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.12,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: reticleHex, nightEmissiveIntensity: 0.72, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.aged_brass;
        const glow = rHex(applied.accentColor, p.reticle);
        const lth = applied.accentColor ? rHex(applied.accentColor, p.leather) : p.leather;
        if (matByName.mat_spyglass_brass) matByName.mat_spyglass_brass.color.set(p.brass);
        if (matByName.mat_spyglass_brass_dark) matByName.mat_spyglass_brass_dark.color.set(p.brassDark);
        if (matByName.mat_spyglass_leather) matByName.mat_spyglass_leather.color.set(lth);
        if (matByName.mat_spyglass_reticle) {
            matByName.mat_spyglass_reticle.color.set(glow);
            setDayEmissive(matByName.mat_spyglass_reticle, glow, 0.22);
            setNightEmissive(matByName.mat_spyglass_reticle, glow, 1.35);
        }
        if (matByName.decal_side_dial) {
            setNightEmissive(matByName.decal_side_dial, glow, 0.72);
        }
    });

    // ---- 1. Main Outer Barrel & Leather Grip (Stationary Core) ----
    const barrelCoreGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.outerHalfZ - 0.008 * S], [L.rOuter * 0.92, -L.outerHalfZ - 0.008 * S],
        [L.rOuter, -L.outerHalfZ], [L.rOuter, L.outerHalfZ],
        [L.rOuter * 0.86, L.outerHalfZ + 0.006 * S], [0, L.outerHalfZ + 0.006 * S]
    ], 20));
    const barrelCoreMesh = markNamedPart(makeMesh('spyglass_main_barrel', barrelCoreGeo, matBrass));
    barrelCoreMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(barrelCoreMesh);
    barrelCoreGeo.dispose();

    const leatherGeo = makeLatheProfile([
        [L.rOuter * 0.96, -L.outerHalfZ + 0.018 * S], [L.rLeather, -L.outerHalfZ + 0.024 * S],
        [L.rLeather * 1.015, 0], [L.rLeather, L.outerHalfZ - 0.024 * S],
        [L.rOuter * 0.96, L.outerHalfZ - 0.018 * S]
    ], 22);
    const leatherMesh = markNamedPart(makeMesh('spyglass_leather_grip', leatherGeo, matLeather));
    leatherMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(leatherMesh);
    leatherGeo.dispose();

    for (const [tag, zCenter] of [['rear', -L.outerHalfZ + 0.006 * S], ['front', L.outerHalfZ - 0.006 * S]]) {
        const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rOuter * 0.94, zCenter - 0.016 * S], [L.rCollar, zCenter - 0.012 * S],
            [L.rCollar * 1.03, zCenter], [L.rCollar, zCenter + 0.012 * S],
            [L.rOuter * 0.94, zCenter + 0.016 * S]
        ], 20));
        const collarMesh = makeMesh(`spyglass_barrel_collar_${tag}`, collarGeo, matBrassDark);
        collarMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(collarMesh);
        collarGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const rv = makeMesh(`spyglass_rivet_${tag}_${i + 1}`, rivetGeo, matBrass);
            rv.position.set(Math.cos(ang) * (L.rCollar * 0.99), Math.sin(ang) * (L.rCollar * 0.99), zCenter);
            animGroup.add(rv);
        }
        rivetGeo.dispose();
    }

    const plateGeo = makeRoundedBox(0.036 * S, 0.010 * S, 0.072 * S, 0.003 * S, 2, 2.5);
    const plateMesh = markNamedPart(makeMesh('spyglass_makers_plate', plateGeo, matBrass));
    plateMesh.position.set(0, L.rLeather + 0.001 * S, 0);
    animGroup.add(plateMesh);
    plateGeo.dispose();
    mountSurfaceDecal('spyglass_makers_decal', plateMesh, decalPlateMat, [0.030 * S, 0.062 * S], {
        face: '+y', surfaceOffset: 0.0045, rollDeg: 90, parent: animGroup
    });

    // ---- 2. Rear Eyepiece Assembly (-Z) ----
    const eyeNeckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.eyeRearZ + 0.022 * S], [L.rEyeCup * 0.78, L.eyeRearZ + 0.022 * S],
        [L.rEyeCup * 0.84, -L.outerHalfZ - 0.028 * S], [L.rOuter * 0.94, -L.outerHalfZ - 0.004 * S],
        [0, -L.outerHalfZ - 0.004 * S]
    ], 18));
    const eyeNeckMesh = markNamedPart(makeMesh('spyglass_eyepiece_neck', eyeNeckGeo, matBrass));
    eyeNeckMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(eyeNeckMesh);
    eyeNeckGeo.dispose();

    const focusRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rEyeCup * 0.76, -L.outerHalfZ - 0.038 * S], [L.rEyeCup * 1.06, -L.outerHalfZ - 0.034 * S],
        [L.rEyeCup * 1.06, -L.outerHalfZ - 0.016 * S], [L.rEyeCup * 0.76, -L.outerHalfZ - 0.012 * S]
    ], 18));
    const focusRingMesh = makeMesh('spyglass_focus_ring', focusRingGeo, matBrassDark);
    focusRingMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(focusRingMesh);
    focusRingGeo.dispose();

    const eyeCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rEyeGlass * 0.95, L.eyeRearZ], [L.rEyeCup, L.eyeRearZ + 0.004 * S],
        [L.rEyeCup * 0.98, L.eyeRearZ + 0.024 * S], [L.rEyeCup * 0.76, L.eyeRearZ + 0.028 * S],
        [L.rEyeGlass * 0.92, L.eyeRearZ + 0.014 * S], [L.rEyeGlass * 0.92, L.eyeRearZ]
    ], 18));
    const eyeCupMesh = markNamedPart(makeMesh('spyglass_eyecup', eyeCupGeo, matBaffle));
    eyeCupMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(eyeCupMesh);
    eyeCupGeo.dispose();

    const eyeBaffleGeo = makeLatheProfile([
        [0, L.eyeRearZ + 0.014 * S], [L.rEyeGlass * 0.94, L.eyeRearZ + 0.014 * S],
        [L.rEyeGlass * 0.94, L.eyeRearZ + 0.022 * S], [0, L.eyeRearZ + 0.022 * S]
    ], 14);
    const eyeBaffleMesh = makeMesh('spyglass_eyepiece_baffle', eyeBaffleGeo, matBaffle);
    eyeBaffleMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(eyeBaffleMesh);
    eyeBaffleGeo.dispose();

    const eyeGlassGeo = makeLatheProfile([
        [0, L.eyeRearZ + 0.008 * S], [L.rEyeGlass, L.eyeRearZ + 0.010 * S],
        [L.rEyeGlass, L.eyeRearZ + 0.013 * S], [0, L.eyeRearZ + 0.012 * S]
    ], 16);
    const eyeGlassMesh = makeMesh('spyglass_eyepiece_lens', eyeGlassGeo, matGlass, false);
    eyeGlassMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(eyeGlassMesh);
    eyeGlassGeo.dispose();

    const shutterTabGeo = makeRoundedBox(0.012 * S, 0.018 * S, 0.008 * S, 0.003 * S, 2, 2.4);
    const shutterTabMesh = makeMesh('spyglass_shutter_tab', shutterTabGeo, matBrass);
    shutterTabMesh.position.set(L.rEyeCup * 0.92, 0.010 * S, L.eyeRearZ + 0.014 * S);
    animGroup.add(shutterTabMesh);
    shutterTabGeo.dispose();

    // ---- 3. Telescoping Mid Draw Tube (Prismatic Slide +Z) ----
    const tubeMidPivot = mountPivotAtLocal('tube_mid_pivot', animGroup, [0, 0, 0], {
        role: 'telescope_slide_mid', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.midStroke] }, defaultOpenRatio: extensionRatio
    });
    const tubeMidOffset = makeOffsetGroup(tubeMidPivot, 'tube_mid_offset', {
        rot: [0, 0, 0], pos: [0, 0, extensionRatio * L.midStroke]
    });

    const midTubeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.042 * S], [L.rMid, -0.042 * S], [L.rMid, 0.114 * S], [0, 0.114 * S]
    ], 20));
    const midTubeMesh = markNamedPart(makeMesh('spyglass_mid_tube', midTubeGeo, matBrass));
    midTubeMesh.rotation.x = Math.PI * 0.5;
    tubeMidOffset.add(midTubeMesh);
    midTubeGeo.dispose();

    const midCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rMid * 0.96, 0.098 * S], [L.rMidCollar, 0.102 * S],
        [L.rMidCollar, 0.118 * S], [L.rMid * 0.96, 0.120 * S]
    ], 20));
    const midCollarMesh = makeMesh('spyglass_mid_collar', midCollarGeo, matBrassDark);
    midCollarMesh.rotation.x = Math.PI * 0.5;
    tubeMidOffset.add(midCollarMesh);
    midCollarGeo.dispose();

    const midBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rMid * 0.97, 0.040 * S], [L.rMid * 1.06, 0.043 * S],
        [L.rMid * 1.06, 0.052 * S], [L.rMid * 0.97, 0.055 * S]
    ], 18));
    const midBandMesh = makeMesh('spyglass_mid_accent_band', midBandGeo, matBrassDark);
    midBandMesh.rotation.x = Math.PI * 0.5;
    tubeMidOffset.add(midBandMesh);
    midBandGeo.dispose();

    // ---- 4. Telescoping Front Tube & Objective Bell (Nested Prismatic Slide +Z) ----
    const tubeFrontPivot = mountPivotAtLocal('tube_front_pivot', tubeMidOffset, [0, 0, 0], {
        role: 'telescope_slide_front', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.frontStroke] }, defaultOpenRatio: extensionRatio
    });
    const tubeFrontOffset = makeOffsetGroup(tubeFrontPivot, 'tube_front_offset', {
        rot: [0, 0, 0], pos: [0, 0, extensionRatio * L.frontStroke]
    });

    const frontTubeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S], [L.rFront, -0.012 * S], [L.rFront, 0.124 * S], [0, 0.124 * S]
    ], 20));
    const frontTubeMesh = markNamedPart(makeMesh('spyglass_front_tube', frontTubeGeo, matBrass));
    frontTubeMesh.rotation.x = Math.PI * 0.5;
    tubeFrontOffset.add(frontTubeMesh);
    frontTubeGeo.dispose();

    const objBellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.118 * S], [L.rFront * 0.96, 0.118 * S],
        [L.rObj * 0.88, 0.140 * S], [L.rObj, 0.168 * S],
        [L.rObj * 1.04, L.objFrontZ - 0.008 * S], [L.rObj * 1.02, L.objFrontZ],
        [L.rObj * 0.84, L.objFrontZ], [L.rObj * 0.82, 0.172 * S], [0, 0.172 * S]
    ], 22));
    const objBellMesh = markNamedPart(makeMesh('spyglass_objective_bell', objBellGeo, matBrass));
    objBellMesh.rotation.x = Math.PI * 0.5;
    tubeFrontOffset.add(objBellMesh);
    objBellGeo.dispose();

    const objTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rObj * 0.98, 0.162 * S], [L.rObj * 1.09, 0.166 * S],
        [L.rObj * 1.09, 0.180 * S], [L.rObj * 0.98, 0.184 * S]
    ], 22));
    const objTrimMesh = makeMesh('spyglass_objective_collar', objTrimGeo, matBrassDark);
    objTrimMesh.rotation.x = Math.PI * 0.5;
    tubeFrontOffset.add(objTrimMesh);
    objTrimGeo.dispose();

    const objBaffleGeo = makeLatheProfile([
        [0, 0.168 * S], [L.rObj * 0.81, 0.168 * S],
        [L.rObj * 0.81, 0.175 * S], [0, 0.175 * S]
    ], 18);
    const objBaffleMesh = makeMesh('spyglass_objective_baffle', objBaffleGeo, matBaffle);
    objBaffleMesh.rotation.x = Math.PI * 0.5;
    tubeFrontOffset.add(objBaffleMesh);
    objBaffleGeo.dispose();

    const reticleRingGeo = makeLatheProfile([
        [L.rObj * 0.64, 0.175 * S], [L.rObj * 0.76, 0.175 * S],
        [L.rObj * 0.76, 0.179 * S], [L.rObj * 0.64, 0.179 * S]
    ], 20);
    const reticleRingMesh = markNamedPart(makeMesh('spyglass_reticle_ring', reticleRingGeo, matReticle, false));
    reticleRingMesh.rotation.x = Math.PI * 0.5;
    tubeFrontOffset.add(reticleRingMesh);
    reticleRingGeo.dispose();

    const objGlassGeo = makeLatheProfile([
        [0, 0.180 * S], [L.rObj * 0.82, 0.179 * S],
        [L.rObj * 0.82, 0.184 * S], [0, 0.191 * S]
    ], 20);
    const objGlassMesh = markNamedPart(makeMesh('spyglass_objective_lens', objGlassGeo, matGlass, false));
    objGlassMesh.rotation.x = Math.PI * 0.5;
    tubeFrontOffset.add(objGlassMesh);
    objGlassGeo.dispose();

    // ---- 5. Optional Hinged Objective Cap, Side Compass Pod & Lanyard ----
    if (hasCompassAndCap) {
        const hingeBaseGeo = makeRoundedBox(0.022 * S, 0.016 * S, 0.018 * S, 0.004 * S, 2, 2.4);
        const hingeBaseMesh = makeMesh('spyglass_cap_hinge_base', hingeBaseGeo, matBrassDark);
        hingeBaseMesh.position.set(0, L.rObj + 0.002 * S, L.objFrontZ - 0.010 * S);
        tubeFrontOffset.add(hingeBaseMesh);
        hingeBaseGeo.dispose();

        const lensCapPivot = mountPivotAtLocal('lens_cap_pivot', tubeFrontOffset, [0, L.rObj + 0.006 * S, L.objFrontZ - 0.004 * S], {
            role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-135, 0] }, defaultOpenRatio: 0.78
        });
        const lensCapOffset = makeOffsetGroup(lensCapPivot, 'lens_cap_offset', {
            rot: [L.capOpenRad, 0, 0], pos: [0, 0, 0]
        });

        const capArmGeo = makeRoundedBox(0.016 * S, 0.024 * S, 0.010 * S, 0.003 * S, 2, 2.4);
        const capArmMesh = makeMesh('spyglass_cap_hinge_arm', capArmGeo, matBrassDark);
        capArmMesh.position.set(0, -0.010 * S, 0.004 * S);
        lensCapOffset.add(capArmMesh);
        capArmGeo.dispose();

        const capLidGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rObj * 0.96, 0], [L.rObj * 1.04, 0.006 * S],
            [L.rObj * 1.02, 0.014 * S], [L.rObj * 0.88, 0.016 * S], [0, 0.016 * S]
        ], 20));
        const capLidMesh = markNamedPart(makeMesh('spyglass_lens_cap', capLidGeo, matBrass));
        capLidMesh.rotation.x = Math.PI * 0.5;
        capLidMesh.position.set(0, -(L.rObj + 0.006 * S), 0.002 * S);
        lensCapOffset.add(capLidMesh);
        capLidGeo.dispose();

        mountSurfaceDecal('spyglass_cap_medallion', capLidMesh, decalCapCompassMat, [L.rObj * 1.56, L.rObj * 1.56], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: lensCapOffset
        });

        // Asymmetric Side Mariner's Compass Pod (+X flank of main barrel)
        const podBracketGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.036 * S, 0.005 * S, 2, 2.4);
        const podBracketMesh = makeMesh('spyglass_compass_bracket', podBracketGeo, matBrassDark);
        podBracketMesh.position.set(L.rLeather + 0.008 * S, 0.006 * S, 0.010 * S);
        animGroup.add(podBracketMesh);
        podBracketGeo.dispose();

        const podBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCompass, 0], [L.rCompass * 1.08, 0.008 * S],
            [L.rCompass * 1.04, 0.018 * S], [L.rCompass * 0.88, 0.018 * S],
            [L.rCompass * 0.88, 0.012 * S], [0, 0.012 * S]
        ], 18));
        const podBezelMesh = markNamedPart(makeMesh('spyglass_side_compass', podBezelGeo, matBrass));
        podBezelMesh.position.set(L.rLeather + 0.018 * S, 0.014 * S, 0.010 * S);
        animGroup.add(podBezelMesh);
        podBezelGeo.dispose();

        mountSurfaceDecal('spyglass_side_compass_dial', podBezelMesh, decalSideDialMat, [L.rCompass * 1.66, L.rCompass * 1.66], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
        });

        const podGlassGeo = makeLatheProfile([
            [0, 0.015 * S], [L.rCompass * 0.88, 0.015 * S],
            [L.rCompass * 0.88, 0.018 * S], [0, 0.021 * S]
        ], 16);
        const podGlassMesh = makeMesh('spyglass_compass_glass', podGlassGeo, matGlass, false);
        podGlassMesh.position.set(L.rLeather + 0.018 * S, 0.014 * S, 0.010 * S);
        animGroup.add(podGlassMesh);
        podGlassGeo.dispose();

        // Rear Lanyard Bail & Curved Leather Wrist Strap (-X flank near rear collar)
        const bailGeo = makeRoundedBox(0.018 * S, 0.016 * S, 0.016 * S, 0.004 * S, 2, 2.4);
        const bailMesh = makeMesh('spyglass_lanyard_bail', bailGeo, matBrassDark);
        bailMesh.position.set(-L.rCollar - 0.002 * S, -0.008 * S, -L.outerHalfZ + 0.006 * S);
        animGroup.add(bailMesh);
        bailGeo.dispose();

        const strapPts = [
            [-L.rCollar - 0.002 * S, -0.008 * S, -L.outerHalfZ + 0.006 * S],
            [-L.rCollar - 0.030 * S, -0.022 * S, -L.outerHalfZ - 0.020 * S],
            [-L.rCollar - 0.044 * S, -0.032 * S, -L.outerHalfZ - 0.068 * S],
            [-L.rCollar - 0.016 * S, -0.034 * S, -L.outerHalfZ - 0.098 * S],
            [-L.rCollar + 0.014 * S, -0.026 * S, -L.outerHalfZ - 0.072 * S],
            [-L.rCollar - 0.002 * S, -0.010 * S, -L.outerHalfZ + 0.002 * S]
        ];
        const strapGeo = makeTaperedTube(strapPts, 0.0065 * S, 18, 6, { profile: 'strap', aspect: 1.6 });
        const strapMesh = markNamedPart(makeMesh('spyglass_wrist_strap', strapGeo, matLeather));
        animGroup.add(strapMesh);
        strapGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, 0, 0.04 * S], [0, 0, 0], { provides: 'pickup' });
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'tool' });
    addAutoCollider(animGroup, { name: 'col_spyglass_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}