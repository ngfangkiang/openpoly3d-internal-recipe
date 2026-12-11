// Asset: vertical_light_beacon | Pack: world_signifier_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | glTF 2.0 Zero-Sort-Flicker MASK + Single-Halo Hybrid

export const meta = {
    id: 'vertical_light_beacon',
    name: 'Vertical Light Beacon',
    pack: 'world_signifier_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_waypoint', 'vertical_beacon', 'rotary_signifier', 'night_beacon'],
    sceneTags: ['vfx', 'beacon', 'waypoint', 'signifier', 'beam', 'scifi', 'quest'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_cyan', options: ['tactical_cyan', 'solar_waypoint', 'extraction_emerald', 'alert_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 0.9, min: 0.65, max: 1.25, step: 0.15 },
        beamHeight: { type: 'number', group: 'proportion', default: 2.3, min: 1.6, max: 3.0, step: 0.35 },
        pylonCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasHaloChevron: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Tactical Sky Beacon',
            values: { colorway: 'tactical_cyan', accentColor: '', radius: 0.9, beamHeight: 2.3, pylonCount: 4, hasHaloChevron: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Solar Marker',
            values: { colorway: 'solar_waypoint', accentColor: '', radius: 0.65, beamHeight: 1.6, pylonCount: 3, hasHaloChevron: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Extraction Pillar',
            values: { colorway: 'extraction_emerald', accentColor: '', radius: 1.25, beamHeight: 3.0, pylonCount: 6, hasHaloChevron: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Overdrive Beacon',
            values: { colorway: 'tactical_cyan', accentColor: '#00E5FF', radius: 0.95, beamHeight: 2.5, pylonCount: 4, hasHaloChevron: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Crimson Alert Column',
            values: { colorway: 'alert_crimson', accentColor: '#FF3B6B', radius: 1.1, beamHeight: 2.65, pylonCount: 5, hasHaloChevron: false, nightMode: false }
        }
    },
    relatedAssets: [
        'quest_exclamation_marker',
        'tactical_extraction_pad',
        'arcane_waypoint_ring',
        'hovering_chevron_signifier'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeLightningBoltGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_cyan', 'solar_waypoint', 'extraction_emerald', 'alert_crimson'], 'tactical_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.65, 1.25, 0.9);
    const beamHeight = clamp(options.beamHeight, 1.6, 3.0, 2.3);
    const pylonCount = clampInt(options.pylonCount, 3, 6, 4);
    const hasHaloChevron = options.hasHaloChevron !== undefined ? Boolean(options.hasHaloChevron) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, beamHeight, pylonCount, hasHaloChevron, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        tactical_cyan: {
            ramp: ['#FFFFFF', '#A6F7FF', '#00B8FF', '#0E245E'],
            glow: '#00E5FF',
            base: '#1B222E',
            pylon: '#374151',
            metal: '#B8C4D0'
        },
        solar_waypoint: {
            ramp: ['#FFFFFF', '#FFF1A8', '#FF9E2C', '#5E2C06'],
            glow: '#FF9E2C',
            base: '#221E1A',
            pylon: '#4A4136',
            metal: '#D4A24C'
        },
        extraction_emerald: {
            ramp: ['#FFFFFF', '#AEFFD8', '#14D97B', '#083D2A'],
            glow: '#24F08E',
            base: '#182420',
            pylon: '#2F453E',
            metal: '#A9C2B8'
        },
        alert_crimson: {
            ramp: ['#FFF2EC', '#FF8570', '#E62246', '#3B0814'],
            glow: '#FF3B6B',
            base: '#24181E',
            pylon: '#452E38',
            metal: '#C2B2B8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_cyan;
    const activeRamp = pal.ramp || roleProfile.colorRamp4;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rBase: radius,
        baseH: 0.052,
        rBezelOuter: radius * 0.74,
        rBezelInner: radius * 0.44,
        bezelH: 0.095,
        rPylonOrbit: radius * 0.80,
        pylonW: radius * 0.18,
        pylonH: radius * 0.34,
        pylonD: radius * 0.24,
        rInnerRing: radius * 0.56,
        rOuterRing: radius * 0.94,
        rBeamInnerBot: radius * 0.18,
        rBeamInnerTop: radius * 0.11,
        rBeamOuterBot: radius * 0.34,
        rBeamOuterTop: radius * 0.25,
        beamH: beamHeight,
        coreY: Math.min(beamHeight * 0.30, 0.74),
        midRingY: beamHeight * 0.52,
        chevronY: beamHeight * 0.82,
        rCore: radius * 0.16,
        pylonCount,
        hasHaloChevron
    });

    const texBeamFlame = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: activeRamp });
    const texGlyphBand = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: activeRamp });
    const texSwirlFlipbook = makeVfxFlipbookTexture('magic_swirl', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: activeRamp });

    const matBacking = makeMat('mat_beacon_backing', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.06,
        aoAxis: 'y',
        aoBottom: 0.72,
        aoTop: 1.0
    });
    const matPylon = makeMat('mat_beacon_pylon', 'primary_surface', {
        color: pal.pylon,
        roughness: 0.48,
        metalness: 0.16,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: 'subtle'
    });
    const matMetal = makeMat('mat_beacon_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.86,
        microTexture: true,
        microKind: 'metal'
    });
    const matDarkBezel = makeMat('mat_beacon_dark_bezel', 'secondary_trim', {
        color: '#202632',
        roughness: 0.38,
        metalness: 0.42,
        hdrMetalness: 0.72
    });
    const matBeamMask = makeMat('mat_beacon_beam_mask', 'emissive_core', {
        color: '#FFFFFF',
        map: texBeamFlame,
        alphaTest: 0.35,
        side: THREE.DoubleSide,
        roughness: 0.18,
        metalness: 0.0,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.70 : 0.90,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.90,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.70,
        nightUseAccent: true
    });
    const matVortexFlipbook = makeMat('mat_beacon_vortex_flip', 'emissive_core', {
        color: '#FFFFFF',
        map: texSwirlFlipbook,
        alphaTest: 0.35,
        side: THREE.DoubleSide,
        roughness: 0.20,
        metalness: 0.0,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.78,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_beacon_glyph_mask', 'emissive_core', {
        color: '#FFFFFF',
        map: texGlyphBand,
        alphaTest: 0.35,
        side: THREE.DoubleSide,
        roughness: 0.20,
        metalness: 0.0,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.80,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_beacon_core_solid', 'emissive_core', {
        color: '#FFFFFF',
        roughness: 0.10,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.85 : 1.00,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 1.00,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_beacon_halo_blend', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.0,
        transparent: true,
        opacity: 0.34,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matGroundDecal = makeCanvasDecal('mat_beacon_reticle_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.46;
        ctx.clearRect(0, 0, w, h);

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.92, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 3;
        ctx.setLineDash([14, 10]);
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const r0 = i % 2 === 0 ? rMax * 0.44 : rMax * 0.76;
            const r1 = rMax * 0.92;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx.stroke();
        }

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.24, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        alphaTest: 0.35,
        roughness: 0.25,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.75,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.75,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerMaterialEffect(matBeamMask, {
        scrollUV: [0, -1.85],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.6,
        pulseAmpRange: [0.78, 1.32]
    });
    registerMaterialEffect(matVortexFlipbook, {
        flipbookGrid: [4, 4],
        flipbookFps: roleProfile.materialEffects.flipbookFps || 16,
        pulseHz: 1.35,
        pulseAmpRange: [0.75, 1.25]
    });
    registerMaterialEffect(matGlyphMask, {
        scrollUV: [0.42, 0],
        pulseHz: 1.4,
        pulseAmpRange: [0.76, 1.28]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_beacon_backing) matByName.mat_beacon_backing.color.set(p.base);
        if (matByName.mat_beacon_pylon) matByName.mat_beacon_pylon.color.set(p.pylon);
        if (matByName.mat_beacon_metal) matByName.mat_beacon_metal.color.set(p.metal);
        if (matByName.mat_beacon_halo_blend) matByName.mat_beacon_halo_blend.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_beacon_beam_mask', 0.90, 1.70],
            ['mat_beacon_vortex_flip', 0.78, 1.55],
            ['mat_beacon_glyph_mask', 0.80, 1.55],
            ['mat_beacon_core_solid', 1.00, 1.85],
            ['mat_beacon_halo_blend', 0.65, 1.35],
            ['mat_beacon_reticle_decal', 0.75, 1.45]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Grounded Dark-Backing Emitter Plinth (Daylight / Snow Contrast)
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rBase * 1.04, 0],
        [L.rBase * 1.02, L.baseH * 0.55],
        [L.rBase * 0.92, L.baseH],
        [0, L.baseH]
    ], 24);
    const backing = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    const decalSize = L.rBase * 1.58;
    mountSurfaceDecal('vfx_ground_reticle', backing, matGroundDecal, [decalSize, decalSize], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        parent: animGroup
    });

    // 2. Stepped Metallic Aperture Bezel & Recessed Emitter Dish
    const bezelGeo = makeLatheProfile([
        [0, L.baseH - 0.014],
        [L.rBezelOuter, L.baseH - 0.014],
        [L.rBezelOuter * 0.96, L.baseH + L.bezelH * 0.62],
        [L.rBezelOuter * 0.82, L.baseH + L.bezelH],
        [L.rBezelInner, L.baseH + L.bezelH],
        [L.rBezelInner * 0.86, L.baseH + L.bezelH * 0.35],
        [0, L.baseH + L.bezelH * 0.35]
    ], 24);
    const bezel = markNamedPart(makeMesh('vfx_emitter_bezel', bezelGeo, matDarkBezel));
    animGroup.add(bezel);
    bezelGeo.dispose();

    const lensGeo = makeLatheProfile([
        [0, L.baseH + L.bezelH * 0.30],
        [L.rBezelInner * 0.78, L.baseH + L.bezelH * 0.30],
        [L.rBezelInner * 0.72, L.baseH + L.bezelH * 0.52],
        [0, L.baseH + L.bezelH * 0.58]
    ], 20);
    const emitterLens = markNamedPart(makeMesh('vfx_emitter_lens', lensGeo, matCoreSolid, false));
    animGroup.add(emitterLens);
    lensGeo.dispose();

    // 3. Grounded Armored Anchor Pylons + Emitter Claws + Fastener Bolts
    const pylonBodyGeo = makeRoundedBox(L.pylonW, L.pylonH, L.pylonD, 0.024, { segments: 2, smoothness: 2.3, taper: 0.72 });
    const clawPts = [
        [-L.pylonD * 0.32, 0],
        [L.pylonD * 0.42, 0],
        [L.pylonD * 0.24, L.pylonH * 0.56],
        [-L.pylonD * 0.14, L.pylonH * 0.64],
        [-L.pylonD * 0.36, L.pylonH * 0.22]
    ];
    const pylonClawGeo = makeBeveledExtrude(clawPts, L.pylonW * 0.42, 0.012, { axis: 'x', bevelSegments: 2 });
    const lampGeo = makeRoundedBox(L.pylonW * 0.56, L.pylonH * 0.24, 0.036, 0.008, { segments: 2 });
    const boltGeo = makeFaceted(new THREE.CylinderGeometry(0.028 * L.rBase, 0.032 * L.rBase, 0.024, 6));

    for (let i = 0; i < L.pylonCount; i++) {
        const ang = (i / L.pylonCount) * Math.PI * 2 + Math.PI * 0.25;
        const px = Math.cos(ang) * L.rPylonOrbit;
        const pz = Math.sin(ang) * L.rPylonOrbit;

        const pylonHost = new THREE.Group();
        pylonHost.name = `beacon_pylon_group_${i + 1}`;
        pylonHost.position.set(px, L.baseH - 0.015, pz);
        pylonHost.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(pylonHost);

        const pBody = makeMesh(`vfx_pylon_body_${i + 1}`, pylonBodyGeo, matPylon);
        pBody.position.set(0, L.pylonH * 0.5, 0);
        pBody.rotation.x = 0.16;
        pylonHost.add(pBody);

        const pClaw = makeMesh(`vfx_pylon_claw_${i + 1}`, pylonClawGeo, matMetal);
        pClaw.position.set(0, L.pylonH * 0.72, -L.pylonD * 0.12);
        pClaw.rotation.x = 0.28;
        pylonHost.add(pClaw);

        const pLamp = makeMesh(`vfx_pylon_lamp_${i + 1}`, lampGeo, matCoreSolid, false);
        pLamp.position.set(0, L.pylonH * 0.62, -L.pylonD * 0.36);
        pLamp.rotation.x = 0.16;
        pylonHost.add(pLamp);

        const boltAng = ang + Math.PI / L.pylonCount;
        const bolt = makeMesh(`vfx_bezel_bolt_${i + 1}`, boltGeo, matMetal);
        bolt.position.set(Math.cos(boltAng) * L.rBezelOuter * 0.88, L.baseH + L.bezelH * 0.72, Math.sin(boltAng) * L.rBezelOuter * 0.88);
        animGroup.add(bolt);
    }
    pylonBodyGeo.dispose();
    pylonClawGeo.dispose();
    lampGeo.dispose();
    boltGeo.dispose();

    // 4. Counter-Rotating Lower Glyph Ring & Orbiting Faceted Shards (ring_outer_pivot)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.baseH + L.bezelH + 0.06, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rInnerRing * 0.92, L.rOuterRing * 0.86, 0.11, {
            arcDeg: 98,
            startDeg: a * 120,
            waveCount: 3
        });
        const arcM = makeMesh(`vfx_lower_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcM.userData.allowFloat = true;
        ringOuterPivot.add(arcM);
        arcGeo.dispose();
    }

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.085 * L.rBase, 0)));
    for (let s = 0; s < L.pylonCount; s++) {
        const sa = (s / L.pylonCount) * Math.PI * 2;
        const sh = makeMesh(`vfx_orbit_prism_${s + 1}`, shardGeo, matPylon);
        sh.position.set(
            Math.cos(sa) * L.rOuterRing * 0.72,
            0.26 + (s % 2) * 0.22,
            Math.sin(sa) * L.rOuterRing * 0.72
        );
        sh.rotation.set(0.28, sa, 0.22);
        sh.scale.set(0.75, 1.45, 0.75);
        sh.userData.allowFloat = true;
        ringOuterPivot.add(sh);
    }
    shardGeo.dispose();

    // 5. Elevated Counter-Rotating Telemetry Ring & Vertical Light Column (ring_inner_pivot)
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.midRingY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0.045, bobHz: 0.85 }
    }));

    for (let a = 0; a < 3; a++) {
        const midArcGeo = makeShockwaveRingGeo(L.rBeamOuterBot * 1.08, L.rBeamOuterBot * 1.42, 0.14, {
            arcDeg: 92,
            startDeg: a * 120 + 20,
            waveCount: 2
        });
        const midArcM = makeMesh(`vfx_mid_glyph_arc_${a + 1}`, midArcGeo, matGlyphMask, false);
        midArcM.userData.allowFloat = true;
        ringInnerPivot.add(midArcM);
        midArcGeo.dispose();
    }

    const vanePts = [
        [0, -0.09],
        [0.11 * L.rBase, -0.04],
        [0.09 * L.rBase, 0.07],
        [0, 0.11]
    ];
    const vaneGeo = makeBeveledExtrude(vanePts, 0.026, 0.006, { axis: 'z', bevelSegments: 2 });
    for (let v = 0; v < 3; v++) {
        const va = (v / 3) * Math.PI * 2;
        const vane = makeMesh(`vfx_stabilizer_vane_${v + 1}`, vaneGeo, matMetal);
        vane.position.set(Math.cos(va) * L.rBeamOuterBot * 1.38, 0.02, Math.sin(va) * L.rBeamOuterBot * 1.38);
        vane.rotation.y = -va;
        vane.userData.allowFloat = true;
        ringInnerPivot.add(vane);
    }
    vaneGeo.dispose();

    // Vertical Energy Beam Spire (Dual MASK Twisted Vortexes — Zero glTF Sort Pop)
    const beamCoreGeo = makeErodedVortexGeo(L.rBeamInnerBot, L.rBeamInnerTop, L.beamH, {
        radialSeg: 20,
        heightSeg: 10,
        twistTurns: 0.85,
        waistPinch: 0.20
    });
    const beamCore = markNamedPart(makeMesh('vfx_beam_core_shaft', beamCoreGeo, matBeamMask, false));
    beamCore.position.set(0, L.baseH + L.bezelH * 0.45, 0);
    beamCore.userData.allowFloat = true;
    animGroup.add(beamCore);
    beamCoreGeo.dispose();

    const beamOuterGeo = makeErodedVortexGeo(L.rBeamOuterBot, L.rBeamOuterTop, L.beamH * 0.90, {
        radialSeg: 20,
        heightSeg: 8,
        twistTurns: -1.10,
        waistPinch: 0.12
    });
    const beamOuter = markNamedPart(makeMesh('vfx_beam_outer_vortex', beamOuterGeo, matVortexFlipbook, false));
    beamOuter.position.set(0, L.baseH + L.bezelH * 0.50, 0);
    beamOuter.userData.allowFloat = true;
    animGroup.add(beamOuter);
    beamOuterGeo.dispose();

    // 3 Rising Branched Energy Filaments inside the Beacon Column
    for (let f = 0; f < 3; f++) {
        const fa = (f / 3) * Math.PI * 2;
        const rStart = L.rBeamInnerBot * 1.15;
        const rEnd = L.rBeamOuterTop * 0.85;
        const pA = [Math.cos(fa) * rStart, L.baseH + L.bezelH * 0.65, Math.sin(fa) * rStart];
        const pB = [Math.cos(fa + 0.9) * rEnd, L.beamH * 0.88, Math.sin(fa + 0.9) * rEnd];
        const boltArcGeo = makeLightningBoltGeo(pA, pB, {
            segments: 8,
            jaggedness: 0.075 * L.rBase,
            radius: 0.015 * L.rBase,
            branches: 1,
            seed: 41 + f * 17
        });
        const boltMesh = makeMesh(`vfx_beam_filament_${f + 1}`, boltArcGeo, matCoreSolid, false);
        boltMesh.userData.allowFloat = true;
        animGroup.add(boltMesh);
        boltArcGeo.dispose();
    }

    // 6. Floating Volumetric Crystal Core (Single BLEND Halo Cap)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.95 }
    }));

    const coreGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1));
    coreGeo.scale(0.86, 1.38, 0.86);
    const shellPair = makeVolumetricShellPair('vfx_beacon_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    floatPivot.add(shellPair.group);
    coreGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.042 * L.rBase, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`vfx_core_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(
            Math.cos(ma) * L.rCore * 1.95,
            (m % 2 === 0 ? 0.14 : -0.14) * L.rBase,
            Math.sin(ma) * L.rCore * 1.95
        );
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    // 7. Optional Upper Waypoint Diamond & Dark-Bezel Chevron Signifier (billboard_y)
    if (L.hasHaloChevron) {
        const signifierPivot = markNamedPart(mountPivotAtLocal('signifier_pivot', animGroup, [0, L.chevronY, 0], {
            role: 'billboard_y',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.07, bobHz: 1.05 }
        }));

        const chevronPts = [
            [-0.24 * L.rBase, 0.16 * L.rBase],
            [-0.14 * L.rBase, 0.16 * L.rBase],
            [0, -0.02 * L.rBase],
            [0.14 * L.rBase, 0.16 * L.rBase],
            [0.24 * L.rBase, 0.16 * L.rBase],
            [0, -0.16 * L.rBase]
        ];
        const chevFrameGeo = makeBeveledExtrude(chevronPts, 0.055 * L.rBase, 0.010, { axis: 'z', bevelSegments: 2 });
        const chevFrame = markNamedPart(makeMesh('vfx_waypoint_chevron_bezel', chevFrameGeo, matDarkBezel));
        chevFrame.position.set(0, -0.16 * L.rBase, 0);
        chevFrame.userData.allowFloat = true;
        signifierPivot.add(chevFrame);
        chevFrameGeo.dispose();

        const diamondBezelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.16 * L.rBase, 0)));
        diamondBezelGeo.scale(0.92, 1.32, 0.42);
        const diamondBezel = makeMesh('vfx_waypoint_diamond_bezel', diamondBezelGeo, matDarkBezel);
        diamondBezel.position.set(0, 0.14 * L.rBase, 0);
        diamondBezel.userData.allowFloat = true;
        signifierPivot.add(diamondBezel);
        diamondBezelGeo.dispose();

        const diamondCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.115 * L.rBase, 0));
        diamondCoreGeo.scale(0.84, 1.24, 0.56);
        const diamondCore = makeMesh('vfx_waypoint_diamond_core', diamondCoreGeo, matCoreSolid, false);
        diamondCore.position.set(0, 0.14 * L.rBase, 0);
        diamondCore.userData.allowFloat = true;
        signifierPivot.add(diamondCore);
        diamondCoreGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('beacon_top', animGroup, [0, L.beamH + 0.10, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider(backing, { name: 'col_beacon_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addCollider({
        name: 'col_beacon_beam',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.beamH * 0.5, 0],
        radius: L.rBeamOuterBot * 0.90,
        height: L.beamH,
        axis: 'y',
        layer: 'prop'
    });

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