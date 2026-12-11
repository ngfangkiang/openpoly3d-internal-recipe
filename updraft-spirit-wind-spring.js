// Asset: updraft_spirit_wind_spring | Pack: weather_sky_vfx_pack | OpenPoly3D V1.0 Recipe
// Description: A swirling tactical wind vent that channels spirit updrafts, accented with mossy floating runestones.

export const meta = {
    id: 'updraft_spirit_wind_spring',
    name: 'Updraft Spirit Wind Spring',
    pack: 'weather_sky_vfx_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'updraft_vent', 'rotary_rune', 'night_beacon'],
    sceneTags: ['vfx', 'wind', 'updraft', 'spirit', 'nature', 'spring'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 30, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_spirit', options: ['emerald_spirit', 'gale_azure', 'autumn_zephyr'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.40, step: 0.15 },
        stoneCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 2 },
        hasVortexShell: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Emerald Spirit Spring', values: { colorway: 'emerald_spirit', accentColor: '', radius: 1.0, stoneCount: 5, hasVortexShell: true, nightMode: false } },
        compact_min: { label: 'Compact Breeze Vent', values: { colorway: 'gale_azure', accentColor: '', radius: 0.80, stoneCount: 3, hasVortexShell: false, nightMode: false } },
        grand_max: { label: 'Grand Hurricane Spring', values: { colorway: 'autumn_zephyr', accentColor: '', radius: 1.40, stoneCount: 7, hasVortexShell: true, nightMode: false } },
        night_or_state: { label: 'Night Storm Beacon', values: { colorway: 'emerald_spirit', accentColor: '#39FF14', radius: 1.15, stoneCount: 5, hasVortexShell: true, nightMode: true } },
        alt_silhouette: { label: 'Azure Zephyr Ring', values: { colorway: 'gale_azure', accentColor: '#00FFFF', radius: 1.25, stoneCount: 5, hasVortexShell: false, nightMode: false } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'golden_aegis_wings', 'nature_structure', 'vfx_mesh_pack'],
    trademarkNotice: 'MIT License · OpenPoly3D Platform'
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeErodedVortexGeo,
        makeFaceted, bakeConvexEdgeHighlight, makeLatheProfile,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_spirit', 'gale_azure', 'autumn_zephyr'], 'emerald_spirit');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.80, 1.40, 1.0);
    const stoneCount = clampInt(options.stoneCount, 3, 7, 5);
    const hasVortexShell = options.hasVortexShell !== undefined ? Boolean(options.hasVortexShell) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, stoneCount, hasVortexShell, nightMode });

    const PALETTES = {
        emerald_spirit: { ramp: ['#FFFFFF', '#A7F3D0', '#10B981', '#064E3B'], glow: '#10B981', stone: '#2B3F34' },
        gale_azure: { ramp: ['#FFFFFF', '#BFDBFE', '#3B82F6', '#1E3A8A'], glow: '#00E5FF', stone: '#242F40' },
        autumn_zephyr: { ramp: ['#FFFFFF', '#FED7AA', '#F97316', '#7C2D12'], glow: '#FF9E2C', stone: '#4A3B32' }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_spirit;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        R: radius,
        ventInnerR: radius * 0.48,
        ventOuterR: radius * 0.94,
        ventHeight: radius * 1.65,
        centerEyeY: radius * 0.78
    });

    const texVentRune = makeVfxAlphaGradient('wind_rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyphs = makeVfxAlphaGradient('wind_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texGaleFlow = makeVfxAlphaGradient('gale_vortex_flow', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matPlinth = makeMat('mat_wind_plinth', 'stone_mineral', { color: '#1B211E', roughness: 0.92, metalness: 0.04 });
    const matRuneStone = makeMat('mat_wind_runestones', 'stone_mineral', { color: pal.stone, roughness: 0.82, metalness: 0.08 });
    const matVentedRune = makeMat('mat_vented_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texVentRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matGlyphVortex = makeMat('mat_glyph_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyphs, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.70,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.70, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matVortexFlow = makeMat('mat_vortex_flow_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGaleFlow, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.24, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matCenterCore = makeMat('mat_wind_center_core', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matGaleHalo = makeMat('mat_gale_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.60,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.60, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    registerMaterialEffect(matGlyphVortex, { scrollUV: [0.28, 0], pulseHz: 1.5, pulseAmpRange: [0.80, 1.25] });
    registerMaterialEffect(matVortexFlow, { scrollUV: [0, -1.35], pulseHz: 1.9, pulseAmpRange: [0.75, 1.30] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_spirit;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wind_runestones) matByName.mat_wind_runestones.color.set(p.stone);
        for (const [mName, dInt, nInt] of [
            ['mat_vented_rune_mask', 0.80, 1.60],
            ['mat_glyph_vortex_mask', 0.70, 1.50],
            ['mat_vortex_flow_mask', 0.65, 1.45],
            ['mat_wind_center_core', 0.90, 1.75],
            ['mat_gale_halo_blend', 0.60, 1.30]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const ventPlinthGeo = makeLatheProfile([[0, 0], [L.ventOuterR * 1.05, 0], [L.ventOuterR * 1.05, 0.012], [L.ventInnerR * 0.50, 0.012], [0, 0.008]], 24);
    const ventPlinth = markNamedPart(makeMesh('vfx_wind_plinth', ventPlinthGeo, matPlinth));
    animGroup.add(ventPlinth);
    ventPlinthGeo.dispose();

    const spinnerOuterPivot = markNamedPart(mountPivotAtLocal('spinner_outer_pivot', animGroup, [0, 0.024, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const groundRuneGeo = new THREE.RingGeometry(L.ventInnerR * 0.75, L.ventOuterR, 28);
    groundRuneGeo.rotateX(-Math.PI * 0.5);
    const groundRune = makeMesh('vfx_ground_wind_rune', groundRuneGeo, matVentedRune, false);
    groundRune.userData.allowFloat = true;
    spinnerOuterPivot.add(groundRune);
    groundRuneGeo.dispose();

    const spinnerInnerPivot = markNamedPart(mountPivotAtLocal('spinner_inner_pivot', animGroup, [0, 0.18, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -20, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.80 }
    }));
    for (let c = 0; c < 3; c++) {
        const glyphArcGeo = makeShockwaveRingGeo(L.ventInnerR * 0.85, L.ventInnerR * 1.10, 0.14, { arcDeg: 100, startDeg: c * 120, waveCount: 3 });
        const glyphArc = makeMesh(`vfx_gale_glyph_arc_${c + 1}`, glyphArcGeo, matGlyphVortex, false);
        glyphArc.userData.allowFloat = true;
        spinnerInnerPivot.add(glyphArc);
        glyphArcGeo.dispose();
    }

    const runestoneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.12 * L.R, 0)));
    for (let s = 0; s < stoneCount; s++) {
        const theta = (s / stoneCount) * Math.PI * 2;
        const stone = makeMesh(`vfx_floating_runestone_${s + 1}`, runestoneGeo, matRuneStone);
        stone.position.set(Math.cos(theta) * L.ventOuterR * 0.88, 0.20 + (s % 2) * 0.16, Math.sin(theta) * L.ventOuterR * 0.88);
        stone.rotation.set(0.20, theta, 0.15);
        stone.userData.allowFloat = true;
        spinnerOuterPivot.add(stone);
    }
    runestoneGeo.dispose();

    const eyeBobberPivot = markNamedPart(mountPivotAtLocal('eye_bobber_pivot', animGroup, [0, L.centerEyeY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.06, 0.06] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.05, bobHz: 0.95 }
    }));
    const windCoreGeo = makeFaceted(new THREE.IcosahedronGeometry(0.20 * L.R, 1));
    const eyeShellPair = makeVolumetricShellPair('vfx_gale_eye_core', windCoreGeo, matCenterCore, matGaleHalo, { coreScale: 0.70 });
    eyeShellPair.coreMesh.userData.allowFloat = true;
    eyeShellPair.haloMesh.userData.allowFloat = true;
    eyeBobberPivot.add(eyeShellPair.group);
    windCoreGeo.dispose();

    const windSparkGeo = makeFaceted(new THREE.OctahedronGeometry(0.05 * L.R, 0));
    for (let sp = 0; sp < 4; sp++) {
        const phi = (sp / 4) * Math.PI * 2 + 0.40;
        const spark = makeMesh(`vfx_gale_mote_${sp + 1}`, windSparkGeo, matCenterCore, false);
        spark.position.set(Math.cos(phi) * 0.32 * L.R, (sp % 2 === 0 ? 0.12 : -0.12) * L.R, Math.sin(phi) * 0.32 * L.R);
        spark.userData.allowFloat = true;
        eyeBobberPivot.add(spark);
    }
    windSparkGeo.dispose();

    if (hasVortexShell) {
        const galeVortexGeo = makeErodedVortexGeo(0.26 * L.R, 0.72 * L.R, L.ventHeight, { radialSeg: 20, heightSeg: 8, twistTurns: 1.35 });
        const galeVortex = markNamedPart(makeMesh('vfx_wind_updraft_funnel', galeVortexGeo, matVortexFlow, false));
        galeVortex.position.set(0, 0.05, 0);
        galeVortex.userData.allowFloat = true;
        spinnerInnerPivot.add(galeVortex);
        galeVortexGeo.dispose();
    }

    addSocket('vfx_origin', animGroup, [0, L.centerEyeY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_vent_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}