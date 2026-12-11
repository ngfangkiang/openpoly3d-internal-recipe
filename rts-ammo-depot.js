// Asset: rts_ammo_depot | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Tactical miniature vinyl_chibi RTS ordnance supply depot with sliding blast bay, roof stencil, and logistics hoist.
export const meta = {
    id: 'rts_ammo_depot',
    name: 'RTS Ammo Depot',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_beacons', 'articulated_bay_door', 'equippable_sockets'],
    sceneTags: ['rts', 'military', 'ammo', 'depot', 'bunker', 'base', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_alliance', options: ['olive_alliance', 'desert_vanguard', 'arctic_coalition'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.3 },
        hasLogisticsRig: { type: 'boolean', group: 'structure', default: true },
        bayDoorOpen: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Alliance Ammo Depot', values: { colorway: 'olive_alliance', accentColor: '', footprintWidth: 4.6, hasLogisticsRig: true, bayDoorOpen: 0.35, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Forward Field Cache', values: { colorway: 'olive_alliance', accentColor: '', footprintWidth: 4.0, hasLogisticsRig: false, bayDoorOpen: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Desert Ordnance Hub', values: { colorway: 'desert_vanguard', accentColor: '', footprintWidth: 5.2, hasLogisticsRig: true, bayDoorOpen: 0.75, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Arctic Night Resupply', values: { colorway: 'arctic_coalition', accentColor: '#00E5FF', footprintWidth: 4.3, hasLogisticsRig: true, bayDoorOpen: 1.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Fortified Sealed Bunker', values: { colorway: 'desert_vanguard', accentColor: '#FF9E2C', footprintWidth: 4.9, hasLogisticsRig: false, bayDoorOpen: 0.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_command_center', 'rts_supply_truck', 'rts_turret_bunker', 'rts_power_generator'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_alliance', 'desert_vanguard', 'arctic_coalition'], 'olive_alliance');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.2, 4.6);
    const hasLogisticsRig = options.hasLogisticsRig !== undefined ? Boolean(options.hasLogisticsRig) : true;
    const bayDoorOpen = clamp(options.bayDoorOpen, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasLogisticsRig, bayDoorOpen, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_alliance: { concrete: '#828A92', armor: '#4E6346', steel: '#3A414A', crate: '#3F5239', brass: '#D4A24C', hazard: '#E5A82E', glow: '#FF9E2C' },
        desert_vanguard: { concrete: '#B5A58B', armor: '#9A8058', steel: '#3E4147', crate: '#7B6542', brass: '#D6A448', hazard: '#E08C28', glow: '#00E5FF' },
        arctic_coalition: { concrete: '#9DA9B5', armor: '#48637D', steel: '#343C46', crate: '#3A5168', brass: '#D2A452', hazard: '#E5A82E', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_alliance;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallW = footprintWidth * S;
    const wallH = 2.18 * S;
    const wallD = 3.16 * S;
    const plinthW = (footprintWidth + 1.35) * S;
    const plinthH = 0.24 * S;
    const plinthD = 4.55 * S;
    const wallTaper = 0.90;
    const wallBaseY = plinthH - 0.02 * S;
    const roofBaseY = wallBaseY + wallH - 0.04 * S;
    const roofH = 0.38 * S;
    const bayW = 1.88 * S;
    const bayH = 1.56 * S;
    const bayD = 0.56 * S;
    const bayRecess = 0.44 * S;
    const doorW = 1.54 * S;
    const doorH = 1.26 * S;
    const doorSlideMax = 0.86 * S;

    const L = strictLayout({
        S,
        plinthW, plinthH, plinthD,
        wallW, wallH, wallD, wallTaper, wallBaseY,
        roofW: wallW * wallTaper + 0.16 * S, roofH, roofD: wallD * wallTaper + 0.16 * S, roofBaseY,
        bayW, bayH, bayD, bayRecess,
        doorW, doorH, doorSlideMax,
        bayDoorOpen, hasLogisticsRig
    });

    const matConcrete = makeMat('mat_depot_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_depot_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.52, metalness: 0.14, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_depot_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCrate = makeMat('mat_depot_crate', 'secondary_trim', {
        color: pal.crate, roughness: 0.62, metalness: 0.08, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_depot_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matHazard = makeMat('mat_depot_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.46, metalness: 0.08
    });
    const matDarkBay = makeMat('mat_depot_dark_bay', 'secondary_trim', {
        color: '#22262C', roughness: 0.84, metalness: 0.10
    });
    const matGlow = makeMat('mat_depot_beacon_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_alliance;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_depot_concrete) matByName.mat_depot_concrete.color.set(p.concrete);
        if (matByName.mat_depot_armor) matByName.mat_depot_armor.color.set(p.armor);
        if (matByName.mat_depot_steel) matByName.mat_depot_steel.color.set(p.steel);
        if (matByName.mat_depot_crate) matByName.mat_depot_crate.color.set(p.crate);
        if (matByName.mat_depot_hazard) matByName.mat_depot_hazard.color.set(p.hazard);
        if (matByName.mat_depot_beacon_glow) {
            matByName.mat_depot_beacon_glow.color.set(g);
            setDayEmissive(matByName.mat_depot_beacon_glow, g, 0.28);
            setNightEmissive(matByName.mat_depot_beacon_glow, g, 1.55);
        }
    });

    const plinth = markNamedPart(makeMesh('depot_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, 2.4), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const apronRamp = makeMesh('depot_loading_apron', makeRoundedBox(L.bayW + 0.56 * S, 0.10 * S, 0.78 * S, 0.03 * S, 2, 2.4), matSteel);
    apronRamp.position.set(-0.20 * S, L.plinthH + 0.02 * S, L.wallD * 0.5 + 0.42 * S);
    animGroup.add(apronRamp);

    const curbGeo = makeRoundedBox(0.16 * S, 0.14 * S, 0.86 * S, 0.03 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const curb = makeMesh(`depot_apron_curb_${sgn > 0 ? 'l' : 'r'}`, curbGeo, matHazard);
        curb.position.set(-0.20 * S + sgn * (L.bayW * 0.5 + 0.34 * S), L.plinthH + 0.06 * S, L.wallD * 0.5 + 0.40 * S);
        animGroup.add(curb);
    }
    curbGeo.dispose();

    const bunkerHull = markNamedPart(makeMesh('depot_bunker_hull', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.10 * S, 2, 2.35, L.wallTaper), matConcrete));
    bunkerHull.position.set(0, L.wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(bunkerHull);

    const armorSkirt = makeMesh('depot_armor_skirt', makeRoundedBox(L.wallW + 0.14 * S, 0.62 * S, L.wallD + 0.14 * S, 0.06 * S, 2, 2.45, 0.96), matArmor);
    armorSkirt.position.set(0, L.wallBaseY + 0.31 * S, 0);
    animGroup.add(armorSkirt);

    const upperBelt = makeMesh('depot_upper_armor_band', makeRoundedBox(L.wallW * 0.93 + 0.08 * S, 0.24 * S, L.wallD * 0.93 + 0.08 * S, 0.04 * S, 2, 2.5), matArmor);
    upperBelt.position.set(0, L.wallBaseY + L.wallH - 0.22 * S, 0);
    animGroup.add(upperBelt);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, L.wallH + 0.06 * S, 0.46 * S, 0.06 * S, 2, 2.45, 0.74));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`depot_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matArmor);
            b.position.set(sx * (L.wallW * 0.46), L.wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.46));
            animGroup.add(b);
        }
    }
    buttressGeo.dispose();

    const roofDeck = markNamedPart(makeMesh('depot_roof_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW, L.roofH, L.roofD, 0.08 * S, 2, 2.4, 0.90)), matArmor));
    roofDeck.position.set(0, L.roofBaseY + L.roofH * 0.5, 0);
    animGroup.add(roofDeck);

    const roofCap = makeMesh('depot_roof_center_cap', makeRoundedBox(L.roofW * 0.72, 0.14 * S, L.roofD * 0.72, 0.04 * S, 2, 2.45), matSteel);
    roofCap.position.set(0.18 * S, L.roofBaseY + L.roofH + 0.06 * S, 0);
    animGroup.add(roofCap);

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.20 * S, L.roofD + 0.14 * S, 0.04 * S, 2, 2.5));
    for (let i = 0; i < 4; i++) {
        const rx = (-0.38 + i * 0.253) * L.roofW;
        const rib = makeMesh(`depot_roof_rib_${i + 1}`, ribGeo, matSteel);
        rib.position.set(rx, L.roofBaseY + L.roofH + 0.03 * S, 0);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const roofVent = makeMesh('depot_roof_vent', makeRecessedPanel(0.92 * S, 0.24 * S, 0.76 * S, 0.09 * S, 0.12 * S, 0.02 * S, { upAxis: '+y' }), matSteel);
    roofVent.position.set(-L.roofW * 0.28, L.roofBaseY + L.roofH + 0.10 * S, L.roofD * 0.18);
    animGroup.add(roofVent);

    const bayX = -0.20 * S;
    const bayBotY = L.wallBaseY + 0.04 * S;
    const zFrontAtBayBot = L.wallD * 0.5 * (1 - (1 - L.wallTaper) * ((bayBotY - L.wallBaseY) / L.wallH));
    const bayCenterZ = zFrontAtBayBot + 0.015 * S + L.bayD * 0.5 - (L.bayD - L.bayRecess);

    const loadingBay = markNamedPart(makeMesh('depot_loading_bay', makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.14 * S, L.bayRecess, 0.025 * S), matSteel));
    loadingBay.position.set(bayX, bayBotY + L.bayH * 0.5, bayCenterZ);
    animGroup.add(loadingBay);

    const bayBackWall = makeMesh('depot_bay_interior_back', makeRoundedBox(L.bayW - 0.32 * S, L.bayH - 0.30 * S, 0.04 * S, 0.01 * S, 1, 2.6), matDarkBay);
    bayBackWall.position.set(bayX, bayBotY + L.bayH * 0.5, bayCenterZ - L.bayD * 0.5 + (L.bayD - L.bayRecess) + 0.025 * S);
    animGroup.add(bayBackWall);

    const bayLightStrip = makeMesh('depot_bay_interior_light', makeRoundedBox(L.bayW - 0.52 * S, 0.06 * S, 0.08 * S, 0.015 * S, 1, 2.6), matGlow, false);
    bayLightStrip.position.set(bayX, bayBotY + L.bayH - 0.18 * S, bayCenterZ + 0.04 * S);
    animGroup.add(bayLightStrip);

    const rShell = 0.065 * S;
    const shellGeo = makeLatheProfile([
        [0, 0], [rShell, 0], [rShell * 1.04, 0.04 * S], [rShell * 0.96, 0.28 * S],
        [rShell * 0.88, 0.34 * S], [rShell * 0.55, 0.44 * S], [0, 0.50 * S]
    ], 12);

    const intCrateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.34 * S, 0.36 * S, 0.03 * S, 1, 2.5));
    const intCrate1 = makeMesh('depot_bay_crate_1', intCrateGeo, matCrate);
    intCrate1.position.set(bayX - 0.34 * S, bayBotY + 0.19 * S, bayCenterZ - 0.04 * S);
    const intCrate2 = makeMesh('depot_bay_crate_2', intCrateGeo, matCrate);
    intCrate2.position.set(bayX - 0.30 * S, bayBotY + 0.52 * S, bayCenterZ - 0.06 * S);
    intCrate2.rotation.y = 0.12;
    animGroup.add(intCrate1, intCrate2);
    intCrateGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const sh = makeMesh(`depot_bay_shell_${i + 1}`, shellGeo, matBrass);
        sh.position.set(bayX + 0.18 * S + i * 0.16 * S, bayBotY + 0.03 * S, bayCenterZ - 0.02 * S);
        animGroup.add(sh);
    }

    const railGeo = makeRoundedBox(0.08 * S, L.bayH + 0.04 * S, 0.12 * S, 0.015 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`depot_door_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matSteel);
        rail.position.set(bayX + sgn * (L.doorW * 0.5 + 0.05 * S), bayBotY + L.bayH * 0.5, bayCenterZ + L.bayD * 0.5 - 0.04 * S);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const doorRestY = bayBotY + L.doorH * 0.5 + 0.06 * S;
    const doorZ = bayCenterZ + L.bayD * 0.5 - 0.05 * S;
    const blastDoorPivot = mountPivotAtLocal('blast_door_pivot', animGroup, [bayX, doorRestY, doorZ], {
        role: 'bay_shutter_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.doorSlideMax] }, defaultOpenRatio: L.bayDoorOpen
    });
    const blastDoorOffset = makeOffsetGroup(blastDoorPivot, 'blast_door_offset', [0, 0, 0], [0, L.bayDoorOpen * L.doorSlideMax, 0]);

    const blastDoorSlab = markNamedPart(makeMesh('depot_blast_door_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, 0.09 * S, 0.02 * S, 2, 2.5)), matArmor));
    blastDoorOffset.add(blastDoorSlab);

    const doorBarGeo = makeRoundedBox(L.doorW - 0.14 * S, 0.08 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    for (const dy of [-0.36 * S, 0, 0.36 * S]) {
        const bar = makeMesh(`depot_door_rib_${dy === 0 ? 'mid' : dy > 0 ? 'top' : 'bot'}`, doorBarGeo, matSteel);
        bar.position.set(0, dy, 0.045 * S);
        blastDoorOffset.add(bar);
    }
    doorBarGeo.dispose();

    const bayCanopy = markNamedPart(makeMesh('depot_bay_canopy', bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.44 * S, 0.24 * S, 0.72 * S, 0.04 * S, 2, 2.4)), matSteel));
    bayCanopy.position.set(bayX, bayBotY + L.bayH + 0.12 * S, bayCenterZ + 0.32 * S);
    animGroup.add(bayCanopy);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`depot_canopy_strut_${sgn > 0 ? 'l' : 'r'}`,
            [bayX + sgn * (L.bayW * 0.5 + 0.06 * S), bayBotY + L.bayH - 0.42 * S, bayCenterZ + 0.02 * S],
            [bayX + sgn * (L.bayW * 0.5 + 0.06 * S), bayBotY + L.bayH + 0.04 * S, bayCenterZ + 0.54 * S],
            0.042 * S, matSteel, { parent: animGroup, embed: 0.03 * S }
        );
    }

    const lampGeo = makeRoundedBox(0.14 * S, 0.10 * S, 0.10 * S, 0.025 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const lamp = makeMesh(`depot_canopy_lamp_${sgn > 0 ? 'l' : 'r'}`, lampGeo, matGlow, false);
        lamp.position.set(bayX + sgn * (L.bayW * 0.44), bayBotY + L.bayH + 0.27 * S, bayCenterZ + 0.56 * S);
        animGroup.add(lamp);
    }
    lampGeo.dispose();

    const rearLouverY = L.wallBaseY + 1.25 * S;
    const zRearWall = L.wallD * 0.5 * (1 - (1 - L.wallTaper) * ((rearLouverY - 0.35 * S - L.wallBaseY) / L.wallH));
    const louverGeo = makeRecessedPanel(0.92 * S, 0.64 * S, 0.20 * S, 0.08 * S, 0.10 * S, 0.018 * S, { upAxis: '-z' });
    for (const sgn of [-1, 1]) {
        const lv = makeMesh(`depot_rear_louver_${sgn > 0 ? 'l' : 'r'}`, louverGeo, matSteel);
        lv.position.set(sgn * (L.wallW * 0.24), rearLouverY, -(zRearWall + 0.02 * S));
        animGroup.add(lv);
    }
    louverGeo.dispose();

    const rPipe = 0.055 * S;
    const rearPipeGeo = makeTaperedTube([
        [-L.wallW * 0.28, L.wallBaseY + 0.48 * S, -(zRearWall + 0.14 * S)],
        [-L.wallW * 0.10, L.wallBaseY + 0.48 * S, -(zRearWall + 0.14 * S)],
        [L.wallW * 0.10, L.wallBaseY + 0.48 * S, -(zRearWall + 0.14 * S)],
        [L.wallW * 0.28, L.wallBaseY + 0.48 * S, -(zRearWall + 0.14 * S)]
    ], rPipe, 14, 8);
    const rearPipe = makeMesh('depot_rear_conduit', rearPipeGeo, matBrass);
    animGroup.add(rearPipe);
    for (const px of [-L.wallW * 0.26, L.wallW * 0.26]) {
        makeStrutBetween(`depot_pipe_clamp_${px > 0 ? 'l' : 'r'}`, [px, L.wallBaseY + 0.48 * S, -zRearWall + 0.04 * S], [px, L.wallBaseY + 0.48 * S, -(zRearWall + 0.14 * S)], 0.04 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
    }

    const leftWallX = -(L.wallW * 0.5 * (1 - (1 - L.wallTaper) * 0.35));
    const sideHatch = makeMesh('depot_side_hatch', makeRecessedPanel(0.20 * S, 0.96 * S, 0.84 * S, 0.09 * S, 0.10 * S, 0.02 * S, { upAxis: '-x' }), matSteel);
    sideHatch.position.set(leftWallX - 0.02 * S, L.wallBaseY + 1.05 * S, 0.05 * S);
    animGroup.add(sideHatch);

    const barrierGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.42 * S, 0.88 * S, 0.05 * S, 2, 2.4, 0.65));
    const barrierX = -(L.wallW * 0.5 + 0.34 * S);
    for (const [bi, bz] of [[1, -0.58 * S], [2, 0.58 * S]]) {
        const bar = makeMesh(`depot_blast_barrier_${bi}`, barrierGeo, matConcrete);
        bar.position.set(Math.max(barrierX, -(L.plinthW * 0.5 - 0.20 * S)), L.plinthH + 0.19 * S, bz);
        animGroup.add(bar);
    }
    barrierGeo.dispose();

    const roofDecalMat = makeCanvasDecal('mat_depot_roof_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#F2C94C';
        ctx2d.lineWidth = 18;
        ctx2d.strokeRect(26, 26, w - 52, h - 52);
        ctx2d.fillStyle = '#F2C94C';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, 86);
        ctx2d.lineTo(w * 0.64, 170);
        ctx2d.lineTo(w * 0.64, 304);
        ctx2d.lineTo(w * 0.36, 304);
        ctx2d.lineTo(w * 0.36, 170);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#2B3138';
        ctx2d.fillRect(w * 0.36, 224, w * 0.28, 22);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 68px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AMMO 04', w * 0.5, 402, w - 96);
    }, { width: 512, height: 512, roughness: 0.56, metalness: 0.06 });
    mountSurfaceDecal('depot_roof_stencil_decal', roofCap, roofDecalMat, [L.roofW * 0.44, L.roofD * 0.54], {
        face: '+y', surfaceOffset: 0.006 * S, parent: animGroup
    });

    const hazardDecalMat = makeCanvasDecal('mat_depot_hazard_header', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#24282E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A82E';
        for (let x = -h; x < w + h; x += 56) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h);
            ctx2d.lineTo(x + 28, h);
            ctx2d.lineTo(x + 28 + h * 0.7, 0);
            ctx2d.lineTo(x + h * 0.7, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#24282E';
        ctx2d.fillRect(w * 0.22, h * 0.16, w * 0.56, h * 0.68);
        ctx2d.fillStyle = '#F7F2E4';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ORDNANCE BAY', w * 0.5, h * 0.52, w * 0.50);
    }, { width: 512, height: 128, roughness: 0.48, metalness: 0.10 });
    mountSurfaceDecal('depot_canopy_hazard_decal', bayCanopy, hazardDecalMat, [L.bayW + 0.26 * S, 0.18 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    if (L.hasLogisticsRig) {
        const rightWallTopX = L.wallW * 0.5 * L.wallTaper;
        const palletX = Math.min(L.wallW * 0.5 + 0.36 * S, L.plinthW * 0.5 - 0.44 * S);
        const palletZ = 0.20 * S;

        const pallet = markNamedPart(makeMesh('depot_ammo_pallet', makeRoundedBox(0.76 * S, 0.12 * S, 1.38 * S, 0.025 * S, 1, 2.5), matSteel));
        pallet.position.set(palletX, L.plinthH + 0.05 * S, palletZ);
        animGroup.add(pallet);

        const extCrateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.38 * S, 0.46 * S, 0.03 * S, 2, 2.5));
        const extCrate1 = markNamedPart(makeMesh('depot_ext_crate_1', extCrateGeo, matCrate));
        extCrate1.position.set(palletX, L.plinthH + 0.29 * S, palletZ - 0.34 * S);
        const extCrate2 = makeMesh('depot_ext_crate_2', extCrateGeo, matCrate);
        extCrate2.position.set(palletX - 0.02 * S, L.plinthH + 0.66 * S, palletZ - 0.32 * S);
        extCrate2.rotation.y = -0.14;
        animGroup.add(extCrate1, extCrate2);
        extCrateGeo.dispose();

        const crateDecalMat = makeCanvasDecal('mat_depot_crate_stencil', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.strokeStyle = '#F2C94C';
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.fillStyle = '#F2C94C';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('HE-105', w * 0.5, h * 0.52, w - 54);
        }, { width: 256, height: 256, roughness: 0.58, metalness: 0.04 });
        mountSurfaceDecal('depot_ext_crate_decal', extCrate1, crateDecalMat, [0.34 * S, 0.24 * S], {
            face: '+x', surfaceOffset: 0.005 * S, parent: animGroup
        });

        for (let i = 0; i < 3; i++) {
            const extSh = makeMesh(`depot_ext_shell_${i + 1}`, shellGeo, matBrass);
            extSh.position.set(palletX - 0.14 * S + (i % 2) * 0.24 * S, L.plinthH + 0.10 * S, palletZ + 0.20 * S + Math.floor(i / 2) * 0.24 * S);
            animGroup.add(extSh);
        }

        const hoistY = L.wallBaseY + L.wallH - 0.20 * S;
        const hoistBeam = markNamedPart(makeMesh('depot_hoist_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.94 * S, 0.16 * S, 0.22 * S, 0.025 * S, 2, 2.5)), matHazard));
        hoistBeam.position.set(rightWallTopX + 0.36 * S, hoistY, palletZ);
        animGroup.add(hoistBeam);

        makeStrutBetween('depot_hoist_brace', [rightWallTopX - 0.04 * S, hoistY - 0.56 * S, palletZ], [rightWallTopX + 0.64 * S, hoistY - 0.04 * S, palletZ], 0.045 * S, matSteel, { parent: animGroup, embed: 0.03 * S });

        const rDrum = 0.12 * S;
        const drumGeo = makeLatheProfile([[0, -0.14 * S], [rDrum, -0.14 * S], [rDrum, 0.14 * S], [0, 0.14 * S]], 12);
        const winchDrum = makeMesh('depot_hoist_winch', drumGeo, matSteel);
        winchDrum.rotation.x = Math.PI * 0.5;
        winchDrum.position.set(palletX, hoistY - 0.14 * S, palletZ);
        animGroup.add(winchDrum);
        drumGeo.dispose();

        makeStrutBetween('depot_hoist_cable', [palletX, hoistY - 0.16 * S, palletZ], [palletX, hoistY - 0.66 * S, palletZ], 0.018 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
        const hookBlock = makeMesh('depot_hoist_hook', makeRoundedBox(0.14 * S, 0.16 * S, 0.14 * S, 0.03 * S, 1, 2.5), matBrass);
        hookBlock.position.set(palletX, hoistY - 0.72 * S, palletZ);
        animGroup.add(hookBlock);

        const commsX = -L.roofW * 0.34;
        const commsZ = -L.roofD * 0.26;
        const commsBaseY = L.roofBaseY + L.roofH - 0.02 * S;
        const commsBox = markNamedPart(makeMesh('depot_comms_box', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.44 * S, 0.68 * S, 0.05 * S, 2, 2.5)), matSteel));
        commsBox.position.set(commsX, commsBaseY + 0.22 * S, commsZ);
        animGroup.add(commsBox);

        const mastTopY = commsBaseY + 1.18 * S;
        makeStrutBetween('depot_comms_mast', [commsX, commsBaseY + 0.40 * S, commsZ], [commsX, mastTopY, commsZ], 0.055 * S, matSteel, { parent: animGroup, embed: 0.03 * S });

        const radarPivot = mountPivotAtLocal('radar_pivot', animGroup, [commsX, mastTopY, commsZ], {
            role: 'radar_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 14, spinAxis: 'y' }
        });
        const radarOffset = makeOffsetGroup(radarPivot, 'radar_offset', [0, 0.42, 0], [0, 0, 0]);

        const rDish = 0.38 * S;
        const dishGeo = makeLatheProfile([[0, 0], [rDish * 0.45, 0.03 * S], [rDish, 0.14 * S], [rDish * 0.96, 0.18 * S], [rDish * 0.42, 0.07 * S], [0, 0.04 * S]], 16);
        const radarDish = markNamedPart(makeMesh('depot_radar_dish', dishGeo, matConcrete));
        radarDish.rotation.x = Math.PI * 0.36;
        radarDish.position.set(0, 0.10 * S, 0.06 * S);
        radarOffset.add(radarDish);
        dishGeo.dispose();

        const rBeacon = 0.095 * S;
        const beaconGeo = makeLatheProfile([[0, 0], [rBeacon, 0], [rBeacon * 0.92, 0.10 * S], [0, 0.16 * S]], 12);
        const beaconDome = markNamedPart(makeMesh('depot_beacon_dome', beaconGeo, matGlow, false));
        beaconDome.position.set(0, 0.04 * S, -0.14 * S);
        radarOffset.add(beaconDome);
        beaconGeo.dispose();

        addSocket('top_stack', animGroup, [palletX, L.plinthH + 0.12 * S, palletZ], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'ammo_quiver'] });
    }
    shellGeo.dispose();

    addSocket('front_entry', animGroup, [bayX, L.plinthH, L.wallD * 0.5 + 0.56 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0.18 * S, L.roofBaseY + L.roofH + 0.14 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_depot_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(bunkerHull, { name: 'col_depot_bunker', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofDeck, { name: 'col_depot_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}