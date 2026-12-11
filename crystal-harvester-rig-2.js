// Asset: crystal_harvester_rig | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 16C_precision_machinery | rotary_mechanism | bottom-center
// Focal: Vertical rotary crystal auger, resonant focus core, asymmetric collector pod & gantry rotor

export const meta = {
    id: 'crystal_harvester_rig',
    name: 'Crystal Harvester Rig',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'crystal_extraction'],
    sceneTags: ['crystal', 'harvester', 'mining', 'drill', 'rig', 'machinery', 'scifi', 'space'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_amber', options: ['orbital_amber', 'void_titanium', 'hazard_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        drillBlades: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasCollectorPod: { type: 'boolean', group: 'structure', default: true },
        hasOverheadGantry: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Amber Rig',
            values: { colorway: 'orbital_amber', accentColor: '', drillBlades: 6, hasCollectorPod: true, hasOverheadGantry: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Auger',
            values: { colorway: 'void_titanium', accentColor: '', drillBlades: 4, hasCollectorPod: false, hasOverheadGantry: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 8-Blade Extractor',
            values: { colorway: 'hazard_cobalt', accentColor: '', drillBlades: 8, hasCollectorPod: true, hasOverheadGantry: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Resonance',
            values: { colorway: 'orbital_amber', accentColor: '#00E5FF', drillBlades: 6, hasCollectorPod: true, hasOverheadGantry: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Stripped Gantry Frame',
            values: { colorway: 'void_titanium', accentColor: '#FF3B6B', drillBlades: 6, hasCollectorPod: false, hasOverheadGantry: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orbital_ore_refinery', 'exoplanet_drill_crawler', 'plasma_conduit_manifold', 'lunar_cargo_loader'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_amber', 'void_titanium', 'hazard_cobalt'], 'orbital_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const drillBlades = clampInt(options.drillBlades, 4, 8, 6);
    const hasCollectorPod = options.hasCollectorPod !== undefined ? Boolean(options.hasCollectorPod) : true;
    const hasOverheadGantry = options.hasOverheadGantry !== undefined ? Boolean(options.hasOverheadGantry) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, drillBlades, hasCollectorPod, hasOverheadGantry, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_amber: { hull: '#D48A2C', frame: '#363D47', trim: '#B8C4D0', brass: '#D4A24C', stone: '#32363F', rubber: '#22262E', crystal: '#00E5FF', beacon: '#FF9E2C' },
        void_titanium: { hull: '#7E8C9E', frame: '#2B313B', trim: '#DCE4EC', brass: '#C8A45D', stone: '#2D3038', rubber: '#1D2026', crystal: '#B84DFF', beacon: '#00E5FF' },
        hazard_cobalt: { hull: '#2F6FD6', frame: '#323944', trim: '#C6D2DE', brass: '#E0A83E', stone: '#30343C', rubber: '#20242C', crystal: '#38F2A8', beacon: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_amber;
    const crystalHex = resolveHex(accentColor, pal.crystal);
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        S,
        drillBlades,
        hasCollectorPod,
        hasOverheadGantry,
        baseH: 0.22 * S,
        rBase: 0.92 * S,
        colSpanX: 0.68 * S,
        colW: 0.22 * S,
        colD: 0.26 * S,
        colH: 1.56 * S,
        crossheadY: 1.72 * S,
        drillHubY: 0.96 * S,
        rDrill: 0.34 * S,
        rChamber: 0.26 * S,
        chamberBotY: 1.04 * S,
        chamberTopY: 1.64 * S,
        rearPackZ: -0.52 * S,
        rearPackY: 0.72 * S,
        portY: 0.68 * S,
        rPod: 0.25 * S,
        podX: -1.04 * S,
        podZ: -0.14 * S,
        gantryTopY: 2.26 * S,
        rTopRotor: 0.34 * S,
        rDial: 0.11 * S
    });

    const smoothVal = roleProfile.smoothness || 2.45;
    const matHull = makeMat('mat_harv_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.42, metalness: 0.18, hdrMetalness: 0.36, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_harv_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matMachined = makeMat('mat_harv_machined', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_harv_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRotorMetal = makeMat('mat_harv_rotor_metal', 'metal_hardware', {
        color: pal.trim, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matRotorDark = makeMat('mat_harv_rotor_dark', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_y'
    });
    const matStone = makeMat('mat_harv_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.03
    });
    const matRubber = makeMat('mat_harv_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_harv_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matCrystal = makeMat('mat_harv_crystal', 'emissive_core', {
        color: crystalHex, roughness: 0.12, metalness: 0.12,
        emissive: crystalHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.35,
        nightEmissive: crystalHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true, aoAxis: 'radial_y'
    });
    const matBeacon = makeMat('mat_harv_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.60 : 0.28,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.28,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_amber;
        const cHex = rHex(applied.accentColor, p.crystal);
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_harv_hull) matByName.mat_harv_hull.color.set(p.hull);
        if (matByName.mat_harv_frame) matByName.mat_harv_frame.color.set(p.frame);
        if (matByName.mat_harv_machined) matByName.mat_harv_machined.color.set(p.trim);
        if (matByName.mat_harv_rotor_metal) matByName.mat_harv_rotor_metal.color.set(p.trim);
        if (matByName.mat_harv_rotor_dark) matByName.mat_harv_rotor_dark.color.set(p.frame);
        if (matByName.mat_harv_brass) matByName.mat_harv_brass.color.set(p.brass);
        if (matByName.mat_harv_crystal) {
            matByName.mat_harv_crystal.color.set(cHex);
            setDayEmissive(matByName.mat_harv_crystal, cHex, 0.35);
            setNightEmissive(matByName.mat_harv_crystal, cHex, 1.55);
        }
        if (matByName.mat_harv_beacon) {
            matByName.mat_harv_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_harv_beacon, bHex, 0.28);
            setNightEmissive(matByName.mat_harv_beacon, bHex, 1.60);
        }
    });

    // 1. Primary Base Ring & Outrigger Stabilizer Feet
    const baseOctPts = [];
    for (let i = 0; i < 8; i++) {
        const ang = (i + 0.5) * (Math.PI * 0.25);
        baseOctPts.push([Math.cos(ang) * L.rBase, Math.sin(ang) * L.rBase]);
    }
    const baseRingHole = [];
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        baseRingHole.push([Math.cos(ang) * 0.44 * S, Math.sin(ang) * 0.44 * S]);
    }
    const basePlinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(baseOctPts, L.baseH, 0.025 * S, {
        axis: 'y', bevelSegments: 2, cornerRadius: 0.05 * S, holes: [baseRingHole]
    }));
    const basePlinth = markNamedPart(makeMesh('harv_base_plinth', basePlinthGeo, matFrame));
    basePlinth.position.set(0, L.baseH * 0.5 + 0.04 * S, 0);
    animGroup.add(basePlinth);
    basePlinthGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0.42 * S, 0], [0.54 * S, 0], [0.56 * S, 0.06 * S], [0.50 * S, 0.11 * S], [0.42 * S, 0.11 * S]
    ], 16);
    const wellCollar = markNamedPart(makeMesh('harv_well_collar', collarGeo, matHull));
    wellCollar.position.set(0, L.baseH + 0.03 * S, 0);
    animGroup.add(wellCollar);
    collarGeo.dispose();

    const footPadGeo = makeRoundedBox(0.32 * S, 0.07 * S, 0.34 * S, 0.02 * S, 2, smoothVal);
    const footShoeGeo = makeRoundedBox(0.24 * S, 0.09 * S, 0.26 * S, 0.02 * S, 2, smoothVal);
    const legAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
    for (let i = 0; i < 4; i++) {
        const ang = legAngles[i];
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);
        const footX = cx * 1.16 * S;
        const footZ = cz * 1.16 * S;
        const pad = makeMesh(`harv_outrigger_pad_${i + 1}`, footPadGeo, matRubber);
        pad.position.set(footX, 0.035 * S, footZ);
        pad.rotation.y = -ang + Math.PI * 0.5;
        const shoe = makeMesh(`harv_outrigger_shoe_${i + 1}`, footShoeGeo, matHull);
        shoe.position.set(footX, 0.105 * S, footZ);
        shoe.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(pad, shoe);
        makeStrutBetween(
            `harv_outrigger_arm_${i + 1}`,
            [cx * 0.76 * S, L.baseH + 0.08 * S, cz * 0.76 * S],
            [footX, 0.12 * S, footZ],
            [0.068 * S, 0.056 * S],
            matFrame,
            { embed: 0.04 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            `harv_outrigger_piston_${i + 1}`,
            [cx * 0.72 * S, L.baseH + 0.34 * S, cz * 0.72 * S],
            [cx * 1.02 * S, 0.14 * S, cz * 1.02 * S],
            [0.036 * S, 0.032 * S],
            matMachined,
            { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
        );
    }
    footPadGeo.dispose();
    footShoeGeo.dispose();

    // 2. Central Basalt Rock Bed & Raw Harvest Crystal Cluster
    const rockBedGeo = makeFaceted(makeLatheProfile([
        [0, 0], [0.46 * S, 0], [0.44 * S, 0.10 * S], [0.34 * S, 0.18 * S], [0, 0.16 * S]
    ], 9));
    const rockBed = markNamedPart(makeMesh('harv_basalt_vein', rockBedGeo, matStone));
    rockBed.position.set(0, 0.01 * S, 0);
    animGroup.add(rockBed);
    rockBedGeo.dispose();

    const shardSpecs = [
        { pos: [0.06 * S, 0.12 * S, 0.05 * S], r: 0.085 * S, h: 0.34 * S, rx: 0.14, rz: -0.18 },
        { pos: [-0.11 * S, 0.11 * S, 0.08 * S], r: 0.068 * S, h: 0.26 * S, rx: 0.26, rz: 0.22 },
        { pos: [0.09 * S, 0.11 * S, -0.10 * S], r: 0.062 * S, h: 0.24 * S, rx: -0.22, rz: -0.16 },
        { pos: [-0.08 * S, 0.10 * S, -0.09 * S], r: 0.054 * S, h: 0.20 * S, rx: -0.18, rz: 0.28 }
    ];
    for (let i = 0; i < shardSpecs.length; i++) {
        const sp = shardSpecs[i];
        const rawGeo = makeLatheProfile([
            [0, 0], [sp.r * 0.85, 0], [sp.r, sp.h * 0.62], [0, sp.h]
        ], 6);
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(rawGeo, true), 0.18);
        const shard = makeMesh(`harv_vein_crystal_${i + 1}`, shardGeo, matCrystal);
        shard.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
        shard.rotation.set(sp.rx + (rand() - 0.5) * 0.05, i * 1.1, sp.rz + (rand() - 0.5) * 0.05);
        animGroup.add(shard);
        shardGeo.dispose();
    }

    // 3. Twin Derrick Columns, Crosshead & Recessed Containment Bay
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.colH, L.colD, 0.03 * S, 2, smoothVal));
    const colCapGeo = makeRoundedBox(L.colW + 0.04 * S, 0.10 * S, L.colD + 0.04 * S, 0.02 * S, 2, smoothVal);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const col = markNamedPart(makeMesh(`harv_derrick_col_${tag}`, colGeo, matHull));
        col.position.set(sgn * L.colSpanX, L.baseH + L.colH * 0.5, 0);
        const cap = makeMesh(`harv_col_collar_${tag}`, colCapGeo, matFrame);
        cap.position.set(sgn * L.colSpanX, L.baseH + 0.16 * S, 0);
        animGroup.add(col, cap);
        makeStrutBetween(
            `harv_guide_rail_${tag}`,
            [sgn * (L.colSpanX - 0.14 * S), L.baseH + 0.18 * S, 0],
            [sgn * (L.colSpanX - 0.14 * S), L.crossheadY - 0.06 * S, 0],
            [0.028 * S, 0.028 * S],
            matMachined,
            { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
        );
    }
    colGeo.dispose();
    colCapGeo.dispose();

    const crossheadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colSpanX * 2 + 0.34 * S, 0.20 * S, 0.44 * S, 0.035 * S, 2, smoothVal));
    const crosshead = markNamedPart(makeMesh('harv_crosshead_beam', crossheadGeo, matFrame));
    crosshead.position.set(0, L.crossheadY, 0);
    animGroup.add(crosshead);
    crossheadGeo.dispose();

    const midBridgeGeo = makeRoundedBox(L.colSpanX * 2 - 0.08 * S, 0.11 * S, 0.34 * S, 0.022 * S, 2, smoothVal);
    const midBridge = makeMesh('harv_mid_yoke', midBridgeGeo, matFrame);
    midBridge.position.set(0, L.chamberBotY - 0.02 * S, 0);
    animGroup.add(midBridge);
    midBridgeGeo.dispose();

    // 4. Upper Containment Chamber (Closed Glass + Resonant Core Pivot)
    const chamberCapGeo = makeLatheProfile([
        [0, 0], [L.rChamber + 0.05 * S, 0], [L.rChamber + 0.05 * S, 0.06 * S], [L.rChamber - 0.02 * S, 0.09 * S], [0, 0.09 * S]
    ], 16);
    const chamberBotCap = makeMesh('harv_chamber_cap_bot', chamberCapGeo, matMachined);
    chamberBotCap.position.set(0, L.chamberBotY + 0.02 * S, 0);
    const chamberTopCap = makeMesh('harv_chamber_cap_top', chamberCapGeo, matMachined);
    chamberTopCap.rotation.x = Math.PI;
    chamberTopCap.position.set(0, L.chamberTopY, 0);
    animGroup.add(chamberBotCap, chamberTopCap);
    chamberCapGeo.dispose();

    const glassH = L.chamberTopY - L.chamberBotY - 0.10 * S;
    const glassGeo = makeLatheProfile([
        [0, 0], [L.rChamber, 0], [L.rChamber, glassH], [0, glassH]
    ], 18);
    const glassTube = markNamedPart(makeMesh('harv_containment_glass', glassGeo, matGlass, false));
    glassTube.position.set(0, L.chamberBotY + 0.05 * S, 0);
    animGroup.add(glassTube);
    glassGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const ang = i * ((Math.PI * 2) / 3) + Math.PI / 6;
        const gx = Math.cos(ang) * (L.rChamber + 0.032 * S);
        const gz = Math.sin(ang) * (L.rChamber + 0.032 * S);
        makeStrutBetween(
            `harv_chamber_bar_${i + 1}`,
            [gx, L.chamberBotY + 0.04 * S, gz],
            [gx, L.chamberTopY - 0.04 * S, gz],
            [0.018 * S, 0.018 * S],
            matBrass,
            { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
        );
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, (L.chamberBotY + L.chamberTopY) * 0.5, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -14, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.8 }
    }));
    const focusRawGeo = makeLatheProfile([
        [0, -0.18 * S], [0.11 * S, -0.04 * S], [0.12 * S, 0.05 * S], [0, 0.19 * S]
    ], 6);
    const focusGeo = bakeConvexEdgeHighlight(makeFaceted(focusRawGeo, true), 0.22);
    corePivot.add(markNamedPart(makeMesh('harv_focus_crystal', focusGeo, matCrystal)));
    focusGeo.dispose();
    const coreRingGeo = new THREE.TorusGeometry(0.155 * S, 0.014 * S, 8, 16);
    coreRingGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('harv_focus_ring', coreRingGeo, matBrass));
    coreRingGeo.dispose();

    // 5. Central Rotary Drill Auger Assembly (rotor_pivot, radial_y AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.drillHubY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const chuckGeo = makeLatheProfile([
        [0, -0.58 * S], [0.045 * S, -0.52 * S], [0.12 * S, -0.34 * S],
        [0.18 * S, -0.14 * S], [0.23 * S, -0.06 * S], [0.23 * S, 0.06 * S], [0, 0.06 * S]
    ], 14);
    rotorPivot.add(markNamedPart(makeMesh('harv_drill_spindle', chuckGeo, matRotorDark)));
    chuckGeo.dispose();

    const driveCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, L.rDrill * 0.92, L.rDrill * 0.76, 0.45),
        0.09 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const driveCog = markNamedPart(makeMesh('harv_drill_drive_gear', driveCogGeo, matRotorMetal));
    driveCog.position.set(0, -0.02 * S, 0);
    rotorPivot.add(driveCog);
    driveCogGeo.dispose();

    const bladePts = [
        [0, 0], [0.11 * S, 0.03 * S], [0.13 * S, 0.36 * S], [0.03 * S, 0.44 * S], [-0.01 * S, 0.34 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.028 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    for (let i = 0; i < L.drillBlades; i++) {
        const ang = (i / L.drillBlades) * Math.PI * 2;
        const blade = makeMesh(`harv_cutter_blade_${i + 1}`, bladeGeo, matRotorMetal);
        blade.position.set(Math.cos(ang) * 0.14 * S, -0.52 * S, Math.sin(ang) * 0.14 * S);
        blade.rotation.y = -ang;
        blade.rotation.z = -0.18;
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // 6. Rear Power Pack, Cooling Fins & Standard Flanged Pipe Ports (back_34 detail)
    const rearPackGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.92 * S, 0.86 * S, 0.42 * S, 0.07 * S, 0.06 * S, 0.025 * S, { upAxis: '-z' }));
    const rearPack = markNamedPart(makeMesh('harv_rear_powerpack', rearPackGeo, matFrame));
    rearPack.position.set(0, L.rearPackY, L.rearPackZ);
    animGroup.add(rearPack);
    rearPackGeo.dispose();

    const finGeo = makeRoundedBox(0.72 * S, 0.034 * S, 0.08 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`harv_heat_fin_${f + 1}`, finGeo, matMachined);
        fin.position.set(0, L.rearPackY - 0.24 * S + f * 0.14 * S, L.rearPackZ - 0.21 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0.08 * S, 0], [0.155 * S, 0], [0.155 * S, 0.038 * S],
        [0.125 * S, 0.038 * S], [0.125 * S, 0.20 * S], [0.08 * S, 0.20 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`harv_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matMachined));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * 0.46 * S, L.portY, L.rearPackZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 7. Front Control Console, Telemetry Display & Circular Pressure Gauge
    const consoleBoxGeo = makeRoundedBox(0.36 * S, 0.34 * S, 0.22 * S, 0.025 * S, 2, smoothVal);
    const consoleBox = markNamedPart(makeMesh('harv_control_console', consoleBoxGeo, matFrame));
    consoleBox.position.set(L.colSpanX, 0.92 * S, 0.22 * S);
    animGroup.add(consoleBox);
    consoleBoxGeo.dispose();

    const matScreen = makeCanvasDecal('mat_harv_telemetry_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0E1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2A3B52';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = crystalHex;
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('RIG-07 HARVEST', 26, 52, w - 52);
        ctx2d.strokeStyle = crystalHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        for (let x = 28; x <= w - 28; x += 14) {
            const y = h * 0.62 + Math.sin(x * 0.05) * 28;
            if (x === 28) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = beaconHex;
        ctx2d.fillRect(28, h - 46, (w - 56) * 0.72, 16);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.32,
        nightEmissive: crystalHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('harv_telemetry_display', consoleBox, matScreen, [0.28 * S, 0.16 * S], {
        face: '+z', shape: 'rect', offsetUV: [0, 0.04 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const dialBodyGeo = makeLatheProfile([
        [0, 0], [L.rDial, 0], [L.rDial, 0.05 * S], [0, 0.05 * S]
    ], 16);
    dialBodyGeo.rotateX(Math.PI * 0.5);
    const dialBody = makeMesh('harv_pressure_dial_body', dialBodyGeo, matBrass);
    dialBody.position.set(-L.colSpanX, 1.02 * S, 0.13 * S);
    animGroup.add(dialBody);
    dialBodyGeo.dispose();

    const matGauge = makeCanvasDecal('mat_harv_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = beaconHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.05
    });
    mountSurfaceDecal('harv_pressure_gauge_face', dialBody, matGauge, [L.rDial * 1.76, L.rDial * 1.76], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 8. Structure Knob A: Asymmetric Side Crystal Collector Pod (-X)
    let collectorPodNode = null;
    if (L.hasCollectorPod) {
        const podFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.86 * S, 0.46 * S, 0.04 * S, 2, smoothVal));
        const podBaseGeo = makeLatheProfile([
            [0, 0], [L.rPod, 0], [L.rPod, 0.10 * S], [L.rPod * 0.86, 0.14 * S], [0, 0.14 * S]
        ], 14);
        const podBase = markNamedPart(makeMesh('harv_pod_base', podBaseGeo, matFrame));
        podBase.position.set(L.podX, L.baseH + 0.04 * S, L.podZ);
        collectorPodNode = podBase;

        const podGlassGeo = makeLatheProfile([
            [0, 0], [L.rPod * 0.82, 0], [L.rPod * 0.82, 0.56 * S], [0, 0.56 * S]
        ], 16);
        const podGlass = makeMesh('harv_pod_glass', podGlassGeo, matGlass, false);
        podGlass.position.set(L.podX, L.baseH + 0.16 * S, L.podZ);

        const podCap = makeMesh('harv_pod_cap', podBaseGeo, matHull);
        podCap.rotation.x = Math.PI;
        podCap.position.set(L.podX, L.baseH + 0.86 * S, L.podZ);

        const storedRawGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.13 * S, 0.26 * S], [0, 0.40 * S]
        ], 6);
        const storedGeo = bakeConvexEdgeHighlight(makeFaceted(storedRawGeo, true), 0.18);
        const storedCrystal = makeMesh('harv_pod_crystal', storedGeo, matCrystal);
        storedCrystal.position.set(L.podX, L.baseH + 0.20 * S, L.podZ);

        animGroup.add(podBase, podGlass, podCap, storedCrystal);
        podFrameGeo.dispose();
        podBaseGeo.dispose();
        podGlassGeo.dispose();
        storedGeo.dispose();

        makeStrutBetween(
            'harv_pod_mount_bot',
            [-L.colSpanX, L.baseH + 0.12 * S, L.podZ],
            [L.podX, L.baseH + 0.12 * S, L.podZ],
            [0.055 * S, 0.055 * S],
            matFrame,
            { embed: 0.04 * S, radialSeg: 8, parent: animGroup }
        );
        const conduitGeo = makeTaperedTube([
            [-L.colSpanX, L.chamberBotY + 0.22 * S, -0.04 * S],
            [-0.90 * S, L.chamberBotY + 0.18 * S, L.podZ],
            [L.podX, L.baseH + 0.82 * S, L.podZ]
        ], 0.048 * S, 12, 10);
        animGroup.add(makeMesh('harv_transfer_conduit', conduitGeo, matRubber));
        conduitGeo.dispose();
    }

    // 9. Structure Knob B: Overhead Gantry Arch, Top Cooling Rotor & Offset Beacon
    if (L.hasOverheadGantry) {
        const archColGeo = makeRoundedBox(0.16 * S, 0.48 * S, 0.20 * S, 0.025 * S, 2, smoothVal);
        for (const sgn of [-1, 1]) {
            const aCol = makeMesh(`harv_gantry_post_${sgn > 0 ? 'l' : 'r'}`, archColGeo, matFrame);
            aCol.position.set(sgn * (L.colSpanX - 0.06 * S), L.crossheadY + 0.26 * S, 0);
            animGroup.add(aCol);
        }
        archColGeo.dispose();

        const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colSpanX * 2 + 0.10 * S, 0.16 * S, 0.36 * S, 0.03 * S, 2, smoothVal));
        const crown = markNamedPart(makeMesh('harv_gantry_crown', crownGeo, matHull));
        crown.position.set(0, L.gantryTopY - 0.14 * S, 0);
        animGroup.add(crown);
        crownGeo.dispose();

        const topRotorPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.gantryTopY + 0.02 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const topHubGeo = makeLatheProfile([
            [0, -0.06 * S], [0.13 * S, -0.06 * S], [0.13 * S, 0.07 * S], [0, 0.07 * S]
        ], 12);
        topRotorPivot.add(makeMesh('harv_top_rotor_hub', topHubGeo, matRotorDark));
        topHubGeo.dispose();

        const vaneGeo = makeRoundedBox(L.rTopRotor * 0.92, 0.026 * S, 0.08 * S, 0.008 * S, 1, 2.5);
        for (let v = 0; v < 4; v++) {
            const ang = v * (Math.PI * 0.5);
            const vane = makeMesh(`harv_top_vane_${v + 1}`, vaneGeo, matRotorMetal);
            vane.position.set(Math.cos(ang) * L.rTopRotor * 0.54, 0, Math.sin(ang) * L.rTopRotor * 0.54);
            vane.rotation.y = -ang;
            vane.rotation.x = 0.28;
            topRotorPivot.add(vane);
        }
        vaneGeo.dispose();

        // Asymmetric offset status beacon strictly outside 360° sweep of topRotorPivot
        const beaconMastX = L.colSpanX - 0.02 * S;
        const beaconBaseGeo = makeLatheProfile([
            [0, 0], [0.07 * S, 0], [0.055 * S, 0.08 * S], [0, 0.08 * S]
        ], 10);
        const beaconBase = makeMesh('harv_beacon_base', beaconBaseGeo, matFrame);
        beaconBase.position.set(beaconMastX, L.gantryTopY - 0.06 * S, 0.04 * S);
        const beaconDomeGeo = new THREE.SphereGeometry(0.062 * S, 10, 8);
        const beaconDome = markNamedPart(makeMesh('harv_status_beacon', beaconDomeGeo, matBeacon, false));
        beaconDome.position.set(beaconMastX, L.gantryTopY + 0.05 * S, 0.04 * S);
        animGroup.add(beaconBase, beaconDome);
        beaconBaseGeo.dispose();
        beaconDomeGeo.dispose();
    }

    // 10. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-0.66 * S, L.portY, L.rearPackZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.66 * S, L.portY, L.rearPackZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_origin', animGroup, [0, 0.38 * S, 0], [0, 0, 0], { accepts: ['vfx_impact'] });

    addAutoCollider([basePlinth, rockBed], { name: 'col_harvester_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([crosshead, rearPack, glassTube], { name: 'col_harvester_derrick', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (collectorPodNode) {
        addAutoCollider(collectorPodNode, { name: 'col_harvester_pod', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}