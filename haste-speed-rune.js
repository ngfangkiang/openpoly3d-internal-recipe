// Asset: haste_speed_rune | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase
// Faceted haste crystal on an octagonal stone-and-brass cradle with swept speed wings and dual orbiting slipstream rings.

export const meta = {
    id: 'haste_speed_rune',
    name: 'Haste Speed Rune',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'speed_buff_relic'],
    sceneTags: ['rune', 'haste', 'speed', 'powerup', 'pickup', 'relic', 'buff', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_haste', options: ['crimson_haste', 'volt_cyan', 'solar_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        runeHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        ringCount: { type: 'number', group: 'structure', default: 2, min: 0, max: 2, step: 1 },
        hasWingFins: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Haste Relic', values: { colorway: 'crimson_haste', accentColor: '', runeHeight: 1.0, ringCount: 2, hasWingFins: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Volt Shard', values: { colorway: 'volt_cyan', accentColor: '', runeHeight: 0.85, ringCount: 0, hasWingFins: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Solar Zephyr Rune', values: { colorway: 'solar_amber', accentColor: '', runeHeight: 1.20, ringCount: 2, hasWingFins: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Overcharged Night Rune', values: { colorway: 'crimson_haste', accentColor: '#00E5FF', runeHeight: 1.05, ringCount: 2, hasWingFins: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Single-Orbit Pulse Rune', values: { colorway: 'volt_cyan', accentColor: '#FF3B6B', runeHeight: 1.10, ringCount: 1, hasWingFins: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['double_damage_rune', 'regeneration_mana_rune', 'arcane_shield_orb', 'winged_sprint_boots'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
        makeRoundedBox, makeShockwaveRingGeo, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, makeVfxAlphaGradient,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_haste', 'volt_cyan', 'solar_amber'], 'crimson_haste');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const runeHeight = clamp(options.runeHeight, 0.85, 1.20, 1.0);
    const ringCount = clampInt(options.ringCount, 0, 2, 2);
    const hasWingFins = options.hasWingFins !== undefined ? Boolean(options.hasWingFins) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, runeHeight, ringCount, hasWingFins, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: colorway === 'solar_amber' ? 'legendary' : colorway === 'crimson_haste' ? 'epic' : 'rare'
    });

    const PALETTES = {
        crimson_haste: {
            core: '#FF2E5B',
            metal: '#D4A24C',
            iron: '#3A414A',
            stone: '#525964',
            ramp: ['#FFFFFF', '#FF9EB5', '#FF2E5B', '#7A0A26']
        },
        volt_cyan: {
            core: '#00E5FF',
            metal: '#B8C4D0',
            iron: '#343D4B',
            stone: '#4D5663',
            ramp: ['#FFFFFF', '#99F6FF', '#00B8FF', '#0C2D6B']
        },
        solar_amber: {
            core: '#FF9E2C',
            metal: '#E2B454',
            iron: '#3E3835',
            stone: '#5B5652',
            ramp: ['#FFFFFF', '#FFE680', '#FF8811', '#6E2606']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_haste;
    const coreHex = resolveHex(accentColor, pal.core);

    const plinthH = 0.068 * S;
    const rPlinth = 0.118 * S;
    const runeHalfW = 0.072 * S;
    const runeHalfH = 0.116 * S * runeHeight;
    const runeD = 0.048 * S;
    const wingSpanX = hasWingFins ? 0.056 * S : 0;
    const rBodyMax = Math.hypot(runeHalfW + wingSpanX + 0.012 * S, runeHalfH + 0.022 * S);
    const rRing1Inner = rBodyMax + 0.028 * S;
    const rRing1Outer = rRing1Inner + 0.022 * S;
    const rRing2Inner = rRing1Outer + 0.016 * S;
    const rRing2Outer = rRing2Inner + 0.018 * S;
    const coreY = Math.max(plinthH + runeHalfH + 0.064 * S, rRing2Outer * 0.54 + plinthH + 0.018 * S);

    const L = strictLayout({
        S,
        plinthH,
        rPlinth,
        runeHalfW,
        runeHalfH,
        runeD,
        runeBevel: 0.010 * S,
        wingSpanX,
        rBodyMax,
        rRing1Inner,
        rRing1Outer,
        rRing2Inner,
        rRing2Outer,
        ringH: 0.028 * S,
        coreY,
        glyphW: runeHalfW * 1.28,
        glyphH: runeHalfH * 1.22,
        rSpark: 0.015 * S
    });

    const matStone = makeMat('mat_rune_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.03,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matIron = makeMat('mat_rune_iron', 'secondary_trim', {
        color: pal.iron,
        roughness: 0.44,
        metalness: 0.48,
        hdrMetalness: 0.78
    });
    const matMetal = makeMat('mat_rune_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.25,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matCrystal = makeMat('mat_rune_crystal', 'emissive_core', {
        color: coreHex,
        roughness: 0.12,
        metalness: 0.16,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.35 : 0.42,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true,
        aoAxis: 'uniform'
    });

    const ringTex = makeVfxAlphaGradient('arcane_glyph_band', {
        size: 256,
        wrap: 'repeat',
        steps: 4,
        colorRamp: pal.ramp
    });
    const matRingVfx = makeMat('mat_ring_vfx', 'emissive_core', {
        color: '#FFFFFF',
        map: ringTex,
        alphaTest: 0.35,
        side: THREE.DoubleSide,
        roughness: 0.22,
        metalness: 0.05,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.55 : 0.65,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.65,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true,
        vfxVertexFade: true,
        aoAxis: 'radial_y'
    });
    registerMaterialEffect(matRingVfx, {
        scrollUV: [0, -1.8],
        pulseHz: 1.8,
        pulseAmpRange: [0.80, 1.32]
    });

    const matGlyph = makeCanvasDecal('mat_rune_glyph', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const drawChevron = (cy, scaleY) => {
            ctx.beginPath();
            ctx.moveTo(w * 0.50, cy - h * 0.19 * scaleY);
            ctx.lineTo(w * 0.80, cy + h * 0.06 * scaleY);
            ctx.lineTo(w * 0.67, cy + h * 0.14 * scaleY);
            ctx.lineTo(w * 0.50, cy - h * 0.02 * scaleY);
            ctx.lineTo(w * 0.33, cy + h * 0.14 * scaleY);
            ctx.lineTo(w * 0.20, cy + h * 0.06 * scaleY);
            ctx.closePath();
            ctx.fillStyle = '#FFF6E5';
            ctx.fill();
            ctx.lineWidth = w * 0.042;
            ctx.lineJoin = 'round';
            ctx.strokeStyle = '#181C24';
            ctx.stroke();
        };
        drawChevron(h * 0.36, 1.0);
        drawChevron(h * 0.66, 0.92);
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.77);
        ctx.lineTo(w * 0.58, h * 0.86);
        ctx.lineTo(w * 0.50, h * 0.95);
        ctx.lineTo(w * 0.42, h * 0.86);
        ctx.closePath();
        ctx.fillStyle = '#FFF6E5';
        ctx.fill();
        ctx.lineWidth = w * 0.032;
        ctx.strokeStyle = '#181C24';
        ctx.stroke();
    }, {
        size: 512,
        transparent: true,
        alphaTest: 0.25,
        roughness: 0.20,
        metalness: 0.10,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.45 : 0.45,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_haste;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_rune_stone) matByName.mat_rune_stone.color.set(p.stone);
        if (matByName.mat_rune_iron) matByName.mat_rune_iron.color.set(p.iron);
        if (matByName.mat_rune_metal) matByName.mat_rune_metal.color.set(p.metal);
        if (matByName.mat_rune_crystal) {
            matByName.mat_rune_crystal.color.set(g);
            setDayEmissive(matByName.mat_rune_crystal, g, 0.42);
            setNightEmissive(matByName.mat_rune_crystal, g, 1.35);
        }
        if (matByName.mat_ring_vfx) {
            setDayEmissive(matByName.mat_ring_vfx, g, 0.65);
            setNightEmissive(matByName.mat_ring_vfx, g, 1.55);
        }
        if (matByName.mat_rune_glyph) {
            setDayEmissive(matByName.mat_rune_glyph, g, 0.45);
            setNightEmissive(matByName.mat_rune_glyph, g, 1.45);
        }
    });

    // ---- Grounded Octagonal Stone & Brass Pedestal ----
    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth * 0.96, L.plinthH * 0.42],
        [L.rPlinth * 0.80, L.plinthH * 0.86],
        [L.rPlinth * 0.70, L.plinthH],
        [0, L.plinthH]
    ], 8)));
    animGroup.add(markNamedPart(makeMesh('plinth_stone_base', plinthGeo, matStone)));
    plinthGeo.dispose();

    const trimRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlinth * 0.62, L.plinthH - 0.008 * S],
        [L.rPlinth * 0.85, L.plinthH - 0.008 * S],
        [L.rPlinth * 0.82, L.plinthH + 0.012 * S],
        [L.rPlinth * 0.58, L.plinthH + 0.012 * S],
        [L.rPlinth * 0.58, L.plinthH - 0.008 * S]
    ], 8));
    animGroup.add(markNamedPart(makeMesh('plinth_trim_ring', trimRingGeo, matMetal)));
    trimRingGeo.dispose();

    const wellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH - 0.002 * S],
        [L.rPlinth * 0.56, L.plinthH - 0.002 * S],
        [L.rPlinth * 0.52, L.plinthH + 0.016 * S],
        [L.rPlinth * 0.34, L.plinthH + 0.020 * S],
        [0, L.plinthH + 0.020 * S]
    ], 12));
    animGroup.add(makeMesh('plinth_inner_well', wellGeo, matIron));
    wellGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const riv = makeMesh(`plinth_rivet_${i + 1}`, rivetGeo, matMetal);
        riv.position.set(Math.cos(ang) * L.rPlinth * 0.83, L.plinthH * 0.56, Math.sin(ang) * L.rPlinth * 0.83);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const rBase = L.rPlinth * 0.68;
        const rMid = L.rPlinth * 0.90;
        const rTip = L.runeHalfW * 1.18;
        const prongPts = [
            [c * rBase, L.plinthH * 0.65, s * rBase],
            [c * rMid, L.plinthH + 0.032 * S, s * rMid],
            [c * (rMid * 0.96), L.plinthH + 0.072 * S, s * (rMid * 0.96)],
            [c * rTip, L.coreY - L.runeHalfH * 0.42, s * rTip]
        ];
        const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(prongPts, [0.011 * S, 0.010 * S, 0.008 * S, 0.005 * S], 10, 6, { profile: 'strap' }));
        animGroup.add(makeMesh(`cradle_prong_${i + 1}`, prongGeo, matMetal));
        prongGeo.dispose();
    }

    // ---- Floating Core Pivot & Faceted Haste Rune Crystal ----
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 1.2 }
    });

    const runePts = [
        [0, L.runeHalfH],
        [L.runeHalfW, L.runeHalfH * 0.28],
        [L.runeHalfW * 0.80, -L.runeHalfH * 0.26],
        [0, -L.runeHalfH],
        [-L.runeHalfW * 0.80, -L.runeHalfH * 0.26],
        [-L.runeHalfW, L.runeHalfH * 0.28]
    ];
    const runeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(runePts, L.runeD, L.runeBevel, {
        axis: 'z',
        bevelSegments: 2,
        smoothBevel: false,
        bevelHighlight: 0.14
    }));
    const runeMesh = markNamedPart(makeMesh('rune_crystal_core', runeGeo, matCrystal));
    runeMesh.userData.allowFloat = true;
    corePivot.add(runeMesh);
    runeGeo.dispose();

    const decalFront = mountSurfaceDecal('rune_glyph_front', runeMesh, matGlyph, [L.glyphW, L.glyphH], {
        face: '+z',
        shape: 'rect',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: corePivot
    });
    if (decalFront) decalFront.userData.allowFloat = true;

    const decalBack = mountSurfaceDecal('rune_glyph_back', runeMesh, matGlyph, [L.glyphW, L.glyphH], {
        face: '-z',
        shape: 'rect',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: corePivot
    });
    if (decalBack) decalBack.userData.allowFloat = true;

    // Top crown & lower finial clasps framing the crystal tips
    const crownPts = [
        [0, 0.036 * S],
        [0.030 * S, -0.016 * S],
        [0.018 * S, -0.024 * S],
        [0, 0.004 * S],
        [-0.018 * S, -0.024 * S],
        [-0.030 * S, -0.016 * S]
    ];
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, L.runeD + 0.016 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }));
    const crownMesh = markNamedPart(makeMesh('rune_crown_finial', crownGeo, matMetal));
    crownMesh.position.set(0, L.runeHalfH - 0.004 * S, 0);
    crownMesh.userData.allowFloat = true;
    corePivot.add(crownMesh);
    crownGeo.dispose();

    const lowerCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.032 * S],
        [0.024 * S, 0.014 * S],
        [0.016 * S, 0.022 * S],
        [0, 0.022 * S]
    ], 6)));
    const lowerCapMesh = makeMesh('rune_lower_finial', lowerCapGeo, matMetal);
    lowerCapMesh.position.set(0, -L.runeHalfH + 0.004 * S, 0);
    lowerCapMesh.userData.allowFloat = true;
    corePivot.add(lowerCapMesh);
    lowerCapGeo.dispose();

    // Side bezel clamps & chunky rivets (leaving front/back glyph faces 100% unobstructed)
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.056 * S, L.runeD + 0.018 * S, 0.005 * S, 2, 2.4));
    const studGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const clampMesh = makeMesh(`rune_side_clamp_${side}`, clampGeo, matIron);
        clampMesh.position.set(sgn * (L.runeHalfW - 0.004 * S), 0.004 * S, 0);
        clampMesh.userData.allowFloat = true;
        corePivot.add(clampMesh);

        for (const [zi, zSgn] of [['f', 1], ['b', -1]]) {
            const stud = makeMesh(`rune_clamp_stud_${side}_${zi}`, studGeo, matMetal);
            stud.position.set(sgn * (L.runeHalfW - 0.002 * S), 0.004 * S, zSgn * (L.runeD * 0.5 + 0.010 * S));
            stud.userData.allowFloat = true;
            corePivot.add(stud);
        }
    }
    clampGeo.dispose();
    studGeo.dispose();

    // ---- Optional Twin Swept Speed Wings (hasWingFins) ----
    if (hasWingFins) {
        const upperWingPts = [
            [0, -0.010 * S],
            [0.058 * S, 0.044 * S],
            [0.048 * S, 0.054 * S],
            [0.004 * S, 0.020 * S]
        ];
        const lowerWingPts = [
            [0, -0.018 * S],
            [0.046 * S, 0.014 * S],
            [0.038 * S, 0.024 * S],
            [0.002 * S, 0.002 * S]
        ];
        const trimWingPts = [
            [0.008 * S, -0.002 * S],
            [0.048 * S, 0.036 * S],
            [0.044 * S, 0.041 * S],
            [0.006 * S, 0.008 * S]
        ];
        const upperWingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(upperWingPts, 0.016 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }));
        const lowerWingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lowerWingPts, 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }));
        const trimWingGeo = makeBeveledExtrude(trimWingPts, 0.020 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
        const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.034 * S, 0.028 * S, 0.004 * S, 2, 2.3));

        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const hub = makeMesh(`wing_hub_${side}`, hubGeo, matMetal);
            hub.position.set(sgn * (L.runeHalfW + 0.006 * S), 0.012 * S, 0);
            hub.userData.allowFloat = true;
            corePivot.add(hub);

            const wingUp = markNamedPart(makeMesh(`wing_fin_upper_${side}`, upperWingGeo, matMetal));
            wingUp.position.set(sgn * (L.runeHalfW + 0.006 * S), 0.016 * S, 0);
            if (sgn < 0) wingUp.rotation.y = Math.PI;
            wingUp.userData.allowFloat = true;
            corePivot.add(wingUp);

            const wingLo = makeMesh(`wing_fin_lower_${side}`, lowerWingGeo, matIron);
            wingLo.position.set(sgn * (L.runeHalfW + 0.004 * S), -0.008 * S, 0);
            if (sgn < 0) wingLo.rotation.y = Math.PI;
            wingLo.userData.allowFloat = true;
            corePivot.add(wingLo);

            const wingGlow = makeMesh(`wing_trim_${side}`, trimWingGeo, matCrystal, false);
            wingGlow.position.set(sgn * (L.runeHalfW + 0.006 * S), 0.016 * S, 0);
            if (sgn < 0) wingGlow.rotation.y = Math.PI;
            wingGlow.userData.allowFloat = true;
            corePivot.add(wingGlow);
        }
        upperWingGeo.dispose();
        lowerWingGeo.dispose();
        trimWingGeo.dispose();
        hubGeo.dispose();
    }

    // ---- Optional Counter-Rotating Slipstream Rings (ringCount: 0..2) ----
    const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rSpark, 0)));
    if (ringCount >= 1) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 1.1 }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.38, 0, 0.24] });
        for (let k = 0; k < 2; k++) {
            const arcGeo = makeShockwaveRingGeo(L.rRing1Inner, L.rRing1Outer, L.ringH, {
                radialSeg: 16,
                ringSeg: 3,
                waveCount: 3,
                waveAmp: 0.004 * S,
                arcDeg: 132,
                startDeg: k * 180,
                vfxFadeEnds: true
            });
            const arcMesh = markNamedPart(makeMesh(`ring_1_arc_${k + 1}`, arcGeo, matRingVfx, false));
            arcMesh.userData.allowFloat = true;
            ring1Offset.add(arcMesh);
            arcGeo.dispose();

            const ang = (k * 180 + 66) * Math.PI / 180;
            const rSp = (L.rRing1Inner + L.rRing1Outer) * 0.5;
            const sp = makeMesh(`ring_1_spark_${k + 1}`, sparkGeo, matCrystal, false);
            sp.position.set(Math.cos(ang) * rSp, 0.010 * S, Math.sin(ang) * rSp);
            sp.scale.set(0.85, 1.45, 0.85);
            sp.userData.allowFloat = true;
            ring1Offset.add(sp);
        }
    }

    if (ringCount >= 2) {
        const ring2Pivot = mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: -28, spinAxis: 'y', bobAmpMeters: 0.015 * S, bobHz: 0.9 }
        });
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.34, 0, -0.44] });
        for (let k = 0; k < 2; k++) {
            const arcGeo = makeShockwaveRingGeo(L.rRing2Inner, L.rRing2Outer, L.ringH * 0.85, {
                radialSeg: 16,
                ringSeg: 3,
                waveCount: 4,
                waveAmp: 0.003 * S,
                arcDeg: 124,
                startDeg: k * 180 + 45,
                vfxFadeEnds: true
            });
            const arcMesh = markNamedPart(makeMesh(`ring_2_arc_${k + 1}`, arcGeo, matRingVfx, false));
            arcMesh.userData.allowFloat = true;
            ring2Offset.add(arcMesh);
            arcGeo.dispose();

            const ang = (k * 180 + 107) * Math.PI / 180;
            const rSp = (L.rRing2Inner + L.rRing2Outer) * 0.5;
            const sp = makeMesh(`ring_2_spark_${k + 1}`, sparkGeo, matCrystal, false);
            sp.position.set(Math.cos(ang) * rSp, -0.008 * S, Math.sin(ang) * rSp);
            sp.scale.set(0.75, 1.35, 0.75);
            sp.userData.allowFloat = true;
            ring2Offset.add(sp);
        }
    }
    sparkGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.coreY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_haste_rune_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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