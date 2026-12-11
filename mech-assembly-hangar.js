// Asset: mech_assembly_hangar | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | 26m Monumental Mech Assembly Bay

export const meta = {
    id: 'mech_assembly_hangar',
    name: 'Mech Assembly Hangar',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 11.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'mech_bay', 'sliding_blast_doors', 'night_beacon'],
    sceneTags: ['mech', 'hangar', 'gantry', 'launchpad', 'scifi', 'industrial', 'landmark', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'titanium_amber', options: ['titanium_amber', 'aegis_cobalt', 'olive_tactical'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gantryRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        hasGantryCrane: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Titanium Mech Bay',
            values: { colorway: 'titanium_amber', accentColor: '', gantryRatio: 1.0, hasGantryCrane: true, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Field Tactical Hangar',
            values: { colorway: 'olive_tactical', accentColor: '', gantryRatio: 0.9, hasGantryCrane: false, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Titan Overhaul Gantry',
            values: { colorway: 'titanium_amber', accentColor: '', gantryRatio: 1.15, hasGantryCrane: true, hasFloodlights: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Night Launch Readiness',
            values: { colorway: 'aegis_cobalt', accentColor: '#00E5FF', gantryRatio: 1.05, hasGantryCrane: true, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Aegis Low-Profile Dock',
            values: { colorway: 'aegis_cobalt', accentColor: '#FF9E2C', gantryRatio: 1.0, hasGantryCrane: false, hasFloodlights: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['heavy_combat_mech', 'orbital_supply_crawler', 'gantry_service_arm', 'mech_charging_pylon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['titanium_amber', 'aegis_cobalt', 'olive_tactical'], 'titanium_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gantryRatio = clamp(options.gantryRatio, 0.9, 1.15, 1.0);
    const hasGantryCrane = options.hasGantryCrane !== undefined ? Boolean(options.hasGantryCrane) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, gantryRatio, hasGantryCrane, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        titanium_amber: { hull: '#C6CDD6', trim: '#3D4552', concrete: '#6A717C', hazard: '#D89B34', glass: '#79BFE8', glow: '#FF9E2C' },
        aegis_cobalt: { hull: '#384D6E', trim: '#252E3C', concrete: '#555E6B', hazard: '#B8C4D0', glass: '#8FD3F4', glow: '#00E5FF' },
        olive_tactical: { hull: '#586652', trim: '#343A32', concrete: '#62665E', hazard: '#C98A32', glass: '#86B8C8', glow: '#FFB833' }
    };
    const pal = PALETTES[colorway] || PALETTES.titanium_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 19.6 * S, plinthH: 1.5 * S, plinthD: 17.2 * S,
        deckW: 18.2 * S, deckH: 0.72 * S, deckD: 15.8 * S,
        bayW: 8.8 * S, bayH: 16.4 * S * gantryRatio, bayD: 13.6 * S,
        wingW: 4.1 * S, wingH: 14.2 * S * gantryRatio, wingD: 12.8 * S,
        portalW: 7.4 * S, portalH: 12.2 * S * gantryRatio, portalD: 1.8 * S,
        towerW: 4.4 * S, towerH: 21.8 * S * gantryRatio, towerD: 5.6 * S,
        siloH: 12.4 * S * gantryRatio, rSilo: 1.38 * S,
        gantryH: 3.4 * S * gantryRatio,
        smooth: roleProfile.smoothness || 2.35
    });

    const deckTopY = L.plinthH + L.deckH;
    const bayRoofY = deckTopY + L.bayH;
    const wingOffsetX = L.bayW * 0.5 + L.wingW * 0.5 - 0.18 * S;
    const towerCenterX = L.bayW * 0.5 + L.towerW * 0.5 + 0.45 * S;
    const towerCenterZ = -1.6 * S;
    const siloCenterX = -(L.bayW * 0.5 + L.wingW * 0.5 + 0.35 * S);

    const matConcrete = makeMat('mat_hangar_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.03, weathering: 'subtle'
    });
    const matHull = makeMat('mat_hangar_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.58,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_hangar_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.52, metalness: 0.48, hdrMetalness: 0.80,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matHardware = makeMat('mat_hangar_hardware', 'metal_hardware', {
        color: pal.hazard, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matInterior = makeMat('mat_hangar_interior', 'secondary_trim', {
        color: '#1F242C', roughness: 0.78, metalness: 0.22
    });
    const matGlass = makeMat('mat_hangar_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_hangar_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.titanium_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hangar_concrete) matByName.mat_hangar_concrete.color.set(p.concrete);
        if (matByName.mat_hangar_hull) matByName.mat_hangar_hull.color.set(p.hull);
        if (matByName.mat_hangar_trim) matByName.mat_hangar_trim.color.set(p.trim);
        if (matByName.mat_hangar_hardware) matByName.mat_hangar_hardware.color.set(p.hazard);
        if (matByName.mat_hangar_glass) matByName.mat_hangar_glass.color.set(p.glass);
        if (matByName.mat_hangar_beacon) {
            matByName.mat_hangar_beacon.color.set(g);
            setDayEmissive(matByName.mat_hangar_beacon, g, 0.35);
            setNightEmissive(matByName.mat_hangar_beacon, g, 1.65);
        }
    });

    // 1. Stepped Foundation Plinth, Tarmac Deck & Launch Apron Ramp
    const plinth = markNamedPart(makeMesh('hangar_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.18 * S, 2, L.smooth), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const deck = markNamedPart(makeMesh('hangar_tarmac_deck', makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.12 * S, 2, L.smooth), matTrim));
    deck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.02 * S, 0);
    animGroup.add(deck);

    const rampMesh = markNamedPart(makeMesh('hangar_launch_ramp', makeRoundedBox(L.portalW + 1.4 * S, L.plinthH * 0.72, 2.2 * S, 0.10 * S, 1, L.smooth, 0.82), matConcrete));
    rampMesh.position.set(0, L.plinthH * 0.36, L.plinthD * 0.5 + 0.72 * S);
    animGroup.add(rampMesh);

    // 2. Primary Armored Hangar Vault & Flanking Buttress Wings
    const mainHall = markNamedPart(makeMesh(
        'hangar_main_vault',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bayW, L.bayH, L.bayD, 0.24 * S, 2, L.smooth, 0.90)),
        matHull
    ));
    mainHall.position.set(0, deckTopY + L.bayH * 0.5 - 0.04 * S, -0.4 * S);
    animGroup.add(mainHall);

    const roofCrown = markNamedPart(makeMesh(
        'hangar_roof_crown',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.84, 1.65 * S, L.bayD * 0.94, 0.20 * S, 2, L.smooth, 0.84)),
        matTrim
    ));
    roofCrown.position.set(0, bayRoofY + 0.72 * S, -0.4 * S);
    animGroup.add(roofCrown);

    const wingL = markNamedPart(makeMesh(
        'hangar_wing_left',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wingW, L.wingH, L.wingD, 0.22 * S, 2, L.smooth, 0.88)),
        matHull
    ));
    wingL.position.set(wingOffsetX, deckTopY + L.wingH * 0.5 - 0.04 * S, -0.5 * S);
    animGroup.add(wingL);

    const wingR = markNamedPart(makeMesh(
        'hangar_wing_right',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wingW, L.wingH, L.wingD, 0.22 * S, 2, L.smooth, 0.88)),
        matHull
    ));
    wingR.position.set(-wingOffsetX, deckTopY + L.wingH * 0.5 - 0.04 * S, -0.5 * S);
    animGroup.add(wingR);

    // Structural Buttress Ribs along both flanks and roof
    const ribGeo = makeRoundedBox(0.62 * S, L.wingH * 0.92, 0.76 * S, 0.08 * S, 1, L.smooth, 0.76);
    for (let i = 0; i < 4; i++) {
        const rz = (-4.2 + i * 2.8) * S;
        const ribL = makeMesh(`hangar_buttress_l_${i + 1}`, ribGeo, matTrim);
        ribL.position.set(wingOffsetX + L.wingW * 0.48, deckTopY + L.wingH * 0.46, rz);
        const ribR = makeMesh(`hangar_buttress_r_${i + 1}`, ribGeo, matTrim);
        ribR.position.set(-wingOffsetX - L.wingW * 0.48, deckTopY + L.wingH * 0.46, rz);
        animGroup.add(ribL, ribR);
    }
    ribGeo.dispose();

    const roofRibGeo = makeRoundedBox(L.bayW * 0.88, 0.48 * S, 0.54 * S, 0.08 * S, 1, L.smooth);
    for (let i = 0; i < 4; i++) {
        const rz = (-4.5 + i * 2.8) * S;
        const rRib = makeMesh(`hangar_roof_rib_${i + 1}`, roofRibGeo, matHardware);
        rRib.position.set(0, bayRoofY + 1.52 * S, rz);
        animGroup.add(rRib);
    }
    roofRibGeo.dispose();

    // 3. Recessed Blast-Door Vestibule, Interior Mech Service Dock & Articulated Sliding Doors
    const frontFaceZ = -0.4 * S + L.bayD * 0.5;
    const portalFrame = markNamedPart(makeMesh(
        'hangar_blast_portal',
        makeRecessedPanel(L.portalW, L.portalH, L.portalD, 0.68 * S, 1.38 * S, 0.08 * S, { face: '+z' }),
        matTrim
    ));
    portalFrame.position.set(0, deckTopY + L.portalH * 0.5 - 0.04 * S, frontFaceZ + L.portalD * 0.5 - 0.45 * S);
    animGroup.add(portalFrame);

    const bayBackWall = makeMesh('hangar_bay_interior_backing', makeRoundedBox(L.portalW - 1.44 * S, L.portalH - 1.42 * S, 0.28 * S, 0.04 * S, 1, L.smooth), matInterior);
    bayBackWall.position.set(0, deckTopY + L.portalH * 0.5, frontFaceZ - 0.18 * S);
    animGroup.add(bayBackWall);

    const dockPlatform = markNamedPart(makeMesh('hangar_mech_dock_pad', makeRoundedBox(4.8 * S, 0.62 * S, 1.25 * S, 0.08 * S, 1, L.smooth), matHardware));
    dockPlatform.position.set(0, deckTopY + 0.31 * S, frontFaceZ + 0.45 * S);
    animGroup.add(dockPlatform);

    const dockRailGeo = makeRoundedBox(0.36 * S, L.portalH * 0.72, 0.36 * S, 0.05 * S, 1, L.smooth);
    for (const sx of [-1, 1]) {
        const dRail = makeMesh(`hangar_interior_scaffold_${sx > 0 ? 'l' : 'r'}`, dockRailGeo, matHardware);
        dRail.position.set(sx * 2.15 * S, deckTopY + L.portalH * 0.38, frontFaceZ + 0.22 * S);
        animGroup.add(dRail);
    }
    dockRailGeo.dispose();

    const bayLightStrip = makeMesh('hangar_bay_overhead_strip', makeRoundedBox(L.portalW - 2.0 * S, 0.26 * S, 0.24 * S, 0.04 * S, 1, L.smooth), matGlow, false);
    bayLightStrip.position.set(0, deckTopY + L.portalH - 0.88 * S, frontFaceZ + 0.52 * S);
    animGroup.add(bayLightStrip);

    // Sliding Armored Blast Doors (Prismatic Slide Joints with Zeroed Rest Pose)
    const doorLeafW = (L.portalW - 1.48 * S) * 0.5;
    const doorLeafH = L.portalH - 1.46 * S;
    const doorZ = frontFaceZ + 0.62 * S;
    const doorPreviewSlide = 1.15 * S;

    const doorLPivot = mountPivotAtLocal('door_l_pivot', animGroup, [doorLeafW * 0.5, deckTopY + doorLeafH * 0.5 + 0.08 * S, doorZ], {
        role: 'blast_door_slide', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [0, doorLeafW * 0.88] }, defaultOpenRatio: 0.38
    });
    const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, 0, 0], pos: [doorPreviewSlide, 0, 0] });
    const doorLMesh = markNamedPart(makeMesh('hangar_blast_door_l', makeRoundedBox(doorLeafW, doorLeafH, 0.42 * S, 0.08 * S, 1, L.smooth), matHull));
    const doorLStripe = makeMesh('hangar_door_trim_l', makeRoundedBox(doorLeafW * 0.86, 0.44 * S, 0.48 * S, 0.05 * S, 1, L.smooth), matHardware);
    doorLStripe.position.set(0, -doorLeafH * 0.36, 0.02 * S);
    doorLOffset.add(doorLMesh, doorLStripe);

    const doorRPivot = mountPivotAtLocal('door_r_pivot', animGroup, [-doorLeafW * 0.5, deckTopY + doorLeafH * 0.5 + 0.08 * S, doorZ], {
        role: 'blast_door_slide', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [-doorLeafW * 0.88, 0] }, defaultOpenRatio: 0.38
    });
    const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, 0, 0], pos: [-doorPreviewSlide, 0, 0] });
    const doorRMesh = markNamedPart(makeMesh('hangar_blast_door_r', makeRoundedBox(doorLeafW, doorLeafH, 0.42 * S, 0.08 * S, 1, L.smooth), matHull));
    const doorRStripe = makeMesh('hangar_door_trim_r', makeRoundedBox(doorLeafW * 0.86, 0.44 * S, 0.48 * S, 0.05 * S, 1, L.smooth), matHardware);
    doorRStripe.position.set(0, -doorLeafH * 0.36, 0.02 * S);
    doorROffset.add(doorRMesh, doorRStripe);

    // Front Brow Lintel & 512px Bay Identification Signage
    const browLintel = markNamedPart(makeMesh('hangar_front_lintel', makeRoundedBox(L.bayW + 0.48 * S, 2.35 * S, 1.45 * S, 0.14 * S, 2, L.smooth), matTrim));
    browLintel.position.set(0, deckTopY + L.portalH + 1.15 * S, frontFaceZ + 0.56 * S);
    animGroup.add(browLintel);

    const matBaySign = makeCanvasDecal('mat_hangar_bay_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        for (let i = -2; i < 14; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 22, 0);
            ctx2d.lineTo(i * 44 - 8, 28);
            ctx2d.lineTo(i * 44 - 30, 28);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 38, w - 28, h - 52);
        ctx2d.fillStyle = '#EEF4FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BAY-01 // MECH ASSEMBLY', w * 0.5, h * 0.62, w - 64);
    }, { width: 512, height: 160, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.2 });
    mountSurfaceDecal('hangar_bay_sign_decal', browLintel, matBaySign, [6.2 * S, 1.55 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.025 * S, parent: animGroup
    });

    // 4. Hero Asymmetry Left (+X): Control & Telemetry Command Tower + Rotating Radar Beacon
    const cmdTower = markNamedPart(makeMesh(
        'hangar_command_tower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.22 * S, 2, L.smooth, 0.86)),
        matTrim
    ));
    cmdTower.position.set(towerCenterX, deckTopY + L.towerH * 0.5 - 0.04 * S, towerCenterZ);
    animGroup.add(cmdTower);

    const towerTopY = deckTopY + L.towerH;
    const bridgePod = markNamedPart(makeMesh(
        'hangar_control_bridge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.towerW + 1.25 * S, 2.85 * S, L.towerD + 1.35 * S, 0.18 * S, 2, L.smooth, 0.92)),
        matHull
    ));
    bridgePod.position.set(towerCenterX - 0.22 * S, towerTopY - 2.6 * S, towerCenterZ + 0.55 * S);
    animGroup.add(bridgePod);

    const bridgeBacking = makeMesh('hangar_bridge_interior', makeRoundedBox(L.towerW + 0.65 * S, 1.42 * S, L.towerD + 0.85 * S, 0.08 * S, 1, L.smooth), matInterior);
    bridgeBacking.position.set(towerCenterX - 0.22 * S, towerTopY - 2.55 * S, towerCenterZ + 0.72 * S);
    const bridgeGlass = markNamedPart(makeMesh('hangar_bridge_glass', makeRoundedBox(L.towerW + 0.92 * S, 1.32 * S, L.towerD + 1.12 * S, 0.10 * S, 1, L.smooth), matGlass, false));
    bridgeGlass.position.set(towerCenterX - 0.22 * S, towerTopY - 2.55 * S, towerCenterZ + 0.78 * S);
    animGroup.add(bridgeBacking, bridgeGlass);

    const towerCap = makeMesh('hangar_tower_roof_cap', makeRoundedBox(L.towerW * 0.82, 0.88 * S, L.towerD * 0.82, 0.12 * S, 1, L.smooth), matHardware);
    towerCap.position.set(towerCenterX, towerTopY + 0.36 * S, towerCenterZ);
    animGroup.add(towerCap);

    // Rotating Telemetry Radar & Aviation Spire Beacon (Reaches ~26.2m)
    const beaconPivot = mountPivotAtLocal('beacon_core', animGroup, [towerCenterX, towerTopY + 0.78 * S, towerCenterZ], {
        role: 'radar_spinner', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 12, spinAxis: 'y' }
    });
    const spireMast = markNamedPart(makeMesh('hangar_comm_spire', makeLatheProfile([
        [0, 0], [0.46 * S, 0], [0.34 * S, 1.1 * S], [0.16 * S, 3.1 * S], [0.08 * S, 3.8 * S], [0, 3.8 * S]
    ], 10), matHardware));
    const radarBar = markNamedPart(makeMesh('hangar_radar_bar', makeRoundedBox(2.6 * S, 0.42 * S, 0.28 * S, 0.06 * S, 1, L.smooth), matHull));
    radarBar.position.set(0, 1.35 * S, 0);
    const aviationBeacon = makeMesh('hangar_aviation_beacon', new THREE.SphereGeometry(0.28 * S, 10, 8), matGlow, false);
    aviationBeacon.position.set(0, 3.92 * S, 0);
    beaconPivot.add(spireMast, radarBar, aviationBeacon);

    // Tower Status Telemetry Decal (512px)
    const matTowerDecal = makeCanvasDecal('mat_hangar_tower_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#19202A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(36, 48, w - 72, 26);
        ctx2d.fillStyle = '#DCE6F2';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SECTOR 07', w * 0.5, 138, w - 56);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.fillRect(64, 178, w - 128, 18);
    }, { width: 512, height: 240, dayEmissive: glowHex, dayEmissiveIntensity: 0.2, nightEmissive: glowHex, nightEmissiveIntensity: 1.1 });
    mountSurfaceDecal('hangar_tower_sign', cmdTower, matTowerDecal, [2.6 * S, 1.25 * S], {
        face: '+z', offsetUV: [0, 1.2 * S], surfaceOffset: 0.025 * S, parent: animGroup
    });

    // 5. Hero Asymmetry Right (-X): Cryogenic Coolant Silos, Helical Conduit & Structural Braces
    const siloGeo = makeLatheProfile([
        [0, 0], [L.rSilo, 0], [L.rSilo, L.siloH * 0.84], [L.rSilo * 0.72, L.siloH * 0.94], [L.rSilo * 0.32, L.siloH], [0, L.siloH]
    ], 14);
    for (const [idx, sz] of [[1, 2.2 * S], [2, -2.4 * S]]) {
        const silo = markNamedPart(makeMesh(`hangar_coolant_silo_${idx}`, siloGeo, matHull));
        silo.position.set(siloCenterX - 0.55 * S, deckTopY - 0.04 * S, sz);
        animGroup.add(silo);

        const collar = makeMesh(`hangar_silo_collar_${idx}`, makeRoundedBox(L.rSilo * 2.18, 0.52 * S, L.rSilo * 2.18, 0.08 * S, 1, L.smooth), matHardware);
        collar.position.set(siloCenterX - 0.55 * S, deckTopY + L.siloH * 0.52, sz);
        animGroup.add(collar);

        animGroup.add(makeStrutBetween(
            `hangar_silo_bridge_${idx}`,
            [siloCenterX - 0.1 * S, deckTopY + L.siloH * 0.72, sz],
            [-wingOffsetX, deckTopY + L.siloH * 0.78, sz],
            [0.24 * S, 0.24 * S], matTrim, { embed: 0.06 * S, radialSeg: 8 }
        ));
    }
    siloGeo.dispose();

    const helixPipeGeo = wrapRibbonOnSurface(L.rSilo + 0.08 * S, deckTopY + 1.2 * S, deckTopY + L.siloH * 0.82, {
        turns: 1.75, samples: 26, thickness: 0.16 * S, width: 0.28 * S, embed: 0.02 * S, profile: 'round'
    });
    const helixPipe = markNamedPart(makeMesh('hangar_coolant_helix_pipe', helixPipeGeo, matHardware));
    helixPipe.position.set(siloCenterX - 0.55 * S, 0, 2.2 * S);
    animGroup.add(helixPipe);
    helixPipeGeo.dispose();

    // 6. Back-3/4 Industrial Detail: Rear Reactor Exhaust Baffles, Cooling Stacks & Catwalk
    const rearFaceZ = -0.4 * S - L.bayD * 0.5;
    const rearExhaust = markNamedPart(makeMesh(
        'hangar_rear_exhaust_bay',
        makeRecessedPanel(5.8 * S, 7.6 * S, 1.15 * S, 0.54 * S, 0.72 * S, 0.08 * S, { face: '-z' }),
        matTrim
    ));
    rearExhaust.position.set(0, deckTopY + 5.2 * S, rearFaceZ - 0.35 * S);
    animGroup.add(rearExhaust);

    const louverGeo = makeRoundedBox(4.5 * S, 0.42 * S, 0.46 * S, 0.05 * S, 1, L.smooth);
    for (let li = 0; li < 4; li++) {
        const louver = makeMesh(`hangar_rear_louver_${li + 1}`, louverGeo, matHardware);
        louver.position.set(0, deckTopY + (2.8 + li * 1.55) * S, rearFaceZ - 0.42 * S);
        louver.rotation.x = 0.28;
        animGroup.add(louver);
    }
    louverGeo.dispose();

    const rearGlowVent = makeMesh('hangar_rear_core_vent', makeRoundedBox(3.8 * S, 0.34 * S, 0.22 * S, 0.04 * S, 1, L.smooth), matGlow, false);
    rearGlowVent.position.set(0, deckTopY + 9.6 * S, rearFaceZ - 0.14 * S);
    animGroup.add(rearGlowVent);

    const stackGeo = makeLatheProfile([[0, 0], [0.68 * S, 0], [0.58 * S, 3.4 * S], [0.72 * S, 3.8 * S], [0, 3.8 * S]], 10);
    for (const sx of [-2.4 * S, 2.4 * S]) {
        const stack = makeMesh(`hangar_roof_exhaust_stack_${sx > 0 ? 'l' : 'r'}`, stackGeo, matTrim);
        stack.position.set(sx, bayRoofY + 0.9 * S, -4.6 * S);
        animGroup.add(stack);
    }
    stackGeo.dispose();

    // 7. Optional Rooftop Overhead Assembly Gantry Crane (Structure Knob)
    if (hasGantryCrane) {
        const gantryBaseY = bayRoofY + 1.25 * S;
        const gantryTopY = gantryBaseY + L.gantryH;
        const railSpanX = L.bayW * 0.46;

        const legGeo = makeRoundedBox(0.68 * S, L.gantryH, 0.68 * S, 0.08 * S, 1, L.smooth);
        for (const sx of [-1, 1]) {
            for (const sz of [-2.8 * S, 2.8 * S]) {
                const gLeg = makeMesh(`hangar_gantry_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, legGeo, matHardware);
                gLeg.position.set(sx * railSpanX, gantryBaseY + L.gantryH * 0.5, sz);
                animGroup.add(gLeg);
            }
            const rail = markNamedPart(makeMesh(`hangar_gantry_rail_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.56 * S, 0.62 * S, 8.2 * S, 0.08 * S, 1, L.smooth), matTrim));
            rail.position.set(sx * railSpanX, gantryTopY + 0.26 * S, 0);
            animGroup.add(rail);

            animGroup.add(makeStrutBetween(
                `hangar_gantry_brace_${sx > 0 ? 'l' : 'r'}`,
                [sx * railSpanX, gantryBaseY + 0.3 * S, -2.8 * S],
                [sx * railSpanX, gantryTopY - 0.2 * S, 2.8 * S],
                [0.14 * S, 0.14 * S], matTrim, { embed: 0.05 * S, radialSeg: 8 }
            ));
        }
        legGeo.dispose();

        const craneBridge = markNamedPart(makeMesh('hangar_gantry_bridge', makeRoundedBox(railSpanX * 2 + 1.2 * S, 0.86 * S, 1.45 * S, 0.10 * S, 2, L.smooth), matHardware));
        craneBridge.position.set(0, gantryTopY + 0.82 * S, 1.2 * S);
        const hoistUnit = markNamedPart(makeMesh('hangar_gantry_hoist', makeRoundedBox(1.8 * S, 1.15 * S, 1.65 * S, 0.10 * S, 1, L.smooth), matTrim));
        hoistUnit.position.set(-0.6 * S, gantryTopY + 0.22 * S, 1.2 * S);
        const hoistBeacon = makeMesh('hangar_gantry_beacon', new THREE.SphereGeometry(0.24 * S, 8, 6), matGlow, false);
        hoistBeacon.position.set(-0.6 * S, gantryTopY + 1.38 * S, 1.2 * S);
        animGroup.add(craneBridge, hoistUnit, hoistBeacon);
    }

    // 8. Optional Perimeter Floodlight Towers (Structure Knob)
    if (hasFloodlights) {
        const poleGeo = makeRoundedBox(0.52 * S, 3.6 * S, 0.52 * S, 0.06 * S, 1, L.smooth, 0.72);
        const headGeo = makeRoundedBox(0.92 * S, 0.54 * S, 0.62 * S, 0.06 * S, 1, L.smooth);
        const lensGeo = makeRoundedBox(0.76 * S, 0.34 * S, 0.16 * S, 0.03 * S, 1, L.smooth);
        for (const [fx, fz, tag] of [[-0.86, 0.86, 'rf'], [0.86, 0.86, 'lf'], [-0.86, -0.86, 'rb'], [0.86, -0.86, 'lb']]) {
            const pole = makeMesh(`hangar_flood_pole_${tag}`, poleGeo, matTrim);
            placeOnPlinth(pole, plinth, { xRatio: fx, zRatio: fz, margin: 0.35 * S, embed: 0.06 * S });
            animGroup.add(pole);

            const head = makeMesh(`hangar_flood_head_${tag}`, headGeo, matHardware);
            head.position.set(pole.position.x, pole.position.y + 1.92 * S, pole.position.z);
            head.lookAt(0, deckTopY + 6.0 * S, 0);
            animGroup.add(head);

            const lens = makeMesh(`hangar_flood_lens_${tag}`, lensGeo, matGlow, false);
            lens.position.set(0, 0, 0.30 * S);
            head.add(lens);
        }
        poleGeo.dispose(); headGeo.dispose(); lensGeo.dispose();
    }

    // 9. Canonical Sockets & Analytical Architecture Colliders
    addSocket('front_entry', animGroup, [0, deckTopY, L.plinthD * 0.5 + 1.85 * S], [0, 0, 0], { accepts: ['character_driver', 'prop_small'] });
    addSocket('roof_mount', animGroup, [towerCenterX, towerTopY + 4.25 * S, towerCenterZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('interior_socket', animGroup, [0, deckTopY + 0.62 * S, frontFaceZ + 0.45 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [siloCenterX - L.rSilo - 0.68 * S, deckTopY + 2.2 * S, 2.2 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinth, deck, rampMesh], { name: 'col_hangar_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([mainHall, wingL, wingR, roofCrown], { name: 'col_hangar_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([cmdTower, bridgePod], { name: 'col_command_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });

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