// Asset: volumetric_light_cone | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Sculpted volumetric light cone with grounded metallic emitter bezel, dual-layer MASK beam curtains, and floating prism core.
// Zero-flicker glTF 2.0 architecture: alphaTest MASK ribbons/curtains + single BLEND halo shell.

export const meta = {
    id: 'volumetric_light_cone',
    name: 'Volumetric Light Cone',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'light_beam', 'rotary_beacon', 'night_beacon'],
    sceneTags: ['vfx', 'light', 'cone', 'beam', 'spotlight', 'beacon', 'volumetric'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'solar_beam', options: ['solar_beam', 'arcane_cyan', 'celestial_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.00, min: 0.70, max: 1.30, step: 0.15 },
        coneHeight: { type: 'number', group: 'proportion', default: 2.10, min: 1.50, max: 2.70, step: 0.30 },
        moteCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasGlyphRibbons: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Solar Light Cone', values: { colorway: 'solar_beam', accentColor: '', radius: 1.00, coneHeight: 2.10, moteCount: 6, hasGlyphRibbons: true, nightMode: false } },
        compact_min: { label: 'Compact Scan Cone', values: { colorway: 'arcane_cyan', accentColor: '', radius: 0.70, coneHeight: 1.50, moteCount: 4, hasGlyphRibbons: false, nightMode: false } },
        grand_max: { label: 'Grand Celestial Spire', values: { colorway: 'celestial_violet', accentColor: '', radius: 1.30, coneHeight: 2.70, moteCount: 8, hasGlyphRibbons: true, nightMode: false } },
        night_or_state: { label: 'Night Beacon Surge', values: { colorway: 'solar_beam', accentColor: '#FF9E2C', radius: 0.85, coneHeight: 2.10, moteCount: 6, hasGlyphRibbons: true, nightMode: true } },
        alt_silhouette: { label: 'Wide Cyan Spotlight', values: { colorway: 'arcane_cyan', accentColor: '#00E5FF', radius: 1.15, coneHeight: 1.80, moteCount: 8, hasGlyphRibbons: false, nightMode: false } }
    },
    relatedAssets: ['golden_arcane_vortex_rune', 'arcane_beacon_pillar', 'holo_scan_emitter', 'starlight_orb_totem'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeErodedVortexGeo, makeShockwaveRingGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['solar_beam', 'arcane_cyan', 'celestial_violet'], 'solar_beam');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.70, 1.30, 1.00);
    const coneHeight = clamp(options.coneHeight, 1.50, 2.70, 2.10);
    const moteCount = clampInt(options.moteCount, 4, 8, 6);
    const hasGlyphRibbons = options.hasGlyphRibbons !== undefined ? Boolean(options.hasGlyphRibbons) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, coneHeight, moteCount, hasGlyphRibbons, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        solar_beam: {
            ramp: ['#FFFFFF', '#FFF2A6', '#FF9E2C', '#6B3608'],
            glow: '#FF9E2C',
            metal: '#484E5A',
            trim: '#D4A24C',
            backing: '#1B1E24'
        },
        arcane_cyan: {
            ramp: ['#FFFFFF', '#99F6FF', '#00B8FF', '#12245C'],
            glow: '#00E5FF',
            metal: '#3A4554',
            trim: '#8BA8C4',
            backing: '#141B24'
        },
        celestial_violet: {
            ramp: ['#FFFFFF', '#E7B8FF', '#9B4DFF', '#260E4F'],
            glow: '#C77DFF',
            metal: '#3F3A52',
            trim: '#D4A24C',
            backing: '#1A1626'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.solar_beam;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S: radius,
        rBacking: radius * 0.88,
        rEmitterBase: radius * 0.54,
        rEmitterTop: radius * 0.36,
        emitterH: 0.14 * radius,
        rLens: radius * 0.25,
        rConeBot: radius * 0.24,
        rConeTop: radius * 0.88,
        rInnerTop: radius * 0.56,
        coneH: coneHeight,
        coneStartY: 0.11 * radius,
        coreY: 0.14 * radius + coneHeight * 0.44,
        rCore: radius * 0.22,
        coreH: coneHeight * 0.62,
        rCrown: radius * 0.78,
        crownY: 0.14 * radius + coneHeight * 0.84,
        moteCount,
        hasGlyphRibbons
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texBeam = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texSwirl = makeVfxFlipbookTexture('magic_swirl', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_cone_backing', 'stone_mineral', {
        color: pal.backing, roughness: 0.90, metalness: 0.04
    });
    const matMetal = makeMat('mat_emitter_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.84, microTexture: true, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_emitter_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matLens = makeMat('mat_emitter_lens', 'glass_clear', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matRuneMask = makeMat('mat_cone_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeamMask = makeMat('mat_cone_beam_mask', 'emissive_core', {
        color: '#FFFFFF', map: texBeam, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.75,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.75, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matRibbonMask = makeMat('mat_cone_ribbon_mask', 'emissive_core', {
        color: '#FFFFFF', map: texSwirl, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.82,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.82, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_cone_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_cone_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matEmitterDecal = makeCanvasDecal('mat_emitter_seal_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * w * 0.22, cy + Math.sin(a) * w * 0.22);
            ctx.lineTo(cx + Math.cos(a) * w * 0.42, cy + Math.sin(a) * w * 0.42);
            ctx.stroke();
        }
    }, {
        size: 256, clipCircle: true, roughness: 0.28, metalness: 0.25,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.55,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerMaterialEffect(matBeamMask, {
        scrollUV: [0, -1.15],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.4,
        pulseAmpRange: [0.75, 1.30]
    });
    registerMaterialEffect(matRibbonMask, {
        flipbookGrid: [4, 4],
        flipbookFps: roleProfile.materialEffects.flipbookFps || 16,
        pulseHz: 1.6,
        pulseAmpRange: [0.75, 1.35]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.solar_beam;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cone_backing) matByName.mat_cone_backing.color.set(p.backing);
        if (matByName.mat_emitter_metal) matByName.mat_emitter_metal.color.set(p.metal);
        if (matByName.mat_emitter_trim) matByName.mat_emitter_trim.color.set(p.trim);
        for (const [mName, dInt, nInt] of [
            ['mat_emitter_lens', 0.95, 1.75],
            ['mat_cone_rune_mask', 0.80, 1.55],
            ['mat_cone_beam_mask', 0.75, 1.50],
            ['mat_cone_ribbon_mask', 0.82, 1.60],
            ['mat_cone_core_solid', 0.95, 1.80],
            ['mat_cone_halo_blend', 0.65, 1.35],
            ['mat_emitter_seal_decal', 0.55, 1.25]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rBacking, 0],
        [L.rBacking, 0.012],
        [L.rBacking * 0.94, 0.016],
        [0, 0.016]
    ], 24);
    const backing = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    const housingGeo = makeLatheProfile([
        [0, 0.010],
        [L.rEmitterBase, 0.010],
        [L.rEmitterBase, L.emitterH * 0.34],
        [L.rEmitterBase * 0.86, L.emitterH * 0.58],
        [L.rEmitterTop * 1.08, L.emitterH * 0.88],
        [L.rEmitterTop, L.emitterH],
        [0, L.emitterH]
    ], 24);
    const housing = markNamedPart(makeMesh('emitter_housing_base', housingGeo, matMetal));
    animGroup.add(housing);
    housingGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, L.emitterH * 0.78],
        [L.rEmitterTop * 1.12, L.emitterH * 0.78],
        [L.rEmitterTop * 1.14, L.emitterH * 0.96],
        [L.rEmitterTop * 0.96, L.emitterH * 1.06],
        [L.rLens * 1.02, L.emitterH * 1.06],
        [L.rLens * 0.96, L.emitterH * 0.92],
        [0, L.emitterH * 0.92]
    ], 24);
    const collar = markNamedPart(makeMesh('emitter_trim_collar', collarGeo, matTrim));
    animGroup.add(collar);
    collarGeo.dispose();

    const lensGeo = makeLatheProfile([
        [0, L.emitterH * 0.88],
        [L.rLens, L.emitterH * 0.88],
        [L.rLens * 0.92, L.emitterH * 1.03],
        [0, L.emitterH * 1.06]
    ], 20);
    const lens = markNamedPart(makeMesh('emitter_aperture_lens', lensGeo, matLens));
    animGroup.add(lens);
    lensGeo.dispose();

    mountSurfaceDecal('emitter_decal_seal', lens, matEmitterDecal, [L.rLens * 1.70, L.rLens * 1.70], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const finGeo = makeRoundedBox(0.085 * L.S, L.emitterH * 0.78, 0.24 * L.S, 0.018 * L.S, { segments: 2, smoothness: 2.3, taper: 0.78 });
    for (let f = 0; f < 4; f++) {
        const ang = (f / 4) * Math.PI * 2 + Math.PI * 0.25;
        const fin = makeMesh(`emitter_fin_${f + 1}`, finGeo, f % 2 === 0 ? matTrim : matMetal);
        const rFin = L.rEmitterBase * 0.86;
        fin.position.set(Math.sin(ang) * rFin, L.emitterH * 0.44, Math.cos(ang) * rFin);
        fin.rotation.y = ang;
        animGroup.add(fin);
    }
    finGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.024, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerDiscGeo = new THREE.RingGeometry(L.rEmitterBase * 1.02, L.rBacking * 0.96, 28);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('vfx_ground_rune_disc', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    const innerCurtainGeo = makeErodedVortexGeo(L.rConeBot * 0.78, L.rInnerTop, L.coneH * 0.92, {
        radialSeg: 20, heightSeg: 6, twistTurns: -0.45, waistPinch: 0.04
    });
    const innerCurtain = markNamedPart(makeMesh('vfx_beam_curtain_inner', innerCurtainGeo, matBeamMask, false));
    innerCurtain.position.set(0, L.coneStartY, 0);
    innerCurtain.userData.allowFloat = true;
    ringOuterPivot.add(innerCurtain);
    innerCurtainGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coneStartY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -18, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.8 }
    }));

    const outerCurtainGeo = makeErodedVortexGeo(L.rConeBot * 1.04, L.rConeTop, L.coneH, {
        radialSeg: 24, heightSeg: 8, twistTurns: 0.35, waistPinch: 0.0
    });
    const outerCurtain = markNamedPart(makeMesh('vfx_beam_curtain_outer', outerCurtainGeo, matBeamMask, false));
    outerCurtain.userData.allowFloat = true;
    ringInnerPivot.add(outerCurtain);
    outerCurtainGeo.dispose();

    if (L.hasGlyphRibbons) {
        for (let a = 0; a < 3; a++) {
            const tierFrac = 0.24 + a * 0.24;
            const rTier = L.rConeBot + (L.rConeTop - L.rConeBot) * tierFrac;
            const arcGeo = makeShockwaveRingGeo(rTier * 0.88, rTier * 1.12, 0.16 * L.S, {
                arcDeg: 105, startDeg: a * 120, waveCount: 3
            });
            const arcM = makeMesh(`vfx_glyph_ribbon_${a + 1}`, arcGeo, matRibbonMask, false);
            arcM.position.set(0, L.coneH * tierFrac, 0);
            arcM.userData.allowFloat = true;
            ringInnerPivot.add(arcM);
            arcGeo.dispose();
        }

        const crownRingGeo = makeLatheProfile([
            [L.rCrown * 0.94, -0.022 * L.S],
            [L.rCrown * 1.03, -0.018 * L.S],
            [L.rCrown * 1.05, 0],
            [L.rCrown * 1.03, 0.018 * L.S],
            [L.rCrown * 0.94, 0.022 * L.S],
            [L.rCrown * 0.92, 0],
            [L.rCrown * 0.94, -0.022 * L.S]
        ], 24);
        const crownRing = markNamedPart(makeMesh('vfx_crown_ring', crownRingGeo, matTrim));
        crownRing.position.set(0, L.crownY - L.coneStartY, 0);
        crownRing.userData.allowFloat = true;
        ringInnerPivot.add(crownRing);
        crownRingGeo.dispose();

        const prismGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.075 * L.S, 0)));
        for (let p = 0; p < 4; p++) {
            const pa = (p / 4) * Math.PI * 2;
            const prism = makeMesh(`vfx_crown_prism_${p + 1}`, prismGeo, matCoreSolid, false);
            prism.position.set(Math.cos(pa) * L.rCrown, L.crownY - L.coneStartY, Math.sin(pa) * L.rCrown);
            prism.scale.set(0.85, 1.45, 0.85);
            prism.userData.allowFloat = true;
            ringInnerPivot.add(prism);
        }
        prismGeo.dispose();
    }

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.055, bobHz: 0.85 }
    }));

    const coreConeGeo = makeLatheProfile([
        [0, -L.coreH * 0.50],
        [L.rCore * 0.42, -L.coreH * 0.44],
        [L.rCore * 0.78, 0],
        [L.rCore * 1.18, L.coreH * 0.42],
        [L.rCore * 0.65, L.coreH * 0.50],
        [0, L.coreH * 0.46]
    ], 16);
    const shellPair = makeVolumetricShellPair('vfx_light_cone_core', coreConeGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    floatPivot.add(shellPair.group);
    coreConeGeo.dispose();

    const moteGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * L.S, 0)));
    for (let m = 0; m < L.moteCount; m++) {
        const t = (m + 0.5) / L.moteCount;
        const ma = m * 2.15;
        const rMote = (L.rConeBot + (L.rInnerTop - L.rConeBot) * t) * 0.92;
        const yMote = (t - 0.5) * L.coreH * 1.15;
        const mote = makeMesh(`vfx_light_mote_${m + 1}`, moteGeo, m % 2 === 0 ? matCoreSolid : matTrim, false);
        mote.position.set(Math.cos(ma) * rMote, yMote, Math.sin(ma) * rMote);
        mote.rotation.set(0.3, ma, 0.2);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(housing, { name: 'col_emitter_base', type: 'capsule', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(animGroup, { name: 'col_light_cone_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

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