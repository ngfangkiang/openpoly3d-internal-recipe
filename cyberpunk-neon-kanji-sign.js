// Asset: cyberpunk_neon_kanji_sign | Pack: cyberpunk_district | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'cyberpunk_neon_kanji_sign',
    name: 'Cyberpunk Neon Kanji Sign',
    pack: 'cyberpunk_district',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'neon_signage', 'night_beacon'],
    sceneTags: ['cyberpunk', 'neon', 'kanji', 'sign', 'hologram', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 32, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neon_pink_cyan', options: ['neon_pink_cyan', 'toxic_green_purple', 'solar_orange_red'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        shifterOffset: { type: 'number', group: 'structure', default: 0.0, min: -0.1, max: 0.1, step: 0.05 },
        hasBackingFrame: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Shibuya Grid Neon', values: { colorway: 'neon_pink_cyan', accentColor: '', radius: 1.0, shifterOffset: 0.0, hasBackingFrame: true, nightMode: false } },
        compact_min: { label: 'Sub-street Cyber Sign', values: { colorway: 'toxic_green_purple', accentColor: '', radius: 0.75, shifterOffset: -0.05, hasBackingFrame: false, nightMode: false } },
        grand_max: { label: 'Kabukicho Megastructure Beacon', values: { colorway: 'solar_orange_red', accentColor: '', radius: 1.35, shifterOffset: 0.1, hasBackingFrame: true, nightMode: false } },
        night_or_state: { label: 'Midnight Overdrive Glow', values: { colorway: 'neon_pink_cyan', accentColor: '#FF007F', radius: 1.05, shifterOffset: 0.0, hasBackingFrame: true, nightMode: true } },
        alt_silhouette: { label: 'Holographic Projection Ring', values: { colorway: 'toxic_green_purple', accentColor: '#00FFCC', radius: 1.20, shifterOffset: 0.05, hasBackingFrame: false, nightMode: false } }
    },
    relatedAssets: ['cyberpunk_street_light', 'cyberpunk_vending_machine', 'cyberpunk_data_terminal', 'cyberpunk_drone_dock'],
    trademarkNotice: ''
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

    const colorway = pick(options.colorway, ['neon_pink_cyan', 'toxic_green_purple', 'solar_orange_red'], 'neon_pink_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const shifterOffset = clamp(options.shifterOffset, -0.1, 0.1, 0.0);
    const hasBackingFrame = options.hasBackingFrame !== undefined ? Boolean(options.hasBackingFrame) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, shifterOffset, hasBackingFrame, nightMode });

    const PALETTES = {
        neon_pink_cyan: { ramp: ['#FFFFFF', '#FF80DF', '#FF00AA', '#1A0033'], glow: '#FF00AA', cyanGlow: '#00FFFF', baseColor: '#2B2B36' },
        toxic_green_purple: { ramp: ['#FFFFFF', '#B3FF66', '#33CC00', '#0D1A00'], glow: '#33CC00', purpleGlow: '#9933FF', baseColor: '#1F2421' },
        solar_orange_red: { ramp: ['#FFFFFF', '#FFCC66', '#FF3300', '#330000'], glow: '#FF3300', goldGlow: '#FFCC00', baseColor: '#2B1A1A' }
    };
    const pal = PALETTES[colorway] || PALETTES.neon_pink_cyan;
    const primaryGlowHex = resolveHex(accentColor, pal.glow);
    const secondaryGlowHex = pal.cyanGlow || pal.purpleGlow || pal.goldGlow;

    const L = strictLayout({
        R: radius,
        pedestalR: radius * 0.45,
        pedestalH: 0.15,
        neonW: radius * 0.75,
        neonH: radius * 1.15,
        coreY: radius * 0.75
    });

    // Generate neon stylized textures
    const texKanjiRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texCyberGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    // Materials
    const matBezel = makeMat('mat_neon_bezel', 'stone_mineral', { color: pal.baseColor, roughness: 0.32, metalness: 0.55 }); // Matte industrial casing
    const matChassis = makeMat('mat_neon_chassis', 'metal_hardware', { color: '#0F0F13', roughness: 0.25, metalness: 0.58 }); // Heavy cyberpunk scaffolding
    
    // Glowing Neon Kanji (MASK for zero depth sorting flickering)
    const matNeonKanji = makeMat('mat_neon_kanji', 'emissive_core', {
        color: '#FFFFFF', map: texKanjiRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: primaryGlowHex, emissiveIntensity: nightMode ? 2.50 : 1.45,
        dayEmissive: primaryGlowHex, dayEmissiveIntensity: 1.45, nightEmissive: primaryGlowHex, nightEmissiveIntensity: 2.50, nightUseAccent: true
    });

    const matNeonHoloRing = makeMat('mat_neon_holo_ring', 'emissive_core', {
        color: '#FFFFFF', map: texCyberGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.15, metalness: 0.0,
        emissive: secondaryGlowHex, emissiveIntensity: nightMode ? 2.00 : 1.15,
        dayEmissive: secondaryGlowHex, dayEmissiveIntensity: 1.15, nightEmissive: secondaryGlowHex, nightEmissiveIntensity: 2.00, nightUseAccent: true
    });

    const matCoreCore = makeMat('mat_neon_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.05,
        emissive: primaryGlowHex, emissiveIntensity: nightMode ? 2.80 : 1.50,
        dayEmissive: primaryGlowHex, dayEmissiveIntensity: 1.50, nightEmissive: primaryGlowHex, nightEmissiveIntensity: 2.80, nightUseAccent: true
    });

    const matCoreHalo = makeMat('mat_neon_core_halo', 'emissive_core', {
        color: secondaryGlowHex, roughness: 0.12, metalness: 0.0, transparent: true, opacity: 0.38,
        emissive: secondaryGlowHex, emissiveIntensity: nightMode ? 1.80 : 0.90,
        dayEmissive: secondaryGlowHex, dayEmissiveIntensity: 0.90, nightEmissive: secondaryGlowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });

    // UV Animations
    registerMaterialEffect(matNeonKanji, { scrollUV: [0, -0.05], pulseHz: 2.2, pulseAmpRange: [0.85, 1.25] }); // Flicker effect
    registerMaterialEffect(matNeonHoloRing, { scrollUV: [0.45, 0], pulseHz: 1.1, pulseAmpRange: [0.90, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neon_pink_cyan;
        const mainGlow = rHex(applied.accentColor, p.glow);
        const subGlow = p.cyanGlow || p.purpleGlow || p.goldGlow;

        if (matByName.mat_neon_bezel) matByName.mat_neon_bezel.color.set(p.baseColor);

        if (matByName.mat_neon_kanji) {
            setDayEmissive(matByName.mat_neon_kanji, mainGlow, 1.45);
            setNightEmissive(matByName.mat_neon_kanji, mainGlow, 2.50);
        }
        if (matByName.mat_neon_core_solid) {
            setDayEmissive(matByName.mat_neon_core_solid, mainGlow, 1.50);
            setNightEmissive(matByName.mat_neon_core_solid, mainGlow, 2.80);
        }
        if (matByName.mat_neon_holo_ring) {
            setDayEmissive(matByName.mat_neon_holo_ring, subGlow, 1.15);
            setNightEmissive(matByName.mat_neon_holo_ring, subGlow, 2.00);
        }
        if (matByName.mat_neon_core_halo) {
            setDayEmissive(matByName.mat_neon_core_halo, subGlow, 0.90);
            setNightEmissive(matByName.mat_neon_core_halo, subGlow, 1.80);
        }
    });

    // 1. Heavy Cyberpunk Base Plate (Industrial Bezel + Pedestal)
    const baseGeo = makeLatheProfile([[0, 0], [L.pedestalR * 1.15, 0], [L.pedestalR * 1.15, L.pedestalH * 0.4], [L.pedestalR * 0.9, L.pedestalH * 0.4], [L.pedestalR * 0.9, L.pedestalH], [0, L.pedestalH]], 20);
    const pedestal = markNamedPart(makeMesh('cyber_base_pedestal', baseGeo, matBezel));
    animGroup.add(pedestal);
    baseGeo.dispose();

    // 2. Rotary Scaffolding Structure (Inner Holo Ring)
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.pedestalH + 0.05, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -18, spinAxis: 'y', bobAmpMeters: 0.02, bobHz: 0.6 }
    }));

    const holoDiskGeo = new THREE.RingGeometry(L.pedestalR * 1.1, L.pedestalR * 1.4, 32);
    holoDiskGeo.rotateX(-Math.PI * 0.5);
    const holoRing = makeMesh('holographic_data_ring', holoDiskGeo, matNeonHoloRing, false);
    holoRing.userData.allowFloat = true;
    ringInnerPivot.add(holoRing);
    holoDiskGeo.dispose();

    // 3. Backing Cage Frame (Scaffolding / Cyber Chassis)
    if (hasBackingFrame) {
        const framePivot = markNamedPart(mountPivotAtLocal('frame_pivot', animGroup, [0, L.pedestalH, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        // Backing grid structures
        const gridGeo = makeFaceted(new THREE.BoxGeometry(0.08 * L.R, L.neonH * 1.05, 0.08 * L.R));
        const gridL = makeMesh('chassis_strut_left', gridGeo, matChassis);
        gridL.position.set(-L.neonW * 0.54, L.neonH * 0.5, 0);
        const gridR = makeMesh('chassis_strut_right', gridGeo, matChassis);
        gridR.position.set(L.neonW * 0.54, L.neonH * 0.5, 0);
        
        framePivot.add(gridL);
        framePivot.add(gridR);
        gridGeo.dispose();

        // Horizontal brace bars
        const braceGeo = makeFaceted(new THREE.BoxGeometry(L.neonW * 1.1, 0.04 * L.R, 0.04 * L.R));
        const braceT = makeMesh('chassis_brace_top', braceGeo, matChassis);
        braceT.position.set(0, L.neonH * 0.95, 0);
        const braceB = makeMesh('chassis_brace_bot', braceGeo, matChassis);
        braceB.position.set(0, L.neonH * 0.15, 0);

        framePivot.add(braceT);
        framePivot.add(braceB);
        braceGeo.dispose();
    }

    // 4. Centered Floating Neon Kanji Mesh (Asymmetrical Cyberpunk Signage Plane)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.05, 0.05] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.04, bobHz: 0.75 }
    }));

    // Generate neon kanji sign planes (Asymmetric offset for high-end look)
    const kanjiGeo = new THREE.PlaneGeometry(L.neonW, L.neonH);
    const kanjiSignFwd = makeMesh('neon_kanji_face_fwd', kanjiGeo, matNeonKanji, false);
    kanjiSignFwd.position.set(0, 0, 0.02 + shifterOffset);
    kanjiSignFwd.userData.allowFloat = true;

    const kanjiSignAft = makeMesh('neon_kanji_face_aft', kanjiGeo, matNeonKanji, false);
    kanjiSignAft.position.set(0, 0, -0.02 - shifterOffset);
    kanjiSignAft.rotation.y = Math.PI;
    kanjiSignAft.userData.allowFloat = true;

    floatPivot.add(kanjiSignFwd);
    floatPivot.add(kanjiSignAft);
    kanjiGeo.dispose();

    // 5. High-Tech Cyber Core emitter (Center Energy Bulb)
    const coreGeo = makeFaceted(new THREE.IcosahedronGeometry(0.14 * L.R, 1));
    const cyberCore = makeVolumetricShellPair('cyber_energy_core', coreGeo, matCoreCore, matCoreHalo, { coreScale: 0.75 });
    cyberCore.group.position.set(0, -L.neonH * 0.45, 0); // Sits at the bottom center of the neon plate
    cyberCore.coreMesh.userData.allowFloat = true;
    cyberCore.haloMesh.userData.allowFloat = true;
    floatPivot.add(cyberCore.group);
    coreGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_neon_sign_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}