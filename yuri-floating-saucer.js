// Asset: yuri_floating_saucer | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Retro-sci-fi psychic flying saucer with rotating outer gyro-ring, crystal core, and ventral beam turret.

export const meta = {
    id: 'yuri_floating_saucer',
    name: 'Yuri Floating Saucer',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'hover_craft', 'psychic_beam'],
    sceneTags: ['ufo', 'saucer', 'hover', 'psychic', 'scifi', 'spacecraft', 'retro_scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'yuri_violet', options: ['yuri_violet', 'obsidian_stealth', 'chrome_invader'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        discRadius: { type: 'number', group: 'proportion', default: 1.85, min: 1.55, max: 2.20, step: 0.05 },
        finCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasPsychicSpire: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Yuri Psychic Disc', values: { colorway: 'yuri_violet', accentColor: '', discRadius: 1.85, finCount: 6, hasPsychicSpire: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Scout Disc', values: { colorway: 'chrome_invader', accentColor: '', discRadius: 1.55, finCount: 4, hasPsychicSpire: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Dreadnought Saucer', values: { colorway: 'yuri_violet', accentColor: '#FF3B6B', discRadius: 2.20, finCount: 8, hasPsychicSpire: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Drain Raid', values: { colorway: 'obsidian_stealth', accentColor: '#39FF14', discRadius: 1.95, finCount: 6, hasPsychicSpire: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Chrome Interceptor', values: { colorway: 'chrome_invader', accentColor: '#00E5FF', discRadius: 2.00, finCount: 8, hasPsychicSpire: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['psychic_dominator_tower', 'laser_prism_tank', 'magnetron_hover_crawler', 'orbital_radar_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, makeFaceted, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['yuri_violet', 'obsidian_stealth', 'chrome_invader'], 'yuri_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const discRadius = clamp(options.discRadius, 1.55, 2.20, 1.85);
    const finCount = clampInt(options.finCount, 4, 8, 6);
    const hasPsychicSpire = options.hasPsychicSpire !== undefined ? Boolean(options.hasPsychicSpire) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, discRadius, finCount, hasPsychicSpire, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        yuri_violet: { hull: '#5A3876', armor: '#3A414A', trim: '#252932', brass: '#D4A24C', ring: '#7E8A9A', glass: '#B589E6', glow: '#39FF14', thruster: '#FF3B6B' },
        obsidian_stealth: { hull: '#2B303A', armor: '#1E222B', trim: '#171A21', brass: '#B68542', ring: '#4C566A', glass: '#7FA8C9', glow: '#FF3B6B', thruster: '#FF9E2C' },
        chrome_invader: { hull: '#B8C4D0', armor: '#465466', trim: '#242C36', brass: '#D4A24C', ring: '#DCE4EC', glass: '#8FD3F4', glow: '#00E5FF', thruster: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.yuri_violet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDisc = discRadius * S;
    const L = strictLayout({
        S,
        rDisc,
        rCoreHull: rDisc * 0.76,
        rRingInner: rDisc * 0.77,
        rRingOuter: rDisc * 1.02,
        rDome: rDisc * 0.36,
        rEmitter: rDisc * 0.24,
        rFoot: 0.14 * S,
        hullY: 0.72 * S,
        upperDeckH: 0.34 * S,
        lowerBellyH: 0.30 * S,
        domeBaseY: 0.28 * S,
        domeH: 0.48 * S,
        spireBaseY: 0.74 * S,
        spireH: 0.72 * S,
        footOrbitR: rDisc * 0.48,
        finCount,
        hasPsychicSpire
    });

    const matHull = makeMat('mat_saucer_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.32, metalness: 0.36, hdrMetalness: 0.66, hdrClearcoat: 0.48,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_saucer_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_saucer_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.06, microKind: 'rubber'
    });
    const matBrass = makeMat('mat_saucer_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRingMetal = makeMat('mat_saucer_ring_metal', 'metal_hardware', {
        color: pal.ring, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matRingArmor = makeMat('mat_saucer_ring_armor', 'primary_surface', {
        color: pal.hull, roughness: 0.36, metalness: 0.34, hdrMetalness: 0.62, aoAxis: 'radial_y'
    });
    const matRingBrass = makeMat('mat_saucer_ring_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matCoreMetal = makeMat('mat_saucer_core_metal', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_saucer_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_saucer_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matThruster = makeMat('mat_saucer_thruster', 'emissive_core', {
        color: pal.thruster, roughness: 0.14, metalness: 0.06,
        emissive: pal.thruster, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: pal.thruster, dayEmissiveIntensity: 0.30,
        nightEmissive: pal.thruster, nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.yuri_violet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_saucer_hull) matByName.mat_saucer_hull.color.set(p.hull);
        if (matByName.mat_saucer_armor) matByName.mat_saucer_armor.color.set(p.armor);
        if (matByName.mat_saucer_trim) matByName.mat_saucer_trim.color.set(p.trim);
        if (matByName.mat_saucer_brass) matByName.mat_saucer_brass.color.set(p.brass);
        if (matByName.mat_saucer_ring_metal) matByName.mat_saucer_ring_metal.color.set(p.ring);
        if (matByName.mat_saucer_ring_armor) matByName.mat_saucer_ring_armor.color.set(p.hull);
        if (matByName.mat_saucer_ring_brass) matByName.mat_saucer_ring_brass.color.set(p.brass);
        if (matByName.mat_saucer_core_metal) matByName.mat_saucer_core_metal.color.set(p.brass);
        if (matByName.mat_saucer_glass) matByName.mat_saucer_glass.color.set(p.glass);
        if (matByName.mat_saucer_glow) {
            matByName.mat_saucer_glow.color.set(g);
            setDayEmissive(matByName.mat_saucer_glow, g, 0.35);
            setNightEmissive(matByName.mat_saucer_glow, g, 1.55);
        }
        if (matByName.mat_saucer_thruster) {
            matByName.mat_saucer_thruster.color.set(p.thruster);
            setDayEmissive(matByName.mat_saucer_thruster, p.thruster, 0.30);
            setNightEmissive(matByName.mat_saucer_thruster, p.thruster, 1.45);
        }
    });

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.hullY, 0], {
        role: 'hover_chassis', kind: 'prismatic_slide', order: 'YXZ', axes: ['y'],
        limitsMeters: { y: [-0.08 * S, 0.08 * S] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.055 * S, bobHz: 0.65 }
    }));

    // 1. Primary Saucer Hull (Watertight upper & lower lathe profiles)
    const upperHullGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.02 * S],
        [L.rCoreHull * 0.98, 0.02 * S],
        [L.rCoreHull, 0.08 * S],
        [L.rCoreHull * 0.92, 0.16 * S],
        [L.rCoreHull * 0.72, 0.25 * S],
        [L.rDome * 1.16, 0.30 * S],
        [L.rDome * 1.04, L.upperDeckH],
        [0, L.upperDeckH]
    ], 32));
    const upperHull = markNamedPart(makeMesh('saucer_upper_hull', upperHullGeo, matHull));
    floatPivot.add(upperHull);
    upperHullGeo.dispose();

    const lowerHullGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.lowerBellyH],
        [L.rEmitter * 1.12, -L.lowerBellyH],
        [L.rCoreHull * 0.56, -L.lowerBellyH * 0.82],
        [L.rCoreHull * 0.88, -0.14 * S],
        [L.rCoreHull, -0.05 * S],
        [L.rCoreHull * 0.96, 0.03 * S],
        [0, 0.03 * S]
    ], 32));
    const lowerHull = markNamedPart(makeMesh('saucer_lower_hull', lowerHullGeo, matArmor));
    floatPivot.add(lowerHull);
    lowerHullGeo.dispose();

    // Equatorial stationary track groove housing the rotating ring
    const trackGrooveGeo = makeLatheProfile([
        [0, -0.06 * S],
        [L.rRingInner + 0.02 * S, -0.06 * S],
        [L.rRingInner + 0.02 * S, 0.06 * S],
        [0, 0.06 * S]
    ], 28);
    floatPivot.add(makeMesh('saucer_ring_track', trackGrooveGeo, matTrim));
    trackGrooveGeo.dispose();

    // 2. Dome Base Collar, Command Bridge & Psychic Energy Core (core_pivot)
    const domeCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.domeBaseY],
        [L.rDome * 1.12, L.domeBaseY],
        [L.rDome * 1.08, L.domeBaseY + 0.09 * S],
        [L.rDome * 0.98, L.domeBaseY + 0.11 * S],
        [0, L.domeBaseY + 0.11 * S]
    ], 28));
    floatPivot.add(markNamedPart(makeMesh('saucer_dome_collar', domeCollarGeo, matBrass)));
    domeCollarGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, L.domeBaseY + 0.25 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 34, spinAxis: 'y', bobAmpMeters: 0.015 * S, bobHz: 1.2 }
    }));

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rDome * 0.34, 1)));
    crystalGeo.scale(1.0, 1.28, 1.0);
    corePivot.add(markNamedPart(makeMesh('psychic_core_crystal', crystalGeo, matGlow, false)));
    crystalGeo.dispose();

    const gyroInnerGeo = new THREE.TorusGeometry(L.rDome * 0.56, 0.024 * S, 8, 20);
    const gyroRingA = makeMesh('psychic_gyro_ring_a', gyroInnerGeo, matCoreMetal);
    gyroRingA.rotation.x = Math.PI * 0.32;
    const gyroRingB = makeMesh('psychic_gyro_ring_b', gyroInnerGeo, matCoreMetal);
    gyroRingB.rotation.set(-Math.PI * 0.32, Math.PI * 0.5, 0);
    corePivot.add(gyroRingA, gyroRingB);
    gyroInnerGeo.dispose();

    // Translucent command canopy dome + 4 meridian armor ribs
    const domeGeo = makeLatheProfile([
        [L.rDome * 0.99, 0],
        [L.rDome * 0.96, L.domeH * 0.24],
        [L.rDome * 0.84, L.domeH * 0.54],
        [L.rDome * 0.62, L.domeH * 0.78],
        [L.rDome * 0.32, L.domeH * 0.94],
        [0, L.domeH]
    ], 24);
    const domeGlass = markNamedPart(makeMesh('saucer_canopy_dome', domeGeo, matGlass, false));
    domeGlass.position.set(0, L.domeBaseY + 0.07 * S, 0);
    floatPivot.add(domeGlass);
    domeGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const ribPts = [
            [Math.cos(ang) * L.rDome * 1.02, L.domeBaseY + 0.07 * S, Math.sin(ang) * L.rDome * 1.02],
            [Math.cos(ang) * L.rDome * 0.88, L.domeBaseY + 0.07 * S + L.domeH * 0.52, Math.sin(ang) * L.rDome * 0.88],
            [Math.cos(ang) * L.rDome * 0.42, L.domeBaseY + 0.07 * S + L.domeH * 0.92, Math.sin(ang) * L.rDome * 0.42],
            [0, L.domeBaseY + 0.07 * S + L.domeH * 1.01, 0]
        ];
        const ribGeo = makeTaperedTube(ribPts, [0.036 * S, 0.030 * S, 0.024 * S, 0.022 * S], 12, 8);
        floatPivot.add(makeMesh(`dome_meridian_rib_${i + 1}`, ribGeo, matArmor));
        ribGeo.dispose();
    }

    // Dome apex cap
    const apexCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rDome * 0.30, 0],
        [L.rDome * 0.26, 0.06 * S],
        [L.rDome * 0.16, 0.09 * S],
        [0, 0.09 * S]
    ], 16));
    const apexCap = makeMesh('saucer_dome_apex_cap', apexCapGeo, matBrass);
    apexCap.position.set(0, L.domeBaseY + 0.04 * S + L.domeH, 0);
    floatPivot.add(apexCap);
    apexCapGeo.dispose();

    // 3. Rotating Outer Gyro-Disc Ring (ring_outer_pivot)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', floatPivot, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rRingInner, -0.055 * S],
        [L.rRingOuter * 0.94, -0.065 * S],
        [L.rRingOuter, -0.025 * S],
        [L.rRingOuter, 0.025 * S],
        [L.rRingOuter * 0.94, 0.065 * S],
        [L.rRingInner, 0.055 * S],
        [L.rRingInner, -0.055 * S]
    ], 36));
    ringOuterPivot.add(markNamedPart(makeMesh('saucer_outer_gyro_ring', outerRingGeo, matRingMetal)));
    outerRingGeo.dispose();

    const brassBandGeo = new THREE.TorusGeometry(L.rRingInner + (L.rRingOuter - L.rRingInner) * 0.45, 0.022 * S, 8, 32);
    brassBandGeo.rotateX(Math.PI * 0.5);
    const upperBand = makeMesh('ring_brass_band_top', brassBandGeo, matRingBrass);
    upperBand.position.y = 0.058 * S;
    const lowerBand = makeMesh('ring_brass_band_bot', brassBandGeo, matRingBrass);
    lowerBand.position.y = -0.058 * S;
    ringOuterPivot.add(upperBand, lowerBand);
    brassBandGeo.dispose();

    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.14 * S, 0.46 * S, 0.024 * S, 2, 2.5));
    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.18 * S, 0.34 * S, 0.016 * S, 2, 2.4));
    const lensGeo = new THREE.SphereGeometry(0.052 * S, 10, 8);
    const coilGeo = makeLatheProfile([
        [0, 0], [0.058 * S, 0], [0.058 * S, 0.03 * S],
        [0.044 * S, 0.04 * S], [0.044 * S, 0.07 * S],
        [0.056 * S, 0.08 * S], [0.056 * S, 0.11 * S], [0, 0.11 * S]
    ], 10);

    for (let i = 0; i < L.finCount; i++) {
        const ang = (i / L.finCount) * Math.PI * 2;
        const rMid = (L.rRingInner + L.rRingOuter) * 0.52;
        const cx = Math.sin(ang) * rMid;
        const cz = Math.cos(ang) * rMid;

        const pod = makeMesh(`ring_armor_pod_${i + 1}`, podGeo, matRingArmor);
        pod.position.set(cx, 0, cz);
        pod.rotation.y = ang;
        ringOuterPivot.add(pod);

        const rEdge = L.rRingOuter - 0.02 * S;
        const fin = makeMesh(`ring_stabilizer_fin_${i + 1}`, finGeo, matRingMetal);
        fin.position.set(Math.sin(ang) * (rEdge + 0.08 * S), 0.02 * S, Math.cos(ang) * (rEdge + 0.08 * S));
        fin.rotation.y = ang;
        ringOuterPivot.add(fin);

        const lens = makeMesh(`ring_emitter_lens_${i + 1}`, lensGeo, matGlow, false);
        lens.position.set(Math.sin(ang) * (rEdge + 0.21 * S), 0.02 * S, Math.cos(ang) * (rEdge + 0.21 * S));
        ringOuterPivot.add(lens);

        const coilAng = ang + (Math.PI / L.finCount);
        const coil = makeMesh(`ring_induction_coil_${i + 1}`, coilGeo, matRingBrass);
        coil.position.set(Math.sin(coilAng) * rMid, 0.052 * S, Math.cos(coilAng) * rMid);
        ringOuterPivot.add(coil);
    }
    podGeo.dispose();
    finGeo.dispose();
    lensGeo.dispose();
    coilGeo.dispose();

    // 4. Forward Sensor Prow (+Z) & Aft Dual Impulse Thrusters (-Z) on Stationary Hull
    const prowGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.16 * S, 0.34 * S, 0.026 * S, 2, 2.5));
    const prow = markNamedPart(makeMesh('saucer_forward_prow', prowGeo, matArmor));
    prow.position.set(0, 0.17 * S, L.rCoreHull * 0.72);
    floatPivot.add(prow);
    prowGeo.dispose();

    const opticGeo = new THREE.SphereGeometry(0.042 * S, 10, 8);
    for (const sgn of [-1, 1]) {
        const optic = makeMesh(`forward_optic_${sgn > 0 ? 'l' : 'r'}`, opticGeo, matGlow, false);
        optic.position.set(sgn * 0.15 * S, 0.17 * S, L.rCoreHull * 0.72 + 0.16 * S);
        floatPivot.add(optic);
    }
    opticGeo.dispose();

    const thrusterHousingGeo = makeRecessedPanel(0.36 * S, 0.16 * S, 0.16 * S, 0.028 * S, 0.06 * S, 0.010 * S);
    const thrusterCoreGeo = makeRoundedBox(0.26 * S, 0.08 * S, 0.04 * S, 0.012 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tx = sgn * 0.34 * S;
        const tz = -L.rCoreHull * 0.74;
        const housing = makeMesh(`aft_thruster_housing_${tag}`, thrusterHousingGeo, matArmor);
        housing.rotation.y = Math.PI;
        housing.position.set(tx, 0.16 * S, tz);
        const core = makeMesh(`aft_thruster_core_${tag}`, thrusterCoreGeo, matThruster, false);
        core.position.set(tx, 0.16 * S, tz - 0.045 * S);
        floatPivot.add(housing, core);
    }
    thrusterHousingGeo.dispose();
    thrusterCoreGeo.dispose();

    // Aft cooling louver spine on back-3/4 deck
    const ventGeo = makeRoundedBox(0.46 * S, 0.036 * S, 0.08 * S, 0.008 * S, 1, 2.6);
    for (let v = 0; v < 3; v++) {
        const vent = makeMesh(`aft_cooling_vent_${v + 1}`, ventGeo, matTrim);
        vent.position.set(0, 0.25 * S - v * 0.028 * S, -L.rDome * 1.18 - v * 0.11 * S);
        floatPivot.add(vent);
    }
    ventGeo.dispose();

    // 5. Optional Dorsal Psychic Amplifier Spire & Asymmetric Sensor Dish
    if (L.hasPsychicSpire) {
        const spireBaseY = L.domeBaseY + 0.11 * S + L.domeH;
        const spireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.14 * S, 0],
            [0.11 * S, 0.12 * S],
            [0.065 * S, 0.14 * S],
            [0.065 * S, 0.24 * S],
            [0.12 * S, 0.26 * S],
            [0.12 * S, 0.30 * S],
            [0.052 * S, 0.32 * S],
            [0.052 * S, 0.44 * S],
            [0.095 * S, 0.46 * S],
            [0.095 * S, 0.50 * S],
            [0.038 * S, 0.52 * S],
            [0.032 * S, L.spireH - 0.10 * S],
            [0, L.spireH - 0.08 * S]
        ], 16));
        const spire = markNamedPart(makeMesh('psychic_amplifier_spire', spireGeo, matBrass));
        spire.position.set(0, spireBaseY, 0);
        floatPivot.add(spire);
        spireGeo.dispose();

        const apexOrb = markNamedPart(makeMesh('psychic_apex_orb', new THREE.SphereGeometry(0.085 * S, 14, 12), matGlow, false));
        apexOrb.position.set(0, spireBaseY + L.spireH, 0);
        floatPivot.add(apexOrb);

        // Asymmetric starboard-aft telemetry dish (hero asymmetry, safely inside stationary upper hull)
        const dishX = -L.rCoreHull * 0.56;
        const dishZ = -L.rCoreHull * 0.32;
        const mast = makeStrutBetween('asym_sensor_mast', [dishX, 0.20 * S, dishZ], [dishX - 0.06 * S, 0.46 * S, dishZ - 0.04 * S], 0.026 * S, matArmor, { parent: floatPivot });
        markNamedPart(mast);
        const dishGeo = makeLatheProfile([
            [0, 0], [0.06 * S, 0.008 * S], [0.14 * S, 0.042 * S], [0.16 * S, 0.052 * S],
            [0.14 * S, 0.062 * S], [0.05 * S, 0.024 * S], [0, 0.018 * S]
        ], 16);
        const dish = makeMesh('asym_sensor_dish', dishGeo, matBrass);
        dish.position.set(dishX - 0.06 * S, 0.46 * S, dishZ - 0.04 * S);
        dish.rotation.set(0.55, -0.45, 0.28);
        floatPivot.add(dish);
        dishGeo.dispose();
    }

    // 6. Ventral Psychic Drain-Beam Turret (turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot)
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', floatPivot, [0, -L.lowerBellyH + 0.02 * S, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const emitterCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.04 * S],
        [L.rEmitter * 0.96, 0.04 * S],
        [L.rEmitter * 0.92, -0.09 * S],
        [L.rEmitter * 0.72, -0.15 * S],
        [0, -0.15 * S]
    ], 20));
    turretYaw.add(markNamedPart(makeMesh('ventral_emitter_collar', emitterCollarGeo, matBrass)));
    emitterCollarGeo.dispose();

    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, -0.14 * S, 0], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 28] }
    }));
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, -0.04 * S, 0], {
        role: 'recoil_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        limitsMeters: { z: [-0.08 * S, 0] }
    }));

    const beamLensGeo = makeLatheProfile([
        [0, 0.02 * S], [L.rEmitter * 0.54, 0.02 * S],
        [L.rEmitter * 0.46, -0.05 * S], [L.rEmitter * 0.24, -0.09 * S], [0, -0.10 * S]
    ], 18);
    recoilPivot.add(markNamedPart(makeMesh('ventral_beam_lens', beamLensGeo, matGlow, false)));
    beamLensGeo.dispose();

    for (let c = 0; c < 3; c++) {
        const ang = (c / 3) * Math.PI * 2;
        const clawPts = [
            [Math.sin(ang) * L.rEmitter * 0.78, 0.06 * S, Math.cos(ang) * L.rEmitter * 0.78],
            [Math.sin(ang) * L.rEmitter * 0.86, -0.06 * S, Math.cos(ang) * L.rEmitter * 0.86],
            [Math.sin(ang) * L.rEmitter * 0.56, -0.16 * S, Math.cos(ang) * L.rEmitter * 0.56]
        ];
        const clawGeo = makeTaperedTube(clawPts, [0.036 * S, 0.028 * S, 0.018 * S], 10, 8);
        barrelPitch.add(makeMesh(`ventral_focus_claw_${c + 1}`, clawGeo, matArmor));
        clawGeo.dispose();
    }

    // 7. Grounded Tripod Magnetic Landing Struts (zero floating parts; bottom at y = 0)
    const footPadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot * 0.92, 0.055 * S], [L.rFoot * 0.52, 0.085 * S], [0, 0.085 * S]
    ], 14));
    for (let k = 0; k < 3; k++) {
        const ang = (k / 3) * Math.PI * 2 + Math.PI / 3;
        const topPt = [Math.sin(ang) * L.footOrbitR * 0.74, -L.lowerBellyH * 0.62, Math.cos(ang) * L.footOrbitR * 0.74];
        const botPt = [Math.sin(ang) * L.footOrbitR, -L.hullY + 0.06 * S, Math.cos(ang) * L.footOrbitR];
        makeStrutBetween(`landing_strut_${k + 1}`, topPt, botPt, [0.044 * S, 0.034 * S], matArmor, { embed: 0.03 * S, parent: floatPivot });
        const foot = makeMesh(`landing_footpad_${k + 1}`, footPadGeo, matTrim);
        foot.position.set(botPt[0], -L.hullY, botPt[2]);
        floatPivot.add(foot);
    }
    footPadGeo.dispose();

    // 8. 512px Circular Psychic Crest Decal on Forward Upper Deck
    const matCrest = makeCanvasDecal('mat_saucer_crest', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#1C1826';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - w * 0.28);
        ctx2d.lineTo(cx + w * 0.24, cy + w * 0.16);
        ctx2d.lineTo(cx - w * 0.24, cy + w * 0.16);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy + w * 0.02, w * 0.085, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI-09', cx, cy + w * 0.34, w * 0.62);
    }, {
        width: 512, height: 512, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('saucer_forward_crest', upperHull, matCrest, [0.34 * S, 0.34 * S], {
        face: '+y', shape: 'circle', offsetUV: [0, -L.rCoreHull * 0.52],
        surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: floatPivot
    });

    // 9. Standard Sockets & Colliders
    addSocket('turret_muzzle', recoilPivot, [0, -0.10 * S, 0], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('thruster_fx_1', floatPivot, [0.34 * S, 0.16 * S, -L.rCoreHull * 0.74 - 0.10 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', floatPivot, [-0.34 * S, 0.16 * S, -L.rCoreHull * 0.74 - 0.10 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('port_a', floatPivot, [-L.rCoreHull * 0.92, -0.12 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', floatPivot, [L.rCoreHull * 0.92, -0.12 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(floatPivot, { name: 'col_saucer_hull', type: 'box', parentNode: floatPivot, layer: 'mechanism' });
    addAutoCollider(domeGlass, { name: 'col_saucer_dome', type: 'sphere', parentNode: floatPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}