// Asset: floating_damage_number | Pack: world_signifier_pack | OpenPoly3D V1.0 Recipe
// Sculpted 3D arcade combat damage popup with dark-backed beveled digits, crit starburst, and glTF-safe MASK VFX.

export const meta = {
    id: 'floating_damage_number',
    name: 'Floating Damage Number',
    pack: 'world_signifier_pack',
    archetype: 'vfx_signifier',
    rigClass: 'handheld_showcase',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_signifier', 'combat_popup', 'billboard_vfx'],
    sceneTags: ['vfx', 'damage', 'number', 'crit', 'combat', 'ui', 'signifier', 'floating'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crit_amber', options: ['crit_amber', 'crimson_strike', 'arcane_violet', 'emerald_heal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        sparkCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasCritBurst: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Critical Hit Burst', values: { colorway: 'crit_amber', accentColor: '', scale: 1.0, sparkCount: 6, hasCritBurst: true, nightMode: false } },
        compact_min: { label: 'Compact Strike Hit', values: { colorway: 'crimson_strike', accentColor: '', scale: 0.75, sparkCount: 4, hasCritBurst: false, nightMode: false } },
        grand_max: { label: 'Mega Crit Overkill', values: { colorway: 'crit_amber', accentColor: '#FF3B6B', scale: 1.35, sparkCount: 8, hasCritBurst: true, nightMode: false } },
        night_or_state: { label: 'Night Arcane Crit', values: { colorway: 'arcane_violet', accentColor: '#00E5FF', scale: 1.05, sparkCount: 6, hasCritBurst: true, nightMode: true } },
        alt_silhouette: { label: 'Emerald Heal Surge', values: { colorway: 'emerald_heal', accentColor: '', scale: 1.20, sparkCount: 8, hasCritBurst: false, nightMode: false } }
    },
    relatedAssets: ['quest_exclamation_marker', 'status_buff_aura_ring', 'boss_target_reticle', 'loot_rarity_beam'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeBeveledExtrude, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeSlashArcGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crit_amber', 'crimson_strike', 'arcane_violet', 'emerald_heal'], 'crit_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
    const sparkCount = clampInt(options.sparkCount, 4, 8, 6);
    const hasCritBurst = options.hasCritBurst !== undefined ? Boolean(options.hasCritBurst) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, scale: scaleVal, sparkCount, hasCritBurst, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        crit_amber: {
            digit: '#FFF2A6', glow: '#FF9E2C', burst: '#D94826', backing: '#181C26', trim: '#D4A24C',
            ramp: ['#FFFFFF', '#FFE875', '#FF7B1C', '#6B120A'], badgeText: 'CRIT!'
        },
        crimson_strike: {
            digit: '#FFD6D6', glow: '#FF3B5C', burst: '#9E1B32', backing: '#1A161F', trim: '#B8C4D0',
            ramp: ['#FFFFFF', '#FF99A8', '#E0243C', '#4D0814'], badgeText: 'HIT!'
        },
        arcane_violet: {
            digit: '#E6D6FF', glow: '#9D4EDD', burst: '#4B1D8C', backing: '#151828', trim: '#99E6FF',
            ramp: ['#FFFFFF', '#D8B4FE', '#7B2CBF', '#1B0B3B'], badgeText: 'SPELL!'
        },
        emerald_heal: {
            digit: '#D9FFE8', glow: '#2EE59D', burst: '#1C7C54', backing: '#14211D', trim: '#D4A24C',
            ramp: ['#FFFFFF', '#A7F3D0', '#10B981', '#064E3B'], badgeText: 'HEAL+'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crit_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = scaleVal;
    const L = strictLayout({
        S,
        digitW: 0.36 * S,
        digitH: 0.56 * S,
        digitDepth: 0.085 * S,
        digitBevel: 0.018 * S,
        digitStepX: 0.37 * S,
        backScale: 1.18,
        backDepth: 0.072 * S,
        backZ: -0.042 * S,
        spineZ: -0.095 * S,
        coreZ: -0.135 * S,
        ringZ: -0.155 * S,
        rCore: 0.16 * S,
        rShockInner: 0.54 * S,
        rShockOuter: 0.78 * S,
        rSparkOrbit: 0.84 * S,
        rStarOuter: 0.72 * S,
        rStarInner: 0.44 * S,
        bannerW: 0.54 * S,
        bannerH: 0.19 * S,
        bannerD: 0.065 * S,
        bannerY: 0.44 * S
    });

    const texShock = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texSlash = makeVfxAlphaGradient('slash_crescent', { size: 128, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_dmg_backing', 'stone_mineral', {
        color: pal.backing, roughness: 0.88, metalness: 0.06
    });
    const matTrim = makeMat('mat_dmg_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBurstPlate = makeMat('mat_dmg_burst', 'primary_surface', {
        color: pal.burst, roughness: 0.44, metalness: 0.05
    });
    const matDigitFace = makeMat('mat_dmg_digit', 'emissive_core', {
        color: pal.digit, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matShockMask = makeMat('mat_dmg_shock_mask', 'emissive_core', {
        color: '#FFFFFF', map: texShock, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matSlashMask = makeMat('mat_dmg_slash_mask', 'emissive_core', {
        color: '#FFFFFF', map: texSlash, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.76,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.76, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_dmg_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_dmg_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.32,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.62,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.62, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matBannerDecal = makeCanvasDecal('mat_dmg_banner_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.backing;
        ctx.fillRect(6, 6, w - 12, h - 12);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '900 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.badgeText, w * 0.5, h * 0.54, w * 0.80);
    }, {
        width: 256, height: 96, roughness: 0.32, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerMaterialEffect(matShockMask, {
        scrollUV: roleProfile.materialEffects.scrollUV,
        pulseHz: roleProfile.materialEffects.pulseHz,
        pulseAmpRange: roleProfile.materialEffects.pulseAmpRange
    });
    registerMaterialEffect(matSlashMask, {
        scrollUV: [0, -1.6],
        pulseHz: 2.1,
        pulseAmpRange: [0.75, 1.35]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crit_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dmg_backing) matByName.mat_dmg_backing.color.set(p.backing);
        if (matByName.mat_dmg_trim) matByName.mat_dmg_trim.color.set(p.trim);
        if (matByName.mat_dmg_burst) matByName.mat_dmg_burst.color.set(p.burst);
        if (matByName.mat_dmg_digit) matByName.mat_dmg_digit.color.set(p.digit);
        for (const [mName, dInt, nInt] of [
            ['mat_dmg_digit', 0.78, 1.55],
            ['mat_dmg_shock_mask', 0.72, 1.45],
            ['mat_dmg_slash_mask', 0.76, 1.50],
            ['mat_dmg_core_solid', 0.90, 1.75],
            ['mat_dmg_halo_blend', 0.62, 1.30],
            ['mat_dmg_banner_decal', 0.35, 0.95]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const scalePts = (pts, sx, sy) => pts.map(([x, y]) => [x * sx, y * sy]);
    const makeStarPts = (pointsCount, rOut, rIn) => {
        const out = [];
        const total = pointsCount * 2;
        for (let i = 0; i < total; i++) {
            const ang = (i / total) * Math.PI * 2 + Math.PI * 0.08;
            const rr = i % 2 === 0 ? rOut : rIn;
            out.push([Math.cos(ang) * rr, Math.sin(ang) * rr]);
        }
        return out;
    };

    const DIGIT_SHAPES = {
        nine: {
            outer: [
                [-0.36, 0.50], [-0.46, 0.36], [-0.46, 0.02], [-0.34, -0.10],
                [0.14, -0.10], [0.14, -0.26], [-0.38, -0.26], [-0.38, -0.50],
                [0.36, -0.50], [0.46, -0.36], [0.46, 0.36], [0.36, 0.50]
            ],
            holes: [[[-0.16, 0.28], [0.16, 0.28], [0.16, 0.12], [-0.16, 0.12]]]
        },
        seven: {
            outer: [
                [-0.46, 0.50], [-0.46, 0.24], [0.12, 0.24], [-0.26, -0.50],
                [0.06, -0.50], [0.46, 0.28], [0.46, 0.50]
            ],
            holes: []
        },
        five: {
            outer: [
                [-0.42, 0.50], [-0.46, -0.04], [0.12, -0.04], [0.12, -0.26],
                [-0.44, -0.26], [-0.44, -0.50], [0.38, -0.50], [0.46, -0.34],
                [0.46, 0.08], [0.34, 0.18], [-0.14, 0.18], [-0.14, 0.28],
                [0.42, 0.28], [0.42, 0.50]
            ],
            holes: []
        }
    };

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, 0, 0], {
        role: 'billboard_y', order: 'YXZ', axes: ['y'],
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.07 * S, bobHz: 1.2 }
    }));

    const digitsOffset = makeOffsetGroup(floatPivot, 'digits_offset', { rot: [0, 0, 0.045], pos: [0, 0, 0] });

    const digitSpecs = [
        { key: 'nine', label: 'digit_9', x: hasCritBurst ? -L.digitStepX * 1.18 : -L.digitStepX, y: 0.03 * S, rotZ: 0.05 },
        { key: 'seven', label: 'digit_7', x: hasCritBurst ? -L.digitStepX * 0.18 : 0, y: 0.06 * S, rotZ: -0.02 },
        { key: 'five', label: 'digit_5', x: hasCritBurst ? L.digitStepX * 0.80 : L.digitStepX, y: 0.01 * S, rotZ: -0.05 }
    ];

    const spineGeo = makeRoundedBox(0.11 * S, 0.34 * S, 0.045 * S, 0.015 * S, { segments: 2, smoothness: 2.3 });
    for (const d of digitSpecs) {
        const shape = DIGIT_SHAPES[d.key];
        const frontPts = scalePts(shape.outer, L.digitW, L.digitH);
        const frontHoles = shape.holes.map(h => scalePts(h, L.digitW, L.digitH));
        const frontGeo = makeBeveledExtrude(frontPts, L.digitDepth, L.digitBevel, {
            axis: 'z', bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.12, holes: frontHoles
        });
        const frontMesh = markNamedPart(makeMesh(`vfx_${d.label}_front`, frontGeo, matDigitFace));
        frontMesh.position.set(d.x, d.y, 0.018 * S);
        frontMesh.rotation.z = d.rotZ;
        frontMesh.userData.allowFloat = true;
        digitsOffset.add(frontMesh);
        frontGeo.dispose();

        const backPts = scalePts(shape.outer, L.digitW * L.backScale, L.digitH * L.backScale);
        const backGeo = makeBeveledExtrude(backPts, L.backDepth, L.digitBevel * 0.9, {
            axis: 'z', bevelSegments: 2, smoothBevel: true
        });
        const backMesh = makeMesh(`vfx_${d.label}_backing`, backGeo, matBacking);
        backMesh.position.set(d.x, d.y, L.backZ);
        backMesh.rotation.z = d.rotZ;
        backMesh.userData.allowFloat = true;
        digitsOffset.add(backMesh);
        backGeo.dispose();

        const spineMesh = makeMesh(`vfx_${d.label}_rear_spine`, spineGeo, matTrim);
        spineMesh.position.set(d.x, d.y, L.spineZ);
        spineMesh.rotation.z = d.rotZ;
        spineMesh.userData.allowFloat = true;
        digitsOffset.add(spineMesh);
    }
    spineGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0.02 * S, L.coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 26, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const orbGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1));
    const corePair = makeVolumetricShellPair('vfx_damage_core', orbGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(corePair.group);
    orbGeo.dispose();

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', floatPivot, [0, 0.02 * S, L.ringZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: -20, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rShockInner, L.rShockOuter, 0.065 * S, {
            arcDeg: 102, startDeg: a * 120 + 10, waveCount: 3, waveAmp: 0.03 * S
        });
        arcGeo.rotateX(Math.PI * 0.5);
        const arcMesh = makeMesh(`vfx_impact_arc_${a + 1}`, arcGeo, matShockMask, false);
        arcMesh.userData.allowFloat = true;
        ringPivot.add(arcMesh);
        arcGeo.dispose();
    }

    const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.072 * S, 0)));
    for (let i = 0; i < sparkCount; i++) {
        const ang = (i / sparkCount) * Math.PI * 2 + 0.25;
        const rOrb = L.rSparkOrbit * (i % 2 === 0 ? 1.04 : 0.88);
        const spark = makeMesh(`vfx_impact_spark_${i + 1}`, sparkGeo, i % 2 === 0 ? matDigitFace : matTrim);
        spark.position.set(Math.cos(ang) * rOrb, Math.sin(ang) * rOrb * 0.78, (i % 2 === 0 ? 0.06 : -0.05) * S);
        spark.rotation.set(0.35, ang, ang + 0.4);
        spark.scale.set(0.85, 1.45, 0.85);
        spark.userData.allowFloat = true;
        ringPivot.add(spark);
    }
    sparkGeo.dispose();

    if (hasCritBurst) {
        const exclX = L.digitStepX * 1.56;
        const exclBarPts = scalePts([[-0.16, 0.48], [-0.10, -0.10], [0.10, -0.10], [0.16, 0.48]], L.digitW, L.digitH);
        const exclBarGeo = makeBeveledExtrude(exclBarPts, L.digitDepth, L.digitBevel * 0.85, { axis: 'z', bevelSegments: 2, smoothBevel: true });
        const exclBar = markNamedPart(makeMesh('vfx_crit_excl_bar', exclBarGeo, matDigitFace));
        exclBar.position.set(exclX, 0.05 * S, 0.022 * S);
        exclBar.rotation.z = -0.10;
        exclBar.userData.allowFloat = true;
        digitsOffset.add(exclBar);
        exclBarGeo.dispose();

        const exclBackPts = scalePts([[-0.22, 0.54], [-0.15, -0.16], [0.15, -0.16], [0.22, 0.54]], L.digitW, L.digitH);
        const exclBackGeo = makeBeveledExtrude(exclBackPts, L.backDepth, L.digitBevel * 0.8, { axis: 'z', bevelSegments: 2, smoothBevel: true });
        const exclBack = makeMesh('vfx_crit_excl_backing', exclBackGeo, matBacking);
        exclBack.position.set(exclX, 0.05 * S, L.backZ);
        exclBack.rotation.z = -0.10;
        exclBack.userData.allowFloat = true;
        digitsOffset.add(exclBack);
        exclBackGeo.dispose();

        const dotGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
        const exclDot = makeMesh('vfx_crit_excl_dot', dotGeo, matDigitFace);
        exclDot.position.set(exclX - 0.02 * S, -0.19 * S, 0.022 * S);
        exclDot.userData.allowFloat = true;
        digitsOffset.add(exclDot);
        dotGeo.dispose();

        const starOuterGeo = makeBeveledExtrude(makeStarPts(9, L.rStarOuter * 1.08, L.rStarInner * 1.06), 0.045 * S, 0.012 * S, {
            axis: 'z', bevelSegments: 2, smoothBevel: true
        });
        const starBack = markNamedPart(makeMesh('vfx_crit_starburst_backing', starOuterGeo, matBacking));
        starBack.position.set(0, 0, -0.042 * S);
        starBack.userData.allowFloat = true;
        ringPivot.add(starBack);
        starOuterGeo.dispose();

        const starInnerGeo = makeBeveledExtrude(makeStarPts(9, L.rStarOuter * 0.96, L.rStarInner * 0.94), 0.040 * S, 0.010 * S, {
            axis: 'z', bevelSegments: 2, smoothBevel: true
        });
        const starFront = makeMesh('vfx_crit_starburst_plate', starInnerGeo, matBurstPlate);
        starFront.position.set(0, 0, 0.008 * S);
        starFront.userData.allowFloat = true;
        ringPivot.add(starFront);
        starInnerGeo.dispose();

        for (const [idx, rotZ] of [0.35, Math.PI + 0.35].entries()) {
            const slashGeo = makeSlashArcGeo(L.rStarInner * 1.15, L.rStarOuter * 1.24, { arcDeg: 135, archY: 0.04 * S });
            slashGeo.rotateX(Math.PI * 0.5);
            const slashMesh = makeMesh(`vfx_crit_slash_${idx + 1}`, slashGeo, matSlashMask, false);
            slashMesh.position.set(0, 0, 0.032 * S);
            slashMesh.rotation.z = rotZ;
            slashMesh.userData.allowFloat = true;
            ringPivot.add(slashMesh);
            slashGeo.dispose();
        }

        const bannerGeo = makeRoundedBox(L.bannerW, L.bannerH, L.bannerD, 0.022 * S, { segments: 2, smoothness: 2.3 });
        const bannerMesh = markNamedPart(makeMesh('vfx_crit_banner_tablet', bannerGeo, matTrim));
        bannerMesh.position.set(-0.08 * S, L.bannerY, 0.010 * S);
        bannerMesh.rotation.z = 0.08;
        bannerMesh.userData.allowFloat = true;
        digitsOffset.add(bannerMesh);
        bannerGeo.dispose();

        const bannerDecal = mountSurfaceDecal('vfx_crit_banner_decal', bannerMesh, matBannerDecal, [L.bannerW * 0.88, L.bannerH * 0.82], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
        if (bannerDecal) bannerDecal.userData.allowFloat = true;
    }

    addSocket('vfx_origin', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_damage_number', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}