// Asset: fire_station_hq | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Metropolitan Fire Station HQ (16D_world_landmark · static_diorama · 24-34m civic landmark with hose-drying watchtower)

export const meta = {
    id: 'fire_station_hq',
    name: 'Metropolitan Fire Station HQ',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 9.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'emergency_dispatch'],
    sceneTags: ['fire_station', 'firehouse', 'emergency', 'landmark', 'city', 'architecture', 'tower'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_brick', options: ['heritage_brick', 'modern_rescue', 'coastal_station'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        bayCount: { type: 'select', group: 'structure', default: 'triple_bay', options: ['double_bay', 'triple_bay'] },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Heritage Brick HQ',
            values: { colorway: 'heritage_brick', accentColor: '', towerRatio: 1.0, bayCount: 'triple_bay', hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Coastal Twin-Bay',
            values: { colorway: 'coastal_station', accentColor: '', towerRatio: 0.9, bayCount: 'double_bay', hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Grand Metro Command',
            values: { colorway: 'heritage_brick', accentColor: '', towerRatio: 1.15, bayCount: 'triple_bay', hasFloodlights: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Night Dispatch Alert',
            values: { colorway: 'modern_rescue', accentColor: '#FF3B30', towerRatio: 1.05, bayCount: 'triple_bay', hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Modern Rescue Compact',
            values: { colorway: 'modern_rescue', accentColor: '#FF9E2C', towerRatio: 1.1, bayCount: 'double_bay', hasFloodlights: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['fire_engine_ladder_truck', 'city_fire_hydrant', 'asphalt_city_road', 'emergency_command_van'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted, makeStrutBetween,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_brick', 'modern_rescue', 'coastal_station'], 'heritage_brick');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerRatio = clamp(options.towerRatio, 0.9, 1.15, 1.0);
    const bayCount = pick(options.bayCount, ['double_bay', 'triple_bay'], 'triple_bay');
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, towerRatio, bayCount, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heritage_brick: {
            wall: '#A84238', stone: '#E4DCCE', dark: '#39404A', door: '#C93B4B',
            roof: '#3C5A58', metal: '#D4A24C', steel: '#B8C4D0', glow: '#FF9E2C', beacon: '#FF3B30'
        },
        modern_rescue: {
            wall: '#DCE2E8', stone: '#9AA4B2', dark: '#2B313B', door: '#D62828',
            roof: '#333C4A', metal: '#C8D2DC', steel: '#B8C4D0', glow: '#FFBE42', beacon: '#FF3B30'
        },
        coastal_station: {
            wall: '#E8DFCA', stone: '#C9B89C', dark: '#3D4852', door: '#C93B4B',
            roof: '#2E5B74', metal: '#D4A24C', steel: '#B8C4D0', glow: '#FFAE42', beacon: '#FF4F40'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_brick;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const warmGlowHex = pal.glow;

    const numBays = bayCount === 'triple_bay' ? 3 : 2;
    const hallW = (numBays === 3 ? 13.8 : 10.0) * S;
    const hallD = 8.4 * S;
    const plinthW = hallW + 3.0 * S;
    const plinthD = 13.6 * S;
    const plinthH = 0.52 * S;
    const stepH = 0.26 * S;
    const deckY = stepH - 0.02 * S + plinthH;
    const hallZ = -1.4 * S;
    const hallFrontZ = hallZ + hallD * 0.5;
    const hallBackZ = hallZ - hallD * 0.5;
    const groundH = 5.0 * S;
    const midY = deckY + groundH - 0.04 * S;
    const upperH = 4.2 * S;
    const upperW = hallW - 0.18 * S;
    const upperD = hallD - 0.18 * S;
    const roofY = midY + upperH;
    const towerW = 3.8 * S;
    const towerX = hallW * 0.5 - 1.15 * S;
    const towerZ = hallZ - 0.9 * S;
    const towerShaftH = 11.2 * S * towerRatio;
    const belfryY = roofY - 0.10 * S + towerShaftH;
    const belfryH = 2.55 * S;
    const spireBaseY = belfryY + belfryH + 0.36 * S;
    const spireRoofH = 3.4 * S * towerRatio;
    const mastH = 2.15 * S;
    const spireTopY = spireBaseY + spireRoofH + mastH;

    const L = strictLayout({
        S, numBays, hallW, hallD, plinthW, plinthD, plinthH, stepH, deckY,
        hallZ, hallFrontZ, hallBackZ, groundH, midY, upperH, upperW, upperD, roofY,
        towerW, towerX, towerZ, towerShaftH, belfryY, belfryH, spireBaseY, spireRoofH, mastH, spireTopY,
        bayW: 3.1 * S, bayH: 3.85 * S, baySpacing: 3.85 * S,
        rBell: 0.58 * S, rHydrant: 0.24 * S, rBeacon: 0.28 * S, rClock: 0.88 * S, rDish: 0.34 * S
    });

    const matWall = makeMat('mat_fs_wall', 'primary_surface', {
        color: pal.wall, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matStone = makeMat('mat_fs_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matDark = makeMat('mat_fs_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.74, metalness: 0.12, microTexture: true, microKind: 'panel_lines'
    });
    const matDoor = makeMat('mat_fs_door', 'cloth_accent', {
        color: pal.door, roughness: 0.44, metalness: 0.08, clearcoat: 0.25, clearcoatRoughness: 0.32
    });
    const matRoof = makeMat('mat_fs_roof', 'secondary_trim', {
        color: pal.roof, roughness: 0.62, metalness: 0.16, microTexture: true, microKind: 'roof_tiles'
    });
    const matBrass = makeMat('mat_fs_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_fs_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_fs_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.72, depthWrite: false,
        emissive: warmGlowHex, emissiveIntensity: nightMode ? 0.55 : 0.06,
        dayEmissive: warmGlowHex, dayEmissiveIntensity: 0.06, nightEmissive: warmGlowHex, nightEmissiveIntensity: 0.55
    });
    const matWarmGlow = makeMat('mat_fs_warm_glow', 'emissive_core', {
        color: warmGlowHex, roughness: 0.14, metalness: 0.06,
        emissive: warmGlowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: warmGlowHex, dayEmissiveIntensity: 0.28, nightEmissive: warmGlowHex, nightEmissiveIntensity: 1.55
    });
    const matBeacon = makeMat('mat_fs_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.45, nightEmissive: beaconHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_brick;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_fs_wall) matByName.mat_fs_wall.color.set(p.wall);
        if (matByName.mat_fs_stone) matByName.mat_fs_stone.color.set(p.stone);
        if (matByName.mat_fs_dark) matByName.mat_fs_dark.color.set(p.dark);
        if (matByName.mat_fs_door) matByName.mat_fs_door.color.set(p.door);
        if (matByName.mat_fs_roof) matByName.mat_fs_roof.color.set(p.roof);
        if (matByName.mat_fs_brass) matByName.mat_fs_brass.color.set(p.metal);
        if (matByName.mat_fs_glass) {
            setDayEmissive(matByName.mat_fs_glass, p.glow, 0.06);
            setNightEmissive(matByName.mat_fs_glass, p.glow, 0.55);
        }
        if (matByName.mat_fs_warm_glow) {
            matByName.mat_fs_warm_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_fs_warm_glow, p.glow, 0.28);
            setNightEmissive(matByName.mat_fs_warm_glow, p.glow, 1.55);
        }
        if (matByName.mat_fs_beacon) {
            matByName.mat_fs_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_fs_beacon, bHex, 0.45);
            setNightEmissive(matByName.mat_fs_beacon, bHex, 1.85);
        }
    });

    const smooth = roleProfile.smoothness || 2.4;

    // 1. Plinth & Driveway Apron
    const baseStep = markNamedPart(makeMesh('fs_plinth_curb_step', makeRoundedBox(L.plinthW + 0.8 * S, L.stepH, L.plinthD + 0.8 * S, 0.08 * S, 1, smooth), matStone));
    baseStep.position.set(0, L.stepH * 0.5, 0);
    animGroup.add(baseStep);

    const plinth = markNamedPart(makeMesh('fs_plinth_apron', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, smooth), matDark));
    plinth.position.set(0, L.stepH - 0.02 * S + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const apronPad = makeMesh('fs_apron_concrete_pad', makeRoundedBox(L.hallW + 0.6 * S, 0.08 * S, 3.6 * S, 0.03 * S, 1, smooth), matStone);
    apronPad.position.set(0, L.deckY + 0.02 * S, L.hallFrontZ + 1.95 * S);
    animGroup.add(apronPad);

    const stripeGeo = makeRoundedBox(0.24 * S, 0.06 * S, 2.8 * S, 0.02 * S, 1, smooth);
    for (const sx of [-1, 1]) {
        const stripe = makeMesh(`fs_apron_curb_stripe_${sx > 0 ? 'l' : 'r'}`, stripeGeo, matDoor);
        stripe.position.set(sx * (L.hallW * 0.5 + 0.16 * S), L.deckY + 0.04 * S, L.hallFrontZ + 1.95 * S);
        animGroup.add(stripe);
    }
    stripeGeo.dispose();

    // 2. Main Firehouse Hall (Ground Apparatus Floor + Upper Crew Quarters)
    const groundHall = markNamedPart(makeMesh('fs_main_hall_ground', bakeConvexEdgeHighlight(makeRoundedBox(L.hallW, L.groundH, L.hallD, 0.12 * S, 2, smooth)), matWall));
    groundHall.position.set(0, L.deckY + L.groundH * 0.5 - 0.04 * S, L.hallZ);
    animGroup.add(groundHall);

    const beltCornice = markNamedPart(makeMesh('fs_mid_belt_cornice', makeRoundedBox(L.hallW + 0.42 * S, 0.44 * S, L.hallD + 0.42 * S, 0.08 * S, 1, smooth), matStone));
    beltCornice.position.set(0, L.midY, L.hallZ);
    animGroup.add(beltCornice);

    const upperHall = markNamedPart(makeMesh('fs_main_hall_upper', bakeConvexEdgeHighlight(makeRoundedBox(L.upperW, L.upperH, L.upperD, 0.12 * S, 2, smooth)), matWall));
    upperHall.position.set(0, L.midY + L.upperH * 0.5, L.hallZ);
    animGroup.add(upperHall);

    const roofCornice = markNamedPart(makeMesh('fs_roof_cornice', makeRoundedBox(L.hallW + 0.52 * S, 0.52 * S, L.hallD + 0.52 * S, 0.09 * S, 1, smooth), matStone));
    roofCornice.position.set(0, L.roofY, L.hallZ);
    animGroup.add(roofCornice);

    // 4 Non-overlapping Parapet Walls
    const paraH = 0.82 * S;
    const paraT = 0.34 * S;
    const paraFBGeo = makeRoundedBox(L.upperW + 0.12 * S, paraH, paraT, 0.06 * S, 1, smooth);
    for (const sz of [-1, 1]) {
        const pWall = makeMesh(`fs_parapet_${sz > 0 ? 'front' : 'back'}`, paraFBGeo, matStone);
        pWall.position.set(0, L.roofY + 0.22 * S + paraH * 0.5, L.hallZ + sz * (L.upperD * 0.5 - paraT * 0.5));
        animGroup.add(pWall);
    }
    paraFBGeo.dispose();

    const paraLRGeo = makeRoundedBox(paraT, paraH - 0.04 * S, L.upperD - paraT * 2 - 0.06 * S, 0.06 * S, 1, smooth);
    for (const sx of [-1, 1]) {
        const pSide = makeMesh(`fs_parapet_${sx > 0 ? 'left' : 'right'}`, paraLRGeo, matStone);
        pSide.position.set(sx * (L.upperW * 0.5 - paraT * 0.5), L.roofY + 0.22 * S + (paraH - 0.04 * S) * 0.5, L.hallZ);
        animGroup.add(pSide);
    }
    paraLRGeo.dispose();

    // 4 Corner Limestone Quoins / Pilasters on Main Hall
    const hallPilGeo = makeRoundedBox(0.56 * S, L.groundH + L.upperH - 0.20 * S, 0.56 * S, 0.08 * S, 1, smooth);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`fs_hall_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, hallPilGeo, matStone);
            pil.position.set(sx * (L.hallW * 0.5 - 0.14 * S), L.deckY + (L.groundH + L.upperH) * 0.5 - 0.12 * S, L.hallZ + sz * (L.hallD * 0.5 - 0.14 * S));
            animGroup.add(pil);
        }
    }
    hallPilGeo.dispose();

    // 3. Apparatus Bays (2 or 3 Recessed Garage Bays with Roll-Up Doors & Lintels)
    const bayOffsets = L.numBays === 3 ? [-L.baySpacing, 0, L.baySpacing] : [-L.baySpacing * 0.55, L.baySpacing * 0.55];
    const bayFrameGeo = makeRecessedPanel(L.bayW, L.bayH, 0.78 * S, 0.24 * S, 0.54 * S, 0.05 * S);
    const lintelGeo = makeRoundedBox(L.bayW + 0.34 * S, 0.38 * S, 0.36 * S, 0.06 * S, 1, smooth);
    const lampBarGeo = makeRoundedBox(L.bayW * 0.62, 0.14 * S, 0.18 * S, 0.03 * S, 1, smooth);
    const bayBeaconGeo = new THREE.SphereGeometry(0.16 * S, 10, 8);

    for (let bi = 0; bi < bayOffsets.length; bi++) {
        const bx = bayOffsets[bi];
        const isOpenCenter = (L.numBays === 3 && bi === 1) || (L.numBays === 2 && bi === 0);
        const frame = markNamedPart(makeMesh(`fs_apparatus_bay_${bi + 1}`, bayFrameGeo, matStone));
        frame.position.set(bx, L.deckY + L.bayH * 0.5 - 0.02 * S, L.hallFrontZ + 0.18 * S);
        animGroup.add(frame);

        const doorH = isOpenCenter ? L.bayH * 0.36 : L.bayH * 0.86;
        const doorGeo = makeRoundedBox(L.bayW - 0.54 * S, doorH, 0.16 * S, 0.03 * S, 1, smooth);
        const door = makeMesh(`fs_bay_rollup_door_${bi + 1}`, doorGeo, matDoor);
        door.position.set(bx, L.deckY + L.bayH - 0.26 * S - doorH * 0.5, L.hallFrontZ + 0.24 * S);
        animGroup.add(door);
        doorGeo.dispose();

        const lintel = makeMesh(`fs_bay_lintel_${bi + 1}`, lintelGeo, matStone);
        lintel.position.set(bx, L.deckY + L.bayH + 0.16 * S, L.hallFrontZ + 0.22 * S);
        animGroup.add(lintel);

        const lampBar = makeMesh(`fs_bay_interior_light_${bi + 1}`, lampBarGeo, matWarmGlow, false);
        lampBar.position.set(bx, L.deckY + L.bayH - 0.36 * S, L.hallFrontZ + 0.42 * S);
        animGroup.add(lampBar);

        const bLamp = makeMesh(`fs_bay_dispatch_beacon_${bi + 1}`, bayBeaconGeo, matBeacon, false);
        bLamp.position.set(bx, L.deckY + L.bayH + 0.48 * S, L.hallFrontZ + 0.26 * S);
        animGroup.add(bLamp);
    }
    bayFrameGeo.dispose(); lintelGeo.dispose(); lampBarGeo.dispose(); bayBeaconGeo.dispose();

    // 4. Front Civic Signage Frieze & 512px Fire Station Plaque
    const friezeBoard = markNamedPart(makeMesh('fs_civic_sign_frieze', makeRoundedBox(5.6 * S, 1.05 * S, 0.32 * S, 0.06 * S, 1, smooth), matStone));
    friezeBoard.position.set(0, L.roofY + 0.58 * S, L.hallFrontZ + 0.08 * S);
    animGroup.add(friezeBoard);

    const matSignDecal = makeCanvasDecal('mat_fs_civic_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252B34';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#C93B4B';
        ctx2d.fillRect(24, 24, 96, h - 48);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('01', 72, h * 0.52, 84);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('FIRE STATION', 142, h * 0.52, w - 166);
    }, { width: 512, height: 128, dayEmissive: warmGlowHex, dayEmissiveIntensity: 0.16, nightEmissive: warmGlowHex, nightEmissiveIntensity: 1.10 });
    mountSurfaceDecal('fs_civic_sign_decal', friezeBoard, matSignDecal, [5.1 * S, 0.84 * S], { face: '+z', surfaceOffset: 0.022 * S, parent: animGroup });

    // 5. Upper Floor Windows (Front, Sides & Rear for 4-View Polish)
    const winFrameGeo = makeRecessedPanel(1.35 * S, 1.95 * S, 0.36 * S, 0.16 * S, 0.22 * S, 0.03 * S);
    const winGlassGeo = makeRoundedBox(1.00 * S, 1.60 * S, 0.08 * S, 0.02 * S, 1, smooth);
    const frontWinXs = L.numBays === 3 ? [-4.8 * S, -1.6 * S, 1.6 * S, 4.8 * S] : [-3.2 * S, -1.1 * S, 1.1 * S, 3.2 * S];
    for (let wi = 0; wi < frontWinXs.length; wi++) {
        const wx = frontWinXs[wi];
        const wy = L.midY + L.upperH * 0.52;
        const wf = makeMesh(`fs_upper_win_front_${wi + 1}`, winFrameGeo, matStone);
        wf.position.set(wx, wy, L.hallZ + L.upperD * 0.5 + 0.08 * S);
        const wg = makeMesh(`fs_upper_glass_front_${wi + 1}`, winGlassGeo, matGlass, false);
        wg.position.set(wx, wy, L.hallZ + L.upperD * 0.5 + 0.14 * S);
        animGroup.add(wf, wg);
    }

    // Rear Upper Windows (back_34 detail)
    for (const [ri, rx] of [[-2.8 * S, -1], [0.2 * S, 0], [-2.8 * S, 1]].entries()) {
        if (ri === 2) continue;
        const wy = L.midY + L.upperH * 0.52;
        const wf = makeMesh(`fs_upper_win_rear_${ri + 1}`, winFrameGeo, matStone);
        wf.position.set(rx[0], wy, L.hallZ - L.upperD * 0.5 - 0.08 * S);
        wf.rotation.y = Math.PI;
        const wg = makeMesh(`fs_upper_glass_rear_${ri + 1}`, winGlassGeo, matGlass, false);
        wg.position.set(rx[0], wy, L.hallZ - L.upperD * 0.5 - 0.14 * S);
        animGroup.add(wf, wg);
    }

    // West Side (-X) Upper Windows
    for (const [si, sz] of [L.hallZ - 1.8 * S, L.hallZ + 1.8 * S].entries()) {
        const wy = L.midY + L.upperH * 0.52;
        const wf = makeMesh(`fs_upper_win_side_${si + 1}`, winFrameGeo, matStone);
        wf.position.set(-L.upperW * 0.5 - 0.08 * S, wy, sz);
        wf.rotation.y = -Math.PI * 0.5;
        const wg = makeMesh(`fs_upper_glass_side_${si + 1}`, winGlassGeo, matGlass, false);
        wg.position.set(-L.upperW * 0.5 - 0.14 * S, wy, sz);
        wg.rotation.y = -Math.PI * 0.5;
        animGroup.add(wf, wg);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose();

    // 6. Rear Service Entrance, Generator & West Hose Cabinet (Back-3/4 Polish)
    const rearVestibule = markNamedPart(makeMesh('fs_rear_service_entry', makeRecessedPanel(2.0 * S, 2.7 * S, 0.62 * S, 0.22 * S, 0.40 * S, 0.04 * S), matStone));
    rearVestibule.position.set(-2.2 * S, L.deckY + 1.32 * S, L.hallBackZ - 0.18 * S);
    rearVestibule.rotation.y = Math.PI;
    animGroup.add(rearVestibule);

    const rearGen = markNamedPart(makeMesh('fs_rear_backup_generator', makeRoundedBox(2.2 * S, 1.45 * S, 1.15 * S, 0.08 * S, 1, smooth), matDark));
    rearGen.position.set(1.2 * S, L.deckY + 0.70 * S, L.hallBackZ - 0.72 * S);
    animGroup.add(rearGen);

    const hoseCabinet = markNamedPart(makeMesh('fs_side_hose_cabinet', makeRecessedPanel(0.44 * S, 1.65 * S, 1.35 * S, 0.12 * S, 0.26 * S, 0.03 * S, { upAxis: '-x' }), matDoor));
    hoseCabinet.position.set(-L.hallW * 0.5 - 0.14 * S, L.deckY + 1.65 * S, L.hallZ + 1.4 * S);
    animGroup.add(hoseCabinet);

    // 7. Rooftop Dispatch Details (Top-Down Polish)
    const bulkhead = markNamedPart(makeMesh('fs_roof_stair_bulkhead', makeRoundedBox(2.6 * S, 2.1 * S, 3.0 * S, 0.10 * S, 1, smooth), matStone));
    bulkhead.position.set(-L.upperW * 0.26, L.roofY + 1.05 * S, L.hallZ - 1.4 * S);
    animGroup.add(bulkhead);

    const hvacUnit = markNamedPart(makeMesh('fs_roof_hvac_unit', makeRoundedBox(2.3 * S, 1.05 * S, 1.65 * S, 0.08 * S, 1, smooth), matSteel));
    hvacUnit.position.set(-L.upperW * 0.26, L.roofY + 0.52 * S, L.hallZ + 1.8 * S);
    animGroup.add(hvacUnit);

    const hvacFan = makeMesh('fs_roof_hvac_fan', new THREE.CylinderGeometry(0.55 * S, 0.55 * S, 0.18 * S, 14), matDark);
    hvacFan.position.set(-L.upperW * 0.26, L.roofY + 1.08 * S, L.hallZ + 1.8 * S);
    animGroup.add(hvacFan);

    const skylight = markNamedPart(makeMesh('fs_roof_skylight', makeRoundedBox(2.6 * S, 0.46 * S, 2.2 * S, 0.08 * S, 1, smooth, 0.84), matGlass, false));
    skylight.position.set(0.35 * S, L.roofY + 0.22 * S, L.hallZ + 1.5 * S);
    animGroup.add(skylight);

    const roofPad = makeMesh('fs_roof_emblem_pad', new THREE.CylinderGeometry(1.45 * S, 1.55 * S, 0.14 * S, 18), matDark);
    roofPad.position.set(0.35 * S, L.roofY + 0.06 * S, L.hallZ - 1.4 * S);
    animGroup.add(roofPad);

    // 8. Asymmetric Hose-Drying & Dispatch Watch Tower (Reaches 24-34m Monumental Silhouette)
    const towerLower = markNamedPart(makeMesh('fs_tower_base_pier', makeRoundedBox(L.towerW + 0.36 * S, L.roofY - L.deckY + 0.24 * S, L.towerW + 0.36 * S, 0.12 * S, 2, smooth), matWall));
    towerLower.position.set(L.towerX, L.deckY + (L.roofY - L.deckY) * 0.5, L.towerZ);
    animGroup.add(towerLower);

    const towerShaft = markNamedPart(makeMesh('fs_watchtower_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerShaftH, L.towerW, 0.14 * S, 2, smooth, 0.86)), matWall));
    towerShaft.position.set(L.towerX, L.roofY - 0.10 * S + L.towerShaftH * 0.5, L.towerZ);
    animGroup.add(towerShaft);

    const tPilGeo = makeRoundedBox(0.46 * S, L.towerShaftH - 0.30 * S, 0.46 * S, 0.06 * S, 1, smooth, 0.86);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tPil = makeMesh(`fs_tower_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, tPilGeo, matStone);
            tPil.position.set(L.towerX + sx * (L.towerW * 0.45), L.roofY + L.towerShaftH * 0.48, L.towerZ + sz * (L.towerW * 0.45));
            animGroup.add(tPil);
        }
    }
    tPilGeo.dispose();

    const tBandGeo = makeRoundedBox(1, 0.34 * S, 1, 0.06 * S, 1, smooth);
    for (const [bi, frac] of [0.28, 0.60, 0.90].entries()) {
        const bw = L.towerW * (1 - 0.14 * frac) + 0.30 * S;
        const band = makeMesh(`fs_tower_band_${bi + 1}`, tBandGeo, matStone);
        band.scale.set(bw, 1, bw);
        band.position.set(L.towerX, L.roofY + L.towerShaftH * frac, L.towerZ);
        animGroup.add(band);
    }
    tBandGeo.dispose();

    // Helical Brass Conduit / Trim Wrapping Tower Shaft
    const helixGeo = wrapRibbonOnSurface((y, t) => (L.towerW * 0.54) * (1 - 0.14 * t) + 0.08 * S, L.roofY + 0.8 * S, L.belfryY - 0.8 * S, {
        turns: 1.0, samples: 24, thickness: 0.12 * S, width: 0.28 * S, embed: 0.02 * S
    });
    const helixMesh = markNamedPart(makeMesh('fs_tower_helical_conduit', helixGeo, matBrass));
    helixMesh.position.set(L.towerX, 0, L.towerZ);
    animGroup.add(helixMesh);
    helixGeo.dispose();

    // Hose-Drying Ventilation Slits on All 4 Tower Faces
    const slitGeo = makeRoundedBox(0.54 * S, 3.2 * S, 0.18 * S, 0.04 * S, 1, smooth);
    for (const [si, ox, oz, ry] of [
        [1, 0, L.towerW * 0.46, 0],
        [2, 0, -L.towerW * 0.46, Math.PI],
        [3, L.towerW * 0.46, 0, Math.PI * 0.5],
        [4, -L.towerW * 0.46, 0, -Math.PI * 0.5]
    ]) {
        const slit = makeMesh(`fs_tower_louver_slit_${si}`, slitGeo, matDark);
        slit.position.set(L.towerX + ox, L.roofY + L.towerShaftH * 0.44, L.towerZ + oz);
        slit.rotation.y = ry;
        animGroup.add(slit);
    }
    slitGeo.dispose();

    // Circular 512px Station Clock on Front (+Z) of Watch Tower
    const clockBezel = markNamedPart(makeMesh('fs_tower_clock_bezel', new THREE.CylinderGeometry(L.rClock * 1.12, L.rClock * 1.16, 0.26 * S, 20), matBrass));
    clockBezel.rotation.x = Math.PI * 0.5;
    clockBezel.position.set(L.towerX, L.roofY + L.towerShaftH * 0.76, L.towerZ + L.towerW * 0.47);
    animGroup.add(clockBezel);

    const matClockDecal = makeCanvasDecal('mat_fs_tower_clock', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#2B313B';
        ctx2d.lineWidth = 10;
        ctx2d.stroke();
        for (let k = 0; k < 12; k++) {
            const ang = (k / 12) * Math.PI * 2;
            ctx2d.strokeStyle = '#2B313B';
            ctx2d.lineWidth = k % 3 === 0 ? 10 : 5;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * rad * 0.76, cy + Math.sin(ang) * rad * 0.76);
            ctx2d.lineTo(cx + Math.cos(ang) * rad * 0.92, cy + Math.sin(ang) * rad * 0.92);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + rad * 0.46, cy - rad * 0.28);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#2B313B';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx - rad * 0.16, cy - rad * 0.64);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: warmGlowHex, dayEmissiveIntensity: 0.14, nightEmissive: warmGlowHex, nightEmissiveIntensity: 1.05 });
    mountSurfaceDecal('fs_tower_clock_face', clockBezel, matClockDecal, [L.rClock * 1.92, L.rClock * 1.92], { face: '+z', shape: 'circle', surfaceOffset: 0.020 * S, parent: animGroup });

    // Belfry Observation Deck, 4 Columns & Watertight Bronze Station Bell
    const belfryDeck = markNamedPart(makeMesh('fs_belfry_deck', makeRoundedBox(L.towerW + 0.66 * S, 0.48 * S, L.towerW + 0.66 * S, 0.09 * S, 1, smooth), matStone));
    belfryDeck.position.set(L.towerX, L.belfryY, L.towerZ);
    animGroup.add(belfryDeck);

    const colGeo = makeRoundedBox(0.46 * S, L.belfryH, 0.46 * S, 0.06 * S, 1, smooth);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const col = makeMesh(`fs_belfry_col_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, colGeo, matStone);
            col.position.set(L.towerX + sx * (L.towerW * 0.42), L.belfryY + 0.20 * S + L.belfryH * 0.5, L.towerZ + sz * (L.towerW * 0.42));
            animGroup.add(col);
        }
    }
    colGeo.dispose();

    const bellGeo = makeLatheProfile([
        [0, -0.58 * S],
        [L.rBell * 1.0, -0.52 * S],
        [L.rBell * 0.78, -0.20 * S],
        [L.rBell * 0.56, 0.24 * S],
        [L.rBell * 0.34, 0.50 * S],
        [0, 0.58 * S]
    ], 16);
    const bell = markNamedPart(makeMesh('fs_bronze_station_bell', bellGeo, matBrass));
    bell.position.set(L.towerX, L.belfryY + L.belfryH * 0.58, L.towerZ);
    animGroup.add(bell);
    bellGeo.dispose();

    const belfryCap = makeMesh('fs_belfry_cornice', makeRoundedBox(L.towerW + 0.84 * S, 0.44 * S, L.towerW + 0.84 * S, 0.08 * S, 1, smooth), matStone);
    belfryCap.position.set(L.towerX, L.spireBaseY - 0.14 * S, L.towerZ);
    animGroup.add(belfryCap);

    // Pyramidal Roof, Communications Mast, Siren Horns & Aviation Beacon
    const spireRoofGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(L.towerW * 0.82, L.spireRoofH, 4)));
    spireRoofGeo.rotateY(Math.PI * 0.25);
    const spireRoof = markNamedPart(makeMesh('fs_tower_pyramidal_roof', spireRoofGeo, matRoof));
    spireRoof.position.set(L.towerX, L.spireBaseY + L.spireRoofH * 0.5 - 0.06 * S, L.towerZ);
    animGroup.add(spireRoof);
    spireRoofGeo.dispose();

    const finialCollar = makeMesh('fs_spire_finial_collar', makeRoundedBox(0.72 * S, 0.38 * S, 0.72 * S, 0.06 * S, 1, smooth), matBrass);
    finialCollar.position.set(L.towerX, L.spireBaseY + L.spireRoofH - 0.14 * S, L.towerZ);
    animGroup.add(finialCollar);

    const mastMesh = markNamedPart(makeMesh('fs_comms_mast', new THREE.CylinderGeometry(0.09 * S, 0.16 * S, L.mastH, 10), matSteel));
    mastMesh.position.set(L.towerX, L.spireBaseY + L.spireRoofH + L.mastH * 0.5 - 0.12 * S, L.towerZ);
    animGroup.add(mastMesh);

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `fs_mast_guy_strut_${sx > 0 ? 'l' : 'r'}`,
            [L.towerX + sx * 1.15 * S, L.spireBaseY + L.spireRoofH * 0.45, L.towerZ],
            [L.towerX, L.spireTopY - 0.85 * S, L.towerZ],
            0.055 * S, matSteel, { embed: 0.04 * S, parent: animGroup }
        );
        const sirenHorn = makeMesh(`fs_siren_horn_${sx > 0 ? 'l' : 'r'}`, new THREE.ConeGeometry(L.rDish, 0.52 * S, 10), matBrass);
        sirenHorn.rotation.z = sx * Math.PI * 0.5;
        sirenHorn.position.set(L.towerX + sx * 0.38 * S, L.spireTopY - 0.65 * S, L.towerZ);
        animGroup.add(sirenHorn);
    }

    const aviationBeacon = markNamedPart(makeMesh('fs_aviation_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 10), matBeacon, false));
    aviationBeacon.position.set(L.towerX, L.spireTopY + 0.08 * S, L.towerZ);
    animGroup.add(aviationBeacon);

    // 9. Optional Apron Floodlights, Safety Bollards & Street Fire Hydrant
    if (hasFloodlights) {
        const lampGeo = makeRoundedBox(0.46 * S, 0.92 * S, 0.46 * S, 0.07 * S, 1, smooth);
        const lensGeo = new THREE.SphereGeometry(0.18 * S, 8, 6);
        for (const [fx, fz] of [[-0.86, 0.86], [0.86, 0.86], [-0.86, -0.84], [0.86, -0.84]]) {
            const post = makeMesh(`fs_apron_floodlight_${fx}_${fz}`, lampGeo, matDark);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.30 * S, embed: 0.04 * S });
            animGroup.add(post);
            const lens = makeMesh(`fs_apron_flood_lens_${fx}_${fz}`, lensGeo, matWarmGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.54 * S, post.position.z);
            animGroup.add(lens);
        }
        lampGeo.dispose(); lensGeo.dispose();

        const hydrantGeo = makeLatheProfile([
            [0, 0],
            [L.rHydrant * 1.15, 0.04 * S],
            [L.rHydrant * 0.86, 0.18 * S],
            [L.rHydrant * 0.82, 0.72 * S],
            [L.rHydrant * 1.04, 0.80 * S],
            [L.rHydrant * 0.62, 0.96 * S],
            [0, 1.04 * S]
        ], 12);
        const hydrant = markNamedPart(makeMesh('fs_street_fire_hydrant', hydrantGeo, matDoor));
        placeOnPlinth(hydrant, plinth, { xRatio: -0.68, zRatio: 0.76, margin: 0.35 * S, embed: 0.03 * S });
        animGroup.add(hydrant);
        hydrantGeo.dispose();

        const bollardGeo = new THREE.CylinderGeometry(0.13 * S, 0.15 * S, 0.88 * S, 10);
        for (const [bi, bx] of [-L.hallW * 0.46, L.hallW * 0.46].entries()) {
            const bol = makeMesh(`fs_apron_bollard_${bi + 1}`, bollardGeo, matBrass);
            bol.position.set(bx, L.deckY + 0.42 * S, L.hallFrontZ + 1.25 * S);
            animGroup.add(bol);
        }
        bollardGeo.dispose();
    }

    // 10. Bounded-Autonomy Sockets & Analytical Physics Colliders
    addSocket('front_entry', animGroup, [0, L.deckY, L.plinthD * 0.5 - 0.35 * S], [0, 0, 0], { accepts: ['character_driver', 'prop_small'] });
    addSocket('roof_mount', animGroup, [L.towerX, L.spireTopY + 0.42 * S, L.towerZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.roofY + 0.58 * S, L.hallFrontZ + 0.30 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([baseStep, plinth], { name: 'col_fs_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([groundHall, upperHall, roofCornice], { name: 'col_fs_main_hall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([towerLower, towerShaft, belfryDeck, spireRoof], { name: 'col_fs_watchtower', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}