// Asset: harbor_gantry_crane | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Ship-to-shore harbor gantry crane landmark (16D_world_landmark) with twin quay rails,
// A-frame portal truss, tension stays, machinery house, prismatic trolley/spreader & ISO container.

export const meta = {
    id: 'harbor_gantry_crane',
    name: 'Harbor Gantry Crane',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 8.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'cargo_hoist'],
    sceneTags: ['harbor', 'port', 'gantry', 'crane', 'shipping', 'container', 'landmark', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'port_crimson', options: ['port_crimson', 'maritime_blue', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boomReach: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasContainer: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Port Crimson STS Crane', values: { colorway: 'port_crimson', accentColor: '', boomReach: 1.0, hasContainer: true, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Feeder Crane', values: { colorway: 'maritime_blue', accentColor: '', boomReach: 0.85, hasContainer: false, hasFloodlights: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Super Post-Panamax', values: { colorway: 'port_crimson', accentColor: '', boomReach: 1.15, hasContainer: true, hasFloodlights: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Shift Terminal', values: { colorway: 'maritime_blue', accentColor: '#00E5FF', boomReach: 1.05, hasContainer: true, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Amber Standby Gantry', values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', boomReach: 0.95, hasContainer: false, hasFloodlights: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['port_container_stack', 'harbor_tugboat', 'quay_control_tower', 'terminal_straddle_carrier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        placeOnPlinth, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['port_crimson', 'maritime_blue', 'hazard_amber'], 'port_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boomReach = clamp(options.boomReach, 0.85, 1.15, 1.0);
    const hasContainer = options.hasContainer !== undefined ? Boolean(options.hasContainer) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, boomReach, hasContainer, hasFloodlights, nightMode, scale: S });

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
        port_crimson: { primary: '#C93B4B', trim: '#EAECEF', dark: '#323944', steel: '#B8C4D0', hazard: '#E8A828', container: '#2E6F5E', concrete: '#6A707A', glow: '#FF9E2C' },
        maritime_blue: { primary: '#2B62B8', trim: '#E6EDF5', dark: '#2C3440', steel: '#C2CDD8', hazard: '#F0B429', container: '#C85A3A', concrete: '#646C76', glow: '#00E5FF' },
        hazard_amber: { primary: '#D98E24', trim: '#ECEFF2', dark: '#2B3038', steel: '#BAC5D0', hazard: '#E5484D', container: '#2E5B88', concrete: '#686E78', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.port_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        railW: 15.6 * S,
        railH: 0.48 * S,
        railD: 1.55 * S,
        legHalfZ: 5.5 * S,
        portalHalfX: 5.2 * S,
        sillW: 13.8 * S,
        sillH: 1.15 * S,
        sillD: 1.18 * S,
        sillY: 1.72 * S,
        portalBeamY: 9.6 * S,
        boomY: 18.2 * S,
        boomHalfX: 2.85 * S,
        boomFrontZ: 15.6 * S * boomReach,
        boomRearZ: -10.6 * S * boomReach,
        apexY: 27.6 * S,
        apexHalfX: 3.1 * S,
        apexZ: -0.45 * S,
        rWheel: 0.38 * S,
        rSheave: 0.56 * S,
        trolleyZ: 4.8 * S * boomReach,
        spreaderDrop: 5.8 * S,
        contLen: 8.6 * S,
        contH: 2.55 * S,
        contD: 2.42 * S
    });

    const matPrimary = makeMat('mat_crane_primary', 'primary_surface', {
        color: pal.primary,
        roughness: 0.42,
        metalness: 0.22,
        hdrMetalness: 0.36,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_crane_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.46,
        metalness: 0.16,
        microKind: 'panel_lines'
    });
    const matDark = makeMat('mat_crane_dark', 'metal_hardware', {
        color: pal.dark,
        roughness: 0.36,
        metalness: 0.52,
        hdrMetalness: 0.84,
        microKind: 'metal'
    });
    const matSteel = makeMat('mat_crane_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_x'
    });
    const matHazard = makeMat('mat_crane_hazard', 'secondary_trim', {
        color: pal.hazard,
        roughness: 0.44,
        metalness: 0.18,
        microKind: 'panel_lines'
    });
    const matContainer = makeMat('mat_crane_container', 'primary_surface', {
        color: pal.container,
        roughness: 0.50,
        metalness: 0.20,
        microKind: 'panel_lines'
    });
    const matConcrete = makeMat('mat_crane_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone'
    });
    const matGlass = makeMat('mat_crane_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.28,
        transparent: true,
        opacity: 0.62,
        depthWrite: false
    });
    const matGlow = makeMat('mat_crane_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.port_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crane_primary) matByName.mat_crane_primary.color.set(p.primary);
        if (matByName.mat_crane_trim) matByName.mat_crane_trim.color.set(p.trim);
        if (matByName.mat_crane_hazard) matByName.mat_crane_hazard.color.set(p.hazard);
        if (matByName.mat_crane_container) matByName.mat_crane_container.color.set(p.container);
        if (matByName.mat_crane_beacon) {
            matByName.mat_crane_beacon.color.set(g);
            setDayEmissive(matByName.mat_crane_beacon, g, 0.28);
            setNightEmissive(matByName.mat_crane_beacon, g, 1.65);
        }
    });

    // 1. Twin Concrete Quay Rail Plinths, Steel Rails & Bogie Sill Beams
    const plinthMeshes = [];
    const railGeo = makeRoundedBox(L.railW - 0.18 * S, 0.18 * S, 0.24 * S, 0.03 * S, 1, 2.5);
    const wheelGeo = makeLatheProfile([
        [0, -0.14 * S], [L.rWheel, -0.14 * S], [L.rWheel, -0.09 * S],
        [L.rWheel * 0.86, -0.08 * S], [L.rWheel * 0.86, 0.08 * S],
        [L.rWheel, 0.09 * S], [L.rWheel, 0.14 * S], [0, 0.14 * S]
    ], 12);
    wheelGeo.rotateX(Math.PI * 0.5);
    const bogieHousingGeo = makeRoundedBox(3.4 * S, 0.62 * S, 0.96 * S, 0.06 * S, 1, 2.5);
    const bumperGeo = makeRoundedBox(0.55 * S, 0.68 * S, 0.86 * S, 0.06 * S, 1, 2.5);

    for (const sz of [-1, 1]) {
        const tagZ = sz > 0 ? 'sea' : 'land';
        const rz = sz * L.legHalfZ;

        const plinth = markNamedPart(makeMesh(`crane_quay_plinth_${tagZ}`, makeRoundedBox(L.railW, L.railH, L.railD, 0.08 * S, 1, 2.5), matConcrete));
        plinth.position.set(0, L.railH * 0.5, rz);
        animGroup.add(plinth);
        plinthMeshes.push({ sz, mesh: plinth });

        const steelRail = makeMesh(`crane_steel_rail_${tagZ}`, railGeo, matDark);
        steelRail.position.set(0, L.railH + 0.08 * S, rz);
        animGroup.add(steelRail);

        const sillBeam = markNamedPart(makeMesh(`crane_sill_beam_${tagZ}`, bakeConvexEdgeHighlight(makeRoundedBox(L.sillW, L.sillH, L.sillD, 0.08 * S, 2, 2.5)), matPrimary));
        sillBeam.position.set(0, L.sillY, rz);
        animGroup.add(sillBeam);

        for (const sx of [-1, 1]) {
            const tagX = sx > 0 ? 'l' : 'r';
            const bx = sx * L.portalHalfX;
            const bogie = makeMesh(`crane_bogie_${tagZ}_${tagX}`, bogieHousingGeo, matDark);
            bogie.position.set(bx, L.railH + 0.48 * S, rz);
            animGroup.add(bogie);

            for (const wx of [-1.15 * S, -0.38 * S, 0.38 * S, 1.15 * S]) {
                const wh = makeMesh(`crane_bogie_wheel_${tagZ}_${tagX}_${wx > 0 ? 'p' : 'n'}`, wheelGeo, matSteel);
                wh.position.set(bx + wx, L.railH + 0.16 * S + L.rWheel * 0.72, rz);
                animGroup.add(wh);
            }

            const bumper = makeMesh(`crane_sill_bumper_${tagZ}_${tagX}`, bumperGeo, matHazard);
            bumper.position.set(sx * (L.sillW * 0.5 + 0.24 * S), L.sillY - 0.14 * S, rz);
            animGroup.add(bumper);
        }
    }
    railGeo.dispose(); wheelGeo.dispose(); bogieHousingGeo.dispose(); bumperGeo.dispose();

    const matHazardDecal = makeCanvasDecal('mat_crane_hazard_strip', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E8A828';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E222A';
        for (let i = -h; i < w + h; i += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 32, 0);
            ctx2d.lineTo(i - h + 32, h);
            ctx2d.lineTo(i - h, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
    }, { width: 512, height: 128 });
    const seaSill = animGroup.getObjectByName('crane_sill_beam_sea');
    if (seaSill) {
        mountSurfaceDecal('crane_sill_hazard_front', seaSill, matHazardDecal, [5.6 * S, 0.52 * S], {
            face: '+z', offsetUV: [0, -0.18 * S], surfaceOffset: 0.018 * S, parent: animGroup
        });
    }

    // 2. Four Portal Box-Girder Legs, Portal Ties & A-Frame Upper Towers
    const topLegX = L.portalHalfX * 0.76;
    const topLegZ = L.legHalfZ * 0.74;
    const collarGeo = makeRoundedBox(1.55 * S, 0.42 * S, 1.55 * S, 0.06 * S, 1, 2.5);

    for (const sx of [-1, 1]) {
        const tagX = sx > 0 ? 'l' : 'r';
        for (const sz of [-1, 1]) {
            const tagZ = sz > 0 ? 'sea' : 'land';
            const pBot = [sx * L.portalHalfX, L.sillY + L.sillH * 0.42, sz * L.legHalfZ];
            const pMid = [sx * topLegX, L.boomY + 0.15 * S, sz * topLegZ];
            const pTop = [sx * L.apexHalfX, L.apexY, L.apexZ];

            const baseCollar = makeMesh(`crane_leg_collar_${tagX}_${tagZ}`, collarGeo, matDark);
            baseCollar.position.set(pBot[0], L.sillY + L.sillH * 0.58, pBot[2]);
            animGroup.add(baseCollar);

            markNamedPart(makeStrutBetween(`crane_portal_leg_${tagX}_${tagZ}`, pBot, pMid, [0.58 * S, 0.46 * S], matPrimary, {
                embed: 0.14 * S, radialSeg: 8, parent: animGroup
            }));
            markNamedPart(makeStrutBetween(`crane_aframe_mast_${tagX}_${tagZ}`, pMid, pTop, [0.42 * S, 0.34 * S], matPrimary, {
                embed: 0.14 * S, radialSeg: 8, parent: animGroup
            }));
        }

        // Side Portal Horizontal Tie-Beam & K-Bracing
        const legXAtPortal = sx * (L.portalHalfX + (topLegX - L.portalHalfX) * 0.48);
        const legZAtPortal = L.legHalfZ + (topLegZ - L.legHalfZ) * 0.48;
        makeStrutBetween(
            `crane_side_tie_${tagX}`,
            [legXAtPortal, L.portalBeamY, -legZAtPortal],
            [legXAtPortal, L.portalBeamY, legZAtPortal],
            [0.44 * S, 0.44 * S], matTrim, { embed: 0.12 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            `crane_side_kbrace_f_${tagX}`,
            [legXAtPortal, L.portalBeamY, 0],
            [sx * topLegX, L.boomY - 0.15 * S, topLegZ],
            [0.24 * S, 0.24 * S], matDark, { embed: 0.10 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            `crane_side_kbrace_b_${tagX}`,
            [legXAtPortal, L.portalBeamY, 0],
            [sx * topLegX, L.boomY - 0.15 * S, -topLegZ],
            [0.24 * S, 0.24 * S], matDark, { embed: 0.10 * S, radialSeg: 8, parent: animGroup }
        );
    }
    collarGeo.dispose();

    // High Portal Arch Cross-Beams (Spanning X so container trucks drive cleanly underneath)
    const portalCrossGeo = bakeConvexEdgeHighlight(makeRoundedBox(topLegX * 2 + 0.6 * S, 1.12 * S, 0.88 * S, 0.08 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const zArch = sz * (L.legHalfZ * 0.82);
        const crossBeam = markNamedPart(makeMesh(`crane_portal_cross_${sz > 0 ? 'sea' : 'land'}`, portalCrossGeo, matTrim));
        crossBeam.position.set(0, L.portalBeamY + 2.6 * S, zArch);
        animGroup.add(crossBeam);
    }
    portalCrossGeo.dispose();

    // Apex Masthead Saddle, Cross-Bridge, Sheaves & Aviation Beacons
    const apexBridge = markNamedPart(makeMesh('crane_apex_bridge', bakeConvexEdgeHighlight(makeRoundedBox(L.apexHalfX * 2 + 1.4 * S, 1.15 * S, 1.65 * S, 0.10 * S, 2, 2.5)), matTrim));
    apexBridge.position.set(0, L.apexY, L.apexZ);
    animGroup.add(apexBridge);

    const sheaveGeo = makeLatheProfile([
        [0, -0.14 * S], [L.rSheave, -0.14 * S], [L.rSheave, -0.06 * S],
        [L.rSheave * 0.82, 0], [L.rSheave, 0.06 * S], [L.rSheave, 0.14 * S], [0, 0.14 * S]
    ], 14);
    sheaveGeo.rotateZ(Math.PI * 0.5);
    const mastPostGeo = makeRoundedBox(0.18 * S, 1.15 * S, 0.18 * S, 0.03 * S, 1, 2.5);
    const beaconBulbGeo = new THREE.SphereGeometry(0.24 * S, 10, 8);

    for (const sx of [-1, 1]) {
        const sh = makeMesh(`crane_apex_sheave_${sx > 0 ? 'l' : 'r'}`, sheaveGeo, matSteel);
        sh.position.set(sx * L.boomHalfX, L.apexY + 0.72 * S, L.apexZ + 0.18 * S);
        animGroup.add(sh);

        const post = makeMesh(`crane_beacon_mast_${sx > 0 ? 'l' : 'r'}`, mastPostGeo, matDark);
        post.position.set(sx * (L.apexHalfX + 0.25 * S), L.apexY + 1.05 * S, L.apexZ);
        animGroup.add(post);

        const bulb = makeMesh(`crane_aviation_beacon_${sx > 0 ? 'l' : 'r'}`, beaconBulbGeo, matGlow, false);
        bulb.position.set(sx * (L.apexHalfX + 0.25 * S), L.apexY + 1.72 * S, L.apexZ);
        animGroup.add(bulb);
    }
    sheaveGeo.dispose(); mastPostGeo.dispose(); beaconBulbGeo.dispose();

    // 3. Twin Horizontal Main Boom Girders, Cross-Ties & Tension Forestays/Backstays
    const boomLen = L.boomFrontZ - L.boomRearZ;
    const boomMidZ = (L.boomFrontZ + L.boomRearZ) * 0.5;
    const girderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 1.38 * S, boomLen, 0.08 * S, 2, 2.5));
    const railFlangeGeo = makeRoundedBox(0.32 * S, 0.22 * S, boomLen - 0.16 * S, 0.03 * S, 1, 2.5);

    for (const sx of [-1, 1]) {
        const tagX = sx > 0 ? 'l' : 'r';
        const gx = sx * L.boomHalfX;
        const girder = markNamedPart(makeMesh(`crane_boom_girder_${tagX}`, girderGeo, matPrimary));
        girder.position.set(gx, L.boomY, boomMidZ);
        animGroup.add(girder);

        const railFlange = makeMesh(`crane_trolley_rail_${tagX}`, railFlangeGeo, matDark);
        railFlange.position.set(gx - sx * 0.44 * S, L.boomY - 0.56 * S, boomMidZ);
        animGroup.add(railFlange);

        // Tension Forestays & Backstays from Apex to Boom Anchors
        const apexPt = [sx * L.apexHalfX, L.apexY + 0.18 * S, L.apexZ];
        makeStrutBetween(`crane_forestay_outer_${tagX}`, apexPt, [gx, L.boomY + 0.58 * S, L.boomFrontZ - 1.1 * S], 0.14 * S, matDark, { embed: 0.12 * S, radialSeg: 8, parent: animGroup });
        makeStrutBetween(`crane_forestay_mid_${tagX}`, apexPt, [gx, L.boomY + 0.58 * S, L.boomFrontZ * 0.52], 0.13 * S, matDark, { embed: 0.12 * S, radialSeg: 8, parent: animGroup });
        makeStrutBetween(`crane_backstay_${tagX}`, apexPt, [gx, L.boomY + 0.58 * S, L.boomRearZ + 1.0 * S], 0.15 * S, matDark, { embed: 0.12 * S, radialSeg: 8, parent: animGroup });
    }
    girderGeo.dispose(); railFlangeGeo.dispose();

    const tieGeo = makeRoundedBox(L.boomHalfX * 2 + 0.4 * S, 0.44 * S, 0.56 * S, 0.05 * S, 1, 2.5);
    const tieCount = 6;
    for (let i = 0; i < tieCount; i++) {
        const t = i / (tieCount - 1);
        const tz = L.boomRearZ + 0.65 * S + t * (boomLen - 1.3 * S);
        const tie = makeMesh(`crane_boom_tie_${i + 1}`, tieGeo, i === tieCount - 1 ? matHazard : matTrim);
        tie.position.set(0, L.boomY + 0.78 * S, tz);
        animGroup.add(tie);
    }
    tieGeo.dispose();

    // 4. Elevated Machinery House, Side Jib Davit & Asymmetric Access Stair Tower (+X)
    const machHouse = markNamedPart(makeMesh('crane_machinery_house', bakeConvexEdgeHighlight(makeRoundedBox(5.2 * S, 3.1 * S, 6.2 * S, 0.12 * S, 2, 2.5)), matTrim));
    machHouse.position.set(0, L.boomY + 2.25 * S, -4.6 * S);
    animGroup.add(machHouse);

    const machRoof = makeMesh('crane_machinery_roof', makeRoundedBox(5.55 * S, 0.34 * S, 6.55 * S, 0.06 * S, 1, 2.5), matDark);
    machRoof.position.set(0, L.boomY + 3.92 * S, -4.6 * S);
    animGroup.add(machRoof);

    const louverGeo = makeRecessedPanel(0.28 * S, 1.45 * S, 2.4 * S, 0.16 * S, 0.16 * S, 0.03 * S, { upAxis: '+x' });
    const louverL = makeMesh('crane_mach_louver_l', louverGeo, matDark);
    louverL.position.set(2.68 * S, L.boomY + 2.25 * S, -4.6 * S);
    animGroup.add(louverL);
    louverGeo.dispose();

    const exhaustGeo = makeLatheProfile([[0, 0], [0.34 * S, 0], [0.34 * S, 0.95 * S], [0.42 * S, 1.05 * S], [0.28 * S, 1.15 * S], [0, 1.15 * S]], 10);
    for (const ez of [-3.2 * S, -5.6 * S]) {
        const stack = makeMesh(`crane_mach_exhaust_${ez > -4.5 * S ? 'f' : 'b'}`, exhaustGeo, matDark);
        stack.position.set(-1.35 * S, L.boomY + 4.05 * S, ez);
        animGroup.add(stack);
    }
    exhaustGeo.dispose();

    // Asymmetric Maintenance Jib Davit on Machinery House Roof (+X rear)
    const davitMast = makeMesh('crane_service_davit_mast', makeRoundedBox(0.32 * S, 2.1 * S, 0.32 * S, 0.04 * S, 1, 2.5), matHazard);
    davitMast.position.set(2.05 * S, L.boomY + 5.05 * S, -6.6 * S);
    const davitArm = makeMesh('crane_service_davit_arm', makeRoundedBox(2.2 * S, 0.28 * S, 0.28 * S, 0.04 * S, 1, 2.5), matHazard);
    davitArm.position.set(2.95 * S, L.boomY + 5.95 * S, -6.6 * S);
    animGroup.add(davitMast, davitArm);

    // 512px Port Identification Signage on Machinery House & Portal Cross-Beam
    const matPortSign = makeCanvasDecal('mat_crane_port_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 88px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PORT STS-04', w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 160, dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.85 });

    const frontArch = animGroup.getObjectByName('crane_portal_cross_sea');
    if (frontArch) {
        mountSurfaceDecal('crane_portal_sign_front', frontArch, matPortSign, [4.6 * S, 0.92 * S], {
            face: '+z', offsetUV: [0, 0], surfaceOffset: 0.018 * S, parent: animGroup
        });
    }
    mountSurfaceDecal('crane_mach_sign_back', machHouse, matPortSign, [3.8 * S, 1.15 * S], {
        face: '-z', offsetUV: [0, 0.15 * S], surfaceOffset: 0.018 * S, parent: animGroup
    });

    // Asymmetric Access Ladder & Landing Platforms on +X Landside Leg
    const landingGeo = makeRoundedBox(1.55 * S, 0.22 * S, 1.55 * S, 0.04 * S, 1, 2.5);
    for (let li = 0; li < 3; li++) {
        const t = (li + 1) / 3.4;
        const lx = L.portalHalfX + (topLegX - L.portalHalfX) * t + 0.85 * S;
        const ly = L.sillY + (L.boomY - L.sillY) * t;
        const lz = -L.legHalfZ + (-topLegZ + L.legHalfZ) * t;
        const plat = makeMesh(`crane_access_landing_${li + 1}`, landingGeo, matDark);
        plat.position.set(lx, ly, lz);
        animGroup.add(plat);
    }
    landingGeo.dispose();
    makeStrutBetween(
        'crane_access_ladder_spine',
        [L.portalHalfX + 0.82 * S, L.sillY + 0.2 * S, -L.legHalfZ],
        [topLegX + 0.82 * S, L.boomY + 0.2 * S, -topLegZ],
        0.16 * S, matSteel, { embed: 0.12 * S, radialSeg: 8, parent: animGroup }
    );

    // 5. Prismatic Trolley, Panoramic Operator Cabin, Hoist Cables & Spreader
    const trolleyPivot = markNamedPart(mountPivotAtLocal('trolley_pivot', animGroup, [0, L.boomY - 0.85 * S, L.trolleyZ], {
        role: 'gantry_trolley',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [-4.5 * S, 8.5 * S] },
        defaultOpenRatio: 0
    }));

    const trolleyFrame = markNamedPart(makeMesh('crane_trolley_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.boomHalfX * 2 - 0.18 * S, 0.68 * S, 3.4 * S, 0.08 * S, 2, 2.5)), matDark));
    trolleyPivot.add(trolleyFrame);

    const cabBody = markNamedPart(makeMesh('crane_operator_cabin', bakeConvexEdgeHighlight(makeRoundedBox(2.25 * S, 2.05 * S, 2.85 * S, 0.12 * S, 2, 2.5)), matTrim));
    cabBody.position.set(0, -1.32 * S, 0.22 * S);
    trolleyPivot.add(cabBody);

    const cabGlassFront = makeMesh('crane_cabin_glass_front', makeRoundedBox(1.88 * S, 1.32 * S, 0.18 * S, 0.04 * S, 1, 2.5), matGlass);
    cabGlassFront.position.set(0, -1.35 * S, 1.62 * S);
    const cabGlassBot = makeMesh('crane_cabin_glass_floor', makeRoundedBox(1.75 * S, 0.16 * S, 1.65 * S, 0.03 * S, 1, 2.5), matGlass);
    cabGlassBot.position.set(0, -2.32 * S, 0.35 * S);
    const cabConsole = makeMesh('crane_cabin_console_glow', makeRoundedBox(1.15 * S, 0.24 * S, 0.36 * S, 0.04 * S, 1, 2.5), matGlow, false);
    cabConsole.position.set(0, -1.68 * S, 1.25 * S);
    const cabAc = makeMesh('crane_cabin_ac_unit', makeRoundedBox(1.12 * S, 0.58 * S, 0.52 * S, 0.05 * S, 1, 2.5), matDark);
    cabAc.position.set(0, -1.15 * S, -1.38 * S);
    trolleyPivot.add(cabGlassFront, cabGlassBot, cabConsole, cabAc);

    const spreaderPivot = markNamedPart(mountPivotAtLocal('spreader_pivot', trolleyPivot, [0, -L.spreaderDrop, 0], {
        role: 'cargo_hoist',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-7.5 * S, 1.5 * S] },
        defaultOpenRatio: 0
    }));

    const spreaderBeam = markNamedPart(makeMesh('crane_spreader_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.contLen + 0.32 * S, 0.62 * S, L.contD + 0.28 * S, 0.07 * S, 2, 2.5)), matHazard));
    spreaderPivot.add(spreaderBeam);

    const flipperGeo = makeRoundedBox(0.36 * S, 0.68 * S, 0.36 * S, 0.04 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const fx = sx * (L.contLen * 0.5 + 0.08 * S);
            const fz = sz * (L.contD * 0.5 + 0.06 * S);
            const flipper = makeMesh(`crane_spreader_flipper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, flipperGeo, matDark);
            flipper.position.set(fx, -0.32 * S, fz);
            spreaderPivot.add(flipper);

            makeStrutBetween(
                `crane_hoist_cable_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * (L.boomHalfX - 0.55 * S), L.spreaderDrop - 0.12 * S, sz * 1.15 * S],
                [sx * (L.contLen * 0.42), 0.26 * S, sz * (L.contD * 0.42)],
                0.055 * S, matSteel, { embed: 0.08 * S, radialSeg: 6, parent: spreaderPivot }
            );
        }
    }
    flipperGeo.dispose();

    // Optional 40ft Corrugated ISO Shipping Container
    if (hasContainer) {
        const containerBox = markNamedPart(makeMesh('crane_iso_container', bakeConvexEdgeHighlight(makeRoundedBox(L.contLen, L.contH, L.contD, 0.06 * S, 2, 2.5)), matContainer));
        containerBox.position.set(0, -L.contH * 0.5 - 0.28 * S, 0);
        spreaderPivot.add(containerBox);

        const ribGeo = makeRoundedBox(0.24 * S, L.contH - 0.36 * S, L.contD + 0.14 * S, 0.03 * S, 1, 2.5);
        for (let ri = -3; ri <= 3; ri++) {
            const rib = makeMesh(`crane_container_rib_${ri + 4}`, ribGeo, matContainer);
            rib.position.set(ri * 1.12 * S, -L.contH * 0.5 - 0.28 * S, 0);
            spreaderPivot.add(rib);
        }
        ribGeo.dispose();

        const cornerGeo = makeRoundedBox(0.36 * S, 0.36 * S, 0.36 * S, 0.04 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const castBot = makeMesh(`crane_cont_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matDark);
                castBot.position.set(sx * (L.contLen * 0.5 - 0.14 * S), -L.contH - 0.14 * S, sz * (L.contD * 0.5 - 0.14 * S));
                spreaderPivot.add(castBot);
            }
        }
        cornerGeo.dispose();
    }

    // 6. Optional Quay Floodlights & Boom Underslung Worklights
    if (hasFloodlights) {
        const podGeo = makeRoundedBox(0.55 * S, 0.92 * S, 0.55 * S, 0.06 * S, 1, 2.5);
        const lensGeo = new THREE.SphereGeometry(0.22 * S, 8, 6);
        for (const { sz, mesh: plinthMesh } of plinthMeshes) {
            for (const fx of [-0.90, 0.90]) {
                const post = makeMesh(`crane_quay_flood_${sz > 0 ? 'sea' : 'land'}_${fx > 0 ? 'l' : 'r'}`, podGeo, matDark);
                placeOnPlinth(post, plinthMesh, { xRatio: fx, zRatio: 0, margin: 0.22 * S, embed: 0.04 * S });
                animGroup.add(post);
                const lens = makeMesh(`crane_quay_lens_${sz > 0 ? 'sea' : 'land'}_${fx > 0 ? 'l' : 'r'}`, lensGeo, matGlow, false);
                lens.position.set(post.position.x, post.position.y + 0.52 * S, post.position.z);
                animGroup.add(lens);
            }
        }
        const boomLampGeo = makeRoundedBox(0.46 * S, 0.24 * S, 0.62 * S, 0.04 * S, 1, 2.5);
        const boomLensGeo = makeRoundedBox(0.36 * S, 0.10 * S, 0.48 * S, 0.02 * S, 1, 2.5);
        for (const bz of [L.boomFrontZ * 0.72, L.boomFrontZ * 0.24, L.boomRearZ * 0.65]) {
            const lamp = makeMesh(`crane_boom_worklight_${bz > 0 ? 'f' : 'b'}_${Math.abs(Math.round(bz))}`, boomLampGeo, matDark);
            lamp.position.set(0, L.boomY + 0.48 * S, bz);
            const bLens = makeMesh(`crane_boom_lens_${bz > 0 ? 'f' : 'b'}_${Math.abs(Math.round(bz))}`, boomLensGeo, matGlow, false);
            bLens.position.set(0, L.boomY + 0.34 * S, bz);
            animGroup.add(lamp, bLens);
        }
        podGeo.dispose(); lensGeo.dispose(); boomLampGeo.dispose(); boomLensGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.railH, L.legHalfZ + 1.2 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.apexY + 1.85 * S, L.apexZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('cargo_slot_1', spreaderPivot, [0, -0.35 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_portal_leg_l', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [L.portalHalfX * 0.90, L.boomY * 0.5, 0], halfExtents: [1.35 * S, L.boomY * 0.5, L.legHalfZ + 0.8 * S]
    });
    addCollider({
        name: 'col_portal_leg_r', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [-L.portalHalfX * 0.90, L.boomY * 0.5, 0], halfExtents: [1.35 * S, L.boomY * 0.5, L.legHalfZ + 0.8 * S]
    });
    addCollider({
        name: 'col_boom_deck', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, L.boomY + 0.4 * S, boomMidZ], halfExtents: [L.boomHalfX + 0.65 * S, 1.25 * S, boomLen * 0.5]
    });
    addCollider({
        name: 'col_apex_tower', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, (L.boomY + L.apexY) * 0.5, L.apexZ], halfExtents: [L.apexHalfX + 0.9 * S, (L.apexY - L.boomY) * 0.5 + 0.9 * S, 3.8 * S]
    });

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