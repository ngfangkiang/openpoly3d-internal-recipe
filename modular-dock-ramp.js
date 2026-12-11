// Asset: modular_dock_ramp | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m grid-locked hydraulic loading dock ramp with recessed pit, articulated leveler deck, telescoping piston, safety rails, and dock bumpers.

export const meta = {
    id: 'modular_dock_ramp',
    name: 'Modular Dock Ramp',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'hydraulic_leveler_deck', 'forklift_ramp', 'tiling_dock'],
    sceneTags: ['warehouse', 'logistics', 'dock', 'ramp', 'industrial', 'modular', 'loading_bay'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_steel', options: ['safety_steel', 'port_navy', 'galvanized_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckHeight: { type: 'number', group: 'proportion', default: 0.72, min: 0.52, max: 0.96, step: 0.08 },
        hasSafetyRails: { type: 'boolean', group: 'structure', default: true },
        hasDockBumpers: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Standard Dock Ramp',
            values: { colorway: 'safety_steel', accentColor: '', deckHeight: 0.72, hasSafetyRails: true, hasDockBumpers: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Ramp',
            values: { colorway: 'safety_steel', accentColor: '', deckHeight: 0.52, hasSafetyRails: false, hasDockBumpers: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'High Raised Leveler',
            values: { colorway: 'port_navy', accentColor: '', deckHeight: 0.96, hasSafetyRails: true, hasDockBumpers: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Night Shift Loading',
            values: { colorway: 'safety_steel', accentColor: '#FF9E2C', deckHeight: 0.80, hasSafetyRails: true, hasDockBumpers: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Curb Service',
            values: { colorway: 'galvanized_amber', accentColor: '#00E5FF', deckHeight: 0.64, hasSafetyRails: false, hasDockBumpers: true, openAmount: 0.5, nightMode: false }
        }
    },
    relatedAssets: ['modular_pallet_rack', 'loading_bay_shutter', 'industrial_forklift', 'wooden_cargo_pallet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
        bakeConvexEdgeHighlight, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_steel', 'port_navy', 'galvanized_amber'], 'safety_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckHeight = clamp(options.deckHeight, 0.52, 0.96, 0.72);
    const hasSafetyRails = options.hasSafetyRails !== undefined ? Boolean(options.hasSafetyRails) : true;
    const hasDockBumpers = options.hasDockBumpers !== undefined ? Boolean(options.hasDockBumpers) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, deckHeight, hasSafetyRails, hasDockBumpers, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        safety_steel: {
            deck: '#4A525E',
            concrete: '#7D848E',
            safety: '#E6A817',
            steel: '#B4C0CC',
            darkIron: '#343A44',
            rubber: '#2A2E35',
            beacon: '#FF9E2C'
        },
        port_navy: {
            deck: '#3B4D63',
            concrete: '#767E8A',
            safety: '#E07A22',
            steel: '#BCC8D4',
            darkIron: '#2C3440',
            rubber: '#262A30',
            beacon: '#FF9E2C'
        },
        galvanized_amber: {
            deck: '#6B747E',
            concrete: '#8A877E',
            safety: '#D99B1E',
            steel: '#C4CDD6',
            darkIron: '#3C4048',
            rubber: '#2E3034',
            beacon: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_steel;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const spanZ = 1.74;
    const dropY = deckHeight - 0.055;
    const rampLen = Math.hypot(spanZ, dropY);
    const rampSlopeRad = Math.atan2(dropY, spanZ);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 1.96,
        sideW: 0.18,
        innerW: 1.64,
        deckW: 1.56,
        deckH: deckHeight,
        deckThick: 0.068,
        basePlinthH: 0.18,
        pitFloorH: 0.09,
        rearWallD: 0.20,
        hingeZ: -0.82,
        frontZ: 0.92,
        spanZ,
        dropY,
        rampLen,
        rampSlopeRad,
        railH: 0.72,
        rPost: 0.024,
        rRail: 0.018,
        rHinge: 0.028,
        rBeacon: 0.052,
        rKnob: 0.032,
        smooth: roleProfile.smoothness || 2.35
    });

    const matConcrete = makeMat('mat_dock_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.deckH],
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matDeck = makeMat('mat_dock_deck', 'primary_surface', {
        color: pal.deck, roughness: 0.44, metalness: 0.44, hdrMetalness: 0.76,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matSafety = makeMat('mat_dock_safety', 'secondary_trim', {
        color: pal.safety, roughness: 0.48, metalness: 0.14, aoYRange: [0, L.deckH + L.railH]
    });
    const matSteel = makeMat('mat_dock_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkIron = makeMat('mat_dock_iron', 'metal_hardware', {
        color: pal.darkIron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matRubber = makeMat('mat_dock_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.82, metalness: 0.04,
        microTexture: true, microKind: 'rubber'
    });
    const matBeacon = makeMat('mat_dock_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.28,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_steel;
        const b = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_dock_concrete) matByName.mat_dock_concrete.color.set(p.concrete);
        if (matByName.mat_dock_deck) matByName.mat_dock_deck.color.set(p.deck);
        if (matByName.mat_dock_safety) matByName.mat_dock_safety.color.set(p.safety);
        if (matByName.mat_dock_steel) matByName.mat_dock_steel.color.set(p.steel);
        if (matByName.mat_dock_iron) matByName.mat_dock_iron.color.set(p.darkIron);
        if (matByName.mat_dock_rubber) matByName.mat_dock_rubber.color.set(p.rubber);
        if (matByName.mat_dock_beacon) {
            matByName.mat_dock_beacon.color.set(b);
            setDayEmissive(matByName.mat_dock_beacon, b, 0.28);
            setNightEmissive(matByName.mat_dock_beacon, b, 1.65);
        }
    });

    // 1. Primary Modular 2.000m Base Frame & Recessed Hydraulic Pit
    const plinthGeo = makeRoundedBox(L.sideW, L.basePlinthH, L.tileD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const cheekPts = [
        [-0.95, L.basePlinthH - 0.01],
        [-0.95, L.deckH],
        [-0.70, L.deckH],
        [0.92, L.basePlinthH + 0.04],
        [0.92, L.basePlinthH - 0.01]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.162, 0.012, { axis: 'x', cornerRadius: 0.014 }));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const plinth = markNamedPart(makeMesh(`dock_base_plinth_${tag}`, plinthGeo, matConcrete));
        plinth.position.set(sgn * (L.tileW * 0.5 - L.sideW * 0.5), L.basePlinthH * 0.5, 0);
        animGroup.add(plinth);

        const cheek = markNamedPart(makeMesh(`dock_abutment_cheek_${tag}`, cheekGeo, matConcrete));
        cheek.position.set(sgn * 0.908, 0, 0);
        animGroup.add(cheek);

        const curbCap = makeMesh(`dock_curb_steel_${tag}`, makeRoundedBox(0.06, 0.032, L.rampLen * 0.92, 0.008, 1, 2.5), matSafety);
        curbCap.position.set(sgn * 0.85, (L.deckH + L.basePlinthH + 0.04) * 0.5 + 0.015, 0.06);
        curbCap.rotation.x = L.rampSlopeRad;
        animGroup.add(curbCap);
    }
    plinthGeo.dispose();
    cheekGeo.dispose();

    const pitFloor = markNamedPart(makeMesh('dock_pit_floor', makeRoundedBox(L.innerW, L.pitFloorH, L.tileD - 0.04, 0.008, 1, 2.5), matDarkIron));
    pitFloor.position.set(0, L.pitFloorH * 0.5, 0);
    animGroup.add(pitFloor);

    const pitChannelGeo = makeRoundedBox(L.innerW - 0.10, 0.045, 0.08, 0.006, 1, 2.5);
    for (const [ci, cz] of [[1, -0.46], [2, 0.12], [3, 0.62]]) {
        const rib = makeMesh(`pit_cross_beam_${ci}`, pitChannelGeo, matDeck);
        rib.position.set(0, L.pitFloorH + 0.018, cz);
        animGroup.add(rib);
    }
    pitChannelGeo.dispose();

    const frontSill = markNamedPart(makeMesh('dock_front_sill', makeRoundedBox(L.innerW, 0.055, 0.14, 0.010, 1, 2.5), matSteel));
    frontSill.position.set(0, 0.0275, L.frontZ);
    animGroup.add(frontSill);

    // 2. Rear Dock Header & Back-3/4 Structural Service Bay
    const rearHeaderH = L.deckH - L.pitFloorH;
    const rearHeader = markNamedPart(makeMesh('dock_rear_header', makeRoundedBox(L.innerW, rearHeaderH, L.rearWallD, 0.010, 1, 2.5), matConcrete));
    rearHeader.position.set(0, L.pitFloorH + rearHeaderH * 0.5, -0.88);
    animGroup.add(rearHeader);

    const rearLipBeam = makeMesh('dock_rear_steel_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.04, 0.075, 0.14, 0.010, 1, 2.6)), matDarkIron);
    rearLipBeam.position.set(0, L.deckH - 0.038, -0.86);
    animGroup.add(rearLipBeam);

    const rearBay = markNamedPart(makeMesh('dock_rear_service_bay', makeRecessedPanel(0.96, Math.max(0.28, rearHeaderH * 0.62), 0.10, 0.05, 0.06, 0.008, { upAxis: '-z' }), matDarkIron));
    rearBay.position.set(0, L.pitFloorH + rearHeaderH * 0.44, -0.96);
    animGroup.add(rearBay);

    // 3. Articulated Hydraulic Leveler Ramp Deck (lid_pivot at upper-rear rim Z <= 0)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.deckH, L.hingeZ], {
        role: 'dock_leveler_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-28, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.40, 0, 0] });

    const rampSlopeFrame = makeGroup('ramp_slope_frame');
    rampSlopeFrame.rotation.x = L.rampSlopeRad;
    lidOff.add(rampSlopeFrame);

    const deckPlate = markNamedPart(makeMesh('ramp_deck_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckThick, L.rampLen, 0.014, 2, L.smooth)), matDeck));
    deckPlate.position.set(0, -L.deckThick * 0.5, L.rampLen * 0.5);
    rampSlopeFrame.add(deckPlate);

    const treadGeo = makeRoundedBox(L.deckW - 0.18, 0.014, 0.045, 0.004, 1, 2.6);
    for (let i = 0; i < 6; i++) {
        const tz = 0.22 + i * ((L.rampLen - 0.44) / 5);
        const tread = makeMesh(`ramp_tread_rib_${i + 1}`, treadGeo, matSteel);
        tread.position.set(0, 0.005, tz);
        rampSlopeFrame.add(tread);
    }
    treadGeo.dispose();

    const frontLipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.0, 0.0],
        [0.16, -0.022],
        [0.16, -0.044],
        [0.0, -L.deckThick + 0.008]
    ], L.deckW - 0.04, 0.008, { axis: 'x', cornerRadius: 0.006 }));
    const frontLip = markNamedPart(makeMesh('ramp_transition_lip', frontLipGeo, matSafety));
    frontLip.position.set(0, 0, L.rampLen - 0.01);
    rampSlopeFrame.add(frontLip);
    frontLipGeo.dispose();

    const stringerGeo = makeRoundedBox(0.065, 0.085, L.rampLen - 0.16, 0.008, 1, 2.5);
    const skirtGeo = makeRoundedBox(0.022, 0.15, L.rampLen - 0.12, 0.006, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stringer = makeMesh(`ramp_stringer_${tag}`, stringerGeo, matDarkIron);
        stringer.position.set(sgn * 0.44, -L.deckThick - 0.036, L.rampLen * 0.5);
        rampSlopeFrame.add(stringer);

        const skirt = makeMesh(`ramp_pinch_skirt_${tag}`, skirtGeo, matSafety);
        skirt.position.set(sgn * (L.deckW * 0.5 - 0.025), -L.deckThick - 0.065, L.rampLen * 0.5);
        rampSlopeFrame.add(skirt);
    }
    stringerGeo.dispose();
    skirtGeo.dispose();

    const hingeGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.16, 10);
    hingeGeo.rotateZ(Math.PI * 0.5);
    for (const [hi, hx] of [[1, -0.62], [2, -0.22], [3, 0.22], [4, 0.62]]) {
        const knuckle = makeMesh(`ramp_hinge_knuckle_${hi}`, hingeGeo, matSteel);
        knuckle.position.set(hx, L.deckH - 0.012, L.hingeZ);
        animGroup.add(knuckle);
    }
    hingeGeo.dispose();

    // 4. Telescoping Hydraulic Actuator & Braided Hose
    const hydroBaseClevis = makeMesh('hydro_base_clevis', makeRoundedBox(0.18, 0.08, 0.16, 0.010, 1, 2.5), matDarkIron);
    hydroBaseClevis.position.set(0, L.pitFloorH + 0.035, -0.22);
    animGroup.add(hydroBaseClevis);

    const hydroDeckClevis = makeMesh('hydro_deck_clevis', makeRoundedBox(0.18, 0.07, 0.16, 0.010, 1, 2.5), matDarkIron);
    hydroDeckClevis.position.set(0, -L.deckThick - 0.03, L.rampLen * 0.52);
    rampSlopeFrame.add(hydroDeckClevis);

    const pistonAnchorLocal = [0, -Math.sin(L.rampSlopeRad) * (L.rampLen * 0.52) - L.deckThick - 0.04, Math.cos(L.rampSlopeRad) * (L.rampLen * 0.52)];
    buildTelescopingPiston(
        'ramp_hydraulic',
        animGroup,
        [0, L.pitFloorH + 0.06, -0.22],
        lidOff,
        pistonAnchorLocal,
        [0.048, 0.028],
        { cylinder: matSafety, rod: matSteel },
        { embed: 0.02, maxStrokeRatio: 1.85 }
    );

    const hoseGeo = makeTaperedTube([[0.04, L.pitFloorH + 0.04, -0.26], [0.28, L.pitFloorH + 0.03, -0.44], [0.58, L.pitFloorH + 0.06, -0.58], [0.76, L.deckH * 0.68, -0.56]], 0.016, 12, 8);
    const hydroHose = makeMesh('hydro_supply_hose', hoseGeo, matRubber);
    animGroup.add(hydroHose);
    hoseGeo.dispose();

    // 5. Left-Side Hydraulic Control Console & Articulated Lever
    const consoleY = L.deckH + 0.16;
    const consolePost = makeMesh('control_stanchion', makeRoundedBox(0.065, 0.28, 0.065, 0.008, 1, 2.5), matDarkIron);
    consolePost.position.set(0.88, L.deckH + 0.06, -0.78);
    animGroup.add(consolePost);

    const controlBox = markNamedPart(makeMesh('control_box', makeRecessedPanel(0.16, 0.24, 0.14, 0.022, 0.025, 0.008, { upAxis: '+z' }), matDarkIron));
    controlBox.position.set(0.88, consoleY + 0.10, -0.76);
    animGroup.add(controlBox);

    const statusLed = makeMesh('control_status_led', new THREE.SphereGeometry(0.016, 8, 8), matBeacon, false);
    statusLed.position.set(0.88, consoleY + 0.19, -0.685);
    animGroup.add(statusLed);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0.79, consoleY + 0.08, -0.75], {
        role: 'hydraulic_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-40, 25] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 0.55, 0, 0] });
    const leverRod = makeStrutBetween('control_lever_rod', [0, 0, 0], [0, 0.15, 0.03], 0.010, matSteel, { parent: leverOff });
    const leverKnob = makeMesh('control_lever_knob', new THREE.SphereGeometry(L.rKnob, 10, 8), matSafety);
    leverKnob.position.set(0, 0.16, 0.032);
    leverOff.add(leverKnob);
    if (!leverRod.parent) leverOff.add(leverRod);

    // 6. Optional Structure: Heavy Tubular Safety Guardrails
    if (hasSafetyRails) {
        const postFracs = [0.08, 0.52, 0.94];
        const basePlateGeo = makeRoundedBox(0.09, 0.022, 0.09, 0.006, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * 0.90;
            const postTops = [];
            const postMids = [];
            for (let i = 0; i < postFracs.length; i++) {
                const u = postFracs[i];
                const pz = -0.84 + u * 1.70;
                const baseY = L.deckH - u * (L.deckH - (L.basePlinthH + 0.03));
                const topY = baseY + L.railH;
                const midY = baseY + L.railH * 0.52;
                makeStrutBetween(`safety_post_${tag}_${i + 1}`, [rx, baseY - 0.03, pz], [rx, topY, pz], L.rPost, matSafety, { parent: animGroup });
                const plate = makeMesh(`safety_plate_${tag}_${i + 1}`, basePlateGeo, matDarkIron);
                plate.position.set(rx, baseY + 0.006, pz);
                animGroup.add(plate);
                postTops.push([rx, topY, pz]);
                postMids.push([rx, midY, pz]);
            }
            makeStrutBetween(`safety_rail_top_${tag}`, postTops[0], postTops[2], L.rRail, matSafety, { embed: 0.018, parent: animGroup });
            makeStrutBetween(`safety_rail_mid_${tag}`, postMids[0], postMids[2], L.rRail * 0.85, matSteel, { embed: 0.018, parent: animGroup });
        }
        basePlateGeo.dispose();
    }

    // 7. Optional Structure: Ribbed Rubber Dock Bumpers, Wheel Guides & Asymmetric Alignment Beacon
    if (hasDockBumpers) {
        const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, Math.min(0.36, L.deckH * 0.48), 0.10, 0.016, 2, 2.4));
        const backPlateGeo = makeRoundedBox(0.28, Math.min(0.40, L.deckH * 0.52), 0.024, 0.006, 1, 2.5);
        const guideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.14, 0.26, 0.014, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.72;
            const by = L.deckH - 0.22;
            const bPlate = makeMesh(`bumper_plate_${tag}`, backPlateGeo, matSteel);
            bPlate.position.set(bx, by, -0.985);
            const bumper = markNamedPart(makeMesh(`dock_rubber_bumper_${tag}`, bumperGeo, matRubber));
            bumper.position.set(bx, by, -1.035);
            animGroup.add(bPlate, bumper);

            const guide = makeMesh(`front_wheel_guide_${tag}`, guideGeo, matSafety);
            guide.position.set(sgn * 0.89, L.basePlinthH + 0.05, 0.82);
            animGroup.add(guide);
        }
        bumperGeo.dispose();
        backPlateGeo.dispose();
        guideGeo.dispose();

        // Asymmetric Right-Side Dock Alignment Beacon
        const beaconBaseY = L.deckH;
        makeStrutBetween('dock_beacon_post_r', [-0.88, beaconBaseY - 0.02, -0.82], [-0.88, beaconBaseY + 0.42, -0.82], 0.026, matDarkIron, { parent: animGroup });
        const beaconCollar = makeMesh('dock_beacon_collar_r', new THREE.CylinderGeometry(0.056, 0.062, 0.045, 12), matDarkIron);
        beaconCollar.position.set(-0.88, beaconBaseY + 0.43, -0.82);
        const beaconLens = markNamedPart(makeMesh('dock_beacon_lens_r', new THREE.CylinderGeometry(L.rBeacon * 0.86, L.rBeacon, 0.095, 12), matBeacon, false));
        beaconLens.position.set(-0.88, beaconBaseY + 0.495, -0.82);
        const beaconCap = makeMesh('dock_beacon_cap_r', new THREE.CylinderGeometry(0.042, 0.048, 0.022, 12), matDarkIron);
        beaconCap.position.set(-0.88, beaconBaseY + 0.55, -0.82);
        animGroup.add(beaconCollar, beaconLens, beaconCap);
    }

    // 8. Industrial Canvas Decals (Deck Load Stencil & Control Panel UI)
    const deckDecalMat = makeCanvasDecal('decal_dock_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#E6A817';
        ctx.fillRect(0, 0, w, 46);
        ctx.fillRect(0, h - 46, w, 46);
        ctx.fillStyle = '#1E2228';
        for (let sx = -40; sx < w + 60; sx += 56) {
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx + 26, 0);
            ctx.lineTo(sx + 6, 46);
            ctx.lineTo(sx - 20, 46);
            ctx.closePath();
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(sx, h - 46);
            ctx.lineTo(sx + 26, h - 46);
            ctx.lineTo(sx + 6, h);
            ctx.lineTo(sx - 20, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DOCK 04 · MAX 5T', w * 0.5, h * 0.5, w * 0.88);
    }, { width: 512, height: 192, roughness: 0.62, metalness: 0.05 });

    mountSurfaceDecal('ramp_load_stencil', deckPlate, deckDecalMat, [1.18, 0.44], {
        face: '+y', surfaceOffset: 0.005, conformToSurface: 'auto', offsetUV: [0, 0.14], parent: rampSlopeFrame
    });

    const uiDecalMat = makeCanvasDecal('decal_control_ui', (ctx, w, h) => {
        ctx.fillStyle = '#1C232D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#526070';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#E6A817';
        ctx.fillRect(24, 26, w - 48, 34);
        ctx.fillStyle = '#14181E';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HYD LEVELER', w * 0.5, 43, w - 60);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.58, 42, 0, Math.PI * 2);
        ctx.fillStyle = '#EEF3F7';
        ctx.fill();
        ctx.strokeStyle = '#E04838';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.58);
        ctx.lineTo(w * 0.5 + 24, h * 0.58 - 18);
        ctx.stroke();
    }, { width: 256, height: 256, transparent: false, roughness: 0.35, metalness: 0.08 });

    mountSurfaceDecal('control_ui_face', controlBox, uiDecalMat, [0.11, 0.15], {
        face: '+z', surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.022, parent: animGroup
    });

    // 9. Sockets & Analytical OBB Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('top_stack', lidOff, [0, -Math.sin(L.rampSlopeRad) * (L.rampLen * 0.5), Math.cos(L.rampSlopeRad) * (L.rampLen * 0.5)], [L.rampSlopeRad, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.pitFloorH + 0.02, 0.30], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_dock_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.basePlinthH * 0.5, 0],
        halfExtents: [1.0, L.basePlinthH * 0.5, L.tileD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_ramp_deck_obb',
        type: 'box',
        parentNode: lidOff,
        center: [0, -Math.sin(L.rampSlopeRad) * (L.rampLen * 0.5) - 0.03, Math.cos(L.rampSlopeRad) * (L.rampLen * 0.5)],
        rot: [L.rampSlopeRad, 0, 0],
        halfExtents: [L.deckW * 0.5, L.deckThick * 0.5, L.rampLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_rear_dock_header',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckH * 0.5, -0.88],
        halfExtents: [1.0, L.deckH * 0.5, 0.12],
        layer: 'architecture'
    });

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