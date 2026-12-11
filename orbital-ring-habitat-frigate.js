// Asset: orbital_ring_habitat_frigate | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: center (locked, +Z forward)
// Centrifuge habitat ring(s) spin on Z (radial_z AO); dorsal telemetry dish spins on Y (radial_y AO).

export const meta = {
    id: 'orbital_ring_habitat_frigate',
    name: 'Modular Orbital Ring-Habitat Frigate',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['spacecraft', 'frigate', 'habitat_ring', 'orbital', 'sci_fi', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'un_ceramic', options: ['un_ceramic', 'martian_amber', 'deep_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spineLength: { type: 'number', group: 'proportion', default: 6.4, min: 5.2, max: 7.6, step: 0.4 },
        ringSpokes: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasDualRings: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'UN Ceramic Frigate', values: { colorway: 'un_ceramic', accentColor: '', spineLength: 6.4, ringSpokes: 4, hasDualRings: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Scout Frigate', values: { colorway: 'martian_amber', accentColor: '', spineLength: 5.2, ringSpokes: 3, hasDualRings: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Dual-Ring Colony Cruiser', values: { colorway: 'un_ceramic', accentColor: '', spineLength: 7.6, ringSpokes: 6, hasDualRings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Deep Orbit Night Ops', values: { colorway: 'deep_stealth', accentColor: '#00E5FF', spineLength: 6.8, ringSpokes: 4, hasDualRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Martian 5-Spoke Frigate', values: { colorway: 'martian_amber', accentColor: '#FF9E2C', spineLength: 6.0, ringSpokes: 5, hasDualRings: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['orbital_docking_tug', 'modular_solar_relay_satellite', 'cryo_fuel_depot_station', 'zero_g_eva_shuttle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['un_ceramic', 'martian_amber', 'deep_stealth'], 'un_ceramic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spineLength = clamp(options.spineLength, 5.2, 7.6, 6.4);
    const ringSpokes = clampInt(options.ringSpokes, 3, 6, 4);
    const hasDualRings = options.hasDualRings !== undefined ? Boolean(options.hasDualRings) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, spineLength, ringSpokes, hasDualRings, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        un_ceramic: { hull: '#E6ECF2', frame: '#3A4350', armor: '#252B34', foil: '#D4A24C', radiator: '#1F3A52', glow: '#00E5FF', stripe: '#2F6FD6' },
        martian_amber: { hull: '#C76D4A', frame: '#363B44', armor: '#23262D', foil: '#D8A85A', radiator: '#3E2B26', glow: '#FF9E2C', stripe: '#E8B858' },
        deep_stealth: { hull: '#343D4B', frame: '#222832', armor: '#181C23', foil: '#8C9AA8', radiator: '#1B2430', glow: '#00E5FF', stripe: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.un_ceramic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const len = spineLength * S;
    const halfL = len * 0.5;
    const L = strictLayout({
        S, len, halfL, ringSpokes, hasDualRings,
        rSpine: 0.24 * S,
        rHub: 0.42 * S,
        rRing: 1.56 * S,
        rRingAft: 1.34 * S,
        ringTubeR: 0.125 * S,
        zRingFwd: hasDualRings ? 0.42 * S : 0.08 * S,
        zRingAft: -0.78 * S,
        zDockNode: halfL * 0.46,
        zBowBase: halfL * 0.52,
        zReactor: -halfL * 0.62,
        zNozzleRear: -halfL,
        rNozzleMain: 0.34 * S,
        rNozzleSide: 0.19 * S,
        rDish: 0.32 * S,
        radSpan: 1.25 * S
    });

    const smooth = roleProfile.smoothness || 2.4;
    const matHull = makeMat('mat_frigate_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.40, metalness: 0.14, hdrClearcoat: 0.42, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_frigate_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.56, metalness: 0.44, hdrMetalness: 0.80, microKind: 'carbon_weave'
    });
    const matArmor = makeMat('mat_frigate_armor', 'secondary_trim', {
        color: pal.armor, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matFoil = makeMat('mat_frigate_foil', 'metal_hardware', {
        color: pal.foil, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRingHull = makeMat('mat_frigate_ring_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.38, metalness: 0.14, hdrClearcoat: 0.45, microKind: 'panel_lines', aoAxis: 'radial_z'
    });
    const matRingTrim = makeMat('mat_frigate_ring_trim', 'metal_hardware', {
        color: pal.frame, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_z'
    });
    const matRingFoil = makeMat('mat_frigate_ring_foil', 'metal_hardware', {
        color: pal.foil, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matRadar = makeMat('mat_frigate_radar', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matRadiator = makeMat('mat_frigate_radiator', 'metal_hardware', {
        color: pal.radiator, roughness: 0.22, metalness: 0.48, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matGlass = makeMat('mat_frigate_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_frigate_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_frigate_beacon', 'emissive_core', {
        color: '#FF3B6B', roughness: 0.14, metalness: 0.06,
        emissive: '#FF3B6B', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF3B6B', dayEmissiveIntensity: 0.25, nightEmissive: '#FF3B6B', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.un_ceramic;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_frigate_hull) matByName.mat_frigate_hull.color.set(p.hull);
        if (matByName.mat_frigate_ring_hull) matByName.mat_frigate_ring_hull.color.set(p.hull);
        if (matByName.mat_frigate_frame) matByName.mat_frigate_frame.color.set(p.frame);
        if (matByName.mat_frigate_ring_trim) matByName.mat_frigate_ring_trim.color.set(p.frame);
        if (matByName.mat_frigate_armor) matByName.mat_frigate_armor.color.set(p.armor);
        if (matByName.mat_frigate_foil) matByName.mat_frigate_foil.color.set(p.foil);
        if (matByName.mat_frigate_ring_foil) matByName.mat_frigate_ring_foil.color.set(p.foil);
        if (matByName.mat_frigate_radiator) matByName.mat_frigate_radiator.color.set(p.radiator);
        if (matByName.mat_frigate_glow) {
            matByName.mat_frigate_glow.color.set(gx);
            setDayEmissive(matByName.mat_frigate_glow, gx, 0.35);
            setNightEmissive(matByName.mat_frigate_glow, gx, 1.55);
        }
    });

    // ---- 1. Central Modular Spine & Pressurized Core ----
    const spineStartZ = L.zReactor + 0.18 * S;
    const spineEndZ = L.zBowBase + 0.12 * S;
    const spineSpan = spineEndZ - spineStartZ;
    const spineLathe = makeLatheProfile([
        [0, 0], [L.rSpine * 1.15, 0], [L.rSpine * 1.15, 0.12 * S],
        [L.rSpine, 0.16 * S], [L.rSpine, spineSpan - 0.16 * S],
        [L.rSpine * 1.15, spineSpan - 0.12 * S], [L.rSpine * 1.15, spineSpan], [0, spineSpan]
    ], lodSeg(16, 10));
    spineLathe.rotateX(Math.PI * 0.5);
    const spineCore = markNamedPart(makeMesh('frigate_spine_core', spineLathe, matFrame));
    spineCore.position.set(0, 0, spineStartZ);
    animGroup.add(spineCore);
    spineLathe.dispose();

    const trussOffset = L.rSpine + 0.13 * S;
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            makeStrutBetween(
                `spine_longeron_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`,
                [sx * trussOffset, sy * trussOffset, spineStartZ + 0.04 * S],
                [sx * trussOffset, sy * trussOffset, spineEndZ - 0.04 * S],
                0.036 * S, matArmor, { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
            );
        }
    }

    const collarGeo = makeLatheProfile([
        [0, -0.06 * S], [L.rSpine + 0.17 * S, -0.06 * S], [L.rSpine + 0.19 * S, -0.02 * S],
        [L.rSpine + 0.19 * S, 0.02 * S], [L.rSpine + 0.17 * S, 0.06 * S], [0, 0.06 * S]
    ], lodSeg(14, 10));
    collarGeo.rotateX(Math.PI * 0.5);
    const bulkheadZs = [spineStartZ + 0.35 * S, L.zDockNode - 0.38 * S, L.zDockNode + 0.32 * S];
    for (let i = 0; i < bulkheadZs.length; i++) {
        const bRing = makeMesh(`spine_bulkhead_${i + 1}`, collarGeo, matFoil);
        bRing.position.set(0, 0, bulkheadZs[i]);
        animGroup.add(bRing);
    }
    collarGeo.dispose();

    // ---- 2. Forward Command Module, Bow Hull & Lateral Docking Node ----
    const dockBlock = markNamedPart(makeMesh(
        'frigate_docking_hub',
        bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.72 * S, 0.78 * S, 0.05 * S, 2, smooth)),
        matHull
    ));
    dockBlock.position.set(0, 0, L.zDockNode);
    animGroup.add(dockBlock);

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.04 * S], [0.135 * S, 0.04 * S],
        [0.135 * S, 0.18 * S], [0.155 * S, 0.18 * S], [0.155 * S, 0.22 * S], [0, 0.22 * S]
    ], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const portMesh = markNamedPart(makeMesh(`docking_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFoil));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * 0.44 * S, 0, L.zDockNode);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    const bowLen = L.halfL - L.zBowBase;
    const bowPts = [
        [0, 0, L.zBowBase - 0.06 * S],
        [0, 0.02 * S, L.zBowBase + bowLen * 0.36],
        [0, 0.03 * S, L.zBowBase + bowLen * 0.76],
        [0, 0, L.halfL - 0.10 * S]
    ];
    const bowGeo = bakeConvexEdgeHighlight(makeLoftSurface(bowPts, [
        { t: 0.0, profile: 'rect', scaleX: 0.52 * S, scaleY: 0.38 * S },
        { t: 0.38, profile: 'rect', scaleX: 0.48 * S, scaleY: 0.36 * S },
        { t: 0.78, profile: 'rect', scaleX: 0.34 * S, scaleY: 0.26 * S },
        { t: 1.0, profile: 'circle', scale: 0.20 * S }
    ], { tubularSeg: 14, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }));
    const bowHull = markNamedPart(makeMesh('frigate_bow_hull', bowGeo, matHull));
    animGroup.add(bowHull);
    bowGeo.dispose();

    const noseDockGeo = makeLatheProfile([
        [0, 0], [0.21 * S, 0], [0.21 * S, 0.06 * S], [0.17 * S, 0.07 * S],
        [0.17 * S, 0.14 * S], [0.19 * S, 0.16 * S], [0, 0.16 * S]
    ], lodSeg(14, 10));
    noseDockGeo.rotateX(Math.PI * 0.5);
    const noseCollar = makeMesh('bow_docking_collar', noseDockGeo, matFoil);
    noseCollar.position.set(0, 0, L.halfL - 0.12 * S);
    animGroup.add(noseCollar);
    noseDockGeo.dispose();

    const bridgeTower = markNamedPart(makeMesh(
        'frigate_command_bridge',
        bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.34 * S, 0.78 * S, 0.045 * S, 2, smooth, 0.88)),
        matHull
    ));
    bridgeTower.position.set(0, 0.44 * S, L.zBowBase + bowLen * 0.44);
    animGroup.add(bridgeTower);

    const bridgeVisorBay = makeMesh(
        'bridge_viewport_bay',
        makeRecessedPanel(0.46 * S, 0.14 * S, 0.07 * S, 0.022 * S, 0.04 * S, 0.008 * S),
        matArmor
    );
    bridgeVisorBay.position.set(0, 0.47 * S, L.zBowBase + bowLen * 0.44 + 0.37 * S);
    const bridgeGlass = makeMesh(
        'bridge_viewport_glass',
        makeRoundedBox(0.40 * S, 0.095 * S, 0.024 * S, 0.008 * S, 1, 2.5),
        matGlass, false
    );
    bridgeGlass.position.set(0, 0.47 * S, L.zBowBase + bowLen * 0.44 + 0.39 * S);
    const bridgeConsoleGlow = makeMesh(
        'bridge_console_glow',
        makeRoundedBox(0.32 * S, 0.045 * S, 0.018 * S, 0.006 * S, 1, 2.5),
        matGlow, false
    );
    bridgeConsoleGlow.position.set(0, 0.45 * S, L.zBowBase + bowLen * 0.44 + 0.36 * S);
    animGroup.add(bridgeVisorBay, bridgeGlass, bridgeConsoleGlow);

    // Hero Asymmetry: Starboard (-X) deep-space sensor mast + Port (+X) EVA airlock blister
    const sensorMastBase = makeMesh(
        'bow_sensor_mast_base',
        makeRoundedBox(0.14 * S, 0.14 * S, 0.28 * S, 0.02 * S, 2, 2.5),
        matFrame
    );
    sensorMastBase.position.set(-0.46 * S, 0.12 * S, L.zBowBase + bowLen * 0.56);
    const sensorBoom = makeStrutBetween(
        'bow_sensor_boom',
        [-0.48 * S, 0.12 * S, L.zBowBase + bowLen * 0.56],
        [-0.58 * S, 0.20 * S, L.halfL + 0.18 * S],
        [0.026 * S, 0.012 * S], matFoil, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
    const sensorTip = makeMesh('bow_sensor_beacon', new THREE.SphereGeometry(0.032 * S, 10, 8), matBeacon, false);
    sensorTip.position.set(-0.58 * S, 0.20 * S, L.halfL + 0.18 * S);
    const evaHatch = makeMesh(
        'bow_eva_airlock',
        makeRecessedPanel(0.09 * S, 0.26 * S, 0.34 * S, 0.024 * S, 0.04 * S, 0.008 * S, { upAxis: '+x' }),
        matFrame
    );
    evaHatch.position.set(0.47 * S, -0.02 * S, L.zBowBase + bowLen * 0.38);
    animGroup.add(sensorMastBase, sensorBoom, sensorTip, evaHatch);

    // 512px Hull Registry Decal on Forward Docking Hub Flanks
    const matRegistry = makeCanvasDecal('mat_frigate_registry', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.armor;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(0, 0, w, h * 0.22);
        ctx2d.fillStyle = '#F5F8FC';
        ctx2d.font = 'bold 78px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ORV-09', w * 0.5, h * 0.54, w * 0.86);
        ctx2d.fillStyle = pal.foil;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('HABITAT FRIGATE', w * 0.5, h * 0.82, w * 0.86);
    }, { width: 512, height: 256, transparent: false, roughness: 0.42, metalness: 0.10 });
    mountSurfaceDecal('hull_registry_top', dockBlock, matRegistry, [0.58 * S, 0.28 * S], {
        face: '+y', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // ---- 3. Dorsal Rotating Telemetry Dish (`rotor_pivot` on Y, clear of ring sweep) ----
    const radarZ = L.zBowBase + bowLen * 0.28;
    const radarPedestal = makeMesh(
        'radar_pedestal',
        makeLatheProfile([[0, 0], [0.14 * S, 0], [0.12 * S, 0.14 * S], [0.08 * S, 0.18 * S], [0, 0.18 * S]], 12),
        matFrame
    );
    radarPedestal.position.set(0, 0.58 * S, radarZ);
    animGroup.add(radarPedestal);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, 0.78 * S, radarZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const dishGeo = makeLatheProfile([
        [0, 0], [0.09 * S, 0.01 * S], [0.22 * S, 0.05 * S], [L.rDish, 0.13 * S],
        [L.rDish, 0.15 * S], [0.20 * S, 0.08 * S], [0.06 * S, 0.04 * S], [0, 0.04 * S]
    ], lodSeg(18, 12));
    dishGeo.rotateX(Math.PI * 0.36);
    const dishMesh = markNamedPart(makeMesh('telemetry_radar_dish', dishGeo, matRadar));
    const feedHorn = makeStrutBetween('radar_feed_horn', [0, 0.02 * S, 0], [0, 0.14 * S, 0.22 * S], [0.016 * S, 0.010 * S], matFoil, { embed: 0.015 * S, parent: rotorPivot });
    const feedTip = makeMesh('radar_feed_tip', new THREE.SphereGeometry(0.028 * S, 8, 6), matGlow, false);
    feedTip.position.set(0, 0.14 * S, 0.22 * S);
    rotorPivot.add(dishMesh, feedHorn, feedTip);
    dishGeo.dispose();

    // ---- 4. Centrifugal Rotating Habitat Ring Builder (Inline inside buildAsset) ----
    const buildHabitatRing = (pivotName, zCenter, rRing, spinRpm, spokeCount) => {
        const ringPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [0, 0, zCenter], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));

        const hubGeo = makeLatheProfile([
            [0, -0.24 * S], [L.rHub * 0.86, -0.24 * S], [L.rHub, -0.18 * S],
            [L.rHub, 0.18 * S], [L.rHub * 0.86, 0.24 * S], [0, 0.24 * S]
        ], lodSeg(18, 12));
        hubGeo.rotateX(Math.PI * 0.5);
        ringPivot.add(markNamedPart(makeMesh(`${pivotName}_hub`, hubGeo, matRingTrim)));
        hubGeo.dispose();

        const rimGeo = new THREE.TorusGeometry(rRing, L.ringTubeR, 10, lodSeg(32, 20));
        ringPivot.add(markNamedPart(makeMesh(`${pivotName}_torus`, rimGeo, matRingHull)));
        rimGeo.dispose();

        const innerTrackGeo = new THREE.TorusGeometry(rRing - L.ringTubeR * 1.05, 0.036 * S, 8, lodSeg(28, 18));
        ringPivot.add(makeMesh(`${pivotName}_inner_track`, innerTrackGeo, matRingFoil));
        innerTrackGeo.dispose();

        const podW = 0.58 * S;
        const podH = 0.34 * S;
        const podD = 0.44 * S;
        const podBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(podW, podH, podD, 0.045 * S, 2, smooth));
        const podCapGeo = makeRoundedBox(podW + 0.025 * S, podH * 0.42, podD + 0.025 * S, 0.02 * S, 1, 2.5);
        const podGlassGeo = makeRoundedBox(podW * 0.66, podH * 0.26, podD + 0.03 * S, 0.01 * S, 1, 2.5);
        const podGlowGeo = makeRoundedBox(podW * 0.58, podH * 0.14, podD + 0.016 * S, 0.008 * S, 1, 2.5);

        for (let i = 0; i < spokeCount; i++) {
            const ang = (i / spokeCount) * Math.PI * 2;
            const c = Math.cos(ang);
            const s = Math.sin(ang);

            makeStrutBetween(
                `${pivotName}_spoke_${i + 1}`,
                [c * (L.rHub * 0.85), s * (L.rHub * 0.85), 0],
                [c * (rRing - L.ringTubeR * 0.5), s * (rRing - L.ringTubeR * 0.5), 0],
                0.068 * S, matRingTrim, { embed: 0.04 * S, radialSeg: 10, parent: ringPivot }
            );

            // Habitat module pod seated on ring at each spoke junction
            const podGroup = makeGroup(`${pivotName}_pod_${i + 1}`);
            podGroup.position.set(c * rRing, s * rRing, 0);
            podGroup.rotation.z = ang - Math.PI * 0.5;
            podGroup.add(makeMesh(`${pivotName}_pod_hull_${i + 1}`, podBodyGeo, matRingHull));
            podGroup.add(makeMesh(`${pivotName}_pod_trim_${i + 1}`, podCapGeo, matRingTrim));
            const winGlass = makeMesh(`${pivotName}_pod_glass_${i + 1}`, podGlassGeo, matGlass, false);
            winGlass.position.set(0, -0.02 * S, 0);
            const winGlow = makeMesh(`${pivotName}_pod_glow_${i + 1}`, podGlowGeo, matGlow, false);
            winGlow.position.set(0, -0.02 * S, 0);
            podGroup.add(winGlass, winGlow);
            ringPivot.add(podGroup);

            // Mid-arc secondary hydroponic / solar blister between spokes
            const midAng = ang + Math.PI / spokeCount;
            const mc = Math.cos(midAng);
            const ms = Math.sin(midAng);
            const subPod = makeMesh(`${pivotName}_hydro_bay_${i + 1}`, podCapGeo, matRingFoil);
            subPod.scale.set(0.72, 1.35, 0.78);
            subPod.position.set(mc * rRing, ms * rRing, 0);
            subPod.rotation.z = midAng - Math.PI * 0.5;
            ringPivot.add(subPod);
        }

        podBodyGeo.dispose();
        podCapGeo.dispose();
        podGlassGeo.dispose();
        podGlowGeo.dispose();
        return ringPivot;
    };

    const ringOuterPivot = buildHabitatRing('ring_outer_pivot', L.zRingFwd, L.rRing, 8, L.ringSpokes);
    let ringInnerPivot = null;
    if (L.hasDualRings) {
        ringInnerPivot = buildHabitatRing('ring_inner_pivot', L.zRingAft, L.rRingAft, -6, Math.max(3, L.ringSpokes - 1));
    } else {
        // Modular cryo-fuel canisters mounted on spine when single-ring configuration is active
        const tankGeo = makeLatheProfile([
            [0, -0.34 * S], [0.14 * S, -0.34 * S], [0.18 * S, -0.26 * S],
            [0.18 * S, 0.26 * S], [0.14 * S, 0.34 * S], [0, 0.34 * S]
        ], 12);
        tankGeo.rotateX(Math.PI * 0.5);
        for (let t = 0; t < 4; t++) {
            const ta = (t / 4) * Math.PI * 2 + Math.PI * 0.25;
            const tx = Math.cos(ta) * (L.rSpine + 0.24 * S);
            const ty = Math.sin(ta) * (L.rSpine + 0.24 * S);
            const tank = makeMesh(`cryo_tank_${t + 1}`, tankGeo, matFoil);
            tank.position.set(tx, ty, L.zRingAft);
            animGroup.add(tank);
            makeStrutBetween(`cryo_tank_brace_${t + 1}`, [0, 0, L.zRingAft], [tx, ty, L.zRingAft], 0.032 * S, matFrame, { embed: 0.03 * S, parent: animGroup });
        }
        tankGeo.dispose();
    }

    // ---- 5. Aft Fusion Engineering Section, `core_pivot` & Thermal Radiator Wings ----
    const reactorBox = markNamedPart(makeMesh(
        'frigate_reactor_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.88 * S, 1.08 * S, 0.06 * S, 2, smooth)),
        matHull
    ));
    reactorBox.position.set(0, 0, L.zReactor);
    animGroup.add(reactorBox);

    for (const sy of [-1, 1]) {
        const louver = makeMesh(
            `reactor_louver_${sy > 0 ? 'top' : 'bot'}`,
            makeRecessedPanel(0.68 * S, 0.08 * S, 0.66 * S, 0.03 * S, 0.04 * S, 0.008 * S, { upAxis: sy > 0 ? '+y' : '-y' }),
            matArmor
        );
        louver.position.set(0, sy * 0.43 * S, L.zReactor);
        animGroup.add(louver);
    }

    // Magnetic Fusion Core (`core_pivot` standard energy core node)
    const coreZ = L.zReactor - 0.64 * S;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreTorusGeo = new THREE.TorusGeometry(0.24 * S, 0.065 * S, 10, 20);
    corePivot.add(markNamedPart(makeMesh('fusion_plasma_core', coreTorusGeo, matGlow, false)));
    coreTorusGeo.dispose();

    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            makeStrutBetween(
                `reactor_cage_rib_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`,
                [sx * 0.38 * S, sy * 0.34 * S, L.zReactor - 0.46 * S],
                [sx * 0.30 * S, sy * 0.26 * S, L.zNozzleRear + 0.42 * S],
                0.038 * S, matFrame, { embed: 0.04 * S, radialSeg: 8, parent: animGroup }
            );
        }
    }

    // Triple Fusion Drive Nozzles (Center main + 2 lateral vernier bells)
    const nozzleRearPlate = makeMesh(
        'thruster_manifold_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.72 * S, 0.22 * S, 0.04 * S, 2, 2.5)),
        matArmor
    );
    nozzleRearPlate.position.set(0, 0, L.zNozzleRear + 0.42 * S);
    animGroup.add(nozzleRearPlate);

    const buildNozzleBell = (name, xPos, yPos, rBell, length) => {
        const bellGeo = makeLatheProfile([
            [0, 0], [rBell * 0.56, 0], [rBell * 0.78, length * 0.45],
            [rBell, length], [rBell * 0.86, length], [rBell * 0.52, length * 0.28], [0, length * 0.22]
        ], lodSeg(18, 12));
        bellGeo.rotateX(-Math.PI * 0.5);
        const bell = markNamedPart(makeMesh(name, bellGeo, matFrame));
        bell.position.set(xPos, yPos, L.zNozzleRear + 0.36 * S);
        const throatGeo = makeLatheProfile([[0, 0], [rBell * 0.62, 0], [rBell * 0.48, 0.08 * S], [0, 0.08 * S]], 12);
        throatGeo.rotateX(-Math.PI * 0.5);
        const throat = makeMesh(`${name}_plasma`, throatGeo, matGlow, false);
        throat.position.set(xPos, yPos, L.zNozzleRear + 0.36 * S - length * 0.42);
        animGroup.add(bell, throat);
        bellGeo.dispose();
        throatGeo.dispose();
    };

    buildNozzleBell('thruster_nozzle_main', 0, 0, L.rNozzleMain, 0.44 * S);
    buildNozzleBell('thruster_nozzle_l', 0.46 * S, 0, L.rNozzleSide, 0.34 * S);
    buildNozzleBell('thruster_nozzle_r', -0.46 * S, 0, L.rNozzleSide, 0.34 * S);

    // 4 X-Wing Thermal Radiator & Photovoltaic Arrays (strictly aft of ring sweep)
    const radPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.radSpan, 0.032 * S, 0.56 * S, 0.008 * S, 1, 2.6));
    const radRibGeo = makeRoundedBox(L.radSpan + 0.04 * S, 0.052 * S, 0.055 * S, 0.008 * S, 1, 2.5);
    const radAngles = [Math.PI * 0.22, Math.PI * 0.78, -Math.PI * 0.22, -Math.PI * 0.78];
    for (let w = 0; w < 4; w++) {
        const wa = radAngles[w];
        const wingGroup = makeGroup(`radiator_wing_${w + 1}`);
        wingGroup.position.set(Math.cos(wa) * 0.52 * S, Math.sin(wa) * 0.52 * S, L.zReactor - 0.14 * S);
        wingGroup.rotation.z = wa;
        const panel = makeMesh(`radiator_panel_${w + 1}`, radPanelGeo, matRadiator);
        panel.position.set(L.radSpan * 0.5 + 0.08 * S, 0, 0);
        const rib = makeMesh(`radiator_boom_${w + 1}`, radRibGeo, matFoil);
        rib.position.set(L.radSpan * 0.5 + 0.06 * S, 0, 0);
        const tipLight = makeMesh(`radiator_tip_beacon_${w + 1}`, new THREE.SphereGeometry(0.028 * S, 8, 6), w < 2 ? matGlow : matBeacon, false);
        tipLight.position.set(L.radSpan + 0.11 * S, 0, 0);
        wingGroup.add(panel, rib, tipLight);
        animGroup.add(wingGroup);
    }
    radPanelGeo.dispose();
    radRibGeo.dispose();

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-0.66 * S, 0, L.zDockNode], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.66 * S, 0, L.zDockNode], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx_1', animGroup, [0, 0, L.zNozzleRear - 0.10 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', animGroup, [0.46 * S, 0, L.zNozzleRear], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_3', animGroup, [-0.46 * S, 0, L.zNozzleRear], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addCollider({
        name: 'col_frigate_spine', type: 'box', parentNode: animGroup,
        center: [0, 0, 0], halfExtents: [0.64 * S, 0.58 * S, L.halfL], layer: 'mechanism'
    });
    addAutoCollider(ringOuterPivot, { name: 'col_ring_outer', type: 'box', parentNode: ringOuterPivot, layer: 'mechanism' });
    if (ringInnerPivot) {
        addAutoCollider(ringInnerPivot, { name: 'col_ring_inner', type: 'box', parentNode: ringInnerPivot, layer: 'mechanism' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}