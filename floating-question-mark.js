// Asset: floating_question_mark | Pack: world_signifier_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-hero 3D floating question mark quest signifier with dark-metal daylight bezel,
// volumetric dot core, counter-rotating MASK glyph arcs, and orbiting faceted shards.

export const meta = {
    id: 'floating_question_mark',
    name: 'Floating Question Mark',
    pack: 'world_signifier_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['quest_signifier', 'rotary_rune', 'night_beacon'],
    sceneTags: ['vfx', 'quest', 'signifier', 'marker', 'question_mark', 'mystery', 'ui', 'npc'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'quest_gold', options: ['quest_gold', 'mystery_cyan', 'alert_crimson', 'sidequest_silver'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        thickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.15 },
        orbitalCount: { type: 'number', group: 'structure', default: 4, min: 0, max: 6, step: 2 },
        hasHaloRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Golden Quest Marker', values: { colorway: 'quest_gold', accentColor: '', scale: 1.0, thickness: 1.0, orbitalCount: 4, hasHaloRing: true, nightMode: false } },
        compact_min: { label: 'Compact Silver Sign', values: { colorway: 'sidequest_silver', accentColor: '', scale: 0.75, thickness: 0.85, orbitalCount: 0, hasHaloRing: false, nightMode: false } },
        grand_max: { label: 'Grand Arcane Mystery', values: { colorway: 'mystery_cyan', accentColor: '', scale: 1.35, thickness: 1.20, orbitalCount: 6, hasHaloRing: true, nightMode: false } },
        night_or_state: { label: 'Night Quest Beacon', values: { colorway: 'quest_gold', accentColor: '#FFCE3A', scale: 1.05, thickness: 1.0, orbitalCount: 4, hasHaloRing: true, nightMode: true } },
        alt_silhouette: { label: 'Bold Alert Crimson', values: { colorway: 'alert_crimson', accentColor: '#FF4466', scale: 1.15, thickness: 1.15, orbitalCount: 6, hasHaloRing: false, nightMode: false } }
    },
    relatedAssets: ['floating_exclamation_mark', 'quest_waypoint_beacon', 'interaction_hand_marker', 'golden_arcane_vortex_rune'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, mountPivotAtLocal,
        makeTaperedTube, makeLatheProfile, makeShockwaveRingGeo,
        makeVfxAlphaGradient, makeVolumetricShellPair,
        makeFaceted, bakeConvexEdgeHighlight,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['quest_gold', 'mystery_cyan', 'alert_crimson', 'sidequest_silver'], 'quest_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const scale = clamp(options.scale, 0.75, 1.35, 1.0);
    const thickness = clamp(options.thickness, 0.80, 1.25, 1.0);
    const orbitalCount = clampInt(options.orbitalCount, 0, 6, 4);
    const hasHaloRing = options.hasHaloRing !== undefined ? Boolean(options.hasHaloRing) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, scale, thickness, orbitalCount, hasHaloRing, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        quest_gold: {
            primary: '#F6B93B',
            glow: '#FFAE2B',
            bezel: '#2A2630',
            trim: '#D4A24C',
            ramp: ['#FFFFFF', '#FFF2A6', '#F2A93B', '#5C3808']
        },
        mystery_cyan: {
            primary: '#26C6DA',
            glow: '#00E5FF',
            bezel: '#1E2836',
            trim: '#8FD3F4',
            ramp: ['#FFFFFF', '#99F6FF', '#0077FF', '#1A0B4E']
        },
        alert_crimson: {
            primary: '#E84359',
            glow: '#FF3B6B',
            bezel: '#2B1F26',
            trim: '#D88C6A',
            ramp: ['#FFF0E6', '#FF7B89', '#D61F3C', '#380914']
        },
        sidequest_silver: {
            primary: '#C8D6E5',
            glow: '#8FD3F4',
            bezel: '#2C333E',
            trim: '#9BA8B8',
            ramp: ['#FFFFFF', '#E2F1FF', '#7A9EC2', '#1F2A3A']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.quest_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = scale;
    const L = strictLayout({
        S,
        floatY: 0.96 * S,
        rGroundOuter: 0.56 * S,
        rGroundInner: 0.30 * S,
        rHook: 0.088 * S * thickness,
        rBezel: (0.088 * thickness + 0.020) * S,
        rDot: 0.112 * S * thickness,
        dotLocalY: -0.44 * S,
        rHalo: 0.62 * S,
        rOrbit: 0.72 * S
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_qmark_backing', 'stone_mineral', {
        color: '#161B24', roughness: 0.88, metalness: 0.05
    });
    const matBezel = makeMat('mat_qmark_bezel', 'metal_hardware', {
        color: pal.bezel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matTrim = makeMat('mat_qmark_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82
    });
    const matHook = makeMat('mat_qmark_hook', 'primary_surface', {
        color: pal.primary, roughness: 0.42, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const matRuneMask = makeMat('mat_qmark_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_qmark_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.75,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.75,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_qmark_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.70 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.70, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_qmark_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.60,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.60,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const fxSpec = roleProfile.materialEffects || { scrollUV: [0.35, 0], pulseHz: 1.5, pulseAmpRange: [0.75, 1.30] };
    registerMaterialEffect(matGlyphMask, {
        scrollUV: [0.40, 0],
        pulseHz: fxSpec.pulseHz || 1.5,
        pulseAmpRange: fxSpec.pulseAmpRange || [0.75, 1.30]
    });
    registerMaterialEffect(matRuneMask, {
        pulseHz: 1.2,
        pulseAmpRange: [0.80, 1.25]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.quest_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_qmark_bezel) matByName.mat_qmark_bezel.color.set(p.bezel);
        if (matByName.mat_qmark_trim) matByName.mat_qmark_trim.color.set(p.trim);
        if (matByName.mat_qmark_hook) matByName.mat_qmark_hook.color.set(p.primary);
        for (const [mName, dInt, nInt] of [
            ['mat_qmark_hook', 0.35, 1.25],
            ['mat_qmark_rune_mask', 0.80, 1.55],
            ['mat_qmark_glyph_mask', 0.75, 1.50],
            ['mat_qmark_core_solid', 0.90, 1.70],
            ['mat_qmark_halo_blend', 0.60, 1.30]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Daylight Ground Contrast Base & Outer Spinner
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rGroundOuter * 0.96, 0],
        [L.rGroundOuter * 0.94, 0.015 * S],
        [L.rGroundInner * 0.55, 0.015 * S],
        [0, 0.010 * S]
    ], 24);
    const backingMesh = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    const rimGeo = makeLatheProfile([
        [L.rGroundOuter * 0.86, 0.004 * S],
        [L.rGroundOuter, 0.004 * S],
        [L.rGroundOuter * 0.98, 0.022 * S],
        [L.rGroundOuter * 0.88, 0.022 * S],
        [L.rGroundOuter * 0.86, 0.004 * S]
    ], 24);
    const rimMesh = markNamedPart(makeMesh('vfx_daylight_rim', rimGeo, matBezel));
    animGroup.add(rimMesh);
    rimGeo.dispose();

    const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2;
        const stud = makeMesh(`vfx_ground_stud_${i + 1}`, studGeo, matTrim);
        stud.position.set(Math.cos(ang) * L.rGroundOuter * 0.93, 0.022 * S, Math.sin(ang) * L.rGroundOuter * 0.93);
        stud.scale.set(1.0, 0.55, 1.0);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.026 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const runeDiscGeo = new THREE.RingGeometry(L.rGroundInner * 0.58, L.rGroundOuter * 0.85, 28);
    runeDiscGeo.rotateX(-Math.PI * 0.5);
    const runeDisc = makeMesh('vfx_ground_rune_disc', runeDiscGeo, matRuneMask, false);
    runeDisc.userData.allowFloat = true;
    ringOuterPivot.add(runeDisc);
    runeDiscGeo.dispose();

    // 2. Floating Question Mark Hero Assembly
    const idleSpec = roleProfile.idleMotion || { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.9 };
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.floatY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08 * S, 0.08 * S] },
        idleMotion: { spinRpm: idleSpec.spinRpm || 16, spinAxis: 'y', bobAmpMeters: 0.06 * S, bobHz: idleSpec.bobHz || 0.9 }
    }));

    const hookPts = [
        [-0.24 * S, 0.30 * S, 0],
        [-0.22 * S, 0.46 * S, 0],
        [-0.08 * S, 0.56 * S, 0],
        [0.10 * S, 0.56 * S, 0],
        [0.25 * S, 0.45 * S, 0],
        [0.26 * S, 0.28 * S, 0],
        [0.14 * S, 0.14 * S, 0],
        [0.02 * S, 0.03 * S, 0],
        [0.00 * S, -0.10 * S, 0],
        [0.00 * S, -0.20 * S, 0]
    ];
    const radiusFactors = [0.78, 0.94, 1.06, 1.08, 1.04, 0.96, 0.88, 0.84, 0.82, 0.78];
    const hookRadii = radiusFactors.map((f) => f * L.rHook);
    const bezelRadii = radiusFactors.map((f) => f * L.rBezel);

    const hookGeo = makeTaperedTube(hookPts, hookRadii, 32, 14, {
        profile: 'round', capEnds: true, normalHint: [0, 0, 1]
    });
    const hookMesh = markNamedPart(makeMesh('qmark_hook_core', hookGeo, matHook));
    hookMesh.userData.allowFloat = true;
    floatPivot.add(hookMesh);
    hookGeo.dispose();

    const bezelGeo = makeTaperedTube(hookPts, bezelRadii, 32, 12, {
        profile: 'round', aspect: 0.54, capEnds: true, normalHint: [0, 0, 1]
    });
    const bezelMesh = markNamedPart(makeMesh('qmark_hook_bezel', bezelGeo, matBezel));
    bezelMesh.userData.allowFloat = true;
    floatPivot.add(bezelMesh);
    bezelGeo.dispose();

    const endCapGeo = makeLatheProfile([
        [0, -0.026 * S],
        [L.rHook * 0.68, -0.022 * S],
        [L.rHook * 0.96, 0.0],
        [L.rHook * 0.92, 0.028 * S],
        [0, 0.032 * S]
    ], 14);
    const tipCap = makeMesh('qmark_hook_tip_cap', endCapGeo, matTrim);
    tipCap.position.set(-0.24 * S, 0.29 * S, 0);
    tipCap.rotation.z = -0.12;
    tipCap.userData.allowFloat = true;
    floatPivot.add(tipCap);

    const stemCap = makeMesh('qmark_hook_stem_cap', endCapGeo, matTrim);
    stemCap.position.set(0, -0.205 * S, 0);
    stemCap.userData.allowFloat = true;
    floatPivot.add(stemCap);
    endCapGeo.dispose();

    const collarGeo = makeLatheProfile([
        [L.rHook * 0.78, -0.020 * S],
        [L.rBezel * 1.10, -0.016 * S],
        [L.rBezel * 1.12, 0.0],
        [L.rBezel * 1.10, 0.016 * S],
        [L.rHook * 0.78, 0.020 * S]
    ], 16);
    const collarConfigs = [
        { pos: [-0.215 * S, 0.43 * S, 0], rotZ: -0.24 },
        { pos: [0.255 * S, 0.36 * S, 0], rotZ: 0.12 },
        { pos: [0.0, -0.105 * S, 0], rotZ: 0.0 }
    ];
    for (const [idx, cfg] of collarConfigs.entries()) {
        const band = makeMesh(`qmark_hook_band_${idx + 1}`, collarGeo, matTrim);
        band.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
        band.rotation.z = cfg.rotZ;
        band.userData.allowFloat = true;
        floatPivot.add(band);
    }
    collarGeo.dispose();

    const crownCrestGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
    const crownCrest = markNamedPart(makeMesh('qmark_crown_crest', crownCrestGeo, matCoreSolid, false));
    crownCrest.position.set(0.01 * S, 0.68 * S, 0);
    crownCrest.scale.set(0.85, 1.35, 0.65);
    crownCrest.userData.allowFloat = true;
    floatPivot.add(crownCrest);
    crownCrestGeo.dispose();

    const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
    const stemSpark = makeMesh('qmark_stem_spark', sparkGeo, matCoreSolid, false);
    stemSpark.position.set(0, -0.295 * S, 0);
    stemSpark.scale.set(0.85, 1.35, 0.85);
    stemSpark.userData.allowFloat = true;
    floatPivot.add(stemSpark);
    sparkGeo.dispose();

    // 3. Volumetric Floating Dot & Bezel Finials
    const dotGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rDot, 1));
    const dotPair = makeVolumetricShellPair('qmark_dot_orb', dotGeo, matCoreSolid, matHaloBlend, { coreScale: 0.76 });
    dotPair.group.position.set(0, L.dotLocalY, 0);
    dotPair.coreMesh.userData.allowFloat = true;
    dotPair.haloMesh.userData.allowFloat = true;
    floatPivot.add(dotPair.group);
    dotGeo.dispose();

    const dotBezelGeo = makeLatheProfile([
        [L.rDot * 0.88, -0.022 * S],
        [L.rDot * 1.18, -0.014 * S],
        [L.rDot * 1.22, 0.0],
        [L.rDot * 1.18, 0.014 * S],
        [L.rDot * 0.88, 0.022 * S]
    ], 18);
    const dotBezel = markNamedPart(makeMesh('qmark_dot_bezel', dotBezelGeo, matBezel));
    dotBezel.position.set(0, L.dotLocalY, 0);
    dotBezel.rotation.x = 0.22;
    dotBezel.userData.allowFloat = true;
    floatPivot.add(dotBezel);
    dotBezelGeo.dispose();

    const poleCapGeo = makeLatheProfile([
        [0, 0],
        [L.rDot * 0.42, 0.004 * S],
        [L.rDot * 0.28, 0.036 * S],
        [0, 0.056 * S]
    ], 12);
    const dotCapTop = makeMesh('qmark_dot_cap_top', poleCapGeo, matTrim);
    dotCapTop.position.set(0, L.dotLocalY + L.rDot * 0.92, 0);
    dotCapTop.userData.allowFloat = true;
    floatPivot.add(dotCapTop);

    const dotCapBot = makeMesh('qmark_dot_cap_bot', poleCapGeo, matTrim);
    dotCapBot.position.set(0, L.dotLocalY - L.rDot * 0.92, 0);
    dotCapBot.rotation.z = Math.PI;
    dotCapBot.userData.allowFloat = true;
    floatPivot.add(dotCapBot);
    poleCapGeo.dispose();

    // 4. Counter-Rotating Energy Halo & Orbiting Faceted Shards
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.floatY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -18, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 0.8 }
    }));

    if (hasHaloRing) {
        for (let a = 0; a < 3; a++) {
            const arcGeo = makeShockwaveRingGeo(L.rHalo * 0.84, L.rHalo * 1.08, 0.11 * S, {
                arcDeg: 95, startDeg: a * 120, waveCount: 3
            });
            const arcMesh = makeMesh(`vfx_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
            arcMesh.position.set(0, -0.06 * S, 0);
            arcMesh.userData.allowFloat = true;
            ringInnerPivot.add(arcMesh);
            arcGeo.dispose();
        }

        const astroRingGeo = makeLatheProfile([
            [L.rHalo * 0.94, -0.014 * S],
            [L.rHalo * 1.02, -0.010 * S],
            [L.rHalo * 1.02, 0.010 * S],
            [L.rHalo * 0.94, 0.014 * S],
            [L.rHalo * 0.94, -0.014 * S]
        ], 28);
        const astroRing = markNamedPart(makeMesh('qmark_halo_ring_metal', astroRingGeo, matBezel));
        astroRing.position.set(0, -0.06 * S, 0);
        astroRing.rotation.set(0.24, 0, -0.18);
        astroRing.userData.allowFloat = true;
        ringInnerPivot.add(astroRing);
        astroRingGeo.dispose();

        const ptrGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
        for (let p = 0; p < 4; p++) {
            const pa = (p / 4) * Math.PI * 2;
            const ptr = makeMesh(`qmark_halo_pointer_${p + 1}`, ptrGeo, matTrim);
            ptr.position.set(Math.cos(pa) * L.rHalo * 1.05, -0.06 * S + Math.sin(pa) * 0.12 * S, Math.sin(pa) * L.rHalo * 1.05);
            ptr.scale.set(0.75, 1.25, 0.75);
            ptr.userData.allowFloat = true;
            ringInnerPivot.add(ptr);
        }
        ptrGeo.dispose();
    }

    if (orbitalCount > 0) {
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.062 * S, 0)));
        for (let i = 0; i < orbitalCount; i++) {
            const ang = (i / orbitalCount) * Math.PI * 2 + 0.4;
            const yOff = (i % 2 === 0 ? 0.24 : -0.26) * S;
            const rCur = L.rOrbit * (i % 2 === 0 ? 0.96 : 1.04);
            const shardMat = i % 2 === 0 ? matCoreSolid : matTrim;
            const shard = makeMesh(`vfx_orbit_shard_${i + 1}`, shardGeo, shardMat, false);
            shard.position.set(Math.cos(ang) * rCur, yOff, Math.sin(ang) * rCur);
            shard.rotation.set(0.35, ang, 0.22);
            shard.scale.set(0.78, 1.45, 0.78);
            shard.userData.allowFloat = true;
            ringInnerPivot.add(shard);
        }
        shardGeo.dispose();
    }

    addSocket('vfx_origin', animGroup, [0, L.floatY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_vfx_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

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