// Asset: tractor_beam | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'tractor_beam',
    name: 'Tractor Beam',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.20, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_vortex', 'gravity_lift', 'night_beacon'],
    sceneTags: ['vfx', 'scifi', 'tractor_beam', 'gravity', 'beam', 'ufo', 'cyber'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abduction_cyan', options: ['abduction_cyan', 'bio_emerald', 'plasma_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 0.95, min: 0.70, max: 1.30, step: 0.15 },
        beamHeight: { type: 'number', group: 'proportion', default: 2.10, min: 1.60, max: 2.60, step: 0.25 },
        debrisCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasEmitterRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Abduction Cyan Beam', values: { colorway: 'abduction_cyan', accentColor: '', radius: 0.95, beamHeight: 2.10, debrisCount: 6, hasEmitterRing: true, nightMode: false } },
        compact_min: { label: 'Compact Field Pad', values: { colorway: 'bio_emerald', accentColor: '', radius: 0.70, beamHeight: 1.60, debrisCount: 4, hasEmitterRing: false, nightMode: false } },
        grand_max: { label: 'Grand Plasma Column', values: { colorway: 'plasma_violet', accentColor: '', radius: 1.30, beamHeight: 2.60, debrisCount: 8, hasEmitterRing: true, nightMode: false } },
        night_or_state: { label: 'Night Overdrive Surge', values: { colorway: 'abduction_cyan', accentColor: '#00E5FF', radius: 1.00, beamHeight: 2.10, debrisCount: 6, hasEmitterRing: true, nightMode: true } },
        alt_silhouette: { label: 'Open Bio Lift Column', values: { colorway: 'bio_emerald', accentColor: '#4ADE80', radius: 1.15, beamHeight: 1.85, debrisCount: 8, hasEmitterRing: false, nightMode: false } }
    },
    relatedAssets: ['sci_fi_ufo_saucer', 'hologram_beacon_pad', 'gravity_stasis_crate', 'plasma_shield_dome'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeLightningBoltGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abduction_cyan', 'bio_emerald', 'plasma_violet'], 'abduction_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.70, 1.30, 0.95);
    const beamHeight = clamp(options.beamHeight, 1.60, 2.60, 2.10);
    const debrisCount = clampInt(options.debrisCount, 4, 8, 6);
    const hasEmitterRing = options.hasEmitterRing !== undefined ? Boolean(options.hasEmitterRing) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, beamHeight, debrisCount, hasEmitterRing, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        abduction_cyan: {
            ramp: ['#FFFFFF', '#A5F3FC', '#00C8FF', '#0E3A68'],
            glow: '#00E5FF',
            housing: '#4A5568',
            trim: '#232933',
            metal: '#B8C4D0',
            debris: '#6D7480'
        },
        bio_emerald: {
            ramp: ['#FFFFFF', '#BBF7D0', '#22C55E', '#14532D'],
            glow: '#34D399',
            housing: '#475552',
            trim: '#1E2826',
            metal: '#C7B88B',
            debris: '#6F6A5E'
        },
        plasma_violet: {
            ramp: ['#FFFFFF', '#F5D0FE', '#C026D3', '#3B0764'],
            glow: '#E879F9',
            housing: '#4C445C',
            trim: '#221E2D',
            metal: '#B9B2C9',
            debris: '#6B6278'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abduction_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rBase: radius,
        rRingInner: radius * 0.54,
        rRingOuter: radius * 0.94,
        rBeamBot: radius * 0.78,
        rBeamTop: radius * 0.44,
        rEmitter: radius * 0.56,
        rCore: radius * 0.21,
        padH: 0.042 * radius,
        beamH: beamHeight,
        coreY: beamHeight * 0.48,
        debrisCount,
        hasEmitterRing
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texBeam = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texPulseFlipbook = makeVfxFlipbookTexture('shockwave_pulse', {
        cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp
    });

    const matBacking = makeMat('mat_vfx_backing', 'stone_mineral', {
        color: '#161B24', roughness: 0.88, metalness: 0.06
    });
    const matHousing = makeMat('mat_emitter_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.44, metalness: 0.14, microTexture: true, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_emitter_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.58, metalness: 0.18
    });
    const matMetal = makeMat('mat_emitter_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.86
    });
    const matDebris = makeMat('mat_levitating_debris', 'stone_mineral', {
        color: pal.debris, roughness: 0.86, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matLens = makeMat('mat_emitter_lens', 'glass_clear', {
        color: glowHex, roughness: 0.12, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matRuneMask = makeMat('mat_tractor_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.82,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.82,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matBeamMask = makeMat('mat_tractor_beam_mask', 'emissive_core', {
        color: '#FFFFFF', map: texBeam, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matWaveFlipbook = makeMat('mat_tractor_wave_flipbook', 'emissive_core', {
        color: '#FFFFFF', map: texPulseFlipbook, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.62 : 0.84,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.84,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.62, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_tractor_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.96,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.96,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_tractor_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalReticle = makeCanvasDecal('decal_gravity_reticle', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 3;
        ctx.setLineDash([14, 10]);
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.35, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * w * 0.16, cy + Math.sin(a) * w * 0.16);
            ctx.lineTo(cx + Math.cos(a) * w * 0.31, cy + Math.sin(a) * w * 0.31);
            ctx.stroke();
        }

        ctx.fillStyle = glowHex;
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GRAV-LOCK', cx, cy + w * 0.23, w * 0.42);
    }, {
        size: 512, clipCircle: true, roughness: 0.35, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.55,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerMaterialEffect(matBeamMask, {
        scrollUV: [0.18, -1.35],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.6,
        pulseAmpRange: [0.75, 1.32]
    });
    registerMaterialEffect(matWaveFlipbook, {
        flipbookGrid: [4, 4],
        flipbookFps: roleProfile.materialEffects.flipbookFps || 16,
        pulseHz: 1.4,
        pulseAmpRange: [0.78, 1.28]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abduction_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_emitter_housing) matByName.mat_emitter_housing.color.set(p.housing);
        if (matByName.mat_emitter_trim) matByName.mat_emitter_trim.color.set(p.trim);
        if (matByName.mat_emitter_metal) matByName.mat_emitter_metal.color.set(p.metal);
        if (matByName.mat_levitating_debris) matByName.mat_levitating_debris.color.set(p.debris);
        if (matByName.mat_emitter_lens) matByName.mat_emitter_lens.color.set(g);
        if (matByName.mat_tractor_halo_blend) matByName.mat_tractor_halo_blend.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_emitter_lens', 0.72, 1.45],
            ['mat_tractor_rune_mask', 0.82, 1.60],
            ['mat_tractor_beam_mask', 0.78, 1.55],
            ['mat_tractor_wave_flipbook', 0.84, 1.62],
            ['mat_tractor_core_solid', 0.96, 1.85],
            ['mat_tractor_halo_blend', 0.65, 1.35],
            ['decal_gravity_reticle', 0.55, 1.25]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const padGeo = makeLatheProfile([
        [0, 0],
        [L.rBase * 1.06, 0],
        [L.rBase * 1.04, L.padH * 0.55],
        [L.rBase * 0.94, L.padH],
        [L.rBase * 0.78, L.padH],
        [L.rBase * 0.74, L.padH * 0.55],
        [0, L.padH * 0.55]
    ], 24);
    const padMesh = markNamedPart(makeMesh('vfx_daylight_backing', padGeo, matBacking));
    animGroup.add(padMesh);
    padGeo.dispose();

    const innerPlateGeo = makeLatheProfile([
        [0, L.padH * 0.52],
        [L.rBase * 0.72, L.padH * 0.52],
        [L.rBase * 0.70, L.padH * 0.76],
        [0, L.padH * 0.76]
    ], 24);
    const innerPlate = makeMesh('vfx_reticle_plinth', innerPlateGeo, matTrim);
    animGroup.add(innerPlate);
    innerPlateGeo.dispose();

    const reticleDia = L.rBase * 0.70 * 2 * 0.90;
    mountSurfaceDecal('vfx_ground_reticle_decal', innerPlate, decalReticle, [reticleDia, reticleDia], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const pylonBodyGeo = makeRoundedBox(0.16 * L.rBase, 0.14 * L.rBase, 0.24 * L.rBase, 0.025 * L.rBase, { segments: 2, smoothness: 2.3, taper: 0.82 });
    const pylonClampGeo = makeRoundedBox(0.20 * L.rBase, 0.045 * L.rBase, 0.14 * L.rBase, 0.012 * L.rBase, { segments: 2, smoothness: 2.2 });
    const pylonLensGeo = makeLatheProfile([[0, 0], [0.048 * L.rBase, 0], [0.042 * L.rBase, 0.028 * L.rBase], [0, 0.036 * L.rBase]], 12);

    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const px = Math.cos(ang) * L.rBase * 0.92;
        const pz = Math.sin(ang) * L.rBase * 0.92;
        const pylon = makeMesh(`vfx_ground_pylon_${i + 1}`, pylonBodyGeo, matHousing);
        pylon.position.set(px, 0.068 * L.rBase, pz);
        pylon.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(pylon);

        const clampM = makeMesh(`vfx_pylon_clamp_${i + 1}`, pylonClampGeo, matMetal);
        clampM.position.set(Math.cos(ang) * L.rBase * 0.98, 0.032 * L.rBase, Math.sin(ang) * L.rBase * 0.98);
        clampM.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(clampM);

        const lensM = makeMesh(`vfx_pylon_lens_${i + 1}`, pylonLensGeo, matLens, false);
        lensM.position.set(Math.cos(ang) * L.rBase * 0.82, 0.11 * L.rBase, Math.sin(ang) * L.rBase * 0.82);
        lensM.rotation.set(0, -ang + Math.PI * 0.5, 0);
        lensM.rotateX(-0.42);
        animGroup.add(lensM);
    }
    pylonBodyGeo.dispose();
    pylonClampGeo.dispose();
    pylonLensGeo.dispose();

    const mastPodGeo = makeRoundedBox(0.11 * L.rBase, 0.24 * L.rBase, 0.11 * L.rBase, 0.02 * L.rBase, { segments: 2, smoothness: 2.3, taper: 0.78 });
    const mastPod = markNamedPart(makeMesh('vfx_telemetry_pod', mastPodGeo, matHousing));
    mastPod.position.set(L.rBase * 0.96, 0.13 * L.rBase, 0.12 * L.rBase);
    mastPod.rotation.z = -0.10;
    animGroup.add(mastPod);
    mastPodGeo.dispose();

    const mastRodGeo = makeLatheProfile([[0, 0], [0.016 * L.rBase, 0], [0.010 * L.rBase, 0.34 * L.rBase], [0, 0.36 * L.rBase]], 8);
    const mastRod = makeMesh('vfx_telemetry_antenna', mastRodGeo, matMetal);
    mastRod.position.set(L.rBase * 0.98, 0.23 * L.rBase, 0.12 * L.rBase);
    mastRod.rotation.z = -0.10;
    animGroup.add(mastRod);
    mastRodGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.padH + 0.018, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const outerDiscGeo = new THREE.RingGeometry(L.rRingInner * 0.74, L.rRingOuter, 28);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('vfx_ground_field_ring', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.beamH * 0.30, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -26, spinAxis: 'y', bobAmpMeters: 0.05, bobHz: 0.9 }
    }));

    const tierHeights = [0.0, L.beamH * 0.38];
    const tierRadii = [L.rBeamBot * 0.88, L.rBeamTop * 1.18];
    for (let t = 0; t < 2; t++) {
        for (let a = 0; a < 3; a++) {
            const rIn = tierRadii[t] * 0.82;
            const rOut = tierRadii[t] * 1.06;
            const arcGeo = makeShockwaveRingGeo(rIn, rOut, 0.11 * L.rBase, {
                arcDeg: 102, startDeg: a * 120 + t * 40, waveCount: 3
            });
            const arcM = makeMesh(`vfx_tractor_wave_t${t + 1}_${a + 1}`, arcGeo, matWaveFlipbook, false);
            arcM.position.y = tierHeights[t];
            arcM.userData.allowFloat = true;
            ringInnerPivot.add(arcM);
            arcGeo.dispose();
        }
    }

    const vortexGeo = makeErodedVortexGeo(L.rBeamBot, L.rBeamTop, L.beamH * 0.94, {
        radialSeg: 22, heightSeg: 10, twistTurns: 1.35, waistPinch: 0.12
    });
    const vortexMesh = markNamedPart(makeMesh('vfx_tractor_beam_column', vortexGeo, matBeamMask, false));
    vortexMesh.position.set(0, L.padH + 0.02, 0);
    vortexMesh.userData.allowFloat = true;
    ringOuterPivot.add(vortexMesh);
    vortexGeo.dispose();

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.07, bobHz: 0.85 }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const coreGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1));
    const corePair = makeVolumetricShellPair('vfx_gravity_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(corePair.group);
    coreGeo.dispose();

    const gyroGeo = makeLatheProfile([
        [L.rCore * 1.18, -0.018 * L.rBase],
        [L.rCore * 1.32, -0.014 * L.rBase],
        [L.rCore * 1.32, 0.014 * L.rBase],
        [L.rCore * 1.18, 0.018 * L.rBase],
        [L.rCore * 1.18, -0.018 * L.rBase]
    ], 18);
    const gyroOffsetA = makeOffsetGroup(corePivot, 'vfx_gyro_a_offset', { rot: [0.48, 0, 0.35], pos: [0, 0, 0] });
    const gyroA = makeMesh('vfx_gravity_gyro_a', gyroGeo, matMetal);
    gyroA.userData.allowFloat = true;
    gyroOffsetA.add(gyroA);

    const gyroOffsetB = makeOffsetGroup(corePivot, 'vfx_gyro_b_offset', { rot: [-0.52, 0.40, -0.32], pos: [0, 0, 0] });
    const gyroB = makeMesh('vfx_gravity_gyro_b', gyroGeo, matMetal);
    gyroB.userData.allowFloat = true;
    gyroOffsetB.add(gyroB);
    gyroGeo.dispose();

    const rockGeoA = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.088 * L.rBase, 0)));
    const rockGeoB = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.078 * L.rBase, 0)));
    for (let i = 0; i < L.debrisCount; i++) {
        const frac = i / L.debrisCount;
        const ang = frac * Math.PI * 2 + 0.25;
        const yOff = (frac - 0.5) * L.beamH * 0.62;
        const rOrbit = L.rBeamTop * 0.72 + (1 - frac) * (L.rBeamBot - L.rBeamTop) * 0.48;
        const debrisM = makeMesh(`vfx_levitating_debris_${i + 1}`, i % 2 === 0 ? rockGeoA : rockGeoB, i % 3 === 0 ? matHousing : matDebris);
        debrisM.position.set(Math.cos(ang) * rOrbit, yOff, Math.sin(ang) * rOrbit);
        debrisM.rotation.set(0.35 + rand() * 0.9, ang + rand() * 0.6, 0.25 + rand() * 0.8);
        debrisM.scale.set(1.0 + (i % 2) * 0.18, 0.82 + (i % 3) * 0.14, 0.94);
        debrisM.userData.allowFloat = true;
        floatPivot.add(debrisM);
    }
    rockGeoA.dispose();
    rockGeoB.dispose();

    if (L.hasEmitterRing) {
        const emitterPivot = markNamedPart(mountPivotAtLocal('emitter_rotor_pivot', animGroup, [0, L.beamH, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.7 }
        }));

        const collarGeo = makeLatheProfile([
            [L.rEmitter * 0.76, -0.055 * L.rBase],
            [L.rEmitter * 1.06, -0.035 * L.rBase],
            [L.rEmitter * 1.12, 0.025 * L.rBase],
            [L.rEmitter * 0.96, 0.075 * L.rBase],
            [L.rEmitter * 0.74, 0.055 * L.rBase],
            [L.rEmitter * 0.76, -0.055 * L.rBase]
        ], 24);
        const collarMesh = markNamedPart(makeMesh('vfx_emitter_collar', collarGeo, matHousing));
        collarMesh.userData.allowFloat = true;
        emitterPivot.add(collarMesh);
        collarGeo.dispose();

        const finProfile = [
            [0, -0.07 * L.rBase],
            [0.14 * L.rBase, -0.04 * L.rBase],
            [0.18 * L.rBase, 0.04 * L.rBase],
            [0.04 * L.rBase, 0.07 * L.rBase]
        ];
        const finGeo = makeBeveledExtrude(finProfile, 0.042 * L.rBase, 0.008 * L.rBase, { axis: 'z', bevelSegments: 2 });
        const studGeo = makeLatheProfile([[0, 0], [0.036 * L.rBase, 0], [0.028 * L.rBase, 0.026 * L.rBase], [0, 0.032 * L.rBase]], 10);

        for (let f = 0; f < 3; f++) {
            const fa = (f / 3) * Math.PI * 2;
            const finM = makeMesh(`vfx_emitter_fin_${f + 1}`, finGeo, matMetal);
            finM.position.set(Math.cos(fa) * L.rEmitter * 0.98, 0.0, Math.sin(fa) * L.rEmitter * 0.98);
            finM.rotation.y = -fa;
            finM.userData.allowFloat = true;
            emitterPivot.add(finM);

            const studM = makeMesh(`vfx_emitter_stud_${f + 1}`, studGeo, matLens, false);
            studM.position.set(Math.cos(fa) * L.rEmitter * 0.78, -0.055 * L.rBase, Math.sin(fa) * L.rEmitter * 0.78);
            studM.rotation.x = Math.PI;
            studM.userData.allowFloat = true;
            emitterPivot.add(studM);

            const boltA = [Math.cos(fa) * L.rBeamBot * 0.82, L.padH + 0.05, Math.sin(fa) * L.rBeamBot * 0.82];
            const boltB = [Math.cos(fa + 0.45) * L.rEmitter * 0.76, L.beamH - 0.05, Math.sin(fa + 0.45) * L.rEmitter * 0.76];
            const boltGeo = makeLightningBoltGeo(boltA, boltB, {
                segments: 10, jaggedness: 0.10 * L.rBase, radius: 0.015 * L.rBase, branches: 1, seed: 41 + f * 17
            });
            const boltM = makeMesh(`vfx_gravity_arc_${f + 1}`, boltGeo, matCoreSolid, false);
            boltM.userData.allowFloat = true;
            animGroup.add(boltM);
            boltGeo.dispose();
        }
        finGeo.dispose();
        studGeo.dispose();
    }

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('custom_payload_slot', floatPivot, [0, 0, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(padMesh, { name: 'col_tractor_pad', type: 'box', parentNode: animGroup, layer: 'prop' });
    addCollider({
        name: 'col_tractor_column',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.beamH * 0.5, 0],
        radius: L.rBeamBot * 0.76,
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