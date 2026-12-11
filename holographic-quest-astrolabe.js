// Asset: holographic_quest_astrolabe | Pack: world_signifier_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Floating holographic quest astrolabe with counter-rotating gimbals, dark daylight backing, and single-BLEND core.

export const meta = {
    id: 'holographic_quest_astrolabe',
    name: 'Holographic Floating Quest Astrolabe',
    pack: 'world_signifier_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['quest_marker', 'rotary_astrolabe', 'night_beacon', 'hologram_projector'],
    sceneTags: ['vfx', 'quest', 'astrolabe', 'hologram', 'signifier', 'scifi', 'arcane', 'beacon'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'holo_cyan', options: ['holo_cyan', 'quest_gold', 'astral_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 0.85, min: 0.65, max: 1.15, step: 0.1 },
        ringTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        shardCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasBeamCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Holographic Quest Astrolabe',
            values: { colorway: 'holo_cyan', accentColor: '', radius: 0.85, ringTiers: 3, shardCount: 6, hasBeamCrown: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Waypoint Compass',
            values: { colorway: 'quest_gold', accentColor: '', radius: 0.65, ringTiers: 2, shardCount: 4, hasBeamCrown: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Astral Beacon',
            values: { colorway: 'astral_violet', accentColor: '', radius: 1.15, ringTiers: 3, shardCount: 8, hasBeamCrown: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Quest Signal',
            values: { colorway: 'holo_cyan', accentColor: '#00E5FF', radius: 0.95, ringTiers: 3, shardCount: 6, hasBeamCrown: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Gilded Dual-Ring Signifier',
            values: { colorway: 'quest_gold', accentColor: '#FF9E2C', radius: 0.95, ringTiers: 2, shardCount: 8, hasBeamCrown: false, nightMode: false }
        }
    },
    relatedAssets: ['holographic_waypoint_pylon', 'celestial_compass_pedestal', 'arcane_quest_scroll_holo', 'astral_portal_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeDiamondBlade,
        makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeLightningBoltGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['holo_cyan', 'quest_gold', 'astral_violet'], 'holo_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.65, 1.15, 0.85);
    const ringTiers = clampInt(options.ringTiers, 2, 3, 3);
    const shardCount = clampInt(options.shardCount, 4, 8, 6);
    const hasBeamCrown = options.hasBeamCrown !== undefined ? Boolean(options.hasBeamCrown) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, ringTiers, shardCount, hasBeamCrown, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        holo_cyan: {
            ramp: ['#FFFFFF', '#99F6FF', '#00A3FF', '#122254'],
            glow: '#00E5FF',
            frame: '#263040',
            metal: '#C8A45D',
            shard: '#323B4A',
            prism: '#68D8F8'
        },
        quest_gold: {
            ramp: ['#FFFFFF', '#FFF3A8', '#F2A93B', '#5E3608'],
            glow: '#FF9E2C',
            frame: '#2F2A26',
            metal: '#D9AE54',
            shard: '#463E35',
            prism: '#FFD27D'
        },
        astral_violet: {
            ramp: ['#FFF0FF', '#E2A6FF', '#9B4DFF', '#280C52'],
            glow: '#D45BFF',
            frame: '#2A253A',
            metal: '#B8C4D0',
            shard: '#3A314A',
            prism: '#D69EFF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.holo_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        R: radius,
        rBase: radius * 0.86,
        baseH: 0.036 * radius,
        rOuter: radius * 0.62,
        rMid: radius * 0.47,
        rInner: radius * 0.33,
        rCore: radius * 0.16,
        coreY: radius * 1.05,
        ringThick: 0.036 * radius,
        ringBand: 0.068 * radius,
        vortexH: radius * 1.18,
        crownY: radius * 0.92,
        ringTiers,
        shardCount,
        hasBeamCrown
    });

    const makeAnnulusPoints = (rVal, segs) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            pts.push([Math.cos(a) * rVal, Math.sin(a) * rVal]);
        }
        return pts;
    };

    const makeRingGeo = (rOut, rIn, thick, segs = 28) => {
        const outerPts = makeAnnulusPoints(rOut, segs);
        const innerPts = makeAnnulusPoints(rIn, segs).reverse();
        return makeBeveledExtrude(outerPts, thick, thick * 0.24, {
            axis: 'y', bevelSegments: 2, holes: [innerPts], smoothBevel: true
        });
    };

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texBeam = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texSwirlFlip = makeVfxFlipbookTexture('magic_swirl', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_astro_backing', 'stone_mineral', {
        color: '#181E28', roughness: 0.88, metalness: 0.06, aoMode: 'cool'
    });
    const matFrame = makeMat('mat_astro_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.44, metalness: 0.36, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_astro_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matShard = makeMat('mat_astro_shard', 'secondary_trim', {
        color: pal.shard, roughness: 0.72, metalness: 0.14
    });
    const matPrism = makeMat('mat_astro_prism', 'glass_clear', {
        color: pal.prism, roughness: 0.10, metalness: 0.32,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    const matRuneMask = makeMat('mat_astro_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_astro_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matBeamMask = makeMat('mat_astro_beam_mask', 'emissive_core', {
        color: '#FFFFFF', map: texBeam, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matFlipbookMask = makeMat('mat_astro_flip_mask', 'emissive_core', {
        color: '#FFFFFF', map: texSwirlFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_astro_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.92,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.92, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_astro_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.60,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.60, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matDialDecal = makeCanvasDecal('mat_astro_dial_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.46;
        ctx.fillStyle = '#151B26';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.76, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 24; i++) {
            const ang = (i / 24) * Math.PI * 2;
            const inner = i % 6 === 0 ? rMax * 0.62 : rMax * 0.82;
            ctx.strokeStyle = i % 6 === 0 ? glowHex : pal.metal;
            ctx.lineWidth = i % 6 === 0 ? 3.5 : 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * inner, cy + Math.sin(ang) * inner);
            ctx.lineTo(cx + Math.cos(ang) * rMax * 0.95, cy + Math.sin(ang) * rMax * 0.95);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const dirs = [['N', 0, -1], ['E', 1, 0], ['S', 0, 1], ['W', -1, 0]];
        for (const [label, dx, dy] of dirs) {
            ctx.fillText(label, cx + dx * rMax * 0.44, cy + dy * rMax * 0.44, 28);
        }
    }, {
        size: 256, clipCircle: true, roughness: 0.36, metalness: 0.25,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerMaterialEffect(matGlyphMask, { scrollUV: [0.32, 0], pulseHz: roleProfile.materialEffects.pulseHz || 1.4, pulseAmpRange: [0.78, 1.28] });
    registerMaterialEffect(matBeamMask, { scrollUV: [0, -1.15], pulseHz: 1.6, pulseAmpRange: [0.72, 1.32] });
    registerMaterialEffect(matFlipbookMask, { flipbookGrid: [4, 4], flipbookFps: roleProfile.materialEffects.flipbookFps || 16, pulseHz: 1.2, pulseAmpRange: [0.80, 1.24] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.holo_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_astro_frame) matByName.mat_astro_frame.color.set(p.frame);
        if (matByName.mat_astro_metal) matByName.mat_astro_metal.color.set(p.metal);
        if (matByName.mat_astro_shard) matByName.mat_astro_shard.color.set(p.shard);
        if (matByName.mat_astro_prism) matByName.mat_astro_prism.color.set(p.prism);
        for (const [mName, dInt, nInt] of [
            ['mat_astro_prism', 0.35, 0.85],
            ['mat_astro_dial_decal', 0.32, 0.85],
            ['mat_astro_rune_mask', 0.80, 1.55],
            ['mat_astro_glyph_mask', 0.72, 1.45],
            ['mat_astro_beam_mask', 0.65, 1.35],
            ['mat_astro_flip_mask', 0.78, 1.50],
            ['mat_astro_core_solid', 0.92, 1.75],
            ['mat_astro_halo_blend', 0.60, 1.30]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Ground Emitter Plinth & Daylight-Contrast Backing
    const baseGroup = makeGroup('astrolabe_emitter_base');
    animGroup.add(baseGroup);

    const backingGeo = makeLatheProfile([
        [0, 0], [L.rBase * 1.08, 0], [L.rBase * 1.05, L.baseH * 0.55],
        [L.rBase * 0.92, L.baseH], [0, L.baseH]
    ], 24);
    const backingMesh = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    baseGroup.add(backingMesh);
    backingGeo.dispose();

    mountSurfaceDecal('vfx_dial_decal', backingMesh, matDialDecal, [L.rBase * 1.52, L.rBase * 1.52], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: baseGroup
    });

    const clampGeo = makeRoundedBox(0.14 * L.R, 0.055 * L.R, 0.18 * L.R, 0.014 * L.R, { segments: 2, smoothness: 2.3 });
    const lensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * L.R, 0)));
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const clampMesh = makeMesh(`emitter_clamp_${i + 1}`, clampGeo, matFrame);
        clampMesh.position.set(Math.cos(ang) * L.rBase * 0.92, L.baseH * 0.85, Math.sin(ang) * L.rBase * 0.92);
        clampMesh.rotation.y = -ang + Math.PI * 0.5;
        baseGroup.add(clampMesh);

        const emitterLens = makeMesh(`emitter_lens_${i + 1}`, lensGeo, matPrism);
        emitterLens.position.set(Math.cos(ang) * L.rBase * 0.84, L.baseH * 1.48, Math.sin(ang) * L.rBase * 0.84);
        baseGroup.add(emitterLens);
    }
    clampGeo.dispose();
    lensGeo.dispose();

    // 2. Outer Counter-Rotating Ground Rune Ring & Orbiting Waypoint Shards
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.baseH + 0.012, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerRuneGeo = new THREE.RingGeometry(L.rBase * 0.72, L.rBase * 1.18, 28);
    outerRuneGeo.rotateX(-Math.PI * 0.5);
    const outerRuneMesh = makeMesh('vfx_ground_rune_disc', outerRuneGeo, matRuneMask, false);
    outerRuneMesh.userData.allowFloat = true;
    ringOuterPivot.add(outerRuneMesh);
    outerRuneGeo.dispose();

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rBase * 0.88, L.rBase * 1.06, 0.09 * L.R, {
            arcDeg: 98, startDeg: a * 120, waveCount: 3
        });
        const arcMesh = makeMesh(`vfx_ground_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcMesh.position.y = 0.06 * L.R;
        arcMesh.userData.allowFloat = true;
        ringOuterPivot.add(arcMesh);
        arcGeo.dispose();
    }

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.085 * L.R, 0)));
    const capGeo = makeLatheProfile([[0, 0], [0.052 * L.R, 0.015 * L.R], [0, 0.075 * L.R]], 6);
    for (let i = 0; i < L.shardCount; i++) {
        const ang = (i / L.shardCount) * Math.PI * 2;
        const rOrbit = L.rBase * 0.98;
        const yOrbit = (0.28 + (i % 2) * 0.22) * L.R;
        const sh = makeMesh(`waypoint_shard_${i + 1}`, shardGeo, matShard);
        sh.position.set(Math.cos(ang) * rOrbit, yOrbit, Math.sin(ang) * rOrbit);
        sh.scale.set(0.75, 1.45, 0.75);
        sh.rotation.set(0.22, -ang, 0.14);
        sh.userData.allowFloat = true;
        ringOuterPivot.add(sh);

        const cap = makeMesh(`waypoint_cap_${i + 1}`, capGeo, matMetal);
        cap.position.set(Math.cos(ang) * rOrbit, yOrbit + 0.095 * L.R, Math.sin(ang) * rOrbit);
        cap.userData.allowFloat = true;
        ringOuterPivot.add(cap);
    }
    shardGeo.dispose();
    capGeo.dispose();

    if (L.hasBeamCrown) {
        const vortexGeo = makeErodedVortexGeo(0.22 * L.R, 0.56 * L.R, L.vortexH, {
            radialSeg: 18, heightSeg: 8, twistTurns: 1.15
        });
        const vortexMesh = markNamedPart(makeMesh('vfx_holo_projection_beam', vortexGeo, matBeamMask, false));
        vortexMesh.position.y = 0.02;
        vortexMesh.userData.allowFloat = true;
        ringOuterPivot.add(vortexMesh);
        vortexGeo.dispose();
    }

    // 3. Floating Concentric Astrolabe Assembly (Prismatic Y-Bobber)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: roleProfile.idleMotion.bobAmpMeters || 0.06, bobHz: roleProfile.idleMotion.bobHz || 0.85 }
    }));

    // 3A. Outer Equatorial Gimbal Ring
    const gimbalOuterPivot = markNamedPart(mountPivotAtLocal('gimbal_outer_pivot', floatPivot, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerRingGeo = makeRingGeo(L.rOuter, L.rOuter - L.ringBand, L.ringThick, 28);
    const outerRingMesh = markNamedPart(makeMesh('astrolabe_outer_ring', outerRingGeo, matFrame));
    outerRingMesh.userData.allowFloat = true;
    gimbalOuterPivot.add(outerRingMesh);
    outerRingGeo.dispose();

    const outerTrimGeo = makeRingGeo(L.rOuter + 0.018 * L.R, L.rOuter - 0.012 * L.R, L.ringThick * 0.52, 28);
    const outerTrimMesh = makeMesh('astrolabe_outer_bezel', outerTrimGeo, matMetal);
    outerTrimMesh.userData.allowFloat = true;
    gimbalOuterPivot.add(outerTrimMesh);
    outerTrimGeo.dispose();

    const sightGeo = makeRoundedBox(0.068 * L.R, 0.095 * L.R, 0.095 * L.R, 0.012 * L.R, { segments: 2, smoothness: 2.2 });
    const pinGeo = makeLatheProfile([[0, -0.05 * L.R], [0.024 * L.R, -0.03 * L.R], [0.024 * L.R, 0.03 * L.R], [0, 0.065 * L.R]], 8);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2;
        const sight = makeMesh(`gimbal_vernier_lug_${i + 1}`, sightGeo, matMetal);
        sight.position.set(Math.cos(ang) * L.rOuter, 0, Math.sin(ang) * L.rOuter);
        sight.rotation.y = -ang;
        sight.userData.allowFloat = true;
        gimbalOuterPivot.add(sight);

        const pin = makeMesh(`gimbal_cardinal_pin_${i + 1}`, pinGeo, matPrism);
        pin.position.set(Math.cos(ang) * (L.rOuter + 0.06 * L.R), 0, Math.sin(ang) * (L.rOuter + 0.06 * L.R));
        pin.rotation.z = -Math.PI * 0.5;
        pin.rotation.y = -ang;
        pin.userData.allowFloat = true;
        gimbalOuterPivot.add(pin);
    }
    sightGeo.dispose();
    pinGeo.dispose();

    for (let s = 0; s < 2; s++) {
        const haloArcGeo = makeShockwaveRingGeo(L.rOuter * 1.06, L.rOuter * 1.24, 0.075 * L.R, {
            arcDeg: 120, startDeg: s * 180 + 25, waveCount: 4
        });
        const haloArc = makeMesh(`astrolabe_equator_arc_${s + 1}`, haloArcGeo, matGlyphMask, false);
        haloArc.userData.allowFloat = true;
        gimbalOuterPivot.add(haloArc);
        haloArcGeo.dispose();
    }

    // 3B. Middle Ecliptic Gimbal Ring (Zeroed Pivot + Tilted Offset Group)
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', floatPivot, [0, 0, 0], {
        role: 'vfx_spinner', order: 'YXZ', axes: ['x', 'y'],
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ringInnerOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_offset', { rot: [0.46, 0, 0.28] });

    const midRingGeo = makeRingGeo(L.rMid, L.rMid - L.ringBand * 0.85, L.ringThick * 0.88, 24);
    const midRingMesh = markNamedPart(makeMesh('astrolabe_ecliptic_ring', midRingGeo, matMetal));
    midRingMesh.userData.allowFloat = true;
    ringInnerOffset.add(midRingMesh);
    midRingGeo.dispose();

    const pointerGeo = makeDiamondBlade(0.14 * L.R, 0.028 * L.R, 0.042 * L.R, 0.018 * L.R, 0.25);
    for (let p = 0; p < 4; p++) {
        const ang = (p / 4) * Math.PI * 2 + Math.PI * 0.25;
        const ptr = makeMesh(`ecliptic_star_pointer_${p + 1}`, pointerGeo, matFrame);
        ptr.position.set(Math.cos(ang) * (L.rMid - 0.055 * L.R), 0, Math.sin(ang) * (L.rMid - 0.055 * L.R));
        ptr.rotation.set(0, -ang + Math.PI * 0.5, Math.PI * 0.5);
        ptr.userData.allowFloat = true;
        ringInnerOffset.add(ptr);
    }
    pointerGeo.dispose();

    const swirlDiscGeo = new THREE.RingGeometry(L.rMid * 0.66, L.rMid * 0.88, 24);
    swirlDiscGeo.rotateX(-Math.PI * 0.5);
    const swirlDisc = makeMesh('vfx_ecliptic_flipbook_ring', swirlDiscGeo, matFlipbookMask, false);
    swirlDisc.userData.allowFloat = true;
    ringInnerOffset.add(swirlDisc);
    swirlDiscGeo.dispose();

    // 3C. Optional 3rd Meridian Ring & Asymmetric Alidade Pointer
    if (L.ringTiers >= 3) {
        const meridianPivot = markNamedPart(mountPivotAtLocal('meridian_pivot', floatPivot, [0, 0, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: 30, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const meridianOffset = makeOffsetGroup(meridianPivot, 'meridian_offset', { rot: [1.18, 0.42, 0] });

        const innerRingGeo = makeRingGeo(L.rInner, L.rInner - L.ringBand * 0.72, L.ringThick * 0.78, 24);
        const innerRingMesh = markNamedPart(makeMesh('astrolabe_meridian_ring', innerRingGeo, matFrame));
        innerRingMesh.userData.allowFloat = true;
        meridianOffset.add(innerRingMesh);
        innerRingGeo.dispose();

        const finialGeo = makeLatheProfile([
            [0, 0], [0.042 * L.R, 0.02 * L.R], [0.026 * L.R, 0.09 * L.R], [0, 0.16 * L.R]
        ], 10);
        for (const [idx, sgn] of [-1, 1].entries()) {
            const finial = makeMesh(`meridian_pole_finial_${idx + 1}`, finialGeo, matMetal);
            finial.position.set(sgn * L.rInner, 0, 0);
            finial.rotation.z = -sgn * Math.PI * 0.5;
            finial.userData.allowFloat = true;
            meridianOffset.add(finial);
        }
        finialGeo.dispose();

        const alidadeGeo = makeDiamondBlade(L.rInner * 1.45, 0.024 * L.R, 0.044 * L.R, 0.016 * L.R, 0.18);
        const alidade = makeMesh('astrolabe_alidade_needle', alidadeGeo, matMetal);
        alidade.position.set(0, L.ringThick * 0.75, -L.rInner * 0.55);
        alidade.rotation.set(Math.PI * 0.5, 0, 0.22);
        alidade.userData.allowFloat = true;
        meridianOffset.add(alidade);
        alidadeGeo.dispose();
    }

    // 3D. Central Volumetric Quest Core (Single BLEND Halo Cap)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const orbGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1));
    const coreShell = makeVolumetricShellPair('astrolabe_core_orb', orbGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    coreShell.coreMesh.userData.allowFloat = true;
    coreShell.haloMesh.userData.allowFloat = true;
    corePivot.add(coreShell.group);
    orbGeo.dispose();

    for (let c = 0; c < 4; c++) {
        const ang = (c / 4) * Math.PI * 2;
        const rCage = L.rCore * 1.24;
        const ribGeo = makeTaperedTube([
            [Math.cos(ang) * rCage * 0.25, -rCage, Math.sin(ang) * rCage * 0.25],
            [Math.cos(ang) * rCage, 0, Math.sin(ang) * rCage],
            [Math.cos(ang) * rCage * 0.25, rCage, Math.sin(ang) * rCage * 0.25]
        ], [0.012 * L.R, 0.018 * L.R, 0.012 * L.R], 8, 6);
        const rib = makeMesh(`core_bezel_rib_${c + 1}`, ribGeo, matFrame);
        rib.userData.allowFloat = true;
        corePivot.add(rib);
        ribGeo.dispose();
    }

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.036 * L.R, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`astrolabe_core_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * L.rCore * 1.65, (m % 2 === 0 ? 0.11 : -0.11) * L.R, Math.sin(ma) * L.rCore * 1.65);
        mote.userData.allowFloat = true;
        corePivot.add(mote);
    }
    moteGeo.dispose();

    // 4. Optional Quest Beacon Crown & Arc Tethers
    if (L.hasBeamCrown) {
        const crownPivot = markNamedPart(mountPivotAtLocal('quest_crown_pivot', floatPivot, [0, L.crownY, 0], {
            role: 'billboard_y', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 1.2 }
        }));

        const outerDiamond = [[0, 0.24 * L.R], [0.16 * L.R, 0], [0, -0.24 * L.R], [-0.16 * L.R, 0]];
        const innerDiamond = [[0, 0.14 * L.R], [-0.09 * L.R, 0], [0, -0.14 * L.R], [0.09 * L.R, 0]];
        const crownFrameGeo = makeBeveledExtrude(outerDiamond, 0.044 * L.R, 0.010 * L.R, {
            axis: 'z', bevelSegments: 2, holes: [innerDiamond], smoothBevel: true
        });
        const crownFrame = markNamedPart(makeMesh('quest_beacon_frame', crownFrameGeo, matFrame));
        crownFrame.userData.allowFloat = true;
        crownPivot.add(crownFrame);
        crownFrameGeo.dispose();

        const crownCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.088 * L.R, 0)));
        const crownCore = makeMesh('quest_beacon_core', crownCoreGeo, matCoreSolid, false);
        crownCore.scale.set(0.72, 1.35, 0.72);
        crownCore.userData.allowFloat = true;
        crownPivot.add(crownCore);
        crownCoreGeo.dispose();

        for (const [idx, sgn] of [-1, 1].entries()) {
            const boltGeo = makeLightningBoltGeo(
                [sgn * 0.12 * L.R, -L.crownY + L.rCore * 1.25, 0],
                [sgn * 0.07 * L.R, -0.20 * L.R, 0],
                { segments: 7, jaggedness: 0.035 * L.R, radius: 0.010 * L.R, branches: 1, seed: 31 + idx * 17 }
            );
            const bolt = makeMesh(`quest_tether_arc_${idx + 1}`, boltGeo, matCoreSolid, false);
            bolt.userData.allowFloat = true;
            crownPivot.add(bolt);
            boltGeo.dispose();
        }
    }

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('beacon_top', floatPivot, [0, L.crownY + 0.28 * L.R, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider(baseGroup, { name: 'col_emitter_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(floatPivot, { name: 'col_astrolabe_sphere', type: 'sphere', parentNode: floatPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}