// Asset: auto_paint_spray_booth | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (centrifugal exhaust rotor + articulated double entry doors)
// Hollow drive-in spray chamber with downdraft floor grates, LED light banks, PLC control cabinet, and roof exhaust duct tower.

export const meta = {
    id: 'auto_paint_spray_booth',
    name: 'Auto Paint Spray Booth',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'openable_doors', 'pipe_ports', 'interior_bay'],
    sceneTags: ['automotive', 'paint_booth', 'spray_booth', 'garage', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pro_white', options: ['pro_white', 'hazard_yellow', 'workshop_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boothDepth: { type: 'number', group: 'proportion', default: 4.2, min: 3.4, max: 4.8, step: 0.2 },
        doorOpen: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        hasRoofDuct: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Pro White Booth',
            values: { colorway: 'pro_white', accentColor: '', boothDepth: 4.2, doorOpen: 0.35, hasRoofDuct: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Blue Bay',
            values: { colorway: 'workshop_blue', accentColor: '', boothDepth: 3.4, doorOpen: 0.0, hasRoofDuct: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Industrial Bay',
            values: { colorway: 'hazard_yellow', accentColor: '', boothDepth: 4.8, doorOpen: 0.65, hasRoofDuct: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Bake Cycle',
            values: { colorway: 'pro_white', accentColor: '#00E5FF', boothDepth: 4.4, doorOpen: 0.5, hasRoofDuct: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Low-Profile Inline Booth',
            values: { colorway: 'workshop_blue', accentColor: '#FF9E2C', boothDepth: 4.0, doorOpen: 0.25, hasRoofDuct: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['hydraulic_car_lift', 'industrial_air_compressor', 'paint_mixing_station', 'robotic_spray_arm'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pro_white', 'hazard_yellow', 'workshop_blue'], 'pro_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boothDepth = clamp(options.boothDepth, 3.4, 4.8, 4.2);
    const doorOpen = clamp(options.doorOpen, 0.0, 1.0, 0.35);
    const hasRoofDuct = options.hasRoofDuct !== undefined ? Boolean(options.hasRoofDuct) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, boothDepth, doorOpen, hasRoofDuct, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        pro_white: {
            panel: '#E6ECF2',
            interior: '#F2F6FA',
            frame: '#3A414A',
            accent: '#2F6FD6',
            hazard: '#E5A93C',
            duct: '#B8C4D0',
            rotor: '#D4A24C',
            glow: '#00E5FF',
            lamp: '#FFF6E5'
        },
        hazard_yellow: {
            panel: '#E5B23C',
            interior: '#ECEFF2',
            frame: '#2E333B',
            accent: '#C93B4B',
            hazard: '#252932',
            duct: '#AEB9C6',
            rotor: '#D97B29',
            glow: '#FF9E2C',
            lamp: '#FFF6E5'
        },
        workshop_blue: {
            panel: '#3B6FA8',
            interior: '#EBF0F5',
            frame: '#313842',
            accent: '#E5A93C',
            hazard: '#E5A93C',
            duct: '#BCC7D4',
            rotor: '#D4A24C',
            glow: '#3FB950',
            lamp: '#FFF6E5'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.pro_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        boothW: 3.10 * S,
        boothD: boothDepth * S,
        wallT: 0.14 * S,
        baseH: 0.24 * S,
        chamberH: 2.38 * S,
        plenumH: 0.34 * S,
        innerW: (3.10 - 0.28) * S,
        innerD: (boothDepth - 0.28) * S,
        floorY: 0.24 * S,
        roofY: (0.24 + 2.38) * S,
        topY: (0.24 + 2.38 + 0.34) * S,
        doorH: 2.18 * S,
        doorW: ((3.10 - 0.36) * 0.5 - 0.015) * S,
        doorT: 0.075 * S,
        doorOpenRad: doorOpen * (Math.PI * 105 / 180),
        rRotor: 0.38 * S,
        rDuct: 0.24 * S,
        rGauge: 0.095 * S,
        rBeacon: 0.055 * S,
        rearPlenumD: 0.62 * S,
        cabW: 0.42 * S,
        cabH: 1.08 * S,
        cabD: 0.68 * S
    });

    const matPanel = makeMat('mat_booth_panel', 'primary_surface', {
        color: pal.panel, roughness: 0.44, metalness: 0.10, hdrMetalness: 0.22, microKind: 'panel_lines'
    });
    const matInterior = makeMat('mat_booth_interior', 'primary_surface', {
        color: pal.interior, roughness: 0.50, metalness: 0.06
    });
    const matFrame = makeMat('mat_booth_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.58, metalness: 0.38, hdrMetalness: 0.72, microKind: 'metal'
    });
    const matAccent = makeMat('mat_booth_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.42, metalness: 0.18, hdrMetalness: 0.36
    });
    const matHazard = makeMat('mat_booth_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.52, metalness: 0.12
    });
    const matDuct = makeMat('mat_booth_duct', 'metal_hardware', {
        color: pal.duct, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matRotor = makeMat('mat_booth_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matRubber = makeMat('mat_booth_rubber', 'stone_mineral', {
        color: '#252930', roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matFilter = makeMat('mat_booth_filter', 'cloth_accent', {
        color: '#88B09A', roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
    });
    const matGlass = makeMat('mat_booth_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matLamp = makeMat('mat_booth_lamp', 'emissive_core', {
        color: pal.lamp, roughness: 0.14, metalness: 0.05,
        emissive: pal.lamp, emissiveIntensity: nightMode ? 1.35 : 0.45,
        dayEmissive: pal.lamp, dayEmissiveIntensity: 0.45,
        nightEmissive: pal.lamp, nightEmissiveIntensity: 1.35
    });
    const matBeacon = makeMat('mat_booth_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matEstop = makeMat('mat_booth_estop', 'secondary_trim', {
        color: '#C93B4B', roughness: 0.34, metalness: 0.12
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pro_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_booth_panel) matByName.mat_booth_panel.color.set(p.panel);
        if (matByName.mat_booth_interior) matByName.mat_booth_interior.color.set(p.interior);
        if (matByName.mat_booth_frame) matByName.mat_booth_frame.color.set(p.frame);
        if (matByName.mat_booth_accent) matByName.mat_booth_accent.color.set(p.accent);
        if (matByName.mat_booth_hazard) matByName.mat_booth_hazard.color.set(p.hazard);
        if (matByName.mat_booth_duct) matByName.mat_booth_duct.color.set(p.duct);
        if (matByName.mat_booth_rotor) matByName.mat_booth_rotor.color.set(p.rotor);
        if (matByName.mat_booth_beacon) {
            matByName.mat_booth_beacon.color.set(g);
            setDayEmissive(matByName.mat_booth_beacon, g, 0.35);
            setNightEmissive(matByName.mat_booth_beacon, g, 1.65);
        }
    });

    // ---- 1. Raised Downdraft Floor Plinth, Grates & Drive-In Ramps ----
    const baseGroup = markNamedPart(makeGroup('booth_base_group'));
    animGroup.add(baseGroup);

    const floorPlinth = markNamedPart(makeMesh(
        'booth_floor_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boothW, L.baseH, L.boothD, 0.025 * S, 2, 2.5)),
        matFrame
    ));
    floorPlinth.position.set(0, L.baseH * 0.5, 0);
    baseGroup.add(floorPlinth);

    const grateGeo = makeRoundedBox(0.76 * S, 0.024 * S, L.innerD - 0.36 * S, 0.006 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const grate = makeMesh(`booth_floor_grate_${sgn > 0 ? 'l' : 'r'}`, grateGeo, matRubber);
        grate.position.set(sgn * 0.68 * S, L.floorY + 0.010 * S, -0.02 * S);
        baseGroup.add(grate);
    }
    grateGeo.dispose();

    const guideGeo = makeRoundedBox(0.08 * S, 0.045 * S, L.innerD - 0.42 * S, 0.012 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`booth_wheel_guide_${sgn > 0 ? 'l' : 'r'}`, guideGeo, matHazard);
        rail.position.set(sgn * 1.18 * S, L.floorY + 0.022 * S, -0.02 * S);
        baseGroup.add(rail);
    }
    guideGeo.dispose();

    const rampProfile = [
        [0, 0],
        [0.44 * S, 0],
        [0.44 * S, 0.03 * S],
        [0.02 * S, L.baseH - 0.01 * S],
        [0, L.baseH - 0.01 * S]
    ];
    const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rampProfile, 0.78 * S, 0.010 * S, { axis: 'x', bevelSegments: 1 }));
    for (const sgn of [-1, 1]) {
        const ramp = makeMesh(`booth_entry_ramp_${sgn > 0 ? 'l' : 'r'}`, rampGeo, matDuct);
        ramp.position.set(sgn * 0.68 * S, 0, L.boothD * 0.5 - 0.015 * S);
        baseGroup.add(ramp);
    }
    rampGeo.dispose();

    // ---- 2. Hollow Chamber Walls, Structural Corner Columns & Roof Plenum ----
    const chamberGroup = markNamedPart(makeGroup('booth_chamber_group'));
    animGroup.add(chamberGroup);

    const wallCenterY = L.floorY + L.chamberH * 0.5;
    const wallX = (L.boothW - L.wallT) * 0.5;

    const wallLeft = markNamedPart(makeMesh(
        'booth_wall_l',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, L.chamberH, L.boothD - 0.08 * S, 0.018 * S, 2, 2.5)),
        matPanel
    ));
    wallLeft.position.set(wallX, wallCenterY, 0);
    chamberGroup.add(wallLeft);

    const wallRight = markNamedPart(makeMesh(
        'booth_wall_r',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, L.chamberH, L.boothD - 0.08 * S, 0.018 * S, 2, 2.5)),
        matPanel
    ));
    wallRight.position.set(-wallX, wallCenterY, 0);
    chamberGroup.add(wallRight);

    const wallRear = markNamedPart(makeMesh(
        'booth_wall_rear',
        bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.04 * S, L.chamberH, L.wallT, 0.018 * S, 2, 2.5)),
        matPanel
    ));
    wallRear.position.set(0, wallCenterY, -L.boothD * 0.5 + L.wallT * 0.5);
    chamberGroup.add(wallRear);

    // Interior bright liner plates stepped cleanly inward to prevent coplanar z-fighting
    const linerSideGeo = makeRoundedBox(0.022 * S, L.chamberH - 0.14 * S, L.innerD - 0.14 * S, 0.006 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const liner = makeMesh(`booth_inner_liner_${sgn > 0 ? 'l' : 'r'}`, linerSideGeo, matInterior);
        liner.position.set(sgn * (L.innerW * 0.5 - 0.012 * S), wallCenterY, 0);
        chamberGroup.add(liner);
    }
    linerSideGeo.dispose();

    // Exterior vertical panel ribs along both side walls
    const ribCount = Math.max(3, Math.round(boothDepth));
    const ribGeo = makeRoundedBox(0.032 * S, L.chamberH - 0.08 * S, 0.048 * S, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        for (let i = 0; i < ribCount; i++) {
            const frac = (i + 0.5) / ribCount - 0.5;
            const zPos = frac * (L.boothD - 0.44 * S);
            const rib = makeMesh(`booth_wall_rib_${sgn > 0 ? 'l' : 'r'}_${i + 1}`, ribGeo, matAccent);
            rib.position.set(sgn * (L.boothW * 0.5 + 0.008 * S), wallCenterY, zPos);
            chamberGroup.add(rib);
        }
    }
    ribGeo.dispose();

    // 4 heavy corner columns + front header lintel
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.chamberH + 0.04 * S, 0.18 * S, 0.022 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const col = makeMesh(`booth_corner_col_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, colGeo, matFrame);
            col.position.set(sx * (L.boothW * 0.5 - 0.07 * S), wallCenterY, sz * (L.boothD * 0.5 - 0.07 * S));
            chamberGroup.add(col);
        }
    }
    colGeo.dispose();

    const headerH = L.chamberH - L.doorH;
    const frontHeader = markNamedPart(makeMesh(
        'booth_front_header',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.04 * S, headerH + 0.04 * S, 0.20 * S, 0.02 * S, 2, 2.5)),
        matAccent
    ));
    frontHeader.position.set(0, L.floorY + L.doorH + headerH * 0.5, L.boothD * 0.5 - 0.07 * S);
    chamberGroup.add(frontHeader);

    // Roof air-supply plenum
    const roofPlenum = markNamedPart(makeMesh(
        'booth_roof_plenum',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.08 * S, L.plenumH, L.boothD + 0.08 * S, 0.032 * S, 2, 2.45)),
        matPanel
    ));
    roofPlenum.position.set(0, L.roofY + L.plenumH * 0.5 - 0.01 * S, 0);
    chamberGroup.add(roofPlenum);

    const roofTrim = makeMesh(
        'booth_roof_trim_band',
        makeRoundedBox(L.boothW + 0.12 * S, 0.065 * S, L.boothD + 0.12 * S, 0.014 * S, 1, 2.5),
        matAccent
    );
    roofTrim.position.set(0, L.roofY + 0.04 * S, 0);
    chamberGroup.add(roofTrim);

    // Top-down detail: intake filter louvered grille frames on roof deck
    const louverFrameGeo = makeRecessedPanel(1.32 * S, 0.06 * S, 1.10 * S, 0.09 * S, 0.035 * S, 0.008 * S, { upAxis: '+y' });
    const roofFilterBay = makeMesh('booth_roof_filter_bay', louverFrameGeo, matFrame);
    roofFilterBay.position.set(0, L.topY + 0.012 * S, 0.45 * S);
    chamberGroup.add(roofFilterBay);
    louverFrameGeo.dispose();

    const roofFilterPad = makeMesh(
        'booth_roof_filter_pad',
        makeRoundedBox(1.12 * S, 0.024 * S, 0.90 * S, 0.006 * S, 1, 2.5),
        matFilter
    );
    roofFilterPad.position.set(0, L.topY + 0.016 * S, 0.45 * S);
    chamberGroup.add(roofFilterPad);

    // ---- 3. Interior Details: Rear Paint-Arrestor Filter Wall, Angled LED Banks & Overhead Spray Gantry ----
    const rearFilterRecess = makeMesh(
        'booth_rear_filter_frame',
        makeRecessedPanel(L.innerW - 0.36 * S, 1.56 * S, 0.10 * S, 0.09 * S, 0.06 * S, 0.012 * S, { upAxis: '+z' }),
        matFrame
    );
    rearFilterRecess.position.set(0, L.floorY + 1.04 * S, -L.innerD * 0.5 + 0.055 * S);
    chamberGroup.add(rearFilterRecess);

    const rearFilterMatMesh = makeMesh(
        'booth_rear_filter_media',
        makeRoundedBox(L.innerW - 0.56 * S, 1.36 * S, 0.032 * S, 0.006 * S, 1, 2.5),
        matFilter
    );
    rearFilterMatMesh.position.set(0, L.floorY + 1.04 * S, -L.innerD * 0.5 + 0.055 * S);
    chamberGroup.add(rearFilterMatMesh);

    // Angled 45-deg upper interior LED light banks (left & right)
    const bankLen = L.innerD - 0.64 * S;
    const bankHousingGeo = makeRoundedBox(0.20 * S, 0.075 * S, bankLen, 0.014 * S, 1, 2.5);
    const bankTubeGeo = makeRoundedBox(0.11 * S, 0.028 * S, bankLen - 0.12 * S, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const bankGrp = makeGroup(`booth_light_bank_${sgn > 0 ? 'l' : 'r'}`);
        bankGrp.position.set(sgn * (L.innerW * 0.5 - 0.10 * S), L.roofY - 0.12 * S, 0);
        bankGrp.rotation.z = sgn * (Math.PI * 0.25);
        bankGrp.add(makeMesh(`booth_light_housing_${sgn > 0 ? 'l' : 'r'}`, bankHousingGeo, matFrame));
        const tube = makeMesh(`booth_light_tube_${sgn > 0 ? 'l' : 'r'}`, bankTubeGeo, matLamp, false);
        tube.position.set(0, -0.036 * S, 0);
        bankGrp.add(tube);
        chamberGroup.add(bankGrp);
    }
    bankHousingGeo.dispose();
    bankTubeGeo.dispose();

    // Overhead curing / spray gantry beam inside chamber
    const gantryBar = makeMesh(
        'booth_overhead_gantry',
        makeRoundedBox(L.innerW - 0.12 * S, 0.08 * S, 0.12 * S, 0.015 * S, 1, 2.5),
        matDuct
    );
    gantryBar.position.set(0, L.roofY - 0.14 * S, 0.15 * S);
    chamberGroup.add(gantryBar);

    const nozzleGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.055 * S, 0.06 * S], [0.032 * S, 0.12 * S], [0.022 * S, 0.16 * S], [0, 0.16 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const head = makeMesh(`booth_spray_head_${sgn > 0 ? 'l' : 'r'}`, nozzleGeo, matRotor);
        head.rotation.x = Math.PI;
        head.position.set(sgn * 0.52 * S, L.roofY - 0.17 * S, 0.15 * S);
        chamberGroup.add(head);
    }
    nozzleGeo.dispose();

    // ---- 4. Side Observation Window (+X Wall) ----
    const sideWinFrame = makeMesh(
        'booth_side_window_frame',
        makeRecessedPanel(0.18 * S, 0.96 * S, 1.56 * S, 0.075 * S, 0.06 * S, 0.012 * S, { upAxis: '+x' }),
        matRubber
    );
    sideWinFrame.position.set(L.boothW * 0.5 - 0.04 * S, L.floorY + 1.38 * S, 0.10 * S);
    chamberGroup.add(sideWinFrame);

    const sideWinGlass = makeMesh(
        'booth_side_window_glass',
        makeRoundedBox(0.025 * S, 0.80 * S, 1.40 * S, 0.005 * S, 1, 2.5),
        matGlass,
        false
    );
    sideWinGlass.position.set(L.boothW * 0.5 - 0.01 * S, L.floorY + 1.38 * S, 0.10 * S);
    chamberGroup.add(sideWinGlass);

    // ---- 5. Articulated Front Double Vehicle Doors (Zeroed Pivots + Offset Preview) ----
    const hingeZ = L.boothD * 0.5 - 0.05 * S;
    const hingeX = L.innerW * 0.5 - 0.03 * S;
    const doorCenterY = L.floorY + L.doorH * 0.5 + 0.01 * S;

    const hingePinGeo = makeLatheProfile([
        [0, -0.055 * S], [0.028 * S, -0.055 * S], [0.028 * S, 0.055 * S], [0, 0.055 * S]
    ], 10);
    const handleGeo = makeRoundedBox(0.04 * S, 0.28 * S, 0.055 * S, 0.012 * S, 1, 2.5);

    for (const side of ['l', 'r']) {
        const isLeft = side === 'l';
        const sgn = isLeft ? 1 : -1;
        // Left door hinged at +X extends toward -X; opens outward (+Z) with +Y rotation.
        // Right door hinged at -X extends toward +X; opens outward (+Z) with -Y rotation.
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [sgn * hingeX, doorCenterY, hingeZ], {
            role: 'booth_entry_door',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: isLeft ? { y: [0, 110] } : { y: [-110, 0] },
            defaultOpenRatio: doorOpen
        }));

        const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_offset`, {
            rot: [0, sgn * L.doorOpenRad, 0]
        });

        const panelOffsetX = -sgn * (L.doorW * 0.5);
        const doorPanel = makeMesh(
            `booth_door_panel_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorT, 0.018 * S, 2, 2.5)),
            matPanel
        );
        doorPanel.position.set(panelOffsetX, 0, 0);
        doorOffset.add(doorPanel);

        // Recessed viewing window on each door
        const winFrame = makeMesh(
            `booth_door_win_frame_${side}`,
            makeRecessedPanel(L.doorW * 0.62, L.doorH * 0.44, L.doorT + 0.024 * S, 0.055 * S, 0.03 * S, 0.008 * S, { upAxis: '+z' }),
            matRubber
        );
        winFrame.position.set(panelOffsetX, L.doorH * 0.14, 0.008 * S);
        doorOffset.add(winFrame);

        const winPane = makeMesh(
            `booth_door_win_glass_${side}`,
            makeRoundedBox(L.doorW * 0.48, L.doorH * 0.34, 0.022 * S, 0.004 * S, 1, 2.5),
            matGlass,
            false
        );
        winPane.position.set(panelOffsetX, L.doorH * 0.14, 0.012 * S);
        doorOffset.add(winPane);

        // Kickplate at bottom of door
        const kickPlate = makeMesh(
            `booth_door_kickplate_${side}`,
            makeRoundedBox(L.doorW - 0.08 * S, 0.36 * S, L.doorT + 0.018 * S, 0.008 * S, 1, 2.5),
            matDuct
        );
        kickPlate.position.set(panelOffsetX, -L.doorH * 0.5 + 0.22 * S, 0.004 * S);
        doorOffset.add(kickPlate);

        // Door handle near center meeting stile
        const handle = makeMesh(`booth_door_handle_${side}`, handleGeo, matFrame);
        handle.position.set(-sgn * (L.doorW - 0.12 * S), -0.06 * S, L.doorT * 0.5 + 0.03 * S);
        doorOffset.add(handle);

        // 3 barrel hinges seated on the pivot axis
        for (const hy of [-0.74 * S, 0, 0.74 * S]) {
            const hPin = makeMesh(`booth_door_hinge_${side}_${hy > 0 ? 't' : hy < 0 ? 'b' : 'm'}`, hingePinGeo, matDuct);
            hPin.position.set(0, hy, 0.028 * S);
            doorOffset.add(hPin);
        }
    }
    hingePinGeo.dispose();
    handleGeo.dispose();

    // ---- 6. Rear Centrifugal Exhaust Plenum & Spinning Impeller Rotor (Core Rotary Mechanism) ----
    const rearPlenumZ = -L.boothD * 0.5 - L.rearPlenumD * 0.5 + 0.04 * S;
    const rearPlenum = markNamedPart(makeMesh(
        'booth_rear_exhaust_plenum',
        bakeConvexEdgeHighlight(makeRoundedBox(1.52 * S, 1.56 * S, L.rearPlenumD, 0.035 * S, 2, 2.5)),
        matFrame
    ));
    rearPlenum.position.set(0, L.floorY + 0.88 * S, rearPlenumZ);
    animGroup.add(rearPlenum);

    const fanShroudY = L.floorY + 0.92 * S;
    const fanShroudZ = -L.boothD * 0.5 - L.rearPlenumD + 0.04 * S;
    const shroudGeo = new THREE.TorusGeometry(L.rRotor + 0.055 * S, 0.048 * S, 10, 20);
    const fanShroud = markNamedPart(makeMesh('booth_fan_shroud', shroudGeo, matDuct));
    fanShroud.position.set(0, fanShroudY, fanShroudZ - 0.02 * S);
    animGroup.add(fanShroud);
    shroudGeo.dispose();

    // Zeroed continuous rotary impeller pivot (`rotor_pivot`) with radial_z AO
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, fanShroudY, fanShroudZ - 0.03 * S], {
        role: 'exhaust_impeller',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.07 * S], [0.11 * S, -0.07 * S], [0.11 * S, 0.05 * S], [0.06 * S, 0.09 * S], [0, 0.09 * S]
    ], 12);
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('booth_rotor_hub', hubGeo, matRotor));
    hubGeo.dispose();

    const bladeCount = 6;
    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.rRotor - 0.06 * S, 0.022 * S, 0.006 * S, 1, 2.5));
    for (let b = 0; b < bladeCount; b++) {
        const ang = (b / bladeCount) * Math.PI * 2;
        const bladeHolder = makeGroup(`booth_rotor_blade_grp_${b + 1}`);
        bladeHolder.rotation.z = ang;
        const blade = makeMesh(`booth_rotor_blade_${b + 1}`, bladeGeo, matRotor);
        blade.position.set(0, L.rRotor * 0.52, 0);
        blade.rotation.y = 0.34;
        bladeHolder.add(blade);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    // Rear drive motor cylinder beside plenum
    const motorGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.18 * S, 0.04 * S], [0.18 * S, 0.38 * S], [0.14 * S, 0.44 * S], [0, 0.44 * S]
    ], 14);
    const motor = makeMesh('booth_exhaust_motor', motorGeo, matAccent);
    motor.rotation.z = Math.PI * 0.5;
    motor.position.set(0.92 * S, L.floorY + 0.52 * S, rearPlenumZ);
    animGroup.add(motor);
    motorGeo.dispose();

    // ---- 7. Optional Overhead Exhaust Duct Tower (Structure Knob: hasRoofDuct) ----
    const roofDuctGroup = makeGroup('booth_roof_duct_group');
    if (hasRoofDuct) {
        animGroup.add(roofDuctGroup);

        const ductCollarGeo = makeLatheProfile([
            [0, 0], [L.rDuct + 0.06 * S, 0], [L.rDuct + 0.06 * S, 0.06 * S],
            [L.rDuct, 0.06 * S], [L.rDuct, 0.92 * S],
            [L.rDuct + 0.06 * S, 0.92 * S], [L.rDuct + 0.06 * S, 0.98 * S], [0, 0.98 * S]
        ], 16);
        const exhaustStack = markNamedPart(makeMesh('booth_exhaust_stack', ductCollarGeo, matDuct));
        exhaustStack.position.set(0, L.topY - 0.02 * S, -L.boothD * 0.5 + 0.48 * S);
        roofDuctGroup.add(exhaustStack);
        ductCollarGeo.dispose();

        // Conical rain cap above exhaust stack
        const capGeo = makeLatheProfile([
            [0, 0.14 * S], [L.rDuct + 0.12 * S, 0], [L.rDuct + 0.10 * S, -0.02 * S], [0, 0.11 * S]
        ], 16);
        const rainCap = makeMesh('booth_exhaust_rain_cap', capGeo, matFrame);
        rainCap.position.set(0, L.topY + 1.08 * S, -L.boothD * 0.5 + 0.48 * S);
        roofDuctGroup.add(rainCap);
        capGeo.dispose();

        // 3 support struts holding the rain cap
        const capStrutGeo = makeRoundedBox(0.024 * S, 0.18 * S, 0.024 * S, 0.005 * S, 1, 2.5);
        for (let k = 0; k < 3; k++) {
            const a = (k / 3) * Math.PI * 2;
            const st = makeMesh(`booth_rain_cap_strut_${k + 1}`, capStrutGeo, matFrame);
            st.position.set(
                Math.cos(a) * (L.rDuct * 0.82),
                L.topY + 1.00 * S,
                -L.boothD * 0.5 + 0.48 * S + Math.sin(a) * (L.rDuct * 0.82)
            );
            roofDuctGroup.add(st);
        }
        capStrutGeo.dispose();

        // Swept duct bridge from rear plenum up to roof plenum
        const bridgePts = [
            [0, L.floorY + 1.56 * S, rearPlenumZ],
            [0, L.topY + 0.18 * S, rearPlenumZ],
            [0, L.topY + 0.18 * S, -L.boothD * 0.5 + 0.48 * S]
        ];
        const ductBridge = makeMesh(
            'booth_rear_duct_elbow',
            makeTaperedTube(bridgePts, L.rDuct * 0.88, 16, 12, { capEnds: true }),
            matDuct
        );
        roofDuctGroup.add(ductBridge);
    }

    // ---- 8. Hero Asymmetry: Side PLC Control Cabinet, Gauge, Status Beacon & Paint Cans (-X Wall) ----
    const cabGroup = markNamedPart(makeGroup('booth_control_cabinet_group'));
    animGroup.add(cabGroup);

    const cabX = -L.boothW * 0.5 - L.cabW * 0.5 + 0.02 * S;
    const cabY = L.floorY + 1.24 * S;
    const cabZ = L.boothD * 0.5 - 0.86 * S;

    const cabBody = markNamedPart(makeMesh(
        'booth_plc_cabinet',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.024 * S, 2, 2.5)),
        matFrame
    ));
    cabBody.position.set(cabX, cabY, cabZ);
    cabGroup.add(cabBody);

    // Pedestal leg supporting the cabinet down to floor
    const cabLeg = makeMesh(
        'booth_plc_pedestal',
        makeRoundedBox(0.14 * S, cabY - L.cabH * 0.5 + 0.04 * S, 0.22 * S, 0.016 * S, 1, 2.5),
        matFrame
    );
    cabLeg.position.set(cabX, (cabY - L.cabH * 0.5) * 0.5, cabZ);
    cabGroup.add(cabLeg);

    // Tri-color status beacon tower atop PLC cabinet
    const beaconStem = makeMesh(
        'booth_beacon_stem',
        makeLatheProfile([[0, 0], [0.032 * S, 0], [0.024 * S, 0.18 * S], [0, 0.18 * S]], 10),
        matDuct
    );
    beaconStem.position.set(cabX, cabY + L.cabH * 0.5 - 0.01 * S, cabZ + 0.16 * S);
    cabGroup.add(beaconStem);

    const beaconLens = makeMesh(
        'booth_status_beacon',
        makeLatheProfile([
            [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.12 * S], [L.rBeacon * 0.72, 0.16 * S], [0, 0.16 * S]
        ], 12),
        matBeacon,
        false
    );
    beaconLens.position.set(cabX, cabY + L.cabH * 0.5 + 0.16 * S, cabZ + 0.16 * S);
    cabGroup.add(beaconLens);

    // Emergency-Stop mushroom button on cabinet front (+Z face of cabinet)
    const estopCollar = makeMesh(
        'booth_estop_collar',
        makeRoundedBox(0.08 * S, 0.08 * S, 0.03 * S, 0.01 * S, 1, 2.5),
        matHazard
    );
    estopCollar.position.set(cabX, cabY - 0.28 * S, cabZ + L.cabD * 0.5 + 0.012 * S);
    cabGroup.add(estopCollar);

    const estopBtn = makeMesh(
        'booth_estop_button',
        makeLatheProfile([[0, 0], [0.028 * S, 0], [0.034 * S, 0.028 * S], [0, 0.034 * S]], 10),
        matEstop
    );
    estopBtn.rotation.x = Math.PI * 0.5;
    estopBtn.position.set(cabX, cabY - 0.28 * S, cabZ + L.cabD * 0.5 + 0.022 * S);
    cabGroup.add(estopBtn);

    // Circular analog Magnehelic pressure gauge mounted on -X outer face of cabinet
    const gaugeHousing = makeMesh(
        'booth_pressure_gauge_bezel',
        makeLatheProfile([
            [0, 0], [L.rGauge, 0], [L.rGauge, 0.045 * S], [L.rGauge * 0.88, 0.052 * S], [0, 0.052 * S]
        ], 16),
        matDuct
    );
    gaugeHousing.rotation.z = Math.PI * 0.5;
    gaugeHousing.position.set(cabX - L.cabW * 0.5 + 0.005 * S, cabY - 0.24 * S, cabZ - 0.14 * S);
    cabGroup.add(gaugeHousing);

    const matPressureGauge = makeCanvasDecal('mat_booth_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F6F9FC';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E242D';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.85, Math.PI * 1.65);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#1E242D';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('Pa', w * 0.5, h * 0.78, w * 0.6);
    }, { width: 256, height: 256, clipCircle: true });
    mountSurfaceDecal('booth_pressure_gauge_dial', gaugeHousing, matPressureGauge, [L.rGauge * 1.56, L.rGauge * 1.56], {
        face: '-x', shape: 'circle', surfaceOffset: 0.004 * S, parent: cabGroup
    });

    // High-res 512x512 Digital Bake/Airflow PLC Touchscreen on -X outer face of cabinet
    const matPlcScreen = makeCanvasDecal('mat_booth_plc_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#101822';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('SPRAY MODE', 36, 86, w - 72);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 68px sans-serif';
        ctx2d.fillText('60°C', 36, 186, w - 72);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('AIRFLOW: 0.32 m/s', 36, 254, w - 72);
        for (let i = 0; i < 6; i++) {
            ctx2d.fillStyle = i < 4 ? '#3FB950' : '#E5A93C';
            ctx2d.fillRect(36 + i * 72, 310, 56, 120);
        }
        ctx2d.fillStyle = '#9FB3C8';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('FILTER: 94% CLEAN', 36, 474, w - 72);
    }, {
        width: 512, height: 512, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('booth_plc_screen_decal', cabBody, matPlcScreen, [0.46 * S, 0.42 * S], {
        face: '-x', offsetUV: [0, 0.20 * S], surfaceOffset: 0.005 * S, parent: cabGroup
    });

    // Side paint-mix shelf & 2 paint canisters behind the control cabinet
    const shelf = makeMesh(
        'booth_paint_shelf',
        makeRoundedBox(0.32 * S, 0.045 * S, 0.72 * S, 0.008 * S, 1, 2.5),
        matDuct
    );
    shelf.position.set(-L.boothW * 0.5 - 0.14 * S, L.floorY + 0.92 * S, -0.35 * S);
    cabGroup.add(shelf);

    const canGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.22 * S], [0.088 * S, 0.23 * S], [0, 0.23 * S]
    ], 12);
    for (const [idx, dz] of [-0.16 * S, 0.14 * S].entries()) {
        const can = makeMesh(`booth_paint_can_${idx + 1}`, canGeo, idx === 0 ? matEstop : matAccent);
        can.position.set(-L.boothW * 0.5 - 0.15 * S, L.floorY + 0.94 * S, -0.35 * S + dz);
        cabGroup.add(can);
    }
    canGeo.dispose();

    // ---- 9. Front Header Signplate Decal ----
    const matSign = makeCanvasDecal('mat_booth_header_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A93C';
        ctx2d.fillRect(0, 0, 28, h);
        ctx2d.fillRect(w - 28, 0, 28, h);
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('AUTO SPRAY BOOTH · PRO-7000', w * 0.5, h * 0.64, w - 88);
    }, { width: 512, height: 128, transparent: false });
    mountSurfaceDecal('booth_header_sign_decal', frontHeader, matSign, [1.85 * S, 0.16 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: chamberGroup
    });

    // ---- 10. Pipe Port Flanges, Sockets & Analytical Colliders ----
    const portGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.14 * S, 0.035 * S], [0.105 * S, 0.035 * S], [0.105 * S, 0.14 * S], [0, 0.14 * S]
    ], 12);
    const portA = makeMesh('booth_pipe_port_a', portGeo, matDuct);
    portA.rotation.z = Math.PI * 0.5;
    portA.position.set(-0.76 * S, L.floorY + 0.52 * S, rearPlenumZ);
    animGroup.add(portA);

    const portB = makeMesh('booth_pipe_port_b', portGeo, matDuct);
    portB.rotation.z = -Math.PI * 0.5;
    portB.position.set(L.boothW * 0.5, L.floorY + 0.52 * S, -L.boothD * 0.5 + 0.52 * S);
    animGroup.add(portB);
    portGeo.dispose();

    addSocket('port_a', animGroup, [-0.90 * S, L.floorY + 0.52 * S, rearPlenumZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.boothW * 0.5 + 0.14 * S, L.floorY + 0.52 * S, -L.boothD * 0.5 + 0.52 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('interior_socket', animGroup, [0, L.floorY + 0.02 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_booth_floor',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.baseH * 0.5, 0],
        halfExtents: [L.boothW * 0.5, L.baseH * 0.5, L.boothD * 0.5],
        layer: 'mechanism'
    });
    addCollider({
        name: 'col_booth_enclosure',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.floorY + (L.chamberH + L.plenumH) * 0.5, -0.14 * S],
        halfExtents: [L.boothW * 0.52, (L.chamberH + L.plenumH) * 0.5, (L.boothD + L.rearPlenumD) * 0.5],
        layer: 'mechanism'
    });
    addAutoCollider(cabGroup, { name: 'col_control_cabinet', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (hasRoofDuct) {
        addAutoCollider(roofDuctGroup, { name: 'col_roof_duct', type: 'box', parentNode: animGroup, layer: 'mechanism' });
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