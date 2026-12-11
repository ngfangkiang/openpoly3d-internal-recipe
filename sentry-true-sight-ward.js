// Asset: sentry_true_sight_ward | Pack: world_signifier_pack | OpenPoly3D V1.0 Recipe
// Sculpted MOBA True Sight Sentry Ward: dark-backed ground rune plinth, winged sentinel totem,
// counter-rotating MASK rune rings, and levitating True Sight Eye with zero-sort-flicker volumetric core.

export const meta = {
    id: 'sentry_true_sight_ward',
    name: 'Sentry True Sight Ward',
    pack: 'world_signifier_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['vision_beacon', 'rotary_rune', 'night_beacon', 'true_sight_signifier'],
    sceneTags: ['vfx', 'ward', 'sentry', 'true_sight', 'beacon', 'rune', 'arcane', 'moba', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'true_sight_blue', options: ['true_sight_blue', 'observer_gold', 'void_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        wardHeight: { type: 'number', group: 'proportion', default: 1.55, min: 1.2, max: 1.95, step: 0.15 },
        shardCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasDetectionDome: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'True Sight Sentry',
            values: { colorway: 'true_sight_blue', accentColor: '', radius: 1.0, wardHeight: 1.55, shardCount: 6, hasDetectionDome: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Observer Totem',
            values: { colorway: 'observer_gold', accentColor: '', radius: 0.75, wardHeight: 1.2, shardCount: 4, hasDetectionDome: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Void Sentinel',
            values: { colorway: 'void_violet', accentColor: '', radius: 1.35, wardHeight: 1.95, shardCount: 8, hasDetectionDome: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night True Sight Pulse',
            values: { colorway: 'true_sight_blue', accentColor: '#00E5FF', radius: 1.05, wardHeight: 1.65, shardCount: 6, hasDetectionDome: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Solar Beacon Spire',
            values: { colorway: 'observer_gold', accentColor: '#FFD54F', radius: 1.2, wardHeight: 1.8, shardCount: 8, hasDetectionDome: false, nightMode: false }
        }
    },
    relatedAssets: ['observer_vision_ward', 'arcane_rune_pedestal', 'truesight_sentinel_tower', 'mystic_teleporter_pad'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferPropVfxRoleProfile, makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo,
        makeErodedVortexGeo, makeLightningBoltGeo, makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['true_sight_blue', 'observer_gold', 'void_violet'], 'true_sight_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const wardHeight = clamp(options.wardHeight, 1.2, 1.95, 1.55);
    const shardCount = clampInt(options.shardCount, 4, 8, 6);
    const hasDetectionDome = options.hasDetectionDome !== undefined ? Boolean(options.hasDetectionDome) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, wardHeight, shardCount, hasDetectionDome, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        true_sight_blue: {
            ramp: ['#FFFFFF', '#99F6FF', '#0088FF', '#101F4D'],
            glow: '#00E5FF',
            iris: '#22C8FF',
            stone: '#485266',
            metal: '#D4A24C',
            trim: '#2E3646'
        },
        observer_gold: {
            ramp: ['#FFFFFF', '#FFF2A6', '#F2A93B', '#5C3808'],
            glow: '#FFAE2B',
            iris: '#FFD24C',
            stone: '#5B5347',
            metal: '#E0B25B',
            trim: '#3D342C'
        },
        void_violet: {
            ramp: ['#FFF0FF', '#E199FF', '#8E2DE2', '#260A42'],
            glow: '#C44DFF',
            iris: '#D975FF',
            stone: '#413952',
            metal: '#C29A63',
            trim: '#292238'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.true_sight_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = radius;
    const L = strictLayout({
        S,
        H: wardHeight,
        rRingInner: radius * 0.56,
        rRingOuter: radius * 0.96,
        rPlinth: radius * 0.34,
        plinthH: wardHeight * 0.16,
        rStalkBot: radius * 0.145,
        rStalkTop: radius * 0.095,
        stalkTopY: wardHeight * 0.62,
        eyeY: wardHeight * 0.78,
        rEye: radius * 0.21,
        wingSpan: radius * 0.48,
        wingH: wardHeight * 0.38,
        crestW: radius * 0.22,
        crestH: wardHeight * 0.18,
        scanH: wardHeight * 0.88
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texScan = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_vfx_backing', 'stone_mineral', {
        color: '#161C28', roughness: 0.90, metalness: 0.04, microKind: 'stone'
    });
    const matStone = makeMat('mat_ward_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.06, microKind: 'stone', weathering: 'subtle'
    });
    const matMetal = makeMat('mat_ward_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matTrim = makeMat('mat_ward_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.78
    });
    const matEyeSclera = makeMat('mat_eye_sclera', 'glass_clear', {
        color: '#ECF7FF', roughness: 0.12, metalness: 0.10
    });
    const matEyePupil = makeMat('mat_eye_pupil', 'secondary_trim', {
        color: '#0D1320', roughness: 0.10, metalness: 0.16
    });
    const matRuneMask = makeMat('mat_vfx_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_vfx_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matScanMask = makeMat('mat_vfx_scan_mask', 'emissive_core', {
        color: '#FFFFFF', map: texScan, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_vfx_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_vfx_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matCrestDecal = makeCanvasDecal('decal_ward_seal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.fillStyle = '#141B29';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.92, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx - rOuter * 0.68, cy);
        ctx.quadraticCurveTo(cx, cy - rOuter * 0.56, cx + rOuter * 0.68, cy);
        ctx.quadraticCurveTo(cx, cy + rOuter * 0.56, cx - rOuter * 0.68, cy);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#0D1320';
        ctx.beginPath();
        ctx.ellipse(cx, cy, rOuter * 0.06, rOuter * 0.17, 0, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.26, metalness: 0.25,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const fxCfg = roleProfile.materialEffects || { scrollUV: [0.38, 0], pulseHz: 1.5, pulseAmpRange: [0.75, 1.30] };
    registerMaterialEffect(matGlyphMask, { scrollUV: [0.38, 0], pulseHz: fxCfg.pulseHz || 1.5, pulseAmpRange: fxCfg.pulseAmpRange || [0.75, 1.30] });
    registerMaterialEffect(matScanMask, { scrollUV: [0, -1.25], pulseHz: 1.85, pulseAmpRange: [0.70, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.true_sight_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ward_stone) matByName.mat_ward_stone.color.set(p.stone);
        if (matByName.mat_ward_brass) matByName.mat_ward_brass.color.set(p.metal);
        if (matByName.mat_ward_trim) matByName.mat_ward_trim.color.set(p.trim);
        for (const [mName, dInt, nInt] of [
            ['mat_vfx_rune_mask', 0.85, 1.65],
            ['mat_vfx_glyph_mask', 0.78, 1.55],
            ['mat_vfx_scan_mask', 0.72, 1.48],
            ['mat_vfx_core_solid', 0.95, 1.85],
            ['mat_vfx_halo_blend', 0.65, 1.35],
            ['decal_ward_seal', 0.45, 1.25]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Daylight Dark-Backing Disc & Carved Stone Plinth
    const backingGeo = makeLatheProfile([
        [0, 0], [L.rRingOuter * 1.04, 0], [L.rRingOuter * 1.04, 0.015 * S],
        [L.rRingOuter * 0.98, 0.022 * S], [L.rPlinth * 1.12, 0.022 * S], [0, 0.016 * S]
    ], 28);
    const backingMesh = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.010 * S], [L.rPlinth, 0.010 * S], [L.rPlinth * 0.96, L.plinthH * 0.35],
        [L.rPlinth * 0.78, L.plinthH * 0.72], [L.rPlinth * 0.62, L.plinthH], [0, L.plinthH]
    ], 8));
    const plinthMesh = markNamedPart(makeMesh('ward_plinth_base', plinthGeo, matStone));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const plinthRimGeo = makeLatheProfile([
        [0, L.plinthH * 0.74], [L.rPlinth * 0.84, L.plinthH * 0.74],
        [L.rPlinth * 0.84, L.plinthH * 0.90], [L.rPlinth * 0.66, L.plinthH * 0.96], [0, L.plinthH * 0.96]
    ], 16);
    const plinthRim = makeMesh('ward_plinth_brass_rim', plinthRimGeo, matMetal);
    animGroup.add(plinthRim);
    plinthRimGeo.dispose();

    const talonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.plinthH * 0.95, 0.24 * S, 0.022 * S, 2, 2.35, 0.78));
    const rivetGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);
    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2 + Math.PI / 3;
        const talon = makeMesh(`ward_anchor_talon_${i + 1}`, talonGeo, matTrim);
        talon.position.set(Math.sin(ang) * L.rPlinth * 0.86, L.plinthH * 0.44, Math.cos(ang) * L.rPlinth * 0.86);
        talon.rotation.set(0.16, ang, 0);
        animGroup.add(talon);
        for (let r = 0; r < 2; r++) {
            const rAng = ang + (r === 0 ? -0.32 : 0.32);
            const rv = makeMesh(`ward_plinth_rivet_${i * 2 + r + 1}`, rivetGeo, matMetal);
            rv.position.set(Math.sin(rAng) * L.rPlinth * 0.82, L.plinthH * 0.84, Math.cos(rAng) * L.rPlinth * 0.82);
            animGroup.add(rv);
        }
    }
    talonGeo.dispose();
    rivetGeo.dispose();

    // 2. Sculpted Sentinel Totem Stalk, Collars, Twin Wings & Front/Rear Detail
    const stalkGeo = makeLatheProfile([
        [0, L.plinthH - 0.025 * S], [L.rStalkBot, L.plinthH - 0.025 * S],
        [L.rStalkBot * 0.84, L.plinthH + (L.stalkTopY - L.plinthH) * 0.42],
        [L.rStalkTop, L.stalkTopY - 0.08 * S],
        [L.rStalkTop * 1.38, L.stalkTopY],
        [L.rStalkTop * 0.92, L.stalkTopY + 0.055 * S],
        [0, L.stalkTopY + 0.055 * S]
    ], 12);
    const stalkMesh = markNamedPart(makeMesh('ward_totem_stalk', stalkGeo, matStone));
    animGroup.add(stalkMesh);
    stalkGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, -0.032 * S], [L.rStalkBot * 1.18, -0.032 * S],
        [L.rStalkBot * 1.24, 0], [L.rStalkBot * 1.18, 0.032 * S], [0, 0.032 * S]
    ], 16);
    const collarLow = makeMesh('ward_collar_low', collarGeo, matMetal);
    collarLow.position.set(0, L.plinthH + (L.stalkTopY - L.plinthH) * 0.32, 0);
    animGroup.add(collarLow);
    const collarHigh = makeMesh('ward_collar_high', collarGeo, matMetal);
    collarHigh.position.set(0, L.stalkTopY - 0.02 * S, 0);
    collarHigh.scale.set(0.92, 1.15, 0.92);
    animGroup.add(collarHigh);
    collarGeo.dispose();

    const wingPtsR = [
        [0.05 * S, 0.0],
        [0.24 * S, 0.06 * S],
        [L.wingSpan, L.wingH * 0.56],
        [L.wingSpan * 0.78, L.wingH],
        [L.wingSpan * 0.56, L.wingH * 0.78],
        [0.19 * S, L.wingH * 0.32],
        [0.04 * S, 0.14 * S]
    ];
    const wingPtsL = wingPtsR.map(([x, y]) => [-x, y]).reverse();
    const wingGeoR = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPtsR, 0.065 * S, 0.014 * S, { bevelSegments: 2 }));
    const wingGeoL = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPtsL, 0.065 * S, 0.014 * S, { bevelSegments: 2 }));
    const wingR = markNamedPart(makeMesh('ward_sentinel_wing_r', wingGeoR, matTrim));
    wingR.position.set(0, L.stalkTopY - 0.05 * S, -0.032 * S);
    animGroup.add(wingR);
    const wingL = markNamedPart(makeMesh('ward_sentinel_wing_l', wingGeoL, matTrim));
    wingL.position.set(0, L.stalkTopY - 0.05 * S, -0.032 * S);
    animGroup.add(wingL);
    wingGeoR.dispose();
    wingGeoL.dispose();

    for (const [sgn, tag] of [[1, 'r'], [-1, 'l']]) {
        const trimCurve = [
            [sgn * 0.09 * S, L.stalkTopY + 0.01 * S, 0.032 * S],
            [sgn * L.wingSpan * 0.72, L.stalkTopY + L.wingH * 0.44, 0.034 * S],
            [sgn * L.wingSpan * 0.74, L.stalkTopY + L.wingH * 0.84, 0.022 * S]
        ];
        const trimGeo = makeTaperedTube(trimCurve, [0.020 * S, 0.024 * S, 0.012 * S], 12, 8, { profile: 'd_trim', normalHint: [0, 0, 1] });
        animGroup.add(makeMesh(`ward_wing_trim_${tag}`, trimGeo, matMetal));
        trimGeo.dispose();
    }

    const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crestW, L.crestH, 0.075 * S, 0.018 * S, 2, 2.35, 0.88));
    const crestMesh = markNamedPart(makeMesh('ward_front_crest', crestGeo, matMetal));
    crestMesh.position.set(0, L.stalkTopY - 0.02 * S, L.rStalkTop * 1.18);
    animGroup.add(crestMesh);
    crestGeo.dispose();

    mountSurfaceDecal('ward_crest_eye_decal', crestMesh, matCrestDecal, [L.crestW * 0.72, L.crestW * 0.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const rearFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.wingH * 0.62, 0.16 * S, 0.016 * S, 2, 2.3, 0.76));
    const rearFin = makeMesh('ward_rear_fin', rearFinGeo, matTrim);
    rearFin.position.set(0, L.stalkTopY + 0.05 * S, -L.rStalkTop * 1.35);
    rearFin.rotation.set(-0.24, 0, 0);
    animGroup.add(rearFin);
    rearFinGeo.dispose();

    // 3. Outer Counter-Rotating Ground Rune Ring & Floating Ward Shards
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.028 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const outerDiscGeo = new THREE.RingGeometry(L.rRingInner * 0.70, L.rRingOuter, 32);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('vfx_ground_rune_disc', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.095 * S, 0)));
    const shardCapGeo = makeLatheProfile([[0, -0.018 * S], [0.058 * S, -0.018 * S], [0.044 * S, 0.018 * S], [0, 0.018 * S]], 6);
    for (let i = 0; i < shardCount; i++) {
        const ang = (i / shardCount) * Math.PI * 2;
        const rOrb = L.rRingOuter * 0.86;
        const shY = 0.20 * S + (i % 2) * 0.16 * S;
        const sh = makeMesh(`vfx_rune_shard_${i + 1}`, shardGeo, matStone);
        sh.position.set(Math.cos(ang) * rOrb, shY, Math.sin(ang) * rOrb);
        sh.rotation.set(0.22 + (rand() - 0.5) * 0.12, ang, 0.18);
        sh.scale.set(0.85, 1.45, 0.85);
        sh.userData.allowFloat = true;
        ringOuterPivot.add(sh);

        const cap = makeMesh(`vfx_rune_shard_cap_${i + 1}`, shardCapGeo, matMetal);
        cap.position.set(Math.cos(ang) * rOrb, shY - 0.10 * S, Math.sin(ang) * rOrb);
        cap.rotation.set(0, ang, 0);
        cap.userData.allowFloat = true;
        ringOuterPivot.add(cap);
    }
    shardGeo.dispose();
    shardCapGeo.dispose();

    // 4. Inner Counter-Rotating True Sight Glyph Ring & Optional Detection Scan Funnel
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.eyeY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0.04, bobHz: 0.9 }
    }));
    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rEye * 1.65, L.rEye * 2.15, 0.11 * S, {
            arcDeg: 102, startDeg: a * 120, waveCount: 3
        });
        const arcM = makeMesh(`vfx_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcM.userData.allowFloat = true;
        ringInnerPivot.add(arcM);
        arcGeo.dispose();
    }

    if (hasDetectionDome) {
        const scanGeo = makeErodedVortexGeo(0.26 * S, 0.72 * S, L.scanH, {
            radialSeg: 20, heightSeg: 8, twistTurns: 1.15
        });
        const scanMesh = markNamedPart(makeMesh('vfx_truesight_scan_funnel', scanGeo, matScanMask, false));
        scanMesh.position.set(0, -L.eyeY + 0.05 * S, 0);
        scanMesh.userData.allowFloat = true;
        ringInnerPivot.add(scanMesh);
        scanGeo.dispose();

        for (let b = 0; b < 3; b++) {
            const bAng = (b / 3) * Math.PI * 2 + 0.45;
            const pA = [Math.cos(bAng) * L.rEye * 1.85, -0.06 * S, Math.sin(bAng) * L.rEye * 1.85];
            const pB = [Math.cos(bAng) * L.rEye * 1.15, 0.22 * S, Math.sin(bAng) * L.rEye * 1.15];
            const boltGeo = makeLightningBoltGeo(pA, pB, { segments: 7, jaggedness: 0.035 * S, radius: 0.012 * S, branches: 1, seed: 101 + b * 17 });
            const boltMesh = makeMesh(`vfx_truesight_arc_${b + 1}`, boltGeo, matCoreSolid, false);
            boltMesh.userData.allowFloat = true;
            ringInnerPivot.add(boltMesh);
            boltGeo.dispose();
        }
    }

    // 5. Levitating True Sight Eye Core (float_pivot -> core_pivot)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.eyeY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.95 }
    }));
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 25], y: [-180, 180] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const eyeOrbGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rEye, 2));
    const eyeShell = makeVolumetricShellPair('ward_true_sight_core', eyeOrbGeo, matCoreSolid, matHaloBlend, { coreScale: 0.74 });
    eyeShell.coreMesh.userData.allowFloat = true;
    eyeShell.haloMesh.userData.allowFloat = true;
    corePivot.add(eyeShell.group);
    eyeOrbGeo.dispose();

    const scleraGeo = new THREE.SphereGeometry(L.rEye * 0.78, 18, 14);
    scleraGeo.scale(1.0, 0.92, 0.55);
    const scleraMesh = makeMesh('ward_eye_sclera', scleraGeo, matEyeSclera, false);
    scleraMesh.position.set(0, 0, L.rEye * 0.36);
    scleraMesh.userData.allowFloat = true;
    corePivot.add(scleraMesh);
    scleraGeo.dispose();

    const irisGeo = new THREE.CylinderGeometry(L.rEye * 0.38, L.rEye * 0.38, 0.025 * S, 18);
    irisGeo.rotateX(Math.PI * 0.5);
    const irisMesh = makeMesh('ward_eye_iris', irisGeo, matCoreSolid, false);
    irisMesh.position.set(0, 0, L.rEye * 0.76);
    irisMesh.userData.allowFloat = true;
    corePivot.add(irisMesh);
    irisGeo.dispose();

    const pupilGeo = new THREE.SphereGeometry(L.rEye * 0.24, 12, 10);
    pupilGeo.scale(0.36, 1.08, 0.38);
    const pupilMesh = makeMesh('ward_eye_pupil', pupilGeo, matEyePupil, false);
    pupilMesh.position.set(0, 0, L.rEye * 0.80);
    pupilMesh.userData.allowFloat = true;
    corePivot.add(pupilMesh);
    pupilGeo.dispose();

    const backCapGeo = makeLatheProfile([
        [0, 0], [L.rEye * 0.68, 0], [L.rEye * 0.56, 0.065 * S], [L.rEye * 0.24, 0.11 * S], [0, 0.12 * S]
    ], 14);
    backCapGeo.rotateX(-Math.PI * 0.5);
    const backCap = makeMesh('ward_eye_back_cap', backCapGeo, matMetal);
    backCap.position.set(0, 0, -L.rEye * 0.56);
    backCap.userData.allowFloat = true;
    corePivot.add(backCap);
    backCapGeo.dispose();

    for (const [sgnY, tag] of [[1, 'top'], [-1, 'bot']]) {
        const lidPts = [];
        for (let k = 0; k <= 6; k++) {
            const u = (k / 6) * 2 - 1;
            const x = u * L.rEye * 1.18;
            const y = sgnY * (L.rEye * 0.82 * (1 - 0.52 * u * u));
            const z = L.rEye * 0.45 * (1 - 0.65 * u * u);
            lidPts.push([x, y, z]);
        }
        const lidGeo = makeTaperedTube(lidPts, [0.016 * S, 0.028 * S, 0.032 * S, 0.028 * S, 0.016 * S], 16, 8, {
            profile: 'd_trim', normalHint: [0, sgnY, 0.4]
        });
        const lidMesh = makeMesh(`ward_eyelid_${tag}`, lidGeo, matMetal);
        lidMesh.userData.allowFloat = true;
        corePivot.add(lidMesh);
        lidGeo.dispose();
    }

    const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
    const crownGem = makeMesh('ward_crown_gem', crownGemGeo, matCoreSolid, false);
    crownGem.position.set(0, L.rEye * 1.48, 0);
    crownGem.scale.set(0.75, 1.55, 0.75);
    crownGem.userData.allowFloat = true;
    floatPivot.add(crownGem);
    crownGemGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`vfx_core_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * L.rEye * 1.68, (m % 2 === 0 ? 0.14 : -0.14) * S, Math.sin(ma) * L.rEye * 1.68);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    // 6. Standard Sockets & Analytical Colliders
    addSocket('vfx_origin', animGroup, [0, L.eyeY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider([backingMesh, plinthMesh], { name: 'col_ward_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([stalkMesh, wingL, wingR, crestMesh], { name: 'col_ward_totem', type: 'capsule', parentNode: animGroup, layer: 'prop' });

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