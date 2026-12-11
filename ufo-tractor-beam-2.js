// Asset: ufo_tractor_beam | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | Pivot: bottom-center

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
    affordances: ['ground_vfx', 'rotary_rune', 'night_beacon'],
    sceneTags: ['vfx', 'ufo', 'beam', 'scifi', 'tractor_beam', 'alien', 'space'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alien_emerald', options: ['alien_emerald', 'abduction_cyan', 'plasma_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        beamHeight: { type: 'number', group: 'proportion', default: 2.1, min: 1.6, max: 2.6, step: 0.25 },
        debrisCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasTractorArcs: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Alien Abduction Beam', values: { colorway: 'alien_emerald', accentColor: '', radius: 1.0, beamHeight: 2.1, debrisCount: 6, hasTractorArcs: true, nightMode: false } },
        compact_min: { label: 'Compact Scan Beam', values: { colorway: 'abduction_cyan', accentColor: '', radius: 0.75, beamHeight: 1.6, debrisCount: 4, hasTractorArcs: false, nightMode: false } },
        grand_max: { label: 'Grand Plasma Tractor', values: { colorway: 'plasma_violet', accentColor: '', radius: 1.35, beamHeight: 2.6, debrisCount: 8, hasTractorArcs: true, nightMode: false } },
        night_or_state: { label: 'Night Overdrive Surge', values: { colorway: 'alien_emerald', accentColor: '#39FF88', radius: 1.05, beamHeight: 2.1, debrisCount: 6, hasTractorArcs: true, nightMode: true } },
        alt_silhouette: { label: 'Wide Cyan Harvester', values: { colorway: 'abduction_cyan', accentColor: '#00E5FF', radius: 1.2, beamHeight: 1.85, debrisCount: 8, hasTractorArcs: false, nightMode: false } }
    },
    relatedAssets: ['alien_scout_saucer', 'scifi_abduction_cow', 'alien_crop_circle_rune', 'plasma_teleporter_pad'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, mountPivotAtLocal,
        makeLatheProfile, makeRoundedBox, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeLightningBoltGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alien_emerald', 'abduction_cyan', 'plasma_violet'], 'alien_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const beamHeight = clamp(options.beamHeight, 1.6, 2.6, 2.1);
    const debrisCount = clampInt(options.debrisCount, 4, 8, 6);
    const hasTractorArcs = options.hasTractorArcs !== undefined ? Boolean(options.hasTractorArcs) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, beamHeight, debrisCount, hasTractorArcs, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        alien_emerald: {
            ramp: ['#FFFFFF', '#A8FFCE', '#1CE87A', '#073B26'],
            glow: '#39FF88',
            hull: '#B8C4D0',
            hullDark: '#3A414A',
            debris: '#5A636E'
        },
        abduction_cyan: {
            ramp: ['#FFFFFF', '#A6F6FF', '#00B8FF', '#0A254D'],
            glow: '#00E5FF',
            hull: '#C4D0DC',
            hullDark: '#343D48',
            debris: '#586170'
        },
        plasma_violet: {
            ramp: ['#FFF2FF', '#F2A6FF', '#B833FF', '#2C0A4A'],
            glow: '#E040FB',
            hull: '#B6BFD0',
            hullDark: '#363244',
            debris: '#544D63'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.alien_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rBase: radius,
        rGround: radius * 0.98,
        rTop: radius * 0.44,
        rEmitter: radius * 0.56,
        beamH: beamHeight,
        emitterH: radius * 0.18,
        coreY: beamHeight * 0.44,
        rCore: radius * 0.21,
        rDebris: radius * 0.11,
        debrisCount,
        hasTractorArcs
    });

    const texBeam = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texScanRing = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texPulseFlip = makeVfxFlipbookTexture('shockwave_pulse', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });
    const texArc = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_vfx_backing', 'stone_mineral', {
        color: '#171C24', roughness: 0.90, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matDebris = makeMat('mat_vfx_debris', 'stone_mineral', {
        color: pal.debris, roughness: 0.86, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matMetalDark = makeMat('mat_vfx_metal_dark', 'metal_hardware', {
        color: pal.hullDark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82, microTexture: true, microKind: 'panel_lines'
    });
    const matMetalBright = makeMat('mat_vfx_metal_bright', 'metal_hardware', {
        color: pal.hull, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal'
    });
    const matBeamMask = makeMat('mat_vfx_beam_mask', 'emissive_core', {
        color: '#FFFFFF', map: texBeam, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matScanMask = makeMat('mat_vfx_scan_mask', 'emissive_core', {
        color: '#FFFFFF', map: texScanRing, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matPulseMask = makeMat('mat_vfx_pulse_mask', 'emissive_core', {
        color: '#FFFFFF', map: texPulseFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.82,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.82, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matArcMask = makeMat('mat_vfx_arc_mask', 'emissive_core', {
        color: '#FFFFFF', map: texArc, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_vfx_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.92,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.92, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_vfx_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.62,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.62, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matReticleDecal = makeCanvasDecal('mat_vfx_reticle_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = 5;
        ctx.setLineDash([18, 12]);
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.31, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.lineWidth = 6;
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * w * 0.16, cy + Math.sin(a) * w * 0.16);
            ctx.lineTo(cx + Math.cos(a) * w * 0.44, cy + Math.sin(a) * w * 0.44);
            ctx.stroke();
        }

        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 4;
        ctx.beginPath();
        for (let i = 0; i <= 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI / 6;
            const px = cx + Math.cos(a) * w * 0.21;
            const py = cy + Math.sin(a) * w * 0.21;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, alphaTest: 0.35, roughness: 0.25, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerMaterialEffect(matBeamMask, { scrollUV: [0.18, 1.35], pulseHz: roleProfile.materialEffects.pulseHz || 1.5, pulseAmpRange: [0.75, 1.30] });
    registerMaterialEffect(matPulseMask, { flipbookGrid: [4, 4], flipbookFps: roleProfile.materialEffects.flipbookFps || 16, pulseHz: 1.8, pulseAmpRange: [0.72, 1.35] });
    registerMaterialEffect(matArcMask, { scrollUV: [0, 2.2], pulseHz: 2.4, pulseAmpRange: [0.65, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alien_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vfx_debris) matByName.mat_vfx_debris.color.set(p.debris);
        if (matByName.mat_vfx_metal_dark) matByName.mat_vfx_metal_dark.color.set(p.hullDark);
        if (matByName.mat_vfx_metal_bright) matByName.mat_vfx_metal_bright.color.set(p.hull);
        if (matByName.mat_vfx_halo_blend) matByName.mat_vfx_halo_blend.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_vfx_beam_mask', 0.72, 1.50],
            ['mat_vfx_scan_mask', 0.80, 1.55],
            ['mat_vfx_pulse_mask', 0.82, 1.60],
            ['mat_vfx_arc_mask', 0.85, 1.65],
            ['mat_vfx_core_solid', 0.92, 1.75],
            ['mat_vfx_halo_blend', 0.62, 1.30],
            ['mat_vfx_reticle_decal', 0.72, 1.45]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // Ground dark-backing scorch pad for daylight/snow readability
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rGround * 1.06, 0],
        [L.rGround * 1.06, 0.010],
        [L.rGround * 0.98, 0.020],
        [L.rGround * 0.55, 0.020],
        [0, 0.016]
    ], 28);
    const backing = markNamedPart(makeMesh('vfx_ground_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    const reticleD = L.rGround * 1.68;
    mountSurfaceDecal('vfx_ground_reticle_decal', backing, matReticleDecal, [reticleD, reticleD], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // Outer counter-rotating ground scan ring & levitating debris column
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.028, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const scanRingGeo = new THREE.RingGeometry(L.rGround * 0.68, L.rGround * 0.96, 32);
    scanRingGeo.rotateX(-Math.PI * 0.5);
    const scanRing = makeMesh('vfx_ground_scan_ring', scanRingGeo, matScanMask, false);
    scanRing.userData.allowFloat = true;
    ringOuterPivot.add(scanRing);
    scanRingGeo.dispose();

    const debrisGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(L.rDebris, 0)));
    for (let i = 0; i < L.debrisCount; i++) {
        const t = (i + 0.5) / L.debrisCount;
        const ang = i * ((Math.PI * 2) / L.debrisCount) + (rand() - 0.5) * 0.22;
        const yPos = L.beamH * (0.14 + t * 0.68);
        const coneR = L.rGround * (1 - t * 0.52) * 0.72;
        const chunk = makeMesh(`vfx_debris_rock_${i + 1}`, debrisGeo, matDebris);
        chunk.position.set(Math.cos(ang) * coneR, yPos, Math.sin(ang) * coneR);
        chunk.rotation.set(0.35 + i * 0.6, ang + 0.4, 0.25 + (i % 3) * 0.45);
        const sFactor = 0.78 + (i % 3) * 0.18;
        chunk.scale.set(sFactor, sFactor * 0.78, sFactor * 1.12);
        chunk.userData.allowFloat = true;
        ringOuterPivot.add(chunk);
    }
    debrisGeo.dispose();

    // Inner counter-rotating tractor funnel & tiered shockwave pulse arcs
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.04, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.85 }
    }));

    const funnelGeo = makeErodedVortexGeo(L.rGround * 0.88, L.rTop * 0.86, L.beamH - 0.08, {
        radialSeg: 24, heightSeg: 10, twistTurns: 0.85, waistPinch: 0.06
    });
    const funnelMesh = markNamedPart(makeMesh('vfx_beam_funnel_outer', funnelGeo, matBeamMask, false));
    funnelMesh.userData.allowFloat = true;
    ringInnerPivot.add(funnelMesh);
    funnelGeo.dispose();

    const pulseTiers = [
        { yFrac: 0.26, rFactor: 0.76, h: 0.14, degOffset: 0 },
        { yFrac: 0.66, rFactor: 0.54, h: 0.12, degOffset: 45 }
    ];
    for (let tIdx = 0; tIdx < pulseTiers.length; tIdx++) {
        const tier = pulseTiers[tIdx];
        const rMid = L.rGround * tier.rFactor;
        for (let a = 0; a < 3; a++) {
            const arcGeo = makeShockwaveRingGeo(rMid * 0.84, rMid * 1.06, tier.h, {
                arcDeg: 104, startDeg: a * 120 + tier.degOffset, waveCount: 3, waveAmp: 0.03
            });
            const arcM = makeMesh(`vfx_pulse_arc_${tIdx * 3 + a + 1}`, arcGeo, matPulseMask, false);
            arcM.position.set(0, L.beamH * tier.yFrac, 0);
            arcM.userData.allowFloat = true;
            ringInnerPivot.add(arcM);
            arcGeo.dispose();
        }
    }

    // Overhead UFO emitter iris assembly
    const emitterPivot = markNamedPart(mountPivotAtLocal('emitter_ring_pivot', animGroup, [0, L.beamH, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.02, bobHz: 0.7 }
    }));

    const emitterHullGeo = makeLatheProfile([
        [0, -L.emitterH * 0.18],
        [L.rTop * 0.82, -L.emitterH * 0.18],
        [L.rEmitter * 0.96, -L.emitterH * 0.08],
        [L.rEmitter * 1.04, L.emitterH * 0.18],
        [L.rEmitter * 0.92, L.emitterH * 0.44],
        [L.rTop * 0.58, L.emitterH * 0.56],
        [0, L.emitterH * 0.56]
    ], 28);
    const emitterHull = markNamedPart(makeMesh('vfx_emitter_hull', emitterHullGeo, matMetalBright));
    emitterHull.userData.allowFloat = true;
    emitterPivot.add(emitterHull);
    emitterHullGeo.dispose();

    const irisTrimGeo = makeLatheProfile([
        [L.rTop * 0.62, -L.emitterH * 0.24],
        [L.rTop * 0.92, -L.emitterH * 0.24],
        [L.rTop * 0.96, -L.emitterH * 0.10],
        [L.rTop * 0.66, -L.emitterH * 0.10],
        [L.rTop * 0.62, -L.emitterH * 0.24]
    ], 24);
    const irisTrim = makeMesh('vfx_emitter_iris_trim', irisTrimGeo, matMetalDark);
    irisTrim.userData.allowFloat = true;
    emitterPivot.add(irisTrim);
    irisTrimGeo.dispose();

    const finGeo = makeRoundedBox(L.rBase * 0.085, L.emitterH * 0.58, L.rBase * 0.19, L.rBase * 0.02, { segments: 2, smoothness: 2.3 });
    for (let f = 0; f < 6; f++) {
        const fa = (f / 6) * Math.PI * 2;
        const fin = makeMesh(`vfx_emitter_fin_${f + 1}`, finGeo, matMetalDark);
        fin.position.set(Math.sin(fa) * L.rEmitter * 0.94, L.emitterH * 0.10, Math.cos(fa) * L.rEmitter * 0.94);
        fin.rotation.set(0, fa, 0);
        fin.userData.allowFloat = true;
        emitterPivot.add(fin);
    }
    finGeo.dispose();

    // Central levitating anti-gravity core & single BLEND outer halo
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0.07, bobHz: 0.9 }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const coreGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1));
    const corePair = makeVolumetricShellPair('vfx_gravity_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(corePair.group);
    coreGeo.dispose();

    // Tilted asymmetric containment ring around the gravity core
    const ringPts = [];
    const ringSegs = 20;
    const rRing = L.rCore * 1.62;
    for (let k = 0; k < ringSegs; k++) {
        const ka = (k / ringSegs) * Math.PI * 2;
        ringPts.push([Math.cos(ka) * rRing, Math.sin(ka) * rRing * 0.28, Math.sin(ka) * rRing]);
    }
    const ringTubeGeo = makeTaperedTube(ringPts, L.rBase * 0.022, 24, 8, { closed: true, profile: 'round' });
    const containmentRing = markNamedPart(makeMesh('vfx_containment_ring', ringTubeGeo, matMetalBright));
    containmentRing.rotation.set(0.32, 0.2, -0.24);
    containmentRing.userData.allowFloat = true;
    floatPivot.add(containmentRing);
    ringTubeGeo.dispose();

    const prismGeo = makeFaceted(new THREE.OctahedronGeometry(L.rBase * 0.055, 0));
    for (let p = 0; p < 3; p++) {
        const pa = (p / 3) * Math.PI * 2 + 0.4;
        const prism = makeMesh(`vfx_core_prism_${p + 1}`, prismGeo, matCoreSolid, false);
        prism.position.set(Math.cos(pa) * L.rCore * 1.95, (p === 1 ? 0.14 : -0.10) * L.rBase, Math.sin(pa) * L.rCore * 1.95);
        prism.userData.allowFloat = true;
        floatPivot.add(prism);
    }
    prismGeo.dispose();

    // Optional branched 3D tractor energy arcs connecting emitter to ground ring
    if (L.hasTractorArcs) {
        for (let b = 0; b < 3; b++) {
            const ba = (b / 3) * Math.PI * 2 + 0.3;
            const pTop = [Math.cos(ba) * L.rTop * 0.72, L.beamH - L.emitterH * 0.16, Math.sin(ba) * L.rTop * 0.72];
            const pBot = [Math.cos(ba + 0.45) * L.rGround * 0.78, 0.08, Math.sin(ba + 0.45) * L.rGround * 0.78];
            const boltGeo = makeLightningBoltGeo(pTop, pBot, {
                segments: 9, jaggedness: 0.11 * L.rBase, radius: 0.018 * L.rBase, branches: 1, seed: 41 + b * 17
            });
            const boltMesh = makeMesh(`vfx_tractor_arc_${b + 1}`, boltGeo, matArcMask, false);
            boltMesh.userData.allowFloat = true;
            ringInnerPivot.add(boltMesh);
            boltGeo.dispose();
        }
    }

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('emitter_mount', animGroup, [0, L.beamH + L.emitterH * 0.56, 0], [0, 0, 0], { accepts: ['vfx_thruster'] });
    addAutoCollider(animGroup, { name: 'col_ufo_beam_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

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