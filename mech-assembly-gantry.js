// Asset: mech_assembly_gantry | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy industrial mech bay gantry with overhead winch rotor, swivel grapple,
// articulated hydraulic welding arms, service catwalk, and diagnostic telemetry decals.

export const meta = {
    id: 'mech_assembly_gantry',
    name: 'Mech Assembly Gantry',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'hoist_crane'],
    sceneTags: ['mech', 'gantry', 'crane', 'factory', 'hangar', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'factory_steel', 'mecha_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gantrySpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasWeldingArms: { type: 'boolean', group: 'structure', default: true },
        hasCatwalk: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Yellow Hangar Bay',
            values: { colorway: 'hazard_yellow', accentColor: '', gantrySpan: 1.0, hasWeldingArms: true, hasCatwalk: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Frame Hoist',
            values: { colorway: 'factory_steel', accentColor: '', gantrySpan: 0.85, hasWeldingArms: false, hasCatwalk: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Titan Bay',
            values: { colorway: 'mecha_cobalt', accentColor: '', gantrySpan: 1.2, hasWeldingArms: true, hasCatwalk: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shift Active Bay',
            values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', gantrySpan: 1.05, hasWeldingArms: true, hasCatwalk: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open-Top Welder Rig',
            values: { colorway: 'factory_steel', accentColor: '#FF9E2C', gantrySpan: 1.1, hasWeldingArms: true, hasCatwalk: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['hydraulic_welding_arm', 'mech_reactor_core_cradle', 'heavy_hangar_blast_door', 'industrial_parts_conveyor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeStrutBetween, makeTaperedTube,
        buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'factory_steel', 'mecha_cobalt'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gantrySpan = clamp(options.gantrySpan, 0.85, 1.2, 1.0);
    const hasWeldingArms = options.hasWeldingArms !== undefined ? Boolean(options.hasWeldingArms) : true;
    const hasCatwalk = options.hasCatwalk !== undefined ? Boolean(options.hasCatwalk) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, gantrySpan, hasWeldingArms, hasCatwalk, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        hazard_yellow: { frame: '#D99B26', iron: '#343B46', steel: '#BCC8D4', brass: '#D4A24C', base: '#2A2E36', rubber: '#1F232A', glow: '#FF9E2C', plasma: '#00E5FF' },
        factory_steel: { frame: '#5B6777', iron: '#2F3640', steel: '#CAD4DE', brass: '#C79B4B', base: '#252932', rubber: '#1C2026', glow: '#FF9E2C', plasma: '#FF3B6B' },
        mecha_cobalt: { frame: '#2F6FD6', iron: '#2B3342', steel: '#C4D2E0', brass: '#D4A24C', base: '#232833', rubber: '#1B1F28', glow: '#00E5FF', plasma: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);
    const plasmaHex = resolveHex(accentColor, pal.plasma);

    const L = strictLayout({
        S,
        gantrySpan,
        baseW: 3.50 * gantrySpan * S,
        baseH: 0.20 * S,
        baseD: 2.04 * S,
        halfSpan: 1.42 * gantrySpan * S,
        pillarW: 0.36 * S,
        pillarD: 0.44 * S,
        pillarH: 3.18 * S,
        bridgeY: 3.38 * S,
        bridgeW: (2.84 * gantrySpan + 0.50) * S,
        girderH: 0.34 * S,
        girderD: 0.18 * S,
        girderZ: 0.25 * S,
        trolleyY: 3.74 * S,
        rDrum: 0.15 * S,
        rGear: 0.25 * S,
        swivelY: 2.74 * S,
        armMountY: 1.94 * S,
        upperArmLen: 0.62 * S,
        forearmLen: 0.50 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matFrame = makeMat('mat_gantry_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.44, metalness: 0.32, hdrMetalness: 0.62, microKind: 'panel_lines'
    });
    const matIron = makeMat('mat_gantry_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matSteel = makeMat('mat_gantry_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGear = makeMat('mat_gantry_gear', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matDrum = makeMat('mat_gantry_drum', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matSwivel = makeMat('mat_gantry_swivel', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matBase = makeMat('mat_gantry_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04
    });
    const matRubber = makeMat('mat_gantry_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_gantry_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matPlasma = makeMat('mat_gantry_plasma', 'emissive_core', {
        color: plasmaHex, roughness: 0.10, metalness: 0.08,
        emissive: plasmaHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: plasmaHex, dayEmissiveIntensity: 0.45,
        nightEmissive: plasmaHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        const pl = rHex(applied.accentColor, p.plasma);
        if (matByName.mat_gantry_frame) matByName.mat_gantry_frame.color.set(p.frame);
        if (matByName.mat_gantry_iron) matByName.mat_gantry_iron.color.set(p.iron);
        if (matByName.mat_gantry_steel) matByName.mat_gantry_steel.color.set(p.steel);
        if (matByName.mat_gantry_gear) matByName.mat_gantry_gear.color.set(p.brass);
        if (matByName.mat_gantry_swivel) matByName.mat_gantry_swivel.color.set(p.brass);
        if (matByName.mat_gantry_beacon) {
            matByName.mat_gantry_beacon.color.set(g);
            setDayEmissive(matByName.mat_gantry_beacon, g, 0.35);
            setNightEmissive(matByName.mat_gantry_beacon, g, 1.55);
        }
        if (matByName.mat_gantry_plasma) {
            matByName.mat_gantry_plasma.color.set(pl);
            setDayEmissive(matByName.mat_gantry_plasma, pl, 0.45);
            setNightEmissive(matByName.mat_gantry_plasma, pl, 1.65);
        }
    });

    // ---- 1. Mech Bay Base Plinth, Floor Rails & Anchor Pads ----
    const baseGroup = makeGroup('gantry_base_group');
    animGroup.add(baseGroup);

    const baseSlab = markNamedPart(makeMesh(
        'gantry_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, L.smooth)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    baseGroup.add(baseSlab);

    const bayPadW = L.halfSpan * 1.48;
    const bayPad = markNamedPart(makeMesh(
        'gantry_mech_pad',
        makeRecessedPanel(bayPadW, 0.055 * S, L.baseD * 0.70, 0.09 * S, 0.025 * S, 0.012 * S, { upAxis: '+y' }),
        matIron
    ));
    bayPad.position.set(0, L.baseH + 0.018 * S, 0);
    baseGroup.add(bayPad);

    const railGeo = makeRoundedBox(L.baseW - 0.24 * S, 0.042 * S, 0.075 * S, 0.010 * S, 2, 2.5);
    for (const sz of [-1, 1]) {
        const rail = makeMesh(`gantry_floor_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matSteel);
        rail.position.set(0, L.baseH + 0.016 * S, sz * (L.baseD * 0.41));
        baseGroup.add(rail);

        const curb = makeMesh(
            `gantry_hazard_curb_${sz > 0 ? 'f' : 'b'}`,
            makeRoundedBox(bayPadW * 0.84, 0.048 * S, 0.08 * S, 0.014 * S, 2, 2.4),
            matFrame
        );
        curb.position.set(0, L.baseH + 0.022 * S, sz * (L.baseD * 0.475));
        baseGroup.add(curb);
    }
    railGeo.dispose();

    const footPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.06 * S, 0.72 * S, 0.016 * S, 2, 2.5));
    const boltGeo = makeRoundedBox(0.058 * S, 0.038 * S, 0.058 * S, 0.010 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const foot = makeMesh(`gantry_foot_plate_${tag}`, footPlateGeo, matIron);
        foot.position.set(sx * L.halfSpan, L.baseH + 0.022 * S, 0);
        baseGroup.add(foot);
        for (const bx of [-1, 1]) {
            for (const bz of [-1, 1]) {
                const bolt = makeMesh(`gantry_anchor_bolt_${tag}_${bx > 0 ? 'i' : 'o'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
                bolt.position.set(sx * L.halfSpan + bx * 0.21 * S, L.baseH + 0.056 * S, bz * 0.27 * S);
                baseGroup.add(bolt);
            }
        }
    }
    footPlateGeo.dispose();
    boltGeo.dispose();

    // ---- 2. Twin A-Frame Structural Pillars ----
    const pillarGroups = { l: makeGroup('gantry_pillar_l_group'), r: makeGroup('gantry_pillar_r_group') };
    animGroup.add(pillarGroups.l, pillarGroups.r);

    const pillarColGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.034 * S, 2, L.smooth, 0.86));
    const collarGeo = makeRoundedBox(L.pillarW + 0.06 * S, 0.14 * S, L.pillarD + 0.06 * S, 0.018 * S, 2, 2.5);
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.10 * S, 0.22 * S, L.girderZ * 2 + L.girderD + 0.14 * S, 0.024 * S, 2, 2.4));

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const pGrp = pillarGroups[tag];
        const px = sx * L.halfSpan;

        const col = markNamedPart(makeMesh(`gantry_pillar_${tag}`, pillarColGeo, matFrame));
        col.position.set(px, L.baseH + L.pillarH * 0.5 - 0.02 * S, 0);
        pGrp.add(col);

        const collar = makeMesh(`gantry_pillar_collar_${tag}`, collarGeo, matIron);
        collar.position.set(px, L.baseH + L.pillarH * 0.48, 0);
        pGrp.add(collar);

        const saddle = makeMesh(`gantry_top_saddle_${tag}`, saddleGeo, matIron);
        saddle.position.set(px, L.bridgeY - 0.04 * S, 0);
        pGrp.add(saddle);

        const panelFace = sx > 0 ? '+x' : '-x';
        const sideBay = makeMesh(
            `gantry_side_panel_${tag}`,
            makeRecessedPanel(0.07 * S, 0.72 * S, 0.30 * S, 0.045 * S, 0.032 * S, 0.010 * S, { upAxis: panelFace }),
            matIron
        );
        sideBay.position.set(px + sx * (L.pillarW * 0.46), L.baseH + 0.88 * S, 0);
        pGrp.add(sideBay);

        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `gantry_buttress_${tag}_${sz > 0 ? 'f' : 'b'}`,
                [px, L.baseH + 0.05 * S, sz * (L.baseD * 0.38)],
                [px, L.baseH + 1.28 * S, sz * (L.pillarD * 0.36)],
                [0.068 * S, 0.056 * S],
                matIron,
                { embed: 0.03 * S, radialSeg: 8, parent: pGrp }
            );
        }
    }
    pillarColGeo.dispose();
    collarGeo.dispose();
    saddleGeo.dispose();

    // ---- 3. Overhead Twin Box-Girder Bridge & Hazard Stencil Decal ----
    const bridgeGroup = makeGroup('gantry_bridge_group');
    animGroup.add(bridgeGroup);

    const girderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, L.girderH, L.girderD, 0.026 * S, 2, L.smooth));
    const frontGirder = markNamedPart(makeMesh('gantry_girder_front', girderGeo, matFrame));
    frontGirder.position.set(0, L.bridgeY + 0.16 * S, L.girderZ);
    const rearGirder = markNamedPart(makeMesh('gantry_girder_rear', girderGeo, matFrame));
    rearGirder.position.set(0, L.bridgeY + 0.16 * S, -L.girderZ);
    bridgeGroup.add(frontGirder, rearGirder);
    girderGeo.dispose();

    const matBanner = makeCanvasDecal('mat_gantry_banner', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2B705';
        const stripeW = 32;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + stripeW, 0);
            ctx2d.lineTo(x + stripeW - h * 0.65, h);
            ctx2d.lineTo(x - h * 0.65, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(w * 0.18, h * 0.14, w * 0.64, h * 0.72);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(w * 0.18, h * 0.14, w * 0.64, h * 0.72);
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BAY-04 // MECH GANTRY', w * 0.5, h * 0.52, w * 0.58);
    }, { width: 512, height: 128, transparent: false, roughness: 0.48, metalness: 0.12 });
    mountSurfaceDecal('gantry_front_stencil', frontGirder, matBanner, [1.56 * S, 0.22 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: bridgeGroup
    });

    const braceGeo = makeRoundedBox(0.14 * S, 0.18 * S, L.girderZ * 2 + 0.04 * S, 0.016 * S, 2, 2.5);
    for (const bx of [-0.95 * gantrySpan, 0.95 * gantrySpan]) {
        const brace = makeMesh(`gantry_bridge_brace_${bx > 0 ? 'l' : 'r'}`, braceGeo, matIron);
        brace.position.set(bx * S, L.bridgeY + 0.16 * S, 0);
        bridgeGroup.add(brace);
    }
    braceGeo.dispose();

    const topRailGeo = makeRoundedBox(L.bridgeW - 0.20 * S, 0.048 * S, 0.068 * S, 0.010 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const tRail = makeMesh(`gantry_trolley_rail_${sz > 0 ? 'f' : 'b'}`, topRailGeo, matSteel);
        tRail.position.set(0, L.bridgeY + 0.345 * S, sz * L.girderZ);
        bridgeGroup.add(tRail);
    }
    topRailGeo.dispose();

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.075 * S, 0.04 * S], [0.056 * S, 0.065 * S], [0, 0.065 * S]], 12);
    const beaconDomeGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.056 * S, 0.065 * S], [0.036 * S, 0.095 * S], [0, 0.105 * S]], 12);
    for (const sx of [-1, 1]) {
        const bTag = sx > 0 ? 'l' : 'r';
        const bBase = makeMesh(`gantry_beacon_base_${bTag}`, beaconBaseGeo, matIron);
        bBase.position.set(sx * (L.halfSpan + 0.08 * S), L.bridgeY + 0.32 * S, L.girderZ);
        const bDome = makeMesh(`gantry_beacon_dome_${bTag}`, beaconDomeGeo, matGlow, false);
        bDome.position.set(sx * (L.halfSpan + 0.08 * S), L.bridgeY + 0.38 * S, L.girderZ);
        bridgeGroup.add(bBase, bDome);
    }
    beaconBaseGeo.dispose();
    beaconDomeGeo.dispose();

    // ---- 4. Overhead Hoist Trolley, Rotary Winch Drum & Swivel Grapple ----
    const trolleyBody = markNamedPart(makeMesh(
        'gantry_hoist_trolley',
        bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.22 * S, 0.72 * S, 0.028 * S, 2, L.smooth)),
        matIron
    ));
    trolleyBody.position.set(0, L.trolleyY, 0);
    bridgeGroup.add(trolleyBody);

    const motorBox = makeMesh(
        'gantry_hoist_motor',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.26 * S, 0.34 * S, 0.028 * S, 2, 2.4)),
        matFrame
    );
    motorBox.position.set(0.38 * S, L.trolleyY + 0.18 * S, 0);
    bridgeGroup.add(motorBox);

    const finGeo = makeRoundedBox(0.03 * S, 0.20 * S, 0.36 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`gantry_motor_fin_${f + 1}`, finGeo, matSteel);
        fin.position.set(0.28 * S + f * 0.095 * S, L.trolleyY + 0.20 * S, 0);
        bridgeGroup.add(fin);
    }
    finGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [-0.06 * S, L.trolleyY + 0.20 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const drumGeo = makeLatheProfile([
        [0, -0.26 * S], [L.rDrum * 1.24, -0.26 * S], [L.rDrum * 1.24, -0.21 * S],
        [L.rDrum, -0.21 * S], [L.rDrum, 0.21 * S],
        [L.rDrum * 1.24, 0.21 * S], [L.rDrum * 1.24, 0.26 * S], [0, 0.26 * S]
    ], 16);
    drumGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('gantry_winch_drum', drumGeo, matDrum)));
    drumGeo.dispose();

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `gantry_hoist_cable_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.14 * S, L.trolleyY - 0.06 * S, 0],
            [sx * 0.14 * S, L.swivelY + 0.12 * S, 0],
            0.022 * S,
            matSteel,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
    }

    const swivelCollar = makeMesh(
        'gantry_swivel_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.14 * S, 0.24 * S, 0.022 * S, 2, 2.4)),
        matIron
    );
    swivelCollar.position.set(0, L.swivelY + 0.10 * S, 0);
    animGroup.add(swivelCollar);

    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.swivelY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const swivelHubGeo = makeLatheProfile([
        [0, -0.06 * S], [0.14 * S, -0.06 * S], [0.14 * S, 0.06 * S], [0.09 * S, 0.09 * S], [0, 0.09 * S]
    ], 14);
    turretYawPivot.add(makeMesh('gantry_swivel_hub', swivelHubGeo, matSwivel));
    swivelHubGeo.dispose();

    const yokeBar = markNamedPart(makeMesh(
        'gantry_grapple_yoke',
        bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.11 * S, 0.16 * S, 0.020 * S, 2, 2.4)),
        matFrame
    ));
    yokeBar.position.set(0, -0.10 * S, 0);
    turretYawPivot.add(yokeBar);

    const clawPts = [[-0.04 * S, 0], [0.06 * S, 0], [0.08 * S, -0.22 * S], [-0.03 * S, -0.34 * S], [-0.10 * S, -0.28 * S], [-0.02 * S, -0.18 * S]];
    const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clawPts, 0.10 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
    for (const sx of [-1, 1]) {
        const claw = makeMesh(`gantry_grapple_claw_${sx > 0 ? 'l' : 'r'}`, clawGeo, matSteel);
        claw.position.set(sx * 0.30 * S, -0.12 * S, 0);
        if (sx < 0) claw.rotation.y = Math.PI;
        turretYawPivot.add(claw);
    }
    clawGeo.dispose();

    // ---- 5. Right-Pillar Winch Drive Gear (Rotary Z) & Left-Pillar Hydraulic Power Pack ----
    const driveBox = makeMesh(
        'gantry_drive_gearbox',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.44 * S, 0.24 * S, 0.024 * S, 2, 2.4)),
        matIron
    );
    driveBox.position.set(-L.halfSpan, L.baseH + 1.38 * S, L.pillarD * 0.5 + 0.08 * S);
    animGroup.add(driveBox);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [-L.halfSpan, L.baseH + 1.38 * S, L.pillarD * 0.5 + 0.25 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.08 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('gantry_drive_gear', cogGeo, matGear)));
    cogGeo.dispose();
    const gearHubGeo = makeLatheProfile([[0, -0.06 * S], [0.09 * S, -0.06 * S], [0.09 * S, 0.06 * S], [0, 0.06 * S]], 12);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('gantry_drive_gear_hub', gearHubGeo, matIron));
    gearHubGeo.dispose();

    const hydroPack = markNamedPart(makeMesh(
        'gantry_hydraulic_pack',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.76 * S, 0.34 * S, 0.028 * S, 2, 2.4)),
        matIron
    ));
    hydroPack.position.set(L.halfSpan, L.baseH + 0.72 * S, -(L.pillarD * 0.5 + 0.14 * S));
    animGroup.add(hydroPack);

    const flangeGeo = makeLatheProfile([[0.055 * S, 0], [0.105 * S, 0], [0.105 * S, 0.032 * S], [0.082 * S, 0.032 * S], [0.082 * S, 0.14 * S], [0.055 * S, 0.14 * S]], 12);
    for (const szOff of [-0.14 * S, 0.14 * S]) {
        const fTag = szOff > 0 ? 'a' : 'b';
        const flange = makeMesh(`gantry_pipe_port_${fTag}`, flangeGeo, matSteel);
        flange.rotation.z = -Math.PI * 0.5;
        flange.position.set(L.halfSpan + 0.22 * S, L.baseH + 0.68 * S + szOff, -(L.pillarD * 0.5 + 0.14 * S));
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    const gaugeCapGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.035 * S], [0.082 * S, 0.042 * S], [0, 0.042 * S]], 16);
    gaugeCapGeo.rotateX(-Math.PI * 0.5);
    const gaugeBody = makeMesh('gantry_pressure_gauge_body', gaugeCapGeo, matSteel);
    gaugeBody.position.set(L.halfSpan, L.baseH + 0.92 * S, -(L.pillarD * 0.5 + 0.30 * S));
    animGroup.add(gaugeBody);
    gaugeCapGeo.dispose();

    const matGauge = makeCanvasDecal('mat_gantry_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, -Math.PI * 0.15, Math.PI * 0.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('gantry_pressure_gauge_dial', gaugeBody, matGauge, [0.145 * S, 0.145 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const conduitGeo = makeTaperedTube([
        [L.halfSpan - 0.06 * S, L.baseH + 1.06 * S, -(L.pillarD * 0.5 + 0.10 * S)],
        [L.halfSpan - 0.10 * S, L.baseH + 1.85 * S, -(L.pillarD * 0.5 + 0.18 * S)],
        [L.halfSpan - 0.06 * S, L.bridgeY - 0.08 * S, -L.girderZ]
    ], 0.036 * S, 14, 8);
    animGroup.add(makeMesh('gantry_power_conduit', conduitGeo, matRubber));
    conduitGeo.dispose();

    // ---- 6. Conditional Articulated Robotic Welding Arms (Nested Parent -> Child + Telescoping Pistons) ----
    if (hasWeldingArms) {
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.28 * S, 0.24 * S, 0.018 * S, 2, 2.4));
        const jointDrumGeo = makeLatheProfile([[0, -0.095 * S], [0.095 * S, -0.095 * S], [0.095 * S, 0.095 * S], [0, 0.095 * S]], 12);
        jointDrumGeo.rotateX(Math.PI * 0.5);
        const upperBoomGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.upperArmLen, 0.13 * S, 0.14 * S, 0.020 * S, 2, 2.4));
        const forearmGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.forearmLen, 0.105 * S, 0.115 * S, 0.018 * S, 2, 2.4));
        const torchBodyGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.056 * S, 0.11 * S], [0.036 * S, 0.17 * S], [0, 0.17 * S]], 12);
        const torchTipGeo = makeLatheProfile([[0, 0], [0.030 * S, 0], [0.016 * S, 0.075 * S], [0, 0.082 * S]], 10);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const mountX = sx * (L.halfSpan - L.pillarW * 0.46);
            const mountZ = 0.10 * S;

            const mBracket = makeMesh(`welder_mount_${tag}`, bracketGeo, matIron);
            mBracket.position.set(mountX, L.armMountY, mountZ);
            animGroup.add(mBracket);

            const armPivot = markNamedPart(mountPivotAtLocal(`arm_${tag}_pivot`, animGroup, [mountX - sx * 0.06 * S, L.armMountY, mountZ], {
                role: 'robotic_shoulder', order: 'XYZ', axes: ['z'],
                limitsDeg: { z: [-40, 40] }
            }));
            const armOffset = makeOffsetGroup(armPivot, `arm_${tag}_offset`, { rot: [0, 0, sx * 0.16] });

            armOffset.add(makeMesh(`welder_shoulder_drum_${tag}`, jointDrumGeo, matSteel));
            const uBoom = makeMesh(`welder_upper_boom_${tag}`, upperBoomGeo, matFrame);
            uBoom.position.set(-sx * L.upperArmLen * 0.5, 0, 0);
            armOffset.add(uBoom);

            const elbowPivot = markNamedPart(mountPivotAtLocal(`arm_${tag}_elbow_pivot`, armOffset, [-sx * L.upperArmLen, 0, 0], {
                role: 'robotic_elbow', order: 'XYZ', axes: ['z'],
                limitsDeg: { z: [-65, 65] }
            }));
            const elbowOffset = makeOffsetGroup(elbowPivot, `arm_${tag}_elbow_offset`, { rot: [0, 0, -sx * 0.34] });

            elbowOffset.add(makeMesh(`welder_elbow_drum_${tag}`, jointDrumGeo, matIron));
            const fBoom = makeMesh(`welder_forearm_${tag}`, forearmGeo, matIron);
            fBoom.position.set(-sx * L.forearmLen * 0.5, 0, 0);
            elbowOffset.add(fBoom);

            const torch = makeMesh(`welder_torch_${tag}`, torchBodyGeo, matSteel);
            torch.rotation.z = sx * Math.PI * 0.5;
            torch.position.set(-sx * L.forearmLen, 0, 0);
            elbowOffset.add(torch);

            const plasmaTip = makeMesh(`welder_plasma_tip_${tag}`, torchTipGeo, matPlasma, false);
            plasmaTip.rotation.z = sx * Math.PI * 0.5;
            plasmaTip.position.set(-sx * (L.forearmLen + 0.155 * S), 0, 0);
            elbowOffset.add(plasmaTip);

            buildTelescopingPiston(
                `welder_piston_${tag}`,
                animGroup,
                [mountX - sx * 0.02 * S, L.armMountY - 0.44 * S, mountZ],
                armOffset,
                [-sx * (L.upperArmLen * 0.54), -0.055 * S, 0],
                [0.042 * S, 0.024 * S],
                { cylinder: matIron, rod: matSteel },
                { embed: 0.02 * S, maxStrokeRatio: 0.55 }
            );
        }

        bracketGeo.dispose();
        jointDrumGeo.dispose();
        upperBoomGeo.dispose();
        forearmGeo.dispose();
        torchBodyGeo.dispose();
        torchTipGeo.dispose();
    }

    // ---- 7. Conditional Rear Service Catwalk, Asymmetric Ladder & Telemetry Console ----
    if (hasCatwalk) {
        const catW = L.bridgeW - 0.24 * S;
        const catY = L.bridgeY - 0.08 * S;
        const catZ = -0.66 * S;
        const catD = 0.52 * S;

        const catDeck = markNamedPart(makeMesh(
            'gantry_catwalk_deck',
            bakeConvexEdgeHighlight(makeRoundedBox(catW, 0.07 * S, catD, 0.014 * S, 2, 2.4)),
            matIron
        ));
        catDeck.position.set(0, catY, catZ);
        bridgeGroup.add(catDeck);

        for (const bx of [-0.95 * gantrySpan, 0, 0.95 * gantrySpan]) {
            makeStrutBetween(
                `gantry_catwalk_strut_${bx === 0 ? 'c' : bx > 0 ? 'l' : 'r'}`,
                [bx * S, L.bridgeY - 0.34 * S, -L.girderZ],
                [bx * S, catY - 0.01 * S, catZ - catD * 0.36],
                0.032 * S,
                matIron,
                { embed: 0.02 * S, radialSeg: 8, parent: bridgeGroup }
            );
        }

        const railHGeo = makeRoundedBox(catW - 0.04 * S, 0.032 * S, 0.032 * S, 0.008 * S, 1, 2.5);
        for (const ry of [0.46 * S, 0.88 * S]) {
            const hRail = makeMesh(`gantry_catwalk_rail_${ry > 0.6 * S ? 'top' : 'mid'}`, railHGeo, matFrame);
            hRail.position.set(0, catY + ry, catZ - catD * 0.44);
            bridgeGroup.add(hRail);
        }
        railHGeo.dispose();

        const postGeo = makeRoundedBox(0.036 * S, 0.90 * S, 0.036 * S, 0.008 * S, 1, 2.5);
        const postCount = 5;
        for (let i = 0; i < postCount; i++) {
            const u = -0.5 + i / (postCount - 1);
            const post = makeMesh(`gantry_catwalk_post_${i + 1}`, postGeo, matSteel);
            post.position.set(u * (catW - 0.14 * S), catY + 0.45 * S, catZ - catD * 0.40);
            bridgeGroup.add(post);
        }
        postGeo.dispose();

        // Asymmetric rear access ladder on the Right (-X) pillar
        const ladX = -L.halfSpan;
        const ladZ = -(L.pillarD * 0.5 + 0.14 * S);
        const ladH = catY - L.baseH + 0.12 * S;
        const ladRailGeo = makeRoundedBox(0.032 * S, ladH, 0.032 * S, 0.008 * S, 1, 2.5);
        for (const lx of [-0.14 * S, 0.14 * S]) {
            const lRail = makeMesh(`gantry_ladder_rail_${lx > 0 ? 'l' : 'r'}`, ladRailGeo, matFrame);
            lRail.position.set(ladX + lx, L.baseH + ladH * 0.5 - 0.02 * S, ladZ);
            animGroup.add(lRail);
        }
        ladRailGeo.dispose();

        const rungGeo = makeRoundedBox(0.28 * S, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.5);
        const rungCount = 9;
        for (let r = 0; r < rungCount; r++) {
            const rung = makeMesh(`gantry_ladder_rung_${r + 1}`, rungGeo, matSteel);
            rung.position.set(ladX, L.baseH + 0.30 * S + r * ((ladH - 0.46 * S) / (rungCount - 1)), ladZ - 0.022 * S);
            animGroup.add(rung);
        }
        rungGeo.dispose();

        // Asymmetric operator telemetry console on the Left (+X) front deck
        const conX = L.halfSpan - 0.46 * S;
        const conZ = 0.66 * S;
        const consoleBase = markNamedPart(makeMesh(
            'gantry_control_console',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.88 * S, 0.34 * S, 0.026 * S, 2, 2.4)),
            matIron
        ));
        consoleBase.position.set(conX, L.baseH + 0.42 * S, conZ);
        animGroup.add(consoleBase);

        const screenHousing = makeMesh(
            'gantry_console_hood',
            bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.30 * S, 0.24 * S, 0.020 * S, 2, 2.4)),
            matFrame
        );
        screenHousing.position.set(conX, L.baseH + 0.96 * S, conZ - 0.02 * S);
        animGroup.add(screenHousing);

        const matHud = makeCanvasDecal('mat_gantry_hud', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D1724';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#00E5FF';
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#00E5FF';
            ctx2d.font = 'bold 30px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('GANTRY SYS OK', 26, 56, w - 52);
            ctx2d.fillStyle = '#FF9E2C';
            ctx2d.fillRect(26, 90, w * 0.64, 24);
            ctx2d.fillStyle = '#3FB950';
            ctx2d.fillRect(26, 134, w * 0.48, 24);
            ctx2d.fillStyle = '#DCE4EC';
            ctx2d.font = '24px monospace';
            ctx2d.fillText('LOAD: 42.8 T', 26, 206, w - 52);
        }, {
            width: 256, height: 256, transparent: false,
            dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35,
            nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.35
        });
        mountSurfaceDecal('gantry_console_screen', screenHousing, matHud, [0.34 * S, 0.22 * S], {
            face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
        });
    }

    // ---- 8. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [L.halfSpan + 0.36 * S, L.baseH + 0.82 * S, -(L.pillarD * 0.5 + 0.14 * S)], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.halfSpan + 0.36 * S, L.baseH + 0.54 * S, -(L.pillarD * 0.5 + 0.14 * S)], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('claw_tip', turretYawPivot, [0, -0.42 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(baseGroup, { name: 'col_gantry_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(pillarGroups.l, { name: 'col_gantry_pillar_l', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(pillarGroups.r, { name: 'col_gantry_pillar_r', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(bridgeGroup, { name: 'col_gantry_bridge', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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