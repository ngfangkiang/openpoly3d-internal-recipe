// Asset: waypoint_arrow_indicator | Pack: world_signifier_pack | OpenPoly3D V1.0 Recipe
// Grounded emitter plinth + dark-bezel 3D directional arrow + counter-rotating MASK rune rings + stacked chevrons.

export const meta = {
    id: 'waypoint_arrow_indicator',
    name: 'Waypoint Arrow Indicator',
    pack: 'world_signifier_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['waypoint_marker', 'directional_signifier', 'night_beacon'],
    sceneTags: ['signifier', 'waypoint', 'arrow', 'quest', 'indicator', 'beacon'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'quest_gold', options: ['quest_gold', 'tactical_cyan', 'alert_crimson', 'emerald_guide'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        chevronCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasBeaconRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Quest Waypoint Gold', values: { colorway: 'quest_gold', accentColor: '', scale: 1.0, chevronCount: 2, hasBeaconRing: true, nightMode: false } },
        compact_min: { label: 'Compact Path Marker', values: { colorway: 'emerald_guide', accentColor: '', scale: 0.75, chevronCount: 1, hasBeaconRing: false, nightMode: false } },
        grand_max: { label: 'Grand Tactical Beacon', values: { colorway: 'tactical_cyan', accentColor: '', scale: 1.35, chevronCount: 3, hasBeaconRing: true, nightMode: false } },
        night_or_state: { label: 'Night Quest Beacon', values: { colorway: 'quest_gold', accentColor: '#FF9E2C', scale: 1.05, chevronCount: 2, hasBeaconRing: true, nightMode: true } },
        alt_silhouette: { label: 'Alert Target Arrow', values: { colorway: 'alert_crimson', accentColor: '#FF3B6B', scale: 1.20, chevronCount: 3, hasBeaconRing: false, nightMode: false } }
    },
    relatedAssets: ['quest_exclamation_beacon', 'objective_ring_marker', 'tactical_chevron_gate', 'compass_pillar_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, markNamedPart,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['quest_gold', 'tactical_cyan', 'alert_crimson', 'emerald_guide'], 'quest_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
    const chevronCount = clampInt(options.chevronCount, 1, 3, 2);
    const hasBeaconRing = options.hasBeaconRing !== undefined ? Boolean(options.hasBeaconRing) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, scale: scaleVal, chevronCount, hasBeaconRing, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        quest_gold: {
            body: '#F2B830',
            bezel: '#252B36',
            metal: '#D4A24C',
            glow: '#FFAE2B',
            ramp: ['#FFFFFF', '#FFF2A6', '#F2A93B', '#5C3808']
        },
        tactical_cyan: {
            body: '#22B8E6',
            bezel: '#1D2532',
            metal: '#A6B7C9',
            glow: '#00E5FF',
            ramp: ['#FFFFFF', '#99F6FF', '#0077FF', '#141B4D']
        },
        alert_crimson: {
            body: '#D93B4E',
            bezel: '#2A1F26',
            metal: '#C89B54',
            glow: '#FF3B6B',
            ramp: ['#FFF0E6', '#FF758F', '#C9184A', '#3B0918']
        },
        emerald_guide: {
            body: '#32B36A',
            bezel: '#1F2B28',
            metal: '#B8C4D0',
            glow: '#3BFF9E',
            ramp: ['#FFFFFF', '#A8FFCE', '#1F9D55', '#0B3B24']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.quest_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = scaleVal;
    const L = strictLayout({
        S,
        rBase: 0.68 * S,
        rRingInner: 0.44 * S,
        rRingOuter: 0.84 * S,
        plinthH: 0.056 * S,
        arrowW: 0.72 * S,
        arrowH: 0.78 * S,
        arrowD: 0.14 * S,
        arrowCenterY: 0.86 * S,
        chevronW: 0.56 * S,
        chevronH: 0.24 * S,
        chevronStepY: 0.23 * S,
        rCore: 0.105 * S,
        rRivet: 0.032 * S,
        chevronCount,
        hasBeaconRing
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_sign_backing', 'stone_mineral', {
        color: '#161B24', roughness: 0.90, metalness: 0.04, weathering: 'none'
    });
    const matBezel = makeMat('mat_sign_bezel', 'secondary_trim', {
        color: pal.bezel, roughness: 0.46, metalness: 0.34, hdrMetalness: 0.62, weathering: 'subtle'
    });
    const matMetal = makeMat('mat_sign_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, weathering: 'none'
    });
    const matArrowBody = makeMat('mat_sign_arrow_body', 'primary_surface', {
        color: pal.body, roughness: 0.38, metalness: 0.08, clearcoat: 0.22, clearcoatRoughness: 0.32, weathering: 'none'
    });
    const matCoreSolid = makeMat('mat_sign_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_sign_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matRuneMask = makeMat('mat_sign_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matArcMask = makeMat('mat_sign_arc_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.74,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.74,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matTargetDecal = makeCanvasDecal('mat_sign_target_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#181E29';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.032;
        ctx.setLineDash([w * 0.09, w * 0.05]);
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.62, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = glowHex;
        for (let i = 0; i < 4; i++) {
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate((i * Math.PI) / 2);
            ctx.beginPath();
            ctx.moveTo(0, -r * 0.42);
            ctx.lineTo(w * 0.045, -r * 0.22);
            ctx.lineTo(-w * 0.045, -r * 0.22);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.34,
        metalness: 0.18,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 0.85 : 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    const fxPreset = roleProfile.materialEffects || { scrollUV: [0.35, 0], pulseHz: 1.5, pulseAmpRange: [0.75, 1.3] };
    registerMaterialEffect(matArcMask, {
        scrollUV: [fxPreset.scrollUV[0] || 0.35, 0],
        pulseHz: fxPreset.pulseHz || 1.5,
        pulseAmpRange: fxPreset.pulseAmpRange || [0.75, 1.30]
    });
    registerMaterialEffect(matRuneMask, {
        pulseHz: 1.2,
        pulseAmpRange: [0.80, 1.25]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.quest_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sign_arrow_body) matByName.mat_sign_arrow_body.color.set(p.body);
        if (matByName.mat_sign_bezel) matByName.mat_sign_bezel.color.set(p.bezel);
        if (matByName.mat_sign_metal) matByName.mat_sign_metal.color.set(p.metal);
        if (matByName.mat_sign_halo_blend) matByName.mat_sign_halo_blend.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_sign_core_solid', 0.90, 1.75],
            ['mat_sign_halo_blend', 0.65, 1.35],
            ['mat_sign_rune_mask', 0.78, 1.55],
            ['mat_sign_arc_mask', 0.74, 1.50],
            ['mat_sign_target_decal', 0.25, 0.85]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Grounded Daylight Backing & Emitter Plinth
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rBase * 1.06, 0],
        [L.rBase * 1.04, 0.016 * S],
        [L.rBase * 0.72, 0.018 * S],
        [0, 0.014 * S]
    ], 28);
    const backingMesh = markNamedPart(makeMesh('sign_daylight_backing', backingGeo, matBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    const plinthGeo = makeLatheProfile([
        [0, 0.008 * S],
        [L.rBase * 0.84, 0.008 * S],
        [L.rBase * 0.80, 0.038 * S],
        [L.rBase * 0.68, L.plinthH],
        [0, L.plinthH]
    ], 24);
    const plinthMesh = markNamedPart(makeMesh('sign_base_plinth', plinthGeo, matBezel));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const collarGeo = makeLatheProfile([
        [L.rBase * 0.65, 0.042 * S],
        [L.rBase * 0.77, 0.042 * S],
        [L.rBase * 0.75, 0.068 * S],
        [L.rBase * 0.67, 0.068 * S],
        [L.rBase * 0.65, 0.052 * S]
    ], 24);
    const collarMesh = makeMesh('sign_base_ring_collar', collarGeo, matMetal);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    mountSurfaceDecal('sign_base_target_decal', plinthMesh, matTargetDecal, [L.rBase * 1.12, L.rBase * 1.12], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    const lugGeo = makeRoundedBox(0.11 * S, 0.046 * S, 0.16 * S, 0.014 * S, { segments: 2, smoothness: 2.3 });
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2;
        const lug = makeMesh(`sign_cardinal_lug_${i + 1}`, lugGeo, matMetal);
        lug.position.set(Math.sin(ang) * L.rBase * 0.78, 0.032 * S, Math.cos(ang) * L.rBase * 0.78);
        lug.rotation.y = ang;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // 2. Counter-Rotating Ground Rune & Inner Beacon Pivots
    const idlePreset = roleProfile.idleMotion || { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.9 };
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.024 * S, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: idlePreset.spinRpm || 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const outerDiscGeo = new THREE.RingGeometry(L.rRingInner * 0.96, L.rRingOuter, 32);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('sign_ground_rune_disc', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.115 * S, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0.025, bobHz: 0.85 }
    }));

    const innerBandGeo = makeShockwaveRingGeo(L.rRingInner * 0.62, L.rRingInner * 0.76, 0.045 * S, { arcDeg: 360, waveCount: 4, radialSeg: 24 });
    const innerBand = makeMesh('sign_inner_halo_band', innerBandGeo, matArcMask, false);
    innerBand.userData.allowFloat = true;
    ringInnerPivot.add(innerBand);
    innerBandGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.055 * S, 0)));
    for (let f = 0; f < 2; f++) {
        const fa = f * Math.PI;
        const fin = makeMesh(`sign_inner_pip_${f + 1}`, finGeo, matMetal);
        fin.position.set(Math.cos(fa) * L.rRingInner * 0.84, 0.02 * S, Math.sin(fa) * L.rRingInner * 0.84);
        fin.scale.set(0.85, 1.35, 0.85);
        fin.userData.allowFloat = true;
        ringInnerPivot.add(fin);
    }
    finGeo.dispose();

    if (L.hasBeaconRing) {
        for (let a = 0; a < 3; a++) {
            const arcGeo = makeShockwaveRingGeo(L.rRingInner * 0.95, L.rRingInner * 1.24, 0.10 * S, {
                arcDeg: 96,
                startDeg: a * 120,
                waveCount: 2
            });
            const arcMesh = makeMesh(`sign_beacon_arc_${a + 1}`, arcGeo, matArcMask, false);
            arcMesh.userData.allowFloat = true;
            ringInnerPivot.add(arcMesh);
            arcGeo.dispose();
        }

        const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.072 * S, 0)));
        for (let p = 0; p < 4; p++) {
            const pa = (p * Math.PI) / 2 + Math.PI / 4;
            const pip = makeMesh(`sign_orbit_shard_${p + 1}`, pipGeo, matBezel);
            pip.position.set(Math.cos(pa) * L.rRingOuter * 0.88, 0.24 * S + (p % 2) * 0.10 * S, Math.sin(pa) * L.rRingOuter * 0.88);
            pip.rotation.set(0.22, pa, 0.15);
            pip.scale.set(0.8, 1.45, 0.8);
            pip.userData.allowFloat = true;
            ringOuterPivot.add(pip);
        }
        pipGeo.dispose();
    }

    // 3. Floating Directional 3D Arrow & Stacked Trailing Chevrons
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.arrowCenterY, 0], {
        role: 'vfx_bobber',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: {
            spinRpm: 18,
            spinAxis: 'y',
            bobAmpMeters: idlePreset.bobAmpMeters || 0.065,
            bobHz: idlePreset.bobHz || 0.95
        }
    }));

    const buildArrowPts = (sXY) => [
        [0, -L.arrowH * 0.52 * sXY],
        [L.arrowW * 0.50 * sXY, L.arrowH * 0.04 * sXY],
        [L.arrowW * 0.21 * sXY, L.arrowH * 0.04 * sXY],
        [L.arrowW * 0.21 * sXY, L.arrowH * 0.48 * sXY],
        [-L.arrowW * 0.21 * sXY, L.arrowH * 0.48 * sXY],
        [-L.arrowW * 0.21 * sXY, L.arrowH * 0.04 * sXY],
        [-L.arrowW * 0.50 * sXY, L.arrowH * 0.04 * sXY]
    ];

    // 3-tier Z-stepped arrow layers (zero coplanar faces on +Z and -Z)
    const bezelGeo = makeBeveledExtrude(buildArrowPts(1.13), L.arrowD * 0.66, 0.022 * S, {
        cornerRadius: 0.028 * S,
        cornerSegments: 3,
        bevelSegments: 2
    });
    const arrowBezel = markNamedPart(makeMesh('sign_arrow_bezel', bezelGeo, matBezel));
    arrowBezel.userData.allowFloat = true;
    floatPivot.add(arrowBezel);
    bezelGeo.dispose();

    const bodyGeo = makeBeveledExtrude(buildArrowPts(0.98), L.arrowD, 0.024 * S, {
        cornerRadius: 0.024 * S,
        cornerSegments: 3,
        bevelSegments: 2
    });
    const arrowBody = markNamedPart(makeMesh('sign_arrow_body', bodyGeo, matArrowBody));
    arrowBody.userData.allowFloat = true;
    floatPivot.add(arrowBody);
    bodyGeo.dispose();

    const inlayGeo = makeBeveledExtrude(buildArrowPts(0.60), L.arrowD * 1.18, 0.012 * S, {
        cornerRadius: 0.014 * S,
        cornerSegments: 2,
        bevelSegments: 2
    });
    const arrowInlay = makeMesh('sign_arrow_inlay', inlayGeo, matCoreSolid, false);
    arrowInlay.userData.allowFloat = true;
    floatPivot.add(arrowInlay);
    inlayGeo.dispose();

    // Chunky brass hardware rivets & tip/finial caps
    const rivetGeo = makeLatheProfile([
        [0, 0],
        [L.rRivet, 0],
        [L.rRivet * 0.88, L.arrowD * 0.66],
        [0, L.arrowD * 0.72]
    ], 12);
    for (const [idx, sx] of [-1, 1].entries()) {
        for (const [zIdx, sz] of [-1, 1].entries()) {
            const riv = makeMesh(`sign_arrow_rivet_${idx === 0 ? 'l' : 'r'}_${zIdx === 0 ? 'b' : 'f'}`, rivetGeo, matMetal);
            riv.position.set(sx * L.arrowW * 0.34, L.arrowH * 0.01, sz * L.arrowD * 0.36);
            riv.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            riv.userData.allowFloat = true;
            floatPivot.add(riv);
        }
    }
    rivetGeo.dispose();

    const finialGeo = makeRoundedBox(L.arrowW * 0.44, 0.065 * S, L.arrowD * 1.08, 0.016 * S, { segments: 2, smoothness: 2.3 });
    const finialMesh = makeMesh('sign_arrow_finial', finialGeo, matMetal);
    finialMesh.position.set(0, L.arrowH * 0.49, 0);
    finialMesh.userData.allowFloat = true;
    floatPivot.add(finialMesh);
    finialGeo.dispose();

    const tipCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.068 * S, 0.14 * S, 4)));
    tipCapGeo.rotateX(Math.PI);
    const tipCap = makeMesh('sign_arrow_tip_cap', tipCapGeo, matMetal);
    tipCap.position.set(0, -L.arrowH * 0.56, 0);
    tipCap.rotation.y = Math.PI * 0.25;
    tipCap.userData.allowFloat = true;
    floatPivot.add(tipCap);
    tipCapGeo.dispose();

    // 4. Energy Core Pivot (Single Volumetric BLEND Shell Cap)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, L.arrowH * 0.08, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: -30, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0));
    const corePair = makeVolumetricShellPair('sign_energy_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.74 });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(corePair.group);
    coreGeo.dispose();

    // 5. Stacked Trailing 3D Chevrons (structure knob)
    const buildChevronPts = (w, h) => [
        [0, -h * 0.56],
        [w * 0.50, h * 0.16],
        [w * 0.36, h * 0.48],
        [0, -h * 0.06],
        [-w * 0.36, h * 0.48],
        [-w * 0.50, h * 0.16]
    ];

    for (let c = 0; c < L.chevronCount; c++) {
        const taper = 1.0 - c * 0.12;
        const cW = L.chevronW * taper;
        const cH = L.chevronH * taper;
        const cy = L.arrowH * 0.68 + c * L.chevronStepY;

        const chBezelGeo = makeBeveledExtrude(buildChevronPts(cW * 1.12, cH * 1.12), L.arrowD * 0.48, 0.014 * S, {
            cornerRadius: 0.016 * S,
            cornerSegments: 2,
            bevelSegments: 2
        });
        const chBezel = makeMesh(`sign_chevron_bezel_${c + 1}`, chBezelGeo, matBezel);
        chBezel.position.set(0, cy, 0);
        chBezel.userData.allowFloat = true;
        floatPivot.add(chBezel);
        chBezelGeo.dispose();

        const chCoreGeo = makeBeveledExtrude(buildChevronPts(cW * 0.88, cH * 0.84), L.arrowD * 0.68, 0.010 * S, {
            cornerRadius: 0.012 * S,
            cornerSegments: 2,
            bevelSegments: 2
        });
        const chCore = makeMesh(`sign_chevron_core_${c + 1}`, chCoreGeo, matCoreSolid, false);
        chCore.position.set(0, cy, 0);
        chCore.userData.allowFloat = true;
        floatPivot.add(chCore);
        chCoreGeo.dispose();
    }

    // 6. Standard Socket & Analytical Collider
    addSocket('vfx_origin', animGroup, [0, L.arrowCenterY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_signifier_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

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