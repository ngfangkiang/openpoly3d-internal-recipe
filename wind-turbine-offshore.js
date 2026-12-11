// Asset: wind_turbine_offshore | Pack: green_energy | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (Yaw + Z-Spin Rotor)
// Features: Offshore monopile, yellow transition piece, toggleable service deck & davit crane, airfoil blades

export const meta = {
    id: 'wind_turbine_offshore',
    name: 'Offshore Wind Turbine',
    pack: 'green_energy',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'power_generator'],
    sceneTags: ['wind_turbine', 'offshore', 'green_energy', 'renewable', 'turbine', 'marine', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'offshore_white', options: ['offshore_white', 'arctic_cobalt', 'eco_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        towerHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasServiceDeck: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'North Sea Offshore 3-Blade',
            values: { colorway: 'offshore_white', accentColor: '', bladeCount: 3, towerHeight: 1.0, hasServiceDeck: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 2-Blade Monopile',
            values: { colorway: 'arctic_cobalt', accentColor: '', bladeCount: 2, towerHeight: 0.85, hasServiceDeck: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 4-Blade Deepwater',
            values: { colorway: 'eco_emerald', accentColor: '', bladeCount: 4, towerHeight: 1.2, hasServiceDeck: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Aviation Beacon',
            values: { colorway: 'offshore_white', accentColor: '#FF3B6B', bladeCount: 3, towerHeight: 1.05, hasServiceDeck: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sleek Cobalt Direct-Drive',
            values: { colorway: 'arctic_cobalt', accentColor: '#00E5FF', bladeCount: 3, towerHeight: 0.95, hasServiceDeck: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['solar_tracker_array', 'tidal_power_generator', 'offshore_substation_platform', 'battery_storage_container'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['offshore_white', 'arctic_cobalt', 'eco_emerald'], 'offshore_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 2, 4, 3);
    const towerHeight = clamp(options.towerHeight, 0.85, 1.2, 1.0);
    const hasServiceDeck = options.hasServiceDeck !== undefined ? Boolean(options.hasServiceDeck) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, towerHeight, hasServiceDeck, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        offshore_white: {
            tower: '#EEF3F7',
            hazard: '#E8A825',
            steel: '#3B4552',
            machined: '#C4D0DC',
            tip: '#D63B3B',
            concrete: '#6E7782',
            rubber: '#262B32',
            glow: '#FF4B3E'
        },
        arctic_cobalt: {
            tower: '#E8F0F8',
            hazard: '#2E6FD8',
            steel: '#2E3947',
            machined: '#BCCAD8',
            tip: '#FF6B35',
            concrete: '#646F7D',
            rubber: '#22272F',
            glow: '#00E5FF'
        },
        eco_emerald: {
            tower: '#F4F3EA',
            hazard: '#2E8B57',
            steel: '#36444A',
            machined: '#C7D3CF',
            tip: '#E8A825',
            concrete: '#6B7478',
            rubber: '#252B2B',
            glow: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.offshore_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseH = 0.24 * S;
    const monoTopY = 0.72 * S;
    const tpTopY = 1.44 * S;
    const deckY = 1.38 * S;
    const towerSpanH = 2.15 * towerHeight * S;
    const yawY = tpTopY - 0.04 * S + towerSpanH;

    const L = strictLayout({
        S,
        bladeCount,
        hasServiceDeck,
        baseH,
        rBase: 0.76 * S,
        rMono: 0.34 * S,
        monoTopY,
        rTp: 0.31 * S,
        tpTopY,
        deckY,
        rDeck: 0.66 * S,
        towerSpanH,
        rTowerBot: 0.27 * S,
        rTowerTop: 0.165 * S,
        yawY,
        nacelleW: 0.56 * S,
        nacelleH: 0.48 * S,
        nacelleD: 1.06 * S,
        nacelleMidY: 0.26 * S,
        nacelleZ: -0.08 * S,
        rotorZ: 0.58 * S,
        rHub: 0.19 * S,
        bladeLen: 1.56 * S
    });

    const matConcrete = makeMat('mat_wt_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matRubber = makeMat('mat_wt_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matTower = makeMat('mat_wt_tower', 'primary_surface', {
        color: pal.tower, roughness: 0.36, metalness: 0.16, hdrMetalness: 0.28, microKind: 'panel_lines'
    });
    const matHazard = makeMat('mat_wt_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.24
    });
    const matSteel = makeMat('mat_wt_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.86, microKind: 'panel_lines'
    });
    const matMachined = makeMat('mat_wt_machined', 'metal_hardware', {
        color: pal.machined, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotor = makeMat('mat_wt_rotor', 'primary_surface', {
        color: pal.tower, roughness: 0.32, metalness: 0.10, hdrMetalness: 0.18, aoAxis: 'radial_z'
    });
    const matBladeTip = makeMat('mat_wt_blade_tip', 'cloth_accent', {
        color: pal.tip, roughness: 0.38, metalness: 0.06, aoAxis: 'radial_z'
    });
    const matHubSteel = makeMat('mat_wt_hub_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_wt_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matBeacon = makeMat('mat_wt_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.offshore_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wt_tower) matByName.mat_wt_tower.color.set(p.tower);
        if (matByName.mat_wt_rotor) matByName.mat_wt_rotor.color.set(p.tower);
        if (matByName.mat_wt_hazard) matByName.mat_wt_hazard.color.set(p.hazard);
        if (matByName.mat_wt_steel) matByName.mat_wt_steel.color.set(p.steel);
        if (matByName.mat_wt_hub_steel) matByName.mat_wt_hub_steel.color.set(p.steel);
        if (matByName.mat_wt_machined) matByName.mat_wt_machined.color.set(p.machined);
        if (matByName.mat_wt_blade_tip) matByName.mat_wt_blade_tip.color.set(p.tip);
        if (matByName.mat_wt_concrete) matByName.mat_wt_concrete.color.set(p.concrete);
        if (matByName.mat_wt_beacon) {
            matByName.mat_wt_beacon.color.set(g);
            setDayEmissive(matByName.mat_wt_beacon, g, 0.35);
            setNightEmissive(matByName.mat_wt_beacon, g, 1.65);
        }
    });

    const foundationGroup = makeGroup('wt_foundation_grp');
    animGroup.add(foundationGroup);

    const scourGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase, 0.08 * S],
        [L.rBase * 0.88, L.baseH],
        [L.rBase * 0.62, L.baseH],
        [0, L.baseH]
    ], lodSeg(12, 8)));
    const scourPlinth = markNamedPart(makeMesh('wt_scour_plinth', scourGeo, matConcrete));
    foundationGroup.add(scourPlinth);
    scourGeo.dispose();

    const monoGeo = makeLatheProfile([
        [0, L.baseH - 0.04 * S],
        [L.rMono * 1.12, L.baseH - 0.04 * S],
        [L.rMono * 1.06, L.baseH + 0.08 * S],
        [L.rMono, L.baseH + 0.12 * S],
        [L.rMono, L.monoTopY],
        [0, L.monoTopY]
    ], lodSeg(18, 12));
    const monopile = markNamedPart(makeMesh('wt_monopile_column', monoGeo, matSteel));
    foundationGroup.add(monopile);
    monoGeo.dispose();

    const groutFlangeGeo = makeLatheProfile([
        [0, L.monoTopY - 0.04 * S],
        [L.rMono * 1.16, L.monoTopY - 0.04 * S],
        [L.rMono * 1.16, L.monoTopY + 0.06 * S],
        [L.rTp * 1.04, L.monoTopY + 0.08 * S],
        [0, L.monoTopY + 0.08 * S]
    ], lodSeg(18, 12));
    foundationGroup.add(makeMesh('wt_grout_flange', groutFlangeGeo, matSteel));
    groutFlangeGeo.dispose();

    const flangeBoltGeo = makeRoundedBox(0.042 * S, 0.035 * S, 0.042 * S, 0.008 * S, 1, 2.5);
    const flangeBoltCount = 8;
    for (let i = 0; i < flangeBoltCount; i++) {
        const ang = (i / flangeBoltCount) * Math.PI * 2;
        const bolt = makeMesh(`wt_flange_bolt_${i + 1}`, flangeBoltGeo, matMachined);
        bolt.position.set(Math.cos(ang) * (L.rMono * 1.08), L.monoTopY + 0.072 * S, Math.sin(ang) * (L.rMono * 1.08));
        bolt.rotation.y = -ang;
        foundationGroup.add(bolt);
    }
    flangeBoltGeo.dispose();

    const tpGeo = makeLatheProfile([
        [0, L.monoTopY + 0.02 * S],
        [L.rTp, L.monoTopY + 0.02 * S],
        [L.rTp, L.tpTopY],
        [L.rTowerBot * 1.06, L.tpTopY + 0.03 * S],
        [0, L.tpTopY + 0.03 * S]
    ], lodSeg(18, 12));
    const transitionPiece = markNamedPart(makeMesh('wt_transition_piece', tpGeo, matHazard));
    foundationGroup.add(transitionPiece);
    tpGeo.dispose();

    const jTubeMat = matRubber;
    const portCollarGeo = makeLatheProfile([
        [0, 0],
        [0.088 * S, 0],
        [0.088 * S, 0.045 * S],
        [0.068 * S, 0.045 * S],
        [0.068 * S, 0.16 * S],
        [0, 0.16 * S]
    ], lodSeg(12, 8));
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'a' : 'b';
        const jTubeGeo = makeTaperedTube([
            [sgn * (L.rMono + 0.09 * S), L.baseH + 0.18 * S, 0],
            [sgn * (L.rMono + 0.06 * S), L.baseH + 0.34 * S, 0],
            [sgn * (L.rTp + 0.035 * S), L.monoTopY + 0.16 * S, 0],
            [sgn * (L.rTp - 0.02 * S), L.monoTopY + 0.34 * S, 0]
        ], 0.044 * S, 10, 8);
        foundationGroup.add(makeMesh(`wt_cable_jtube_${tag}`, jTubeGeo, jTubeMat));
        jTubeGeo.dispose();

        const portCollar = makeMesh(`wt_subsea_port_${tag}`, portCollarGeo, matSteel);
        portCollar.rotation.z = -sgn * Math.PI * 0.5;
        portCollar.position.set(sgn * (L.rMono - 0.01 * S), L.baseH + 0.18 * S, 0);
        foundationGroup.add(portCollar);
    }
    portCollarGeo.dispose();

    const fenderTubeGeo = makeLatheProfile([
        [0, 0],
        [0.048 * S, 0],
        [0.048 * S, 0.78 * S],
        [0, 0.80 * S]
    ], lodSeg(10, 8));
    for (const sx of [-1, 1]) {
        const fx = sx * 0.15 * S;
        const fz = L.rTp + 0.11 * S;
        const fender = makeMesh(`wt_boat_fender_${sx > 0 ? 'l' : 'r'}`, fenderTubeGeo, matHazard);
        fender.position.set(fx, L.baseH + 0.24 * S, fz);
        foundationGroup.add(fender);

        const rubBumper = makeMesh(`wt_fender_bumper_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.06 * S, 0.54 * S, 0.045 * S, 0.012 * S, 1, 2.5), matRubber);
        rubBumper.position.set(fx, L.baseH + 0.62 * S, fz + 0.042 * S);
        foundationGroup.add(rubBumper);

        makeStrutBetween(`wt_fender_brace_bot_${sx > 0 ? 'l' : 'r'}`, [fx, L.baseH + 0.36 * S, L.rMono * 0.82], [fx, L.baseH + 0.36 * S, fz], 0.026 * S, matSteel, { parent: foundationGroup });
        makeStrutBetween(`wt_fender_brace_top_${sx > 0 ? 'l' : 'r'}`, [fx, L.monoTopY + 0.22 * S, L.rTp * 0.82], [fx, L.monoTopY + 0.22 * S, fz], 0.026 * S, matSteel, { parent: foundationGroup });
    }
    fenderTubeGeo.dispose();

    const doorFrame = markNamedPart(makeMesh('wt_access_door_frame', makeRecessedPanel(0.24 * S, 0.42 * S, 0.08 * S, 0.032 * S, 0.045 * S, 0.008 * S, { upAxis: '-z' }), matSteel));
    doorFrame.position.set(0, L.monoTopY + 0.42 * S, -L.rTp - 0.02 * S);
    foundationGroup.add(doorFrame);

    const doorPanel = makeMesh('wt_access_door_leaf', makeRoundedBox(0.165 * S, 0.345 * S, 0.03 * S, 0.006 * S, 1, 2.5), matTower);
    doorPanel.position.set(0, L.monoTopY + 0.42 * S, -L.rTp - 0.025 * S);
    foundationGroup.add(doorPanel);

    const doorHandle = makeMesh('wt_door_handle', makeRoundedBox(0.024 * S, 0.07 * S, 0.028 * S, 0.005 * S, 1, 2.5), matMachined);
    doorHandle.position.set(0.055 * S, L.monoTopY + 0.41 * S, -L.rTp - 0.048 * S);
    foundationGroup.add(doorHandle);

    const matIdStencil = makeCanvasDecal('mat_wt_id_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2B824';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 22, 0);
            ctx2d.lineTo(i * 44 - 8, 36);
            ctx2d.lineTo(i * 44 - 30, 36);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('WT-04', w * 0.5, h * 0.68, w * 0.88);
    }, { width: 256, height: 128, roughness: 0.45 });

    const idPlate = makeMesh('wt_id_plate', makeRoundedBox(0.26 * S, 0.13 * S, 0.03 * S, 0.006 * S, 1, 2.5), matSteel);
    idPlate.position.set(0, L.monoTopY + 0.46 * S, L.rTp + 0.012 * S);
    foundationGroup.add(idPlate);
    mountSurfaceDecal('wt_id_decal', idPlate, matIdStencil, [0.23 * S, 0.11 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: foundationGroup
    });

    if (hasServiceDeck) {
        const deckGroup = markNamedPart(makeGroup('wt_service_deck_grp'));
        foundationGroup.add(deckGroup);

        const deckSlabGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.deckY - 0.055 * S],
            [L.rDeck, L.deckY - 0.055 * S],
            [L.rDeck, L.deckY + 0.025 * S],
            [L.rTp * 0.92, L.deckY + 0.025 * S],
            [0, L.deckY + 0.025 * S]
        ], 8));
        const deckSlab = makeMesh('wt_service_deck_plate', deckSlabGeo, matSteel);
        deckGroup.add(deckSlab);
        deckSlabGeo.dispose();

        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
            makeStrutBetween(
                `wt_deck_bracket_${i + 1}`,
                [Math.cos(ang) * (L.rTp * 0.88), L.deckY - 0.24 * S, Math.sin(ang) * (L.rTp * 0.88)],
                [Math.cos(ang) * (L.rDeck * 0.86), L.deckY - 0.04 * S, Math.sin(ang) * (L.rDeck * 0.86)],
                0.026 * S, matSteel, { parent: deckGroup }
            );
        }

        const railPostGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.24 * S], [0, 0.25 * S]], 6);
        const railR = L.rDeck * 0.90;
        const postCount = 8;
        for (let i = 0; i < postCount; i++) {
            const ang = (i / postCount) * Math.PI * 2 + Math.PI / 8;
            const px = Math.cos(ang) * railR;
            const pz = Math.sin(ang) * railR;
            const post = makeMesh(`wt_rail_post_${i + 1}`, railPostGeo, matHazard);
            post.position.set(px, L.deckY + 0.015 * S, pz);
            deckGroup.add(post);

            const nextAng = ((i + 1) / postCount) * Math.PI * 2 + Math.PI / 8;
            if (i !== 1) {
                makeStrutBetween(
                    `wt_rail_top_${i + 1}`,
                    [px, L.deckY + 0.24 * S, pz],
                    [Math.cos(nextAng) * railR, L.deckY + 0.24 * S, Math.sin(nextAng) * railR],
                    0.015 * S, matHazard, { embed: 0.01 * S, parent: deckGroup }
                );
                makeStrutBetween(
                    `wt_rail_mid_${i + 1}`,
                    [px, L.deckY + 0.13 * S, pz],
                    [Math.cos(nextAng) * railR, L.deckY + 0.13 * S, Math.sin(nextAng) * railR],
                    0.011 * S, matHazard, { embed: 0.01 * S, parent: deckGroup }
                );
            }
        }
        railPostGeo.dispose();

        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `wt_ladder_rail_${sx > 0 ? 'l' : 'r'}`,
                [sx * 0.075 * S, L.baseH + 0.30 * S, L.rTp + 0.095 * S],
                [sx * 0.075 * S, L.deckY + 0.03 * S, L.rTp + 0.095 * S],
                0.013 * S, matMachined, { embed: 0.01 * S, parent: deckGroup }
            );
        }
        for (let r = 0; r < 6; r++) {
            const ry = L.baseH + 0.38 * S + r * 0.145 * S;
            makeStrutBetween(
                `wt_ladder_rung_${r + 1}`,
                [-0.075 * S, ry, L.rTp + 0.095 * S],
                [0.075 * S, ry, L.rTp + 0.095 * S],
                0.009 * S, matMachined, { embed: 0.008 * S, parent: deckGroup }
            );
        }

        const craneX = L.rDeck * 0.68;
        const craneZ = -0.10 * S;
        const cranePedGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.048 * S, 0.34 * S], [0, 0.35 * S]], 10);
        const cranePed = markNamedPart(makeMesh('wt_davit_crane_pedestal', cranePedGeo, matHazard));
        cranePed.position.set(craneX, L.deckY + 0.01 * S, craneZ);
        deckGroup.add(cranePed);
        cranePedGeo.dispose();

        makeStrutBetween(
            'wt_davit_crane_boom',
            [craneX, L.deckY + 0.32 * S, craneZ],
            [craneX + 0.30 * S, L.deckY + 0.56 * S, craneZ + 0.12 * S],
            [0.034 * S, 0.024 * S], matHazard, { embed: 0.015 * S, parent: deckGroup }
        );
        makeStrutBetween(
            'wt_davit_crane_piston',
            [craneX + 0.02 * S, L.deckY + 0.14 * S, craneZ],
            [craneX + 0.16 * S, L.deckY + 0.43 * S, craneZ + 0.06 * S],
            0.018 * S, matMachined, { embed: 0.01 * S, parent: deckGroup }
        );
        const hoistWinch = makeMesh('wt_davit_winch', makeRoundedBox(0.09 * S, 0.08 * S, 0.09 * S, 0.014 * S, 1, 2.5), matSteel);
        hoistWinch.position.set(craneX - 0.02 * S, L.deckY + 0.24 * S, craneZ);
        deckGroup.add(hoistWinch);

        const cabBox = markNamedPart(makeMesh('wt_transformer_cabinet', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.30 * S, 0.18 * S, 0.018 * S, 2, 2.5)), matSteel));
        cabBox.position.set(-L.rDeck * 0.62, L.deckY + 0.16 * S, -0.06 * S);
        deckGroup.add(cabBox);

        const matGauge = makeCanvasDecal('mat_wt_load_gauge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141B24';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE6F0';
            ctx2d.lineWidth = 12;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.strokeStyle = '#3FB950';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, Math.PI * 0.85, Math.PI * 1.95); ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.72, h * 0.32); ctx2d.stroke();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('15 MW', w * 0.5, h * 0.78, w * 0.55);
        }, {
            width: 256, height: 256, clipCircle: true,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35
        });
        mountSurfaceDecal('wt_cabinet_gauge', cabBox, matGauge, [0.13 * S, 0.13 * S], {
            face: '+z', shape: 'circle', offsetUV: [0, 0.04 * S], surfaceOffset: 0.0045 * S, parent: deckGroup
        });

        const deckBeacon = makeMesh('wt_deck_nav_beacon', new THREE.SphereGeometry(0.036 * S, 10, 8), matBeacon, false);
        deckBeacon.position.set(-L.rDeck * 0.62, L.deckY + 0.34 * S, -0.06 * S);
        deckGroup.add(deckBeacon);
    }

    const towerGeo = makeLatheProfile([
        [0, L.tpTopY - 0.04 * S],
        [L.rTowerBot, L.tpTopY - 0.04 * S],
        [L.rTowerBot * 0.90, L.tpTopY + L.towerSpanH * 0.33],
        [L.rTowerBot * 0.77, L.tpTopY + L.towerSpanH * 0.67],
        [L.rTowerTop, L.yawY + 0.02 * S],
        [0, L.yawY + 0.02 * S]
    ], lodSeg(20, 14));
    const towerMesh = markNamedPart(makeMesh('wt_steel_tower', towerGeo, matTower));
    animGroup.add(towerMesh);
    towerGeo.dispose();

    for (let s = 1; s <= 2; s++) {
        const frac = s / 3;
        const seamY = L.tpTopY + L.towerSpanH * frac;
        const rSeam = L.rTowerBot + (L.rTowerTop - L.rTowerBot) * frac;
        const seamGeo = makeLatheProfile([
            [rSeam - 0.01 * S, -0.016 * S],
            [rSeam + 0.018 * S, -0.012 * S],
            [rSeam + 0.018 * S, 0.012 * S],
            [rSeam - 0.01 * S, 0.016 * S]
        ], lodSeg(18, 12));
        const seamRing = makeMesh(`wt_tower_seam_${s}`, seamGeo, matMachined);
        seamRing.position.set(0, seamY, 0);
        animGroup.add(seamRing);
        seamGeo.dispose();
    }

    const yawCollarGeo = makeLatheProfile([
        [0, -0.06 * S],
        [L.rTowerTop * 1.18, -0.06 * S],
        [L.rTowerTop * 1.18, 0.04 * S],
        [L.rTowerTop * 1.05, 0.06 * S],
        [0, 0.06 * S]
    ], lodSeg(18, 12));
    const yawCollar = makeMesh('wt_yaw_slew_ring', yawCollarGeo, matSteel);
    yawCollar.position.set(0, L.yawY, 0);
    animGroup.add(yawCollar);
    yawCollarGeo.dispose();

    const yawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const nacelleHull = markNamedPart(makeMesh(
        'wt_nacelle_hull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.nacelleW, L.nacelleH, L.nacelleD, 0.075 * S, 3, 2.55)),
        matTower
    ));
    nacelleHull.position.set(0, L.nacelleMidY, L.nacelleZ);
    yawPivot.add(nacelleHull);

    const roofCowling = makeMesh(
        'wt_nacelle_roof_cowling',
        bakeConvexEdgeHighlight(makeRoundedBox(L.nacelleW * 0.78, 0.08 * S, L.nacelleD * 0.74, 0.025 * S, 2, 2.5)),
        matHazard
    );
    roofCowling.position.set(0, L.nacelleMidY + L.nacelleH * 0.5 + 0.02 * S, L.nacelleZ + 0.04 * S);
    yawPivot.add(roofCowling);

    for (const sx of [-1, 1]) {
        const louver = makeMesh(
            `wt_nacelle_louver_${sx > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(0.06 * S, 0.22 * S, 0.44 * S, 0.024 * S, 0.032 * S, 0.008 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matSteel
        );
        louver.position.set(sx * (L.nacelleW * 0.5 + 0.01 * S), L.nacelleMidY + 0.02 * S, L.nacelleZ - 0.10 * S);
        yawPivot.add(louver);
    }

    const coolerHousing = markNamedPart(makeMesh(
        'wt_nacelle_cooler_unit',
        makeRecessedPanel(L.nacelleW * 0.76, L.nacelleH * 0.66, 0.12 * S, 0.032 * S, 0.055 * S, 0.012 * S, { upAxis: '-z' }),
        matSteel
    ));
    coolerHousing.position.set(0, L.nacelleMidY + 0.02 * S, L.nacelleZ - L.nacelleD * 0.5 - 0.04 * S);
    yawPivot.add(coolerHousing);

    const finGeo = makeRoundedBox(L.nacelleW * 0.62, 0.024 * S, 0.05 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`wt_cooler_fin_${f + 1}`, finGeo, matMachined);
        fin.position.set(0, L.nacelleMidY - 0.08 * S + f * 0.065 * S, L.nacelleZ - L.nacelleD * 0.5 - 0.07 * S);
        yawPivot.add(fin);
    }
    finGeo.dispose();

    const heliDeck = markNamedPart(makeMesh('wt_nacelle_helipad_deck', makeRoundedBox(L.nacelleW * 0.86, 0.04 * S, 0.36 * S, 0.012 * S, 1, 2.5), matSteel));
    heliDeck.position.set(0, L.nacelleMidY + L.nacelleH * 0.5 + 0.04 * S, L.nacelleZ - L.nacelleD * 0.34);
    yawPivot.add(heliDeck);

    const matHelipad = makeCanvasDecal('mat_wt_helipad_mark', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B333E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#F2B824';
        ctx2d.lineWidth = 18;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.fillStyle = '#F2B824';
        ctx2d.font = 'bold 118px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('H', w * 0.5, h * 0.53, w * 0.55);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.65 });
    mountSurfaceDecal('wt_helipad_decal', heliDeck, matHelipad, [0.30 * S, 0.30 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: yawPivot
    });

    const mastBaseX = -L.nacelleW * 0.36;
    const mastBaseZ = L.nacelleZ - L.nacelleD * 0.36;
    const mastTopY = L.nacelleMidY + L.nacelleH * 0.5 + 0.42 * S;
    makeStrutBetween(
        'wt_anemometer_mast',
        [mastBaseX, L.nacelleMidY + L.nacelleH * 0.5, mastBaseZ],
        [mastBaseX, mastTopY, mastBaseZ],
        0.018 * S, matMachined, { embed: 0.02 * S, parent: yawPivot }
    );
    makeStrutBetween(
        'wt_anemometer_crossbar',
        [mastBaseX - 0.11 * S, mastTopY - 0.08 * S, mastBaseZ],
        [mastBaseX + 0.11 * S, mastTopY - 0.08 * S, mastBaseZ],
        0.012 * S, matMachined, { embed: 0.008 * S, parent: yawPivot }
    );
    const sensorDome = makeMesh('wt_weather_sensor_dome', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlass, false);
    sensorDome.position.set(mastBaseX - 0.11 * S, mastTopY - 0.055 * S, mastBaseZ);
    yawPivot.add(sensorDome);

    const topBeacon = makeMesh('wt_aviation_beacon_mast', new THREE.SphereGeometry(0.044 * S, 10, 8), matBeacon, false);
    topBeacon.position.set(mastBaseX, mastTopY + 0.03 * S, mastBaseZ);
    yawPivot.add(topBeacon);

    for (const sx of [-1, 1]) {
        const bPos = [sx * (L.nacelleW * 0.36), L.nacelleMidY + L.nacelleH * 0.5 + 0.10 * S, L.nacelleZ - L.nacelleD * 0.44];
        const bStalk = makeMesh(`wt_beacon_stalk_${sx > 0 ? 'l' : 'r'}`, makeLatheProfile([[0, 0], [0.028 * S, 0], [0.022 * S, 0.06 * S], [0, 0.06 * S]], 8), matSteel);
        bStalk.position.set(bPos[0], bPos[1] - 0.05 * S, bPos[2]);
        const bBulb = makeMesh(`wt_aviation_beacon_${sx > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.034 * S, 10, 8), matBeacon, false);
        bBulb.position.set(bPos[0], bPos[1] + 0.02 * S, bPos[2]);
        yawPivot.add(bStalk, bBulb);
    }

    const driveShaftGeo = makeLatheProfile([
        [0, -0.06 * S],
        [0.14 * S, -0.06 * S],
        [0.14 * S, 0.22 * S],
        [0, 0.22 * S]
    ], lodSeg(14, 10));
    driveShaftGeo.rotateX(Math.PI * 0.5);
    const driveShaft = makeMesh('wt_main_drive_shaft', driveShaftGeo, matMachined);
    driveShaft.position.set(0, L.nacelleMidY, L.nacelleZ + L.nacelleD * 0.5 - 0.02 * S);
    yawPivot.add(driveShaft);
    driveShaftGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', yawPivot, [0, L.nacelleMidY, L.rotorZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const spinnerGeo = makeLatheProfile([
        [0, -0.14 * S],
        [L.rHub * 0.94, -0.14 * S],
        [L.rHub, -0.04 * S],
        [L.rHub * 0.92, 0.14 * S],
        [L.rHub * 0.64, 0.30 * S],
        [L.rHub * 0.28, 0.40 * S],
        [0, 0.43 * S]
    ], lodSeg(18, 12));
    spinnerGeo.rotateX(Math.PI * 0.5);
    const spinnerMesh = markNamedPart(makeMesh('wt_rotor_spinner', spinnerGeo, matRotor));
    rotorPivot.add(spinnerMesh);
    spinnerGeo.dispose();

    const hubRingGeo = makeLatheProfile([
        [0, -0.16 * S],
        [L.rHub * 1.04, -0.16 * S],
        [L.rHub * 1.04, -0.10 * S],
        [0, -0.10 * S]
    ], lodSeg(16, 10));
    hubRingGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('wt_rotor_hub_collar', hubRingGeo, matHubSteel));
    hubRingGeo.dispose();

    const bladeBodyGeo = makeLoftSurface(
        [
            [0, L.rHub * 0.65, 0],
            [0, L.rHub + 0.18 * S, 0],
            [0, L.rHub + L.bladeLen * 0.30, 0.01 * S],
            [0, L.rHub + L.bladeLen * 0.68, 0.015 * S],
            [0, L.rHub + L.bladeLen * 0.84, 0.01 * S]
        ],
        [
            { t: 0.0, profile: 'circle', scale: 0.062 * S },
            { t: 0.14, profile: 'airfoil', chord: 0.20 * S, thickness: 0.072 * S, twistDeg: 18 },
            { t: 0.38, profile: 'airfoil', chord: 0.23 * S, thickness: 0.062 * S, twistDeg: 12 },
            { t: 0.78, profile: 'airfoil', chord: 0.14 * S, thickness: 0.036 * S, twistDeg: 6 },
            { t: 1.0, profile: 'airfoil', chord: 0.105 * S, thickness: 0.026 * S, twistDeg: 4 }
        ],
        { tubularSeg: lodSeg(14, 10), radialSeg: lodSeg(12, 8), normalHint: [0, 0, 1], binormalHint: [1, 0, 0], smoothStep: true }
    );

    const bladeTipGeo = makeLoftSurface(
        [
            [0, L.rHub + L.bladeLen * 0.82, 0.01 * S],
            [0, L.rHub + L.bladeLen * 0.93, 0.008 * S],
            [0, L.rHub + L.bladeLen, 0.005 * S]
        ],
        [
            { t: 0.0, profile: 'airfoil', chord: 0.108 * S, thickness: 0.027 * S, twistDeg: 4 },
            { t: 0.6, profile: 'airfoil', chord: 0.075 * S, thickness: 0.019 * S, twistDeg: 2 },
            { t: 1.0, profile: 'airfoil', chord: 0.036 * S, thickness: 0.010 * S, twistDeg: 0 }
        ],
        { tubularSeg: 6, radialSeg: lodSeg(10, 8), normalHint: [0, 0, 1], binormalHint: [1, 0, 0], smoothStep: true }
    );

    const pitchCollarGeo = makeLatheProfile([
        [0, L.rHub * 0.80],
        [0.078 * S, L.rHub * 0.80],
        [0.078 * S, L.rHub + 0.055 * S],
        [0, L.rHub + 0.055 * S]
    ], lodSeg(12, 8));

    for (let b = 0; b < L.bladeCount; b++) {
        const ang = (b / L.bladeCount) * Math.PI * 2;
        const bladeGrp = makeGroup(`wt_blade_arm_${b + 1}`);
        bladeGrp.rotation.z = ang;

        const collar = makeMesh(`wt_pitch_bearing_${b + 1}`, pitchCollarGeo, matHubSteel);
        const body = markNamedPart(makeMesh(`wt_blade_body_${b + 1}`, bladeBodyGeo, matRotor));
        const tip = makeMesh(`wt_blade_tip_${b + 1}`, bladeTipGeo, matBladeTip);

        bladeGrp.add(collar, body, tip);
        rotorPivot.add(bladeGrp);
    }
    bladeBodyGeo.dispose();
    bladeTipGeo.dispose();
    pitchCollarGeo.dispose();

    addSocket('port_a', animGroup, [-L.rMono - 0.14 * S, L.baseH + 0.18 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rMono + 0.14 * S, L.baseH + 0.18 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(foundationGroup, { name: 'col_turbine_foundation', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(towerMesh, { name: 'col_turbine_tower', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(nacelleHull, { name: 'col_turbine_nacelle', type: 'box', parentNode: yawPivot, layer: 'mechanism' });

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