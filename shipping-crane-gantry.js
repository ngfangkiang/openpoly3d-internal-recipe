// Asset: shipping_crane_gantry | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Ship-to-Shore Container Gantry Crane (16D_world_landmark · static_diorama · 28.8m)
// Portal rail bogies, twin-girder boom, apex stays, E-room, sliding trolley cab & optional 40ft container.

export const meta = {
    id: 'shipping_crane_gantry',
    name: 'Shipping Crane Gantry',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 8.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'cargo_hoist'],
    sceneTags: ['crane', 'gantry', 'port', 'harbor', 'container', 'shipping', 'industrial', 'landmark'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'port_vermilion', options: ['port_vermilion', 'maritime_blue', 'harbor_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boomReach: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasContainerLoad: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Port Vermilion STS Hero',
            values: { colorway: 'port_vermilion', accentColor: '', boomReach: 1.0, hasContainerLoad: true, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Harbor Feeder',
            values: { colorway: 'harbor_ochre', accentColor: '', boomReach: 0.85, hasContainerLoad: false, hasFloodlights: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Post-Panamax Maritime',
            values: { colorway: 'maritime_blue', accentColor: '', boomReach: 1.15, hasContainerLoad: true, hasFloodlights: true, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Shift Terminal',
            values: { colorway: 'port_vermilion', accentColor: '#00E5FF', boomReach: 1.05, hasContainerLoad: true, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Unloaded Standby Gantry',
            values: { colorway: 'maritime_blue', accentColor: '#FF9E2C', boomReach: 0.95, hasContainerLoad: false, hasFloodlights: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['shipping_container_stack', 'port_straddle_carrier', 'harbor_control_tower', 'cargo_dock_bollard_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['port_vermilion', 'maritime_blue', 'harbor_ochre'], 'port_vermilion');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boomReach = clamp(options.boomReach, 0.85, 1.15, 1.0);
    const hasContainerLoad = options.hasContainerLoad !== undefined ? Boolean(options.hasContainerLoad) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, boomReach, hasContainerLoad, hasFloodlights, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16D_world_landmark',
        rigClass: 'static_diorama',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        port_vermilion: {
            primary: '#C94236',
            secondary: '#E8EDF2',
            dark: '#2E343D',
            steel: '#B4C0CC',
            hazard: '#E5A92E',
            container: '#245E8C',
            glow: '#FF9E2C'
        },
        maritime_blue: {
            primary: '#265FA8',
            secondary: '#EEF3F8',
            dark: '#28303B',
            steel: '#B8C4D0',
            hazard: '#E8A82C',
            container: '#C44536',
            glow: '#00E5FF'
        },
        harbor_ochre: {
            primary: '#D48A2A',
            secondary: '#F2EFE9',
            dark: '#2B3038',
            steel: '#AEB9C4',
            hazard: '#D94336',
            container: '#2E7052',
            glow: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.port_vermilion;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        boomReach,
        hasContainerLoad,
        hasFloodlights,
        rWheel: 0.42 * S,
        bogieH: 1.05 * S,
        sillY: 1.65 * S,
        sillH: 1.12 * S,
        sillD: 1.18 * S,
        portalHalfW: 5.2 * S,
        railHalfZ: 5.3 * S,
        portalY: 8.6 * S,
        boomY: 17.6 * S,
        boomHalfW: 3.15 * S,
        boomH: 1.28 * S,
        boomW: 0.88 * S,
        boomFwdZ: 14.2 * S * boomReach,
        boomBackZ: 9.0 * S,
        apexY: 26.6 * S,
        apexHalfW: 2.35 * S,
        mastTopY: 28.6 * S,
        eroomW: 5.6 * S,
        eroomH: 3.35 * S,
        eroomD: 5.4 * S,
        eroomZ: -1.45 * S,
        trolleyRestZ: 6.2 * S * boomReach,
        spreaderLocalY: hasContainerLoad ? -7.2 * S : -5.4 * S,
        contW: 8.2 * S,
        contH: 2.52 * S,
        contD: 2.42 * S,
        rSheave: 0.62 * S,
        rReel: 0.72 * S,
        rBeacon: 0.28 * S
    });

    const matPrimary = makeMat('mat_crane_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.56, microKind: 'panel_lines'
    });
    const matSecondary = makeMat('mat_crane_secondary', 'secondary_trim', {
        color: pal.secondary, roughness: 0.48, metalness: 0.24, hdrMetalness: 0.44, microKind: 'panel_lines'
    });
    const matDark = makeMat('mat_crane_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.50, metalness: 0.46, hdrMetalness: 0.76
    });
    const matSteel = makeMat('mat_crane_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWheel = makeMat('mat_crane_wheel', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matHazard = makeMat('mat_crane_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.46, metalness: 0.14
    });
    const matConcrete = makeMat('mat_crane_pad', 'stone_mineral', {
        color: '#484E57', roughness: 0.88, metalness: 0.04
    });
    const matContainer = makeMat('mat_crane_container', 'primary_surface', {
        color: pal.container, roughness: 0.54, metalness: 0.26, hdrMetalness: 0.48, microKind: 'panel_lines'
    });
    const matGlass = makeMat('mat_crane_glass', 'glass_clear', {
        color: '#7CC6EB', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.56, depthWrite: false
    });
    const matGlow = makeMat('mat_crane_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matFlood = makeMat('mat_crane_flood', 'emissive_core', {
        color: '#FFF4D8', roughness: 0.12, metalness: 0.06,
        emissive: '#FFE8B8', emissiveIntensity: nightMode ? 1.85 : 0.22,
        dayEmissive: '#FFE8B8', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FFE8B8', nightEmissiveIntensity: 1.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.port_vermilion;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crane_primary) matByName.mat_crane_primary.color.set(p.primary);
        if (matByName.mat_crane_secondary) matByName.mat_crane_secondary.color.set(p.secondary);
        if (matByName.mat_crane_hazard) matByName.mat_crane_hazard.color.set(p.hazard);
        if (matByName.mat_crane_container) matByName.mat_crane_container.color.set(p.container);
        if (matByName.mat_crane_beacon) {
            matByName.mat_crane_beacon.color.set(g);
            setDayEmissive(matByName.mat_crane_beacon, g, 0.30);
            setNightEmissive(matByName.mat_crane_beacon, g, 1.75);
        }
        if (matByName.mat_crane_flood) {
            setDayEmissive(matByName.mat_crane_flood, '#FFE8B8', 0.22);
            setNightEmissive(matByName.mat_crane_flood, '#FFE8B8', 1.85);
        }
    });

    // 1. Quay Rail Pads, Bogie Trucks & Sill Beams
    const sillTotalW = L.portalHalfW * 2 + 2.4 * S;
    const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(sillTotalW, L.sillH, L.sillD, 0.08 * S, 2, 2.5));
    const railPadGeo = makeRoundedBox(sillTotalW + 1.4 * S, 0.16 * S, 1.56 * S, 0.04 * S, 1, 2.5);
    const railSteelGeo = makeRoundedBox(sillTotalW + 1.2 * S, 0.14 * S, 0.22 * S, 0.03 * S, 1, 2.5);
    const bogieFrameGeo = makeRoundedBox(2.35 * S, 0.72 * S, 0.92 * S, 0.06 * S, 2, 2.5);
    const bumperGeo = makeRoundedBox(0.32 * S, 0.62 * S, 0.84 * S, 0.05 * S, 1, 2.5);
    const wheelGeo = makeLatheProfile([
        [0, -0.18 * S], [L.rWheel * 1.12, -0.18 * S], [L.rWheel * 1.12, -0.11 * S],
        [L.rWheel, -0.10 * S], [L.rWheel, 0.10 * S], [L.rWheel * 1.12, 0.11 * S],
        [L.rWheel * 1.12, 0.18 * S], [0, 0.18 * S]
    ], 14);
    wheelGeo.rotateX(Math.PI * 0.5);

    for (const sz of [-1, 1]) {
        const tagZ = sz > 0 ? 'sea' : 'land';
        const zRail = sz * L.railHalfZ;

        const pad = makeMesh(`crane_rail_pad_${tagZ}`, railPadGeo, matConcrete);
        pad.position.set(0, 0.08 * S, zRail);
        animGroup.add(pad);

        const railBar = makeMesh(`crane_rail_track_${tagZ}`, railSteelGeo, matSteel);
        railBar.position.set(0, 0.21 * S, zRail);
        animGroup.add(railBar);

        const sill = markNamedPart(makeMesh(`crane_sill_beam_${tagZ}`, sillGeo, matPrimary));
        sill.position.set(0, L.sillY, zRail);
        animGroup.add(sill);

        for (const sx of [-1, 1]) {
            const tagX = sx > 0 ? 'l' : 'r';
            const bx = sx * L.portalHalfW;
            const bogie = markNamedPart(makeMesh(`crane_bogie_${tagZ}_${tagX}`, bogieFrameGeo, matDark));
            bogie.position.set(bx, 0.78 * S, zRail);
            animGroup.add(bogie);

            const bumper = makeMesh(`crane_bumper_${tagZ}_${tagX}`, bumperGeo, matHazard);
            bumper.position.set(bx + sx * 1.28 * S, 0.78 * S, zRail);
            animGroup.add(bumper);

            for (const wx of [-0.68 * S, 0.68 * S]) {
                const wTag = wx > 0 ? 'a' : 'b';
                const wh = makeMesh(`crane_wheel_${tagZ}_${tagX}_${wTag}`, wheelGeo, matWheel);
                wh.position.set(bx + wx, L.rWheel + 0.24 * S, zRail);
                animGroup.add(wh);
            }
        }
    }
    sillGeo.dispose(); railPadGeo.dispose(); railSteelGeo.dispose();
    bogieFrameGeo.dispose(); bumperGeo.dispose(); wheelGeo.dispose();

    // Asymmetric Focal Accent 1: Cable Reel Drum & Power Cabinet on -X Landside Sill + Boarding Stair on -X Seaside
    const cabPower = markNamedPart(makeMesh('crane_power_cabinet', makeRecessedPanel(1.35 * S, 1.85 * S, 1.15 * S, 0.14 * S, 0.18 * S, 0.04 * S, { upAxis: '-x' }), matSecondary));
    cabPower.position.set(-L.portalHalfW - 0.15 * S, L.sillY + L.sillH * 0.5 + 0.88 * S, -L.railHalfZ);
    animGroup.add(cabPower);

    const reelGeo = makeLatheProfile([
        [0, -0.34 * S], [L.rReel, -0.34 * S], [L.rReel, -0.24 * S],
        [L.rReel * 0.68, -0.22 * S], [L.rReel * 0.68, 0.22 * S],
        [L.rReel, 0.24 * S], [L.rReel, 0.34 * S], [0, 0.34 * S]
    ], 14);
    reelGeo.rotateZ(Math.PI * 0.5);
    const cableReel = markNamedPart(makeMesh('crane_cable_reel', reelGeo, matHazard));
    cableReel.position.set(-L.portalHalfW + 1.35 * S, L.sillY + L.sillH * 0.5 + L.rReel * 0.82, -L.railHalfZ);
    animGroup.add(cableReel);
    reelGeo.dispose();

    const stairHousing = makeMesh('crane_boarding_stair', makeRoundedBox(0.95 * S, 6.4 * S, 0.85 * S, 0.05 * S, 1, 2.5), matDark);
    stairHousing.position.set(-L.portalHalfW + 0.18 * S, L.sillY + 3.55 * S, L.railHalfZ + 0.52 * S);
    stairHousing.rotation.z = -0.11;
    animGroup.add(stairHousing);

    // 2. Portal A-Frame Box-Girder Legs & Cross-Bracing
    const legTopZ = L.railHalfZ * 0.72;
    const legProfile = [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]];
    for (const sx of [-1, 1]) {
        const tagX = sx > 0 ? 'l' : 'r';
        for (const sz of [-1, 1]) {
            const tagZ = sz > 0 ? 'sea' : 'land';
            const legPath = [
                [sx * L.portalHalfW, L.sillY + 0.25 * S, sz * L.railHalfZ],
                [sx * (L.portalHalfW * 0.55 + L.boomHalfW * 0.45), L.portalY, sz * (L.railHalfZ * 0.86)],
                [sx * L.boomHalfW, L.boomY + 0.15 * S, sz * legTopZ]
            ];
            const legGeo = bakeConvexEdgeHighlight(makeLoftSurface(legPath, [
                { t: 0, profile: legProfile, scaleX: 1.05 * S, scaleY: 1.05 * S },
                { t: 0.5, profile: legProfile, scaleX: 0.92 * S, scaleY: 0.92 * S },
                { t: 1, profile: legProfile, scaleX: 0.84 * S, scaleY: 0.84 * S }
            ], { tubularSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }));
            animGroup.add(markNamedPart(makeMesh(`crane_portal_leg_${tagZ}_${tagX}`, legGeo, matPrimary)));
            legGeo.dispose();
        }
    }

    const portalSpanX = (L.portalHalfW * 0.55 + L.boomHalfW * 0.45) * 2;
    const portalZAtMid = L.railHalfZ * 0.86;
    const portalBeamXGeo = bakeConvexEdgeHighlight(makeRoundedBox(portalSpanX + 0.55 * S, 1.02 * S, 0.86 * S, 0.06 * S, 2, 2.5));
    const portalBeamZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.82 * S, 0.96 * S, portalZAtMid * 2 + 0.45 * S, 0.06 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const pBeamX = markNamedPart(makeMesh(`crane_portal_tie_x_${sz > 0 ? 'sea' : 'land'}`, portalBeamXGeo, matSecondary));
        pBeamX.position.set(0, L.portalY, sz * portalZAtMid);
        animGroup.add(pBeamX);
    }
    for (const sx of [-1, 1]) {
        const xMid = sx * (portalSpanX * 0.5);
        const pBeamZ = markNamedPart(makeMesh(`crane_portal_tie_z_${sx > 0 ? 'l' : 'r'}`, portalBeamZGeo, matPrimary));
        pBeamZ.position.set(xMid, L.portalY + 0.06 * S, 0);
        animGroup.add(pBeamZ);

        // Diagonal K-braces on side portal bays
        makeStrutBetween(`crane_kbrace_sea_${sx > 0 ? 'l' : 'r'}`,
            [xMid, L.portalY, 0], [sx * L.boomHalfW, L.boomY - 0.25 * S, legTopZ],
            0.22 * S, matSecondary, { embed: 0.12 * S, radialSeg: 8, parent: animGroup });
        makeStrutBetween(`crane_kbrace_land_${sx > 0 ? 'l' : 'r'}`,
            [xMid, L.portalY, 0], [sx * L.boomHalfW, L.boomY - 0.25 * S, -legTopZ],
            0.22 * S, matSecondary, { embed: 0.12 * S, radialSeg: 8, parent: animGroup });
    }
    portalBeamXGeo.dispose(); portalBeamZGeo.dispose();

    // Maintenance Walkway Deck at Portal Level
    const walkDeck = makeMesh('crane_portal_walkway', makeRoundedBox(portalSpanX - 0.8 * S, 0.22 * S, 1.25 * S, 0.04 * S, 1, 2.5), matDark);
    walkDeck.position.set(0, L.portalY + 0.58 * S, portalZAtMid - 0.72 * S);
    const walkRail = makeMesh('crane_portal_handrail', makeRoundedBox(portalSpanX - 0.85 * S, 0.10 * S, 0.10 * S, 0.02 * S, 1, 2.5), matHazard);
    walkRail.position.set(0, L.portalY + 1.52 * S, portalZAtMid - 1.24 * S);
    animGroup.add(walkDeck, walkRail);
    for (let px = -3; px <= 3; px += 2) {
        const post = makeMesh(`crane_walk_post_${px + 4}`, makeRoundedBox(0.09 * S, 0.96 * S, 0.09 * S, 0.02 * S, 1, 2.5), matHazard);
        post.position.set(px * 1.15 * S, L.portalY + 1.06 * S, portalZAtMid - 1.24 * S);
        animGroup.add(post);
    }

    // 3. Main Twin-Girder Boom (Seaward +Z Cantilever & Landward -Z Backreach)
    const boomTotalLen = L.boomFwdZ + L.boomBackZ;
    const boomCenterZ = (L.boomFwdZ - L.boomBackZ) * 0.5;
    const boomGirderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boomW, L.boomH, boomTotalLen, 0.07 * S, 2, 2.55));
    const boomRailCapGeo = makeRoundedBox(0.32 * S, 0.16 * S, boomTotalLen - 0.4 * S, 0.03 * S, 1, 2.5);
    const bufferGeo = makeRoundedBox(L.boomW + 0.16 * S, 0.72 * S, 0.46 * S, 0.06 * S, 1, 2.5);

    for (const sx of [-1, 1]) {
        const tagX = sx > 0 ? 'l' : 'r';
        const girder = markNamedPart(makeMesh(`crane_boom_girder_${tagX}`, boomGirderGeo, matPrimary));
        girder.position.set(sx * L.boomHalfW, L.boomY, boomCenterZ);
        animGroup.add(girder);

        const cap = makeMesh(`crane_boom_rail_${tagX}`, boomRailCapGeo, matSteel);
        cap.position.set(sx * L.boomHalfW, L.boomY - L.boomH * 0.5 - 0.05 * S, boomCenterZ);
        animGroup.add(cap);

        const bufF = makeMesh(`crane_boom_buffer_f_${tagX}`, bufferGeo, matHazard);
        bufF.position.set(sx * L.boomHalfW, L.boomY, L.boomFwdZ + 0.14 * S);
        const bufB = makeMesh(`crane_boom_buffer_b_${tagX}`, bufferGeo, matHazard);
        bufB.position.set(sx * L.boomHalfW, L.boomY, -L.boomBackZ - 0.14 * S);
        animGroup.add(bufF, bufB);
    }
    boomGirderGeo.dispose(); boomRailCapGeo.dispose(); bufferGeo.dispose();

    const tieGeo = makeRoundedBox(L.boomHalfW * 2 - 0.3 * S, 0.54 * S, 0.56 * S, 0.05 * S, 1, 2.5);
    const tieZPositions = [-L.boomBackZ + 0.8 * S, -L.boomBackZ * 0.45, 0, L.boomFwdZ * 0.28, L.boomFwdZ * 0.56, L.boomFwdZ * 0.82, L.boomFwdZ - 0.65 * S];
    for (let i = 0; i < tieZPositions.length; i++) {
        const tie = makeMesh(`crane_boom_tie_${i + 1}`, tieGeo, matSecondary);
        tie.position.set(0, L.boomY + 0.42 * S, tieZPositions[i]);
        animGroup.add(tie);
    }
    tieGeo.dispose();

    // Boom Hinge Pin Knuckles (where seaward boom folds up for tall vessels)
    const hingeGeo = makeLatheProfile([[0, -0.58 * S], [0.46 * S, -0.58 * S], [0.46 * S, 0.58 * S], [0, 0.58 * S]], 12);
    hingeGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const kn = makeMesh(`crane_boom_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matDark);
        kn.position.set(sx * L.boomHalfW, L.boomY + 0.10 * S, legTopZ);
        animGroup.add(kn);
    }
    hingeGeo.dispose();

    // Asymmetric Focal Accent 2: Full-Length Catwalk & Safety Railing on +X Side of Boom
    const boomWalk = makeMesh('crane_boom_catwalk', makeRoundedBox(0.88 * S, 0.16 * S, boomTotalLen - 1.2 * S, 0.03 * S, 1, 2.5), matDark);
    boomWalk.position.set(L.boomHalfW + L.boomW * 0.5 + 0.42 * S, L.boomY + L.boomH * 0.35, boomCenterZ);
    const boomRailTop = makeMesh('crane_boom_handrail', makeRoundedBox(0.09 * S, 0.09 * S, boomTotalLen - 1.4 * S, 0.02 * S, 1, 2.5), matHazard);
    boomRailTop.position.set(L.boomHalfW + L.boomW * 0.5 + 0.82 * S, L.boomY + L.boomH * 0.35 + 1.05 * S, boomCenterZ);
    animGroup.add(boomWalk, boomRailTop);

    // 4. Upper Machinery House (E-Room) + 512px Port Signage Decals
    const eroomY = L.boomY + L.boomH * 0.5 + L.eroomH * 0.5 - 0.04 * S;
    const eroom = markNamedPart(makeMesh('crane_machinery_house', bakeConvexEdgeHighlight(makeRoundedBox(L.eroomW, L.eroomH, L.eroomD, 0.12 * S, 2, 2.55)), matSecondary));
    eroom.position.set(0, eroomY, L.eroomZ);
    animGroup.add(eroom);

    const eroomRoofCap = makeMesh('crane_eroom_roof_cap', makeRoundedBox(L.eroomW - 0.32 * S, 0.28 * S, L.eroomD - 0.32 * S, 0.06 * S, 1, 2.5), matDark);
    eroomRoofCap.position.set(0, eroomY + L.eroomH * 0.5 + 0.10 * S, L.eroomZ);
    const hvacUnit = makeMesh('crane_eroom_hvac', makeRoundedBox(1.85 * S, 0.78 * S, 1.45 * S, 0.08 * S, 2, 2.5), matSteel);
    hvacUnit.position.set(-1.15 * S, eroomY + L.eroomH * 0.5 + 0.56 * S, L.eroomZ - 0.95 * S);
    const eroomDoor = makeMesh('crane_eroom_rear_door', makeRecessedPanel(1.35 * S, 2.15 * S, 0.36 * S, 0.16 * S, 0.22 * S, 0.04 * S, { upAxis: '-z' }), matDark);
    eroomDoor.position.set(1.25 * S, eroomY - 0.42 * S, L.eroomZ - L.eroomD * 0.5 - 0.04 * S);
    animGroup.add(eroomRoofCap, hvacUnit, eroomDoor);

    for (const sx of [-1, 1]) {
        const louver = makeMesh(`crane_eroom_louver_${sx > 0 ? 'l' : 'r'}`, makeRecessedPanel(0.28 * S, 1.05 * S, 1.85 * S, 0.12 * S, 0.16 * S, 0.03 * S, { upAxis: sx > 0 ? '+x' : '-x' }), matDark);
        louver.position.set(sx * (L.eroomW * 0.5 + 0.04 * S), eroomY - 0.65 * S, L.eroomZ - 1.25 * S);
        animGroup.add(louver);
    }

    const matPortSign = makeCanvasDecal('mat_crane_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D232C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.fillRect(0, 0, w, 24);
        ctx2d.fillRect(0, h - 24, w, 24);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PORT-04 STS', w * 0.5, h * 0.52, w - 48);
    }, { width: 512, height: 160, dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08, nightEmissive: '#FFF2D6', nightEmissiveIntensity: 0.65 });
    mountSurfaceDecal('crane_sign_l', eroom, matPortSign, [3.6 * S, 1.08 * S], { face: '+x', offsetUV: [0.45 * S, 0.55 * S], surfaceOffset: 0.022 * S, parent: animGroup });
    mountSurfaceDecal('crane_sign_r', eroom, matPortSign, [3.6 * S, 1.08 * S], { face: '-x', offsetUV: [-0.45 * S, 0.55 * S], surfaceOffset: 0.022 * S, parent: animGroup });

    // 5. Apex A-Frame Tower, Sheave Pulley Beam, Stay Cables & Aviation Beacon
    const apexZ = -0.35 * S;
    for (const sx of [-1, 1]) {
        const tagX = sx > 0 ? 'l' : 'r';
        for (const sz of [-1, 1]) {
            const tagZ = sz > 0 ? 'sea' : 'land';
            const mastPath = [
                [sx * L.boomHalfW, L.boomY + 0.35 * S, sz * legTopZ],
                [sx * L.apexHalfW, L.apexY, apexZ]
            ];
            const mastGeo = bakeConvexEdgeHighlight(makeLoftSurface(mastPath, [
                { t: 0, profile: legProfile, scaleX: 0.72 * S, scaleY: 0.72 * S },
                { t: 1, profile: legProfile, scaleX: 0.58 * S, scaleY: 0.58 * S }
            ], { tubularSeg: 4, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }));
            animGroup.add(markNamedPart(makeMesh(`crane_apex_leg_${tagZ}_${tagX}`, mastGeo, matPrimary)));
            mastGeo.dispose();
        }
    }

    const apexBeam = markNamedPart(makeMesh('crane_apex_head_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.apexHalfW * 2 + 1.15 * S, 0.96 * S, 1.35 * S, 0.08 * S, 2, 2.55)), matSecondary));
    apexBeam.position.set(0, L.apexY + 0.22 * S, apexZ);
    animGroup.add(apexBeam);

    const sheaveGeo = makeLatheProfile([
        [0, -0.18 * S], [L.rSheave, -0.18 * S], [L.rSheave * 0.84, 0], [L.rSheave, 0.18 * S], [0, 0.18 * S]
    ], 14);
    sheaveGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const sh = makeMesh(`crane_apex_sheave_${sx > 0 ? 'l' : 'r'}`, sheaveGeo, matSteel);
        sh.position.set(sx * L.apexHalfW, L.apexY + 0.52 * S, apexZ + 0.42 * S);
        animGroup.add(sh);

        // Twin Forestay Tension Rods (apex -> mid-boom & boom tip)
        makeStrutBetween(`crane_forestay_tip_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.apexHalfW, L.apexY + 0.20 * S, apexZ + 0.35 * S],
            [sx * L.boomHalfW, L.boomY + 0.48 * S, L.boomFwdZ - 0.85 * S],
            0.12 * S, matSteel, { embed: 0.12 * S, radialSeg: 8, parent: animGroup });
        makeStrutBetween(`crane_forestay_mid_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.apexHalfW, L.apexY + 0.15 * S, apexZ + 0.35 * S],
            [sx * L.boomHalfW, L.boomY + 0.48 * S, L.boomFwdZ * 0.56],
            0.11 * S, matSteel, { embed: 0.12 * S, radialSeg: 8, parent: animGroup });

        // Twin Backstay Tension Rods (apex -> landward backreach)
        makeStrutBetween(`crane_backstay_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.apexHalfW, L.apexY + 0.20 * S, apexZ - 0.35 * S],
            [sx * L.boomHalfW, L.boomY + 0.48 * S, -L.boomBackZ + 0.85 * S],
            0.13 * S, matSteel, { embed: 0.12 * S, radialSeg: 8, parent: animGroup });
    }
    sheaveGeo.dispose();

    // Aviation Warning Mast & Emissive Beacon
    const avMast = makeMesh('crane_aviation_mast', makeLatheProfile([[0, 0], [0.16 * S, 0], [0.09 * S, 1.55 * S], [0, 1.55 * S]], 10), matDark);
    avMast.position.set(0, L.apexY + 0.66 * S, apexZ);
    const beaconDome = makeMesh('crane_aviation_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 8), matGlow, false);
    beaconDome.position.set(0, L.mastTopY - 0.22 * S, apexZ);
    const tipBeacon = makeMesh('crane_boom_tip_beacon', new THREE.SphereGeometry(0.20 * S, 10, 8), matGlow, false);
    tipBeacon.position.set(0, L.boomY + 0.82 * S, L.boomFwdZ - 0.65 * S);
    animGroup.add(avMast, beaconDome, tipBeacon);

    // 6. Articulated Trolley Carriage, Panoramic Operator Cab, Spreader & Optional Container
    const trolleyPivot = markNamedPart(mountPivotAtLocal('trolley_pivot', animGroup, [0, L.boomY - 0.72 * S, 0], {
        role: 'trolley_slide',
        kind: 'prismatic_slide',
        order: 'XYZ',
        axes: ['z'],
        limitsMeters: { z: [-L.boomBackZ * 0.55, L.boomFwdZ * 0.78] },
        defaultOpenRatio: 0.45
    }));
    const trolleyOffset = makeOffsetGroup(trolleyPivot, 'trolley_offset', { rot: [0, 0, 0], pos: [0, 0, L.trolleyRestZ] });

    const carriage = markNamedPart(makeMesh('crane_trolley_carriage', bakeConvexEdgeHighlight(makeRoundedBox(L.boomHalfW * 2 + 0.35 * S, 0.72 * S, 3.35 * S, 0.08 * S, 2, 2.5)), matDark));
    trolleyOffset.add(carriage);

    const rollerGeo = makeLatheProfile([[0, -0.14 * S], [0.28 * S, -0.14 * S], [0.28 * S, 0.14 * S], [0, 0.14 * S]], 10);
    rollerGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const rol = makeMesh(`crane_trolley_roller_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rollerGeo, matSteel);
            rol.position.set(sx * L.boomHalfW, 0.24 * S, sz * 1.15 * S);
            trolleyOffset.add(rol);
        }
    }
    rollerGeo.dispose();

    // Panoramic Operator Cab Slung Under Trolley
    const cabBody = markNamedPart(makeMesh('crane_operator_cab', bakeConvexEdgeHighlight(makeRoundedBox(2.25 * S, 2.15 * S, 2.65 * S, 0.12 * S, 2, 2.55)), matSecondary));
    cabBody.position.set(0, -1.32 * S, 0.15 * S);
    const cabRoofPod = makeMesh('crane_cab_ac_pod', makeRoundedBox(1.35 * S, 0.42 * S, 1.25 * S, 0.06 * S, 1, 2.5), matPrimary);
    cabRoofPod.position.set(0, -0.18 * S, -0.25 * S);
    const cabGlassFront = makeMesh('crane_cab_glass_front', makeRoundedBox(1.92 * S, 1.48 * S, 0.12 * S, 0.04 * S, 1, 2.5), matGlass, false);
    cabGlassFront.position.set(0, -1.36 * S, 1.44 * S);
    const cabGlassL = makeMesh('crane_cab_glass_l', makeRoundedBox(0.12 * S, 1.25 * S, 1.85 * S, 0.04 * S, 1, 2.5), matGlass, false);
    cabGlassL.position.set(1.10 * S, -1.30 * S, 0.25 * S);
    const cabGlassR = makeMesh('crane_cab_glass_r', makeRoundedBox(0.12 * S, 1.25 * S, 1.85 * S, 0.04 * S, 1, 2.5), matGlass, false);
    cabGlassR.position.set(-1.10 * S, -1.30 * S, 0.25 * S);
    const cabConsole = makeMesh('crane_cab_console_glow', makeRoundedBox(1.25 * S, 0.36 * S, 0.52 * S, 0.04 * S, 1, 2.5), matGlow, false);
    cabConsole.position.set(0, -1.85 * S, 0.92 * S);
    trolleyOffset.add(cabBody, cabRoofPod, cabGlassFront, cabGlassL, cabGlassR, cabConsole);

    // Telescopic Spreader Frame & 4 Wire Hoist Cables
    const spreaderW = L.contW + 0.35 * S;
    const spreaderD = L.contD + 0.28 * S;
    const spreaderMain = markNamedPart(makeMesh('crane_spreader_frame', bakeConvexEdgeHighlight(makeRoundedBox(spreaderW, 0.56 * S, spreaderD, 0.07 * S, 2, 2.5)), matHazard));
    spreaderMain.position.set(0, L.spreaderLocalY, 0);
    trolleyOffset.add(spreaderMain);

    const flipperGeo = makeRoundedBox(0.42 * S, 0.48 * S, 0.34 * S, 0.04 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const fx = sx * (spreaderW * 0.48);
            const fz = sz * (spreaderD * 0.46);
            const flip = makeMesh(`crane_spreader_flipper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, flipperGeo, matDark);
            flip.position.set(fx, L.spreaderLocalY - 0.16 * S, fz);
            trolleyOffset.add(flip);

            makeStrutBetween(`crane_hoist_cable_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * (L.boomHalfW * 0.72), -0.20 * S, sz * 1.15 * S],
                [sx * (spreaderW * 0.36), L.spreaderLocalY + 0.24 * S, sz * (spreaderD * 0.38)],
                0.045 * S, matSteel, { embed: 0.06 * S, radialSeg: 6, parent: trolleyOffset });
        }
    }
    flipperGeo.dispose();

    // Optional Hoisted 40ft Shipping Container (Aligned Along X to Clear Portal Span)
    if (L.hasContainerLoad) {
        const contY = L.spreaderLocalY - 0.28 * S - L.contH * 0.5;
        const contBody = markNamedPart(makeMesh('crane_hoisted_container', bakeConvexEdgeHighlight(makeRoundedBox(L.contW, L.contH, L.contD, 0.06 * S, 2, 2.5)), matContainer));
        contBody.position.set(0, contY, 0);
        trolleyOffset.add(contBody);

        const ribGeo = makeRoundedBox(0.24 * S, L.contH - 0.36 * S, 0.10 * S, 0.02 * S, 1, 2.5);
        for (let r = -3; r <= 3; r++) {
            for (const sz of [-1, 1]) {
                const rib = makeMesh(`crane_cont_rib_${r + 4}_${sz > 0 ? 'f' : 'b'}`, ribGeo, matContainer);
                rib.position.set(r * 1.05 * S, contY, sz * (L.contD * 0.5 + 0.03 * S));
                trolleyOffset.add(rib);
            }
        }
        ribGeo.dispose();

        const castGeo = makeRoundedBox(0.32 * S, 0.32 * S, 0.32 * S, 0.03 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const cast = makeMesh(`crane_cont_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, castGeo, matDark);
                cast.position.set(sx * (L.contW * 0.49), contY + L.contH * 0.46, sz * (L.contD * 0.49));
                trolleyOffset.add(cast);
            }
        }
        castGeo.dispose();

        const matContLogo = makeCanvasDecal('mat_crane_cont_logo', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.fillStyle = '#F2F6FA';
            ctx2d.font = 'bold 64px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('OCEANLINE 40', w * 0.5, h * 0.5, w - 32);
        }, { width: 512, height: 128 });
        mountSurfaceDecal('crane_cont_decal_f', contBody, matContLogo, [4.6 * S, 1.05 * S], { face: '+z', offsetUV: [0, 0.08 * S], surfaceOffset: 0.095 * S, parent: trolleyOffset });
        mountSurfaceDecal('crane_cont_decal_b', contBody, matContLogo, [4.6 * S, 1.05 * S], { face: '-z', offsetUV: [0, 0.08 * S], surfaceOffset: 0.095 * S, parent: trolleyOffset });
    }

    // 7. Optional Floodlight Banks & Quay Safety Bollards
    if (L.hasFloodlights) {
        const lampHousingGeo = makeRoundedBox(0.95 * S, 0.46 * S, 0.52 * S, 0.05 * S, 1, 2.5);
        const lampLensGeo = makeRoundedBox(0.78 * S, 0.14 * S, 0.38 * S, 0.03 * S, 1, 2.5);
        const floodPositions = [
            [-L.boomHalfW, L.boomY - L.boomH * 0.5 - 0.24 * S, L.boomFwdZ * 0.45],
            [L.boomHalfW, L.boomY - L.boomH * 0.5 - 0.24 * S, L.boomFwdZ * 0.45],
            [-L.boomHalfW, L.boomY - L.boomH * 0.5 - 0.24 * S, -L.boomBackZ * 0.55],
            [L.boomHalfW, L.boomY - L.boomH * 0.5 - 0.24 * S, -L.boomBackZ * 0.55]
        ];
        for (let fi = 0; fi < floodPositions.length; fi++) {
            const [fx, fy, fz] = floodPositions[fi];
            const house = makeMesh(`crane_flood_house_${fi + 1}`, lampHousingGeo, matDark);
            house.position.set(fx, fy, fz);
            const lens = makeMesh(`crane_flood_lens_${fi + 1}`, lampLensGeo, matFlood, false);
            lens.position.set(fx, fy - 0.22 * S, fz);
            animGroup.add(house, lens);
        }
        lampHousingGeo.dispose(); lampLensGeo.dispose();

        const bollardGeo = makeLatheProfile([[0, 0], [0.34 * S, 0], [0.34 * S, 0.18 * S], [0.22 * S, 0.22 * S], [0.22 * S, 1.12 * S], [0.26 * S, 1.16 * S], [0, 1.24 * S]], 10);
        const bolLensGeo = new THREE.SphereGeometry(0.16 * S, 8, 6);
        for (const sx of [-1, 1]) {
            const bx = sx * (L.portalHalfW + 1.55 * S);
            const bol = makeMesh(`crane_quay_bollard_${sx > 0 ? 'l' : 'r'}`, bollardGeo, matHazard);
            bol.position.set(bx, 0.16 * S, L.railHalfZ);
            const bLens = makeMesh(`crane_quay_bollard_glow_${sx > 0 ? 'l' : 'r'}`, bolLensGeo, matGlow, false);
            bLens.position.set(bx, 1.44 * S, L.railHalfZ);
            animGroup.add(bol, bLens);
        }
        bollardGeo.dispose(); bolLensGeo.dispose();
    }

    // 8. Standard Sockets & Passable Portal Colliders (6 Analytical Boxes)
    addSocket('front_entry', animGroup, [-L.portalHalfW + 0.18 * S, 0.25 * S, L.railHalfZ + 1.25 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('roof_mount', animGroup, [0, L.mastTopY + 0.15 * S, apexZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('cargo_slot_1', trolleyOffset, [0, L.spreaderLocalY - 0.35 * S, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addCollider({ name: 'col_sill_sea', type: 'box', parentNode: animGroup, center: [0, 1.15 * S, L.railHalfZ], halfExtents: [sillTotalW * 0.5, 1.15 * S, 0.85 * S], layer: 'architecture' });
    addCollider({ name: 'col_sill_land', type: 'box', parentNode: animGroup, center: [0, 1.15 * S, -L.railHalfZ], halfExtents: [sillTotalW * 0.5, 1.15 * S, 0.85 * S], layer: 'architecture' });
    addCollider({ name: 'col_portal_left', type: 'box', parentNode: animGroup, center: [L.portalHalfW * 0.82, 9.6 * S, 0], halfExtents: [1.45 * S, 8.6 * S, L.railHalfZ + 0.5 * S], layer: 'architecture' });
    addCollider({ name: 'col_portal_right', type: 'box', parentNode: animGroup, center: [-L.portalHalfW * 0.82, 9.6 * S, 0], halfExtents: [1.45 * S, 8.6 * S, L.railHalfZ + 0.5 * S], layer: 'architecture' });
    addCollider({ name: 'col_boom_deck', type: 'box', parentNode: animGroup, center: [0, L.boomY + 1.1 * S, boomCenterZ], halfExtents: [L.boomHalfW + 1.1 * S, 2.4 * S, boomTotalLen * 0.5], layer: 'architecture' });
    addCollider({ name: 'col_apex_mast', type: 'box', parentNode: animGroup, center: [0, (L.boomY + L.mastTopY) * 0.5, apexZ], halfExtents: [L.apexHalfW + 0.7 * S, (L.mastTopY - L.boomY) * 0.5, 3.2 * S], layer: 'architecture' });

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