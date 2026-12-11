// Asset: holographic_dash_refill_icon | Pack: world_signifier_pack | OpenPoly3D V1.0 Recipe
// Sci-Fi holographic dash-refill signifier with hex emitter plinth, counter-rotating MASK scan arcs, and stacked 3D dash chevrons.

export const meta = {
    id: 'holographic_dash_refill_icon',
    name: 'Holographic Dash Refill Icon',
    pack: 'world_signifier_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_signifier', 'dash_refill', 'holographic_beacon', 'rotary_hud'],
    sceneTags: ['vfx', 'signifier', 'hologram', 'dash', 'refill', 'scifi', 'cyber', 'icon'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cyber_cyan', options: ['cyber_cyan', 'overdrive_amber', 'plasma_magenta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 0.72, min: 0.55, max: 0.95, step: 0.10 },
        chevronCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasEmitterRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cyber Dash Refill', values: { colorway: 'cyber_cyan', accentColor: '', radius: 0.72, chevronCount: 2, hasEmitterRing: true, nightMode: false } },
        compact_min: { label: 'Compact Single Dash', values: { colorway: 'cyber_cyan', accentColor: '', radius: 0.55, chevronCount: 1, hasEmitterRing: false, nightMode: false } },
        grand_max: { label: 'Triple Overdrive Beacon', values: { colorway: 'overdrive_amber', accentColor: '', radius: 0.95, chevronCount: 3, hasEmitterRing: true, nightMode: false } },
        night_or_state: { label: 'Night Hologram Surge', values: { colorway: 'cyber_cyan', accentColor: '#00E5FF', radius: 0.75, chevronCount: 2, hasEmitterRing: true, nightMode: true } },
        alt_silhouette: { label: 'Plasma Triple Stack', values: { colorway: 'plasma_magenta', accentColor: '#FF3B6B', radius: 0.85, chevronCount: 3, hasEmitterRing: false, nightMode: false } }
    },
    relatedAssets: ['holo_checkpoint_beacon', 'cyber_jump_pad_ring', 'tactical_waypoint_marker', 'energy_shield_pickup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeErodedVortexGeo,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cyber_cyan', 'overdrive_amber', 'plasma_magenta'], 'cyber_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.55, 0.95, 0.72);
    const chevronCount = clampInt(options.chevronCount, 1, 3, 2);
    const hasEmitterRing = options.hasEmitterRing !== undefined ? Boolean(options.hasEmitterRing) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, chevronCount, hasEmitterRing, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        cyber_cyan: {
            ramp: ['#FFFFFF', '#99F6FF', '#00B8FF', '#0E2447'],
            glow: '#00E5FF',
            chassis: '#262D38',
            trim: '#8C99AA'
        },
        overdrive_amber: {
            ramp: ['#FFFFFF', '#FFF0A0', '#FF9E2C', '#5C2608'],
            glow: '#FF9E2C',
            chassis: '#2D2926',
            trim: '#A69A8A'
        },
        plasma_magenta: {
            ramp: ['#FFF0F7', '#FF99C8', '#FF3B6B', '#3E0B2E'],
            glow: '#FF3B6B',
            chassis: '#2A2534',
            trim: '#9A8FA8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cyber_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = radius / 0.72;
    const L = strictLayout({
        S,
        rOuter: radius,
        rRubber: radius * 0.59,
        rubberH: 0.022 * S,
        rPlinth: radius * 0.54,
        plinthH: 0.078 * S,
        rCollar: radius * 0.43,
        rLens: radius * 0.34,
        rRingInner: radius * 0.64,
        rRingOuter: radius * 1.00,
        rScanInner: radius * 0.46,
        rScanOuter: radius * 0.58,
        ringMidY: 0.42 * S,
        coneH: 0.62 * S,
        iconY: 0.94 * S,
        rCore: 0.13 * S,
        chevHalfW: 0.25 * S,
        chevH: 0.21 * S,
        chevStepY: 0.165 * S,
        chevDepth: 0.056 * S,
        frameDepth: 0.036 * S,
        chevBevel: 0.010 * S
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texChevron = makeVfxAlphaGradient('vertical_fade', { size: 128, steps: 4, colorRamp: pal.ramp });

    const matRubberPad = makeMat('mat_emitter_rubber', 'primary_surface', {
        color: '#1A1F26', roughness: 0.88, metalness: 0.04,
        microTexture: true, microKind: 'rubber'
    });
    const matChassisDark = makeMat('mat_emitter_chassis', 'metal_hardware', {
        color: pal.chassis, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.84,
        microTexture: true, microKind: 'panel_lines'
    });
    const matTrimSteel = makeMat('mat_emitter_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrassHardware = makeMat('mat_emitter_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGroundMask = makeMat('mat_holo_ground_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matScanMask = makeMat('mat_holo_scan_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matChevronGlow = makeMat('mat_dash_chevron_glow', 'emissive_core', {
        color: '#FFFFFF', map: texChevron, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.70 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.70, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_dash_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_dash_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.0, transparent: true, opacity: 0.32,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.62,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.62,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matLensDecal = makeCanvasDecal('mat_emitter_lens_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'cyber_hex', {
            bgColor: '#0E1520', primaryColor: glowHex, accentColor: '#FFFFFF', transparentBg: false
        });
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = Math.max(3, w * 0.025);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DASH', w * 0.5, h * 0.5, w * 0.56);
    }, {
        size: 256, clipCircle: true, roughness: 0.16, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerMaterialEffect(matScanMask, {
        scrollUV: [0, -1.6],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.6,
        pulseAmpRange: [0.75, 1.35]
    });
    registerMaterialEffect(matGroundMask, {
        pulseHz: 1.2,
        pulseAmpRange: [0.80, 1.25]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cyber_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_emitter_chassis) matByName.mat_emitter_chassis.color.set(p.chassis);
        if (matByName.mat_emitter_trim) matByName.mat_emitter_trim.color.set(p.trim);
        if (matByName.mat_dash_halo_blend) matByName.mat_dash_halo_blend.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_holo_ground_mask', 0.80, 1.55],
            ['mat_holo_scan_mask', 0.72, 1.50],
            ['mat_dash_chevron_glow', 0.90, 1.70],
            ['mat_dash_core_solid', 0.95, 1.80],
            ['mat_dash_halo_blend', 0.62, 1.30],
            ['mat_emitter_lens_decal', 0.65, 1.40]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const makeHexPts = (r) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    };

    const rubberGeo = makeBeveledExtrude(makeHexPts(L.rRubber), L.rubberH, 0.005 * L.S, { axis: 'y', bevelSegments: 2 });
    const rubberPad = markNamedPart(makeMesh('emitter_rubber_pad', rubberGeo, matRubberPad));
    rubberPad.position.set(0, L.rubberH * 0.5, 0);
    animGroup.add(rubberPad);
    rubberGeo.dispose();

    const plinthGeo = makeBeveledExtrude(makeHexPts(L.rPlinth), L.plinthH, 0.012 * L.S, { axis: 'y', bevelSegments: 2, bevelHighlight: 0.18 });
    const plinthMesh = markNamedPart(makeMesh('emitter_plinth_base', plinthGeo, matChassisDark));
    plinthMesh.position.set(0, L.rubberH * 0.55 + L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0.070 * L.S],
        [L.rCollar * 1.04, 0.070 * L.S],
        [L.rCollar, 0.114 * L.S],
        [L.rLens * 1.04, 0.114 * L.S],
        [L.rLens * 0.98, 0.096 * L.S],
        [0, 0.096 * L.S]
    ], 24);
    const collarMesh = markNamedPart(makeMesh('emitter_trim_collar', collarGeo, matTrimSteel));
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const lensCapGeo = makeLatheProfile([
        [0, 0.088 * L.S],
        [L.rLens, 0.088 * L.S],
        [L.rLens, 0.108 * L.S],
        [0, 0.108 * L.S]
    ], 24);
    const lensCap = markNamedPart(makeMesh('emitter_lens_cap', lensCapGeo, matChassisDark));
    animGroup.add(lensCap);
    lensCapGeo.dispose();

    mountSurfaceDecal('emitter_lens_decal', lensCap, matLensDecal, [L.rLens * 1.80, L.rLens * 1.80], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const statusRingGeo = makeLatheProfile([
        [0, 0.096 * L.S],
        [L.rCollar * 1.07, 0.096 * L.S],
        [L.rCollar * 1.07, 0.106 * L.S],
        [L.rCollar * 0.98, 0.106 * L.S],
        [0, 0.100 * L.S]
    ], 24);
    const statusRing = makeMesh('emitter_status_ring', statusRingGeo, matCoreSolid, false);
    animGroup.add(statusRing);
    statusRingGeo.dispose();

    const clawGeo = makeRoundedBox(0.068 * L.S, 0.076 * L.S, 0.125 * L.S, 0.012 * L.S, { segments: 2, smoothness: 2.3 });
    const rivetGeo = new THREE.CylinderGeometry(0.013 * L.S, 0.015 * L.S, 0.018 * L.S, 8);
    for (let c = 0; c < 3; c++) {
        const ang = (c / 3) * Math.PI * 2;
        const rClaw = L.rPlinth * 0.80;
        const claw = makeMesh(`emitter_claw_${c + 1}`, clawGeo, matChassisDark);
        claw.position.set(Math.sin(ang) * rClaw, 0.078 * L.S, Math.cos(ang) * rClaw);
        claw.rotation.set(-0.22, ang, 0);
        animGroup.add(claw);

        const rivet = makeMesh(`emitter_rivet_${c + 1}`, rivetGeo, matBrassHardware);
        rivet.position.set(Math.sin(ang) * (rClaw + 0.025 * L.S), 0.112 * L.S, Math.cos(ang) * (rClaw + 0.025 * L.S));
        animGroup.add(rivet);
    }
    clawGeo.dispose();
    rivetGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.026 * L.S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const groundRingGeo = new THREE.RingGeometry(L.rRingInner, L.rRingOuter, 32);
    groundRingGeo.rotateX(-Math.PI * 0.5);
    const groundRing = makeMesh('vfx_ground_holo_ring', groundRingGeo, matGroundMask, false);
    groundRing.userData.allowFloat = true;
    ringOuterPivot.add(groundRing);
    groundRingGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.055 * L.S, 0)));
    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2 + Math.PI / 3;
        const node = makeMesh(`vfx_holo_node_${i + 1}`, shardGeo, matTrimSteel);
        node.position.set(Math.cos(ang) * L.rRingOuter * 0.84, 0.22 * L.S + (i % 2) * 0.08 * L.S, Math.sin(ang) * L.rRingOuter * 0.84);
        node.rotation.set(0.3, ang, 0.2);
        node.userData.allowFloat = true;
        ringOuterPivot.add(node);
    }
    shardGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.ringMidY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -28, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.9 }
    }));

    if (hasEmitterRing) {
        for (let a = 0; a < 3; a++) {
            const arcGeo = makeShockwaveRingGeo(L.rScanInner, L.rScanOuter, 0.13 * L.S, {
                arcDeg: 95, startDeg: a * 120, waveCount: 3
            });
            const arcMesh = makeMesh(`vfx_scan_arc_${a + 1}`, arcGeo, matScanMask, false);
            arcMesh.userData.allowFloat = true;
            ringInnerPivot.add(arcMesh);
            arcGeo.dispose();
        }

        const finGeo = makeRoundedBox(0.032 * L.S, 0.11 * L.S, 0.068 * L.S, 0.008 * L.S, { segments: 2 });
        for (let f = 0; f < 3; f++) {
            const fa = (f / 3) * Math.PI * 2 + Math.PI / 3;
            const fin = makeMesh(`vfx_projector_fin_${f + 1}`, finGeo, matChassisDark);
            fin.position.set(Math.sin(fa) * (L.rScanOuter + 0.032 * L.S), 0.02 * L.S, Math.cos(fa) * (L.rScanOuter + 0.032 * L.S));
            fin.rotation.set(0.18, fa, 0);
            fin.userData.allowFloat = true;
            ringInnerPivot.add(fin);
        }
        finGeo.dispose();

        const coneGeo = makeErodedVortexGeo(L.rLens * 0.86, L.rScanOuter * 0.92, L.coneH, {
            radialSeg: 20, heightSeg: 6, twistTurns: 0.75, waistPinch: 0.12
        });
        const coneMesh = markNamedPart(makeMesh('vfx_holo_beam_cone', coneGeo, matScanMask, false));
        coneMesh.position.set(0, 0.11 * L.S - L.ringMidY, 0);
        coneMesh.userData.allowFloat = true;
        ringInnerPivot.add(coneMesh);
        coneGeo.dispose();
    }

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.iconY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 1.1 }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const coreGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0));
    coreGeo.scale(0.82, 1.32, 0.82);
    const corePair = makeVolumetricShellPair('vfx_dash_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    corePair.group.position.set(0, -0.22 * L.S, 0);
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(corePair.group);
    coreGeo.dispose();

    const makeChevronPts = (hw, h, thick) => [
        [0, h * 0.56],
        [hw, -h * 0.24],
        [hw * 0.76, -h * 0.44],
        [0, h * 0.56 - thick],
        [-hw * 0.76, -h * 0.44],
        [-hw, -h * 0.24]
    ];

    const chevGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeChevronPts(L.chevHalfW, L.chevH, 0.095 * L.S),
        L.chevDepth, L.chevBevel,
        { axis: 'z', bevelSegments: 2, bevelHighlight: 0.22 }
    ));
    const chevFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeChevronPts(L.chevHalfW * 1.12, L.chevH * 1.12, 0.118 * L.S),
        L.frameDepth, L.chevBevel * 0.8,
        { axis: 'z', bevelSegments: 2 }
    ));

    const stackOffset = (chevronCount - 1) * 0.5;
    for (let k = 0; k < chevronCount; k++) {
        const cy = 0.06 * L.S + (k - stackOffset) * L.chevStepY;
        const chev = markNamedPart(makeMesh(`dash_chevron_${k + 1}`, chevGeo, matChevronGlow, false));
        chev.position.set(0, cy, 0);
        chev.userData.allowFloat = true;
        corePivot.add(chev);

        const frame = makeMesh(`dash_chevron_frame_${k + 1}`, chevFrameGeo, matChassisDark);
        frame.position.set(0, cy, 0);
        frame.userData.allowFloat = true;
        corePivot.add(frame);
    }
    chevGeo.dispose();
    chevFrameGeo.dispose();

    const bracketPts = [
        [0, 0],
        [0.095 * L.S, 0],
        [0.095 * L.S, 0.026 * L.S],
        [0.026 * L.S, 0.026 * L.S],
        [0.026 * L.S, 0.095 * L.S],
        [0, 0.095 * L.S]
    ];
    const bracketGeo = makeBeveledExtrude(bracketPts, 0.028 * L.S, 0.005 * L.S, { axis: 'z', bevelSegments: 2 });
    const cornerSpecs = [
        [-0.36 * L.S, -0.34 * L.S, 0],
        [0.36 * L.S, -0.34 * L.S, Math.PI * 0.5],
        [0.36 * L.S, 0.34 * L.S, Math.PI],
        [-0.36 * L.S, 0.34 * L.S, -Math.PI * 0.5]
    ];
    for (const [idx, [bx, by, rotZ]] of cornerSpecs.entries()) {
        const br = makeMesh(`reticle_bracket_${idx + 1}`, bracketGeo, matChassisDark);
        br.position.set(bx, by, 0);
        br.rotation.set(0, 0, rotZ);
        br.userData.allowFloat = true;
        corePivot.add(br);
    }
    bracketGeo.dispose();

    const wingGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * L.S, 0)));
    wingGeo.scale(0.45, 1.55, 0.60);
    for (const [idx, sgn] of [-1, 1].entries()) {
        const wing = makeMesh(`dash_wing_shard_${idx + 1}`, wingGeo, matCoreSolid, false);
        wing.position.set(sgn * 0.38 * L.S, 0.02 * L.S, 0);
        wing.rotation.set(0, 0, -sgn * 0.28);
        wing.userData.allowFloat = true;
        corePivot.add(wing);
    }
    wingGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, L.iconY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_dash_refill_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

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