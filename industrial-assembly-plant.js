// Asset: industrial_assembly_plant | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Features: Sawtooth Assembly Hall, Rotary Exhaust Turbine & Drive Gear, Conveyor Outfeed, Smokestacks, Silo & Gantry

export const meta = {
    id: 'industrial_assembly_plant',
    name: 'Industrial Assembly Plant',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'industrial_plant'],
    sceneTags: ['factory', 'assembly_plant', 'industrial', 'machinery', 'smokestack', 'conveyor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_steel', options: ['hazard_steel', 'factory_brass', 'clean_tech'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bayCount: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasSideSilo: { type: 'boolean', group: 'structure', default: true },
        hasGantryCrane: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Standard 3-Bay Assembly Plant',
            values: { colorway: 'hazard_steel', accentColor: '', bayCount: 3, hasSideSilo: true, hasGantryCrane: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 2-Bay Workshop',
            values: { colorway: 'clean_tech', accentColor: '', bayCount: 2, hasSideSilo: false, hasGantryCrane: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 4-Bay Mega Foundry',
            values: { colorway: 'factory_brass', accentColor: '', bayCount: 4, hasSideSilo: true, hasGantryCrane: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Shift Active Plant',
            values: { colorway: 'hazard_steel', accentColor: '#00E5FF', bayCount: 3, hasSideSilo: true, hasGantryCrane: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open-Yard Gantry Line',
            values: { colorway: 'clean_tech', accentColor: '#FF9E2C', bayCount: 3, hasSideSilo: false, hasGantryCrane: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['automated_conveyor_line', 'industrial_gantry_crane', 'hydraulic_press_unit', 'cooling_tower_module'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_steel', 'factory_brass', 'clean_tech'], 'hazard_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bayCount = clampInt(options.bayCount, 2, 4, 3);
    const hasSideSilo = options.hasSideSilo !== undefined ? Boolean(options.hasSideSilo) : true;
    const hasGantryCrane = options.hasGantryCrane !== undefined ? Boolean(options.hasGantryCrane) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bayCount, hasSideSilo, hasGantryCrane, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_steel: {
            wall: '#5A6573', trim: '#323842', metal: '#B8C4D0', hazard: '#E8A528',
            plinth: '#484E57', belt: '#282D34', glass: '#8FD3F4', glow: '#FF9E2C', windowGlow: '#FFD180'
        },
        factory_brass: {
            wall: '#6E5A4B', trim: '#3A322E', metal: '#D4A24C', hazard: '#C94B3B',
            plinth: '#4E4A45', belt: '#2A2726', glass: '#9ACCE0', glow: '#FF9E2C', windowGlow: '#FFCA7A'
        },
        clean_tech: {
            wall: '#C8D2DC', trim: '#3B4858', metal: '#9EB2C4', hazard: '#2F6FD6',
            plinth: '#545C66', belt: '#2B313A', glass: '#82D8F7', glow: '#00E5FF', windowGlow: '#A6ECFF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hallW = bayCount * 1.32 * S;
    const plinthW = (bayCount * 1.45 + 1.85) * S;
    const plinthH = 0.26 * S;
    const plinthD = 4.20 * S;
    const hallH = 2.15 * S;
    const hallD = 2.65 * S;
    const hallCenterX = -0.42 * S;
    const hallCenterZ = -0.22 * S;
    const rSilo = 0.60 * S;

    const L = strictLayout({
        S, bayCount, hasSideSilo, hasGantryCrane,
        plinthW, plinthH, plinthD,
        curbH: 0.06 * S,
        hallW, hallH, hallD, hallCenterX, hallCenterZ,
        hallLeftX: hallCenterX - hallW * 0.5,
        hallRightX: hallCenterX + hallW * 0.5,
        hallFrontZ: hallCenterZ + hallD * 0.5,
        hallBackZ: hallCenterZ - hallD * 0.5,
        hallTopY: plinthH + 0.06 * S + hallH,
        bayW: hallW / bayCount,
        sawtoothH: 0.66 * S,
        rStackBase: 0.28 * S,
        rStackTop: 0.19 * S,
        stackH: 2.25 * S,
        rSilo,
        siloH: 2.20 * S,
        siloX: hallCenterX + hallW * 0.5 + rSilo + 0.16 * S,
        siloZ: hallCenterZ - 0.12 * S,
        rDriveGear: 0.34 * S,
        rRotor: 0.36 * S,
        conveyorX: hallCenterX - hallW * 0.22,
        conveyorY: plinthH + 0.06 * S + 0.48 * S,
        conveyorW: 0.72 * S,
        conveyorLen: 1.42 * S
    });

    const matPlinth = makeMat('mat_plant_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.04, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matWall = makeMat('mat_plant_wall', 'primary_surface', {
        color: pal.wall, roughness: 0.44, metalness: 0.24, hdrMetalness: 0.46, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_plant_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.78, microKind: 'metal'
    });
    const matHazard = makeMat('mat_plant_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.36, metalness: 0.18, hdrMetalness: 0.32
    });
    const matMetal = makeMat('mat_plant_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGear = makeMat('mat_plant_gear', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matRotor = makeMat('mat_plant_rotor', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matBelt = makeMat('mat_plant_belt', 'secondary_trim', {
        color: pal.belt, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matCrate = makeMat('mat_plant_crate', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.72, metalness: 0.04, microKind: 'wood'
    });
    const matGlass = makeMat('mat_plant_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.16,
        emissive: pal.windowGlow, emissiveIntensity: nightMode ? 0.85 : 0.08,
        dayEmissive: pal.windowGlow, dayEmissiveIntensity: 0.08,
        nightEmissive: pal.windowGlow, nightEmissiveIntensity: 0.85
    });
    const matBeacon = makeMat('mat_plant_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_plant_plinth) matByName.mat_plant_plinth.color.set(p.plinth);
        if (matByName.mat_plant_wall) matByName.mat_plant_wall.color.set(p.wall);
        if (matByName.mat_plant_trim) matByName.mat_plant_trim.color.set(p.trim);
        if (matByName.mat_plant_hazard) matByName.mat_plant_hazard.color.set(p.hazard);
        if (matByName.mat_plant_metal) matByName.mat_plant_metal.color.set(p.metal);
        if (matByName.mat_plant_gear) matByName.mat_plant_gear.color.set(p.metal);
        if (matByName.mat_plant_rotor) matByName.mat_plant_rotor.color.set(p.metal);
        if (matByName.mat_plant_belt) matByName.mat_plant_belt.color.set(p.belt);
        if (matByName.mat_plant_glass) {
            matByName.mat_plant_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_plant_glass, p.windowGlow, 0.08);
            setNightEmissive(matByName.mat_plant_glass, p.windowGlow, 0.85);
        }
        if (matByName.mat_plant_beacon) {
            matByName.mat_plant_beacon.color.set(g);
            setDayEmissive(matByName.mat_plant_beacon, g, 0.32);
            setNightEmissive(matByName.mat_plant_beacon, g, 1.65);
        }
    });

    const deckY = L.plinthH + L.curbH;

    // 1. Stepped Concrete Foundation Plinth & Safety Bollards
    const plinthSlab = markNamedPart(makeMesh(
        'plant_foundation_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.04 * S, 2, 2.45),
        matPlinth
    ));
    plinthSlab.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthSlab);

    const plinthCurb = makeMesh(
        'plant_foundation_curb',
        makeRoundedBox(L.plinthW - 0.16 * S, L.curbH, L.plinthD - 0.16 * S, 0.02 * S, 2, 2.5),
        matTrim
    );
    plinthCurb.position.set(0, L.plinthH + L.curbH * 0.5 - 0.008 * S, 0);
    animGroup.add(plinthCurb);

    const bollardGeo = makeLatheProfile([
        [0, 0], [0.075 * S, 0], [0.075 * S, 0.04 * S], [0.055 * S, 0.05 * S],
        [0.052 * S, 0.40 * S], [0.038 * S, 0.44 * S], [0, 0.45 * S]
    ], 10);
    for (const bx of [L.conveyorX - 0.54 * S, L.conveyorX + 0.54 * S, L.hallRightX - 0.20 * S]) {
        const bollard = makeMesh(`plant_safety_bollard_${bx > 0 ? 'r' : 'l'}_${Math.round(Math.abs(bx) * 100)}`, bollardGeo, matHazard);
        bollard.position.set(bx, deckY - 0.015 * S, L.plinthD * 0.5 - 0.24 * S);
        animGroup.add(bollard);
    }
    bollardGeo.dispose();

    // 2. Main Industrial Assembly Hall + Pilasters + Sawtooth Roof Bays
    const hallBody = markNamedPart(makeMesh(
        'plant_assembly_hall',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hallW, L.hallH, L.hallD, 0.06 * S, 2, 2.45, 0.96)),
        matWall
    ));
    hallBody.position.set(L.hallCenterX, deckY + L.hallH * 0.5 - 0.015 * S, L.hallCenterZ);
    animGroup.add(hallBody);

    const pilasterGeo = makeRoundedBox(0.14 * S, L.hallH + 0.04 * S, 0.12 * S, 0.02 * S, 1, 2.5);
    for (let i = 0; i <= L.bayCount; i++) {
        const px = L.hallLeftX + i * L.bayW;
        const pFront = makeMesh(`plant_pilaster_f_${i}`, pilasterGeo, matTrim);
        pFront.position.set(px, deckY + L.hallH * 0.5, L.hallFrontZ + 0.02 * S);
        const pBack = makeMesh(`plant_pilaster_b_${i}`, pilasterGeo, matTrim);
        pBack.position.set(px, deckY + L.hallH * 0.5, L.hallBackZ - 0.02 * S);
        animGroup.add(pFront, pBack);
    }
    pilasterGeo.dispose();

    const eavesBand = makeMesh(
        'plant_roof_eaves_band',
        makeRoundedBox(L.hallW + 0.14 * S, 0.14 * S, L.hallD + 0.14 * S, 0.03 * S, 2, 2.5),
        matTrim
    );
    eavesBand.position.set(L.hallCenterX, L.hallTopY - 0.02 * S, L.hallCenterZ);
    animGroup.add(eavesBand);

    const sawPts = [
        [-L.bayW * 0.49, 0],
        [L.bayW * 0.49, 0],
        [L.bayW * 0.49, 0.12 * S],
        [-L.bayW * 0.28, L.sawtoothH],
        [-L.bayW * 0.49, L.sawtoothH * 0.92]
    ];
    const sawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sawPts, L.hallD + 0.08 * S, 0.025 * S, { axis: 'z', bevelSegments: 1 }));
    const skylightGeo = makeRoundedBox(0.08 * S, L.sawtoothH * 0.62, L.hallD - 0.22 * S, 0.015 * S, 1, 2.5);
    for (let b = 0; b < L.bayCount; b++) {
        const bx = L.hallLeftX + (b + 0.5) * L.bayW;
        const bayRoof = markNamedPart(makeMesh(`plant_sawtooth_bay_${b + 1}`, sawGeo, matWall));
        bayRoof.position.set(bx, L.hallTopY + 0.02 * S, L.hallCenterZ);
        const glassStrip = makeMesh(`plant_skylight_${b + 1}`, skylightGeo, matGlass);
        glassStrip.position.set(bx - L.bayW * 0.44, L.hallTopY + L.sawtoothH * 0.48, L.hallCenterZ);
        glassStrip.rotation.z = -0.18;
        animGroup.add(bayRoof, glassStrip);
    }
    sawGeo.dispose();
    skylightGeo.dispose();

    // 3. Front Loading Bay Vestibule (Recessed Panel) + Canopy + 512px Signage
    const bayW = 1.24 * S;
    const bayH = 1.28 * S;
    const loadingBay = markNamedPart(makeMesh(
        'plant_loading_bay_vestibule',
        makeRecessedPanel(bayW, bayH, 0.26 * S, 0.12 * S, 0.20 * S, 0.025 * S, { face: '+z' }),
        matTrim
    ));
    loadingBay.position.set(L.conveyorX, deckY + bayH * 0.5 - 0.01 * S, L.hallFrontZ + 0.06 * S);
    animGroup.add(loadingBay);

    const shutterSlatGeo = makeRoundedBox(bayW - 0.26 * S, 0.09 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    for (let s = 0; s < 3; s++) {
        const slat = makeMesh(`plant_shutter_slat_${s + 1}`, shutterSlatGeo, matMetal);
        slat.position.set(L.conveyorX, deckY + bayH - 0.16 * S - s * 0.10 * S, L.hallFrontZ + 0.05 * S);
        animGroup.add(slat);
    }
    shutterSlatGeo.dispose();

    const bayCanopy = makeMesh(
        'plant_loading_canopy',
        makeRoundedBox(bayW + 0.28 * S, 0.10 * S, 0.44 * S, 0.02 * S, 2, 2.5),
        matHazard
    );
    bayCanopy.position.set(L.conveyorX, deckY + bayH + 0.06 * S, L.hallFrontZ + 0.24 * S);
    animGroup.add(bayCanopy);

    const signPlate = markNamedPart(makeMesh(
        'plant_header_sign_plate',
        makeRoundedBox(1.76 * S, 0.44 * S, 0.08 * S, 0.018 * S, 2, 2.5),
        matTrim
    ));
    signPlate.position.set(L.hallCenterX + 0.18 * S, deckY + L.hallH - 0.34 * S, L.hallFrontZ + 0.06 * S);
    animGroup.add(signPlate);

    const matSignDecal = makeCanvasDecal('mat_plant_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E8A528';
        const stripeW = 36;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h - 26);
            ctx2d.lineTo(x + stripeW, h - 26);
            ctx2d.lineTo(x + stripeW - 22, h);
            ctx2d.lineTo(x - 22, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ASSEMBLY PLANT 04', w * 0.5, h * 0.42, w - 44);
    }, { width: 512, height: 160, dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08, nightEmissive: glowHex, nightEmissiveIntensity: 0.72 });
    mountSurfaceDecal('plant_header_sign_decal', signPlate, matSignDecal, [1.66 * S, 0.38 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 4. Front-Right Control Room Pod & Back-3/4 Industrial Details
    const ctrlPod = markNamedPart(makeMesh(
        'plant_control_room_pod',
        makeRoundedBox(1.12 * S, 0.84 * S, 0.52 * S, 0.04 * S, 2, 2.5),
        matWall
    ));
    ctrlPod.position.set(L.hallRightX - 0.62 * S, deckY + 0.96 * S, L.hallFrontZ + 0.18 * S);
    const ctrlWindow = makeMesh(
        'plant_control_window',
        makeRoundedBox(0.92 * S, 0.38 * S, 0.08 * S, 0.015 * S, 1, 2.5),
        matGlass
    );
    ctrlWindow.position.set(L.hallRightX - 0.62 * S, deckY + 1.02 * S, L.hallFrontZ + 0.43 * S);
    const ctrlRoof = makeMesh(
        'plant_control_roof',
        makeRoundedBox(1.22 * S, 0.09 * S, 0.62 * S, 0.02 * S, 2, 2.5),
        matTrim
    );
    ctrlRoof.position.set(L.hallRightX - 0.62 * S, deckY + 1.40 * S, L.hallFrontZ + 0.20 * S);
    animGroup.add(ctrlPod, ctrlWindow, ctrlRoof);

    const rearTransformer = markNamedPart(makeMesh(
        'plant_rear_transformer',
        makeRoundedBox(1.04 * S, 0.92 * S, 0.46 * S, 0.04 * S, 2, 2.5),
        matTrim
    ));
    rearTransformer.position.set(L.hallCenterX + 0.32 * S, deckY + 0.45 * S, L.hallBackZ - 0.20 * S);
    animGroup.add(rearTransformer);

    const rearFinGeo = makeRoundedBox(0.84 * S, 0.05 * S, 0.10 * S, 0.01 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`plant_rear_cooling_fin_${f + 1}`, rearFinGeo, matMetal);
        fin.position.set(L.hallCenterX + 0.32 * S, deckY + 0.22 * S + f * 0.17 * S, L.hallBackZ - 0.44 * S);
        animGroup.add(fin);
    }
    rearFinGeo.dispose();

    const rearDoor = makeMesh(
        'plant_rear_service_alcove',
        makeRecessedPanel(0.68 * S, 1.12 * S, 0.20 * S, 0.08 * S, 0.14 * S, 0.02 * S, { face: '-z' }),
        matTrim
    );
    rearDoor.position.set(L.hallLeftX + 0.68 * S, deckY + 0.55 * S, L.hallBackZ - 0.06 * S);
    animGroup.add(rearDoor);

    // 5. Exterior Conveyor Outfeed Line & Assembly Crates
    const convFrame = markNamedPart(makeMesh(
        'plant_conveyor_frame',
        makeRoundedBox(L.conveyorW, 0.14 * S, L.conveyorLen, 0.02 * S, 2, 2.5),
        matTrim
    ));
    const convCenterZ = L.hallFrontZ + L.conveyorLen * 0.5 - 0.04 * S;
    convFrame.position.set(L.conveyorX, L.conveyorY, convCenterZ);
    const convBelt = makeMesh(
        'plant_conveyor_belt',
        makeRoundedBox(L.conveyorW - 0.12 * S, 0.05 * S, L.conveyorLen - 0.04 * S, 0.012 * S, 1, 2.5),
        matBelt
    );
    convBelt.position.set(L.conveyorX, L.conveyorY + 0.075 * S, convCenterZ);
    animGroup.add(convFrame, convBelt);

    for (const cz of [L.hallFrontZ + 0.36 * S, L.hallFrontZ + L.conveyorLen - 0.22 * S]) {
        for (const sx of [-1, 1]) {
            const leg = makeStrutBetween(
                `plant_conveyor_leg_${sx > 0 ? 'r' : 'l'}_${Math.round(cz * 100)}`,
                [L.conveyorX + sx * (L.conveyorW * 0.40), deckY, cz],
                [L.conveyorX + sx * (L.conveyorW * 0.40), L.conveyorY, cz],
                0.04 * S, matTrim, { embed: 0.02 * S, parent: animGroup }
            );
            animGroup.add(leg);
        }
    }

    const crateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.30 * S, 0.36 * S, 0.025 * S, 2, 2.5));
    const crate1 = markNamedPart(makeMesh('plant_assembly_crate_1', crateGeo, matCrate));
    crate1.position.set(L.conveyorX - 0.03 * S, L.conveyorY + 0.24 * S, L.hallFrontZ + 0.46 * S);
    crate1.rotation.y = 0.08;
    const crate2 = makeMesh('plant_assembly_crate_2', crateGeo, matCrate);
    crate2.position.set(L.conveyorX + 0.04 * S, L.conveyorY + 0.24 * S, L.hallFrontZ + 1.02 * S);
    crate2.rotation.y = -0.11;
    animGroup.add(crate1, crate2);
    crateGeo.dispose();

    // 6. Rotary Drive Gearbox (gear_pivot, Z-axis) & Circular Pressure Gauge
    const gearBox = markNamedPart(makeMesh(
        'plant_drive_gearbox',
        makeRoundedBox(0.46 * S, 0.78 * S, 0.74 * S, 0.035 * S, 2, 2.5),
        matTrim
    ));
    gearBox.position.set(L.hallLeftX - 0.20 * S, deckY + 0.38 * S, L.hallCenterZ + 0.42 * S);
    animGroup.add(gearBox);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.hallLeftX - 0.22 * S, deckY + 0.56 * S, L.hallCenterZ + 0.84 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rDriveGear, L.rDriveGear * 0.79, 0.46), 0.10 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('plant_drive_gear', cogGeo, matGear)));
    cogGeo.dispose();
    const hubGeo = makeLatheProfile([[0, -0.08 * S], [0.11 * S, -0.08 * S], [0.11 * S, 0.08 * S], [0, 0.08 * S]], 12);
    hubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('plant_drive_gear_hub', hubGeo, matTrim));
    hubGeo.dispose();

    const dialHousingGeo = makeLatheProfile([[0, 0], [0.14 * S, 0], [0.14 * S, 0.08 * S], [0, 0.08 * S]], 16);
    dialHousingGeo.rotateX(Math.PI * 0.5);
    const dialHousing = makeMesh('plant_pressure_gauge_body', dialHousingGeo, matMetal);
    dialHousing.position.set(L.hallLeftX - 0.20 * S, deckY + 0.62 * S, L.hallCenterZ + 0.04 * S);
    animGroup.add(dialHousing);
    dialHousingGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_plant_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('plant_pressure_gauge_face', dialHousing, matGaugeDecal, [0.24 * S, 0.24 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 7. Rooftop Rotary Exhaust Turbine (rotor_pivot, Y-axis)
    const rotorX = L.hallLeftX + L.bayW * 0.58;
    const rotorZ = L.hallCenterZ - 0.42 * S;
    const rotorBaseY = L.hallTopY + L.sawtoothH * 0.62;
    const plenumGeo = makeLatheProfile([
        [0, 0], [0.42 * S, 0], [0.42 * S, 0.24 * S], [0.36 * S, 0.30 * S], [0, 0.30 * S]
    ], 16);
    const plenum = markNamedPart(makeMesh('plant_exhaust_plenum', plenumGeo, matTrim));
    plenum.position.set(rotorX, rotorBaseY - 0.14 * S, rotorZ);
    animGroup.add(plenum);
    plenumGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [rotorX, rotorBaseY + 0.22 * S, rotorZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorHubGeo = makeLatheProfile([[0, -0.06 * S], [0.12 * S, -0.06 * S], [0.10 * S, 0.10 * S], [0, 0.13 * S]], 12);
    rotorPivot.add(makeMesh('plant_turbine_hub', rotorHubGeo, matTrim));
    rotorHubGeo.dispose();

    const bladeGeo = makeRoundedBox(L.rRotor * 0.88, 0.032 * S, 0.12 * S, 0.008 * S, 1, 2.5);
    for (let b = 0; b < 6; b++) {
        const ang = (b / 6) * Math.PI * 2;
        const bladeHolder = new THREE.Group();
        bladeHolder.rotation.y = ang;
        const blade = makeMesh(`plant_turbine_blade_${b + 1}`, bladeGeo, matRotor);
        blade.position.set(L.rRotor * 0.46, 0, 0);
        blade.rotation.x = 0.34;
        bladeHolder.add(blade);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    // 8. Twin Industrial Smokestacks + Aviation Beacon
    const stacksGroup = new THREE.Group();
    stacksGroup.name = 'plant_smokestacks_group';
    animGroup.add(stacksGroup);

    const stackOffsets = [
        { x: L.hallRightX - 0.46 * S, z: L.hallBackZ + 0.42 * S, h: L.stackH, tag: 'tall' },
        { x: L.hallRightX - 1.04 * S, z: L.hallBackZ + 0.46 * S, h: L.stackH * 0.78, tag: 'short' }
    ];
    for (const st of stackOffsets) {
        const stackGeo = makeLatheProfile([
            [0, 0], [L.rStackBase * 1.18, 0], [L.rStackBase * 1.18, 0.18 * S],
            [L.rStackBase, 0.24 * S], [L.rStackTop, st.h - 0.14 * S],
            [L.rStackTop * 1.16, st.h - 0.08 * S], [L.rStackTop * 1.16, st.h],
            [L.rStackTop * 0.84, st.h], [0, st.h - 0.06 * S]
        ], 14);
        const stackMesh = markNamedPart(makeMesh(`plant_smokestack_${st.tag}`, stackGeo, matTrim));
        stackMesh.position.set(st.x, L.hallTopY - 0.08 * S, st.z);
        stacksGroup.add(stackMesh);
        stackGeo.dispose();

        const bandGeo = makeLatheProfile([
            [0, 0], [L.rStackTop * 1.18, 0], [L.rStackTop * 1.18, 0.22 * S], [0, 0.22 * S]
        ], 14);
        const band = makeMesh(`plant_stack_hazard_band_${st.tag}`, bandGeo, matHazard);
        band.position.set(st.x, L.hallTopY + st.h * 0.68, st.z);
        stacksGroup.add(band);
        bandGeo.dispose();
    }

    const beaconMast = makeMesh(
        'plant_stack_beacon_base',
        makeLatheProfile([[0, 0], [0.06 * S, 0], [0.045 * S, 0.14 * S], [0, 0.14 * S]], 10),
        matMetal
    );
    const tallSt = stackOffsets[0];
    beaconMast.position.set(tallSt.x + L.rStackTop * 0.92, L.hallTopY + tallSt.h - 0.14 * S, tallSt.z);
    const stackBeacon = markNamedPart(makeMesh('plant_aviation_beacon', new THREE.SphereGeometry(0.085 * S, 10, 8), matBeacon, false));
    stackBeacon.position.set(tallSt.x + L.rStackTop * 0.92, L.hallTopY + tallSt.h + 0.04 * S, tallSt.z);
    stacksGroup.add(beaconMast, stackBeacon);

    // 9. Flanged Pipe Intake Ports (Left & Rear)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.22 * S, 0.06 * S], [0.16 * S, 0.06 * S],
        [0.16 * S, 0.26 * S], [0.22 * S, 0.26 * S], [0.22 * S, 0.32 * S], [0, 0.32 * S]
    ], 14);
    const portLeft = markNamedPart(makeMesh('plant_pipe_port_left', flangeGeo, matMetal));
    portLeft.rotation.z = Math.PI * 0.5;
    portLeft.position.set(L.hallLeftX + 0.02 * S, deckY + 0.68 * S, L.hallCenterZ - 0.58 * S);
    const portBack = markNamedPart(makeMesh('plant_pipe_port_rear', flangeGeo, matMetal));
    portBack.rotation.x = -Math.PI * 0.5;
    portBack.position.set(L.hallCenterX - 0.54 * S, deckY + 0.68 * S, L.hallBackZ + 0.02 * S);
    animGroup.add(portLeft, portBack);
    flangeGeo.dispose();

    // 10. Conditional Side Storage Silo (Structure Knob: hasSideSilo)
    let siloGroup = null;
    if (L.hasSideSilo) {
        siloGroup = new THREE.Group();
        siloGroup.name = 'plant_side_silo_group';
        animGroup.add(siloGroup);

        const siloGeo = makeLatheProfile([
            [0, 0.42 * S], [0.18 * S, 0.42 * S], [L.rSilo, 0.88 * S],
            [L.rSilo, L.siloH - 0.24 * S], [L.rSilo * 0.72, L.siloH - 0.06 * S],
            [0.24 * S, L.siloH], [0, L.siloH]
        ], 18);
        const siloTank = markNamedPart(makeMesh('plant_storage_silo', siloGeo, matMetal));
        siloTank.position.set(L.siloX, deckY, L.siloZ);
        siloGroup.add(siloTank);
        siloGeo.dispose();

        const hoopGeo = new THREE.TorusGeometry(L.rSilo + 0.022 * S, 0.026 * S, 8, 18);
        hoopGeo.rotateX(Math.PI * 0.5);
        for (const hy of [1.05 * S, 1.48 * S, 1.90 * S]) {
            const hoop = makeMesh(`plant_silo_hoop_${Math.round(hy * 100)}`, hoopGeo, matTrim);
            hoop.position.set(L.siloX, deckY + hy, L.siloZ);
            siloGroup.add(hoop);
        }
        hoopGeo.dispose();

        for (let k = 0; k < 4; k++) {
            const ang = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
            const lx = L.siloX + Math.cos(ang) * (L.rSilo * 0.82);
            const lz = L.siloZ + Math.sin(ang) * (L.rSilo * 0.82);
            const leg = makeStrutBetween(
                `plant_silo_leg_${k + 1}`,
                [lx, deckY, lz],
                [lx, deckY + 0.96 * S, lz],
                0.055 * S, matTrim, { embed: 0.03 * S, parent: siloGroup }
            );
            siloGroup.add(leg);
        }

        const feedPipeGeo = makeTaperedTube([
            [L.siloX, deckY + L.siloH - 0.08 * S, L.siloZ],
            [L.siloX, deckY + L.siloH + 0.26 * S, L.siloZ],
            [L.hallRightX - 0.22 * S, deckY + L.siloH + 0.26 * S, L.siloZ],
            [L.hallRightX - 0.22 * S, L.hallTopY - 0.08 * S, L.siloZ]
        ], 0.10 * S, 18, 10);
        siloGroup.add(markNamedPart(makeMesh('plant_silo_feed_pipe', feedPipeGeo, matMetal)));
        feedPipeGeo.dispose();
    }

    // 11. Conditional Exterior Gantry Crane (Structure Knob: hasGantryCrane)
    let gantryGroup = null;
    if (L.hasGantryCrane) {
        gantryGroup = new THREE.Group();
        gantryGroup.name = 'plant_gantry_crane_group';
        animGroup.add(gantryGroup);

        const gSpan = 1.48 * S;
        const gH = 1.72 * S;
        const gZ = L.hallFrontZ + 0.82 * S;
        const gLeftX = L.conveyorX - gSpan * 0.5;
        const gRightX = L.conveyorX + gSpan * 0.5;

        for (const [sideTag, gx] of [['l', gLeftX], ['r', gRightX]]) {
            const legF = makeStrutBetween(
                `plant_gantry_leg_${sideTag}_f`,
                [gx, deckY, gZ + 0.34 * S], [gx, deckY + gH, gZ],
                0.055 * S, matTrim, { embed: 0.025 * S, parent: gantryGroup }
            );
            const legB = makeStrutBetween(
                `plant_gantry_leg_${sideTag}_b`,
                [gx, deckY, gZ - 0.34 * S], [gx, deckY + gH, gZ],
                0.055 * S, matTrim, { embed: 0.025 * S, parent: gantryGroup }
            );
            gantryGroup.add(legF, legB);
        }

        const girder = markNamedPart(makeMesh(
            'plant_gantry_girder',
            bakeConvexEdgeHighlight(makeRoundedBox(gSpan + 0.36 * S, 0.20 * S, 0.22 * S, 0.025 * S, 2, 2.5)),
            matHazard
        ));
        girder.position.set(L.conveyorX, deckY + gH + 0.06 * S, gZ);
        gantryGroup.add(girder);

        const trolley = markNamedPart(makeMesh(
            'plant_gantry_trolley',
            makeRoundedBox(0.36 * S, 0.22 * S, 0.30 * S, 0.025 * S, 2, 2.5),
            matTrim
        ));
        trolley.position.set(L.conveyorX + 0.08 * S, deckY + gH - 0.08 * S, gZ);
        gantryGroup.add(trolley);

        const hoistCable = makeStrutBetween(
            'plant_gantry_hoist_cable',
            [L.conveyorX + 0.08 * S, deckY + gH - 0.16 * S, gZ],
            [L.conveyorX + 0.08 * S, deckY + gH - 0.62 * S, gZ],
            0.024 * S, matMetal, { embed: 0.02 * S, parent: gantryGroup }
        );
        const hookBlock = makeMesh(
            'plant_gantry_hook_block',
            makeRoundedBox(0.18 * S, 0.16 * S, 0.14 * S, 0.02 * S, 1, 2.5),
            matHazard
        );
        hookBlock.position.set(L.conveyorX + 0.08 * S, deckY + gH - 0.66 * S, gZ);
        const gantryBeacon = makeMesh('plant_gantry_beacon', new THREE.SphereGeometry(0.065 * S, 10, 8), matBeacon, false);
        gantryBeacon.position.set(gLeftX - 0.08 * S, deckY + gH + 0.21 * S, gZ);
        gantryGroup.add(hoistCable, hookBlock, gantryBeacon);
    }

    // 12. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [L.hallLeftX - 0.30 * S, deckY + 0.68 * S, L.hallCenterZ - 0.58 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.hallCenterX - 0.54 * S, deckY + 0.68 * S, L.hallBackZ - 0.30 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('front_entry', animGroup, [L.conveyorX, deckY, L.plinthD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [L.hallCenterX + 0.22 * S, L.hallTopY + L.sawtoothH, L.hallCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthSlab, { name: 'col_plant_plinth', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(hallBody, { name: 'col_plant_hall', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(stacksGroup, { name: 'col_plant_stacks', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (siloGroup) addAutoCollider(siloGroup, { name: 'col_plant_silo', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (gantryGroup) addAutoCollider(gantryGroup, { name: 'col_plant_gantry', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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