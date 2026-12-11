// Asset: hovering_angelic_mechanical_ring | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Description: A precision-engineered mechanical angelic halo featuring counter-rotating brass rune rings, feather-like golden solar wing-plates, and a levitating energy core.

export const meta = {
    id: 'hovering_angelic_mechanical_ring',
    name: 'Hovering Angelic Mechanical Ring',
    pack: 'wearables_accessory_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.20, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wearable_halo', 'mechanical_vfx', 'night_beacon'],
    sceneTags: ['angelic', 'halo', 'mechanical', 'vfx', 'golden', 'ring', 'steampunk'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 32, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'seraph_gold', options: ['seraph_gold', 'ether_cyan', 'chaos_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.4, step: 0.15 },
        wingPlates: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasEnergyVortex: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Seraphic Halo Ring', values: { colorway: 'seraph_gold', accentColor: '', radius: 1.0, wingPlates: 6, hasEnergyVortex: true, nightMode: false } },
        compact_min: { label: 'Minimal Angelic Crest', values: { colorway: 'ether_cyan', accentColor: '', radius: 0.8, wingPlates: 4, hasEnergyVortex: false, nightMode: false } },
        grand_max: { label: 'Archangel Grand Emblem', values: { colorway: 'seraph_gold', accentColor: '', radius: 1.4, wingPlates: 8, hasEnergyVortex: true, nightMode: false } },
        night_or_state: { label: 'Celestial Night Halo', values: { colorway: 'ether_cyan', accentColor: '#00E5FF', radius: 1.1, wingPlates: 6, hasEnergyVortex: true, nightMode: true } },
        alt_silhouette: { label: 'Chaos Mechanical Core', values: { colorway: 'chaos_crimson', accentColor: '#FF3B6B', radius: 1.25, wingPlates: 8, hasEnergyVortex: false, nightMode: false } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'golden_aegis_greatsword', 'golden_aegis_wings', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeErodedVortexGeo,
        makeFaceted, bakeConvexEdgeHighlight, makeLatheProfile, makeFeatherGeo,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['seraph_gold', 'ether_cyan', 'chaos_crimson'], 'seraph_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.8, 1.4, 1.0);
    const wingPlates = clampInt(options.wingPlates, 4, 8, 6);
    const hasEnergyVortex = options.hasEnergyVortex !== undefined ? Boolean(options.hasEnergyVortex) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, wingPlates, hasEnergyVortex, nightMode });

    const PALETTES = {
        seraph_gold: { ramp: ['#FFFFFF', '#FFF2A6', '#F2A93B', '#5C3808'], glow: '#FF9E2C', brass: '#D4A24C', steel: '#3A414A' },
        ether_cyan: { ramp: ['#FFFFFF', '#99F6FF', '#0077FF', '#1A0B4E'], glow: '#00E5FF', brass: '#B8C4D0', steel: '#2E333B' },
        chaos_crimson: { ramp: ['#FFF0E6', '#FF6B4A', '#B81D24', '#2B080D'], glow: '#FF3B6B', brass: '#8C3B4B', steel: '#1E1E24' }
    };
    const pal = PALETTES[colorway] || PALETTES.seraph_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        R: radius,
        ringInnerR: radius * 0.52,
        ringOuterR: radius * 0.90,
        coreY: radius * 0.80,
        vortexH: radius * 1.50
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texFlame = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    // Materials Configuration
    const matBezel = makeMat('mat_bezel_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.58 });
    const matHardware = makeMat('mat_ring_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.55 });
    
    const matRuneMask = makeMat('mat_halo_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.70 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90, nightEmissive: glowHex, nightEmissiveIntensity: 1.70, nightUseAccent: true
    });
    
    const matGlyphMask = makeMat('mat_halo_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    
    const matVortexMask = makeMat('mat_halo_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texFlame, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.75,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.75, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    
    const matCoreSolid = makeMat('mat_halo_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.90 : 1.00,
        dayEmissive: glowHex, dayEmissiveIntensity: 1.00, nightEmissive: glowHex, nightEmissiveIntensity: 1.90, nightUseAccent: true
    });
    
    const matHaloBlend = makeMat('mat_halo_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.0, transparent: true, opacity: 0.38,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.70,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.70, nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerMaterialEffect(matGlyphMask, { scrollUV: [0.38, 0], pulseHz: 1.5, pulseAmpRange: [0.75, 1.25] });
    registerMaterialEffect(matVortexMask, { scrollUV: [0, -1.35], pulseHz: 1.9, pulseAmpRange: [0.70, 1.30] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.seraph_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bezel_brass) matByName.mat_bezel_brass.color.set(p.brass);
        if (matByName.mat_ring_steel) matByName.mat_ring_steel.color.set(p.steel);
        
        for (const [mName, dInt, nInt] of [
            ['mat_halo_rune_mask', 0.90, 1.70],
            ['mat_halo_glyph_mask', 0.80, 1.60],
            ['mat_halo_vortex_mask', 0.75, 1.55],
            ['mat_halo_core_solid', 1.00, 1.90],
            ['mat_halo_halo_blend', 0.70, 1.40]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // Dark base bezel to grounds the visual clearly in daylight
    const bezelGeo = makeLatheProfile([[0, 0], [L.ringOuterR * 1.05, 0], [L.ringOuterR * 1.05, 0.016], [L.ringInnerR * 0.40, 0.016], [0, 0.012]], 24);
    const baseBezel = markNamedPart(makeMesh('halo_base_bezel', bezelGeo, matHardware));
    animGroup.add(baseBezel);
    bezelGeo.dispose();

    // Outer Rotary Ring
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.024, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    
    const outerDiscGeo = new THREE.RingGeometry(L.ringInnerR * 0.75, L.ringOuterR, 28);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('halo_ground_rune_disc', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    // Inner Reverse Rotary Ring (Floating)
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.18, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -20, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.80 }
    }));
    
    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.ringInnerR * 0.80, L.ringInnerR * 1.10, 0.10, { arcDeg: 100, startDeg: a * 120, waveCount: 3 });
        const arcM = makeMesh(`halo_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcM.userData.allowFloat = true;
        ringInnerPivot.add(arcM);
        arcGeo.dispose();
    }

    // Gilded Angelic Wing Plates (asymmetric mechanical outer details)
    const wingGeo = bakeConvexEdgeHighlight(makeFaceted(makeFeatherGeo(0.24 * L.R, 0.08 * L.R, 0.015 * L.R, { style: 'seraphim_mecha' })));
    for (let i = 0; i < wingPlates; i++) {
        const ang = (i / wingPlates) * Math.PI * 2;
        const wingPlate = makeMesh(`halo_wing_plate_${i + 1}`, wingGeo, matBezel);
        wingPlate.position.set(Math.cos(ang) * L.ringOuterR * 0.90, 0.15 + (i % 2) * 0.12, Math.sin(ang) * L.ringOuterR * 0.90);
        wingPlate.rotation.set(0.30, ang + Math.PI / 2, 0.15);
        wingPlate.userData.allowFloat = true;
        ringOuterPivot.add(wingPlate);
    }
    wingGeo.dispose();

    // Central Floating Energy Core
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.06, 0.06] },
        idleMotion: { spinRpm: 15, spinAxis: 'y', bobAmpMeters: 0.05, bobHz: 0.95 }
    }));
    
    const orbGeo = makeFaceted(new THREE.IcosahedronGeometry(0.20 * L.R, 1));
    const shellPair = makeVolumetricShellPair('halo_energy_core', orbGeo, matCoreSolid, matHaloBlend, { coreScale: 0.70 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    floatPivot.add(shellPair.group);
    orbGeo.dispose();

    // Orbiting mechanical shards around central core
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.045 * L.R, 0)));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.40;
        const shard = makeMesh(`halo_core_shard_${m + 1}`, shardGeo, matBezel, false);
        shard.position.set(Math.cos(ma) * 0.32 * L.R, (m % 2 === 0 ? 0.12 : -0.12) * L.R, Math.sin(ma) * 0.32 * L.R);
        shard.userData.allowFloat = true;
        floatPivot.add(shard);
    }
    shardGeo.dispose();

    // Energy Vortex Funnel
    if (hasEnergyVortex) {
        const vortexGeo = makeErodedVortexGeo(0.25 * L.R, 0.70 * L.R, L.vortexH, { radialSeg: 20, heightSeg: 8, twistTurns: 1.20 });
        const vortexMesh = markNamedPart(makeMesh('halo_vortex_funnel', vortexGeo, matVortexMask, false));
        vortexMesh.position.set(0, 0.05, 0);
        vortexMesh.userData.allowFloat = true;
        ringInnerPivot.add(vortexMesh);
        vortexGeo.dispose();
    }

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_halo_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}