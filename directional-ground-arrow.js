// Asset: directional_ground_arrow | Pack: world_signifier_pack | OpenPoly3D V1.0 Recipe
// Ground-anchored tactical directional arrow signifier with dark daylight bezel, cascading 3D chevrons,
// counter-rotating reticle arcs, optional side guide pylons, and glTF-safe MASK + single-shell BLEND VFX.

export const meta = {
    id: 'directional_ground_arrow',
    name: 'Directional Ground Arrow',
    pack: 'world_signifier_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'waypoint_signifier', 'night_beacon'],
    sceneTags: ['vfx', 'signifier', 'arrow', 'waypoint', 'direction', 'ground', 'quest', 'navigation'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 40, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'waypoint_cyan', options: ['waypoint_cyan', 'quest_gold', 'hazard_amber', 'emerald_path'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        arrowLength: { type: 'number', group: 'proportion', default: 1.2, min: 0.85, max: 1.6, step: 0.15 },
        chevronCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasGuidePylons: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Waypoint Cyan Arrow', values: { colorway: 'waypoint_cyan', accentColor: '', arrowLength: 1.2, chevronCount: 2, hasGuidePylons: true, nightMode: false } },
        compact_min: { label: 'Compact Path Marker', values: { colorway: 'emerald_path', accentColor: '', arrowLength: 0.85, chevronCount: 1, hasGuidePylons: false, nightMode: false } },
        grand_max: { label: 'Grand Quest Beacon', values: { colorway: 'quest_gold', accentColor: '', arrowLength: 1.6, chevronCount: 3, hasGuidePylons: true, nightMode: false } },
        night_or_state: { label: 'Night Neon Guide', values: { colorway: 'waypoint_cyan', accentColor: '#00E5FF', arrowLength: 1.25, chevronCount: 2, hasGuidePylons: true, nightMode: true } },
        alt_silhouette: { label: 'Hazard Triple Chevron', values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', arrowLength: 1.35, chevronCount: 3, hasGuidePylons: false, nightMode: false } }
    },
    relatedAssets: ['quest_waypoint_pillar', 'ground_objective_ring', 'floating_exclamation_marker', 'tactical_holo_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['waypoint_cyan', 'quest_gold', 'hazard_amber', 'emerald_path'], 'waypoint_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const arrowLength = clamp(options.arrowLength, 0.85, 1.6, 1.2);
    const chevronCount = clampInt(options.chevronCount, 1, 3, 2);
    const hasGuidePylons = options.hasGuidePylons !== undefined ? Boolean(options.hasGuidePylons) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, arrowLength, chevronCount, hasGuidePylons, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        waypoint_cyan: { ramp: ['#FFFFFF', '#99F6FF', '#00A8FF', '#0D264D'], glow: '#00E5FF', bezel: '#2C3542', trim: '#D4A24C', stone: '#181E28' },
        quest_gold: { ramp: ['#FFFFFF', '#FFF3A8', '#F2A93B', '#5C3808'], glow: '#FFBE3B', bezel: '#383430', trim: '#E5B85A', stone: '#1E1B18' },
        hazard_amber: { ramp: ['#FFF4E6', '#FFB84D', '#FF5500', '#4A1205'], glow: '#FF8C1A', bezel: '#2F3136', trim: '#D98E32', stone: '#1B1D21' },
        emerald_path: { ramp: ['#F2FFF7', '#80FFBF', '#12B86A', '#0A3B24'], glow: '#2BFF9A', bezel: '#263631', trim: '#C8A654', stone: '#151F1C' }
    };
    const pal = PALETTES[colorway] || PALETTES.waypoint_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = arrowLength / 1.2;
    const L = strictLayout({
        S,
        baseL: arrowLength * 1.18,
        baseW: arrowLength * 0.78,
        baseH: 0.028 * S,
        bezelH: 0.018 * S,
        reticleY: 0.036 * S,
        rReticleInner: 0.24 * S,
        rReticleOuter: 0.44 * S,
        reticleZ: -0.10 * S,
        floatY: 0.14 * S,
        slideY: 0.072 * S,
        heroArrowW: 0.50 * S,
        heroArrowL: 0.62 * S,
        heroArrowH: 0.044 * S,
        rCore: 0.088 * S,
        rBolt: 0.024 * S,
        pylonX: arrowLength * 0.44,
        pylonH: 0.19 * S,
        chevronCount,
        hasGuidePylons
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texFlow = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_arrow_backing', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matBezel = makeMat('mat_arrow_bezel', 'metal_hardware', {
        color: pal.bezel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.85, microTexture: true, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_arrow_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.88
    });
    const matReticleMask = makeMat('mat_arrow_reticle_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matArcMask = makeMat('mat_arrow_arc_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.75,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.75, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matChevronMask = makeMat('mat_arrow_chevron_mask', 'emissive_core', {
        color: '#FFFFFF', map: texFlow, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_arrow_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_arrow_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.60,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.60, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matDeckDecal = makeCanvasDecal('mat_arrow_deck_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (let i = 0; i < 3; i++) {
            const cy = h * (0.24 + i * 0.22);
            ctx.beginPath();
            ctx.moveTo(w * 0.24, cy + h * 0.10);
            ctx.lineTo(w * 0.50, cy - h * 0.08);
            ctx.lineTo(w * 0.76, cy + h * 0.10);
            ctx.stroke();
        }
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 5;
        ctx.setLineDash([14, 10]);
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.12);
        ctx.lineTo(w * 0.14, h * 0.88);
        ctx.moveTo(w * 0.86, h * 0.12);
        ctx.lineTo(w * 0.86, h * 0.88);
        ctx.stroke();
    }, {
        size: 512, roughness: 0.35, metalness: 0.10, alphaTest: 0.35, transparent: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const fxScroll = roleProfile.materialEffects ? roleProfile.materialEffects.scrollUV : [0, -1.5];
    registerMaterialEffect(matArcMask, { scrollUV: [0.40, 0], pulseHz: 1.5, pulseAmpRange: [0.75, 1.30] });
    registerMaterialEffect(matChevronMask, { scrollUV: [0, fxScroll[1] || -1.6], pulseHz: 1.8, pulseAmpRange: [0.72, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.waypoint_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arrow_backing) matByName.mat_arrow_backing.color.set(p.stone);
        if (matByName.mat_arrow_bezel) matByName.mat_arrow_bezel.color.set(p.bezel);
        if (matByName.mat_arrow_trim) matByName.mat_arrow_trim.color.set(p.trim);
        for (const [mName, dInt, nInt] of [
            ['mat_arrow_reticle_mask', 0.80, 1.55],
            ['mat_arrow_arc_mask', 0.75, 1.50],
            ['mat_arrow_chevron_mask', 0.90, 1.65],
            ['mat_arrow_core_solid', 0.95, 1.80],
            ['mat_arrow_halo_blend', 0.60, 1.30],
            ['mat_arrow_deck_decal', 0.35, 0.95]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const makeArrowPlateGeo = (w, len, thick, bevel) => {
        const hw = w * 0.5;
        const hl = len * 0.5;
        const pts = [
            [0, hl],
            [hw, hl * 0.12],
            [hw * 0.68, -hl * 0.72],
            [hw * 0.34, -hl],
            [-hw * 0.34, -hl],
            [-hw * 0.68, -hl * 0.72],
            [-hw, hl * 0.12]
        ];
        const geo = makeBeveledExtrude(pts, thick, bevel, { axis: 'z', cornerRadius: 0.03 * L.S, bevelSegments: 2 });
        geo.rotateX(Math.PI * 0.5);
        return geo;
    };

    const makeChevronGeo = (w, len, thick, notchDepth, bevel) => {
        const hw = w * 0.5;
        const hl = len * 0.5;
        const pts = [
            [0, hl],
            [hw, -hl * 0.30],
            [hw * 0.74, -hl],
            [0, hl - notchDepth],
            [-hw * 0.74, -hl],
            [-hw, -hl * 0.30]
        ];
        const geo = makeBeveledExtrude(pts, thick, bevel, { axis: 'z', cornerRadius: 0.018 * L.S, bevelSegments: 2 });
        geo.rotateX(Math.PI * 0.5);
        return geo;
    };

    const backingGeo = makeArrowPlateGeo(L.baseW, L.baseL, L.baseH, 0.008 * L.S);
    const backing = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    backing.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(backing);
    backingGeo.dispose();

    const bezelGeo = makeArrowPlateGeo(L.baseW * 0.86, L.baseL * 0.86, L.bezelH, 0.006 * L.S);
    const bezel = markNamedPart(makeMesh('vfx_base_bezel', bezelGeo, matBezel));
    bezel.position.set(0, L.baseH + L.bezelH * 0.22, -0.01 * L.S);
    animGroup.add(bezel);
    bezelGeo.dispose();

    mountSurfaceDecal('vfx_deck_decal', bezel, matDeckDecal, [L.baseW * 0.44, L.baseL * 0.48], {
        face: '+y', surfaceOffset: 0.005, conformToSurface: 'auto'
    });

    const tailHousingGeo = makeRoundedBox(0.32 * L.S, 0.064 * L.S, 0.24 * L.S, 0.016 * L.S, { segments: 2, smoothness: 2.25, taper: 0.86 });
    const tailHousing = markNamedPart(makeMesh('vfx_tail_emitter_housing', tailHousingGeo, matBezel));
    tailHousing.position.set(0, L.baseH + 0.024 * L.S, -L.baseL * 0.36);
    animGroup.add(tailHousing);
    tailHousingGeo.dispose();

    const tailVentGeo = makeRecessedPanel(0.20 * L.S, 0.036 * L.S, 0.028 * L.S, 0.014 * L.S, 0.014 * L.S, 0.004 * L.S, { face: '-z' });
    const tailVent = makeMesh('vfx_tail_recess_vent', tailVentGeo, matTrim);
    tailVent.position.set(0, L.baseH + 0.032 * L.S, -L.baseL * 0.36 - 0.118 * L.S);
    animGroup.add(tailVent);
    tailVentGeo.dispose();

    const boltGeo = makeLatheProfile([
        [0, 0], [L.rBolt, 0], [L.rBolt, 0.016 * L.S], [L.rBolt * 0.65, 0.024 * L.S], [0, 0.024 * L.S]
    ], 8);
    const boltCoords = [
        [-L.baseW * 0.36, -L.baseL * 0.28],
        [L.baseW * 0.36, -L.baseL * 0.28],
        [-L.baseW * 0.34, L.baseL * 0.14],
        [L.baseW * 0.34, L.baseL * 0.14]
    ];
    for (let i = 0; i < boltCoords.length; i++) {
        const bolt = makeMesh(`vfx_anchor_bolt_${i + 1}`, boltGeo, matTrim);
        bolt.position.set(boltCoords[i][0], L.baseH - 0.006 * L.S, boltCoords[i][1]);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.reticleY, L.reticleZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const reticleDiscGeo = new THREE.RingGeometry(L.rReticleInner, L.rReticleOuter, 28);
    reticleDiscGeo.rotateX(-Math.PI * 0.5);
    const reticleDisc = makeMesh('vfx_ground_reticle_disc', reticleDiscGeo, matReticleMask, false);
    reticleDisc.userData.allowFloat = true;
    ringOuterPivot.add(reticleDisc);
    reticleDiscGeo.dispose();

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rReticleOuter * 0.88, L.rReticleOuter * 1.06, 0.048 * L.S, {
            arcDeg: 92, startDeg: a * 120 + 14, waveCount: 2
        });
        const arcM = makeMesh(`vfx_reticle_arc_${a + 1}`, arcGeo, matArcMask, false);
        arcM.position.set(0, 0.012 * L.S, 0);
        arcM.userData.allowFloat = true;
        ringOuterPivot.add(arcM);
        arcGeo.dispose();
    }

    const chevronSlidePivot = markNamedPart(mountPivotAtLocal('chevron_slide_pivot', animGroup, [0, L.slideY, 0.02 * L.S], {
        role: 'vfx_slider', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.06 * L.S, 0.14 * L.S] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.02 * L.S, bobHz: 1.2 }
    }));

    const spanZ = 0.56 * L.S;
    for (let c = 0; c < L.chevronCount; c++) {
        const t = L.chevronCount === 1 ? 0.5 : c / (L.chevronCount - 1);
        const zOff = (t - 0.35) * spanZ + 0.14 * L.S;
        const chevScale = 1.0 - Math.abs(t - 0.5) * 0.20;
        const cW = 0.38 * L.S * chevScale;
        const cL = 0.22 * L.S * chevScale;

        const baseChevGeo = bakeConvexEdgeHighlight(makeChevronGeo(cW, cL, 0.020 * L.S, 0.11 * L.S * chevScale, 0.005 * L.S));
        const baseChev = makeMesh(`vfx_chevron_base_${c + 1}`, baseChevGeo, matBezel);
        baseChev.position.set(0, c * 0.012 * L.S, zOff);
        baseChev.userData.allowFloat = true;
        chevronSlidePivot.add(baseChev);
        baseChevGeo.dispose();

        const glowChevGeo = makeChevronGeo(cW * 0.84, cL * 0.82, 0.014 * L.S, 0.095 * L.S * chevScale, 0.004 * L.S);
        const glowChev = makeMesh(`vfx_chevron_glow_${c + 1}`, glowChevGeo, matChevronMask, false);
        glowChev.position.set(0, c * 0.012 * L.S + 0.016 * L.S, zOff + 0.008 * L.S);
        glowChev.userData.allowFloat = true;
        chevronSlidePivot.add(glowChev);
        glowChevGeo.dispose();
    }

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.floatY, 0.04 * L.S], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.06 * L.S, 0.08 * L.S] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.045 * L.S, bobHz: 0.95 }
    }));

    const heroFrameGeo = bakeConvexEdgeHighlight(makeChevronGeo(L.heroArrowW, L.heroArrowL * 0.58, L.heroArrowH, 0.18 * L.S, 0.009 * L.S));
    const heroFrame = markNamedPart(makeMesh('vfx_hero_arrow_frame', heroFrameGeo, matBezel));
    heroFrame.position.set(0, 0, 0.06 * L.S);
    heroFrame.userData.allowFloat = true;
    floatPivot.add(heroFrame);
    heroFrameGeo.dispose();

    const heroCoreGeo = makeChevronGeo(L.heroArrowW * 0.80, L.heroArrowL * 0.46, L.heroArrowH * 0.66, 0.15 * L.S, 0.006 * L.S);
    const heroCore = makeMesh('vfx_hero_arrow_core', heroCoreGeo, matCoreSolid, false);
    heroCore.position.set(0, L.heroArrowH * 0.52, 0.08 * L.S);
    heroCore.userData.allowFloat = true;
    floatPivot.add(heroCore);
    heroCoreGeo.dispose();

    const tipPrismGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * L.S, 0)));
    tipPrismGeo.scale(0.85, 0.65, 1.65);
    const tipPrism = makeMesh('vfx_tip_prism', tipPrismGeo, matTrim);
    tipPrism.position.set(0, 0.012 * L.S, L.heroArrowL * 0.48);
    tipPrism.userData.allowFloat = true;
    floatPivot.add(tipPrism);
    tipPrismGeo.dispose();

    const orbGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1));
    const shellPair = makeVolumetricShellPair('vfx_beacon_core', orbGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    shellPair.group.position.set(0, 0.095 * L.S, -0.06 * L.S);
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    floatPivot.add(shellPair.group);
    orbGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.032 * L.S, 0));
    for (let m = 0; m < 2; m++) {
        const sgn = m === 0 ? -1 : 1;
        const mote = makeMesh(`vfx_orbit_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(sgn * 0.24 * L.S, 0.075 * L.S, -0.08 * L.S);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    if (L.hasGuidePylons) {
        const pylonGeo = makeRoundedBox(0.085 * L.S, L.pylonH, 0.14 * L.S, 0.016 * L.S, { segments: 2, smoothness: 2.2, taper: 0.76 });
        const capGeo = makeRoundedBox(0.072 * L.S, 0.026 * L.S, 0.11 * L.S, 0.008 * L.S, { segments: 2, smoothness: 2.2 });
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * L.S, 0)));
        shardGeo.scale(0.85, 1.45, 0.85);

        for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
            const pylon = markNamedPart(makeMesh(`vfx_guide_pylon_${tag}`, pylonGeo, matBezel));
            pylon.position.set(sgn * L.pylonX, L.pylonH * 0.5 - 0.004 * L.S, -0.08 * L.S);
            pylon.rotation.z = -sgn * 0.14;
            animGroup.add(pylon);

            const cap = makeMesh(`vfx_guide_pylon_cap_${tag}`, capGeo, matTrim);
            cap.position.set(sgn * (L.pylonX - 0.014 * L.S), L.pylonH + 0.004 * L.S, -0.08 * L.S);
            cap.rotation.z = -sgn * 0.14;
            animGroup.add(cap);

            const shard = makeMesh(`vfx_guide_crystal_${tag}`, shardGeo, matCoreSolid, false);
            shard.position.set(sgn * (L.pylonX - 0.024 * L.S), L.pylonH + 0.085 * L.S, -0.08 * L.S);
            shard.userData.allowFloat = true;
            floatPivot.add(shard);
        }
        pylonGeo.dispose();
        capGeo.dispose();
        shardGeo.dispose();
    }

    addSocket('vfx_origin', animGroup, [0, L.floatY + 0.095 * L.S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_ground_arrow_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}