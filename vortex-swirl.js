// Asset: vortex_swirl | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | Zero-Sort-Flicker MASK + Single-Halo Hybrid

export const meta = {
    id: 'vortex_swirl',
    name: 'Elemental Vortex Swirl',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_vortex', 'combat_burst', 'night_beacon'],
    sceneTags: ['vfx', 'vortex', 'swirl', 'cyclone', 'magic', 'combat', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arcane_cyclone', options: ['arcane_cyclone', 'tempest_emerald', 'inferno_maelstrom', 'void_nebula'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        vortexHeight: { type: 'number', group: 'proportion', default: 1.85, min: 1.35, max: 2.35, step: 0.25 },
        debrisCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 10, step: 2 },
        hasLightningArcs: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Arcane Cyclone', values: { colorway: 'arcane_cyclone', accentColor: '', radius: 1.0, vortexHeight: 1.85, debrisCount: 6, hasLightningArcs: true, nightMode: false } },
        compact_min: { label: 'Compact Gale Swirl', values: { colorway: 'tempest_emerald', accentColor: '', radius: 0.75, vortexHeight: 1.35, debrisCount: 4, hasLightningArcs: false, nightMode: false } },
        grand_max: { label: 'Inferno Maelstrom', values: { colorway: 'inferno_maelstrom', accentColor: '', radius: 1.35, vortexHeight: 2.35, debrisCount: 10, hasLightningArcs: true, nightMode: false } },
        night_or_state: { label: 'Night Void Surge', values: { colorway: 'void_nebula', accentColor: '#00E5FF', radius: 1.05, vortexHeight: 1.95, debrisCount: 8, hasLightningArcs: true, nightMode: true } },
        alt_silhouette: { label: 'Wide Tempest Funnel', values: { colorway: 'tempest_emerald', accentColor: '#56FF9E', radius: 1.20, vortexHeight: 1.60, debrisCount: 8, hasLightningArcs: false, nightMode: false } }
    },
    relatedAssets: ['shockwave_impact_ring', 'arcane_lightning_pillar', 'elemental_slash_arc', 'summoning_rune_circle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeLightningBoltGeo, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeLatheProfile,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arcane_cyclone', 'tempest_emerald', 'inferno_maelstrom', 'void_nebula'], 'arcane_cyclone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const vortexHeight = clamp(options.vortexHeight, 1.35, 2.35, 1.85);
    const debrisCount = clampInt(options.debrisCount, 4, 10, 6);
    const hasLightningArcs = options.hasLightningArcs !== undefined ? Boolean(options.hasLightningArcs) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, vortexHeight, debrisCount, hasLightningArcs, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        arcane_cyclone: { ramp: ['#FFFFFF', '#99F6FF', '#0077FF', '#1A0B4E'], glow: '#00E5FF', stone: '#363E4D', metal: '#2E3542' },
        tempest_emerald: { ramp: ['#F5FFF8', '#80FFCC', '#16B87A', '#0B3328'], glow: '#38F2A8', stone: '#35453E', metal: '#293833' },
        inferno_maelstrom: { ramp: ['#FFFFFF', '#FFE066', '#FF5500', '#590012'], glow: '#FF8C24', stone: '#453532', metal: '#382B2B' },
        void_nebula: { ramp: ['#FFF0FF', '#D180FF', '#7B2CBF', '#1E0836'], glow: '#C74BFF', stone: '#382E47', metal: '#2A2238' }
    };
    const pal = PALETTES[colorway] || PALETTES.arcane_cyclone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rScale: radius,
        rOuter: radius * 0.96,
        rInner: radius * 0.52,
        rVortexBot: radius * 0.24,
        rVortexTop: radius * 0.82,
        rCrown: radius * 0.86,
        rCore: radius * 0.20,
        vortexH: vortexHeight,
        coreY: vortexHeight * 0.52,
        crownY: vortexHeight * 0.88,
        debrisCount,
        hasLightningArcs
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texFlame = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texRibbon = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texFlipbook = makeVfxFlipbookTexture('magic_swirl', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_vfx_backing', 'stone_mineral', { color: '#161B24', roughness: 0.90, metalness: 0.04 });
    const matStone = makeMat('mat_vfx_stone', 'stone_mineral', { color: pal.stone, roughness: 0.84, metalness: 0.06, microTexture: true, microKind: 'stone' });
    const matMetal = makeMat('mat_vfx_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86 });

    const matRuneMask = makeMat('mat_vfx_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_vfx_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texFlame, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0, vfxVertexFade: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matFlipbookMask = makeMat('mat_vfx_flipbook_mask', 'emissive_core', {
        color: '#FFFFFF', map: texFlipbook, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0, vfxVertexFade: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.68,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.68, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matShockMask = makeMat('mat_vfx_shock_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0, vfxVertexFade: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.74,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.74, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matRibbonMask = makeMat('mat_vfx_ribbon_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRibbon, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0, vfxVertexFade: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_vfx_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_vfx_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.62,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.62, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const fxPulse = roleProfile.materialEffects?.pulseHz || 1.6;
    const fxFps = roleProfile.materialEffects?.flipbookFps || 18;
    registerMaterialEffect(matRuneMask, { pulseHz: 1.2, pulseAmpRange: [0.80, 1.25] });
    registerMaterialEffect(matVortexMask, { scrollUV: [0.35, -1.65], pulseHz: fxPulse, pulseAmpRange: [0.75, 1.35] });
    registerMaterialEffect(matFlipbookMask, { flipbookGrid: [4, 4], flipbookFps: fxFps, pulseHz: 1.5, pulseAmpRange: [0.80, 1.30] });
    registerMaterialEffect(matShockMask, { scrollUV: [0.45, 0], pulseHz: 1.5, pulseAmpRange: [0.78, 1.28] });
    registerMaterialEffect(matRibbonMask, { scrollUV: [0.60, -2.0], pulseHz: 2.0, pulseAmpRange: [0.72, 1.32] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arcane_cyclone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vfx_stone) matByName.mat_vfx_stone.color.set(p.stone);
        if (matByName.mat_vfx_metal) matByName.mat_vfx_metal.color.set(p.metal);
        if (matByName.mat_vfx_halo_blend) matByName.mat_vfx_halo_blend.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_vfx_rune_mask', 0.80, 1.55],
            ['mat_vfx_vortex_mask', 0.72, 1.50],
            ['mat_vfx_flipbook_mask', 0.68, 1.45],
            ['mat_vfx_shock_mask', 0.74, 1.50],
            ['mat_vfx_ribbon_mask', 0.78, 1.55],
            ['mat_vfx_core_solid', 0.95, 1.80],
            ['mat_vfx_halo_blend', 0.62, 1.30]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rOuter * 1.06, 0],
        [L.rOuter * 1.06, 0.014],
        [L.rOuter * 0.94, 0.020],
        [L.rInner * 0.55, 0.012],
        [0, 0.008]
    ], 24);
    const backingMesh = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    const bezelGeo = makeLatheProfile([
        [L.rOuter * 0.88, 0.008],
        [L.rOuter * 1.02, 0.008],
        [L.rOuter * 1.04, 0.028],
        [L.rOuter * 0.98, 0.044],
        [L.rOuter * 0.90, 0.036],
        [L.rOuter * 0.88, 0.008]
    ], 24);
    const bezelMesh = markNamedPart(makeMesh('vfx_base_bezel', bezelGeo, matMetal));
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.028, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const groundDiscGeo = new THREE.RingGeometry(L.rVortexBot * 0.72, L.rOuter * 0.92, 28);
    groundDiscGeo.rotateX(-Math.PI * 0.5);
    const groundDisc = makeMesh('vfx_ground_spiral_disc', groundDiscGeo, matRuneMask, false);
    groundDisc.userData.allowFloat = true;
    ringOuterPivot.add(groundDisc);
    groundDiscGeo.dispose();

    for (let a = 0; a < 3; a++) {
        const gustGeo = makeShockwaveRingGeo(L.rInner * 0.88, L.rOuter * 0.94, 0.14 * L.rScale, {
            radialSeg: 18, ringSeg: 4, waveCount: 3, waveAmp: 0.04 * L.rScale, arcDeg: 102, startDeg: a * 120, vfxFadeEnds: true
        });
        const gustMesh = makeMesh(`vfx_base_gust_arc_${a + 1}`, gustGeo, matShockMask, false);
        gustMesh.position.set(0, 0.03, 0);
        gustMesh.userData.allowFloat = true;
        ringOuterPivot.add(gustMesh);
        gustGeo.dispose();
    }

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.095 * L.rScale, 0)));
    for (let i = 0; i < L.debrisCount; i++) {
        const t = (i + 0.5) / L.debrisCount;
        const ang = i * ((Math.PI * 2) / L.debrisCount) + t * 1.4;
        const orbitR = L.rVortexBot * 1.35 + (L.rOuter * 0.88 - L.rVortexBot * 1.35) * t;
        const yPos = 0.16 + t * (L.vortexH * 0.78);
        const shard = makeMesh(`vfx_debris_shard_${i + 1}`, shardGeo, matStone);
        shard.position.set(Math.cos(ang) * orbitR, yPos, Math.sin(ang) * orbitR);
        shard.rotation.set(0.2 + rand() * 0.6, ang, 0.15 + rand() * 0.5);
        const sx = 0.75 + (i % 3) * 0.22;
        const sy = 1.20 + (i % 2) * 0.35;
        shard.scale.set(sx, sy, sx * 0.82);
        shard.userData.allowFloat = true;
        ringOuterPivot.add(shard);
    }
    shardGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, 0.045, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -(roleProfile.idleMotion?.spinRpm || 36), spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const innerFunnelGeo = makeErodedVortexGeo(L.rVortexBot, L.rVortexTop, L.vortexH, {
        radialSeg: 24, heightSeg: 10, twistTurns: 1.55, waistPinch: 0.32, vfxFadeEnds: true
    });
    const innerFunnel = markNamedPart(makeMesh('vfx_inner_vortex_funnel', innerFunnelGeo, matVortexMask, false));
    innerFunnel.userData.allowFloat = true;
    rotorPivot.add(innerFunnel);
    innerFunnelGeo.dispose();

    const outerFunnelGeo = makeErodedVortexGeo(L.rVortexBot * 1.48, L.rVortexTop * 1.15, L.vortexH * 0.76, {
        radialSeg: 20, heightSeg: 8, twistTurns: 1.15, waistPinch: 0.22, vfxFadeEnds: true
    });
    const outerFunnel = markNamedPart(makeMesh('vfx_outer_flipbook_funnel', outerFunnelGeo, matFlipbookMask, false));
    outerFunnel.position.set(0, L.vortexH * 0.08, 0);
    outerFunnel.userData.allowFloat = true;
    rotorPivot.add(outerFunnel);
    outerFunnelGeo.dispose();

    for (let r = 0; r < 4; r++) {
        const basePhase = (r / 4) * Math.PI * 2;
        const pts = [];
        const radii = [];
        const steps = 10;
        for (let s = 0; s <= steps; s++) {
            const u = s / steps;
            const ang = basePhase + u * Math.PI * 2.6;
            const rad = L.rVortexBot * 1.32 + (L.rVortexTop * 1.06 - L.rVortexBot * 1.32) * Math.pow(u, 0.85);
            const y = 0.06 + u * (L.vortexH * 0.92);
            pts.push([Math.cos(ang) * rad, y, Math.sin(ang) * rad]);
            const taper = Math.sin(u * Math.PI);
            radii.push((0.024 + 0.055 * taper) * L.rScale);
        }
        const ribGeo = makeTaperedTube(pts, radii, 18, 6, {
            profile: 'ribbon', aspect: 0.24, openEnded: true, vfxFadeEnds: true
        });
        const ribMesh = makeMesh(`vfx_spiral_ribbon_${r + 1}`, ribGeo, matRibbonMask, false);
        ribMesh.userData.allowFloat = true;
        rotorPivot.add(ribMesh);
        ribGeo.dispose();
    }

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.crownY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0.05, bobHz: 0.9 }
    }));

    for (let c = 0; c < 3; c++) {
        const crownArcGeo = makeShockwaveRingGeo(L.rCrown * 0.66, L.rCrown * 1.06, 0.16 * L.rScale, {
            radialSeg: 18, ringSeg: 4, waveCount: 3, waveAmp: 0.045 * L.rScale, arcDeg: 104, startDeg: c * 120 + 20, vfxFadeEnds: true
        });
        const crownArc = makeMesh(`vfx_crown_arc_${c + 1}`, crownArcGeo, matShockMask, false);
        crownArc.userData.allowFloat = true;
        ringInnerPivot.add(crownArc);
        crownArcGeo.dispose();
    }

    if (L.hasLightningArcs) {
        for (let b = 0; b < 3; b++) {
            const angA = (b / 3) * Math.PI * 2 + 0.35;
            const angB = angA + 0.95;
            const pA = [Math.cos(angA) * L.rInner * 0.92, -L.crownY * 0.72, Math.sin(angA) * L.rInner * 0.92];
            const pB = [Math.cos(angB) * L.rCrown * 0.88, 0.08 * L.rScale, Math.sin(angB) * L.rCrown * 0.88];
            const boltGeo = makeLightningBoltGeo(pA, pB, {
                segments: 10, jaggedness: 0.12 * L.rScale, radius: 0.018 * L.rScale, branches: 2, seed: 101 + b * 37, vfxFadeEnds: true
            });
            const boltMesh = makeMesh(`vfx_lightning_arc_${b + 1}`, boltGeo, matCoreSolid, false);
            boltMesh.userData.allowFloat = true;
            ringInnerPivot.add(boltMesh);
            boltGeo.dispose();
        }
        for (let f = 0; f < 2; f++) {
            const flareGeo = makeShockwaveRingGeo(L.rCrown * 0.92, L.rCrown * 1.24, 0.10 * L.rScale, {
                radialSeg: 16, ringSeg: 3, waveCount: 4, waveAmp: 0.03 * L.rScale, arcDeg: 126, startDeg: f * 180 + 15, vfxFadeEnds: true
            });
            const flareMesh = makeMesh(`vfx_crown_flare_arc_${f + 1}`, flareGeo, matRibbonMask, false);
            flareMesh.position.set(0, 0.12 * L.rScale, 0);
            flareMesh.userData.allowFloat = true;
            ringInnerPivot.add(flareMesh);
            flareGeo.dispose();
        }
    }

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: {
            spinRpm: 22,
            spinAxis: 'y',
            bobAmpMeters: roleProfile.idleMotion?.bobAmpMeters || 0.06,
            bobHz: roleProfile.idleMotion?.bobHz || 1.0
        }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -30, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const orbGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1));
    const corePair = makeVolumetricShellPair('vfx_storm_eye_core', orbGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(corePair.group);
    orbGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.048 * L.rScale, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`vfx_core_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * L.rCore * 1.75, (m % 2 === 0 ? 0.12 : -0.12) * L.rScale, Math.sin(ma) * L.rCore * 1.75);
        mote.userData.allowFloat = true;
        corePivot.add(mote);
    }
    moteGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_vfx_bounds', type: 'capsule', parentNode: animGroup, layer: 'prop' });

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