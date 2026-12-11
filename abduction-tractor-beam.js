// Asset: abduction_tractor_beam | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier (#8) | Rig: rotary_mechanism | Pivot: bottom-center (locked)
// Architecture: glTF-safe MASK cutout funnel & pulse rings + single BLEND graviton halo + saucer emitter

export const meta = {
    id: 'abduction_tractor_beam',
    name: 'Abduction Tractor Beam',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_beam', 'night_beacon', 'levitation_zone'],
    sceneTags: ['vfx', 'scifi', 'alien', 'ufo', 'tractor_beam', 'abduction', 'energy', 'vortex'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alien_emerald', options: ['alien_emerald', 'plasma_cyan', 'void_magenta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        beamHeight: { type: 'number', group: 'proportion', default: 2.3, min: 1.8, max: 2.8, step: 0.25 },
        debrisCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasEmitterRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Classic Alien Abduction',
            values: { colorway: 'alien_emerald', accentColor: '', radius: 1.0, beamHeight: 2.3, debrisCount: 6, hasEmitterRing: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Ground Beam',
            values: { colorway: 'plasma_cyan', accentColor: '', radius: 0.75, beamHeight: 1.8, debrisCount: 4, hasEmitterRing: false, nightMode: false }
        },
        grand_max: {
            label: 'Mothership Overdrive',
            values: { colorway: 'void_magenta', accentColor: '', radius: 1.35, beamHeight: 2.8, debrisCount: 8, hasEmitterRing: true, nightMode: false }
        },
        night_or_state: {
            label: 'Midnight Harvest Surge',
            values: { colorway: 'alien_emerald', accentColor: '#4DFF88', radius: 1.05, beamHeight: 2.3, debrisCount: 6, hasEmitterRing: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open-Sky Plasma Column',
            values: { colorway: 'plasma_cyan', accentColor: '#00E5FF', radius: 1.2, beamHeight: 2.55, debrisCount: 8, hasEmitterRing: false, nightMode: false }
        }
    },
    relatedAssets: ['ufo_saucer_scout', 'crop_circle_beacon', 'alien_abduction_pod', 'plasma_shield_dome'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, mountPivotAtLocal,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeLightningBoltGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alien_emerald', 'plasma_cyan', 'void_magenta'], 'alien_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const beamHeight = clamp(options.beamHeight, 1.8, 2.8, 2.3);
    const debrisCount = clampInt(options.debrisCount, 4, 8, 6);
    const hasEmitterRing = options.hasEmitterRing !== undefined ? Boolean(options.hasEmitterRing) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, beamHeight, debrisCount, hasEmitterRing, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        alien_emerald: {
            ramp: ['#FFFFFF', '#B8FF9E', '#2EE66B', '#0B4D2C'],
            glow: '#39FF7A',
            alloy: '#9FB0BC',
            darkMetal: '#263038',
            debris: '#5A4A3A',
            turf: '#3C5932'
        },
        plasma_cyan: {
            ramp: ['#FFFFFF', '#A6F6FF', '#00B8FF', '#0B245C'],
            glow: '#00E5FF',
            alloy: '#B4C4D4',
            darkMetal: '#222C3A',
            debris: '#505866',
            turf: '#364A52'
        },
        void_magenta: {
            ramp: ['#FFFFFF', '#FFB8F0', '#E036B8', '#3B0847'],
            glow: '#FF3B9A',
            alloy: '#AEA4BE',
            darkMetal: '#2A2236',
            debris: '#4A3C4E',
            turf: '#42324A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.alien_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rBase: radius,
        rBacking: radius * 1.06,
        rGroundScan: radius * 0.96,
        rBeamBot: radius * 0.78,
        rBeamTop: radius * 0.34,
        rEmitter: radius * 0.62,
        rCore: radius * 0.21,
        beamH: beamHeight,
        coreY: beamHeight * 0.46,
        emitterY: beamHeight + 0.06
    });

    const texBeam = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texScan = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texPulseFlip = makeVfxFlipbookTexture('shockwave_pulse', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_vfx_backing', 'stone_mineral', {
        color: '#181E24', roughness: 0.90, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matDebris = makeMat('mat_vfx_debris', 'stone_mineral', {
        color: pal.debris, roughness: 0.85, metalness: 0.06, microTexture: true, microKind: 'stone'
    });
    const matTurf = makeMat('mat_vfx_turf', 'organic_skin', {
        color: pal.turf, roughness: 0.82, metalness: 0.02
    });
    const matEmitterDark = makeMat('mat_emitter_dark', 'secondary_trim', {
        color: pal.darkMetal, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.68, microTexture: true, microKind: 'panel_lines'
    });
    const matEmitterAlloy = makeMat('mat_emitter_alloy', 'metal_hardware', {
        color: pal.alloy, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });

    const matBeamMask = makeMat('mat_vfx_beam_mask', 'emissive_core', {
        color: '#FFFFFF', map: texBeam, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matScanMask = makeMat('mat_vfx_scan_mask', 'emissive_core', {
        color: '#FFFFFF', map: texScan, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.75,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.75, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matPulseMask = makeMat('mat_vfx_pulse_mask', 'emissive_core', {
        color: '#FFFFFF', map: texPulseFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.82,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.82, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_vfx_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_vfx_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matReticleDecal = makeCanvasDecal('mat_tractor_reticle_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = 3;
        ctx.setLineDash([14, 10]);
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.31, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.14, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const r0 = w * (i % 2 === 0 ? 0.19 : 0.34);
            const r1 = w * 0.42;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.045, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, alphaTest: 0.35, roughness: 0.30, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerMaterialEffect(matBeamMask, { scrollUV: [0, 1.35], pulseHz: roleProfile.materialEffects.pulseHz || 1.8, pulseAmpRange: [0.75, 1.35] });
    registerMaterialEffect(matScanMask, { scrollUV: [0.42, 0], pulseHz: 1.4, pulseAmpRange: [0.78, 1.25] });
    registerMaterialEffect(matPulseMask, { flipbookGrid: [4, 4], flipbookFps: roleProfile.materialEffects.flipbookFps || 16, pulseHz: 1.6, pulseAmpRange: [0.80, 1.30] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alien_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vfx_debris) matByName.mat_vfx_debris.color.set(p.debris);
        if (matByName.mat_vfx_turf) matByName.mat_vfx_turf.color.set(p.turf);
        if (matByName.mat_emitter_dark) matByName.mat_emitter_dark.color.set(p.darkMetal);
        if (matByName.mat_emitter_alloy) matByName.mat_emitter_alloy.color.set(p.alloy);
        for (const [mName, dInt, nInt] of [
            ['mat_vfx_beam_mask', 0.78, 1.55],
            ['mat_vfx_scan_mask', 0.75, 1.50],
            ['mat_vfx_pulse_mask', 0.82, 1.60],
            ['mat_vfx_core_solid', 0.95, 1.80],
            ['mat_vfx_halo_blend', 0.65, 1.35],
            ['mat_tractor_reticle_decal', 0.72, 1.45]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Grounded Daylight-Contrast Impact Backing & Crop-Circle Reticle
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rBacking, 0],
        [L.rBacking * 1.02, 0.014],
        [L.rBacking * 0.94, 0.032],
        [L.rBacking * 0.84, 0.018],
        [0, 0.018]
    ], 28);
    const backingMesh = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    const reticleDiameter = L.rBacking * 1.54;
    mountSurfaceDecal('vfx_crop_reticle', backingMesh, matReticleDecal, [reticleDiameter, reticleDiameter], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const stakeGeo = makeRoundedBox(0.055 * L.rBase, 0.14, 0.055 * L.rBase, 0.012, { segments: 2, smoothness: 2.35 });
    const stakeCapGeo = makeLatheProfile([[0, 0], [0.024 * L.rBase, 0], [0.024 * L.rBase, 0.026], [0, 0.032]], 10);
    for (let s = 0; s < 4; s++) {
        const ang = (s / 4) * Math.PI * 2 + 0.35;
        const rStake = L.rBacking * 0.95;
        const stake = makeMesh(`vfx_sensor_stake_${s + 1}`, stakeGeo, matEmitterDark);
        stake.position.set(Math.cos(ang) * rStake, 0.055, Math.sin(ang) * rStake);
        stake.rotation.set(0.12 * Math.sin(ang), -ang, -0.12 * Math.cos(ang));
        animGroup.add(stake);

        const cap = makeMesh(`vfx_sensor_cap_${s + 1}`, stakeCapGeo, matCoreSolid, false);
        cap.position.set(0, 0.064, 0);
        stake.add(cap);
    }
    stakeGeo.dispose();
    stakeCapGeo.dispose();

    // 2. Outer Counter-Rotating Ground Scan & Uplift Wave Ring
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.038, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const groundScanGeo = new THREE.RingGeometry(L.rBeamBot * 0.78, L.rGroundScan, 28);
    groundScanGeo.rotateX(-Math.PI * 0.5);
    const groundScanMesh = makeMesh('vfx_ground_scan_ring', groundScanGeo, matScanMask, false);
    groundScanMesh.userData.allowFloat = true;
    ringOuterPivot.add(groundScanMesh);
    groundScanGeo.dispose();

    for (let a = 0; a < 3; a++) {
        const waveGeo = makeShockwaveRingGeo(L.rBeamBot * 0.86, L.rGroundScan * 1.02, 0.14, {
            radialSeg: 14, ringSeg: 4, waveCount: 3, waveAmp: 0.035, arcDeg: 100, startDeg: a * 120
        });
        const waveMesh = makeMesh(`vfx_ground_wave_arc_${a + 1}`, waveGeo, matPulseMask, false);
        waveMesh.userData.allowFloat = true;
        ringOuterPivot.add(waveMesh);
        waveGeo.dispose();
    }

    const clodGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.065 * L.rBase, 0)));
    for (let c = 0; c < 4; c++) {
        const ang = (c / 4) * Math.PI * 2 + 0.7;
        const clod = makeMesh(`vfx_uplift_clod_${c + 1}`, clodGeo, c % 2 === 0 ? matDebris : matTurf);
        clod.position.set(Math.cos(ang) * L.rBeamBot * 0.88, 0.14 + (c % 2) * 0.12, Math.sin(ang) * L.rBeamBot * 0.88);
        clod.rotation.set(rand() * 0.8, ang, rand() * 0.6);
        clod.scale.set(1.15, 0.72, 0.95);
        clod.userData.allowFloat = true;
        ringOuterPivot.add(clod);
    }
    clodGeo.dispose();

    // 3. Inner Rotating Spiraling Tractor Beam Funnel & Tiered Pulse Rings
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.06, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -26, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.9 }
    }));
    const funnelGeo = makeErodedVortexGeo(L.rBeamBot, L.rBeamTop, L.beamH - 0.06, {
        radialSeg: 24, heightSeg: 10, twistTurns: 1.15, waistPinch: 0.14
    });
    const funnelMesh = markNamedPart(makeMesh('vfx_tractor_funnel', funnelGeo, matBeamMask, false));
    funnelMesh.userData.allowFloat = true;
    ringInnerPivot.add(funnelMesh);
    funnelGeo.dispose();

    const tierFracs = [0.24, 0.54, 0.80];
    for (let tIdx = 0; tIdx < tierFracs.length; tIdx++) {
        const u = tierFracs[tIdx];
        const yTier = u * (L.beamH - 0.14);
        const rAtY = L.rBeamBot * (1 - u) + L.rBeamTop * u;
        for (let s = 0; s < 3; s++) {
            const tierArcGeo = makeShockwaveRingGeo(rAtY * 0.84, rAtY * 1.14, 0.085, {
                radialSeg: 12, ringSeg: 3, waveCount: 2, waveAmp: 0.02, arcDeg: 96, startDeg: s * 120 + tIdx * 38
            });
            const tierArc = makeMesh(`vfx_beam_pulse_t${tIdx + 1}_s${s + 1}`, tierArcGeo, matPulseMask, false);
            tierArc.position.set(0, yTier, 0);
            tierArc.userData.allowFloat = true;
            ringInnerPivot.add(tierArc);
            tierArcGeo.dispose();
        }
    }

    for (let b = 0; b < 3; b++) {
        const a0 = (b / 3) * Math.PI * 2;
        const a1 = a0 + 0.95;
        const pA = [Math.cos(a0) * L.rBeamBot * 0.72, 0.04, Math.sin(a0) * L.rBeamBot * 0.72];
        const pB = [Math.cos(a1) * L.rBeamTop * 0.82, L.beamH - 0.10, Math.sin(a1) * L.rBeamTop * 0.82];
        const boltGeo = makeLightningBoltGeo(pA, pB, { segments: 10, jaggedness: 0.11 * L.rBase, radius: 0.016 * L.rBase, branches: 1, seed: 31 + b * 17 });
        const boltMesh = makeMesh(`vfx_tractor_tether_${b + 1}`, boltGeo, matCoreSolid, false);
        boltMesh.userData.allowFloat = true;
        ringInnerPivot.add(boltMesh);
        boltGeo.dispose();
    }

    // 4. Levitating Graviton Core (Single BLEND Halo Cap) & Orbiting Abduction Debris
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0.07, bobHz: 0.85 }
    }));
    const coreOrbGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1));
    const coreShellPair = makeVolumetricShellPair('vfx_graviton_core', coreOrbGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    coreShellPair.coreMesh.userData.allowFloat = true;
    coreShellPair.haloMesh.userData.allowFloat = true;
    floatPivot.add(coreShellPair.group);
    coreOrbGeo.dispose();

    const rockDebrisGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.085 * L.rBase, 0)));
    const plankDebrisGeo = makeRoundedBox(0.18 * L.rBase, 0.045 * L.rBase, 0.055 * L.rBase, 0.01, { segments: 2, smoothness: 2.3 });
    for (let i = 0; i < debrisCount; i++) {
        const frac = i / debrisCount;
        const ang = frac * Math.PI * 2 + 0.25;
        const yOff = (frac - 0.5) * L.beamH * 0.46;
        const rOrbit = (0.34 + (i % 3) * 0.09) * L.rBase;
        const isPlank = i % 3 === 1;
        const mesh = makeMesh(`vfx_levitating_debris_${i + 1}`, isPlank ? plankDebrisGeo : rockDebrisGeo, isPlank ? matEmitterAlloy : matDebris);
        mesh.position.set(Math.cos(ang) * rOrbit, yOff, Math.sin(ang) * rOrbit);
        mesh.rotation.set(0.35 + i * 0.42, ang, 0.28 + i * 0.31);
        mesh.userData.allowFloat = true;
        floatPivot.add(mesh);
    }
    rockDebrisGeo.dispose();
    plankDebrisGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.042 * L.rBase, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.5;
        const mote = makeMesh(`vfx_energy_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * L.rCore * 1.65, (m % 2 === 0 ? 0.20 : -0.18) * L.rBase, Math.sin(ma) * L.rCore * 1.65);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    // 5. Overhead Saucer Emitter Aperture Rotor (Optional Full Saucer Shroud)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.emitterY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 30, spinAxis: 'y', bobAmpMeters: 0.02, bobHz: 1.2 }
    }));

    const focusCrownGeo = makeShockwaveRingGeo(L.rBeamTop * 0.72, L.rBeamTop * 1.12, 0.075, {
        radialSeg: 18, ringSeg: 3, waveCount: 6, waveAmp: 0.015, arcDeg: 360
    });
    const focusCrown = makeMesh('vfx_top_focus_crown', focusCrownGeo, matScanMask, false);
    focusCrown.position.set(0, -0.05, 0);
    focusCrown.userData.allowFloat = true;
    rotorPivot.add(focusCrown);
    focusCrownGeo.dispose();

    if (hasEmitterRing) {
        const shroudGeo = makeLatheProfile([
            [0, -0.02],
            [L.rBeamTop * 0.74, -0.02],
            [L.rBeamTop * 0.92, -0.06],
            [L.rEmitter, -0.03],
            [L.rEmitter * 1.06, 0.04],
            [L.rEmitter * 0.86, 0.12],
            [L.rEmitter * 0.45, 0.16],
            [0, 0.16]
        ], 28);
        const shroudMesh = markNamedPart(makeMesh('emitter_saucer_shroud', shroudGeo, matEmitterDark));
        shroudMesh.userData.allowFloat = true;
        rotorPivot.add(shroudMesh);
        shroudGeo.dispose();

        const trimCollarGeo = makeLatheProfile([
            [0, 0.02],
            [L.rEmitter * 1.09, 0.02],
            [L.rEmitter * 1.09, 0.065],
            [L.rEmitter * 0.96, 0.085],
            [0, 0.085]
        ], 28);
        const trimCollar = makeMesh('emitter_alloy_collar', trimCollarGeo, matEmitterAlloy);
        trimCollar.userData.allowFloat = true;
        rotorPivot.add(trimCollar);
        trimCollarGeo.dispose();

        const lensGeo = makeLatheProfile([
            [0, -0.055],
            [L.rBeamTop * 0.62, -0.045],
            [L.rBeamTop * 0.72, -0.015],
            [0, -0.015]
        ], 20);
        const lensMesh = markNamedPart(makeMesh('emitter_core_lens', lensGeo, matCoreSolid, false));
        lensMesh.userData.allowFloat = true;
        rotorPivot.add(lensMesh);
        lensGeo.dispose();

        const vanePts = [
            [-0.035 * L.rBase, 0.0],
            [0.035 * L.rBase, 0.0],
            [0.022 * L.rBase, -0.18 * L.rBase],
            [-0.022 * L.rBase, -0.18 * L.rBase]
        ];
        const vaneGeo = makeBeveledExtrude(vanePts, 0.04 * L.rBase, 0.008 * L.rBase, { axis: 'z', bevelSegments: 2 });
        for (let v = 0; v < 3; v++) {
            const va = (v / 3) * Math.PI * 2;
            const vane = makeMesh(`emitter_focus_vane_${v + 1}`, vaneGeo, matEmitterAlloy);
            vane.position.set(Math.cos(va) * L.rEmitter * 0.88, -0.01, Math.sin(va) * L.rEmitter * 0.88);
            vane.rotation.set(0, -va + Math.PI * 0.5, 0);
            vane.rotateX(-0.32);
            vane.userData.allowFloat = true;
            rotorPivot.add(vane);
        }
        vaneGeo.dispose();

        const podGeo = makeRoundedBox(0.065 * L.rBase, 0.035 * L.rBase, 0.085 * L.rBase, 0.012, { segments: 2, smoothness: 2.35 });
        for (let p = 0; p < 6; p++) {
            const pa = (p / 6) * Math.PI * 2 + 0.26;
            const pod = makeMesh(`emitter_rim_lens_${p + 1}`, podGeo, matCoreSolid, false);
            pod.position.set(Math.cos(pa) * L.rEmitter * 1.03, 0.042, Math.sin(pa) * L.rEmitter * 1.03);
            pod.rotation.set(0, -pa + Math.PI * 0.5, 0);
            pod.userData.allowFloat = true;
            rotorPivot.add(pod);
        }
        podGeo.dispose();
    }

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('custom_abduction_payload', floatPivot, [0, 0, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_tractor_beam_bounds', type: 'capsule', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}