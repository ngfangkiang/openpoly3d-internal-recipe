// Asset: grinder_recycling_building | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (Twin Counter-Rotating Grinder Drums)
// Features: Concrete plinth, tapered crusher hall, recessed control booth, open shredder hopper, cyclone tower & 512px signage.

export const meta = {
    id: 'grinder_recycling_building',
    name: 'Grinder Recycling Building',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'building_exterior', 'pipe_ports', 'night_windows'],
    sceneTags: ['grinder', 'recycling', 'building', 'factory', 'industrial', 'crusher', 'machinery', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'eco_industrial', options: ['eco_industrial', 'hazard_foundry', 'civic_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildingWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.4, step: 0.2 },
        bladeTeeth: { type: 'number', group: 'proportion', default: 10, min: 8, max: 14, step: 2 },
        hasCycloneTower: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Eco Grinder Plant', values: { colorway: 'eco_industrial', accentColor: '', buildingWidth: 4.6, bladeTeeth: 10, hasCycloneTower: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Shredder Shed', values: { colorway: 'civic_steel', accentColor: '', buildingWidth: 4.0, bladeTeeth: 8, hasCycloneTower: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Foundry Grinder', values: { colorway: 'hazard_foundry', accentColor: '', buildingWidth: 5.4, bladeTeeth: 14, hasCycloneTower: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Plant', values: { colorway: 'eco_industrial', accentColor: '#00E5FF', buildingWidth: 4.8, bladeTeeth: 12, hasCycloneTower: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Low-Profile Mill', values: { colorway: 'hazard_foundry', accentColor: '#FF9E2C', buildingWidth: 5.0, bladeTeeth: 12, hasCycloneTower: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['industrial_conveyor_belt', 'scrap_metal_bale_stack', 'factory_forklift_loader', 'modular_pipe_manifold'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['eco_industrial', 'hazard_foundry', 'civic_steel'], 'eco_industrial');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildingWidth = clamp(options.buildingWidth, 4.0, 5.4, 4.6);
    const bladeTeeth = clampInt(options.bladeTeeth, 8, 14, 10);
    const hasCycloneTower = options.hasCycloneTower !== undefined ? Boolean(options.hasCycloneTower) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, buildingWidth, bladeTeeth, hasCycloneTower, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        eco_industrial: { wall: '#3B7A57', trim: '#E5A93B', iron: '#3A414A', steel: '#B8C4D0', concrete: '#7A828E', bale: '#C96A3B', glow: '#3FB950' },
        hazard_foundry: { wall: '#525964', trim: '#E89B2D', iron: '#2F343D', steel: '#C2CCD6', concrete: '#6F757E', bale: '#8E4B3A', glow: '#FF9E2C' },
        civic_steel: { wall: '#466885', trim: '#D4A24C', iron: '#363D47', steel: '#C6D2DC', concrete: '#828A94', bale: '#5C8A68', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.eco_industrial;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hallW = buildingWidth * S;
    const hallH = 3.15 * S;
    const hallD = 2.65 * S;
    const plinthH = 0.28 * S;
    const hallZ = -0.62 * S;
    const hopperW = Math.min(hallW * 0.66, 3.15 * S);
    const hopperH = 1.48 * S;
    const hopperD = 1.56 * S;
    const hopperZ = hallZ + hallD * 0.5 + hopperD * 0.48;
    const plinthW = hallW + 1.15 * S;
    const plinthD = hallD + hopperD + 1.05 * S;
    const plinthZ = (hallZ - hallD * 0.5 + hopperZ + hopperD * 0.5) * 0.5 + 0.08 * S;

    const L = strictLayout({
        S,
        plinthW, plinthH, plinthD, plinthZ,
        hallW, hallH, hallD, hallZ,
        wallBaseY: plinthH - 0.02 * S,
        hallTopY: plinthH - 0.02 * S + hallH,
        hopperW, hopperH, hopperD, hopperZ,
        hopperDrumY: plinthH + 0.86 * S,
        drumSpan: hopperW - 0.34 * S,
        rDrum: 0.33 * S,
        drumOffsetZ: 0.27 * S,
        rStack: 0.34 * S,
        rPort: 0.16 * S,
        hasCycloneTower
    });

    const matConcrete = makeMat('mat_grind_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matWall = makeMat('mat_grind_wall', 'primary_surface', { color: pal.wall, roughness: 0.48, metalness: 0.16, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_grind_trim', 'secondary_trim', { color: pal.trim, roughness: 0.42, metalness: 0.18 });
    const matIron = makeMat('mat_grind_iron', 'metal_hardware', { color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, microKind: 'panel_lines' });
    const matDrumSteel = makeMat('mat_grind_drum_steel', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x' });
    const matSteelStatic = makeMat('mat_grind_steel_static', 'metal_hardware', { color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matBale = makeMat('mat_grind_bale', 'cloth_accent', { color: pal.bale, roughness: 0.78, metalness: 0.04, microKind: 'woven_basket' });
    const matGlass = makeMat('mat_grind_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.12, metalness: 0.16, transparent: true, opacity: 0.62, depthWrite: false, side: THREE.FrontSide });
    const matGlow = makeMat('mat_grind_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.eco_industrial;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_grind_wall) matByName.mat_grind_wall.color.set(p.wall);
        if (matByName.mat_grind_trim) matByName.mat_grind_trim.color.set(p.trim);
        if (matByName.mat_grind_iron) matByName.mat_grind_iron.color.set(p.iron);
        if (matByName.mat_grind_bale) matByName.mat_grind_bale.color.set(p.bale);
        if (matByName.mat_grind_beacon) {
            matByName.mat_grind_beacon.color.set(g);
            setDayEmissive(matByName.mat_grind_beacon, g, 0.28);
            setNightEmissive(matByName.mat_grind_beacon, g, 1.55);
        }
    });

    const plinth = markNamedPart(makeMesh('grinder_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, 2.45), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, L.plinthZ);
    animGroup.add(plinth);

    const plinthApron = makeMesh('grinder_plinth_apron', makeRoundedBox(L.plinthW - 0.18 * S, 0.08 * S, L.plinthD - 0.18 * S, 0.03 * S, 1, 2.5), matIron);
    plinthApron.position.set(0, L.plinthH + 0.02 * S, L.plinthZ);
    animGroup.add(plinthApron);

    const bollardGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.06 * S], [0.08 * S, 0.08 * S], [0.075 * S, 0.44 * S], [0.05 * S, 0.48 * S], [0, 0.48 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bol = makeMesh(`grinder_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bollardGeo, matTrim);
            bol.position.set(sx * (L.plinthW * 0.5 - 0.28 * S), L.plinthH - 0.02 * S, L.plinthZ + sz * (L.plinthD * 0.5 - 0.28 * S));
            animGroup.add(bol);
        }
    }
    bollardGeo.dispose();

    const mainHall = markNamedPart(makeMesh('grinder_main_hall', bakeConvexEdgeHighlight(makeRoundedBox(L.hallW, L.hallH, L.hallD, 0.09 * S, 2, 2.45, 0.94)), matWall));
    mainHall.position.set(0, L.wallBaseY + L.hallH * 0.5, L.hallZ);
    animGroup.add(mainHall);

    const dadoBand = makeMesh('grinder_hall_dado', makeRoundedBox(L.hallW + 0.08 * S, 0.62 * S, L.hallD + 0.08 * S, 0.05 * S, 2, 2.5), matIron);
    dadoBand.position.set(0, L.wallBaseY + 0.31 * S, L.hallZ);
    animGroup.add(dadoBand);

    const trimBelt = makeMesh('grinder_hall_belt_trim', makeRoundedBox(L.hallW * 0.97 + 0.06 * S, 0.14 * S, L.hallD * 0.97 + 0.06 * S, 0.03 * S, 1, 2.5), matTrim);
    trimBelt.position.set(0, L.wallBaseY + L.hallH * 0.52, L.hallZ);
    animGroup.add(trimBelt);

    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, L.hallH + 0.06 * S, 0.28 * S, 0.04 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const col = makeMesh(`grinder_corner_column_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, colGeo, matIron);
            col.position.set(sx * (L.hallW * 0.47), L.wallBaseY + L.hallH * 0.5, L.hallZ + sz * (L.hallD * 0.47));
            animGroup.add(col);
        }
    }
    colGeo.dispose();

    const roofDeck = markNamedPart(makeMesh('grinder_roof_deck', makeRoundedBox(L.hallW + 0.18 * S, 0.24 * S, L.hallD + 0.18 * S, 0.06 * S, 2, 2.45), matIron));
    roofDeck.position.set(0, L.hallTopY + 0.06 * S, L.hallZ);
    animGroup.add(roofDeck);

    const monitorRoof = markNamedPart(makeMesh('grinder_roof_monitor', makeRoundedBox(L.hallW * 0.68, 0.54 * S, L.hallD * 0.52, 0.06 * S, 2, 2.45, 0.90), matWall));
    monitorRoof.position.set(-0.22 * S, L.hallTopY + 0.40 * S, L.hallZ - 0.12 * S);
    animGroup.add(monitorRoof);

    const monitorCap = makeMesh('grinder_monitor_cap', makeRoundedBox(L.hallW * 0.72, 0.12 * S, L.hallD * 0.58, 0.03 * S, 1, 2.5), matTrim);
    monitorCap.position.set(-0.22 * S, L.hallTopY + 0.68 * S, L.hallZ - 0.12 * S);
    animGroup.add(monitorCap);

    const skylightGeo = makeRoundedBox(L.hallW * 0.58, 0.24 * S, 0.08 * S, 0.02 * S, 1, 2.6);
    const skylightF = makeMesh('grinder_monitor_skylight_f', skylightGeo, matGlow, false);
    skylightF.position.set(-0.22 * S, L.hallTopY + 0.44 * S, L.hallZ - 0.12 * S + L.hallD * 0.26);
    const skylightB = makeMesh('grinder_monitor_skylight_b', skylightGeo, matGlow, false);
    skylightB.position.set(-0.22 * S, L.hallTopY + 0.44 * S, L.hallZ - 0.12 * S - L.hallD * 0.26);
    animGroup.add(skylightF, skylightB);
    skylightGeo.dispose();

    const hvacBox = makeMesh('grinder_roof_hvac', makeRoundedBox(0.86 * S, 0.42 * S, 0.68 * S, 0.04 * S, 1, 2.5), matSteelStatic);
    hvacBox.position.set(-L.hallW * 0.28, L.hallTopY + 0.36 * S, L.hallZ + L.hallD * 0.28);
    animGroup.add(hvacBox);

    const boothW = 1.62 * S;
    const boothH = 1.02 * S;
    const boothD = 0.68 * S;
    const boothY = L.wallBaseY + L.hallH * 0.74;
    const boothZ = L.hallZ + L.hallD * 0.5 + boothD * 0.34;
    const controlBooth = markNamedPart(makeMesh('grinder_control_booth', makeRecessedPanel(boothW, boothH, boothD, 0.12 * S, 0.24 * S, 0.03 * S), matIron));
    controlBooth.position.set(0, boothY, boothZ);
    animGroup.add(controlBooth);

    const boothGlass = makeMesh('grinder_booth_glass', makeRoundedBox(boothW - 0.26 * S, boothH - 0.26 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlass, false);
    boothGlass.position.set(0, boothY, boothZ + boothD * 0.5 - 0.09 * S);
    const boothConsoleGlow = makeMesh('grinder_booth_console', makeRoundedBox(boothW - 0.42 * S, 0.22 * S, 0.12 * S, 0.02 * S, 1, 2.6), matGlow, false);
    boothConsoleGlow.position.set(0, boothY - 0.22 * S, boothZ + boothD * 0.5 - 0.19 * S);
    animGroup.add(boothGlass, boothConsoleGlow);

    const fasciaBoard = markNamedPart(makeMesh('grinder_front_fascia', makeRoundedBox(L.hallW * 0.62, 0.56 * S, 0.16 * S, 0.03 * S, 1, 2.5), matIron));
    fasciaBoard.position.set(0, L.hallTopY + 0.16 * S, L.hallZ + L.hallD * 0.5 + 0.08 * S);
    animGroup.add(fasciaBoard);

    const matRecycleSign = makeCanvasDecal('mat_grinder_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20262E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(96, 56); ctx2d.lineTo(148, 146); ctx2d.lineTo(44, 146); ctx2d.closePath();
        ctx2d.lineWidth = 14;
        ctx2d.strokeStyle = glowHex;
        ctx2d.stroke();
        ctx2d.fillStyle = '#20262E';
        ctx2d.beginPath();
        ctx2d.arc(96, 114, 18, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('RECYCLE MILL', 176, h * 0.42, w - 200);
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('GRINDER UNIT 01', 176, h * 0.72, w - 200);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.12, dayEmissive: glowHex, dayEmissiveIntensity: 0.16, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('grinder_fascia_decal', fasciaBoard, matRecycleSign, [L.hallW * 0.56, 0.44 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    const hopperBed = markNamedPart(makeMesh('grinder_hopper_bed', makeRoundedBox(L.hopperW - 0.16 * S, 0.44 * S, L.hopperD - 0.12 * S, 0.04 * S, 1, 2.5), matIron));
    hopperBed.position.set(0, L.wallBaseY + 0.22 * S, L.hopperZ);
    animGroup.add(hopperBed);

    const cheekPts = [
        [-L.hopperD * 0.54, 0],
        [L.hopperD * 0.50, 0],
        [L.hopperD * 0.58, L.hopperH * 0.68],
        [L.hopperD * 0.46, L.hopperH],
        [-L.hopperD * 0.54, L.hopperH * 1.06]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.22 * S, 0.03 * S, { axis: 'x', cornerRadius: 0.04 * S, bevelSegments: 1 }));
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`grinder_hopper_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matWall));
        cheek.position.set(sgn * (L.hopperW * 0.5 - 0.06 * S), L.wallBaseY, L.hopperZ);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const frontLip = markNamedPart(makeMesh('grinder_hopper_front_lip', makeRoundedBox(L.hopperW + 0.08 * S, 0.88 * S, 0.24 * S, 0.04 * S, 2, 2.45), matTrim));
    frontLip.position.set(0, L.wallBaseY + 0.50 * S, L.hopperZ + L.hopperD * 0.48);
    frontLip.rotation.x = 0.24;
    animGroup.add(frontLip);

    const matHazard = makeCanvasDecal('mat_grinder_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E5A93B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E2229';
        for (let i = -h; i < w + h; i += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0); ctx2d.lineTo(i + 32, 0); ctx2d.lineTo(i - 18, h); ctx2d.lineTo(i - 50, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
    }, { width: 512, height: 128, roughness: 0.46, metalness: 0.08 });
    mountSurfaceDecal('grinder_hazard_stripe', frontLip, matHazard, [L.hopperW * 0.88, 0.22 * S], { face: '+z', offsetUV: [0, 0.16 * S], surfaceOffset: 0.008 * S, parent: animGroup });

    const hopperRimGeo = makeRoundedBox(0.24 * S, 0.12 * S, L.hopperD + 0.08 * S, 0.03 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const rim = makeMesh(`grinder_hopper_rim_${sgn > 0 ? 'l' : 'r'}`, hopperRimGeo, matTrim);
        rim.position.set(sgn * (L.hopperW * 0.5 - 0.06 * S), L.wallBaseY + L.hopperH + 0.04 * S, L.hopperZ);
        animGroup.add(rim);
    }
    hopperRimGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.hopperDrumY, L.hopperZ + L.drumOffsetZ], {
        role: 'grinder_roller_front', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 22, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.hopperDrumY, L.hopperZ - L.drumOffsetZ], {
        role: 'grinder_roller_rear', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: -22, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const shaftGeo = makeLatheProfile([
        [0, -L.drumSpan * 0.54], [0.13 * S, -L.drumSpan * 0.54],
        [0.13 * S, L.drumSpan * 0.54], [0, L.drumSpan * 0.54]
    ], 12);
    shaftGeo.rotateZ(-Math.PI * 0.5);
    const bladeDiskGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(bladeTeeth, L.rDrum, L.rDrum * 0.66, 0.46), 0.13 * S, 0.015 * S, { axis: 'x', bevelSegments: 1 }));
    const diskCount = 5;
    for (const [drumIdx, pivotNode, phaseOffset] of [[1, rotorPivot, 0], [2, gearPivot, Math.PI / bladeTeeth]]) {
        pivotNode.add(makeMesh(`grinder_shaft_${drumIdx}`, shaftGeo, matDrumSteel));
        for (let d = 0; d < diskCount; d++) {
            const frac = (d / (diskCount - 1)) - 0.5;
            const disk = makeMesh(`grinder_blade_disk_${drumIdx}_${d + 1}`, bladeDiskGeo, matDrumSteel);
            disk.position.set(frac * (L.drumSpan * 0.80), 0, 0);
            disk.rotation.x = phaseOffset + d * (Math.PI / bladeTeeth);
            pivotNode.add(disk);
        }
    }
    shaftGeo.dispose();
    bladeDiskGeo.dispose();

    const gearboxX = L.hopperW * 0.5 + 0.16 * S;
    const gearbox = markNamedPart(makeMesh('grinder_drive_gearbox', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.78 * S, 1.06 * S, 0.05 * S, 2, 2.5)), matIron));
    gearbox.position.set(gearboxX, L.hopperDrumY, L.hopperZ);
    animGroup.add(gearbox);

    const dialPodGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.16 * S, 0.08 * S], [0.14 * S, 0.10 * S], [0, 0.10 * S]], 14);
    dialPodGeo.rotateZ(-Math.PI * 0.5);
    const dialPod = makeMesh('grinder_pressure_dial_pod', dialPodGeo, matSteelStatic);
    dialPod.position.set(gearboxX + 0.16 * S, L.hopperDrumY + 0.16 * S, L.hopperZ + 0.24 * S);
    animGroup.add(dialPod);
    dialPodGeo.dispose();

    const matGauge = makeCanvasDecal('mat_grinder_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.78, h * 0.30); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('grinder_pressure_gauge', dialPod, matGauge, [0.24 * S, 0.24 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup });

    const chuteX = -L.hallW * 0.5 - 0.18 * S;
    const chute = markNamedPart(makeMesh('grinder_discharge_chute', makeRoundedBox(0.68 * S, 0.66 * S, 0.96 * S, 0.04 * S, 1, 2.5), matIron));
    chute.position.set(chuteX, L.wallBaseY + 0.72 * S, L.hallZ + 0.28 * S);
    chute.rotation.z = 0.24;
    animGroup.add(chute);

    const baleGeo = makeRoundedBox(0.46 * S, 0.38 * S, 0.46 * S, 0.04 * S, 1, 2.45);
    for (const [bi, bx, bz, ry] of [[1, -L.hallW * 0.5 - 0.24 * S, L.hallZ + 0.34 * S, 0.12], [2, -L.hallW * 0.5 - 0.26 * S, L.hallZ - 0.24 * S, -0.18]]) {
        const bale = makeMesh(`grinder_recycled_bale_${bi}`, baleGeo, matBale);
        bale.position.set(bx, L.plinthH + 0.19 * S, bz);
        bale.rotation.y = ry;
        animGroup.add(bale);
    }
    baleGeo.dispose();

    const rearDoor = markNamedPart(makeMesh('grinder_rear_service_hatch', makeRecessedPanel(1.18 * S, 1.82 * S, 0.24 * S, 0.11 * S, 0.16 * S, 0.025 * S), matIron));
    rearDoor.position.set(-0.55 * S, L.wallBaseY + 0.92 * S, L.hallZ - L.hallD * 0.5 - 0.04 * S);
    rearDoor.rotation.y = Math.PI;
    animGroup.add(rearDoor);

    const finGeo = makeRoundedBox(1.18 * S, 0.08 * S, 0.20 * S, 0.02 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`grinder_rear_radiator_fin_${f + 1}`, finGeo, matSteelStatic);
        fin.position.set(0.88 * S, L.wallBaseY + 1.05 * S + f * 0.28 * S, L.hallZ - L.hallD * 0.5 - 0.08 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const portFlangeGeo = makeLatheProfile([
        [0, 0], [L.rPort * 1.45, 0], [L.rPort * 1.45, 0.06 * S],
        [L.rPort, 0.06 * S], [L.rPort, 0.26 * S], [L.rPort * 1.32, 0.26 * S],
        [L.rPort * 1.32, 0.32 * S], [0, 0.32 * S]
    ], 14);
    const portA = markNamedPart(makeMesh('grinder_pipe_port_a', portFlangeGeo, matSteelStatic));
    portA.rotation.x = -Math.PI * 0.5;
    portA.position.set(0.88 * S, L.wallBaseY + 0.68 * S, L.hallZ - L.hallD * 0.5);
    const portB = markNamedPart(makeMesh('grinder_pipe_port_b', portFlangeGeo, matSteelStatic));
    portB.rotation.z = -Math.PI * 0.5;
    portB.position.set(L.hallW * 0.5, L.wallBaseY + 1.18 * S, L.hallZ + 0.36 * S);
    animGroup.add(portA, portB);
    portFlangeGeo.dispose();

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.13 * S, 0.07 * S], [0.09 * S, 0.11 * S], [0, 0.11 * S]], 10);
    const beaconLensGeo = new THREE.SphereGeometry(0.10 * S, 10, 8);
    for (const sgn of [-1, 1]) {
        const bx = sgn * (L.hopperW * 0.5 - 0.06 * S);
        const by = L.wallBaseY + L.hopperH + 0.10 * S;
        const bz = L.hopperZ + L.hopperD * 0.34;
        const bBase = makeMesh(`grinder_hopper_beacon_base_${sgn > 0 ? 'l' : 'r'}`, beaconBaseGeo, matIron);
        bBase.position.set(bx, by, bz);
        const bLens = makeMesh(`grinder_hopper_beacon_${sgn > 0 ? 'l' : 'r'}`, beaconLensGeo, matGlow, false);
        bLens.position.set(bx, by + 0.13 * S, bz);
        animGroup.add(bBase, bLens);
    }
    beaconBaseGeo.dispose();
    beaconLensGeo.dispose();

    if (L.hasCycloneTower) {
        const cycX = L.hallW * 0.34;
        const cycZ = L.hallZ - L.hallD * 0.18;
        const cycBaseY = L.hallTopY + 0.14 * S;

        const cycloneGeo = makeLatheProfile([
            [0, 0], [0.18 * S, 0], [0.18 * S, 0.24 * S],
            [L.rStack * 1.48, 0.92 * S], [L.rStack * 1.48, 1.78 * S],
            [L.rStack * 1.60, 1.84 * S], [L.rStack * 1.60, 1.94 * S],
            [L.rStack * 0.86, 1.98 * S], [L.rStack * 0.86, 3.05 * S],
            [L.rStack * 1.04, 3.10 * S], [L.rStack * 1.04, 3.22 * S],
            [0, 3.22 * S]
        ], 16);
        const cycloneTower = markNamedPart(makeMesh('grinder_cyclone_tower', cycloneGeo, matSteelStatic));
        cycloneTower.position.set(cycX, cycBaseY, cycZ);
        animGroup.add(cycloneTower);
        cycloneGeo.dispose();

        const stackCollar = makeMesh('grinder_cyclone_collar', makeRoundedBox(L.rStack * 3.3, 0.18 * S, L.rStack * 3.3, 0.04 * S, 1, 2.5), matTrim);
        stackCollar.position.set(cycX, cycBaseY + 1.36 * S, cycZ);
        animGroup.add(stackCollar);

        const stackBeacon = makeMesh('grinder_tower_beacon', new THREE.SphereGeometry(0.14 * S, 10, 8), matGlow, false);
        stackBeacon.position.set(cycX, cycBaseY + 3.32 * S, cycZ);
        animGroup.add(stackBeacon);

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `grinder_cyclone_brace_${sgn > 0 ? 'f' : 'b'}`,
                [cycX - 0.42 * S, cycBaseY + 0.02 * S, cycZ + sgn * 0.48 * S],
                [cycX - 0.14 * S, cycBaseY + 1.34 * S, cycZ + sgn * 0.22 * S],
                0.055 * S, matIron, { parent: animGroup, embed: 0.04 * S }
            );
        }

        const ductPts = [
            [cycX - L.rStack * 1.25, cycBaseY + 1.56 * S, cycZ],
            [cycX - L.rStack * 2.25, cycBaseY + 1.48 * S, cycZ],
            [cycX - L.rStack * 2.55, cycBaseY + 0.92 * S, cycZ],
            [cycX - L.rStack * 2.55, cycBaseY + 0.12 * S, cycZ]
        ];
        const ductMesh = markNamedPart(makeMesh('grinder_intake_duct', makeTaperedTube(ductPts, 0.19 * S, 16, 10, { capEnds: true }), matIron));
        animGroup.add(ductMesh);
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthZ + L.plinthD * 0.5 + 0.15 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('roof_mount', animGroup, [-0.22 * S, L.hallTopY + 0.78 * S, L.hallZ - 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('port_a', animGroup, [0.88 * S, L.wallBaseY + 0.68 * S, L.hallZ - L.hallD * 0.5 - 0.34 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.hallW * 0.5 + 0.34 * S, L.wallBaseY + 1.18 * S, L.hallZ + 0.36 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinth, mainHall, roofDeck], { name: 'col_grinder_building', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([hopperBed, frontLip, gearbox], { name: 'col_grinder_hopper', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}