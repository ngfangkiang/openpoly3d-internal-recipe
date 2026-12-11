// Asset: signal_flare_stick | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'signal_flare_stick',
    name: 'Signal Flare Stick',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_signal', 'emergency_light'],
    sceneTags: ['flare', 'signal', 'rescue', 'survival', 'emergency', 'consumable', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rescue_red', options: ['rescue_red', 'hazard_amber', 'arctic_cyan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stickHeight: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.56, step: 0.04 },
        hasTripodClip: { type: 'boolean', group: 'structure', default: true },
        isIgnited: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ignited Rescue Flare', values: { colorway: 'rescue_red', accentColor: '', stickHeight: 0.44, hasTripodClip: true, isIgnited: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Mini Flare', values: { colorway: 'hazard_amber', accentColor: '', stickHeight: 0.34, hasTripodClip: false, isIgnited: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Heavy Beacon Flare', values: { colorway: 'rescue_red', accentColor: '', stickHeight: 0.56, hasTripodClip: true, isIgnited: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night Distress Signal', values: { colorway: 'arctic_cyan', accentColor: '#00E5FF', stickHeight: 0.46, hasTripodClip: true, isIgnited: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sealed Striker Tube', values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', stickHeight: 0.44, hasTripodClip: true, isIgnited: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['emergency_medkit_case', 'tactical_survival_lantern', 'rescue_radio_handset', 'smoke_grenade_canister'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        mountPivotAtLocal, makeBonePivot, makeSkinnedTube, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rescue_red', 'hazard_amber', 'arctic_cyan'], 'rescue_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stickHeight = clamp(options.stickHeight, 0.34, 0.56, 0.44);
    const hasTripodClip = options.hasTripodClip !== undefined ? Boolean(options.hasTripodClip) : true;
    const isIgnited = options.isIgnited !== undefined ? Boolean(options.isIgnited) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, stickHeight, hasTripodClip, isIgnited, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        rescue_red: { body: '#C93B4B', glow: '#FF3B5C', halo: '#FF7A59', cord: '#FF9E2C', labelStripe: '#FFD166' },
        hazard_amber: { body: '#D97B29', glow: '#FF9E2C', halo: '#FFD166', cord: '#E2C285', labelStripe: '#2B3038' },
        arctic_cyan: { body: '#2F6FD6', glow: '#00E5FF', halo: '#7DF3FF', cord: '#EEF5FB', labelStripe: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.rescue_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bodyH = stickHeight * S;
    const baseH = 0.046 * S;
    const gripY1 = Math.max(baseH + 0.068 * S, bodyH * 0.38);
    const collarY = bodyH - 0.058 * S;

    const L = strictLayout({
        S,
        bodyH,
        baseH,
        rBase: 0.056 * S,
        rBody: 0.046 * S,
        rGrip: 0.052 * S,
        gripY0: baseH,
        gripY1,
        labelY0: gripY1 + 0.012 * S,
        labelY1: collarY - 0.012 * S,
        collarY,
        nozzleH: 0.058 * S,
        rNozzle: 0.042 * S,
        topY: bodyH,
        capH: 0.074 * S,
        rCap: 0.053 * S,
        flameH: 0.138 * S,
        rFlame: 0.036 * S,
        clipCollarY: gripY1 + 0.018 * S
    });

    const matBody = makeMat('mat_flare_body', 'primary_surface', {
        color: pal.body, roughness: 0.46, metalness: 0.04, aoMode: 'warm'
    });
    const matRubber = makeMat('mat_flare_rubber', 'secondary_trim', {
        color: '#2B3038', roughness: 0.78, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matSteel = makeMat('mat_flare_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_flare_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matStriker = makeMat('mat_flare_striker', 'stone_mineral', {
        color: '#6E3B2E', roughness: 0.90, metalness: 0.0, microKind: 'stone'
    });
    const matLanyard = makeMat('mat_flare_lanyard', 'cloth_accent', {
        color: pal.cord, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_flare_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });
    const matFlameHalo = makeMat('mat_flare_halo', 'emissive_core', {
        color: pal.halo, roughness: 0.16, metalness: 0.0,
        transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.70,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.70,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matLabelDecal = makeCanvasDecal('mat_flare_label_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.fillRect(0, 0, w, h);

        ctx2d.fillStyle = '#2B3038';
        ctx2d.fillRect(0, 0, w, Math.round(h * 0.20));
        ctx2d.fillRect(0, Math.round(h * 0.80), w, Math.round(h * 0.20));

        ctx2d.fillStyle = pal.labelStripe;
        for (let i = -2; i < 12; i++) {
            const x0 = i * 54;
            ctx2d.beginPath();
            ctx2d.moveTo(x0, 0);
            ctx2d.lineTo(x0 + 26, 0);
            ctx2d.lineTo(x0 + 8, Math.round(h * 0.20));
            ctx2d.lineTo(x0 - 18, Math.round(h * 0.20));
            ctx2d.closePath();
            ctx2d.fill();

            ctx2d.beginPath();
            ctx2d.moveTo(x0, Math.round(h * 0.80));
            ctx2d.lineTo(x0 + 26, Math.round(h * 0.80));
            ctx2d.lineTo(x0 + 8, h);
            ctx2d.lineTo(x0 - 18, h);
            ctx2d.closePath();
            ctx2d.fill();
        }

        ctx2d.fillStyle = '#2B3038';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SIGNAL FLARE', w * 0.5, h * 0.44, w * 0.86);

        ctx2d.fillStyle = pal.body;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('SOS // EMERGENCY', w * 0.5, h * 0.67, w * 0.82);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rescue_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_flare_body) matByName.mat_flare_body.color.set(p.body);
        if (matByName.mat_flare_lanyard) matByName.mat_flare_lanyard.color.set(p.cord);
        if (matByName.mat_flare_core) {
            matByName.mat_flare_core.color.set(g);
            setDayEmissive(matByName.mat_flare_core, g, 0.85);
            setNightEmissive(matByName.mat_flare_core, g, 1.85);
        }
        if (matByName.mat_flare_halo) {
            matByName.mat_flare_halo.color.set(p.halo);
            setDayEmissive(matByName.mat_flare_halo, g, 0.70);
            setNightEmissive(matByName.mat_flare_halo, g, 1.55);
        }
    });

    const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBase * 0.88, 0],
        [L.rBase, 0.008 * S],
        [L.rBase, L.baseH * 0.74],
        [L.rBase * 0.92, L.baseH],
        [0, L.baseH]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('flare_base_boot', baseGeo, matRubber)));
    baseGeo.dispose();

    const tubeGeo = makeLatheProfile([
        [0, L.baseH - 0.008 * S],
        [L.rBody, L.baseH - 0.008 * S],
        [L.rBody, L.collarY + 0.010 * S],
        [L.rBody * 0.88, L.collarY + 0.016 * S],
        [0, L.collarY + 0.016 * S]
    ], 20);
    const tubeMesh = markNamedPart(makeMesh('flare_tube_body', tubeGeo, matBody));
    animGroup.add(tubeMesh);
    tubeGeo.dispose();

    const gripMid1 = L.gripY0 + (L.gripY1 - L.gripY0) * 0.25;
    const gripMid2 = L.gripY0 + (L.gripY1 - L.gripY0) * 0.50;
    const gripMid3 = L.gripY0 + (L.gripY1 - L.gripY0) * 0.75;
    const gripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBody - 0.002 * S, L.gripY0],
        [L.rGrip, L.gripY0 + 0.008 * S],
        [L.rGrip * 1.04, gripMid1],
        [L.rGrip * 0.97, gripMid1 + 0.008 * S],
        [L.rGrip * 1.04, gripMid2],
        [L.rGrip * 0.97, gripMid2 + 0.008 * S],
        [L.rGrip * 1.04, gripMid3],
        [L.rGrip, L.gripY1 - 0.008 * S],
        [L.rBody - 0.002 * S, L.gripY1]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('flare_grip_sleeve', gripGeo, matRubber)));
    gripGeo.dispose();

    const botBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBody - 0.001 * S, L.gripY1 - 0.004 * S],
        [L.rGrip * 1.02, L.gripY1 - 0.001 * S],
        [L.rGrip * 1.02, L.gripY1 + 0.011 * S],
        [L.rBody - 0.001 * S, L.gripY1 + 0.014 * S]
    ], 16));
    animGroup.add(makeMesh('flare_crimp_band_bot', botBandGeo, matBrass));
    botBandGeo.dispose();

    const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.collarY - 0.006 * S],
        [L.rBody * 1.09, L.collarY - 0.004 * S],
        [L.rBody * 1.11, L.collarY + 0.016 * S],
        [L.rNozzle, L.collarY + 0.022 * S],
        [L.rNozzle * 0.94, L.topY - 0.004 * S],
        [L.rNozzle * 1.02, L.topY],
        [L.rNozzle * 0.72, L.topY],
        [L.rNozzle * 0.66, L.topY - 0.014 * S],
        [0, L.topY - 0.014 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('flare_nozzle_cup', nozzleGeo, matSteel)));
    nozzleGeo.dispose();

    const topBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBody * 0.96, L.collarY - 0.016 * S],
        [L.rBody * 1.08, L.collarY - 0.014 * S],
        [L.rBody * 1.08, L.collarY - 0.002 * S],
        [L.rBody * 0.96, L.collarY]
    ], 16));
    animGroup.add(makeMesh('flare_crimp_band_top', topBandGeo, matBrass));
    topBandGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.032 * S, 0.018 * S, 0.003 * S, 1, 2.3));
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const fin = makeMesh(`flare_nozzle_fin_${i + 1}`, finGeo, matSteel);
        fin.position.set(Math.cos(ang) * L.rNozzle * 0.96, L.collarY + 0.036 * S, Math.sin(ang) * L.rNozzle * 0.96);
        fin.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(fin);
    }
    finGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const riv = makeMesh(`flare_collar_rivet_${i + 1}`, rivetGeo, matBrass);
        riv.position.set(Math.cos(ang) * L.rBody * 1.08, L.collarY + 0.006 * S, Math.sin(ang) * L.rBody * 1.08);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const labelH = Math.max(0.055 * S, (L.labelY1 - L.labelY0) * 0.72);
    const labelW = Math.min(L.rBody * 1.72, labelH * 1.85);
    const labelMidY = (L.labelY0 + L.labelY1) * 0.5;
    const tubeMidY = (L.baseH - 0.008 * S + L.collarY + 0.016 * S) * 0.5;
    const labelOffsetV = labelMidY - tubeMidY;

    mountSurfaceDecal('flare_label_front', tubeMesh, matLabelDecal, [labelW, labelH], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, labelOffsetV], conformToSurface: 'auto'
    });
    mountSurfaceDecal('flare_label_back', tubeMesh, matLabelDecal, [labelW, labelH], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0, labelOffsetV], conformToSurface: 'auto'
    });

    const ringGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.015 * S, 0.004 * S, 8, 14));
    const lanyardRing = makeMesh('flare_lanyard_ring', ringGeo, matBrass);
    lanyardRing.position.set(L.rBase - 0.002 * S, L.baseH * 0.54, 0);
    lanyardRing.rotation.y = Math.PI * 0.5;
    animGroup.add(lanyardRing);
    ringGeo.dispose();

    const tasselPivot = makeBonePivot('tassel_pivot', animGroup, [L.rBase + 0.008 * S, L.baseH * 0.54, 0], {
        role: 'cloth_chain',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-30, 30], z: [-25, 25] }
    });
    const lanyardPts = [
        [-0.006 * S, 0, 0],
        [0.028 * S, -0.004 * S, 0.014 * S],
        [0.064 * S, -0.010 * S, 0.024 * S],
        [0.096 * S, -0.012 * S, 0.006 * S],
        [0.104 * S, -0.008 * S, -0.020 * S]
    ];
    const lanyardRig = makeSkinnedTube('flare_wrist_lanyard', lanyardPts, 0.0068 * S, matLanyard, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, tubularSeg: 14, radialSeg: 8
    });
    const cordLockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.4));
    const cordLock = makeMesh('flare_cord_lock', cordLockGeo, matBrass);
    cordLock.position.set(0.006 * S, 0, 0);
    lanyardRig.bones[1].add(cordLock);
    cordLockGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.topY + 0.006 * S, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: isIgnited ? 18 : 0, spinAxis: 'y', bobAmpMeters: isIgnited ? 0.006 * S : 0, bobHz: 2.2 }
    });

    if (isIgnited) {
        const slagGeo = makeLatheProfile([
            [0, L.topY - 0.015 * S],
            [L.rNozzle * 0.68, L.topY - 0.014 * S],
            [L.rNozzle * 0.62, L.topY + 0.004 * S],
            [0, L.topY + 0.009 * S]
        ], 14);
        animGroup.add(markNamedPart(makeMesh('flare_slag_bed', slagGeo, matCore, false)));
        slagGeo.dispose();

        const guardGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rNozzle * 0.88, L.topY - 0.008 * S],
            [L.rNozzle * 1.24, L.topY - 0.003 * S],
            [L.rNozzle * 1.24, L.topY + 0.009 * S],
            [L.rNozzle * 0.90, L.topY + 0.009 * S]
        ], 16));
        animGroup.add(makeMesh('flare_heat_guard', guardGeo, matBrass));
        guardGeo.dispose();

        const flameCoreGeo = makeSmoothBlob(L.rFlame * 0.72, {
            wSeg: 14, hSeg: 12, amp: 0.14, freq: 2.6, scaleX: 0.82, scaleY: 1.95, scaleZ: 0.82, seed: 19
        });
        const flameCore = markNamedPart(makeMesh('flare_flame_core', flameCoreGeo, matCore, false));
        flameCore.position.set(0, L.flameH * 0.36, 0);
        flameCore.userData.allowFloat = true;
        corePivot.add(flameCore);
        flameCoreGeo.dispose();

        const flameHaloGeo = makeSmoothBlob(L.rFlame, {
            wSeg: 14, hSeg: 12, amp: 0.18, freq: 2.2, scaleX: 1.05, scaleY: 2.25, scaleZ: 1.05, seed: 37
        });
        const flameHalo = makeMesh('flare_flame_halo', flameHaloGeo, matFlameHalo, false);
        flameHalo.position.set(0, L.flameH * 0.44, 0);
        flameHalo.userData.allowFloat = true;
        corePivot.add(flameHalo);
        flameHaloGeo.dispose();

        const sparkGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
        for (const [si, sx, sy, sz, sc] of [
            [1, 0.024, 0.62, 0.018, 1.0],
            [2, -0.026, 0.82, -0.014, 0.85],
            [3, 0.010, 0.98, -0.022, 0.72]
        ]) {
            const spark = makeMesh(`flare_spark_${si}`, sparkGeo, matCore, false);
            spark.position.set(sx * S, L.flameH * sy, sz * S);
            spark.scale.setScalar(sc);
            spark.userData.allowFloat = true;
            corePivot.add(spark);
        }
        sparkGeo.dispose();
    } else {
        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.collarY + 0.014 * S],
            [L.rCap, L.collarY + 0.014 * S],
            [L.rCap * 1.02, L.topY + L.capH * 0.42],
            [L.rCap * 0.94, L.topY + L.capH * 0.64],
            [0, L.topY + L.capH * 0.66]
        ], 18));
        animGroup.add(markNamedPart(makeMesh('flare_striker_cap', capGeo, matRubber)));
        capGeo.dispose();

        const strikerPadGeo = makeLatheProfile([
            [0, L.topY + L.capH * 0.64],
            [L.rCap * 0.76, L.topY + L.capH * 0.64],
            [L.rCap * 0.72, L.topY + L.capH * 0.76],
            [0, L.topY + L.capH * 0.76]
        ], 14);
        animGroup.add(markNamedPart(makeMesh('flare_striker_pad', strikerPadGeo, matStriker)));
        strikerPadGeo.dispose();

        const capRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, L.capH * 0.68, 0.014 * S, 0.003 * S, 1, 2.3));
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5;
            const rib = makeMesh(`flare_cap_rib_${i + 1}`, capRibGeo, matBrass);
            rib.position.set(Math.cos(ang) * L.rCap * 0.96, L.topY + L.capH * 0.14, Math.sin(ang) * L.rCap * 0.96);
            rib.rotation.y = -ang + Math.PI * 0.5;
            animGroup.add(rib);
        }
        capRibGeo.dispose();

        const pullRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.017 * S, 0.004 * S, 8, 14));
        const pullRing = makeMesh('flare_safety_pin', pullRingGeo, matBrass);
        pullRing.position.set(0, L.collarY + 0.028 * S, L.rCap + 0.010 * S);
        animGroup.add(pullRing);
        pullRingGeo.dispose();

        const readyGemGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
        const readyGem = makeMesh('flare_ready_indicator', readyGemGeo, matCore, false);
        readyGem.position.set(0, -0.002 * S, L.rCap + 0.003 * S);
        corePivot.add(readyGem);
        readyGemGeo.dispose();
    }

    if (hasTripodClip) {
        const clipCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBody - 0.001 * S, L.clipCollarY - 0.012 * S],
            [L.rBody * 1.15, L.clipCollarY - 0.010 * S],
            [L.rBody * 1.15, L.clipCollarY + 0.010 * S],
            [L.rBody - 0.001 * S, L.clipCollarY + 0.012 * S]
        ], 16));
        animGroup.add(markNamedPart(makeMesh('flare_clip_collar', clipCollarGeo, matSteel)));
        clipCollarGeo.dispose();

        const beltClipPts = [
            [0, L.clipCollarY, -L.rBody * 1.06],
            [0, L.clipCollarY - 0.004 * S, -L.rBody * 1.42],
            [0, L.clipCollarY - 0.055 * S, -L.rBody * 1.44],
            [0, L.baseH + 0.036 * S, -L.rBody * 1.38],
            [0, L.baseH + 0.018 * S, -L.rBody * 1.56]
        ];
        const beltClipGeo = bakeConvexEdgeHighlight(makeTaperedTube(beltClipPts, 0.007 * S, 12, 6, {
            profile: 'strap', aspect: 2.2, normalHint: [1, 0, 0]
        }));
        animGroup.add(markNamedPart(makeMesh('flare_belt_clip', beltClipGeo, matSteel)));
        beltClipGeo.dispose();

        const clipRivGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
        const clipRiv = makeMesh('flare_clip_rivet', clipRivGeo, matBrass);
        clipRiv.position.set(0, L.clipCollarY, -L.rBody * 1.44);
        animGroup.add(clipRiv);
        clipRivGeo.dispose();

        const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.012 * S, 0], [0.013 * S, 0.014 * S], [0.009 * S, 0.018 * S], [0, 0.018 * S]
        ], 10));
        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const legPts = [
                [sgn * L.rBody * 1.02, L.clipCollarY, -0.008 * S],
                [sgn * (L.rBase + 0.032 * S), L.clipCollarY * 0.72, -0.022 * S],
                [sgn * (L.rBase + 0.062 * S), L.clipCollarY * 0.34, -0.034 * S],
                [sgn * (L.rBase + 0.078 * S), 0.010 * S, -0.042 * S]
            ];
            const legGeo = makeTaperedTube(legPts, 0.0062 * S, 10, 6, { profile: 'round' });
            animGroup.add(markNamedPart(makeMesh(`flare_stand_leg_${sideTag}`, legGeo, matSteel)));
            legGeo.dispose();

            const foot = makeMesh(`flare_stand_foot_${sideTag}`, footGeo, matRubber);
            foot.position.set(sgn * (L.rBase + 0.078 * S), 0, -0.042 * S);
            animGroup.add(foot);
        }
        footGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('tip_fx', animGroup, [0, L.topY + (isIgnited ? L.flameH * 0.85 : L.capH * 0.78), 0], [0, 0, 0], {
        accepts: ['vfx_muzzle', 'vfx_trail']
    });
    addAutoCollider(animGroup, { name: 'col_flare_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}