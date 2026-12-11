// Asset: ufo_tractor_beam | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | Zero-Flicker MASK + Single-Shell BLEND Hybrid

export const meta = {
    id: 'ufo_tractor_beam',
    name: 'UFO Tractor Beam',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'tractor_beam', 'night_beacon'],
    sceneTags: ['vfx', 'ufo', 'beam', 'tractor', 'alien', 'scifi', 'abduction', 'vortex'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alien_emerald', options: ['alien_emerald', 'plasma_cyan', 'stellar_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        ringTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        debrisCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasEmitterCap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Alien Abduction Beam', values: { colorway: 'alien_emerald', accentColor: '', radius: 1.0, ringTiers: 3, debrisCount: 6, hasEmitterCap: true, nightMode: false } },
        compact_min: { label: 'Compact Scout Ray', values: { colorway: 'plasma_cyan', accentColor: '', radius: 0.75, ringTiers: 2, debrisCount: 4, hasEmitterCap: false, nightMode: false } },
        grand_max: { label: 'Mothership Tractor Surge', values: { colorway: 'stellar_violet', accentColor: '', radius: 1.35, ringTiers: 4, debrisCount: 8, hasEmitterCap: true, nightMode: false } },
        night_or_state: { label: 'Midnight Abduction Overdrive', values: { colorway: 'alien_emerald', accentColor: '#39FF88', radius: 1.05, ringTiers: 3, debrisCount: 6, hasEmitterCap: true, nightMode: true } },
        alt_silhouette: { label: 'Open Plasma Lift Column', values: { colorway: 'plasma_cyan', accentColor: '#00E5FF', radius: 1.20, ringTiers: 4, debrisCount: 4, hasEmitterCap: false, nightMode: false } }
    },
    relatedAssets: ['retro_flying_saucer', 'alien_crop_circle_rune', 'abduction_tractor_drone', 'plasma_portal_vortex'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeLightningBoltGeo,
        makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alien_emerald', 'plasma_cyan', 'stellar_violet'], 'alien_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const ringTiers = clampInt(options.ringTiers, 2, 4, 3);
    const debrisCount = clampInt(options.debrisCount, 4, 8, 6);
    const hasEmitterCap = options.hasEmitterCap !== undefined ? Boolean(options.hasEmitterCap) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, ringTiers, debrisCount, hasEmitterCap, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        alien_emerald: {
            ramp: ['#FFFFFF', '#B8FFCF', '#1FE074', '#083D22'],
            glow: '#39FF88',
            hull: '#5A6775',
            hullDark: '#262E38',
            stone: '#3E463F',
            crate: '#8A96A3'
        },
        plasma_cyan: {
            ramp: ['#FFFFFF', '#A8F6FF', '#00A6FF', '#0C234D'],
            glow: '#00E5FF',
            hull: '#687687',
            hullDark: '#232B36',
            stone: '#384352',
            crate: '#7D8E9E'
        },
        stellar_violet: {
            ramp: ['#FFFFFF', '#F2C2FF', '#A63BFF', '#240847'],
            glow: '#D65CFF',
            hull: '#5B5970',
            hullDark: '#252336',
            stone: '#3F384A',
            crate: '#8C849E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.alien_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rScale: radius,
        rOuter: radius * 1.02,
        rInner: radius * 0.56,
        rBeamBot: radius * 0.86,
        rBeamTop: radius * 0.36,
        beamH: radius * 1.92,
        coreY: radius * 0.92,
        rCore: radius * 0.21,
        emitterY: radius * 1.94,
        rEmitter: radius * 0.54,
        emitterH: radius * 0.16,
        rPod: radius * 0.055,
        ringTiers,
        debrisCount
    });

    const texGroundRing = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texBeamBand = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texPulseFlip = makeVfxFlipbookTexture('shockwave_pulse', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_ufo_backing', 'stone_mineral', {
        color: '#171C22', roughness: 0.90, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matStone = makeMat('mat_ufo_debris_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.05, microTexture: true, microKind: 'stone'
    });
    const matHullMetal = makeMat('mat_ufo_hull_metal', 'metal_hardware', {
        color: pal.hull, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.86, microTexture: true, microKind: 'panel_lines'
    });
    const matHullDark = makeMat('mat_ufo_hull_dark', 'secondary_trim', {
        color: pal.hullDark, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.72
    });
    const matCrate = makeMat('mat_ufo_debris_crate', 'primary_surface', {
        color: pal.crate, roughness: 0.52, metalness: 0.28
    });

    const matGroundMask = makeMat('mat_ufo_ground_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGroundRing, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeamMask = makeMat('mat_ufo_beam_mask', 'emissive_core', {
        color: '#FFFFFF', map: texBeamBand, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matPulseMask = makeMat('mat_ufo_pulse_mask', 'emissive_core', {
        color: '#FFFFFF', map: texPulseFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.82,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.82, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_ufo_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.92,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.92, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_ufo_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.62,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.62, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matEmitterDecal = makeCanvasDecal('mat_ufo_emitter_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E252E';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.22, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * w * 0.25, cy + Math.sin(ang) * w * 0.25);
            ctx.lineTo(cx + Math.cos(ang) * w * 0.36, cy + Math.sin(ang) * w * 0.36);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.09, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.24,
        metalness: 0.35,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.15 : 0.48,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    const basePulseHz = roleProfile.materialEffects ? roleProfile.materialEffects.pulseHz : 1.5;
    registerMaterialEffect(matBeamMask, { scrollUV: [0.18, -1.35], pulseHz: basePulseHz, pulseAmpRange: [0.74, 1.32] });
    registerMaterialEffect(matPulseMask, { flipbookGrid: [4, 4], flipbookFps: 16, pulseHz: basePulseHz * 1.15, pulseAmpRange: [0.78, 1.28] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alien_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ufo_debris_stone) matByName.mat_ufo_debris_stone.color.set(p.stone);
        if (matByName.mat_ufo_hull_metal) matByName.mat_ufo_hull_metal.color.set(p.hull);
        if (matByName.mat_ufo_hull_dark) matByName.mat_ufo_hull_dark.color.set(p.hullDark);
        if (matByName.mat_ufo_debris_crate) matByName.mat_ufo_debris_crate.color.set(p.crate);
        for (const [mName, dInt, nInt] of [
            ['mat_ufo_ground_mask', 0.80, 1.55],
            ['mat_ufo_beam_mask', 0.72, 1.45],
            ['mat_ufo_pulse_mask', 0.82, 1.60],
            ['mat_ufo_core_solid', 0.92, 1.75],
            ['mat_ufo_halo_blend', 0.62, 1.30],
            ['mat_ufo_emitter_decal', 0.48, 1.15]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Ground daylight contrast backing & scorched crop-ring stones
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rOuter * 1.05, 0],
        [L.rOuter * 1.03, 0.016],
        [L.rOuter * 0.88, 0.022],
        [L.rInner * 0.62, 0.014],
        [0, 0.010]
    ], 28);
    const backing = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    const groundPebbleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.065 * L.rScale, 0)));
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + 0.42;
        const peb = makeMesh(`vfx_ground_pebble_${i + 1}`, groundPebbleGeo, matStone);
        peb.position.set(Math.cos(ang) * L.rOuter * 0.94, 0.028 * L.rScale, Math.sin(ang) * L.rOuter * 0.94);
        peb.scale.set(1.25, 0.58, 0.95);
        peb.rotation.set((rand() - 0.5) * 0.14, ang + rand() * 0.6, (rand() - 0.5) * 0.14);
        animGroup.add(peb);
    }
    groundPebbleGeo.dispose();

    // 2. Outer ground scan ring pivot
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.026, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const groundDiscGeo = new THREE.RingGeometry(L.rInner * 0.54, L.rOuter * 0.96, 30);
    groundDiscGeo.rotateX(-Math.PI * 0.5);
    const groundDisc = makeMesh('vfx_ground_scan_disc', groundDiscGeo, matGroundMask, false);
    groundDisc.userData.allowFloat = true;
    ringOuterPivot.add(groundDisc);
    groundDiscGeo.dispose();

    // 3. Inner beam vortex & ascending sector-split anti-gravity pulse rings
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.05, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -20, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.75 }
    }));

    const beamGeo = makeErodedVortexGeo(L.rBeamBot, L.rBeamTop, L.beamH, {
        radialSeg: 24, heightSeg: 10, twistTurns: 0.9, waistPinch: 0.06
    });
    const beamMesh = markNamedPart(makeMesh('vfx_tractor_beam_funnel', beamGeo, matBeamMask, false));
    beamMesh.userData.allowFloat = true;
    ringInnerPivot.add(beamMesh);
    beamGeo.dispose();

    for (let t = 0; t < L.ringTiers; t++) {
        const frac = (t + 0.5) / (L.ringTiers + 0.35);
        const tierY = frac * L.beamH * 0.88 + 0.08 * L.rScale;
        const coneR = L.rBeamBot * (1 - frac) + L.rBeamTop * frac;
        const targetPivot = t % 2 === 0 ? ringInnerPivot : ringOuterPivot;
        for (let a = 0; a < 3; a++) {
            const arcGeo = makeShockwaveRingGeo(
                coneR * 0.82,
                coneR * 1.12,
                0.085 * L.rScale,
                { arcDeg: 100, startDeg: a * 120 + t * 38, waveCount: 3 }
            );
            const arcMesh = makeMesh(`vfx_pulse_arc_t${t + 1}_${a + 1}`, arcGeo, matPulseMask, false);
            arcMesh.position.set(0, tierY, 0);
            arcMesh.userData.allowFloat = true;
            targetPivot.add(arcMesh);
            arcGeo.dispose();
        }
    }

    // 4. Branched plasma tractor tendrils
    for (let b = 0; b < 2; b++) {
        const startAng = b * Math.PI + 0.55;
        const endAng = startAng + 0.95;
        const pA = [Math.cos(startAng) * L.rBeamBot * 0.62, 0.06 * L.rScale, Math.sin(startAng) * L.rBeamBot * 0.62];
        const pB = [Math.cos(endAng) * L.rBeamTop * 0.58, L.beamH * 0.92, Math.sin(endAng) * L.rBeamTop * 0.58];
        const boltGeo = makeLightningBoltGeo(pA, pB, {
            segments: 10, jaggedness: 0.075 * L.rScale, radius: 0.016 * L.rScale, branches: 2, seed: 109 + b * 47
        });
        const boltMesh = makeMesh(`vfx_tractor_tendril_${b + 1}`, boltGeo, matBeamMask, false);
        boltMesh.userData.allowFloat = true;
        ringInnerPivot.add(boltMesh);
        boltGeo.dispose();
    }

    // 5. Levitating abduction debris (opaque stones & chunky sci-fi cargo fragments)
    const rockDebrisGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.095 * L.rScale, 0)));
    const crateDebrisGeo = makeRoundedBox(0.13 * L.rScale, 0.11 * L.rScale, 0.13 * L.rScale, 0.022 * L.rScale, 2, 2.3);
    for (let i = 0; i < L.debrisCount; i++) {
        const frac = (i + 0.7) / (L.debrisCount + 0.8);
        const ang = (i / L.debrisCount) * Math.PI * 2 + 0.3;
        const coneR = (L.rBeamBot * (1 - frac) + L.rBeamTop * frac) * 0.64;
        const yPos = 0.22 * L.rScale + frac * (L.beamH * 0.72);
        const isCrate = i % 3 === 1;
        const debrisMesh = makeMesh(
            `vfx_levitating_debris_${i + 1}`,
            isCrate ? crateDebrisGeo : rockDebrisGeo,
            isCrate ? matCrate : matStone
        );
        debrisMesh.position.set(Math.cos(ang) * coneR, yPos, Math.sin(ang) * coneR);
        debrisMesh.rotation.set(0.32 + rand() * 0.6, ang + rand() * 0.8, 0.24 + rand() * 0.5);
        debrisMesh.userData.allowFloat = true;
        ringOuterPivot.add(debrisMesh);
    }
    rockDebrisGeo.dispose();
    crateDebrisGeo.dispose();

    // 6. Central levitation core (prismatic Y-bobbing + single BLEND halo cap)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.9 }
    }));

    const coreSpindleGeo = makeFaceted(makeLatheProfile([
        [0, -L.rCore * 1.45],
        [L.rCore * 0.72, -L.rCore * 0.35],
        [L.rCore * 0.88, 0],
        [L.rCore * 0.72, L.rCore * 0.35],
        [0, L.rCore * 1.45]
    ], 8));
    const corePair = makeVolumetricShellPair('vfx_tractor_core', coreSpindleGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    floatPivot.add(corePair.group);
    coreSpindleGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.045 * L.rScale, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`vfx_core_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * 0.32 * L.rScale, (m % 2 === 0 ? 0.18 : -0.18) * L.rScale, Math.sin(ma) * 0.32 * L.rScale);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    // 7. Hovering UFO underside emitter cap (rotary_mechanism signature focal top)
    if (hasEmitterCap) {
        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.emitterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0.025, bobHz: 0.7 }
        }));

        const emitterGeo = makeLatheProfile([
            [0, -L.emitterH * 0.12],
            [L.rEmitter * 0.58, -L.emitterH * 0.12],
            [L.rEmitter * 0.92, 0.0],
            [L.rEmitter * 1.0, L.emitterH * 0.34],
            [L.rEmitter * 0.82, L.emitterH * 0.84],
            [L.rEmitter * 0.64, L.emitterH],
            [0, L.emitterH]
        ], 24);
        const emitterRing = markNamedPart(makeMesh('ufo_emitter_hull', emitterGeo, matHullMetal));
        emitterRing.userData.allowFloat = true;
        rotorPivot.add(emitterRing);
        emitterGeo.dispose();

        const bezelGeo = makeLatheProfile([
            [0, -L.emitterH * 0.24],
            [L.rEmitter * 0.54, -L.emitterH * 0.24],
            [L.rEmitter * 0.60, -L.emitterH * 0.06],
            [0, -L.emitterH * 0.06]
        ], 20);
        const emitterBezel = makeMesh('ufo_emitter_bezel', bezelGeo, matHullDark);
        emitterBezel.userData.allowFloat = true;
        rotorPivot.add(emitterBezel);
        bezelGeo.dispose();

        const lensGeo = makeLatheProfile([
            [0, -L.emitterH * 0.42],
            [L.rEmitter * 0.34, -L.emitterH * 0.36],
            [L.rEmitter * 0.46, -L.emitterH * 0.18],
            [0, -L.emitterH * 0.18]
        ], 18);
        const emitterLens = markNamedPart(makeMesh('ufo_emitter_lens', lensGeo, matCoreSolid, false));
        emitterLens.userData.allowFloat = true;
        rotorPivot.add(emitterLens);
        lensGeo.dispose();

        const podGeo = makeRoundedBox(L.rPod * 1.7, L.rPod * 1.1, L.rPod * 2.1, L.rPod * 0.32, 2, 2.3);
        for (let p = 0; p < 6; p++) {
            const ang = (p / 6) * Math.PI * 2;
            const pod = makeMesh(`ufo_emitter_pod_${p + 1}`, podGeo, p % 2 === 0 ? matCoreSolid : matHullDark);
            pod.position.set(Math.cos(ang) * L.rEmitter * 0.84, L.emitterH * 0.22, Math.sin(ang) * L.rEmitter * 0.84);
            pod.rotation.set(0, -ang + Math.PI * 0.5, 0);
            pod.userData.allowFloat = true;
            rotorPivot.add(pod);
        }
        podGeo.dispose();

        const topDecal = mountSurfaceDecal('ufo_emitter_top_decal', emitterRing, matEmitterDecal, [L.rEmitter * 1.06, L.rEmitter * 1.06], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: rotorPivot
        });
        if (topDecal) topDecal.userData.allowFloat = true;
    }

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_ufo_beam_bounds', type: 'capsule', parentNode: animGroup, layer: 'prop' });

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