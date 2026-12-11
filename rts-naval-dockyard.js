// Asset: rts_naval_dockyard | Pack: rts_base | OpenPoly3D V1.0 Recipe
// U-shaped RTS naval drydock with rear assembly hangar, port radar control tower, and starboard slewing gantry crane.
// Rig: rotary_mechanism (rotor_pivot radar + crane_yaw_pivot slewing jib + optional skinned naval pennant).

export const meta = {
    id: 'rts_naval_dockyard',
    name: 'RTS Naval Dockyard',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'rotary_radar', 'slewing_crane', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['rts', 'naval', 'dockyard', 'shipyard', 'drydock', 'base', 'building', 'maritime', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alliance_navy', options: ['alliance_navy', 'crimson_armada', 'industrial_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bayWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.0, step: 0.3 },
        hasGantryCrane: { type: 'boolean', group: 'structure', default: true },
        hasRepairArmAndCargo: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Alliance Naval Dockyard',
            values: { colorway: 'alliance_navy', accentColor: '', bayWidth: 4.4, hasGantryCrane: true, hasRepairArmAndCargo: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Forward Patrol Slipway',
            values: { colorway: 'alliance_navy', accentColor: '', bayWidth: 3.8, hasGantryCrane: false, hasRepairArmAndCargo: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Capital Fleet Shipyard',
            values: { colorway: 'crimson_armada', accentColor: '', bayWidth: 5.0, hasGantryCrane: true, hasRepairArmAndCargo: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Drydock Ops',
            values: { colorway: 'industrial_amber', accentColor: '#00E5FF', bayWidth: 4.4, hasGantryCrane: true, hasRepairArmAndCargo: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Heavy Arch Berth',
            values: { colorway: 'crimson_armada', accentColor: '#FF9E2C', bayWidth: 4.7, hasGantryCrane: false, hasRepairArmAndCargo: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_command_center', 'rts_coastal_turret', 'naval_patrol_corvette', 'harbor_fuel_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeCurvedPatch,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, bindAutoSkinByAxis,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alliance_navy', 'crimson_armada', 'industrial_amber'], 'alliance_navy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bayWidth = clamp(options.bayWidth, 3.8, 5.0, 4.4);
    const hasGantryCrane = options.hasGantryCrane !== undefined ? Boolean(options.hasGantryCrane) : true;
    const hasRepairArmAndCargo = options.hasRepairArmAndCargo !== undefined ? Boolean(options.hasRepairArmAndCargo) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bayWidth, hasGantryCrane, hasRepairArmAndCargo, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        alliance_navy: {
            hull: '#D8E0EA',
            roof: '#2E538A',
            crane: '#E8A832',
            concrete: '#7D8591',
            flag: '#2F6FD6',
            water: '#1F7EA8',
            glow: '#00E5FF'
        },
        crimson_armada: {
            hull: '#D4D0CC',
            roof: '#8E2F3B',
            crane: '#D97B29',
            concrete: '#6F747E',
            flag: '#C93B4B',
            water: '#1B6D8C',
            glow: '#FF9E2C'
        },
        industrial_amber: {
            hull: '#DDD6C7',
            roof: '#4A5663',
            crane: '#E69F22',
            concrete: '#7A7D82',
            flag: '#D48A2A',
            water: '#227C94',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.alliance_navy;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthW = (bayWidth + 1.5) * S;
    const plinthD = 5.1 * S;
    const seabedH = 0.14 * S;
    const pierH = 0.30 * S;
    const pierTopY = seabedH + pierH - 0.02 * S;
    const rearQuayD = 2.05 * S;
    const slipD = plinthD - rearQuayD - 0.04 * S;
    const pierSideW = Math.max(0.95 * S, (plinthW - bayWidth * 0.56 * S) * 0.5);
    const slipW = plinthW - pierSideW * 2 - 0.04 * S;
    const rearFrontZ = -plinthD * 0.5 + rearQuayD;
    const hangarW = Math.min(plinthW - 1.35 * S, bayWidth * 0.78 * S);
    const hangarH = 1.95 * S;
    const hangarD = 1.72 * S;
    const hangarX = -0.32 * S;
    const hangarZ = -plinthD * 0.5 + rearQuayD * 0.52;
    const roofW = hangarW + 0.42 * S;
    const roofD = hangarD + 0.44 * S;
    const pitchH = 0.86 * S;
    const roofBaseY = pierTopY + hangarH - 0.06 * S;
    const towerW = Math.min(1.18 * S, pierSideW + 0.16 * S);
    const towerD = 1.24 * S;
    const towerH = 2.85 * S;
    const towerX = plinthW * 0.5 - pierSideW * 0.52;
    const towerZ = rearFrontZ - 0.18 * S;
    const towerTopY = pierTopY + towerH;
    const radarPivotY = towerTopY + 0.56 * S;
    const craneX = -(plinthW * 0.5 - pierSideW * 0.52);
    const craneZ = rearFrontZ + slipD * 0.42;
    const cranePedH = 0.62 * S;
    const cranePivotY = pierTopY + cranePedH;
    const archZ = rearFrontZ + slipD * 0.72;
    const archH = 2.25 * S;

    const L = strictLayout({
        S,
        plinthW, plinthD, seabedH, pierH, pierTopY,
        rearQuayD, slipD, pierSideW, slipW, rearFrontZ,
        hangarW, hangarH, hangarD, hangarX, hangarZ,
        roofW, roofD, pitchH, roofThick: 0.12 * S, roofSag: 0.06 * S, roofBaseY,
        bayDoorW: Math.min(hangarW * 0.68, slipW * 0.88),
        bayDoorH: hangarH * 0.74,
        towerW, towerD, towerH, towerX, towerZ, towerTopY, radarPivotY,
        craneX, craneZ, cranePedH, cranePivotY,
        archZ, archH,
        wallTaper: roleProfile.wallTaper || 0.94,
        hasGantryCrane, hasRepairArmAndCargo
    });

    const matConcrete = makeMat('mat_dock_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matHull = makeMat('mat_dock_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.46, metalness: 0.08, microKind: 'panel_lines'
    });
    const matRoof = makeMat('mat_dock_roof', 'secondary_trim', {
        color: pal.roof, roughness: 0.54, metalness: 0.16, microKind: 'panel_lines'
    });
    const matCrane = makeMat('mat_dock_crane', 'secondary_trim', {
        color: pal.crane, roughness: 0.38, metalness: 0.14
    });
    const matSteel = makeMat('mat_dock_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_dock_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.32, metalness: 0.52, hdrMetalness: 0.82
    });
    const matWood = makeMat('mat_dock_wood', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.74, metalness: 0.02
    });
    const matFlag = makeMat('mat_dock_flag', 'cloth_accent', {
        color: pal.flag, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matWater = makeMat('mat_dock_water', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.16, transparent: true, opacity: 0.84, depthWrite: false
    });
    const matGlass = makeMat('mat_dock_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.24, transparent: true, opacity: 0.62, depthWrite: false
    });
    const matGlow = makeMat('mat_dock_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matBeacon = makeMat('mat_dock_beacon', 'emissive_core', {
        color: '#FF5A36', roughness: 0.14, metalness: 0.08,
        emissive: '#FF5A36', emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: '#FF5A36', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FF5A36', nightEmissiveIntensity: 1.65
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alliance_navy;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dock_hull) matByName.mat_dock_hull.color.set(p.hull);
        if (matByName.mat_dock_roof) matByName.mat_dock_roof.color.set(p.roof);
        if (matByName.mat_dock_crane) matByName.mat_dock_crane.color.set(p.crane);
        if (matByName.mat_dock_concrete) matByName.mat_dock_concrete.color.set(p.concrete);
        if (matByName.mat_dock_flag) matByName.mat_dock_flag.color.set(p.flag);
        if (matByName.mat_dock_water) matByName.mat_dock_water.color.set(p.water);
        if (matByName.mat_dock_glow) {
            matByName.mat_dock_glow.color.set(g);
            setDayEmissive(matByName.mat_dock_glow, g, 0.28);
            setNightEmissive(matByName.mat_dock_glow, g, 1.55);
        }
    });

    // ---- 1. U-SHAPED CONCRETE DRYDOCK PLINTH & WATER BASIN ----
    const seabedFloor = markNamedPart(makeMesh(
        'dock_seabed_plinth',
        makeRoundedBox(L.plinthW, L.seabedH, L.plinthD, 0.05 * S, 2, 2.4),
        matIron
    ));
    seabedFloor.position.set(0, L.seabedH * 0.5, 0);
    animGroup.add(seabedFloor);

    const pierRear = markNamedPart(makeMesh(
        'dock_pier_rear',
        makeRoundedBox(L.plinthW - 0.04 * S, L.pierH, L.rearQuayD, 0.06 * S, 2, 2.45),
        matConcrete
    ));
    pierRear.position.set(0, L.seabedH - 0.02 * S + L.pierH * 0.5, -L.plinthD * 0.5 + L.rearQuayD * 0.5 + 0.01 * S);
    animGroup.add(pierRear);

    const sidePierLen = L.slipD;
    const sidePierZ = L.rearFrontZ + sidePierLen * 0.5 + 0.01 * S;
    const pierGeo = makeRoundedBox(L.pierSideW - 0.02 * S, L.pierH - 0.016 * S, sidePierLen - 0.02 * S, 0.05 * S, 2, 2.45);
    const pierL = markNamedPart(makeMesh('dock_pier_port', pierGeo, matConcrete));
    pierL.position.set(L.plinthW * 0.5 - L.pierSideW * 0.5 - 0.01 * S, L.seabedH - 0.02 * S + (L.pierH - 0.016 * S) * 0.5, sidePierZ);
    const pierR = markNamedPart(makeMesh('dock_pier_starboard', pierGeo, matConcrete));
    pierR.position.set(-(L.plinthW * 0.5 - L.pierSideW * 0.5 - 0.01 * S), L.seabedH - 0.02 * S + (L.pierH - 0.016 * S) * 0.5, sidePierZ);
    animGroup.add(pierL, pierR);
    pierGeo.dispose();

    // Stepped coping curbs along inner slipway edges (zero coplanar overlap)
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.07 * S, sidePierLen - 0.14 * S, 0.02 * S, 1, 2.5));
    for (const [sgn, tag] of [[1, 'l'], [-1, 'r']]) {
        const curb = makeMesh(`slipway_curb_${tag}`, curbGeo, matCrane);
        curb.position.set(sgn * (L.slipW * 0.5 + 0.09 * S), L.pierTopY + 0.018 * S, sidePierZ);
        animGroup.add(curb);
    }
    curbGeo.dispose();

    // Stylized drydock water surface + submerged keel blocks
    const waterMesh = markNamedPart(makeMesh(
        'water_surface',
        makeRoundedBox(L.slipW - 0.04 * S, 0.08 * S, L.slipD - 0.06 * S, 0.02 * S, 1, 2.4),
        matWater,
        false
    ));
    waterMesh.position.set(0, L.seabedH + 0.11 * S, sidePierZ);
    animGroup.add(waterMesh);

    const keelGeo = makeRoundedBox(0.82 * S, 0.18 * S, 0.24 * S, 0.03 * S, 1, 2.5);
    for (let k = 0; k < 3; k++) {
        const kz = L.rearFrontZ + (0.24 + k * 0.26) * L.slipD;
        const kb = makeMesh(`drydock_keel_block_${k + 1}`, keelGeo, matWood);
        kb.position.set(0, L.seabedH + 0.07 * S, kz);
        animGroup.add(kb);
    }
    keelGeo.dispose();

    // Rubber dock fenders & mooring bollards + slipway guide lights
    const fenderGeo = makeRoundedBox(0.10 * S, 0.18 * S, 0.34 * S, 0.03 * S, 1, 2.4);
    const rBollard = 0.065 * S;
    const bollardGeo = makeLatheProfile([
        [0, 0], [rBollard * 1.45, 0], [rBollard * 1.45, 0.04 * S],
        [rBollard * 0.92, 0.05 * S], [rBollard * 0.85, 0.17 * S],
        [rBollard * 1.32, 0.19 * S], [rBollard * 1.25, 0.23 * S], [0, 0.23 * S]
    ], 10);
    const lightPostGeo = makeRoundedBox(0.12 * S, 0.16 * S, 0.12 * S, 0.025 * S, 1, 2.5);
    const lightLensGeo = makeRoundedBox(0.08 * S, 0.08 * S, 0.08 * S, 0.02 * S, 1, 2.5);

    for (const [sgn, tag] of [[1, 'l'], [-1, 'r']]) {
        const innerEdgeX = sgn * (L.slipW * 0.5 - 0.02 * S);
        const bollardX = sgn * (L.slipW * 0.5 + 0.24 * S);
        for (let i = 0; i < 3; i++) {
            const zPos = L.rearFrontZ + (0.20 + i * 0.31) * L.slipD;
            const fender = makeMesh(`dock_fender_${tag}_${i + 1}`, fenderGeo, matIron);
            fender.position.set(innerEdgeX, L.seabedH + 0.18 * S, zPos);
            animGroup.add(fender);

            const bollard = makeMesh(`dock_bollard_${tag}_${i + 1}`, bollardGeo, matIron);
            bollard.position.set(bollardX, L.pierTopY - 0.02 * S, zPos);
            animGroup.add(bollard);
        }
        // Front slipway beacon bollards
        const frontBeaconZ = L.plinthD * 0.5 - 0.24 * S;
        const lp = makeMesh(`slipway_beacon_base_${tag}`, lightPostGeo, matIron);
        lp.position.set(bollardX, L.pierTopY + 0.06 * S, frontBeaconZ);
        const ll = makeMesh(`slipway_beacon_glow_${tag}`, lightLensGeo, matGlow, false);
        ll.position.set(bollardX, L.pierTopY + 0.17 * S, frontBeaconZ);
        animGroup.add(lp, ll);
    }
    fenderGeo.dispose(); bollardGeo.dispose(); lightPostGeo.dispose(); lightLensGeo.dispose();

    // ---- 2. REAR MAIN SHIPWRIGHT ASSEMBLY HANGAR ----
    const hangarWalls = markNamedPart(makeMesh(
        'hangar_main_walls',
        makeRoundedBox(L.hangarW, L.hangarH, L.hangarD, 0.06 * S, 2, 2.45, L.wallTaper),
        matHull
    ));
    hangarWalls.position.set(L.hangarX, L.pierTopY - 0.02 * S + L.hangarH * 0.5, L.hangarZ);
    animGroup.add(hangarWalls);

    const hangarDado = makeMesh(
        'hangar_armor_dado',
        makeRoundedBox(L.hangarW + 0.08 * S, 0.44 * S, L.hangarD + 0.08 * S, 0.04 * S, 2, 2.5),
        matConcrete
    );
    hangarDado.position.set(L.hangarX, L.pierTopY + 0.20 * S, L.hangarZ);
    animGroup.add(hangarDado);

    // Flared industrial roof with X-ridge + matching gable walls
    const hangarRoof = markNamedPart(makeMesh(
        'hangar_flared_roof',
        makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
        matRoof
    ));
    hangarRoof.position.set(L.hangarX, L.roofBaseY, L.hangarZ);
    animGroup.add(hangarRoof);

    const ridgeMonitor = makeMesh(
        'hangar_ridge_monitor',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hangarW * 0.66, 0.26 * S, 0.44 * S, 0.04 * S, 2, 2.45)),
        matSteel
    );
    ridgeMonitor.position.set(L.hangarX, L.roofBaseY + L.pitchH + 0.08 * S, L.hangarZ);
    animGroup.add(ridgeMonitor);

    const ridgeGlow = makeMesh(
        'hangar_skylight_glow',
        makeRoundedBox(L.hangarW * 0.56, 0.10 * S, 0.48 * S, 0.02 * S, 1, 2.5),
        matGlow,
        false
    );
    ridgeGlow.position.set(L.hangarX, L.roofBaseY + L.pitchH + 0.09 * S, L.hangarZ);
    animGroup.add(ridgeGlow);

    const gHalfD = L.hangarD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.hangarW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const [sgn, tag] of [[1, 'l'], [-1, 'r']]) {
        const g = makeMesh(`hangar_gable_${tag}`, gableGeo, matHull);
        g.position.set(L.hangarX + sgn * (L.hangarW * 0.44), L.roofBaseY, L.hangarZ);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // Front recessed drydock launch bay facing +Z
    const launchBay = markNamedPart(makeMesh(
        'hangar_launch_bay',
        makeRecessedPanel(L.bayDoorW, L.bayDoorH, 0.28 * S, 0.14 * S, 0.20 * S, 0.025 * S),
        matIron
    ));
    launchBay.position.set(L.hangarX, L.pierTopY + L.bayDoorH * 0.5 - 0.01 * S, L.hangarZ + L.hangarD * 0.5 + 0.04 * S);
    animGroup.add(launchBay);

    const bayGlowStrip = makeMesh(
        'hangar_bay_interior_glow',
        makeRoundedBox(L.bayDoorW * 0.72, 0.14 * S, 0.05 * S, 0.02 * S, 1, 2.5),
        matGlow,
        false
    );
    bayGlowStrip.position.set(L.hangarX, L.pierTopY + L.bayDoorH - 0.22 * S, L.hangarZ + L.hangarD * 0.5 + 0.02 * S);
    animGroup.add(bayGlowStrip);

    const bayLintel = makeMesh(
        'hangar_bay_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bayDoorW + 0.28 * S, 0.22 * S, 0.34 * S, 0.03 * S, 2, 2.5)),
        matCrane
    );
    bayLintel.position.set(L.hangarX, L.pierTopY + L.bayDoorH + 0.10 * S, L.hangarZ + L.hangarD * 0.5 + 0.08 * S);
    animGroup.add(bayLintel);

    // Back-3/4 detail: rear loading hatch + twin exhaust stacks + pipe manifold
    const rearHatch = makeMesh(
        'hangar_rear_hatch',
        makeRecessedPanel(1.18 * S, 1.12 * S, 0.22 * S, 0.10 * S, 0.14 * S, 0.02 * S, { upAxis: '-z' }),
        matSteel
    );
    rearHatch.position.set(L.hangarX + 0.36 * S, L.pierTopY + 0.58 * S, L.hangarZ - L.hangarD * 0.5 - 0.04 * S);
    animGroup.add(rearHatch);

    const rStack = 0.15 * S;
    const stackGeo = makeLatheProfile([
        [0, 0], [rStack * 1.25, 0], [rStack * 1.25, 0.12 * S],
        [rStack, 0.16 * S], [rStack * 0.92, 1.35 * S],
        [rStack * 1.18, 1.40 * S], [rStack * 1.18, 1.52 * S], [0, 1.52 * S]
    ], 12);
    for (let si = 0; si < 2; si++) {
        const sx = L.hangarX - 0.74 * S + si * 0.42 * S;
        const sz = L.hangarZ - L.hangarD * 0.5 - 0.14 * S;
        const stack = makeMesh(`hangar_exhaust_stack_${si + 1}`, stackGeo, matIron);
        stack.position.set(sx, L.pierTopY + 0.92 * S, sz);
        animGroup.add(stack);
        makeStrutBetween(`stack_brace_${si + 1}`, [sx, L.pierTopY + 1.55 * S, sz + 0.06 * S], [sx, L.pierTopY + 1.55 * S, L.hangarZ - L.hangarD * 0.45], 0.032 * S, matSteel, { parent: animGroup, embed: 0.03 * S });
    }
    stackGeo.dispose();

    const manifoldBox = makeMesh(
        'hangar_pipe_manifold',
        makeRoundedBox(0.58 * S, 0.44 * S, 0.26 * S, 0.03 * S, 1, 2.5),
        matSteel
    );
    manifoldBox.position.set(L.hangarX - 0.52 * S, L.pierTopY + 0.52 * S, L.hangarZ - L.hangarD * 0.5 - 0.08 * S);
    animGroup.add(manifoldBox);

    // ---- 3. PORT-SIDE (+X) NAVAL COMMAND & RADAR CONTROL TOWER ----
    const towerShaft = markNamedPart(makeMesh(
        'control_tower_shaft',
        makeRoundedBox(L.towerW, L.towerH - 0.72 * S, L.towerD, 0.06 * S, 2, 2.45, 0.92),
        matHull
    ));
    towerShaft.position.set(L.towerX, L.pierTopY - 0.02 * S + (L.towerH - 0.72 * S) * 0.5, L.towerZ);
    animGroup.add(towerShaft);

    const towerBaseCollar = makeMesh(
        'control_tower_collar',
        makeRoundedBox(L.towerW + 0.14 * S, 0.48 * S, L.towerD + 0.14 * S, 0.05 * S, 2, 2.5),
        matConcrete
    );
    towerBaseCollar.position.set(L.towerX, L.pierTopY + 0.22 * S, L.towerZ);
    animGroup.add(towerBaseCollar);

    const bridgeFloorY = L.pierTopY + L.towerH - 0.78 * S;
    const bridgeDeck = makeMesh(
        'control_bridge_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.towerW + 0.34 * S, 0.16 * S, L.towerD + 0.34 * S, 0.04 * S, 2, 2.45)),
        matRoof
    );
    bridgeDeck.position.set(L.towerX, bridgeFloorY, L.towerZ);
    animGroup.add(bridgeDeck);

    const towerCabin = markNamedPart(makeMesh(
        'control_bridge_cabin',
        makeRoundedBox(L.towerW + 0.10 * S, 0.54 * S, L.towerD + 0.10 * S, 0.05 * S, 2, 2.4),
        matIron
    ));
    towerCabin.position.set(L.towerX, bridgeFloorY + 0.34 * S, L.towerZ);
    animGroup.add(towerCabin);

    const bridgeGlass = makeMesh(
        'control_bridge_glass',
        makeRoundedBox(L.towerW + 0.22 * S, 0.34 * S, L.towerD + 0.22 * S, 0.04 * S, 2, 2.35),
        matGlass,
        false
    );
    bridgeGlass.position.set(L.towerX, bridgeFloorY + 0.36 * S, L.towerZ);
    animGroup.add(bridgeGlass);

    const bridgeHudStrip = makeMesh(
        'control_bridge_hud_glow',
        makeRoundedBox(L.towerW + 0.14 * S, 0.11 * S, L.towerD + 0.14 * S, 0.02 * S, 1, 2.5),
        matGlow,
        false
    );
    bridgeHudStrip.position.set(L.towerX, bridgeFloorY + 0.34 * S, L.towerZ);
    animGroup.add(bridgeHudStrip);

    const bridgeRoof = makeMesh(
        'control_bridge_roof',
        bakeConvexEdgeHighlight(makeRoundedBox(L.towerW + 0.38 * S, 0.18 * S, L.towerD + 0.38 * S, 0.05 * S, 2, 2.4)),
        matRoof
    );
    bridgeRoof.position.set(L.towerX, L.towerTopY - 0.06 * S, L.towerZ);
    animGroup.add(bridgeRoof);

    // Radar pedestal (static, below rotor_pivot)
    const rPed = 0.22 * S;
    const radarPedGeo = makeLatheProfile([
        [0, 0], [rPed * 1.35, 0], [rPed * 1.25, 0.12 * S],
        [rPed * 0.85, 0.44 * S], [rPed * 0.95, 0.52 * S], [0, 0.52 * S]
    ], 12);
    const radarPed = markNamedPart(makeMesh('radar_tower_pedestal', radarPedGeo, matSteel));
    radarPed.position.set(L.towerX, L.towerTopY + 0.02 * S, L.towerZ);
    animGroup.add(radarPed);
    radarPedGeo.dispose();

    // Mandatory rotary_mechanism joint: rotor_pivot (360-deg clear naval radar array)
    const rotorPivot = mountPivotAtLocal('rotor_pivot', animGroup, [L.towerX, L.radarPivotY, L.towerZ], {
        role: 'radar_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'y' }
    });
    markNamedPart(rotorPivot);

    const radarHub = makeMesh('radar_hub_housing', makeRoundedBox(0.28 * S, 0.20 * S, 0.24 * S, 0.04 * S, 2, 2.5), matCrane);
    radarHub.position.set(0, 0.08 * S, 0);
    const radarDish = markNamedPart(makeMesh('radar_curved_dish', makeCurvedPatch(0.96 * S, 0.42 * S, 0.06 * S, 0.36, 0.18, { segX: 12, segY: 6, oval: 0.35 }), matSteel));
    radarDish.position.set(0, 0.22 * S, -0.06 * S);
    const radarFeed = makeMesh('radar_feed_horn', makeRoundedBox(0.10 * S, 0.10 * S, 0.14 * S, 0.02 * S, 1, 2.5), matIron);
    radarFeed.position.set(0, 0.22 * S, 0.30 * S);
    const radarBeacon = makeMesh('radar_aviation_beacon', makeRoundedBox(0.11 * S, 0.14 * S, 0.11 * S, 0.03 * S, 1, 2.4), matBeacon, false);
    radarBeacon.position.set(0, 0.48 * S, -0.06 * S);
    rotorPivot.add(radarHub, radarDish, radarFeed, radarBeacon);
    makeStrutBetween('radar_feed_arm_l', [-0.26 * S, 0.22 * S, -0.02 * S], [0, 0.22 * S, 0.28 * S], 0.018 * S, matIron, { parent: rotorPivot, embed: 0.02 * S });
    makeStrutBetween('radar_feed_arm_r', [0.26 * S, 0.22 * S, -0.02 * S], [0, 0.22 * S, 0.28 * S], 0.018 * S, matIron, { parent: rotorPivot, embed: 0.02 * S });

    // ---- 4. 512px MARITIME COMPASS & NAVAL STENCIL DECALS ----
    const emblemMat = makeCanvasDecal('mat_dock_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.roof, primaryColor: '#F5E6C8', accentColor: pal.crane });
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('YARD 04', w * 0.5, h * 0.91, w * 0.82);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.14 });

    mountSurfaceDecal('tower_compass_emblem', towerShaft, emblemMat, [0.64 * S, 0.64 * S], {
        face: '+z', offsetUV: [0, 0.14 * S], surfaceOffset: 0.008 * S, parent: animGroup
    });

    const hazardMat = makeCanvasDecal('mat_dock_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#262B32';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F0B429';
        for (let i = -h; i < w + h; i += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 24, 0);
            ctx2d.lineTo(i + 24 - h * 0.6, h);
            ctx2d.lineTo(i - h * 0.6, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('DRYDOCK', w * 0.5, h * 0.64, w * 0.86);
    }, { width: 256, height: 96, roughness: 0.44, metalness: 0.12 });

    mountSurfaceDecal('hangar_lintel_sign', bayLintel, hazardMat, [L.bayDoorW * 0.72, 0.16 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // ---- 5. STRUCTURE KNOB 1: STARBOARD (-X) SLEWING GANTRY CRANE ----
    if (L.hasGantryCrane) {
        const rCranePed = 0.34 * S;
        const cranePedGeo = makeLatheProfile([
            [0, 0], [rCranePed * 1.18, 0], [rCranePed * 1.15, 0.14 * S],
            [rCranePed * 0.92, L.cranePedH - 0.06 * S], [rCranePed * 1.04, L.cranePedH], [0, L.cranePedH]
        ], 8);
        const cranePed = markNamedPart(makeMesh('crane_base_pedestal', cranePedGeo, matConcrete));
        cranePed.position.set(L.craneX, L.pierTopY - 0.02 * S, L.craneZ);
        animGroup.add(cranePed);
        cranePedGeo.dispose();

        const craneYawPivot = mountPivotAtLocal('crane_yaw_pivot', animGroup, [L.craneX, L.cranePivotY, L.craneZ], {
            role: 'crane_slew',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-110, 110] }
        });
        markNamedPart(craneYawPivot);

        const craneHost = makeOffsetGroup(craneYawPivot, 'crane_yaw_offset', { rot: [0, 0.88, 0] });

        const craneCab = markNamedPart(makeMesh('crane_operator_cab', makeRoundedBox(0.58 * S, 0.56 * S, 0.76 * S, 0.05 * S, 2, 2.4), matCrane));
        craneCab.position.set(0, 0.28 * S, -0.04 * S);
        const craneWindow = makeMesh('crane_cab_window', makeRoundedBox(0.46 * S, 0.26 * S, 0.16 * S, 0.025 * S, 1, 2.4), matGlass, false);
        craneWindow.position.set(0, 0.34 * S, 0.32 * S);
        const craneCounter = makeMesh('crane_counterweight', makeRoundedBox(0.64 * S, 0.34 * S, 0.36 * S, 0.04 * S, 2, 2.5), matIron);
        craneCounter.position.set(0, 0.22 * S, -0.52 * S);
        craneHost.add(craneCab, craneWindow, craneCounter);

        const boomTipY = 2.08 * S;
        const boomTipZ = 1.62 * S;
        for (const [sgn, tag] of [[1, 'l'], [-1, 'r']]) {
            makeStrutBetween(`crane_boom_chord_${tag}`, [sgn * 0.18 * S, 0.44 * S, 0.22 * S], [sgn * 0.09 * S, boomTipY, boomTipZ], 0.048 * S, matCrane, { parent: craneHost, embed: 0.04 * S });
            makeStrutBetween(`crane_boom_stay_${tag}`, [sgn * 0.14 * S, 0.52 * S, -0.36 * S], [sgn * 0.08 * S, boomTipY - 0.04 * S, boomTipZ - 0.08 * S], 0.022 * S, matIron, { parent: craneHost, embed: 0.03 * S });
        }
        makeStrutBetween('crane_boom_cross_1', [-0.14 * S, 1.05 * S, 0.72 * S], [0.14 * S, 1.05 * S, 0.72 * S], 0.03 * S, matSteel, { parent: craneHost, embed: 0.02 * S });
        makeStrutBetween('crane_boom_cross_2', [-0.11 * S, 1.58 * S, 1.18 * S], [0.11 * S, 1.58 * S, 1.18 * S], 0.028 * S, matSteel, { parent: craneHost, embed: 0.02 * S });

        const pulleyHead = makeMesh('crane_pulley_head', makeRoundedBox(0.24 * S, 0.20 * S, 0.24 * S, 0.03 * S, 1, 2.5), matIron);
        pulleyHead.position.set(0, boomTipY, boomTipZ);
        const hookY = 1.02 * S;
        const hookBlock = markNamedPart(makeMesh('crane_hook_block', makeRoundedBox(0.20 * S, 0.24 * S, 0.16 * S, 0.03 * S, 1, 2.4), matCrane));
        hookBlock.position.set(0, hookY, boomTipZ);
        craneHost.add(pulleyHead, hookBlock);
        makeStrutBetween('crane_hoist_cable', [0, boomTipY - 0.06 * S, boomTipZ], [0, hookY + 0.10 * S, boomTipZ], 0.015 * S, matIron, { parent: craneHost, embed: 0.02 * S });
    }

    // ---- 6. STRUCTURE KNOB 2: OVERHEAD REPAIR ARCH, CARGO & NAVAL PENNANT ----
    if (L.hasRepairArmAndCargo) {
        const legX = L.slipW * 0.5 + 0.36 * S;
        for (const [sgn, tag] of [[1, 'l'], [-1, 'r']]) {
            makeStrutBetween(`repair_arch_leg_${tag}`, [sgn * legX, L.pierTopY - 0.04 * S, L.archZ], [sgn * (legX - 0.16 * S), L.pierTopY + L.archH, L.archZ], 0.075 * S, matSteel, { parent: animGroup, embed: 0.04 * S });
            const footPad = makeMesh(`repair_arch_foot_${tag}`, makeRoundedBox(0.32 * S, 0.12 * S, 0.32 * S, 0.03 * S, 1, 2.5), matIron);
            footPad.position.set(sgn * legX, L.pierTopY + 0.04 * S, L.archZ);
            animGroup.add(footPad);
        }
        const archBeam = markNamedPart(makeMesh(
            'repair_arch_beam',
            bakeConvexEdgeHighlight(makeRoundedBox((legX - 0.12 * S) * 2 + 0.34 * S, 0.22 * S, 0.28 * S, 0.035 * S, 2, 2.5)),
            matCrane
        ));
        archBeam.position.set(0, L.pierTopY + L.archH, L.archZ);
        animGroup.add(archBeam);

        const trolley = makeMesh('repair_welding_trolley', makeRoundedBox(0.46 * S, 0.28 * S, 0.36 * S, 0.04 * S, 1, 2.5), matIron);
        trolley.position.set(0.24 * S, L.pierTopY + L.archH - 0.18 * S, L.archZ);
        const trolleyLamp = makeMesh('repair_trolley_lamp', makeRoundedBox(0.22 * S, 0.08 * S, 0.18 * S, 0.02 * S, 1, 2.5), matGlow, false);
        trolleyLamp.position.set(0.24 * S, L.pierTopY + L.archH - 0.33 * S, L.archZ);
        animGroup.add(trolley, trolleyLamp);

        // Cargo crates & fuel drums clamped cleanly inside port pier
        const cargoX = L.towerX;
        const cargoZ = L.rearFrontZ + L.slipD * 0.42;
        const crateGeo = makeRoundedBox(0.42 * S, 0.34 * S, 0.42 * S, 0.03 * S, 1, 2.5);
        const crateA = makeMesh('dock_supply_crate_1', crateGeo, matWood);
        crateA.position.set(cargoX - 0.06 * S, L.pierTopY + 0.15 * S, cargoZ);
        crateA.rotation.y = (rand() - 0.5) * 0.12;
        const crateB = makeMesh('dock_supply_crate_2', crateGeo, matWood);
        crateB.position.set(cargoX + 0.02 * S, L.pierTopY + 0.47 * S, cargoZ - 0.04 * S);
        crateB.rotation.y = 0.24;
        animGroup.add(crateA, crateB);
        crateGeo.dispose();

        const rDrum = 0.13 * S;
        const drumGeo = makeLatheProfile([
            [0, 0], [rDrum, 0], [rDrum * 1.05, 0.08 * S], [rDrum, 0.16 * S],
            [rDrum * 1.05, 0.26 * S], [rDrum, 0.34 * S], [rDrum, 0.38 * S], [0, 0.38 * S]
        ], 12);
        const drum1 = makeMesh('dock_fuel_drum_1', drumGeo, matRoof);
        drum1.position.set(cargoX - 0.14 * S, L.pierTopY - 0.01 * S, cargoZ + 0.44 * S);
        const drum2 = makeMesh('dock_fuel_drum_2', drumGeo, matCrane);
        drum2.position.set(cargoX + 0.16 * S, L.pierTopY - 0.01 * S, cargoZ + 0.38 * S);
        animGroup.add(drum1, drum2);
        drumGeo.dispose();

        // Naval flagpole + skinned waving pennant on port pier front
        const flagX = L.towerX + 0.12 * S;
        const flagZ = L.plinthD * 0.5 - 0.56 * S;
        const poleH = 1.95 * S;
        makeStrutBetween('naval_flagpole', [flagX, L.pierTopY - 0.03 * S, flagZ], [flagX, L.pierTopY + poleH, flagZ], 0.028 * S, matSteel, { parent: animGroup, embed: 0.03 * S });
        const flagPivot = mountPivotAtLocal('flag_pivot', animGroup, [flagX, L.pierTopY + poleH - 0.24 * S, flagZ], {
            role: 'flag_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
        });
        const flagGeo = makeSubdividedSheet(0.68 * S, 0.38 * S, 0.012 * S, {
            segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.72, pleatAmp: 0.028 * S, pleatCount: 2, centered: false
        });
        flagGeo.translate(0.34 * S, 0, 0);
        const flagRig = bindAutoSkinByAxis('naval_pennant_flag', flagGeo, matFlag, {
            boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagPivot, shadow: true
        });
        if (flagRig && flagRig.mesh) flagRig.mesh.receiveShadow = false;
    }

    // ---- 7. STANDARD SOCKETS & ANALYTICAL COLLIDERS ----
    addSocket('front_entry', animGroup, [0, L.pierTopY, L.plinthD * 0.5 + 0.08 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [L.hangarX, L.roofBaseY + L.pitchH + 0.22 * S, L.hangarZ], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('port_a', animGroup, [L.hangarX - 0.52 * S, L.pierTopY + 0.52 * S, L.hangarZ - L.hangarD * 0.5 - 0.22 * S], [0, Math.PI, 0], {
        accepts: ['pipe_port']
    });
    addSocket('vfx_exhaust', animGroup, [L.hangarX - 0.74 * S, L.pierTopY + 2.46 * S, L.hangarZ - L.hangarD * 0.5 - 0.14 * S], [0, 0, 0], {
        accepts: ['vfx_thruster', 'vfx_status']
    });

    addAutoCollider([seabedFloor, pierRear, pierL, pierR], {
        name: 'col_dockyard_plinth', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider([hangarWalls, hangarRoof], {
        name: 'col_dockyard_hangar', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider([towerShaft, towerCabin, bridgeRoof], {
        name: 'col_dockyard_tower', type: 'box', parentNode: animGroup, layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}