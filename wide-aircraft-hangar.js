// Asset: wide_aircraft_hangar | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama (sliding blast doors)
// Features: Wide barrel-vault truss roof, openable recessed bay, flight-ops annex, 512px aviation signage

export const meta = {
    id: 'wide_aircraft_hangar',
    name: 'Wide Aircraft Hangar',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 16.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'aircraft_bay', 'night_beacon'],
    sceneTags: ['airport', 'hangar', 'aviation', 'aircraft', 'landmark', 'architecture', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aviation_white', options: ['aviation_white', 'tactical_slate', 'cargo_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hangarSpanRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        doorOpenRatio: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        hasControlAnnex: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Commercial Wide-Body Hangar',
            values: { colorway: 'aviation_white', accentColor: '', hangarSpanRatio: 1.0, doorOpenRatio: 0.35, hasControlAnnex: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Cargo Hangar',
            values: { colorway: 'cargo_amber', accentColor: '', hangarSpanRatio: 0.85, doorOpenRatio: 0.15, hasControlAnnex: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Super-Wide Maintenance Hub',
            values: { colorway: 'aviation_white', accentColor: '', hangarSpanRatio: 1.2, doorOpenRatio: 0.85, hasControlAnnex: true, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Ops Tactical Hangar',
            values: { colorway: 'tactical_slate', accentColor: '#00E5FF', hangarSpanRatio: 1.05, doorOpenRatio: 0.6, hasControlAnnex: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open-Bay Slate Hangar',
            values: { colorway: 'tactical_slate', accentColor: '#FF9E2C', hangarSpanRatio: 1.1, doorOpenRatio: 0.95, hasControlAnnex: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['airport_control_tower', 'airport_pushback_tug', 'airport_fuel_tanker', 'airport_runway_approach_lights'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeStrutBetween,
        placeOnPlinth, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aviation_white', 'tactical_slate', 'cargo_amber'], 'aviation_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hangarSpanRatio = clamp(options.hangarSpanRatio, 0.85, 1.2, 1.0);
    const doorOpenRatio = clamp(options.doorOpenRatio, 0.0, 1.0, 0.35);
    const hasControlAnnex = options.hasControlAnnex !== undefined ? Boolean(options.hasControlAnnex) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, hangarSpanRatio, doorOpenRatio, hasControlAnnex, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16D_world_landmark',
        rigClass: 'static_diorama',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        aviation_white: { wall: '#E8EDF2', roof: '#8D9AA8', steel: '#4A5564', concrete: '#767E88', dark: '#2F3640', hazard: '#F2A922', glow: '#FFF0C2', signBg: '#1E2C3E' },
        tactical_slate: { wall: '#4B5563', roof: '#343C47', steel: '#252B33', concrete: '#5E656E', dark: '#1C2026', hazard: '#E5951E', glow: '#00E5FF', signBg: '#161B22' },
        cargo_amber: { wall: '#D9CFC0', roof: '#7D6A58', steel: '#4A4E54', concrete: '#727578', dark: '#30343A', hazard: '#E07A22', glow: '#FFBE42', signBg: '#2B241E' }
    };
    const pal = PALETTES[colorway] || PALETTES.aviation_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hangarSpanRatio,
        doorOpenRatio,
        hasControlAnnex,
        subApronH: 0.28 * S,
        apronH: 0.56 * S,
        bayW: 22.0 * S * hangarSpanRatio,
        bayD: 17.6 * S,
        sideWallT: 1.85 * S,
        rearWallT: 1.55 * S,
        wallH: 10.8 * S,
        doorH: 8.6 * S,
        doorThick: 0.42 * S,
        roofArchH: 5.2 * S,
        roofOverhangZ: 1.35 * S,
        roofOverhangX: 0.95 * S,
        penthouseH: 1.65 * S,
        mastH: 6.4 * S,
        apronFrontPad: 6.2 * S,
        apronSidePad: 3.4 * S,
        apronRearPad: 2.6 * S,
        annexW: 5.4 * S,
        annexD: 11.4 * S,
        annexH: 13.6 * S,
        cabH: 3.2 * S
    });

    const outerW = L.bayW + L.sideWallT * 2;
    const outerD = L.bayD + L.rearWallT;
    const deckY = L.subApronH + L.apronH;
    const hangarCenterZ = -1.8 * S;
    const frontFaceZ = hangarCenterZ + outerD * 0.5;
    const rearFaceZ = hangarCenterZ - outerD * 0.5;
    const bayHalfW = L.bayW * 0.5;
    const outerHalfW = outerW * 0.5;
    const apronW = outerW + L.apronSidePad * 2 + (L.hasControlAnnex ? L.annexW * 0.85 : 0);
    const apronD = outerD + L.apronFrontPad + L.apronRearPad;
    const apronCenterX = L.hasControlAnnex ? -L.annexW * 0.42 : 0;
    const apronCenterZ = hangarCenterZ + (L.apronFrontPad - L.apronRearPad) * 0.5;
    const roofBaseY = deckY + L.wallH;
    const roofCrownY = roofBaseY + L.roofArchH;

    const matWall = makeMat('mat_hangar_wall', 'primary_surface', {
        color: pal.wall, roughness: 0.56, metalness: 0.14, hdrMetalness: 0.34,
        microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matRoof = makeMat('mat_hangar_roof', 'secondary_trim', {
        color: pal.roof, roughness: 0.44, metalness: 0.32, hdrMetalness: 0.62,
        microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_hangar_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matConcrete = makeMat('mat_hangar_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone'
    });
    const matDark = makeMat('mat_hangar_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.72, metalness: 0.08,
        microTexture: true, microKind: 'rubber'
    });
    const matHazard = makeMat('mat_hangar_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.46, metalness: 0.04
    });
    const matGlass = makeMat('mat_hangar_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.62, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_hangar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matBeaconRed = makeMat('mat_hangar_beacon_red', 'emissive_core', {
        color: '#FF3B4B', roughness: 0.12, metalness: 0.06,
        emissive: '#FF3B4B', emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: '#FF3B4B', dayEmissiveIntensity: 0.45,
        nightEmissive: '#FF3B4B', nightEmissiveIntensity: 1.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aviation_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hangar_wall) matByName.mat_hangar_wall.color.set(p.wall);
        if (matByName.mat_hangar_roof) matByName.mat_hangar_roof.color.set(p.roof);
        if (matByName.mat_hangar_steel) matByName.mat_hangar_steel.color.set(p.steel);
        if (matByName.mat_hangar_concrete) matByName.mat_hangar_concrete.color.set(p.concrete);
        if (matByName.mat_hangar_dark) matByName.mat_hangar_dark.color.set(p.dark);
        if (matByName.mat_hangar_hazard) matByName.mat_hangar_hazard.color.set(p.hazard);
        if (matByName.mat_hangar_glow) {
            matByName.mat_hangar_glow.color.set(g);
            setDayEmissive(matByName.mat_hangar_glow, g, 0.35);
            setNightEmissive(matByName.mat_hangar_glow, g, 1.65);
        }
    });

    // 1. Stepped Concrete Apron Foundation
    const subApron = makeMesh('hangar_sub_apron', makeRoundedBox(apronW + 1.4 * S, L.subApronH, apronD + 1.4 * S, 0.10 * S, 1, 2.4), matDark);
    subApron.position.set(apronCenterX, L.subApronH * 0.5, apronCenterZ);
    animGroup.add(subApron);

    const apron = markNamedPart(makeMesh('hangar_apron_plinth', makeRoundedBox(apronW, L.apronH, apronD, 0.14 * S, 2, 2.45), matConcrete));
    apron.position.set(apronCenterX, L.subApronH + L.apronH * 0.5 - 0.02 * S, apronCenterZ);
    animGroup.add(apron);

    const bayFloor = makeMesh('hangar_bay_floor', makeRoundedBox(L.bayW + 0.2 * S, 0.08 * S, L.bayD + 0.4 * S, 0.02 * S, 1, 2.4), matDark);
    bayFloor.position.set(0, deckY + 0.02 * S, hangarCenterZ + L.rearWallT * 0.5);
    animGroup.add(bayFloor);

    // 2. Main Hangar Structural Walls (Open Front Aircraft Bay)
    const wallLGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sideWallT, L.wallH, outerD, 0.12 * S, 2, 2.45));
    const wallL = markNamedPart(makeMesh('hangar_wall_left', wallLGeo, matWall));
    wallL.position.set(bayHalfW + L.sideWallT * 0.5, deckY + L.wallH * 0.5 - 0.04 * S, hangarCenterZ);
    animGroup.add(wallL);

    const wallR = markNamedPart(makeMesh('hangar_wall_right', wallLGeo, matWall));
    wallR.position.set(-(bayHalfW + L.sideWallT * 0.5), deckY + L.wallH * 0.5 - 0.04 * S, hangarCenterZ);
    animGroup.add(wallR);
    wallLGeo.dispose();

    const rearWall = markNamedPart(makeMesh('hangar_wall_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.16 * S, L.wallH - 0.04 * S, L.rearWallT, 0.12 * S, 2, 2.45)), matWall));
    rearWall.position.set(0, deckY + L.wallH * 0.5 - 0.04 * S, rearFaceZ + L.rearWallT * 0.5);
    animGroup.add(rearWall);

    const headerH = L.wallH - L.doorH;
    const headerBeam = markNamedPart(makeMesh('hangar_front_header', bakeConvexEdgeHighlight(makeRoundedBox(outerW + 0.36 * S, headerH, 1.45 * S, 0.12 * S, 2, 2.45)), matSteel));
    headerBeam.position.set(0, deckY + L.doorH + headerH * 0.5 - 0.02 * S, frontFaceZ - 0.45 * S);
    animGroup.add(headerBeam);

    const headerStripe = makeMesh('hangar_header_stripe', makeRoundedBox(outerW + 0.42 * S, 0.28 * S, 0.18 * S, 0.04 * S, 1, 2.4), matHazard);
    headerStripe.position.set(0, deckY + L.doorH + 0.22 * S, frontFaceZ + 0.28 * S);
    animGroup.add(headerStripe);

    const doorRailUpper = makeMesh('hangar_door_rail_upper', makeRoundedBox(outerW + 2.2 * S, 0.34 * S, 0.52 * S, 0.06 * S, 1, 2.4), matDark);
    doorRailUpper.position.set(0, deckY + L.doorH + 0.06 * S, frontFaceZ + 0.38 * S);
    const doorRailLower = makeMesh('hangar_door_rail_lower', makeRoundedBox(outerW + 2.2 * S, 0.12 * S, 0.56 * S, 0.03 * S, 1, 2.4), matSteel);
    doorRailLower.position.set(0, deckY + 0.04 * S, frontFaceZ + 0.38 * S);
    animGroup.add(doorRailUpper, doorRailLower);

    // Exterior Buttress Columns & Side Cladding Ribs
    const buttressGeo = makeRoundedBox(0.55 * S, L.wallH - 0.24 * S, 0.72 * S, 0.08 * S, 1, 2.45);
    for (let bi = 0; bi < 4; bi++) {
        const bz = rearFaceZ + 2.2 * S + bi * ((outerD - 4.4 * S) / 3);
        const colL = makeMesh(`hangar_buttress_l_${bi + 1}`, buttressGeo, matSteel);
        colL.position.set(outerHalfW + 0.20 * S, deckY + L.wallH * 0.5 - 0.10 * S, bz);
        animGroup.add(colL);
        if (!L.hasControlAnnex || bi === 0 || bi === 3) {
            const colR = makeMesh(`hangar_buttress_r_${bi + 1}`, buttressGeo, matSteel);
            colR.position.set(-(outerHalfW + 0.20 * S), deckY + L.wallH * 0.5 - 0.10 * S, bz);
            animGroup.add(colR);
        }
    }
    buttressGeo.dispose();

    // Interior Overhead Gantry Crane & Bay Ceiling Strip Lights
    const gantryBeam = markNamedPart(makeMesh('hangar_interior_gantry', makeRoundedBox(L.bayW + 0.2 * S, 0.75 * S, 0.95 * S, 0.08 * S, 1, 2.4), matHazard));
    gantryBeam.position.set(0, deckY + L.doorH + 0.55 * S, hangarCenterZ + 1.2 * S);
    const gantryHoist = makeMesh('hangar_gantry_hoist', makeRoundedBox(1.8 * S, 0.95 * S, 1.35 * S, 0.10 * S, 1, 2.4), matSteel);
    gantryHoist.position.set(L.bayW * 0.16, deckY + L.doorH + 0.10 * S, hangarCenterZ + 1.2 * S);
    animGroup.add(gantryBeam, gantryHoist);

    const bayLightGeo = makeRoundedBox(L.bayW * 0.62, 0.16 * S, 0.36 * S, 0.04 * S, 1, 2.4);
    for (const [li, lz] of [[1, hangarCenterZ - 3.6 * S], [2, hangarCenterZ + 2.8 * S]]) {
        const bLight = makeMesh(`hangar_bay_light_${li}`, bayLightGeo, matGlow, false);
        bLight.position.set(0, roofBaseY + 0.85 * S, lz);
        animGroup.add(bLight);
    }
    bayLightGeo.dispose();

    // 3. Wide Barrel-Vault Arch Roof & External Truss Ribs
    const roofHalfW = outerHalfW + L.roofOverhangX;
    const roofD = outerD + L.roofOverhangZ * 2;
    const archPts = [];
    const archSegs = 14;
    for (let i = 0; i <= archSegs; i++) {
        const u = i / archSegs;
        const x = -roofHalfW + u * (roofHalfW * 2);
        const normX = x / roofHalfW;
        const y = Math.cos(normX * Math.PI * 0.5) * L.roofArchH;
        archPts.push([x, y]);
    }
    archPts.push([roofHalfW, -0.35 * S], [-roofHalfW, -0.35 * S]);

    const roofVaultGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, roofD, 0.14 * S, { axis: 'z', bevelSegments: 2 }));
    const roofVault = markNamedPart(makeMesh('hangar_barrel_roof', roofVaultGeo, matRoof));
    roofVault.position.set(0, roofBaseY - 0.06 * S, hangarCenterZ);
    animGroup.add(roofVault);
    roofVaultGeo.dispose();

    const ribPts = [];
    const ribOuterW = roofHalfW + 0.28 * S;
    for (let i = 0; i <= archSegs; i++) {
        const u = i / archSegs;
        const x = -ribOuterW + u * (ribOuterW * 2);
        const normX = x / ribOuterW;
        const y = Math.cos(normX * Math.PI * 0.5) * (L.roofArchH + 0.34 * S);
        ribPts.push([x, y]);
    }
    for (let i = archSegs; i >= 0; i--) {
        const u = i / archSegs;
        const x = -roofHalfW + u * (roofHalfW * 2);
        const normX = x / roofHalfW;
        const y = Math.cos(normX * Math.PI * 0.5) * (L.roofArchH - 0.18 * S);
        ribPts.push([x, y]);
    }
    const roofRibGeo = makeBeveledExtrude(ribPts, 0.44 * S, 0.06 * S, { axis: 'z', bevelSegments: 1 });
    for (let ri = 0; ri < 6; ri++) {
        const rz = hangarCenterZ - roofD * 0.46 + ri * ((roofD * 0.92) / 5);
        const rib = makeMesh(`hangar_roof_truss_rib_${ri + 1}`, roofRibGeo, matSteel);
        rib.position.set(0, roofBaseY - 0.04 * S, rz);
        animGroup.add(rib);
    }
    roofRibGeo.dispose();

    // Rooftop Skylight Clerestories & Ridge Ventilation Penthouse
    const skyFrameGeo = makeRoundedBox(2.2 * S, 0.55 * S, roofD * 0.68, 0.08 * S, 1, 2.4);
    const skyGlassGeo = makeRoundedBox(1.85 * S, 0.28 * S, roofD * 0.64, 0.04 * S, 1, 2.4);
    for (const [si, sx] of [['l', 1], ['r', -1]]) {
        const skX = sx * (roofHalfW * 0.38);
        const skY = roofBaseY + Math.cos((skX / roofHalfW) * Math.PI * 0.5) * L.roofArchH;
        const skFrame = makeMesh(`hangar_skylight_frame_${si}`, skyFrameGeo, matDark);
        skFrame.position.set(skX, skY + 0.12 * S, hangarCenterZ);
        skFrame.rotation.z = -sx * 0.26;
        const skGlass = makeMesh(`hangar_skylight_glass_${si}`, skyGlassGeo, matGlass, false);
        skGlass.position.set(skX, skY + 0.32 * S, hangarCenterZ);
        skGlass.rotation.z = -sx * 0.26;
        animGroup.add(skFrame, skGlass);
    }
    skyFrameGeo.dispose();
    skyGlassGeo.dispose();

    const penthouse = markNamedPart(makeMesh('hangar_ridge_penthouse', makeRoundedBox(4.8 * S, L.penthouseH, roofD * 0.54, 0.14 * S, 2, 2.45), matSteel));
    penthouse.position.set(0, roofCrownY + L.penthouseH * 0.5 - 0.18 * S, hangarCenterZ - 0.8 * S);
    const penthouseCap = makeMesh('hangar_penthouse_cap', makeRoundedBox(5.15 * S, 0.26 * S, roofD * 0.56, 0.06 * S, 1, 2.4), matDark);
    penthouseCap.position.set(0, roofCrownY + L.penthouseH - 0.14 * S, hangarCenterZ - 0.8 * S);
    animGroup.add(penthouse, penthouseCap);

    // Rooftop Aviation Obstruction Beacon Mast (reaches ~24.8m landmark height)
    const mastBaseY = roofCrownY + L.penthouseH - 0.16 * S;
    const mastZ = hangarCenterZ + 1.8 * S;
    const mastPlinth = makeMesh('hangar_mast_plinth', makeRoundedBox(1.85 * S, 0.55 * S, 1.85 * S, 0.08 * S, 1, 2.4), matDark);
    mastPlinth.position.set(0, mastBaseY + 0.25 * S, mastZ);
    const rMastBot = 0.22 * S;
    const rMastTop = 0.09 * S;
    const mastShaft = markNamedPart(makeMesh('hangar_beacon_mast', new THREE.CylinderGeometry(rMastTop, rMastBot, L.mastH, 10), matSteel));
    mastShaft.position.set(0, mastBaseY + 0.45 * S + L.mastH * 0.5, mastZ);
    const mastCrossbar = makeMesh('hangar_mast_crossbar', makeRoundedBox(2.4 * S, 0.16 * S, 0.16 * S, 0.04 * S, 1, 2.4), matHazard);
    mastCrossbar.position.set(0, mastBaseY + L.mastH * 0.72, mastZ);
    const rBeacon = 0.34 * S;
    const mastBeacon = markNamedPart(makeMesh('hangar_aviation_beacon', new THREE.SphereGeometry(rBeacon, 10, 8), matBeaconRed, false));
    const mastTopY = mastBaseY + 0.45 * S + L.mastH;
    mastBeacon.position.set(0, mastTopY + rBeacon * 0.65, mastZ);
    animGroup.add(mastPlinth, mastShaft, mastCrossbar, mastBeacon);

    for (const sx of [-1, 1]) {
        const brace = makeStrutBetween(
            `hangar_mast_brace_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.85 * S, mastBaseY + 0.40 * S, mastZ],
            [0, mastBaseY + L.mastH * 0.52, mastZ],
            0.07 * S,
            matSteel,
            { embed: 0.06 * S, radialSeg: 8 }
        );
        animGroup.add(brace);
    }

    // 4. Articulated Twin Sliding Blast Doors (prismatic_slide + Zeroed Rest Pose)
    const doorLeafW = bayHalfW + 0.35 * S;
    const doorSlideMax = bayHalfW * 0.86;
    const slideOffset = doorSlideMax * L.doorOpenRatio;
    const doorZ = frontFaceZ + 0.38 * S;

    const buildSlidingDoor = (side) => {
        const sgn = side === 'l' ? 1 : -1;
        const pivotName = `door_${side}_pivot`;
        const pivot = mountPivotAtLocal(pivotName, animGroup, [sgn * (doorLeafW * 0.5), deckY + L.doorH * 0.5, doorZ], {
            role: 'door_slide',
            kind: 'prismatic_slide',
            axes: ['x'],
            slideAxis: [sgn, 0, 0],
            limitsMeters: { x: sgn > 0 ? [0, doorSlideMax] : [-doorSlideMax, 0] },
            defaultOpenRatio: L.doorOpenRatio
        });
        const offsetHost = makeOffsetGroup(pivot, `door_${side}_offset`, { rot: [0, 0, 0], pos: [sgn * slideOffset, 0, 0] });

        const leaf = markNamedPart(makeMesh(`hangar_door_leaf_${side}`, makeRoundedBox(doorLeafW - 0.08 * S, L.doorH - 0.14 * S, L.doorThick, 0.08 * S, 2, 2.45), matWall));
        offsetHost.add(leaf);

        const bottomStripe = makeMesh(`hangar_door_hazard_${side}`, makeRoundedBox(doorLeafW - 0.24 * S, 0.62 * S, 0.08 * S, 0.02 * S, 1, 2.4), matHazard);
        bottomStripe.position.set(0, -L.doorH * 0.5 + 0.52 * S, L.doorThick * 0.5 + 0.03 * S);
        offsetHost.add(bottomStripe);

        const winRecess = makeMesh(`hangar_door_window_frame_${side}`, makeRecessedPanel(doorLeafW * 0.72, 1.45 * S, 0.24 * S, 0.16 * S, 0.14 * S, 0.03 * S), matDark);
        winRecess.position.set(0, L.doorH * 0.20, L.doorThick * 0.5 + 0.04 * S);
        const winGlass = makeMesh(`hangar_door_window_glass_${side}`, makeRoundedBox(doorLeafW * 0.66, 1.12 * S, 0.08 * S, 0.02 * S, 1, 2.4), matGlass, false);
        winGlass.position.set(0, L.doorH * 0.20, L.doorThick * 0.5 + 0.06 * S);
        offsetHost.add(winRecess, winGlass);

        const ribGeo = makeRoundedBox(doorLeafW - 0.36 * S, 0.18 * S, 0.08 * S, 0.03 * S, 1, 2.4);
        for (const [ri, ry] of [[1, -L.doorH * 0.24], [2, -L.doorH * 0.06], [3, L.doorH * 0.38]]) {
            const dRib = makeMesh(`hangar_door_rib_${side}_${ri}`, ribGeo, matSteel);
            dRib.position.set(0, ry, L.doorThick * 0.5 + 0.03 * S);
            offsetHost.add(dRib);
        }
        ribGeo.dispose();

        const edgeSeal = makeMesh(`hangar_door_seal_${side}`, makeRoundedBox(0.24 * S, L.doorH - 0.12 * S, L.doorThick + 0.06 * S, 0.04 * S, 1, 2.4), matDark);
        edgeSeal.position.set(-sgn * (doorLeafW * 0.5 - 0.14 * S), 0, 0);
        offsetHost.add(edgeSeal);
    };
    buildSlidingDoor('l');
    buildSlidingDoor('r');

    // 5. Asymmetric Flight-Ops Control Annex & Radar Dome (hasControlAnnex)
    if (L.hasControlAnnex) {
        const annexGroup = makeGroup('hangar_control_annex_group');
        const annexX = -(outerHalfW + L.annexW * 0.5 - 0.18 * S);
        const annexZ = hangarCenterZ - 1.2 * S;

        const annexBase = markNamedPart(makeMesh('hangar_annex_tower', bakeConvexEdgeHighlight(makeRoundedBox(L.annexW, L.annexH, L.annexD, 0.14 * S, 2, 2.45)), matWall));
        annexBase.position.set(annexX, deckY + L.annexH * 0.5 - 0.04 * S, annexZ);
        annexGroup.add(annexBase);

        const annexCornice = makeMesh('hangar_annex_cornice', makeRoundedBox(L.annexW + 0.42 * S, 0.38 * S, L.annexD + 0.42 * S, 0.08 * S, 1, 2.4), matSteel);
        annexCornice.position.set(annexX, deckY + L.annexH - 0.14 * S, annexZ);
        annexGroup.add(annexCornice);

        const cabBaseY = deckY + L.annexH;
        const obsCab = markNamedPart(makeMesh('hangar_annex_obs_cab', makeRoundedBox(L.annexW * 0.92, L.cabH, L.annexD * 0.72, 0.12 * S, 2, 2.45, 1.08), matGlass, false));
        obsCab.position.set(annexX, cabBaseY + L.cabH * 0.5 - 0.04 * S, annexZ + 0.4 * S);
        const obsRoof = makeMesh('hangar_annex_obs_roof', makeRoundedBox(L.annexW * 1.12, 0.48 * S, L.annexD * 0.84, 0.10 * S, 2, 2.45), matDark);
        obsRoof.position.set(annexX, cabBaseY + L.cabH + 0.16 * S, annexZ + 0.4 * S);
        const obsGlowBand = makeMesh('hangar_annex_interior_glow', makeRoundedBox(L.annexW * 0.74, 0.42 * S, L.annexD * 0.56, 0.06 * S, 1, 2.4), matGlow, false);
        obsGlowBand.position.set(annexX, cabBaseY + L.cabH * 0.62, annexZ + 0.4 * S);
        annexGroup.add(obsCab, obsRoof, obsGlowBand);

        // Rooftop Radome Pedestal & Spherical Radome
        const radomeBaseY = cabBaseY + L.cabH + 0.38 * S;
        const radomePed = makeMesh('hangar_radome_pedestal', new THREE.CylinderGeometry(1.15 * S, 1.35 * S, 1.25 * S, 12), matSteel);
        radomePed.position.set(annexX, radomeBaseY + 0.58 * S, annexZ + 0.4 * S);
        const rRadome = 1.65 * S;
        const radomeSphere = markNamedPart(makeMesh('hangar_radome_sphere', new THREE.SphereGeometry(rRadome, 14, 10), matWall));
        radomeSphere.position.set(annexX, radomeBaseY + 1.15 * S + rRadome * 0.82, annexZ + 0.4 * S);
        const radomeCollar = makeMesh('hangar_radome_collar', new THREE.CylinderGeometry(1.42 * S, 1.42 * S, 0.24 * S, 12), matHazard);
        radomeCollar.position.set(annexX, radomeBaseY + 1.18 * S, annexZ + 0.4 * S);
        annexGroup.add(radomePed, radomeSphere, radomeCollar);

        // Annex Side Entry Canopy & Window Strip
        const annexWinStrip = makeMesh('hangar_annex_win_strip', makeRoundedBox(0.18 * S, 1.55 * S, L.annexD * 0.68, 0.04 * S, 1, 2.4), matGlass, false);
        annexWinStrip.position.set(annexX - L.annexW * 0.5 - 0.04 * S, deckY + L.annexH * 0.62, annexZ);
        const annexAwning = makeMesh('hangar_annex_awning', makeRoundedBox(1.85 * S, 0.24 * S, 3.6 * S, 0.05 * S, 1, 2.4), matSteel);
        annexAwning.position.set(annexX - L.annexW * 0.5 - 0.72 * S, deckY + 3.4 * S, annexZ + 2.2 * S);
        const annexDoor = makeMesh('hangar_annex_entry_recess', makeRecessedPanel(0.45 * S, 2.6 * S, 2.2 * S, 0.20 * S, 0.24 * S, 0.04 * S, { upAxis: '-x' }), matDark);
        annexDoor.position.set(annexX - L.annexW * 0.5 - 0.06 * S, deckY + 1.32 * S, annexZ + 2.2 * S);
        annexGroup.add(annexWinStrip, annexAwning, annexDoor);

        animGroup.add(annexGroup);
    }

    // 6. Rear Service Wall Details (Back-3/4 Polish: Louvers, HVAC Units, Service Bay)
    const rearServiceBay = markNamedPart(makeMesh('hangar_rear_service_bay', makeRecessedPanel(4.2 * S, 3.6 * S, 0.52 * S, 0.32 * S, 0.30 * S, 0.05 * S, { upAxis: '-z' }), matDark));
    rearServiceBay.position.set(0, deckY + 1.82 * S, rearFaceZ - 0.06 * S);
    animGroup.add(rearServiceBay);

    const louverGeo = makeRoundedBox(3.4 * S, 2.1 * S, 0.36 * S, 0.06 * S, 1, 2.4);
    for (const [li, lx] of [['l', bayHalfW * 0.58], ['r', -bayHalfW * 0.58]]) {
        const louver = makeMesh(`hangar_rear_louver_${li}`, louverGeo, matSteel);
        louver.position.set(lx, deckY + L.wallH * 0.66, rearFaceZ - 0.14 * S);
        animGroup.add(louver);
    }
    louverGeo.dispose();

    const hvacGeo = makeRoundedBox(2.4 * S, 1.85 * S, 1.55 * S, 0.10 * S, 1, 2.4);
    for (const [hi, hxRatio] of [[1, 0.42], [2, -0.42]]) {
        const hvac = makeMesh(`hangar_rear_hvac_${hi}`, hvacGeo, matSteel);
        placeOnPlinth(hvac, apron, { xRatio: hxRatio, zRatio: -0.90, margin: 0.45 * S, embed: 0.04 * S });
        animGroup.add(hvac);
    }
    hvacGeo.dispose();

    // 7. Front Apron Floodlight Bollards & Safety Guidance Beacons (Seated via placeOnPlinth)
    const bollardGeo = makeRoundedBox(0.56 * S, 1.35 * S, 0.56 * S, 0.08 * S, 1, 2.4);
    const rLampLens = 0.20 * S;
    const lampLensGeo = new THREE.SphereGeometry(rLampLens, 8, 6);
    for (const [bi, bxRatio, bzRatio] of [
        ['fl', 0.86, 0.88],
        ['fr', -0.86, 0.88],
        ['ml', 0.86, 0.42],
        ['mr', -0.86, 0.42]
    ]) {
        const post = makeMesh(`hangar_apron_bollard_${bi}`, bollardGeo, matDark);
        placeOnPlinth(post, apron, { xRatio: bxRatio, zRatio: bzRatio, margin: 0.55 * S, embed: 0.04 * S });
        animGroup.add(post);
        const lens = makeMesh(`hangar_apron_lens_${bi}`, lampLensGeo, matGlow, false);
        lens.position.set(post.position.x, post.position.y + 0.72 * S, post.position.z);
        animGroup.add(lens);
    }
    bollardGeo.dispose();
    lampLensGeo.dispose();

    // 8. 512px Crisp Aviation Signage & Apron Markings (mountSurfaceDecal)
    const matHeaderSign = makeCanvasDecal('mat_hangar_header_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.signBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.fillRect(0, 0, w, 18);
        ctx2d.fillRect(0, h - 18, w, 18);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HANGAR 04 • WIDE-BODY', w * 0.5, h * 0.52, w - 48);
    }, {
        width: 512, height: 144, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('hangar_front_sign_decal', headerBeam, matHeaderSign, [7.8 * S, 1.45 * S], {
        face: '+z', offsetUV: [0, 0.16 * S], surfaceOffset: 0.022 * S, parent: animGroup
    });

    const matApronMarking = makeCanvasDecal('mat_hangar_apron_marking', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.fillRect(w * 0.47, 24, w * 0.06, h - 48);
        ctx2d.fillRect(w * 0.22, h * 0.34, w * 0.56, 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BAY 04', w * 0.5, h * 0.68, w - 64);
    }, { width: 512, height: 512, roughness: 0.84, metalness: 0.02 });
    mountSurfaceDecal('hangar_apron_taxi_decal', apron, matApronMarking, [7.2 * S, 4.6 * S], {
        face: '+y', offsetUV: [-apronCenterX, -(frontFaceZ + L.apronFrontPad * 0.50 - apronCenterZ)], surfaceOffset: 0.018 * S, parent: animGroup
    });

    const matRearSign = makeCanvasDecal('mat_hangar_rear_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.signBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SERVICE ACCESS 04', w * 0.5, h * 0.52, w - 48);
    }, { width: 512, height: 160, transparent: false });
    mountSurfaceDecal('hangar_rear_sign_decal', rearWall, matRearSign, [4.6 * S, 1.25 * S], {
        face: '-z', offsetUV: [0, 1.45 * S], surfaceOffset: 0.022 * S, parent: animGroup
    });

    // 9. Sockets & Analytical Colliders (Open Bay Drive-Through Preserved)
    addSocket('front_entry', animGroup, [0, deckY, frontFaceZ + L.apronFrontPad * 0.55], [0, 0, 0], { accepts: ['character_driver', 'prop_small'] });
    addSocket('bay_center', animGroup, [0, deckY + 0.06 * S, hangarCenterZ + 0.8 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, mastTopY + rBeacon + 0.35 * S, mastZ], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(apron, { name: 'col_hangar_apron', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(wallL, { name: 'col_hangar_wall_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(wallR, { name: 'col_hangar_wall_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(rearWall, { name: 'col_hangar_rear', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofVault, { name: 'col_hangar_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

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