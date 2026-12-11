// Asset: harbor_gantry_crane | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Ship-to-Shore (STS) Container Gantry Crane — 16D World Landmark (28m Portal + Cantilever Boom)
// Features: A-Frame Box-Girder Portal, Prismatic Trolley & Glass Cab, Cable Stays, Optional 40ft ISO Container & Floodlights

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
    placement: { surface: 'floor', clearanceRadius: 14.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'cargo_hoist'],
    sceneTags: ['harbor', 'port', 'gantry', 'crane', 'shipping', 'container', 'industrial', 'landmark'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'port_crimson', options: ['port_crimson', 'maritime_blue', 'hazard_yellow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boomLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasCargoContainer: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Port Crimson STS Crane',
            values: { colorway: 'port_crimson', accentColor: '', boomLength: 1.0, hasCargoContainer: true, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Quay Crane',
            values: { colorway: 'hazard_yellow', accentColor: '', boomLength: 0.85, hasCargoContainer: false, hasFloodlights: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Super-Post-Panamax',
            values: { colorway: 'maritime_blue', accentColor: '', boomLength: 1.2, hasCargoContainer: true, hasFloodlights: true, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Shift Terminal',
            values: { colorway: 'port_crimson', accentColor: '#00E5FF', boomLength: 1.05, hasCargoContainer: true, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Unloaded Standby Rig',
            values: { colorway: 'maritime_blue', accentColor: '#FF9E2C', boomLength: 1.1, hasCargoContainer: false, hasFloodlights: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['port_container_stack', 'harbor_tugboat_vessel', 'terminal_straddle_carrier', 'port_control_lighthouse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, placeOnPlinth, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['port_crimson', 'maritime_blue', 'hazard_yellow'], 'port_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boomLength = clamp(options.boomLength, 0.85, 1.2, 1.0);
    const hasCargoContainer = options.hasCargoContainer !== undefined ? Boolean(options.hasCargoContainer) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, boomLength, hasCargoContainer, hasFloodlights, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        port_crimson: {
            primary: '#C93B4B', trim: '#E5ECF2', hazard: '#F2A922',
            darkSteel: '#3A414A', brightSteel: '#B8C4D0', concrete: '#7A828E',
            container: '#2B6E8C', flood: '#FFE8B0', beacon: '#FF3B3B'
        },
        maritime_blue: {
            primary: '#2F6FD6', trim: '#EEF4FA', hazard: '#F4B429',
            darkSteel: '#343C47', brightSteel: '#C0CCD8', concrete: '#78808C',
            container: '#D45B38', flood: '#D6F4FF', beacon: '#FF453A'
        },
        hazard_yellow: {
            primary: '#E09B24', trim: '#2E343D', hazard: '#C93B4B',
            darkSteel: '#363D46', brightSteel: '#B4C0CC', concrete: '#757D88',
            container: '#2E7D5B', flood: '#FFF0C2', beacon: '#FF3B3B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.port_crimson;
    const floodHex = resolveHex(accentColor, pal.flood);
    const beaconHex = pal.beacon;

    const L = strictLayout({
        S,
        boomLength,
        hasCargoContainer,
        hasFloodlights,
        railHalfZ: 5.6 * S,
        portalHalfX: 5.8 * S,
        portalTopHalfX: 4.4 * S,
        portalTopHalfZ: 4.3 * S,
        apexHalfX: 3.8 * S,
        plinthW: 16.4 * S,
        plinthH: 0.50 * S,
        plinthD: 1.95 * S,
        railTopY: 0.68 * S,
        rWheel: 0.42 * S,
        bogieY: 1.40 * S,
        legBaseY: 2.05 * S,
        midTieY: 10.2 * S,
        deckY: 16.4 * S,
        apexY: 26.8 * S,
        boomY: 15.6 * S,
        boomHalfX: 2.15 * S,
        boomBackZ: -11.4 * S,
        boomFrontZ: 16.8 * S * boomLength,
        trolleyZ: 8.4 * S * boomLength,
        spreaderY: 7.5 * S,
        machW: 7.4 * S,
        machH: 3.5 * S,
        machD: 7.2 * S,
        machZ: -1.1 * S
    });

    const matPrimary = makeMat('mat_crane_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.44, metalness: 0.20, hdrMetalness: 0.36, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_crane_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.14
    });
    const matHazard = makeMat('mat_crane_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.42, metalness: 0.16
    });
    const matDarkSteel = makeMat('mat_crane_dark_steel', 'metal_hardware', {
        color: pal.darkSteel, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matBrightSteel = makeMat('mat_crane_bright_steel', 'metal_hardware', {
        color: pal.brightSteel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90
    });
    const matConcrete = makeMat('mat_crane_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.03
    });
    const matContainer = makeMat('mat_crane_container', 'secondary_trim', {
        color: pal.container, roughness: 0.54, metalness: 0.18, microKind: 'panel_lines'
    });
    const matGlass = makeMat('mat_crane_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.62, depthWrite: false
    });
    const matFlood = makeMat('mat_crane_flood', 'emissive_core', {
        color: floodHex, roughness: 0.12, metalness: 0.08,
        emissive: floodHex, emissiveIntensity: nightMode ? 1.75 : 0.22,
        dayEmissive: floodHex, dayEmissiveIntensity: 0.22,
        nightEmissive: floodHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_crane_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.45,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.port_crimson;
        const fHex = rHex(applied.accentColor, p.flood);
        if (matByName.mat_crane_primary) matByName.mat_crane_primary.color.set(p.primary);
        if (matByName.mat_crane_trim) matByName.mat_crane_trim.color.set(p.trim);
        if (matByName.mat_crane_hazard) matByName.mat_crane_hazard.color.set(p.hazard);
        if (matByName.mat_crane_container) matByName.mat_crane_container.color.set(p.container);
        if (matByName.mat_crane_flood) {
            matByName.mat_crane_flood.color.set(fHex);
            setDayEmissive(matByName.mat_crane_flood, fHex, 0.22);
            setNightEmissive(matByName.mat_crane_flood, fHex, 1.75);
        }
        if (matByName.mat_crane_beacon) {
            matByName.mat_crane_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_crane_beacon, p.beacon, 0.45);
            setNightEmissive(matByName.mat_crane_beacon, p.beacon, 1.85);
        }
    });

    // 1. QUAY RAIL PLINTHS, STEEL RAILS & 4 ARTICULATED BOGIE TRUCKS
    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.5);
    const railGeo = makeRoundedBox(L.plinthW - 0.36 * S, 0.18 * S, 0.26 * S, 0.03 * S, 1, 2.6);
    const watersidePlinth = markNamedPart(makeMesh('crane_plinth_waterside', plinthGeo, matConcrete));
    watersidePlinth.position.set(0, L.plinthH * 0.5, L.railHalfZ);
    const landsidePlinth = markNamedPart(makeMesh('crane_plinth_landside', plinthGeo, matConcrete));
    landsidePlinth.position.set(0, L.plinthH * 0.5, -L.railHalfZ);
    animGroup.add(watersidePlinth, landsidePlinth);

    for (const [rzTag, sz] of [['waterside', 1], ['landside', -1]]) {
        const rail = makeMesh(`crane_steel_rail_${rzTag}`, railGeo, matBrightSteel);
        rail.position.set(0, L.plinthH + 0.09 * S, sz * L.railHalfZ);
        animGroup.add(rail);
    }
    plinthGeo.dispose();
    railGeo.dispose();

    const bogieBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(3.4 * S, 0.76 * S, 1.18 * S, 0.08 * S, 2, 2.5));
    const bogiePedGeo = makeRoundedBox(1.85 * S, 0.85 * S, 1.38 * S, 0.08 * S, 2, 2.5, 0.82);
    const bumperGeo = makeRoundedBox(0.28 * S, 0.46 * S, 0.72 * S, 0.06 * S, 1, 2.4);
    const wheelGeo = makeLatheProfile([
        [0, -0.18 * S], [L.rWheel * 1.12, -0.18 * S], [L.rWheel * 1.12, -0.11 * S],
        [L.rWheel, -0.10 * S], [L.rWheel, 0.10 * S], [L.rWheel * 1.12, 0.11 * S],
        [L.rWheel * 1.12, 0.18 * S], [0, 0.18 * S]
    ], 14);
    wheelGeo.rotateX(Math.PI * 0.5);

    for (const [sxTag, sx] of [['l', 1], ['r', -1]]) {
        for (const [szTag, sz] of [['f', 1], ['b', -1]]) {
            const bx = sx * L.portalHalfX;
            const bz = sz * L.railHalfZ;
            const beam = markNamedPart(makeMesh(`crane_bogie_beam_${sxTag}_${szTag}`, bogieBeamGeo, matDarkSteel));
            beam.position.set(bx, L.bogieY, bz);
            animGroup.add(beam);

            const ped = makeMesh(`crane_bogie_pedestal_${sxTag}_${szTag}`, bogiePedGeo, matPrimary);
            ped.position.set(bx, L.bogieY + 0.74 * S, bz);
            animGroup.add(ped);

            for (const endSgn of [-1, 1]) {
                const bmp = makeMesh(`crane_bogie_bumper_${sxTag}_${szTag}_${endSgn > 0 ? 'o' : 'i'}`, bumperGeo, matHazard);
                bmp.position.set(bx + endSgn * 1.78 * S, L.bogieY - 0.04 * S, bz);
                animGroup.add(bmp);
            }
            for (const wxOff of [-1.12 * S, -0.38 * S, 0.38 * S, 1.12 * S]) {
                const wh = makeMesh(`crane_bogie_wheel_${sxTag}_${szTag}_${wxOff > 0 ? 'p' : 'n'}_${Math.abs(Math.round(wxOff * 10))}`, wheelGeo, matBrightSteel);
                wh.position.set(bx + wxOff, L.railTopY + L.rWheel - 0.04 * S, bz);
                animGroup.add(wh);
            }
        }
    }
    bogieBeamGeo.dispose();
    bogiePedGeo.dispose();
    bumperGeo.dispose();
    wheelGeo.dispose();

    // Asymmetric Detail #1: Motorized Cable Reel & Switchgear Cabinet on Landside Right Bogie
    const rReel = 0.78 * S;
    const reelGeo = makeLatheProfile([
        [0, -0.46 * S], [rReel, -0.46 * S], [rReel, -0.36 * S],
        [rReel * 0.68, -0.36 * S], [rReel * 0.68, 0.36 * S],
        [rReel, 0.36 * S], [rReel, 0.46 * S], [0, 0.46 * S]
    ], 16);
    reelGeo.rotateX(Math.PI * 0.5);
    const cableReel = markNamedPart(makeMesh('crane_cable_reel_drum', reelGeo, matHazard));
    cableReel.position.set(-L.portalHalfX - 1.15 * S, L.bogieY + 1.05 * S, -L.railHalfZ);
    const reelBracket = makeMesh('crane_cable_reel_frame', makeRoundedBox(0.95 * S, 1.05 * S, 1.08 * S, 0.06 * S, 1, 2.5), matDarkSteel);
    reelBracket.position.set(-L.portalHalfX - 1.15 * S, L.bogieY + 0.55 * S, -L.railHalfZ);
    const switchCab = markNamedPart(makeMesh('crane_switchgear_cabinet', makeRoundedBox(1.25 * S, 1.75 * S, 0.92 * S, 0.06 * S, 2, 2.5), matTrim));
    switchCab.position.set(-L.portalHalfX + 1.35 * S, L.bogieY + 1.18 * S, -L.railHalfZ);
    animGroup.add(cableReel, reelBracket, switchCab);
    reelGeo.dispose();

    // 2. LOWER SILL TIE BEAMS (Z-AXIS), INCLINED PORTAL LEGS & K-BRACING
    for (const [sxTag, sx] of [['l', 1], ['r', -1]]) {
        const sillTie = markNamedPart(makeMesh(
            `crane_side_sill_tie_${sxTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(1.05 * S, 0.92 * S, L.railHalfZ * 2 - 0.85 * S, 0.08 * S, 2, 2.5)),
            matPrimary
        ));
        sillTie.position.set(sx * L.portalHalfX, L.bogieY + 0.72 * S, 0);
        animGroup.add(sillTie);

        for (const [szTag, sz] of [['f', 1], ['b', -1]]) {
            const pBot = [sx * L.portalHalfX, L.legBaseY, sz * L.railHalfZ];
            const pTop = [sx * L.portalTopHalfX, L.deckY, sz * L.portalTopHalfZ];
            makeStrutBetween(`crane_portal_leg_${sxTag}_${szTag}`, pBot, pTop, [0.58 * S, 0.48 * S], matPrimary, {
                embed: 0.28 * S, radialSeg: 8, parent: animGroup
            });

            // A-Frame Upper Tower Legs rising from upper portal deck to Apex Crosshead
            const pApex = [sx * L.apexHalfX, L.apexY, 0];
            makeStrutBetween(`crane_aframe_leg_${sxTag}_${szTag}`, pTop, pApex, [0.46 * S, 0.38 * S], matPrimary, {
                embed: 0.26 * S, radialSeg: 8, parent: animGroup
            });
        }

        // Side portal mid-height & deck Z-beams
        const midX = sx * (L.portalHalfX + (L.portalTopHalfX - L.portalHalfX) * ((L.midTieY - L.legBaseY) / (L.deckY - L.legBaseY)));
        const midZ = L.railHalfZ + (L.portalTopHalfZ - L.railHalfZ) * ((L.midTieY - L.legBaseY) / (L.deckY - L.legBaseY));
        makeStrutBetween(`crane_side_mid_beam_${sxTag}`, [midX, L.midTieY, -midZ], [midX, L.midTieY, midZ], 0.34 * S, matTrim, {
            embed: 0.18 * S, radialSeg: 8, parent: animGroup
        });
        makeStrutBetween(`crane_side_deck_beam_${sxTag}`, [sx * L.portalTopHalfX, L.deckY, -L.portalTopHalfZ], [sx * L.portalTopHalfX, L.deckY, L.portalTopHalfZ], 0.42 * S, matPrimary, {
            embed: 0.22 * S, radialSeg: 8, parent: animGroup
        });

        // Side K-bracing diagonals between mid-beam and upper deck
        makeStrutBetween(`crane_side_kbrace_f_${sxTag}`, [midX, L.midTieY, 0], [sx * L.portalTopHalfX, L.deckY, L.portalTopHalfZ], 0.24 * S, matDarkSteel, {
            embed: 0.16 * S, radialSeg: 6, parent: animGroup
        });
        makeStrutBetween(`crane_side_kbrace_b_${sxTag}`, [midX, L.midTieY, 0], [sx * L.portalTopHalfX, L.deckY, -L.portalTopHalfZ], 0.24 * S, matDarkSteel, {
            embed: 0.16 * S, radialSeg: 6, parent: animGroup
        });
    }

    // Transverse Portal Cross-Girders (X-axis, leaving clear 10m drive-through tunnel below)
    const midRatio = (L.midTieY - L.legBaseY) / (L.deckY - L.legBaseY);
    const midSpanHalfX = L.portalHalfX + (L.portalTopHalfX - L.portalHalfX) * midRatio;
    const midSpanHalfZ = L.railHalfZ + (L.portalTopHalfZ - L.railHalfZ) * midRatio;
    for (const [szTag, sz] of [['f', 1], ['b', -1]]) {
        const midCross = markNamedPart(makeMesh(
            `crane_portal_mid_girder_${szTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(midSpanHalfX * 2 + 0.55 * S, 0.88 * S, 0.78 * S, 0.08 * S, 2, 2.5)),
            matTrim
        ));
        midCross.position.set(0, L.midTieY, sz * midSpanHalfZ);
        animGroup.add(midCross);

        const topCross = markNamedPart(makeMesh(
            `crane_portal_top_girder_${szTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.portalTopHalfX * 2 + 0.95 * S, 1.18 * S, 0.98 * S, 0.09 * S, 2, 2.5)),
            matPrimary
        ));
        topCross.position.set(0, L.deckY, sz * L.portalTopHalfZ);
        animGroup.add(topCross);
    }

    // 3. APEX CROSSHEAD, MAINTENANCE CATWALK & AVIATION BEACONS
    const apexBeam = markNamedPart(makeMesh(
        'crane_apex_crosshead',
        bakeConvexEdgeHighlight(makeRoundedBox(L.apexHalfX * 2 + 1.4 * S, 1.18 * S, 2.15 * S, 0.12 * S, 2, 2.5)),
        matPrimary
    ));
    apexBeam.position.set(0, L.apexY, 0);
    animGroup.add(apexBeam);

    const apexCap = makeMesh('crane_apex_trim_cap', makeRoundedBox(L.apexHalfX * 2 + 1.05 * S, 0.28 * S, 1.85 * S, 0.06 * S, 1, 2.5), matTrim);
    apexCap.position.set(0, L.apexY + 0.68 * S, 0);
    animGroup.add(apexCap);

    const beaconMastGeo = makeLatheProfile([[0.12 * S, 0], [0.12 * S, 0.18 * S], [0.07 * S, 0.18 * S], [0.06 * S, 0.95 * S], [0, 0.95 * S]], 10);
    const beaconGlobeGeo = new THREE.SphereGeometry(0.24 * S, 10, 8);
    for (const [sxTag, sx] of [['l', 1], ['r', -1]]) {
        const mast = makeMesh(`crane_beacon_mast_${sxTag}`, beaconMastGeo, matDarkSteel);
        mast.position.set(sx * (L.apexHalfX + 0.22 * S), L.apexY + 0.72 * S, 0);
        const globe = markNamedPart(makeMesh(`crane_aviation_beacon_${sxTag}`, beaconGlobeGeo, matBeacon, false));
        globe.position.set(sx * (L.apexHalfX + 0.22 * S), L.apexY + 1.78 * S, 0);
        animGroup.add(mast, globe);
    }
    beaconMastGeo.dispose();
    beaconGlobeGeo.dispose();

    // 4. UPPER DECK PLATFORM & MACHINERY HOUSE (WINCH ROOM)
    const upperDeck = markNamedPart(makeMesh(
        'crane_machinery_deck',
        makeRoundedBox(L.portalTopHalfX * 2 + 0.45 * S, 0.56 * S, L.portalTopHalfZ * 2 + 0.45 * S, 0.08 * S, 2, 2.5),
        matDarkSteel
    ));
    upperDeck.position.set(0, L.deckY + 0.58 * S, 0);
    animGroup.add(upperDeck);

    const machHouse = markNamedPart(makeMesh(
        'crane_machinery_house',
        bakeConvexEdgeHighlight(makeRoundedBox(L.machW, L.machH, L.machD, 0.14 * S, 2, 2.55)),
        matTrim
    ));
    machHouse.position.set(0, L.deckY + 0.84 * S + L.machH * 0.5, L.machZ);
    animGroup.add(machHouse);

    const machRoof = makeMesh('crane_machinery_roof_cap', makeRoundedBox(L.machW + 0.36 * S, 0.34 * S, L.machD + 0.36 * S, 0.08 * S, 1, 2.5), matPrimary);
    machRoof.position.set(0, L.deckY + 0.84 * S + L.machH + 0.12 * S, L.machZ);
    animGroup.add(machRoof);

    // Front & Rear recessed louver bays on Machinery House
    const louverF = makeMesh('crane_mach_louver_front', makeRecessedPanel(3.4 * S, 1.55 * S, 0.36 * S, 0.22 * S, 0.24 * S, 0.04 * S), matDarkSteel);
    louverF.position.set(0, L.deckY + 2.65 * S, L.machZ + L.machD * 0.5 + 0.06 * S);
    const louverB = makeMesh('crane_mach_louver_back', makeRecessedPanel(3.4 * S, 1.55 * S, 0.36 * S, 0.22 * S, 0.24 * S, 0.04 * S), matDarkSteel);
    louverB.rotation.y = Math.PI;
    louverB.position.set(0, L.deckY + 2.65 * S, L.machZ - L.machD * 0.5 - 0.06 * S);
    animGroup.add(louverF, louverB);

    // Asymmetric Detail #2: Roof Maintenance Hoist Davit + HVAC Units on Machinery House
    const hvacGeo = makeRoundedBox(1.55 * S, 0.78 * S, 1.25 * S, 0.08 * S, 1, 2.5);
    const hvac = makeMesh('crane_mach_hvac_unit', hvacGeo, matDarkSteel);
    hvac.position.set(-1.85 * S, L.deckY + 0.84 * S + L.machH + 0.62 * S, L.machZ - 1.45 * S);
    const davitPost = makeMesh('crane_roof_davit_post', makeRoundedBox(0.32 * S, 1.85 * S, 0.32 * S, 0.05 * S, 1, 2.5), matHazard);
    davitPost.position.set(2.45 * S, L.deckY + 0.84 * S + L.machH + 1.15 * S, L.machZ + 1.85 * S);
    const davitArm = makeMesh('crane_roof_davit_arm', makeRoundedBox(0.28 * S, 0.28 * S, 1.95 * S, 0.05 * S, 1, 2.5), matHazard);
    davitArm.position.set(2.45 * S, L.deckY + 0.84 * S + L.machH + 1.96 * S, L.machZ + 2.62 * S);
    animGroup.add(hvac, davitPost, davitArm);
    hvacGeo.dispose();

    // 512px Port Terminal Signage Decal on Machinery House +X and -X sides
    const matPortSign = makeCanvasDecal('mat_crane_port_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B222C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.fillRect(24, 24, 96, h - 48);
        ctx2d.fillStyle = '#1B222C';
        ctx2d.font = 'bold 56px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('04', 72, h * 0.52, 84);
        ctx2d.fillStyle = '#EEF4FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('PORT TERMINAL', 142, h * 0.42, 340);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('STS GANTRY · MAX 65T', 142, h * 0.72, 340);
    }, { width: 512, height: 160, roughness: 0.36, metalness: 0.08 });

    mountSurfaceDecal('crane_sign_left', machHouse, matPortSign, [4.6 * S, 1.44 * S], {
        face: '+x', offsetUV: [0, 0.15 * S], surfaceOffset: 0.025 * S, parent: animGroup
    });
    mountSurfaceDecal('crane_sign_right', machHouse, matPortSign, [4.6 * S, 1.44 * S], {
        face: '-x', offsetUV: [0, 0.15 * S], surfaceOffset: 0.025 * S, parent: animGroup
    });

    // Asymmetric Detail #3: Access Stairway / Landing Platform on +X Landside Leg
    const landingY = L.midTieY + 0.55 * S;
    const stairLanding = markNamedPart(makeMesh('crane_access_landing', makeRoundedBox(1.55 * S, 0.24 * S, 2.35 * S, 0.05 * S, 1, 2.5), matDarkSteel));
    stairLanding.position.set(midSpanHalfX + 0.85 * S, landingY, -midSpanHalfZ);
    const stairRail = makeMesh('crane_access_handrail', makeRoundedBox(1.58 * S, 0.92 * S, 0.12 * S, 0.03 * S, 1, 2.5), matHazard);
    stairRail.position.set(midSpanHalfX + 0.85 * S, landingY + 0.52 * S, -midSpanHalfZ - 1.12 * S);
    animGroup.add(stairLanding, stairRail);
    makeStrutBetween('crane_access_ladder_rail_a', [L.portalHalfX + 0.75 * S, L.bogieY + 0.6 * S, -L.railHalfZ - 0.22 * S], [midSpanHalfX + 0.75 * S, landingY, -midSpanHalfZ - 0.22 * S], 0.09 * S, matHazard, {
        embed: 0.12 * S, radialSeg: 6, parent: animGroup
    });
    makeStrutBetween('crane_access_ladder_rail_b', [L.portalHalfX + 0.75 * S, L.bogieY + 0.6 * S, -L.railHalfZ + 0.22 * S], [midSpanHalfX + 0.75 * S, landingY, -midSpanHalfZ + 0.22 * S], 0.09 * S, matHazard, {
        embed: 0.12 * S, radialSeg: 6, parent: animGroup
    });

    // 5. TWIN CANTILEVER BOOM GIRDERS, CROSS-FRAMES & SUSPENSION STAY CABLES
    const boomTotalL = L.boomFrontZ - L.boomBackZ;
    const boomMidZ = (L.boomFrontZ + L.boomBackZ) * 0.5;
    const boomGirderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 1.24 * S, boomTotalL, 0.09 * S, 2, 2.5));
    const boomTipGeo = makeRoundedBox(0.86 * S, 1.32 * S, 0.42 * S, 0.07 * S, 1, 2.5);

    for (const [sxTag, sx] of [['l', 1], ['r', -1]]) {
        const girder = markNamedPart(makeMesh(`crane_boom_girder_${sxTag}`, boomGirderGeo, matPrimary));
        girder.position.set(sx * L.boomHalfX, L.boomY, boomMidZ);
        animGroup.add(girder);

        const tipCap = makeMesh(`crane_boom_tip_bumper_${sxTag}`, boomTipGeo, matHazard);
        tipCap.position.set(sx * L.boomHalfX, L.boomY, L.boomFrontZ + 0.14 * S);
        const tailCap = makeMesh(`crane_boom_tail_bumper_${sxTag}`, boomTipGeo, matHazard);
        tailCap.position.set(sx * L.boomHalfX, L.boomY, L.boomBackZ - 0.14 * S);
        animGroup.add(tipCap, tailCap);

        // Forestay Inner, Forestay Outer & Backstay Tension Cables from Apex Crosshead to Boom
        const apexAnchor = [sx * (L.boomHalfX + 0.42 * S), L.apexY - 0.12 * S, 0];
        makeStrutBetween(`crane_forestay_outer_${sxTag}`, apexAnchor, [sx * L.boomHalfX, L.boomY + 0.55 * S, L.boomFrontZ - 1.15 * S], 0.13 * S, matDarkSteel, {
            embed: 0.22 * S, radialSeg: 6, parent: animGroup
        });
        makeStrutBetween(`crane_forestay_inner_${sxTag}`, apexAnchor, [sx * L.boomHalfX, L.boomY + 0.55 * S, L.boomFrontZ * 0.54], 0.12 * S, matDarkSteel, {
            embed: 0.22 * S, radialSeg: 6, parent: animGroup
        });
        makeStrutBetween(`crane_backstay_${sxTag}`, apexAnchor, [sx * L.boomHalfX, L.boomY + 0.55 * S, L.boomBackZ + 0.85 * S], 0.14 * S, matDarkSteel, {
            embed: 0.22 * S, radialSeg: 6, parent: animGroup
        });
    }
    boomGirderGeo.dispose();
    boomTipGeo.dispose();

    // Boom Cross-Diaphragm Tie Frames (above trolley clearance)
    const tieCount = 6;
    const boomTieGeo = makeRoundedBox(L.boomHalfX * 2 + 0.24 * S, 0.42 * S, 0.48 * S, 0.06 * S, 1, 2.5);
    for (let ti = 0; ti < tieCount; ti++) {
        const tz = L.boomBackZ + 1.2 * S + (boomTotalL - 2.4 * S) * (ti / (tieCount - 1));
        const tie = makeMesh(`crane_boom_cross_tie_${ti + 1}`, boomTieGeo, matTrim);
        tie.position.set(0, L.boomY + 0.48 * S, tz);
        animGroup.add(tie);
    }
    boomTieGeo.dispose();

    // 6. TROLLEY CARRIAGE, PANORAMIC OPERATOR CABIN, HOIST ROPES & SPREADER
    const trolleyPivot = markNamedPart(mountPivotAtLocal('trolley_pivot', animGroup, [0, L.boomY - 0.65 * S, L.trolleyZ], {
        role: 'trolley_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        limitsMeters: { z: [-5.5 * S, 4.5 * S] }, defaultOpenRatio: 0
    }));
    const trolleyOffset = makeOffsetGroup(trolleyPivot, 'trolley_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const trolleyFrame = markNamedPart(makeMesh(
        'crane_trolley_carriage',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boomHalfX * 2 + 0.68 * S, 0.72 * S, 3.35 * S, 0.08 * S, 2, 2.5)),
        matDarkSteel
    ));
    trolleyFrame.position.set(0, 0, 0);
    trolleyOffset.add(trolleyFrame);

    // Operator Cabin suspended below trolley with panoramic glass
    const cabBody = markNamedPart(makeMesh('crane_operator_cab_shell', makeRoundedBox(2.25 * S, 1.95 * S, 2.65 * S, 0.14 * S, 2, 2.45), matTrim));
    cabBody.position.set(0, -1.62 * S, 0.15 * S);
    const cabGlass = makeMesh('crane_operator_cab_glass', makeRoundedBox(2.34 * S, 1.15 * S, 2.05 * S, 0.08 * S, 1, 2.4), matGlass, false);
    cabGlass.position.set(0, -1.78 * S, 0.42 * S);
    const cabConsole = makeMesh('crane_operator_cab_glow', makeRoundedBox(1.45 * S, 0.36 * S, 0.65 * S, 0.05 * S, 1, 2.4), matFlood, false);
    cabConsole.position.set(0, -2.18 * S, 0.65 * S);
    trolleyOffset.add(cabBody, cabGlass, cabConsole);

    // Spreader Beam & 4 Hoist Wire Ropes
    const spLocalY = L.spreaderY - (L.boomY - 0.65 * S);
    const spreaderMain = markNamedPart(makeMesh(
        'crane_spreader_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(2.58 * S, 0.68 * S, 6.22 * S, 0.09 * S, 2, 2.5)),
        matHazard
    ));
    spreaderMain.position.set(0, spLocalY, 0);
    trolleyOffset.add(spreaderMain);

    const twistlockGeo = makeRoundedBox(0.48 * S, 0.38 * S, 0.48 * S, 0.05 * S, 1, 2.5);
    for (const [sxTag, sx] of [['l', 1], ['r', -1]]) {
        for (const [szTag, sz] of [['f', 1], ['b', -1]]) {
            const tl = makeMesh(`crane_spreader_twistlock_${sxTag}_${szTag}`, twistlockGeo, matDarkSteel);
            tl.position.set(sx * 1.14 * S, spLocalY - 0.36 * S, sz * 2.86 * S);
            trolleyOffset.add(tl);

            makeStrutBetween(
                `crane_hoist_cable_${sxTag}_${szTag}`,
                [sx * 1.65 * S, -0.25 * S, sz * 1.15 * S],
                [sx * 1.08 * S, spLocalY + 0.28 * S, sz * 2.45 * S],
                0.055 * S, matBrightSteel, { embed: 0.12 * S, radialSeg: 6, parent: trolleyOffset }
            );
        }
    }
    twistlockGeo.dispose();

    // 7. CONDITIONAL 40FT CORRUGATED ISO SHIPPING CONTAINER
    if (hasCargoContainer) {
        const contW = 2.48 * S;
        const contH = 2.58 * S;
        const contD = 6.08 * S;
        const contLocalY = spLocalY - 0.42 * S - contH * 0.5;

        const containerBody = markNamedPart(makeMesh(
            'crane_cargo_container',
            bakeConvexEdgeHighlight(makeRoundedBox(contW, contH, contD, 0.07 * S, 2, 2.55)),
            matContainer
        ));
        containerBody.position.set(0, contLocalY, 0);
        trolleyOffset.add(containerBody);

        // Vertical Corrugation Ribs on front & rear thirds (leaving clean center placard for 512px decal)
        const ribGeo = makeRoundedBox(0.08 * S, contH - 0.34 * S, 0.14 * S, 0.02 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const rz of [-2.55, -2.18, -1.81, 1.81, 2.18, 2.55]) {
                const rib = makeMesh(`crane_cont_rib_${sx > 0 ? 'l' : 'r'}_${Math.round(rz * 10)}`, ribGeo, matContainer);
                rib.position.set(sx * (contW * 0.5 + 0.02 * S), contLocalY, rz * S);
                trolleyOffset.add(rib);
            }
        }
        ribGeo.dispose();

        const matContLogo = makeCanvasDecal('mat_crane_cont_logo', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.container;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#EEF4FA';
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(14, 14, w - 28, h - 28);
            ctx2d.fillStyle = '#EEF4FA';
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('OPENPOLY', w * 0.5, h * 0.38, w - 48);
            ctx2d.fillStyle = pal.hazard;
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.fillText('LOGISTICS · 40HC', w * 0.5, h * 0.72, w - 48);
        }, { width: 512, height: 224, roughness: 0.48, metalness: 0.08 });

        mountSurfaceDecal('crane_cont_decal_l', containerBody, matContLogo, [2.45 * S, 1.08 * S], {
            face: '+x', offsetUV: [0, 0], surfaceOffset: 0.02 * S, parent: trolleyOffset
        });
        mountSurfaceDecal('crane_cont_decal_r', containerBody, matContLogo, [2.45 * S, 1.08 * S], {
            face: '-x', offsetUV: [0, 0], surfaceOffset: 0.02 * S, parent: trolleyOffset
        });
    }

    // 8. CONDITIONAL FLOODLIGHTS & QUAY SAFETY BOLLARDS
    if (hasFloodlights) {
        const lampHousingGeo = makeRoundedBox(0.68 * S, 0.42 * S, 0.46 * S, 0.06 * S, 1, 2.5);
        const lampLensGeo = makeRoundedBox(0.56 * S, 0.14 * S, 0.36 * S, 0.03 * S, 1, 2.4);
        for (const [sxTag, sx] of [['l', 1], ['r', -1]]) {
            for (const [li, lz] of [[1, L.boomFrontZ * 0.42], [2, L.boomFrontZ * 0.82]]) {
                const housing = makeMesh(`crane_boom_flood_housing_${sxTag}_${li}`, lampHousingGeo, matDarkSteel);
                housing.position.set(sx * (L.boomHalfX + 0.52 * S), L.boomY - 0.38 * S, lz);
                const lens = makeMesh(`crane_boom_flood_lens_${sxTag}_${li}`, lampLensGeo, matFlood, false);
                lens.position.set(sx * (L.boomHalfX + 0.52 * S), L.boomY - 0.62 * S, lz);
                animGroup.add(housing, lens);
            }
        }
        lampHousingGeo.dispose();
        lampLensGeo.dispose();

        // Quay safety bollards seated cleanly on the waterside rail plinth
        const bollardGeo = makeLatheProfile([
            [0.24 * S, 0], [0.24 * S, 0.12 * S], [0.16 * S, 0.14 * S],
            [0.16 * S, 0.78 * S], [0.22 * S, 0.84 * S], [0.22 * S, 0.92 * S], [0, 0.92 * S]
        ], 12);
        for (const [bxTag, xr] of [['l', 0.92], ['r', -0.92]]) {
            const bollard = makeMesh(`crane_quay_bollard_${bxTag}`, bollardGeo, matHazard);
            placeOnPlinth(bollard, watersidePlinth, { xRatio: xr, zRatio: 0.55, margin: 0.22 * S, embed: 0.04 * S });
            animGroup.add(bollard);
        }
        bollardGeo.dispose();
    }

    // 9. MANDATORY SOCKETS & DRIVE-THROUGH ANALYTICAL COLLIDERS
    addSocket('front_entry', animGroup, [0, L.plinthH, L.railHalfZ + 1.15 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.apexY + 0.95 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('cargo_slot_1', trolleyOffset, [0, spLocalY - 0.45 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    // 5 Analytical Colliders preserving the 10m x 10m drive-through truck portal underneath
    addCollider({
        name: 'col_crane_tower_l', type: 'box', parentNode: animGroup,
        center: [L.portalHalfX - 0.4 * S, L.deckY * 0.5, 0],
        halfExtents: [1.4 * S, L.deckY * 0.5, L.railHalfZ + 0.9 * S], layer: 'architecture'
    });
    addCollider({
        name: 'col_crane_tower_r', type: 'box', parentNode: animGroup,
        center: [-(L.portalHalfX - 0.4 * S), L.deckY * 0.5, 0],
        halfExtents: [1.4 * S, L.deckY * 0.5, L.railHalfZ + 0.9 * S], layer: 'architecture'
    });
    addCollider({
        name: 'col_crane_machinery_house', type: 'box', parentNode: animGroup,
        center: [0, L.deckY + 2.4 * S, L.machZ],
        halfExtents: [L.portalTopHalfX + 0.6 * S, 2.4 * S, L.portalTopHalfZ + 0.5 * S], layer: 'architecture'
    });
    addCollider({
        name: 'col_crane_boom', type: 'box', parentNode: animGroup,
        center: [0, L.boomY, boomMidZ],
        halfExtents: [L.boomHalfX + 0.6 * S, 0.9 * S, boomTotalL * 0.5 + 0.3 * S], layer: 'architecture'
    });
    addCollider({
        name: 'col_crane_apex', type: 'box', parentNode: animGroup,
        center: [0, (L.deckY + L.apexY) * 0.5 + 1.5 * S, 0],
        halfExtents: [L.apexHalfX + 0.8 * S, (L.apexY - L.deckY) * 0.5, 2.2 * S], layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}