// Asset: city_fire_station_hq | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'city_fire_station_hq',
    name: 'Metropolitan Fire Station HQ',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 9.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'emergency_hq', 'night_beacon'],
    sceneTags: ['fire_station', 'emergency', 'landmark', 'tower', 'city', 'civic', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_brick', options: ['crimson_brick', 'civic_limestone', 'modern_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        hasCommsArray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Brick Firehouse HQ',
            values: { colorway: 'crimson_brick', accentColor: '', spireRatio: 1.0, hasFloodlights: true, hasCommsArray: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact District Station',
            values: { colorway: 'civic_limestone', accentColor: '', spireRatio: 0.92, hasFloodlights: false, hasCommsArray: false, nightMode: false, scale: 0.94 }
        },
        grand_max: {
            label: 'Grand Metro Fire Tower',
            values: { colorway: 'crimson_brick', accentColor: '#FF9E2C', spireRatio: 1.12, hasFloodlights: true, hasCommsArray: true, nightMode: false, scale: 1.06 }
        },
        night_or_state: {
            label: 'Night Alarm Dispatch',
            values: { colorway: 'modern_slate', accentColor: '#FF3B4E', spireRatio: 1.05, hasFloodlights: true, hasCommsArray: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Heritage Limestone Watchtower',
            values: { colorway: 'civic_limestone', accentColor: '#00E5FF', spireRatio: 1.0, hasFloodlights: true, hasCommsArray: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['city_fire_ladder_truck', 'city_asphalt_avenue_6m', 'city_emergency_hydrant_prop', 'city_firefighter_captain'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
        makeStrutBetween, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_brick', 'civic_limestone', 'modern_slate'], 'crimson_brick');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.9, 1.15, 1.0);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const hasCommsArray = options.hasCommsArray !== undefined ? Boolean(options.hasCommsArray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, hasFloodlights, hasCommsArray, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16D_world_landmark',
        rigClass: 'static_diorama',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        crimson_brick: {
            brick: '#A63A38',
            stone: '#DDD4C4',
            shutter: '#C93B4B',
            dark: '#3B424D',
            metal: '#7D8B99',
            brass: '#D4A24C',
            cupola: '#4A7C6F',
            glass: '#8FD3F4',
            winGlow: '#FFBE62',
            beacon: '#FF3B4E'
        },
        civic_limestone: {
            brick: '#D8CEBC',
            stone: '#EFE9DC',
            shutter: '#C43844',
            dark: '#484F5A',
            metal: '#8A96A3',
            brass: '#D4A24C',
            cupola: '#5C6F7E',
            glass: '#8FD3F4',
            winGlow: '#FFBE62',
            beacon: '#FF5A36'
        },
        modern_slate: {
            brick: '#4C5664',
            stone: '#BFC7D1',
            shutter: '#D93B48',
            dark: '#282E36',
            metal: '#9AA8B6',
            brass: '#D9A74A',
            cupola: '#343D48',
            glass: '#7CC6E8',
            winGlow: '#FFB44C',
            beacon: '#FF2E4C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_brick;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const winGlowHex = pal.winGlow;

    const L = strictLayout({
        S,
        spireRatio,
        plinthW: 16.4 * S,
        plinthH: 0.72 * S,
        plinthD: 12.6 * S,
        hallW: 11.4 * S,
        hallH: 11.2 * S,
        hallD: 9.6 * S,
        hallX: 1.6 * S,
        hallZ: -0.3 * S,
        hallBaseY: 0.68 * S,
        hallFrontZ: 4.5 * S,
        hallBackZ: -5.1 * S,
        towerW: 4.5 * S,
        towerX: -5.15 * S,
        towerZ: 2.65 * S,
        towerShaftH: 17.6 * S * spireRatio,
        belfryH: 3.1 * S * spireRatio,
        cupolaH: 2.7 * S * spireRatio,
        spireMastH: 3.4 * S * spireRatio,
        rClock: 1.18 * S,
        rBell: 0.62 * S,
        rHydrant: 0.24 * S,
        rMast: 0.14 * S
    });

    const matBrick = makeMat('mat_fs_brick', 'primary_surface', {
        color: pal.brick, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_fs_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matShutter = makeMat('mat_fs_shutter', 'secondary_trim', {
        color: pal.shutter, roughness: 0.44, metalness: 0.14, microTexture: true, microKind: 'panel_lines'
    });
    const matDark = makeMat('mat_fs_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.76, metalness: 0.06
    });
    const matMetal = makeMat('mat_fs_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_fs_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matCupola = makeMat('mat_fs_cupola', 'secondary_trim', {
        color: pal.cupola, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.78, microTexture: true, microKind: 'roof_tiles'
    });
    const matGlass = makeMat('mat_fs_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        emissive: winGlowHex, emissiveIntensity: nightMode ? 1.05 : 0.06,
        dayEmissive: winGlowHex, dayEmissiveIntensity: 0.06,
        nightEmissive: winGlowHex, nightEmissiveIntensity: 1.05
    });
    const matBeacon = makeMat('mat_fs_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.85 : 0.40,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.40,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_brick;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_fs_brick) matByName.mat_fs_brick.color.set(p.brick);
        if (matByName.mat_fs_stone) matByName.mat_fs_stone.color.set(p.stone);
        if (matByName.mat_fs_shutter) matByName.mat_fs_shutter.color.set(p.shutter);
        if (matByName.mat_fs_dark) matByName.mat_fs_dark.color.set(p.dark);
        if (matByName.mat_fs_metal) matByName.mat_fs_metal.color.set(p.metal);
        if (matByName.mat_fs_brass) matByName.mat_fs_brass.color.set(p.brass);
        if (matByName.mat_fs_cupola) matByName.mat_fs_cupola.color.set(p.cupola);
        if (matByName.mat_fs_glass) {
            matByName.mat_fs_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_fs_glass, p.winGlow, 0.06);
            setNightEmissive(matByName.mat_fs_glass, p.winGlow, 1.05);
        }
        if (matByName.mat_fs_beacon) {
            matByName.mat_fs_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_fs_beacon, bHex, 0.40);
            setNightEmissive(matByName.mat_fs_beacon, bHex, 1.85);
        }
    });

    // ---- 1. Civic Plinth & Apron ----
    const baseStep = markNamedPart(makeMesh(
        'station_apron_step',
        makeRoundedBox(L.plinthW + 0.84 * S, 0.28 * S, L.plinthD + 0.84 * S, 0.08 * S, 1, 2.5),
        matDark
    ));
    baseStep.position.set(0, 0.14 * S, 0);
    animGroup.add(baseStep);

    const plinth = markNamedPart(makeMesh(
        'station_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, 2.5),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    // ---- 2. Main 3-Story Firehouse Hall ----
    const mainHall = markNamedPart(makeMesh(
        'firehouse_main_hall',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hallW, L.hallH, L.hallD, 0.14 * S, 2, 2.5)),
        matBrick
    ));
    mainHall.position.set(L.hallX, L.hallBaseY + L.hallH * 0.5, L.hallZ);
    animGroup.add(mainHall);

    const hallTopY = L.hallBaseY + L.hallH;
    for (const [idx, beltY, beltH, stepOut] of [
        [1, L.hallBaseY + 4.75 * S, 0.34 * S, 0.36 * S],
        [2, L.hallBaseY + 8.15 * S, 0.28 * S, 0.32 * S],
        [3, hallTopY - 0.18 * S, 0.46 * S, 0.52 * S]
    ]) {
        const belt = makeMesh(
            `firehouse_cornice_belt_${idx}`,
            makeRoundedBox(L.hallW + stepOut, beltH, L.hallD + stepOut, 0.07 * S, 1, 2.5),
            matStone
        );
        belt.position.set(L.hallX, beltY, L.hallZ);
        animGroup.add(belt);
    }

    const roofDeck = makeMesh(
        'firehouse_roof_deck',
        makeRoundedBox(L.hallW - 0.42 * S, 0.22 * S, L.hallD - 0.42 * S, 0.05 * S, 1, 2.5),
        matDark
    );
    roofDeck.position.set(L.hallX, hallTopY + 0.04 * S, L.hallZ);
    animGroup.add(roofDeck);

    const parapetH = 0.72 * S;
    const parapetT = 0.34 * S;
    const parapetFront = makeMesh('firehouse_parapet_front', makeRoundedBox(L.hallW + 0.14 * S, parapetH, parapetT, 0.06 * S, 1, 2.5), matBrick);
    parapetFront.position.set(L.hallX, hallTopY + parapetH * 0.5 - 0.04 * S, L.hallFrontZ - parapetT * 0.5 + 0.07 * S);
    const parapetBack = makeMesh('firehouse_parapet_back', makeRoundedBox(L.hallW + 0.14 * S, parapetH, parapetT, 0.06 * S, 1, 2.5), matBrick);
    parapetBack.position.set(L.hallX, hallTopY + parapetH * 0.5 - 0.04 * S, L.hallBackZ + parapetT * 0.5 - 0.07 * S);
    const parapetRight = makeMesh('firehouse_parapet_right', makeRoundedBox(parapetT, parapetH, L.hallD - parapetT * 2.0, 0.06 * S, 1, 2.5), matBrick);
    parapetRight.position.set(L.hallX + L.hallW * 0.5 - parapetT * 0.5 + 0.07 * S, hallTopY + parapetH * 0.5 - 0.04 * S, L.hallZ);
    const parapetLeft = makeMesh('firehouse_parapet_left', makeRoundedBox(parapetT, parapetH, L.hallD - parapetT * 2.0, 0.06 * S, 1, 2.5), matBrick);
    parapetLeft.position.set(L.hallX - L.hallW * 0.5 + parapetT * 0.5 - 0.07 * S, hallTopY + parapetH * 0.5 - 0.04 * S, L.hallZ);
    animGroup.add(parapetFront, parapetBack, parapetRight, parapetLeft);

    const copingFront = makeMesh('firehouse_coping_front', makeRoundedBox(L.hallW + 0.30 * S, 0.16 * S, parapetT + 0.14 * S, 0.04 * S, 1, 2.5), matStone);
    copingFront.position.set(L.hallX, hallTopY + parapetH + 0.02 * S, parapetFront.position.z);
    const copingBack = makeMesh('firehouse_coping_back', makeRoundedBox(L.hallW + 0.30 * S, 0.16 * S, parapetT + 0.14 * S, 0.04 * S, 1, 2.5), matStone);
    copingBack.position.set(L.hallX, hallTopY + parapetH + 0.02 * S, parapetBack.position.z);
    animGroup.add(copingFront, copingBack);

    // ---- 3. Twin Apparatus Bays & Recessed Pedestrian Vestibule ----
    const bayPositionsX = [L.hallX - 2.65 * S, L.hallX + 1.15 * S];
    const bayW = 3.35 * S;
    const bayH = 4.15 * S;
    const bayD = 0.72 * S;
    const bayCenterY = L.hallBaseY + bayH * 0.5 + 0.04 * S;
    const bayCenterZ = L.hallFrontZ + 0.18 * S;

    const bayFrameGeo = makeRecessedPanel(bayW, bayH, bayD, 0.30 * S, 0.46 * S, 0.06 * S);
    const shutterGeo = makeRoundedBox(bayW - 0.68 * S, bayH - 0.92 * S, 0.14 * S, 0.03 * S, 1, 2.4);
    const ribGeo = makeRoundedBox(bayW - 0.78 * S, 0.08 * S, 0.06 * S, 0.02 * S, 1, 2.3);
    const transomGeo = makeRoundedBox(bayW - 0.72 * S, 0.42 * S, 0.10 * S, 0.02 * S, 1, 2.3);

    for (const [bi, bx] of bayPositionsX.entries()) {
        const bayNum = bi + 1;
        const bayFrame = markNamedPart(makeMesh(`apparatus_bay_frame_${bayNum}`, bayFrameGeo, matStone));
        bayFrame.position.set(bx, bayCenterY, bayCenterZ);
        animGroup.add(bayFrame);

        const shutter = markNamedPart(makeMesh(`apparatus_bay_shutter_${bayNum}`, shutterGeo, matShutter));
        shutter.position.set(bx, L.hallBaseY + (bayH - 0.92 * S) * 0.5 + 0.08 * S, bayCenterZ + 0.02 * S);
        animGroup.add(shutter);

        for (let ri = 0; ri < 4; ri++) {
            const rib = makeMesh(`bay_${bayNum}_shutter_rib_${ri + 1}`, ribGeo, matBrass);
            rib.position.set(bx, L.hallBaseY + 0.68 * S + ri * 0.72 * S, bayCenterZ + 0.10 * S);
            animGroup.add(rib);
        }

        const transom = makeMesh(`apparatus_bay_transom_${bayNum}`, transomGeo, matGlass, false);
        transom.position.set(bx, L.hallBaseY + bayH - 0.48 * S, bayCenterZ + 0.04 * S);
        animGroup.add(transom);
    }
    bayFrameGeo.dispose();
    shutterGeo.dispose();
    ribGeo.dispose();
    transomGeo.dispose();

    const pilGeo = makeRoundedBox(0.42 * S, 4.45 * S, 0.48 * S, 0.06 * S, 1, 2.5);
    const sconceGeo = makeRoundedBox(0.24 * S, 0.34 * S, 0.24 * S, 0.05 * S, 1, 2.5);
    const bulbGeo = new THREE.SphereGeometry(0.14 * S, 8, 6);
    for (const [pi, px] of [L.hallX - 4.55 * S, L.hallX - 0.75 * S, L.hallX + 3.05 * S].entries()) {
        const pil = makeMesh(`front_bay_pilaster_${pi + 1}`, pilGeo, matStone);
        pil.position.set(px, L.hallBaseY + 2.26 * S, L.hallFrontZ + 0.18 * S);
        animGroup.add(pil);

        const sconce = makeMesh(`bay_dispatch_sconce_${pi + 1}`, sconceGeo, matDark);
        sconce.position.set(px, L.hallBaseY + 3.72 * S, L.hallFrontZ + 0.48 * S);
        animGroup.add(sconce);

        const bulb = makeMesh(`bay_dispatch_beacon_${pi + 1}`, bulbGeo, matBeacon, false);
        bulb.position.set(px, L.hallBaseY + 3.94 * S, L.hallFrontZ + 0.48 * S);
        animGroup.add(bulb);
    }
    pilGeo.dispose();
    sconceGeo.dispose();
    bulbGeo.dispose();

    // Recessed main pedestrian entrance vestibule on right front
    const entryX = L.hallX + 4.45 * S;
    const entryVestibule = markNamedPart(makeMesh(
        'station_entry_vestibule',
        makeRecessedPanel(1.85 * S, 3.20 * S, 0.68 * S, 0.24 * S, 0.42 * S, 0.05 * S),
        matStone
    ));
    entryVestibule.position.set(entryX, L.hallBaseY + 1.64 * S, L.hallFrontZ + 0.16 * S);
    animGroup.add(entryVestibule);

    const entryDoor = makeMesh('station_entry_door', makeRoundedBox(1.24 * S, 2.65 * S, 0.12 * S, 0.03 * S, 1, 2.4), matDark);
    entryDoor.position.set(entryX, L.hallBaseY + 1.38 * S, L.hallFrontZ + 0.06 * S);
    const entryGlass = makeMesh('station_entry_glass', makeRoundedBox(0.86 * S, 1.35 * S, 0.08 * S, 0.02 * S, 1, 2.3), matGlass, false);
    entryGlass.position.set(entryX, L.hallBaseY + 1.82 * S, L.hallFrontZ + 0.12 * S);
    const entryAwning = makeMesh('station_entry_awning', makeRoundedBox(2.25 * S, 0.22 * S, 0.96 * S, 0.05 * S, 1, 2.4), matShutter);
    entryAwning.position.set(entryX, L.hallBaseY + 3.42 * S, L.hallFrontZ + 0.56 * S);
    animGroup.add(entryDoor, entryGlass, entryAwning);

    // ---- 4. 512px Civic Station Signboard Decal ----
    const signFascia = markNamedPart(makeMesh(
        'station_sign_fascia',
        makeRoundedBox(7.8 * S, 1.12 * S, 0.32 * S, 0.06 * S, 1, 2.5),
        matDark
    ));
    signFascia.position.set(L.hallX - 0.75 * S, L.hallBaseY + 5.42 * S, L.hallFrontZ + 0.16 * S);
    animGroup.add(signFascia);

    const matSignDecal = makeCanvasDecal('mat_fs_signboard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242932';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#C93B4B';
        ctx2d.fillRect(22, 22, w - 44, h - 44);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('FIRE STATION HQ 01', w * 0.5, h * 0.52, w - 120);
        for (const cx of [54, w - 54]) {
            ctx2d.fillStyle = '#D4A24C';
            ctx2d.beginPath();
            ctx2d.arc(cx, h * 0.5, 22, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#242932';
            ctx2d.beginPath();
            ctx2d.arc(cx, h * 0.5, 9, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, {
        width: 512,
        height: 128,
        dayEmissive: '#FFD699',
        dayEmissiveIntensity: 0.14,
        nightEmissive: '#FFE2B3',
        nightEmissiveIntensity: 0.95
    });
    mountSurfaceDecal('station_sign_decal', signFascia, matSignDecal, [7.3 * S, 0.92 * S], {
        face: '+z',
        surfaceOffset: 0.020 * S,
        parent: animGroup
    });

    // ---- 5. Upper-Story Crew Quarters Windows (Front, Right & Back) ----
    const winFrameGeoZ = makeRoundedBox(1.38 * S, 1.88 * S, 0.24 * S, 0.05 * S, 1, 2.4);
    const winSillGeoZ = makeRoundedBox(1.56 * S, 0.18 * S, 0.34 * S, 0.04 * S, 1, 2.4);
    const winPaneGeoZ = makeRoundedBox(1.04 * S, 1.52 * S, 0.10 * S, 0.02 * S, 1, 2.3);

    const floorWinY = [L.hallBaseY + 6.95 * S, L.hallBaseY + 9.65 * S];
    const frontWinX = [L.hallX - 3.6 * S, L.hallX - 1.2 * S, L.hallX + 1.2 * S, L.hallX + 3.6 * S];

    for (const [fi, wy] of floorWinY.entries()) {
        for (const [wi, wx] of frontWinX.entries()) {
            if (fi === 0 && (wi === 1 || wi === 2)) continue;
            const wf = makeMesh(`front_win_frame_f${fi + 2}_${wi + 1}`, winFrameGeoZ, matStone);
            wf.position.set(wx, wy, L.hallFrontZ + 0.08 * S);
            const ws = makeMesh(`front_win_sill_f${fi + 2}_${wi + 1}`, winSillGeoZ, matStone);
            ws.position.set(wx, wy - 0.96 * S, L.hallFrontZ + 0.14 * S);
            const wp = makeMesh(`front_win_pane_f${fi + 2}_${wi + 1}`, winPaneGeoZ, matGlass, false);
            wp.position.set(wx, wy, L.hallFrontZ + 0.18 * S);
            animGroup.add(wf, ws, wp);
        }
        for (const [wi, wx] of [L.hallX - 3.2 * S, L.hallX, L.hallX + 3.2 * S].entries()) {
            const wf = makeMesh(`back_win_frame_f${fi + 2}_${wi + 1}`, winFrameGeoZ, matStone);
            wf.position.set(wx, wy, L.hallBackZ - 0.08 * S);
            const wp = makeMesh(`back_win_pane_f${fi + 2}_${wi + 1}`, winPaneGeoZ, matGlass, false);
            wp.position.set(wx, wy, L.hallBackZ - 0.18 * S);
            animGroup.add(wf, wp);
        }
    }

    const winFrameGeoX = makeRoundedBox(0.24 * S, 1.88 * S, 1.38 * S, 0.05 * S, 1, 2.4);
    const winPaneGeoX = makeRoundedBox(0.10 * S, 1.52 * S, 1.04 * S, 0.02 * S, 1, 2.3);
    const hallRightX = L.hallX + L.hallW * 0.5;
    for (const [fi, wy] of floorWinY.entries()) {
        for (const [wi, wz] of [L.hallZ - 2.4 * S, L.hallZ + 0.4 * S, L.hallZ + 2.8 * S].entries()) {
            const wf = makeMesh(`right_win_frame_f${fi + 2}_${wi + 1}`, winFrameGeoX, matStone);
            wf.position.set(hallRightX + 0.08 * S, wy, wz);
            const wp = makeMesh(`right_win_pane_f${fi + 2}_${wi + 1}`, winPaneGeoX, matGlass, false);
            wp.position.set(hallRightX + 0.18 * S, wy, wz);
            animGroup.add(wf, wp);
        }
    }
    winFrameGeoZ.dispose();
    winSillGeoZ.dispose();
    winPaneGeoZ.dispose();
    winFrameGeoX.dispose();
    winPaneGeoX.dispose();

    // ---- 6. Asymmetric Hose-Drying & Watch Tower ----
    const towerBaseCollar = makeMesh(
        'watch_tower_base_collar',
        makeRoundedBox(L.towerW + 0.42 * S, 1.35 * S, L.towerW + 0.42 * S, 0.10 * S, 1, 2.5),
        matStone
    );
    towerBaseCollar.position.set(L.towerX, L.hallBaseY + 0.68 * S, L.towerZ);
    animGroup.add(towerBaseCollar);

    const towerShaft = markNamedPart(makeMesh(
        'watch_tower_shaft',
        bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerShaftH, L.towerW, 0.14 * S, 2, 2.5, 0.88)),
        matBrick
    ));
    towerShaft.position.set(L.towerX, L.hallBaseY + L.towerShaftH * 0.5, L.towerZ);
    animGroup.add(towerShaft);

    const towerShaftTopY = L.hallBaseY + L.towerShaftH;

    // Stepped stone belt bands up the tower
    const towerBandGeo = makeRoundedBox(1, 0.32 * S, 1, 0.06 * S, 1, 2.5);
    for (const [bi, frac] of [0.28, 0.56, 0.84].entries()) {
        const bw = L.towerW * (1 - 0.12 * frac) + 0.34 * S;
        const band = makeMesh(`watch_tower_band_${bi + 1}`, towerBandGeo, matStone);
        band.scale.set(bw, 1, bw);
        band.position.set(L.towerX, L.hallBaseY + L.towerShaftH * frac, L.towerZ);
        animGroup.add(band);
    }
    towerBandGeo.dispose();

    // Tall vertical hose-ventilation slit windows on tower sides
    const towerSlitGeo = makeRoundedBox(0.54 * S, 2.4 * S, 0.16 * S, 0.04 * S, 1, 2.4);
    for (const [si, frac] of [0.40, 0.68].entries()) {
        const sy = L.hallBaseY + L.towerShaftH * frac;
        const halfD = L.towerW * 0.5 * (1 - 0.12 * frac) + 0.06 * S;
        const slitF = makeMesh(`tower_slit_f_${si + 1}`, towerSlitGeo, matGlass, false);
        slitF.position.set(L.towerX, sy, L.towerZ + halfD);
        const slitB = makeMesh(`tower_slit_b_${si + 1}`, towerSlitGeo, matGlass, false);
        slitB.position.set(L.towerX, sy, L.towerZ - halfD);
        animGroup.add(slitF, slitB);
    }
    towerSlitGeo.dispose();

    // Circular Brass Clock / Station Medallion on Upper Tower Front
    const clockY = L.hallBaseY + L.towerShaftH * 0.88;
    const clockFrontZ = L.towerZ + L.towerW * 0.5 * (1 - 0.12 * 0.88) + 0.06 * S;
    const clockBezelGeo = makeLatheProfile([
        [0, 0],
        [L.rClock * 1.06, 0],
        [L.rClock * 1.06, 0.24 * S],
        [L.rClock * 0.96, 0.30 * S],
        [0, 0.30 * S]
    ], 16);
    clockBezelGeo.rotateX(Math.PI * 0.5);
    const clockBezel = markNamedPart(makeMesh('watch_tower_clock_bezel', clockBezelGeo, matBrass));
    clockBezel.position.set(L.towerX, clockY, clockFrontZ);
    animGroup.add(clockBezel);
    clockBezelGeo.dispose();

    const matClockDecal = makeCanvasDecal('mat_fs_tower_clock', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#3B424D';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            ctx2d.strokeStyle = i % 3 === 0 ? '#C93B4B' : '#3B424D';
            ctx2d.lineWidth = i % 3 === 0 ? 10 : 5;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r * 0.72, cy + Math.sin(ang) * r * 0.72);
            ctx2d.lineTo(cx + Math.cos(ang) * r * 0.88, cy + Math.sin(ang) * r * 0.88);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#20242C';
        ctx2d.lineWidth = 12;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx, cy - r * 0.54);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + r * 0.40, cy + r * 0.14);
        ctx2d.stroke();
        ctx2d.fillStyle = '#C93B4B';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: '#FFF2D6',
        dayEmissiveIntensity: 0.12,
        nightEmissive: '#FFE8B8',
        nightEmissiveIntensity: 0.85
    });
    mountSurfaceDecal('watch_tower_clock_face', clockBezel, matClockDecal, [L.rClock * 1.72, L.rClock * 1.72], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.022 * S,
        parent: animGroup
    });

    // Belfry Gallery Deck, Pillars & Brass Fire Alarm Bell
    const belfryDeckW = L.towerW * 1.06;
    const belfryDeck = markNamedPart(makeMesh(
        'watch_tower_belfry_deck',
        makeRoundedBox(belfryDeckW, 0.44 * S, belfryDeckW, 0.08 * S, 1, 2.5),
        matStone
    ));
    belfryDeck.position.set(L.towerX, towerShaftTopY + 0.16 * S, L.towerZ);
    animGroup.add(belfryDeck);

    const belfryFloorY = towerShaftTopY + 0.36 * S;
    const belfryTopY = belfryFloorY + L.belfryH;
    const belfryPillarGeo = makeRoundedBox(0.46 * S, L.belfryH, 0.46 * S, 0.07 * S, 1, 2.5);
    const pillarOff = belfryDeckW * 0.38;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bp = makeMesh(`belfry_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, belfryPillarGeo, matStone);
            bp.position.set(L.towerX + sx * pillarOff, belfryFloorY + L.belfryH * 0.5 - 0.04 * S, L.towerZ + sz * pillarOff);
            animGroup.add(bp);
        }
    }
    belfryPillarGeo.dispose();

    const railSpan = pillarOff * 2.0 - 0.40 * S;
    const railGeoX = makeRoundedBox(railSpan, 0.16 * S, 0.16 * S, 0.03 * S, 1, 2.4);
    const railGeoZ = makeRoundedBox(0.16 * S, 0.16 * S, railSpan, 0.03 * S, 1, 2.4);
    for (const sz of [-1, 1]) {
        const rail = makeMesh(`belfry_rail_${sz > 0 ? 'f' : 'b'}`, railGeoX, matBrass);
        rail.position.set(L.towerX, belfryFloorY + 0.92 * S, L.towerZ + sz * pillarOff);
        animGroup.add(rail);
    }
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`belfry_rail_${sx > 0 ? 'l' : 'r'}`, railGeoZ, matBrass);
        rail.position.set(L.towerX + sx * pillarOff, belfryFloorY + 0.92 * S, L.towerZ);
        animGroup.add(rail);
    }
    railGeoX.dispose();
    railGeoZ.dispose();

    const bellCrossbeam = makeMesh('belfry_bell_yoke', makeRoundedBox(pillarOff * 2.0, 0.24 * S, 0.24 * S, 0.04 * S, 1, 2.4), matDark);
    bellCrossbeam.position.set(L.towerX, belfryTopY - 0.42 * S, L.towerZ);
    animGroup.add(bellCrossbeam);

    const bellGeo = makeLatheProfile([
        [0, 0],
        [L.rBell * 1.15, 0],
        [L.rBell * 0.92, 0.22 * S],
        [L.rBell * 0.70, 0.68 * S],
        [L.rBell * 0.56, 1.05 * S],
        [L.rBell * 0.24, 1.24 * S],
        [0, 1.28 * S]
    ], 14);
    const alarmBell = markNamedPart(makeMesh('belfry_alarm_bell', bellGeo, matBrass));
    alarmBell.position.set(L.towerX, belfryTopY - 1.66 * S, L.towerZ);
    animGroup.add(alarmBell);
    bellGeo.dispose();

    // Belfry Cornice, Faceted Cupola Pyramidion & Aviation Spire
    const belfryCornice = makeMesh(
        'watch_tower_belfry_cornice',
        makeRoundedBox(belfryDeckW + 0.36 * S, 0.38 * S, belfryDeckW + 0.36 * S, 0.08 * S, 1, 2.5),
        matStone
    );
    belfryCornice.position.set(L.towerX, belfryTopY + 0.08 * S, L.towerZ);
    animGroup.add(belfryCornice);

    const cupolaGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(belfryDeckW * 0.68, L.cupolaH, 4)));
    cupolaGeo.rotateY(Math.PI * 0.25);
    const cupola = markNamedPart(makeMesh('watch_tower_cupola', cupolaGeo, matCupola));
    cupola.position.set(L.towerX, belfryTopY + 0.22 * S + L.cupolaH * 0.5, L.towerZ);
    animGroup.add(cupola);
    cupolaGeo.dispose();

    const cupolaTipY = belfryTopY + 0.22 * S + L.cupolaH;
    const mastGeo = makeLatheProfile([
        [0, 0],
        [L.rMast * 1.8, 0],
        [L.rMast * 1.2, 0.45 * S],
        [L.rMast * 0.85, L.spireMastH * 0.65],
        [L.rMast * 0.45, L.spireMastH],
        [0, L.spireMastH]
    ], 10);
    const spireMast = markNamedPart(makeMesh('watch_tower_spire_mast', mastGeo, matMetal));
    spireMast.position.set(L.towerX, cupolaTipY - 0.14 * S, L.towerZ);
    animGroup.add(spireMast);
    mastGeo.dispose();

    const yardarm = makeMesh('spire_cross_yardarm', makeRoundedBox(1.85 * S, 0.12 * S, 0.12 * S, 0.03 * S, 1, 2.3), matMetal);
    yardarm.position.set(L.towerX, cupolaTipY + L.spireMastH * 0.56, L.towerZ);
    animGroup.add(yardarm);

    const spireTipY = cupolaTipY - 0.14 * S + L.spireMastH;
    const aviationBeacon = markNamedPart(makeMesh('watch_tower_aviation_beacon', new THREE.SphereGeometry(0.28 * S, 10, 8), matBeacon, false));
    aviationBeacon.position.set(L.towerX, spireTipY + 0.18 * S, L.towerZ);
    animGroup.add(aviationBeacon);

    // ---- 7. Back-3/4 Service Alcove & Top-Down Roof Mechanicals ----
    const rearAlcove = makeMesh(
        'rear_service_alcove',
        makeRecessedPanel(1.95 * S, 2.85 * S, 0.62 * S, 0.24 * S, 0.38 * S, 0.05 * S, { upAxis: '-z' }),
        matStone
    );
    rearAlcove.position.set(L.hallX + 2.8 * S, L.hallBaseY + 1.46 * S, L.hallBackZ - 0.16 * S);
    const rearDoor = makeMesh('rear_service_door', makeRoundedBox(1.36 * S, 2.32 * S, 0.12 * S, 0.03 * S, 1, 2.4), matDark);
    rearDoor.position.set(L.hallX + 2.8 * S, L.hallBaseY + 1.24 * S, L.hallBackZ - 0.06 * S);
    const rearLouver = makeMesh(
        'rear_exhaust_louver',
        makeRecessedPanel(2.6 * S, 1.45 * S, 0.44 * S, 0.20 * S, 0.24 * S, 0.04 * S, { upAxis: '-z' }),
        matMetal
    );
    rearLouver.position.set(L.hallX - 1.8 * S, L.hallBaseY + 2.35 * S, L.hallBackZ - 0.14 * S);
    animGroup.add(rearAlcove, rearDoor, rearLouver);

    const roofBulkhead = makeMesh('roof_access_bulkhead', makeRoundedBox(2.4 * S, 1.85 * S, 2.8 * S, 0.08 * S, 1, 2.4), matBrick);
    roofBulkhead.position.set(L.hallX - 2.6 * S, hallTopY + 0.96 * S, L.hallZ - 2.1 * S);
    const roofHvac = makeMesh('roof_hvac_chiller', makeRoundedBox(2.8 * S, 1.15 * S, 1.95 * S, 0.07 * S, 1, 2.4), matMetal);
    roofHvac.position.set(L.hallX + 2.5 * S, hallTopY + 0.62 * S, L.hallZ - 2.0 * S);
    const fanGeo = makeLatheProfile([
        [0, 0],
        [0.58 * S, 0],
        [0.58 * S, 0.24 * S],
        [0.44 * S, 0.24 * S],
        [0, 0.14 * S]
    ], 12);
    for (const [fi, fx] of [L.hallX + 1.8 * S, L.hallX + 3.2 * S].entries()) {
        const fan = makeMesh(`roof_hvac_fan_${fi + 1}`, fanGeo, matDark);
        fan.position.set(fx, hallTopY + 1.16 * S, L.hallZ - 2.0 * S);
        animGroup.add(fan);
    }
    fanGeo.dispose();

    const skylightFrame = makeMesh('roof_skylight_frame', makeRoundedBox(3.4 * S, 0.56 * S, 2.2 * S, 0.06 * S, 1, 2.4), matDark);
    skylightFrame.position.set(L.hallX + 0.6 * S, hallTopY + 0.32 * S, L.hallZ + 1.4 * S);
    const skylightGlass = makeMesh('roof_skylight_glass', makeRoundedBox(3.0 * S, 0.18 * S, 1.8 * S, 0.04 * S, 1, 2.3), matGlass, false);
    skylightGlass.position.set(L.hallX + 0.6 * S, hallTopY + 0.62 * S, L.hallZ + 1.4 * S);
    animGroup.add(roofBulkhead, roofHvac, skylightFrame, skylightGlass);

    // ---- 8. Plinth Civic Props (Fire Hydrant & Safety Bollards) ----
    const hydrantGeo = makeLatheProfile([
        [0, 0],
        [L.rHydrant * 1.18, 0],
        [L.rHydrant * 1.12, 0.14 * S],
        [L.rHydrant * 0.86, 0.22 * S],
        [L.rHydrant * 0.86, 0.72 * S],
        [L.rHydrant * 1.06, 0.78 * S],
        [L.rHydrant * 0.72, 0.96 * S],
        [L.rHydrant * 0.26, 1.08 * S],
        [0, 1.12 * S]
    ], 12);
    const hydrant = markNamedPart(makeMesh('plinth_fire_hydrant', hydrantGeo, matShutter));
    placeOnPlinth(hydrant, plinth, { xRatio: 0.86, zRatio: 0.84, margin: 0.32 * S, embed: 0.03 * S });
    animGroup.add(hydrant);
    hydrantGeo.dispose();

    const bollardGeo = makeRoundedBox(0.28 * S, 0.88 * S, 0.28 * S, 0.06 * S, 1, 2.4);
    for (const [bi, bx] of [L.hallX - 4.55 * S, L.hallX - 0.75 * S, L.hallX + 3.05 * S].entries()) {
        const bol = makeMesh(`apron_safety_bollard_${bi + 1}`, bollardGeo, matBrass);
        bol.position.set(bx, L.plinthH + 0.40 * S, L.hallFrontZ + 1.25 * S);
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    // ---- 9. Optional Structure Knobs (hasFloodlights & hasCommsArray) ----
    if (hasFloodlights) {
        const stanchionGeo = makeRoundedBox(0.46 * S, 0.92 * S, 0.46 * S, 0.07 * S, 1, 2.4);
        const lensGeo = new THREE.SphereGeometry(0.20 * S, 8, 6);
        for (const [fi, [fx, fz]] of [[-0.88, 0.88], [0.88, 0.88], [-0.88, -0.88], [0.88, -0.88]].entries()) {
            const post = makeMesh(`station_floodlight_${fi + 1}`, stanchionGeo, matDark);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.26 * S, embed: 0.04 * S });
            animGroup.add(post);
            const lens = makeMesh(`station_flood_lens_${fi + 1}`, lensGeo, matBeacon, false);
            lens.position.set(post.position.x, post.position.y + 0.54 * S, post.position.z);
            animGroup.add(lens);
        }
        stanchionGeo.dispose();
        lensGeo.dispose();
    }

    if (hasCommsArray) {
        const commsBase = markNamedPart(makeMesh(
            'roof_comms_pedestal',
            makeRoundedBox(1.35 * S, 0.42 * S, 1.35 * S, 0.07 * S, 1, 2.4),
            matDark
        ));
        commsBase.position.set(L.hallX + 3.4 * S, hallTopY + 0.28 * S, L.hallZ + 2.2 * S);
        animGroup.add(commsBase);

        const poleTop = [commsBase.position.x, hallTopY + 4.2 * S, commsBase.position.z];
        makeStrutBetween('roof_comms_mast', [commsBase.position.x, hallTopY + 0.36 * S, commsBase.position.z], poleTop, [0.11 * S, 0.07 * S], matMetal, { embed: 0.04 * S, radialSeg: 8, parent: animGroup });
        for (const [si, [dx, dz]] of [[-0.55 * S, -0.55 * S], [0.55 * S, -0.55 * S], [0, 0.58 * S]].entries()) {
            makeStrutBetween(
                `roof_comms_brace_${si + 1}`,
                [commsBase.position.x + dx, hallTopY + 0.42 * S, commsBase.position.z + dz],
                [commsBase.position.x, hallTopY + 2.4 * S, commsBase.position.z],
                0.055 * S,
                matMetal,
                { embed: 0.03 * S, radialSeg: 6, parent: animGroup }
            );
        }

        const dishGeo = makeLatheProfile([
            [0, 0],
            [0.32 * S, 0.04 * S],
            [0.72 * S, 0.22 * S],
            [0.78 * S, 0.26 * S],
            [0.68 * S, 0.30 * S],
            [0.24 * S, 0.14 * S],
            [0, 0.10 * S]
        ], 14);
        dishGeo.rotateX(Math.PI * 0.42);
        const dish = markNamedPart(makeMesh('roof_comms_dish', dishGeo, matStone));
        dish.position.set(commsBase.position.x, hallTopY + 3.55 * S, commsBase.position.z + 0.22 * S);
        animGroup.add(dish);
        dishGeo.dispose();

        const commsTip = makeMesh('roof_comms_beacon', new THREE.SphereGeometry(0.16 * S, 8, 6), matBeacon, false);
        commsTip.position.set(poleTop[0], poleTop[1] + 0.12 * S, poleTop[2]);
        animGroup.add(commsTip);
    }

    // ---- 10. Mandatory Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [L.hallX - 0.75 * S, L.plinthH, L.hallFrontZ + 1.65 * S], [0, 0, 0], {
        accepts: ['character_driver', 'character_rider']
    });
    addSocket('roof_mount', animGroup, [L.towerX, spireTipY + 0.55 * S, L.towerZ], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addSocket('wall_mount', animGroup, [entryX, L.hallBaseY + 2.2 * S, L.hallFrontZ + 0.55 * S], [0, 0, 0], {
        accepts: ['prop_small']
    });

    addAutoCollider([plinth, mainHall], { name: 'col_firehouse_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([towerShaft, belfryDeck, cupola], { name: 'col_watch_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });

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