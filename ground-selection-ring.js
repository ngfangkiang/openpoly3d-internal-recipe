// Asset: ground_selection_ring | Pack: world_signifier_pack | OpenPoly3D V1.0 Recipe
// Tactical ground selection ring with daylight dark-backing bezel, counter-rotating MASK rune/dial rings, and modular 3D chevron markers.
export const meta = {
    id: 'ground_selection_ring',
    name: 'Ground Selection Ring',
    pack: 'world_signifier_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'unit_selector', 'night_beacon'],
    sceneTags: ['vfx', 'selection', 'ring', 'ground', 'signifier', 'tactical', 'ui'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ally_cyan', options: ['ally_cyan', 'tactical_gold', 'hostile_crimson', 'emerald_focus'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.65, max: 1.45, step: 0.2 },
        markerCount: { type: 'number', group: 'structure', default: 4, min: 4, max: 8, step: 2 },
        hasScanCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Ally Tactical Ring', values: { colorway: 'ally_cyan', accentColor: '', radius: 1.0, markerCount: 4, hasScanCrown: true, nightMode: false } },
        compact_min: { label: 'Compact Focus Ring', values: { colorway: 'emerald_focus', accentColor: '', radius: 0.65, markerCount: 4, hasScanCrown: false, nightMode: false } },
        grand_max: { label: 'Grand Commander Ring', values: { colorway: 'tactical_gold', accentColor: '', radius: 1.45, markerCount: 8, hasScanCrown: true, nightMode: false } },
        night_or_state: { label: 'Night Hostile Lock', values: { colorway: 'hostile_crimson', accentColor: '#FF3B6B', radius: 1.05, markerCount: 6, hasScanCrown: true, nightMode: true } },
        alt_silhouette: { label: 'Flat Gold Reticle', values: { colorway: 'tactical_gold', accentColor: '#FF9E2C', radius: 1.25, markerCount: 6, hasScanCrown: false, nightMode: false } }
    },
    relatedAssets: ['quest_beacon_marker', 'waypoint_pillar_beam', 'aoe_danger_telegraph', 'buff_aura_vortex'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeVfxAlphaGradient, makeCanvasDecal, makeShockwaveRingGeo,
        makeLatheProfile, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ally_cyan', 'tactical_gold', 'hostile_crimson', 'emerald_focus'], 'ally_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.65, 1.45, 1.0);
    const markerCount = clampInt(options.markerCount, 4, 8, 4);
    const hasScanCrown = options.hasScanCrown !== undefined ? Boolean(options.hasScanCrown) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, markerCount, hasScanCrown, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        ally_cyan: {
            ramp: ['#FFFFFF', '#99F6FF', '#00B8FF', '#0E2A5C'],
            glow: '#00E5FF',
            metal: '#323B48',
            trim: '#B8C4D0',
            backing: '#141922'
        },
        tactical_gold: {
            ramp: ['#FFFFFF', '#FFF2A6', '#F2A93B', '#5C3808'],
            glow: '#FF9E2C',
            metal: '#3E3932',
            trim: '#D4A24C',
            backing: '#1A1713'
        },
        hostile_crimson: {
            ramp: ['#FFF0E6', '#FF7866', '#D92638', '#3B0810'],
            glow: '#FF3B6B',
            metal: '#3A2C32',
            trim: '#C9B2B8',
            backing: '#1D1216'
        },
        emerald_focus: {
            ramp: ['#F2FFF7', '#7CFFB2', '#17B978', '#093D28'],
            glow: '#24E690',
            metal: '#2C3D36',
            trim: '#B6D0C4',
            backing: '#111C18'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ally_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rBase: radius,
        rOuter: radius * 0.96,
        rInner: radius * 0.64,
        rBacking: radius * 1.06,
        rCrown: radius * 0.84,
        backingH: 0.014,
        outerPivotY: 0.022,
        innerPivotY: 0.044,
        floatPivotY: radius * 0.22,
        markerCount,
        hasScanCrown
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 256, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 256, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texScan = makeVfxAlphaGradient('dissolve_noise', { size: 256, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_ring_backing', 'stone_mineral', {
        color: pal.backing, roughness: 0.88, metalness: 0.04
    });
    const matMetal = makeMat('mat_ring_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.85, microTexture: true, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_ring_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.88
    });
    const matCoreSolid = makeMat('mat_ring_core', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matRuneMask = makeMat('mat_ring_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_ring_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matScanMask = makeMat('mat_ring_scan_mask', 'emissive_core', {
        color: '#FFFFFF', map: texScan, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_ring_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.0,
        transparent: true, opacity: 0.32, depthWrite: false, side: THREE.DoubleSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.62,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.62,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matDialDecal = makeCanvasDecal('mat_ring_tactical_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.48;
        ctx.clearRect(0, 0, w, h);

        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.92, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.ramp[1];
        ctx.lineWidth = w * 0.010;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.74, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 36; i++) {
            const ang = (i / 36) * Math.PI * 2;
            const isMajor = i % 9 === 0;
            const isMid = i % 3 === 0;
            const r0 = rMax * (isMajor ? 0.66 : isMid ? 0.76 : 0.82);
            const r1 = rMax * 0.90;
            ctx.strokeStyle = isMajor ? '#FFFFFF' : pal.ramp[2];
            ctx.lineWidth = w * (isMajor ? 0.018 : isMid ? 0.010 : 0.006);
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx.stroke();
        }

        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = w * 0.022;
        for (let q = 0; q < 4; q++) {
            const a0 = q * Math.PI * 0.5 + 0.18;
            const a1 = (q + 1) * Math.PI * 0.5 - 0.18;
            ctx.beginPath();
            ctx.arc(cx, cy, rMax * 0.97, a0, a1);
            ctx.stroke();
        }
    }, {
        size: 512,
        clipCircle: true,
        alphaTest: 0.35,
        transparent: false,
        doubleSide: true,
        roughness: 0.22,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.82,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.82,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const fxPulseHz = roleProfile.materialEffects ? roleProfile.materialEffects.pulseHz : 1.5;
    registerMaterialEffect(matGlyphMask, { scrollUV: [0.32, 0], pulseHz: fxPulseHz, pulseAmpRange: [0.78, 1.28] });
    registerMaterialEffect(matScanMask, { scrollUV: [0, -0.85], pulseHz: fxPulseHz * 1.15, pulseAmpRange: [0.72, 1.32] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ally_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ring_backing) matByName.mat_ring_backing.color.set(p.backing);
        if (matByName.mat_ring_metal) matByName.mat_ring_metal.color.set(p.metal);
        if (matByName.mat_ring_trim) matByName.mat_ring_trim.color.set(p.trim);
        for (const [mName, dInt, nInt] of [
            ['mat_ring_core', 0.95, 1.75],
            ['mat_ring_rune_mask', 0.85, 1.60],
            ['mat_ring_glyph_mask', 0.78, 1.50],
            ['mat_ring_scan_mask', 0.72, 1.45],
            ['mat_ring_halo_blend', 0.62, 1.25],
            ['mat_ring_tactical_dial', 0.82, 1.55]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Daylight Dark-Backing Plinth + 4 Physical Perimeter Bezel Bumpers
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rBacking, 0],
        [L.rBacking, L.backingH * 0.65],
        [L.rBacking - 0.024 * L.rBase, L.backingH],
        [L.rInner * 0.56, L.backingH],
        [L.rInner * 0.52, L.backingH * 0.65],
        [0, L.backingH * 0.65]
    ], 32);
    const backingMesh = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    const bumperPts = [
        [0.042 * L.rBase, -0.15 * L.rBase],
        [0.042 * L.rBase, 0.15 * L.rBase],
        [-0.025 * L.rBase, 0.19 * L.rBase],
        [-0.042 * L.rBase, 0.13 * L.rBase],
        [-0.042 * L.rBase, -0.13 * L.rBase],
        [-0.025 * L.rBase, -0.19 * L.rBase]
    ];
    const bumperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bumperPts, 0.032 * L.rBase, 0.007 * L.rBase, { axis: 'y', bevelSegments: 2 }));
    for (let b = 0; b < 4; b++) {
        const ang = (b / 4) * Math.PI * 2 + Math.PI * 0.25;
        const bumper = makeMesh(`vfx_outer_bezel_${b + 1}`, bumperGeo, matMetal);
        bumper.position.set(Math.cos(ang) * L.rBacking * 0.99, 0.016 * L.rBase, Math.sin(ang) * L.rBacking * 0.99);
        bumper.rotation.y = Math.PI - ang;
        animGroup.add(bumper);
    }
    bumperGeo.dispose();

    // 2. Outer Counter-Rotating Selection Ring Pivot
    const baseSpinRpm = roleProfile.idleMotion ? roleProfile.idleMotion.spinRpm : 14;
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.outerPivotY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: Math.max(8, Math.round(baseSpinRpm * 0.75)), spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const dialGeo = new THREE.RingGeometry(L.rInner * 0.62, L.rOuter * 0.96, 36);
    dialGeo.rotateX(-Math.PI * 0.5);
    const dialMesh = markNamedPart(makeMesh('vfx_tactical_dial_ring', dialGeo, matDialDecal, false));
    dialMesh.position.y = 0.004;
    dialMesh.userData.allowFloat = true;
    ringOuterPivot.add(dialMesh);
    dialGeo.dispose();

    const outerDiscGeo = new THREE.RingGeometry(L.rOuter * 0.76, L.rOuter * 1.01, 36);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('vfx_outer_rune_disc', outerDiscGeo, matRuneMask, false);
    outerDisc.position.y = 0.012;
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    // Sculpted 3D Inward-Pointing Directional Chevron Brackets + Glowing Cores + Anchor Studs
    const chevronPts = [
        [0.095 * L.rBase, 0],
        [-0.065 * L.rBase, 0.115 * L.rBase],
        [-0.112 * L.rBase, 0.082 * L.rBase],
        [-0.022 * L.rBase, 0],
        [-0.112 * L.rBase, -0.082 * L.rBase],
        [-0.065 * L.rBase, -0.115 * L.rBase]
    ];
    const chevronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chevronPts, 0.036 * L.rBase, 0.007 * L.rBase, { axis: 'y', bevelSegments: 2 }));

    const corePipPts = [
        [0.048 * L.rBase, 0],
        [-0.015 * L.rBase, 0.042 * L.rBase],
        [-0.042 * L.rBase, 0],
        [-0.015 * L.rBase, -0.042 * L.rBase]
    ];
    const corePipGeo = makeBeveledExtrude(corePipPts, 0.018 * L.rBase, 0.004 * L.rBase, { axis: 'y', bevelSegments: 1 });

    const rPin = 0.022 * L.rBase;
    const pinGeo = makeLatheProfile([
        [0, 0],
        [rPin, 0],
        [rPin, 0.022 * L.rBase],
        [rPin * 0.72, 0.036 * L.rBase],
        [0, 0.036 * L.rBase]
    ], 6);

    for (let i = 0; i < L.markerCount; i++) {
        const ang = (i / L.markerCount) * Math.PI * 2;
        const rotY = Math.PI - ang;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);

        const bracket = makeMesh(`vfx_chevron_bracket_${i + 1}`, chevronGeo, matMetal);
        bracket.position.set(cosA * L.rOuter * 1.02, 0.024 * L.rBase, sinA * L.rOuter * 1.02);
        bracket.rotation.y = rotY;
        bracket.userData.allowFloat = true;
        ringOuterPivot.add(bracket);

        const corePip = makeMesh(`vfx_chevron_core_${i + 1}`, corePipGeo, matCoreSolid, false);
        corePip.position.set(cosA * L.rOuter * 1.00, 0.050 * L.rBase, sinA * L.rOuter * 1.00);
        corePip.rotation.y = rotY;
        corePip.userData.allowFloat = true;
        ringOuterPivot.add(corePip);

        const pin = makeMesh(`vfx_anchor_pin_${i + 1}`, pinGeo, matTrim);
        pin.position.set(cosA * L.rOuter * 1.10, 0.006 * L.rBase, sinA * L.rOuter * 1.10);
        pin.userData.allowFloat = true;
        ringOuterPivot.add(pin);
    }
    chevronGeo.dispose();
    corePipGeo.dispose();
    pinGeo.dispose();

    // 3. Inner Counter-Rotating Glyph Arcs & Quadrant Nodes
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.innerPivotY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -Math.max(14, Math.round(baseSpinRpm * 1.35)), spinAxis: 'y', bobAmpMeters: 0.025, bobHz: 0.9 }
    }));

    for (let a = 0; a < 4; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rInner * 0.86, L.rInner * 1.08, 0.078 * L.rBase, {
            arcDeg: 68, startDeg: a * 90 + 11, waveCount: 2, radialSeg: 16
        });
        const arcMesh = makeMesh(`vfx_inner_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcMesh.userData.allowFloat = true;
        ringInnerPivot.add(arcMesh);
        arcGeo.dispose();
    }

    const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * L.rBase, 0)));
    for (let n = 0; n < 4; n++) {
        const ang = (n / 4) * Math.PI * 2;
        const nodeMesh = makeMesh(`vfx_inner_node_${n + 1}`, nodeGeo, matCoreSolid, false);
        nodeMesh.position.set(Math.cos(ang) * L.rInner * 0.98, 0.036 * L.rBase, Math.sin(ang) * L.rInner * 0.98);
        nodeMesh.rotation.set(0.35, ang, 0.25);
        nodeMesh.userData.allowFloat = true;
        ringInnerPivot.add(nodeMesh);
    }
    nodeGeo.dispose();

    // 4. Floating Vertical Target-Lock Pips & Optional Holographic Scan Crown
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.floatPivotY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.06, 0.06] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.045, bobHz: 0.85 }
    }));

    const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * L.rBase, 0)));
    pipGeo.scale(0.85, 1.45, 0.85);
    for (let p = 0; p < 4; p++) {
        const ang = (p / 4) * Math.PI * 2 + Math.PI * 0.25;
        const pip = makeMesh(`vfx_cardinal_pip_${p + 1}`, pipGeo, matTrim);
        pip.position.set(Math.cos(ang) * L.rOuter * 0.94, 0, Math.sin(ang) * L.rOuter * 0.94);
        pip.rotation.y = Math.PI - ang;
        pip.userData.allowFloat = true;
        floatPivot.add(pip);
    }
    pipGeo.dispose();

    if (L.hasScanCrown) {
        for (let s = 0; s < 3; s++) {
            const crownGeo = makeShockwaveRingGeo(L.rCrown * 0.94, L.rCrown * 1.04, 0.16 * L.rBase, {
                arcDeg: 94, startDeg: s * 120 + 13, waveCount: 3, radialSeg: 18
            });
            const crownMesh = makeMesh(`vfx_scan_crown_arc_${s + 1}`, crownGeo, matScanMask, false);
            crownMesh.position.y = 0.05 * L.rBase;
            crownMesh.userData.allowFloat = true;
            floatPivot.add(crownMesh);
            crownGeo.dispose();
        }

        const lockPts = [
            [0.068 * L.rBase, 0],
            [-0.036 * L.rBase, 0.062 * L.rBase],
            [-0.062 * L.rBase, 0.042 * L.rBase],
            [-0.008 * L.rBase, 0],
            [-0.062 * L.rBase, -0.042 * L.rBase],
            [-0.036 * L.rBase, -0.062 * L.rBase]
        ];
        const lockGeo = makeBeveledExtrude(lockPts, 0.020 * L.rBase, 0.004 * L.rBase, { axis: 'y', bevelSegments: 1 });
        for (let k = 0; k < 4; k++) {
            const ang = (k / 4) * Math.PI * 2;
            const lockM = makeMesh(`vfx_lock_chevron_${k + 1}`, lockGeo, matCoreSolid, false);
            lockM.position.set(Math.cos(ang) * L.rCrown * 0.96, 0.18 * L.rBase, Math.sin(ang) * L.rCrown * 0.96);
            lockM.rotation.y = Math.PI - ang;
            lockM.userData.allowFloat = true;
            floatPivot.add(lockM);
        }
        lockGeo.dispose();

        // Single soft BLEND ground aura rim (<= 1 BLEND shell total for glTF 2.0 zero-sort-popping)
        const haloGeo = new THREE.RingGeometry(L.rOuter * 0.86, L.rBacking * 1.04, 36);
        haloGeo.rotateX(-Math.PI * 0.5);
        const haloMesh = markNamedPart(makeMesh('vfx_halo_rim', haloGeo, matHaloBlend, false));
        haloMesh.position.y = 0.018;
        haloMesh.userData.allowFloat = true;
        animGroup.add(haloMesh);
        haloGeo.dispose();
    }

    addSocket('vfx_origin', animGroup, [0, 0.05, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_selection_ring_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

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