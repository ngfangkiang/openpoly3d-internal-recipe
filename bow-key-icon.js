// Asset: bow_key_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'bow_key_icon',
    name: 'Bow Key Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon'],
    sceneTags: ['ui', 'icon', 'key', 'bow', 'ribbon', 'access', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_gold', options: ['royal_gold', 'rose_pastel', 'saas_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.26, step: 0.04 },
        toothCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Gold Bow Key', values: { colorway: 'royal_gold', accentColor: '', extrudeDepth: 0.18, toothCount: 3, hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pastel Key', values: { colorway: 'rose_pastel', accentColor: '', extrudeDepth: 0.14, toothCount: 2, hasOrbitRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Ornate Key', values: { colorway: 'royal_gold', accentColor: '#FF9E2C', extrudeDepth: 0.26, toothCount: 4, hasOrbitRing: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Cobalt Access Key', values: { colorway: 'saas_cobalt', accentColor: '#00E5FF', extrudeDepth: 0.18, toothCount: 3, hasOrbitRing: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Rose Minimalist Key', values: { colorway: 'rose_pastel', accentColor: '#FF3B6B', extrudeDepth: 0.22, toothCount: 4, hasOrbitRing: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['heart_padlock_icon', 'crown_badge_icon', 'gift_box_icon', 'star_medal_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_gold', 'rose_pastel', 'saas_cobalt'], 'royal_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.14, 0.26, 0.18);
    const toothCount = clampInt(options.toothCount, 2, 4, 3);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, toothCount, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        royal_gold: { metal: '#D4A24C', ribbon: '#C93B4B', enamel: '#FFF6E5', plinth: '#2B2428', glow: '#FF9E2C' },
        rose_pastel: { metal: '#E6B3A3', ribbon: '#F06292', enamel: '#FFF6E5', plinth: '#302436', glow: '#FF3B6B' },
        saas_cobalt: { metal: '#B8C4D0', ribbon: '#2F6FD6', enamel: '#DCE4EC', plinth: '#252A34', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.72 * S,
        plinthH: 0.15 * S,
        plinthD: 0.54 * S,
        cradleH: 0.13 * S,
        iconD: extrudeDepth * S,
        rShaft: 0.048 * S,
        shaftBotY: 0.24 * S,
        shaftTopY: 0.74 * S,
        bitY: 0.42 * S,
        bitSpanY: 0.20 * S,
        bitOutX: 0.22 * S,
        rHeadRing: 0.22 * S,
        rHeadTube: (0.044 + (extrudeDepth - 0.18) * 0.14) * S,
        headCenterY: 0.94 * S,
        bowY: 1.15 * S,
        rOrbit: 0.50 * S,
        rCore: 0.095 * S,
        toothCount
    });

    const matMetal = makeMat('mat_key_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matRibbon = makeMat('mat_bow_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.48, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matEnamel = makeMat('mat_key_enamel', 'primary_surface', {
        color: pal.enamel, roughness: 0.30, metalness: 0.08, hdrClearcoat: 0.62
    });
    const matPlinth = makeMat('mat_showcase_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_key_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_key_metal) matByName.mat_key_metal.color.set(p.metal);
        if (matByName.mat_bow_ribbon) matByName.mat_bow_ribbon.color.set(p.ribbon);
        if (matByName.mat_key_enamel) matByName.mat_key_enamel.color.set(p.enamel);
        if (matByName.mat_showcase_plinth) matByName.mat_showcase_plinth.color.set(p.plinth);
        if (matByName.mat_key_glow) {
            matByName.mat_key_glow.color.set(g);
            setDayEmissive(matByName.mat_key_glow, g, 0.36);
            setNightEmissive(matByName.mat_key_glow, g, 1.50);
        }
    });

    // 1. Plinth base, corner feet, top rim, front plaque & rear service recess
    const plinth = markNamedPart(makeMesh(
        'bow_key_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.035 * S, 3, 2.6),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthRim = makeMesh(
        'bow_key_plinth_rim',
        makeRoundedBox(L.plinthW * 0.88, 0.022 * S, L.plinthD * 0.86, 0.008 * S, 2, roleProfile.smoothness),
        matMetal
    );
    plinthRim.position.set(0, L.plinthH + 0.007 * S, 0);
    animGroup.add(plinthRim);

    const footGeo = makeRoundedBox(0.10 * S, 0.026 * S, 0.10 * S, 0.009 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`bow_key_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueBezel = markNamedPart(makeMesh(
        'bow_key_plaque_bezel',
        makeRoundedBox(0.32 * S, 0.092 * S, 0.040 * S, 0.011 * S, 2, 2.6),
        matMetal
    ));
    mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_bow_key_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151821';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(68, h * 0.5, 28, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#151821';
        ctx2d.beginPath();
        ctx2d.arc(68, h * 0.5, 11, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BOW KEY', 118, h * 0.44, w - 140);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(118, h * 0.68, w * 0.46, 12);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });
    mountSurfaceDecal('bow_key_plaque_face', plaqueBezel, matPlaque, [0.27 * S, 0.066 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearPlate = makeMesh(
        'bow_key_rear_plate',
        makeRecessedPanel(L.plinthW * 0.56, L.plinthH * 0.60, 0.036 * S, 0.020 * S, 0.018 * S, 0.006 * S),
        matEnamel
    );
    rearPlate.rotation.y = Math.PI;
    rearPlate.position.set(0, L.plinthH * 0.5, -L.plinthD * 0.5 + 0.012 * S);
    animGroup.add(rearPlate);

    // 2. Turned pedestal cradle & sculpted key shaft
    const cradleGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.135 * S, 0.025 * S],
        [0.095 * S, 0.055 * S],
        [0.080 * S, 0.10 * S],
        [0.092 * S, L.cradleH],
        [0, L.cradleH]
    ], 24);
    const cradle = markNamedPart(makeMesh('bow_key_cradle', cradleGeo, matEnamel));
    cradle.position.set(0, L.plinthH, 0);
    animGroup.add(cradle);

    const shaftLen = L.shaftTopY - L.shaftBotY;
    const shaftGeo = makeLatheProfile([
        [0, 0],
        [L.rShaft * 0.72, 0.015 * S],
        [L.rShaft * 0.96, 0.055 * S],
        [L.rShaft, shaftLen * 0.45],
        [L.rShaft * 1.24, shaftLen * 0.50],
        [L.rShaft, shaftLen * 0.55],
        [L.rShaft * 0.94, shaftLen * 0.88],
        [L.rShaft * 1.32, shaftLen * 0.95],
        [L.rShaft * 1.05, shaftLen],
        [0, shaftLen]
    ], 24);
    const shaft = markNamedPart(makeMesh('bow_key_shaft', shaftGeo, matMetal));
    shaft.position.set(0, L.shaftBotY, 0);
    animGroup.add(shaft);

    const ribGeo = makeRoundedBox(0.024 * S, shaftLen * 0.68, 0.024 * S, 0.007 * S, 2, 2.4);
    for (const sz of [-1, 1]) {
        const rib = makeMesh(`bow_key_shaft_rib_${sz > 0 ? 'f' : 'b'}`, ribGeo, matEnamel);
        rib.position.set(0, L.shaftBotY + shaftLen * 0.50, sz * (L.rShaft * 0.92));
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const midCollar = makeMesh(
        'bow_key_mid_collar',
        makeRoundedBox(L.rShaft * 2.75, 0.042 * S, L.iconD * 0.72, 0.012 * S, 2, 2.5),
        matEnamel
    );
    midCollar.position.set(0, L.shaftBotY + shaftLen * 0.50, 0);
    const neckCollar = makeMesh(
        'bow_key_neck_collar',
        makeRoundedBox(L.rShaft * 3.10, 0.048 * S, L.iconD * 0.80, 0.014 * S, 2, 2.5),
        matEnamel
    );
    neckCollar.position.set(0, L.shaftTopY - 0.018 * S, 0);
    animGroup.add(midCollar, neckCollar);

    // 3. Stepped key bit & parametric teeth
    const bitSpine = markNamedPart(makeMesh(
        'bow_key_bit_spine',
        makeRoundedBox(L.bitOutX, 0.056 * S, L.iconD * 0.58, 0.014 * S, 2, 2.5),
        matMetal
    ));
    bitSpine.position.set(L.bitOutX * 0.5 + L.rShaft * 0.35, L.bitY, 0);
    animGroup.add(bitSpine);

    const toothStepX = (L.bitOutX - 0.04 * S) / L.toothCount;
    for (let i = 0; i < L.toothCount; i++) {
        const isTall = i === L.toothCount - 1 || i === 0;
        const tH = (isTall ? 0.125 : 0.088) * S;
        const tW = Math.max(0.032 * S, toothStepX * 0.62);
        const tooth = makeMesh(
            `bow_key_tooth_${i}`,
            makeRoundedBox(tW, tH, L.iconD * 0.52, 0.010 * S, 2, 2.4),
            i % 2 === 0 ? matMetal : matEnamel
        );
        const tx = L.rShaft * 0.85 + toothStepX * (i + 0.52);
        tooth.position.set(tx, L.bitY - tH * 0.45, 0);
        animGroup.add(tooth);
    }

    // 4. Sculpted circular key-head ring, clasps, bridge & spinning core gem
    const headRingGeo = new THREE.TorusGeometry(L.rHeadRing, L.rHeadTube, 14, 32);
    const headRing = markNamedPart(makeMesh('bow_key_head_ring', headRingGeo, matMetal));
    headRing.position.set(0, L.headCenterY, 0);
    animGroup.add(headRing);
    headRingGeo.dispose();

    const claspGeo = makeRoundedBox(0.056 * S, 0.056 * S, L.rHeadTube * 2.28, 0.014 * S, 2, 2.5);
    const claspAngles = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5];
    for (let i = 0; i < claspAngles.length; i++) {
        const ang = claspAngles[i];
        const clasp = makeMesh(`bow_key_ring_clasp_${i}`, claspGeo, matEnamel);
        clasp.position.set(Math.cos(ang) * L.rHeadRing, L.headCenterY + Math.sin(ang) * L.rHeadRing, 0);
        clasp.rotation.z = ang;
        animGroup.add(clasp);
    }
    claspGeo.dispose();

    const headBridge = makeMesh(
        'bow_key_head_bridge',
        makeRoundedBox(L.rHeadRing * 1.92, 0.036 * S, L.rHeadTube * 0.92, 0.010 * S, 2, 2.4),
        matMetal
    );
    headBridge.position.set(0, L.headCenterY, 0);
    animGroup.add(headBridge);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.9 }
    }));
    corePivot.add(makeMesh(
        'bow_key_core_gem',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0))),
        matGlow,
        false
    ));

    // 5. Signature 3D sculpted ribbon bow crowning the key head
    const knot = markNamedPart(makeMesh(
        'bow_key_knot_center',
        makeRoundedBox(0.135 * S, 0.125 * S, L.iconD * 0.94, 0.034 * S, 3, 2.5),
        matRibbon
    ));
    knot.position.set(0, L.bowY, 0);
    animGroup.add(knot);

    const knotBandGeo = makeRoundedBox(0.042 * S, 0.132 * S, 0.022 * S, 0.008 * S, 2, 2.4);
    for (const sz of [-1, 1]) {
        const band = makeMesh(`bow_key_knot_clasp_${sz > 0 ? 'f' : 'b'}`, knotBandGeo, matMetal);
        band.position.set(0, L.bowY, sz * (L.iconD * 0.45));
        animGroup.add(band);
    }
    knotBandGeo.dispose();

    const pleatGeo = makeRoundedBox(0.052 * S, 0.036 * S, L.iconD * 0.62, 0.012 * S, 2, 2.4);
    const tailTipGeo = makeRoundedBox(0.056 * S, 0.030 * S, L.iconD * 0.42, 0.008 * S, 2, 2.4);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const loopPts = [
            [sx * 0.035 * S, L.bowY + 0.022 * S, 0],
            [sx * 0.155 * S, L.bowY + 0.125 * S, 0.012 * S],
            [sx * 0.275 * S, L.bowY + 0.088 * S, 0],
            [sx * 0.285 * S, L.bowY - 0.038 * S, -0.010 * S],
            [sx * 0.165 * S, L.bowY - 0.072 * S, 0],
            [sx * 0.038 * S, L.bowY - 0.022 * S, 0]
        ];
        const loopRadii = [0.028 * S, 0.052 * S, 0.058 * S, 0.054 * S, 0.046 * S, 0.028 * S];
        const loopMesh = markNamedPart(makeMesh(
            `bow_key_loop_${tag}`,
            makeTaperedTube(loopPts, loopRadii, 22, 10, { profile: 'ribbon', aspect: 1.50, widthHint: [0, 0, 1] }),
            matRibbon
        ));
        animGroup.add(loopMesh);

        const pleat = makeMesh(`bow_key_loop_pleat_${tag}`, pleatGeo, matEnamel);
        pleat.position.set(sx * 0.095 * S, L.bowY + 0.006 * S, 0);
        pleat.rotation.z = sx * 0.18;
        animGroup.add(pleat);

        const tailPts = [
            [sx * 0.035 * S, L.bowY - 0.028 * S, 0.015 * S],
            [sx * 0.145 * S, L.bowY - 0.125 * S, 0.052 * S],
            [sx * 0.235 * S, L.bowY - 0.255 * S, 0.068 * S],
            [sx * 0.285 * S, L.bowY - 0.345 * S, 0.055 * S]
        ];
        const tailRadii = [0.028 * S, 0.036 * S, 0.042 * S, 0.034 * S];
        const tailMesh = makeMesh(
            `bow_key_tail_${tag}`,
            makeTaperedTube(tailPts, tailRadii, 16, 8, { profile: 'ribbon', aspect: 1.65, widthHint: [0, 0, 1] }),
            matRibbon
        );
        animGroup.add(tailMesh);

        const tip = makeMesh(`bow_key_tail_tip_${tag}`, tailTipGeo, matMetal);
        tip.position.set(sx * 0.288 * S, L.bowY - 0.348 * S, 0.055 * S);
        tip.rotation.z = sx * -0.45;
        animGroup.add(tip);
    }
    pleatGeo.dispose();
    tailTipGeo.dispose();

    // 6. Optional orbiting halo ring & twin sparkle stars
    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.headCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const orbitGeo = new THREE.TorusGeometry(L.rOrbit, 0.016 * S, 8, 28);
        const orbitMesh = makeMesh('bow_key_orbit_ring', orbitGeo, matMetal);
        orbitMesh.rotation.set(0.42, 0, 0.24);
        ringPivot.add(orbitMesh);
        orbitGeo.dispose();

        const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.046 * S, 0)));
        for (const sx of [-1, 1]) {
            const spark = makeMesh(`bow_key_sparkle_${sx > 0 ? 'l' : 'r'}`, sparkGeo, matGlow, false);
            spark.position.set(sx * L.rOrbit * 0.97, sx * 0.115 * S, 0);
            ringPivot.add(spark);
        }
        sparkGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.bowY + 0.26 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_bow_key_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}