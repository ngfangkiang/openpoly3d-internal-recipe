// Asset: ufo_tractor_beam_cone | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | Zero-Flicker MASK + Single-Halo Hybrid

export const meta = {
    id: 'ufo_tractor_beam_cone',
    name: 'UFO Tractor Beam Cone',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_beam', 'levitation_field', 'night_beacon'],
    sceneTags: ['vfx', 'ufo', 'tractor_beam', 'scifi', 'alien', 'cone', 'beam', 'abduction'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abduction_green', options: ['abduction_green', 'plasma_cyan', 'solar_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        ringTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        debrisCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasEmitterRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Abduction Beam Hero', values: { colorway: 'abduction_green', accentColor: '', radius: 1.0, ringTiers: 3, debrisCount: 6, hasEmitterRing: true, nightMode: false } },
        compact_min: { label: 'Compact Scan Cone', values: { colorway: 'plasma_cyan', accentColor: '', radius: 0.75, ringTiers: 2, debrisCount: 4, hasEmitterRing: false, nightMode: false } },
        grand_max: { label: 'Grand Plasma Lift', values: { colorway: 'plasma_cyan', accentColor: '', radius: 1.35, ringTiers: 4, debrisCount: 8, hasEmitterRing: true, nightMode: false } },
        night_or_state: { label: 'Night Abduction Surge', values: { colorway: 'abduction_green', accentColor: '#39FF88', radius: 1.05, ringTiers: 3, debrisCount: 6, hasEmitterRing: true, nightMode: true } },
        alt_silhouette: { label: 'Solar Harvester Cone', values: { colorway: 'solar_amber', accentColor: '#FF9E2C', radius: 1.2, ringTiers: 4, debrisCount: 6, hasEmitterRing: false, nightMode: false } }
    },
    relatedAssets: ['retro_flying_saucer_ufo', 'abducted_pasture_cow', 'alien_hover_probe', 'sci_fi_landing_pad'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeErodedVortexGeo, makeLightningBoltGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abduction_green', 'plasma_cyan', 'solar_amber'], 'abduction_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const ringTiers = clampInt(options.ringTiers, 2, 4, 3);
    const debrisCount = clampInt(options.debrisCount, 4, 8, 6);
    const hasEmitterRing = options.hasEmitterRing !== undefined ? Boolean(options.hasEmitterRing) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, ringTiers, debrisCount, hasEmitterRing, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        abduction_green: {
            ramp: ['#F2FFF5', '#7BFF9E', '#14C96B', '#093B28'],
            glow: '#39FF88',
            metal: '#485461',
            trim: '#9BA9B8',
            debris: '#5A626D'
        },
        plasma_cyan: {
            ramp: ['#FFFFFF', '#99F6FF', '#0088FF', '#12184A'],
            glow: '#00E5FF',
            metal: '#3E4B5E',
            trim: '#B8C4D0',
            debris: '#515B6B'
        },
        solar_amber: {
            ramp: ['#FFFDF0', '#FFE47A', '#FF8C1A', '#5C2208'],
            glow: '#FF9E2C',
            metal: '#4E4742',
            trim: '#D4A24C',
            debris: '#665A4E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abduction_green;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        R: radius,
        rBacking: radius * 1.02,
        rBase: radius * 0.92,
        rTop: radius * 0.30,
        beamH: radius * 2.10,
        coreY: radius * 0.96,
        rCore: radius * 0.19,
        rEmitter: radius * 0.40,
        emitterH: radius * 0.16,
        ringTiers,
        debrisCount
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texBeam = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_beam_backing', 'stone_mineral', {
        color: '#181E27', roughness: 0.88, metalness: 0.06
    });
    const matDebris = makeMat('mat_beam_debris', 'stone_mineral', {
        color: pal.debris, roughness: 0.84, metalness: 0.05, microTexture: true, microKind: 'stone'
    });
    const matEmitterMetal = makeMat('mat_emitter_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'panel_lines'
    });
    const matEmitterTrim = makeMat('mat_emitter_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.80
    });
    const matRuneMask = makeMat('mat_beam_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.82,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.82,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_beam_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeamMask = makeMat('mat_beam_cone_mask', 'emissive_core', {
        color: '#FFFFFF', map: texBeam, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_beam_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_beam_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.0,
        transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.62,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.62,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matReticleDecal = makeCanvasDecal('decal_tractor_reticle', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#111820';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        for (const frac of [0.43, 0.31, 0.18]) {
            ctx.beginPath();
            ctx.arc(cx, cy, w * frac, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.lineWidth = 3;
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * w * 0.18, cy + Math.sin(a) * w * 0.18);
            ctx.lineTo(cx + Math.cos(a) * w * 0.45, cy + Math.sin(a) * w * 0.45);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.055, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.36, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.55,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const fxPulseHz = roleProfile.materialEffects ? roleProfile.materialEffects.pulseHz : 1.6;
    registerMaterialEffect(matGlyphMask, { scrollUV: [0.40, 0], pulseHz: fxPulseHz, pulseAmpRange: [0.75, 1.32] });
    registerMaterialEffect(matBeamMask, { scrollUV: [0, -1.45], pulseHz: fxPulseHz * 1.15, pulseAmpRange: [0.72, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abduction_green;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_beam_debris) matByName.mat_beam_debris.color.set(p.debris);
        if (matByName.mat_emitter_metal) matByName.mat_emitter_metal.color.set(p.metal);
        if (matByName.mat_emitter_trim) matByName.mat_emitter_trim.color.set(p.trim);
        for (const [mName, dInt, nInt] of [
            ['mat_beam_rune_mask', 0.82, 1.60],
            ['mat_beam_glyph_mask', 0.78, 1.55],
            ['mat_beam_cone_mask', 0.72, 1.50],
            ['mat_beam_core_solid', 0.95, 1.80],
            ['mat_beam_halo_blend', 0.62, 1.30]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rBacking, 0],
        [L.rBacking * 1.02, 0.012],
        [L.rBacking * 0.94, 0.022],
        [L.rBacking * 0.82, 0.016],
        [0, 0.016]
    ], 28);
    const backing = markNamedPart(makeMesh('vfx_ground_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    const reticleDecal = mountSurfaceDecal('vfx_ground_reticle_decal', backing, matReticleDecal, [L.rBacking * 1.48, L.rBacking * 1.48], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });
    if (reticleDecal) markNamedPart(reticleDecal);

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.026, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const scanDiscGeo = new THREE.RingGeometry(L.rBase * 0.68, L.rBase * 1.02, 32);
    scanDiscGeo.rotateX(-Math.PI * 0.5);
    const scanDisc = markNamedPart(makeMesh('vfx_ground_scan_disc', scanDiscGeo, matRuneMask, false));
    scanDisc.userData.allowFloat = true;
    ringOuterPivot.add(scanDisc);
    scanDiscGeo.dispose();

    for (let a = 0; a < 3; a++) {
        const baseArcGeo = makeShockwaveRingGeo(L.rBase * 0.82, L.rBase * 1.06, 0.10 * L.R, {
            arcDeg: 100, startDeg: a * 120, waveCount: 3
        });
        const baseArc = makeMesh(`vfx_base_arc_${a + 1}`, baseArcGeo, matGlyphMask, false);
        baseArc.userData.allowFloat = true;
        ringOuterPivot.add(baseArc);
        baseArcGeo.dispose();
    }

    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.085 * L.R, 0)));
    const crateGeo = makeRoundedBox(0.13 * L.R, 0.11 * L.R, 0.13 * L.R, 0.018 * L.R, { smoothness: 2.3 });
    for (let i = 0; i < L.debrisCount; i++) {
        const u = (i + 0.5) / L.debrisCount;
        const ang = u * Math.PI * 2;
        const liftY = (0.16 + (i % 3) * 0.24) * L.R;
        const coneFrac = Math.min(0.85, liftY / L.beamH);
        const orbitR = (L.rBase * (1 - coneFrac) + L.rTop * coneFrac) * 0.78;
        const isCrate = i % 3 === 1;
        const deb = makeMesh(`vfx_levitating_debris_${i + 1}`, isCrate ? crateGeo : rockGeo, isCrate ? matEmitterTrim : matDebris);
        deb.position.set(Math.cos(ang) * orbitR, liftY, Math.sin(ang) * orbitR);
        deb.rotation.set((rand() - 0.5) * 0.65, ang + 0.4, (rand() - 0.5) * 0.55);
        deb.userData.allowFloat = true;
        ringOuterPivot.add(deb);
    }
    rockGeo.dispose();
    crateGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.03, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.9 }
    }));

    const beamGeo = makeErodedVortexGeo(L.rBase, L.rTop, L.beamH, {
        radialSeg: 24, heightSeg: 10, twistTurns: 0.95, waistPinch: 0.06
    });
    const beamMesh = markNamedPart(makeMesh('vfx_beam_cone_outer', beamGeo, matBeamMask, false));
    beamMesh.userData.allowFloat = true;
    ringInnerPivot.add(beamMesh);
    beamGeo.dispose();

    for (let t = 0; t < L.ringTiers; t++) {
        const hFrac = 0.22 + (t / Math.max(1, L.ringTiers - 1)) * 0.60;
        const yTier = hFrac * L.beamH;
        const rCone = L.rBase * (1 - hFrac) + L.rTop * hFrac;
        for (let a = 0; a < 3; a++) {
            const tierArcGeo = makeShockwaveRingGeo(rCone * 0.86, rCone * 1.12, 0.08 * L.R, {
                arcDeg: 98, startDeg: a * 120 + t * 38, waveCount: 2
            });
            const tierArc = makeMesh(`vfx_pulse_tier_${t + 1}_arc_${a + 1}`, tierArcGeo, matGlyphMask, false);
            tierArc.position.set(0, yTier, 0);
            tierArc.userData.allowFloat = true;
            ringInnerPivot.add(tierArc);
            tierArcGeo.dispose();
        }
    }

    for (let b = 0; b < 3; b++) {
        const ang = (b / 3) * Math.PI * 2 + 0.35;
        const pTop = [Math.cos(ang) * L.rTop * 0.72, L.beamH * 0.96, Math.sin(ang) * L.rTop * 0.72];
        const pBot = [Math.cos(ang + 0.55) * L.rBase * 0.52, L.beamH * 0.18, Math.sin(ang + 0.55) * L.rBase * 0.52];
        const boltGeo = makeLightningBoltGeo(pTop, pBot, {
            segments: 8, jaggedness: 0.075 * L.R, radius: 0.018 * L.R, branches: 1, seed: 31 + b * 17
        });
        const boltMesh = makeMesh(`vfx_beam_filament_${b + 1}`, boltGeo, matCoreSolid, false);
        boltMesh.userData.allowFloat = true;
        ringInnerPivot.add(boltMesh);
        boltGeo.dispose();
    }

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.95 }
    }));

    const coreSpindleGeo = makeLatheProfile([
        [0, -L.rCore * 1.65],
        [L.rCore * 0.45, -L.rCore * 0.95],
        [L.rCore, 0],
        [L.rCore * 0.62, L.rCore * 0.95],
        [0, L.rCore * 1.55]
    ], 16);
    const shellPair = makeVolumetricShellPair('vfx_graviton_core', coreSpindleGeo, matCoreSolid, matHaloBlend, { coreScale: 0.70 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    markNamedPart(shellPair.coreMesh);
    floatPivot.add(shellPair.group);
    coreSpindleGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.048 * L.R, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`vfx_core_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * 0.34 * L.R, (m % 2 === 0 ? 0.22 : -0.22) * L.R, Math.sin(ma) * 0.34 * L.R);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    if (hasEmitterRing) {
        const emitterY = L.beamH + 0.01 * L.R;
        const emitterCollarGeo = makeLatheProfile([
            [0, emitterY + L.emitterH * 0.65],
            [L.rEmitter * 0.92, emitterY + L.emitterH * 0.65],
            [L.rEmitter * 1.06, emitterY + L.emitterH * 0.32],
            [L.rEmitter * 1.02, emitterY - L.emitterH * 0.10],
            [L.rTop * 0.92, emitterY - L.emitterH * 0.22],
            [L.rTop * 0.78, emitterY + L.emitterH * 0.08],
            [0, emitterY + L.emitterH * 0.12]
        ], 24);
        const emitterCollar = markNamedPart(makeMesh('vfx_emitter_collar', emitterCollarGeo, matEmitterMetal));
        emitterCollar.userData.allowFloat = true;
        animGroup.add(emitterCollar);
        emitterCollarGeo.dispose();

        const lensGeo = makeLatheProfile([
            [0, emitterY - L.emitterH * 0.14],
            [L.rTop * 0.72, emitterY - L.emitterH * 0.04],
            [L.rTop * 0.76, emitterY + L.emitterH * 0.08],
            [0, emitterY + L.emitterH * 0.08]
        ], 20);
        const emitterLens = markNamedPart(makeMesh('vfx_emitter_lens', lensGeo, matCoreSolid, false));
        emitterLens.userData.allowFloat = true;
        animGroup.add(emitterLens);
        lensGeo.dispose();

        const finGeo = makeRoundedBox(0.055 * L.R, L.emitterH * 0.78, 0.14 * L.R, 0.012 * L.R, { smoothness: 2.3 });
        const rivetGeo = new THREE.CylinderGeometry(0.016 * L.R, 0.016 * L.R, 0.022 * L.R, 8);
        for (let f = 0; f < 6; f++) {
            const fa = (f / 6) * Math.PI * 2;
            const fin = makeMesh(`vfx_emitter_fin_${f + 1}`, finGeo, matEmitterTrim);
            fin.position.set(Math.cos(fa) * L.rEmitter * 0.96, emitterY + L.emitterH * 0.24, Math.sin(fa) * L.rEmitter * 0.96);
            fin.rotation.set(0, -fa + Math.PI * 0.5, 0);
            fin.userData.allowFloat = true;
            animGroup.add(fin);

            const rivet = makeMesh(`vfx_emitter_rivet_${f + 1}`, rivetGeo, matEmitterTrim);
            rivet.position.set(Math.cos(fa + 0.52) * L.rEmitter * 0.78, emitterY + L.emitterH * 0.66, Math.sin(fa + 0.52) * L.rEmitter * 0.78);
            rivet.userData.allowFloat = true;
            animGroup.add(rivet);
        }
        finGeo.dispose();
        rivetGeo.dispose();
    }

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('emitter_top', animGroup, [0, L.beamH + (hasEmitterRing ? L.emitterH * 0.65 : 0), 0], [0, 0, 0], {
        provides: 'vfx_thruster', accepts: ['vfx_muzzle']
    });
    addAutoCollider(animGroup, { name: 'col_tractor_beam', type: 'capsule', parentNode: animGroup, layer: 'prop' });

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