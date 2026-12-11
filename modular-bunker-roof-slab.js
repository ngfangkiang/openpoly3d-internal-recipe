// Asset: modular_bunker_roof_slab | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m x 2.000m grid-locked armored bunker roof slab with recessed blast hatch (lid_pivot),
// selectable NBC vent stack / tactical comms array, corner lifting lugs, stencil decals & night beacon.

export const meta = {
    id: 'modular_bunker_roof_slab',
    name: 'Modular Bunker Roof Slab',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_hatch', 'tiling_roof'],
    sceneTags: ['bunker', 'roof', 'slab', 'modular', 'concrete', 'industrial', 'fortification'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'reinforced_concrete', options: ['reinforced_concrete', 'arctic_outpost', 'desert_bastion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabThickness: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.48, step: 0.04 },
        roofEquipStyle: { type: 'select', group: 'structure', default: 'vent_stack', options: ['clean_flush', 'vent_stack', 'comms_radar'] },
        hasCornerLugs: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Standard Bunker Roof',
            values: { colorway: 'reinforced_concrete', accentColor: '', slabThickness: 0.36, roofEquipStyle: 'vent_stack', hasCornerLugs: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Slim Flush Roof Slab',
            values: { colorway: 'reinforced_concrete', accentColor: '', slabThickness: 0.28, roofEquipStyle: 'clean_flush', hasCornerLugs: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Comms Command Roof',
            values: { colorway: 'desert_bastion', accentColor: '', slabThickness: 0.48, roofEquipStyle: 'comms_radar', hasCornerLugs: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Night Perimeter Alert',
            values: { colorway: 'reinforced_concrete', accentColor: '#FF9E2C', slabThickness: 0.40, roofEquipStyle: 'vent_stack', hasCornerLugs: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Arctic Sensor Slab',
            values: { colorway: 'arctic_outpost', accentColor: '#00E5FF', slabThickness: 0.44, roofEquipStyle: 'comms_radar', hasCornerLugs: false, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_bunker_blast_wall',
        'modular_bunker_corner_pillar',
        'modular_bunker_airlock_door',
        'modular_bunker_watch_parapet'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['reinforced_concrete', 'arctic_outpost', 'desert_bastion'], 'reinforced_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabThickness = clamp(options.slabThickness, 0.28, 0.48, 0.36);
    const roofEquipStyle = pick(options.roofEquipStyle, ['clean_flush', 'vent_stack', 'comms_radar'], 'vent_stack');
    const hasCornerLugs = options.hasCornerLugs !== undefined ? Boolean(options.hasCornerLugs) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, slabThickness, roofEquipStyle, hasCornerLugs, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        reinforced_concrete: {
            concrete: '#777F8A',
            trim: '#525964',
            steel: '#5A636E',
            iron: '#363C44',
            hazard: '#D8A236',
            rubber: '#282C32',
            beacon: '#FF9E2C'
        },
        arctic_outpost: {
            concrete: '#B8C3CC',
            trim: '#7D8B97',
            steel: '#4E5B66',
            iron: '#313942',
            hazard: '#E07A2F',
            rubber: '#272C33',
            beacon: '#00E5FF'
        },
        desert_bastion: {
            concrete: '#B5A38A',
            trim: '#857560',
            steel: '#5C574F',
            iron: '#393632',
            hazard: '#D4942A',
            rubber: '#2B2824',
            beacon: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.reinforced_concrete;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const wellDepth = 0.20;
    const L = strictLayout({
        slabW: 2.0,
        slabD: 2.0,
        slabH: slabThickness,
        wellDepth,
        deckBotH: slabThickness - wellDepth,
        wellX: -0.22,
        wellZ: 0.10,
        wellW: 0.84,
        wellD: 0.84,
        coamingProud: 0.052,
        lidThick: 0.064,
        equipX: 0.56,
        equipZ: -0.44,
        scupperX: 0.56,
        scupperZ: 0.56,
        beaconX: -0.74,
        beaconZ: -0.68,
        smooth: roleProfile.smoothness || 2.4
    });

    const matConcrete = makeMat('mat_bunker_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.02,
        weathering: 'subtle',
        aoYRange: [0, L.slabH]
    });
    const matTrim = makeMat('mat_bunker_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        weathering: 'subtle',
        aoYRange: [0, L.slabH]
    });
    const matSteel = makeMat('mat_bunker_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.34,
        metalness: 0.55,
        hdrMetalness: 0.86,
        microKind: 'panel_lines'
    });
    const matIron = makeMat('mat_bunker_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matHazard = makeMat('mat_bunker_hazard', 'secondary_trim', {
        color: pal.hazard,
        roughness: 0.48,
        metalness: 0.08
    });
    const matRubber = makeMat('mat_bunker_rubber', 'primary_surface', {
        color: pal.rubber,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
        color: '#A8D8EE',
        roughness: 0.12,
        metalness: 0.12,
        transparent: true,
        opacity: 0.48,
        depthWrite: false
    });
    const matBeacon = makeMat('mat_beacon_core', 'emissive_core', {
        color: beaconHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: beaconHex,
        emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: beaconHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: beaconHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const hatchStencilMat = makeCanvasDecal('mat_hatch_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#E6B84C';
        for (let i = 0; i < 6; i++) {
            ctx.fillRect(34 + i * 38, 28, 22, 16);
            ctx.fillRect(34 + i * 38, h - 44, 22, 16);
        }
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HATCH B-04', w * 0.5, h * 0.44, w - 64);
        ctx.fillStyle = '#E6B84C';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('PRESSURE LOCK', w * 0.5, h * 0.66, w - 64);
    }, { width: 256, height: 256, roughness: 0.56, metalness: 0.08 });

    const deckStencilMat = makeCanvasDecal('mat_deck_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D8A236';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E6E9ED';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04 // 12T MAX', w * 0.5, h * 0.5, w - 36);
    }, { width: 256, height: 96, roughness: 0.72, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.reinforced_concrete;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_bunker_concrete) matByName.mat_bunker_concrete.color.set(p.concrete);
        if (matByName.mat_bunker_trim) matByName.mat_bunker_trim.color.set(p.trim);
        if (matByName.mat_bunker_steel) matByName.mat_bunker_steel.color.set(p.steel);
        if (matByName.mat_bunker_iron) matByName.mat_bunker_iron.color.set(p.iron);
        if (matByName.mat_bunker_hazard) matByName.mat_bunker_hazard.color.set(p.hazard);
        if (matByName.mat_beacon_core) {
            matByName.mat_beacon_core.color.set(bHex);
            setDayEmissive(matByName.mat_beacon_core, bHex, 0.25);
            setNightEmissive(matByName.mat_beacon_core, bHex, 1.65);
        }
    });

    // 1. Primary 2.000m x 2.000m Grid-Locked Structural Slab (flat x/z mating faces, zero overlap)
    const baseDeck = markNamedPart(makeMesh(
        'slab_base_deck',
        makeRoundedBox(L.slabW, L.deckBotH, L.slabD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matConcrete
    ));
    baseDeck.position.set(0, L.deckBotH * 0.5, 0);
    animGroup.add(baseDeck);

    const wellXMin = L.wellX - L.wellW * 0.5;
    const wellXMax = L.wellX + L.wellW * 0.5;
    const wellZMin = L.wellZ - L.wellD * 0.5;
    const wellZMax = L.wellZ + L.wellD * 0.5;
    const upperCenterY = L.deckBotH + L.wellDepth * 0.5;

    const frontD = 1.0 - wellZMax;
    const rearD = wellZMin + 1.0;
    const leftW = wellXMin + 1.0;
    const rightW = 1.0 - wellXMax;

    const slabFront = markNamedPart(makeMesh(
        'slab_upper_front',
        makeRoundedBox(L.slabW, L.wellDepth, frontD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matConcrete
    ));
    slabFront.position.set(0, upperCenterY, wellZMax + frontD * 0.5);
    animGroup.add(slabFront);

    const slabRear = markNamedPart(makeMesh(
        'slab_upper_rear',
        makeRoundedBox(L.slabW, L.wellDepth, rearD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matConcrete
    ));
    slabRear.position.set(0, upperCenterY, -1.0 + rearD * 0.5);
    animGroup.add(slabRear);

    const slabLeft = markNamedPart(makeMesh(
        'slab_upper_left',
        makeRoundedBox(leftW, L.wellDepth, L.wellD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matConcrete
    ));
    slabLeft.position.set(-1.0 + leftW * 0.5, upperCenterY, L.wellZ);
    animGroup.add(slabLeft);

    const slabRight = markNamedPart(makeMesh(
        'slab_upper_right',
        makeRoundedBox(rightW, L.wellDepth, L.wellD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matConcrete
    ));
    slabRight.position.set(wellXMax + rightW * 0.5, upperCenterY, L.wellZ);
    animGroup.add(slabRight);

    // 2. Secondary Cast-Concrete Relief Pads & Perimeter Bumper Rails (strictly inset <= 0.992m)
    const padRear = makeMesh('roof_pad_rear', makeRoundedBox(1.84, 0.018, 0.54, 0.006, 1, L.smooth), matTrim);
    padRear.position.set(0, L.slabH + 0.006, -0.66);
    animGroup.add(padRear);

    const padFrontRight = markNamedPart(makeMesh('roof_pad_front_r', makeRoundedBox(0.68, 0.018, 0.72, 0.006, 1, L.smooth), matTrim));
    padFrontRight.position.set(0.56, L.slabH + 0.006, 0.54);
    animGroup.add(padFrontRight);

    const padFrontLeft = makeMesh('roof_pad_front_l', makeRoundedBox(0.96, 0.018, 0.32, 0.006, 1, L.smooth), matTrim);
    padFrontLeft.position.set(-0.42, L.slabH + 0.006, 0.74);
    animGroup.add(padFrontLeft);

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.88, 0.044, 0.046, 0.008, 1, 2.6));
    for (const [tag, bz] of [['front', 0.968], ['rear', -0.968]]) {
        const rail = makeMesh(`slab_edge_rail_${tag}`, bumperGeo, matSteel);
        rail.position.set(0, L.slabH - 0.022, bz);
        animGroup.add(rail);
    }
    bumperGeo.dispose();

    const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.042, 1.84, 0.006, 1, 2.6));
    for (const [tag, bx] of [['l', -0.974], ['r', 0.974]]) {
        const rib = makeMesh(`slab_side_rib_${tag}`, sideRibGeo, matTrim);
        rib.position.set(bx, L.slabH - 0.024, 0);
        animGroup.add(rib);
    }
    sideRibGeo.dispose();

    // 3. Recessed Blast Hatch Well & Interior Ladder Rungs (BLIND_SEALED_DOOR compliant: recess >= 0.18m)
    const coamingH = L.wellDepth + L.coamingProud;
    const hatchCoaming = markNamedPart(makeMesh(
        'hatch_well_coaming',
        makeRecessedPanel(L.wellW - 0.016, coamingH, L.wellD - 0.016, 0.056, 0.195, 0.010, { upAxis: '+y' }),
        matSteel
    ));
    hatchCoaming.position.set(L.wellX, L.deckBotH + coamingH * 0.5, L.wellZ);
    hatchCoaming.userData.aoOccluder = false;
    animGroup.add(hatchCoaming);

    const gasketRing = makeMesh(
        'hatch_rubber_gasket',
        makeRecessedPanel(L.wellW - 0.048, 0.014, L.wellD - 0.048, 0.026, 0.012, 0.003, { upAxis: '+y' }),
        matRubber
    );
    gasketRing.position.set(L.wellX, L.slabH + L.coamingProud + 0.005, L.wellZ);
    animGroup.add(gasketRing);

    const wellFloorGrate = makeMesh(
        'hatch_well_grate',
        makeRoundedBox(L.wellW - 0.16, 0.016, L.wellD - 0.16, 0.004, 1, 2.5),
        matIron
    );
    wellFloorGrate.position.set(L.wellX, L.deckBotH + 0.022, L.wellZ);
    animGroup.add(wellFloorGrate);

    const rungGeo = makeRoundedBox(0.32, 0.020, 0.024, 0.006, 1, 2.5);
    for (const [ri, ry] of [[1, L.deckBotH + 0.075], [2, L.deckBotH + 0.155]]) {
        const rung = makeMesh(`hatch_ladder_rung_${ri}`, rungGeo, matHazard);
        rung.position.set(L.wellX, ry, wellZMax - 0.088);
        animGroup.add(rung);
    }
    rungGeo.dispose();

    // 4. Articulated Armored Blast Hatch (lid_pivot at upper-rear rim -> lid_open_offset)
    const lidPivot = markNamedPart(mountPivotAtLocal(
        'lid_pivot',
        animGroup,
        [L.wellX, L.slabH + L.coamingProud + 0.012, wellZMin + 0.036],
        {
            role: 'lid_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-95, 0] },
            defaultOpenRatio: openAmount
        }
    ));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

    const lidW = L.wellW - 0.03;
    const lidD = L.wellD - 0.03;
    const lidCenterZ = lidD * 0.5 - 0.02;

    const hatchLid = markNamedPart(makeMesh(
        'blast_hatch_lid',
        bakeConvexEdgeHighlight(makeRoundedBox(lidW, L.lidThick, lidD, 0.016, 2, 2.5)),
        matSteel
    ));
    hatchLid.position.set(0, L.lidThick * 0.5, lidCenterZ);
    lidOff.add(hatchLid);

    const lidTopPlate = makeMesh(
        'hatch_armor_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(lidW - 0.12, 0.022, lidD - 0.12, 0.010, 1, 2.6)),
        matIron
    );
    lidTopPlate.position.set(0, L.lidThick + 0.008, lidCenterZ);
    lidOff.add(lidTopPlate);

    const lidRibA = makeMesh('hatch_rib_x', makeRoundedBox(lidW - 0.08, 0.020, 0.044, 0.006, 1, 2.6), matSteel);
    lidRibA.position.set(0, L.lidThick + 0.012, lidCenterZ);
    lidOff.add(lidRibA);

    const lidRibB = makeMesh('hatch_rib_z', makeRoundedBox(0.044, 0.026, lidD - 0.08, 0.006, 1, 2.6), matSteel);
    lidRibB.position.set(0, L.lidThick + 0.015, lidCenterZ);
    lidOff.add(lidRibB);

    const rWheel = 0.115;
    const wheelRimGeo = new THREE.TorusGeometry(rWheel, 0.016, 8, 18);
    const handWheel = markNamedPart(makeMesh('hatch_lock_wheel', wheelRimGeo, matHazard));
    handWheel.rotation.x = Math.PI * 0.5;
    handWheel.position.set(0, L.lidThick + 0.068, lidCenterZ);
    lidOff.add(handWheel);
    wheelRimGeo.dispose();

    const wheelHubGeo = makeLatheProfile([[0, 0], [0.036, 0], [0.032, 0.056], [0.022, 0.072], [0, 0.074]], 12);
    const wheelHub = makeMesh('hatch_wheel_hub', wheelHubGeo, matIron);
    wheelHub.position.set(0, L.lidThick + 0.012, lidCenterZ);
    lidOff.add(wheelHub);
    wheelHubGeo.dispose();

    const spokeGeo = makeRoundedBox(rWheel * 1.9, 0.014, 0.016, 0.004, 1, 2.5);
    for (let s = 0; s < 2; s++) {
        const spoke = makeMesh(`hatch_wheel_spoke_${s + 1}`, spokeGeo, matHazard);
        spoke.position.set(0, L.lidThick + 0.068, lidCenterZ);
        spoke.rotation.y = s * Math.PI * 0.5;
        lidOff.add(spoke);
    }
    spokeGeo.dispose();

    const knuckleGeo = makeRoundedBox(0.088, 0.052, 0.068, 0.012, 1, 2.6);
    for (const [tag, kx] of [['l', -0.24], ['r', 0.24]]) {
        const knuckle = makeMesh(`hatch_hinge_knuckle_${tag}`, knuckleGeo, matIron);
        knuckle.position.set(kx, 0.014, 0);
        lidOff.add(knuckle);
    }
    knuckleGeo.dispose();

    const frontLatch = makeMesh('hatch_front_latch', makeRoundedBox(0.14, 0.036, 0.056, 0.008, 1, 2.6), matHazard);
    frontLatch.position.set(0, L.lidThick * 0.5, lidD - 0.01);
    lidOff.add(frontLatch);

    mountSurfaceDecal('decal_hatch_stencil', hatchLid, hatchStencilMat, [0.46, 0.46], {
        face: '+y',
        surfaceOffset: 0.028,
        offsetUV: [0, 0],
        parent: lidOff
    });

    // 5. Drainage Scupper Grate (Front-Right Quadrant)
    const scupperFrame = markNamedPart(makeMesh(
        'roof_scupper_frame',
        makeRecessedPanel(0.32, 0.036, 0.24, 0.032, 0.026, 0.006, { upAxis: '+y' }),
        matIron
    ));
    scupperFrame.position.set(L.scupperX, L.slabH + 0.012, L.scupperZ);
    animGroup.add(scupperFrame);

    const scupperBarGeo = makeRoundedBox(0.24, 0.014, 0.018, 0.004, 1, 2.5);
    for (let b = 0; b < 4; b++) {
        const bar = makeMesh(`roof_scupper_bar_${b + 1}`, scupperBarGeo, matSteel);
        bar.position.set(L.scupperX, L.slabH + 0.022, L.scupperZ - 0.06 + b * 0.04);
        animGroup.add(bar);
    }
    scupperBarGeo.dispose();

    mountSurfaceDecal('decal_deck_load', padFrontRight, deckStencilMat, [0.56, 0.19], {
        face: '+y',
        surfaceOffset: 0.0045,
        offsetUV: [0, 0.22]
    });

    // 6. Structure Knob 1: Roof Utility Equipment (Rear-Right Quadrant, clear of hatch sweep)
    const equipNodes = [];
    if (roofEquipStyle === 'vent_stack') {
        const ventPlinth = markNamedPart(makeMesh(
            'nbc_vent_plinth',
            bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.14, 0.54, 0.014, 1, L.smooth)),
            matTrim
        ));
        ventPlinth.position.set(L.equipX, L.slabH + 0.064, L.equipZ);
        animGroup.add(ventPlinth);
        equipNodes.push(ventPlinth);

        const cowlShape = [[-0.22, 0], [0.22, 0], [0.24, 0.16], [0.16, 0.24], [-0.16, 0.24], [-0.24, 0.16]];
        const ventCowl = markNamedPart(makeMesh(
            'nbc_vent_cowl',
            bakeConvexEdgeHighlight(makeBeveledExtrude(cowlShape, 0.36, 0.014, { axis: 'z', cornerRadius: 0.018 })),
            matSteel
        ));
        ventCowl.position.set(L.equipX, L.slabH + 0.125, L.equipZ - 0.04);
        animGroup.add(ventCowl);
        equipNodes.push(ventCowl);

        const ventLouver = makeMesh(
            'nbc_vent_louver',
            makeRecessedPanel(0.32, 0.14, 0.056, 0.024, 0.040, 0.006, { upAxis: '+z' }),
            matIron
        );
        ventLouver.position.set(L.equipX, L.slabH + 0.225, L.equipZ + 0.14);
        animGroup.add(ventLouver);

        const rPipe = 0.048;
        const pipeGeo = makeLatheProfile([
            [0, 0], [rPipe * 1.38, 0], [rPipe * 1.38, 0.028], [rPipe, 0.032],
            [rPipe, 0.26], [rPipe * 1.55, 0.27], [rPipe * 1.55, 0.295], [rPipe * 0.45, 0.325], [0, 0.33]
        ], 14);
        for (const [tag, px] of [['l', L.equipX - 0.11], ['r', L.equipX + 0.11]]) {
            const stack = makeMesh(`nbc_exhaust_stack_${tag}`, pipeGeo, matIron);
            stack.position.set(px, L.slabH + 0.34, L.equipZ - 0.08);
            animGroup.add(stack);
            equipNodes.push(stack);
        }
        pipeGeo.dispose();

        const conduitGeo = makeTaperedTube([
            [L.equipX - 0.22, L.slabH + 0.14, L.equipZ + 0.06],
            [L.equipX - 0.30, L.slabH + 0.11, L.equipZ + 0.06],
            [L.equipX - 0.30, L.slabH - 0.01, L.equipZ + 0.06]
        ], 0.022, 10, 8);
        const conduit = makeMesh('nbc_pressure_conduit', conduitGeo, matHazard);
        animGroup.add(conduit);
        conduitGeo.dispose();
    } else if (roofEquipStyle === 'comms_radar') {
        const pedGeo = makeLatheProfile([
            [0, 0], [0.24, 0], [0.22, 0.08], [0.16, 0.14], [0.14, 0.24], [0.17, 0.26], [0, 0.26]
        ], 10);
        const commsPed = markNamedPart(makeMesh('comms_array_pedestal', pedGeo, matSteel));
        commsPed.position.set(L.equipX, L.slabH - 0.008, L.equipZ);
        animGroup.add(commsPed);
        equipNodes.push(commsPed);
        pedGeo.dispose();

        const mast = makeMesh('comms_mast_column', makeRoundedBox(0.084, 0.32, 0.084, 0.012, 1, 2.6), matIron);
        mast.position.set(L.equipX, L.slabH + 0.36, L.equipZ);
        animGroup.add(mast);
        equipNodes.push(mast);

        const radarPanel = markNamedPart(makeMesh(
            'comms_radar_panel',
            makeRecessedPanel(0.42, 0.26, 0.068, 0.032, 0.036, 0.010, { upAxis: '+z' }),
            matSteel
        ));
        radarPanel.position.set(L.equipX, L.slabH + 0.48, L.equipZ + 0.05);
        radarPanel.rotation.set(-0.26, -0.32, 0);
        animGroup.add(radarPanel);
        equipNodes.push(radarPanel);

        const whipGeo = makeLatheProfile([[0, 0], [0.022, 0], [0.016, 0.06], [0.008, 0.42], [0.014, 0.44], [0, 0.45]], 8);
        for (const [tag, ax, az] of [['l', -0.15, -0.12], ['r', 0.15, -0.12]]) {
            const whip = makeMesh(`comms_antenna_${tag}`, whipGeo, matIron);
            whip.position.set(L.equipX + ax, L.slabH + 0.22, L.equipZ + az);
            animGroup.add(whip);
            equipNodes.push(whip);
        }
        whipGeo.dispose();

        const junctionBox = makeMesh('comms_junction_box', makeRoundedBox(0.18, 0.12, 0.14, 0.010, 1, 2.6), matHazard);
        junctionBox.position.set(L.equipX - 0.22, L.slabH + 0.06, L.equipZ + 0.12);
        animGroup.add(junctionBox);
        equipNodes.push(junctionBox);
    } else {
        const blankPlate = markNamedPart(makeMesh(
            'service_blanking_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.48, 0.028, 0.48, 0.008, 1, 2.6)),
            matSteel
        ));
        blankPlate.position.set(L.equipX, L.slabH + 0.014, L.equipZ);
        animGroup.add(blankPlate);

        const boltGeo = makeLatheProfile([[0, 0], [0.020, 0], [0.020, 0.016], [0, 0.018]], 6);
        for (const [bi, bx, bz] of [[1, -0.18, -0.18], [2, 0.18, -0.18], [3, -0.18, 0.18], [4, 0.18, 0.18]]) {
            const bolt = makeMesh(`blanking_bolt_${bi}`, boltGeo, matIron);
            bolt.position.set(L.equipX + bx, L.slabH + 0.024, L.equipZ + bz);
            animGroup.add(bolt);
        }
        boltGeo.dispose();
    }

    // 7. Structure Knob 2: Heavy Corner Lifting Lugs & Tie-Down Bollards (strictly inside [-0.99, +0.99])
    if (hasCornerLugs) {
        const lugPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.030, 0.16, 0.008, 1, 2.6));
        const rLug = 0.044;
        const shackleGeo = new THREE.TorusGeometry(rLug, 0.014, 6, 12, Math.PI);
        const cornerCoords = [
            ['fl', -0.82, 0.82],
            ['fr', 0.82, 0.82],
            ['rl', -0.82, -0.82],
            ['rr', 0.82, -0.82]
        ];
        for (const [tag, cx, cz] of cornerCoords) {
            const pad = makeMesh(`corner_lug_pad_${tag}`, lugPadGeo, matSteel);
            pad.position.set(cx, L.slabH + 0.014, cz);
            const shackle = makeMesh(`corner_lug_ring_${tag}`, shackleGeo, matIron);
            shackle.position.set(cx, L.slabH + 0.022, cz);
            shackle.rotation.y = (cx * cz > 0) ? -Math.PI * 0.25 : Math.PI * 0.25;
            animGroup.add(pad, shackle);
        }
        lugPadGeo.dispose();
        shackleGeo.dispose();

        const bollardGeo = makeLatheProfile([[0, 0], [0.042, 0], [0.034, 0.022], [0.028, 0.078], [0.040, 0.088], [0.036, 0.102], [0, 0.104]], 10);
        for (const [bi, bz] of [[1, -0.14], [2, 0.34]]) {
            const bollard = makeMesh(`flank_bollard_${bi}`, bollardGeo, matHazard);
            bollard.position.set(-0.82, L.slabH - 0.004, bz);
            animGroup.add(bollard);
        }
        bollardGeo.dispose();
    }

    // 8. Tertiary Perimeter Hazard Beacon & Hatch Status Strip (Localized <= 10% Night Emissive)
    const rBeacon = 0.068;
    const beaconBaseGeo = makeLatheProfile([
        [0, 0], [rBeacon * 1.45, 0], [rBeacon * 1.35, 0.048], [rBeacon * 1.12, 0.068], [0, 0.068]
    ], 12);
    const beaconBase = markNamedPart(makeMesh('hazard_beacon_base', beaconBaseGeo, matIron));
    beaconBase.position.set(L.beaconX, L.slabH + 0.006, L.beaconZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconCoreGeo = makeLatheProfile([
        [0, 0], [rBeacon * 0.56, 0], [rBeacon * 0.52, 0.062], [rBeacon * 0.28, 0.088], [0, 0.092]
    ], 12);
    const beaconCore = markNamedPart(makeMesh('hazard_beacon_core', beaconCoreGeo, matBeacon, false));
    beaconCore.position.set(L.beaconX, L.slabH + 0.068, L.beaconZ);
    animGroup.add(beaconCore);
    beaconCoreGeo.dispose();

    const beaconDomeGeo = makeLatheProfile([
        [0, 0], [rBeacon * 0.92, 0], [rBeacon * 0.90, 0.068], [rBeacon * 0.68, 0.110], [0, 0.124]
    ], 14);
    const beaconDome = makeMesh('hazard_beacon_dome', beaconDomeGeo, matGlass, false);
    beaconDome.position.set(L.beaconX, L.slabH + 0.068, L.beaconZ);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    const statusHousing = makeMesh('hatch_status_housing', makeRoundedBox(0.24, 0.026, 0.056, 0.006, 1, 2.6), matIron);
    statusHousing.position.set(L.wellX, L.slabH + 0.014, wellZMax + 0.09);
    const statusBar = makeMesh('hatch_status_strip', makeRoundedBox(0.18, 0.014, 0.022, 0.004, 1, 2.5), matBeacon, false);
    statusBar.position.set(L.wellX, L.slabH + 0.024, wellZMax + 0.09);
    animGroup.add(statusHousing, statusBar);

    // 9. Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [L.wellX, L.deckBotH + 0.032, L.wellZ], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('top_stack', lidOff, [0, L.lidThick + 0.022, lidCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([baseDeck, slabFront, slabRear, slabLeft, slabRight], {
        name: 'col_slab_main',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
    });
    addAutoCollider([hatchLid, lidTopPlate], {
        name: 'col_hatch_lid',
        type: 'box',
        parentNode: lidOff,
        layer: 'mechanism'
    });
    if (equipNodes.length > 0) {
        addAutoCollider(equipNodes, {
            name: 'col_roof_equip',
            type: 'box',
            parentNode: animGroup,
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}