// Asset: spiral_vortex_cone | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | glTF-Zero-Flicker Cel-MASK + Single-Halo Hybrid

export const meta = {
    id: 'spiral_vortex_cone',
    name: 'Spiral Vortex Cone',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_vfx', 'rotary_vortex', 'night_beacon'],
    sceneTags: ['vfx', 'vortex', 'spiral', 'cone', 'tornado', 'magic', 'combat'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tempest_cyan', options: ['tempest_cyan', 'solar_flare', 'emerald_gale', 'void_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        heightScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        ribbonCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasCrownBurst: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Tempest Vortex Cone', values: { colorway: 'tempest_cyan', accentColor: '', radius: 1.0, heightScale: 1.0, ribbonCount: 3, hasCrownBurst: true, nightMode: false } },
        compact_min: { label: 'Compact Gale Funnel', values: { colorway: 'emerald_gale', accentColor: '', radius: 0.75, heightScale: 0.8, ribbonCount: 2, hasCrownBurst: false, nightMode: false } },
        grand_max: { label: 'Grand Solar Maelstrom', values: { colorway: 'solar_flare', accentColor: '', radius: 1.35, heightScale: 1.3, ribbonCount: 4, hasCrownBurst: true, nightMode: false } },
        night_or_state: { label: 'Night Void Surge', values: { colorway: 'void_violet', accentColor: '#FF3B6B', radius: 1.05, heightScale: 1.1, ribbonCount: 3, hasCrownBurst: true, nightMode: true } },
        alt_silhouette: { label: 'Wide Cyclone Draft', values: { colorway: 'emerald_gale', accentColor: '#00E5FF', radius: 1.2, heightScale: 0.9, ribbonCount: 4, hasCrownBurst: false, nightMode: false } }
    },
    relatedAssets: ['golden_arcane_vortex_rune', 'arcane_shockwave_ring', 'storm_lightning_pillar', 'ember_whirlwind_spire'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeErodedVortexGeo, makeShockwaveRingGeo, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeLatheProfile,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tempest_cyan', 'solar_flare', 'emerald_gale', 'void_violet'], 'tempest_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const heightScale = clamp(options.heightScale, 0.8, 1.3, 1.0);
    const ribbonCount = clampInt(options.ribbonCount, 2, 4, 3);
    const hasCrownBurst = options.hasCrownBurst !== undefined ? Boolean(options.hasCrownBurst) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, heightScale, ribbonCount, hasCrownBurst, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        tempest_cyan: { ramp: ['#FFFFFF', '#99F6FF', '#0088FF', '#121848'], glow: '#00E5FF', stone: '#363E4D', metal: '#4B586B' },
        solar_flare: { ramp: ['#FFFFFF', '#FFE066', '#FF6B00', '#690814'], glow: '#FF9E2C', stone: '#4A3D36', metal: '#6E553E' },
        emerald_gale: { ramp: ['#F4FFF8', '#8FFFC1', '#14B86E', '#0B362C'], glow: '#2EF29D', stone: '#32423D', metal: '#465E57' },
        void_violet: { ramp: ['#FFF0FF', '#E08CFF', '#8A2BE2', '#1F0838'], glow: '#D55CFF', stone: '#342B40', metal: '#534566' }
    };
    const pal = PALETTES[colorway] || PALETTES.tempest_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rScale: radius,
        hScale: heightScale,
        rBase: radius * 0.22,
        rMid: radius * 0.52,
        rTop: radius * 0.92,
        rGround: radius * 0.86,
        coneH: radius * 1.92 * heightScale,
        coreY: radius * 0.86 * heightScale,
        crownY: radius * 1.66 * heightScale,
        ribbonCount,
        hasCrownBurst
    });

    const texOuterFlip = makeVfxFlipbookTexture('magic_swirl', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });
    const texInnerFlame = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texRibbonBand = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texGroundRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_vortex_backing', 'stone_mineral', {
        color: '#181D26', roughness: 0.90, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matBezel = makeMat('mat_vortex_bezel', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.82
    });
    const matDebris = makeMat('mat_vortex_debris', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.06, microTexture: true, microKind: 'stone'
    });
    const matOuterVortex = makeMat('mat_vortex_outer_mask', 'emissive_core', {
        color: '#FFFFFF', map: texOuterFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matInnerVortex = makeMat('mat_vortex_inner_mask', 'emissive_core', {
        color: '#FFFFFF', map: texInnerFlame, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.86,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.86, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matRibbonMask = makeMat('mat_vortex_ribbon_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRibbonBand, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGroundMask = makeMat('mat_vortex_ground_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGroundRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.24, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.70,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.70, nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_vortex_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.96,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.96, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_vortex_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.62,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.62, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const baseFps = (roleProfile.materialEffects && roleProfile.materialEffects.flipbookFps) || 18;
    registerMaterialEffect(matOuterVortex, { flipbookGrid: [4, 4], flipbookFps: baseFps, scrollUV: [0.18, -1.35], pulseHz: 1.8, pulseAmpRange: [0.75, 1.30] });
    registerMaterialEffect(matInnerVortex, { scrollUV: [-0.45, -1.85], pulseHz: 2.2, pulseAmpRange: [0.80, 1.35] });
    registerMaterialEffect(matRibbonMask, { scrollUV: [0.65, -1.10], pulseHz: 1.6, pulseAmpRange: [0.75, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tempest_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vortex_debris) matByName.mat_vortex_debris.color.set(p.stone);
        if (matByName.mat_vortex_bezel) matByName.mat_vortex_bezel.color.set(p.metal);
        if (matByName.mat_vortex_halo_blend) matByName.mat_vortex_halo_blend.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_vortex_outer_mask', 0.72, 1.45],
            ['mat_vortex_inner_mask', 0.86, 1.65],
            ['mat_vortex_ribbon_mask', 0.80, 1.55],
            ['mat_vortex_ground_mask', 0.70, 1.40],
            ['mat_vortex_core_solid', 0.96, 1.85],
            ['mat_vortex_halo_blend', 0.62, 1.30]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // Daylight dark-backing ground crater & brushed metallic collar
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rGround * 1.06, 0],
        [L.rGround * 1.02, 0.018],
        [L.rGround * 0.78, 0.022],
        [L.rBase * 1.05, 0.014],
        [0, 0.010]
    ], 24);
    const backingMesh = markNamedPart(makeMesh('vfx_ground_backing_base', backingGeo, matBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    const bezelGeo = makeLatheProfile([
        [0, 0.008],
        [L.rBase * 1.38, 0.008],
        [L.rBase * 1.48, 0.028],
        [L.rBase * 1.24, 0.056],
        [L.rBase * 0.92, 0.048],
        [0, 0.022]
    ], 20);
    const bezelMesh = markNamedPart(makeMesh('vfx_ground_bezel_collar', bezelGeo, matBezel));
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    // Primary rotary pivots (zeroed rest pose)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.028, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.048, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -44, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 1.1 }
    }));

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.95 }
    }));

    // Ground spiral rune disc (MASK cutout)
    const groundDiscGeo = new THREE.RingGeometry(L.rBase * 0.85, L.rGround * 0.98, 28);
    groundDiscGeo.rotateX(-Math.PI * 0.5);
    const groundDisc = makeMesh('vfx_ground_spiral_disc', groundDiscGeo, matGroundMask, false);
    groundDisc.userData.allowFloat = true;
    ringOuterPivot.add(groundDisc);
    groundDiscGeo.dispose();

    // Dual counter-twisting eroded vortex cones (glTF MASK zero-flicker)
    const outerConeGeo = makeErodedVortexGeo(L.rBase * 1.05, L.rTop, L.coneH, {
        radialSeg: 24, heightSeg: 10, twistTurns: 1.65, waistPinch: 0.16, vfxFadeEnds: true
    });
    const outerCone = markNamedPart(makeMesh('vfx_outer_vortex_cone', outerConeGeo, matOuterVortex, false));
    outerCone.userData.allowFloat = true;
    ringOuterPivot.add(outerCone);
    outerConeGeo.dispose();

    const innerConeGeo = makeErodedVortexGeo(L.rBase * 0.56, L.rTop * 0.58, L.coneH * 0.92, {
        radialSeg: 20, heightSeg: 8, twistTurns: -2.1, waistPinch: 0.10, vfxFadeEnds: true
    });
    const innerCone = markNamedPart(makeMesh('vfx_inner_vortex_core', innerConeGeo, matInnerVortex, false));
    innerCone.userData.allowFloat = true;
    ringInnerPivot.add(innerCone);
    innerConeGeo.dispose();

    // Sector-split base shockwave arcs (3 independent arcs for clean camera sorting)
    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rBase * 1.45, L.rGround * 0.92, 0.16 * L.rScale, {
            radialSeg: 14, ringSeg: 4, waveCount: 3, waveAmp: 0.025 * L.rScale,
            arcDeg: 102, startDeg: a * 120, vfxFadeEnds: true
        });
        const arcMesh = makeMesh(`vfx_base_shockwave_${a + 1}`, arcGeo, matRibbonMask, false);
        arcMesh.position.set(0, 0.05, 0);
        arcMesh.userData.allowFloat = true;
        ringOuterPivot.add(arcMesh);
        arcGeo.dispose();
    }

    // 3D spiraling ribbon streams ascending along the cone profile
    for (let r = 0; r < L.ribbonCount; r++) {
        const startAng = (r / L.ribbonCount) * Math.PI * 2;
        const pts = [];
        const radii = [];
        const samples = 14;
        for (let s = 0; s <= samples; s++) {
            const t = s / samples;
            const ang = startAng + t * Math.PI * 3.1;
            const coneR = L.rBase * 1.15 + (L.rTop * 1.08 - L.rBase * 1.15) * Math.pow(t, 0.88);
            const y = 0.08 + t * (L.coneH * 0.94);
            pts.push([Math.cos(ang) * coneR, y, Math.sin(ang) * coneR]);
            const taper = Math.sin(t * Math.PI);
            radii.push((0.022 + 0.052 * taper) * L.rScale);
        }
        const ribGeo = makeTaperedTube(pts, radii, 24, 6, {
            profile: 'ribbon', aspect: 2.2, vfxFadeEnds: true, normalHint: [0, 1, 0]
        });
        const ribMesh = makeMesh(`vfx_spiral_ribbon_${r + 1}`, ribGeo, matRibbonMask, false);
        ribMesh.userData.allowFloat = true;
        ringInnerPivot.add(ribMesh);
        ribGeo.dispose();
    }

    // Orbiting sculpted stone debris shards caught in the updraft
    const debrisCount = L.ribbonCount * 2;
    const shardBaseGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.085 * L.rScale, 0)));
    for (let i = 0; i < debrisCount; i++) {
        const t = 0.16 + (i / debrisCount) * 0.72;
        const ang = (i / debrisCount) * Math.PI * 2 + 0.42;
        const orbitR = L.rBase * 1.35 + (L.rTop * 1.14 - L.rBase * 1.35) * t;
        const sh = makeMesh(`vfx_debris_shard_${i + 1}`, shardBaseGeo, matDebris);
        const sScale = 0.72 + (i % 3) * 0.22;
        sh.scale.set(sScale * 1.15, sScale * 0.85, sScale);
        sh.position.set(Math.cos(ang) * orbitR, 0.14 + t * (L.coneH * 0.84), Math.sin(ang) * orbitR);
        sh.rotation.set(0.35 + rand() * 0.6, ang + 0.5, 0.22 + rand() * 0.5);
        sh.userData.allowFloat = true;
        ringOuterPivot.add(sh);
    }
    shardBaseGeo.dispose();

    // Central levitating vortex eye (single BLEND halo cap via makeVolumetricShellPair)
    const eyeGeo = makeFaceted(new THREE.IcosahedronGeometry(0.20 * L.rScale, 1));
    const eyePair = makeVolumetricShellPair('vfx_vortex_eye_core', eyeGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    eyePair.coreMesh.userData.allowFloat = true;
    eyePair.haloMesh.userData.allowFloat = true;
    floatPivot.add(eyePair.group);
    eyeGeo.dispose();

    // Orbiting crystalline spark motes around the central eye
    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.048 * L.rScale, 0));
    for (let m = 0; m < 2; m++) {
        const ma = m * Math.PI + 0.6;
        const mote = makeMesh(`vfx_eye_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * 0.32 * L.rScale, (m === 0 ? 0.16 : -0.14) * L.rScale, Math.sin(ma) * 0.32 * L.rScale);
        mote.rotation.set(0.4, ma, 0.3);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    // Optional upper crown burst shockwave arcs & crest energy shards
    if (L.hasCrownBurst) {
        for (let c = 0; c < 3; c++) {
            const crownArcGeo = makeShockwaveRingGeo(L.rTop * 0.78, L.rTop * 1.16, 0.20 * L.rScale, {
                radialSeg: 14, ringSeg: 4, waveCount: 3, waveAmp: 0.03 * L.rScale,
                arcDeg: 96, startDeg: c * 120 + 25, vfxFadeEnds: true
            });
            const crownArc = makeMesh(`vfx_crown_burst_arc_${c + 1}`, crownArcGeo, matOuterVortex, false);
            crownArc.position.set(0, L.crownY, 0);
            crownArc.userData.allowFloat = true;
            ringOuterPivot.add(crownArc);
            crownArcGeo.dispose();
        }

        const crestGeo = makeFaceted(new THREE.OctahedronGeometry(0.062 * L.rScale, 0));
        for (let k = 0; k < 4; k++) {
            const ka = (k / 4) * Math.PI * 2 + 0.25;
            const crest = makeMesh(`vfx_crest_spark_${k + 1}`, crestGeo, matCoreSolid, false);
            crest.scale.set(0.75, 1.65, 0.75);
            crest.position.set(Math.cos(ka) * L.rTop * 0.88, (L.crownY - L.coreY) + (k % 2 === 0 ? 0.12 : -0.06) * L.rScale, Math.sin(ka) * L.rTop * 0.88);
            crest.rotation.set(0.25, ka, -0.32);
            crest.userData.allowFloat = true;
            floatPivot.add(crest);
        }
        crestGeo.dispose();
    }

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('vfx_crown', animGroup, [0, L.crownY, 0], [0, 0, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_vfx_bounds', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'prop' });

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