// Asset: tactical_watch_post | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Tactical armored watch post with tapered concrete-steel tower, recessed blast door, catwalk deck, and 360-degree rotary searchlight/radar turret.
// Rig: rotary_mechanism (turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot) | Align: bottom-only

export const meta = {
    id: 'tactical_watch_post',
    name: 'Tactical Watch Post',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'turret_aim', 'night_windows', 'equippable_sockets'],
    sceneTags: ['watchpost', 'watchtower', 'tactical', 'military', 'rts', 'outpost', 'radar', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_tan', 'arctic_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.8, max: 5.8, step: 0.5 },
        hasSandbagPerimeter: { type: 'boolean', group: 'structure', default: true },
        hasRadarAndComms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Olive Tactical Post',
            values: { colorway: 'olive_drab', accentColor: '', towerHeight: 4.8, hasSandbagPerimeter: true, hasRadarAndComms: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Outpost',
            values: { colorway: 'desert_tan', accentColor: '', towerHeight: 3.8, hasSandbagPerimeter: false, hasRadarAndComms: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Fortified Command Tower',
            values: { colorway: 'olive_drab', accentColor: '', towerHeight: 5.8, hasSandbagPerimeter: true, hasRadarAndComms: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Arctic Night Watch',
            values: { colorway: 'arctic_slate', accentColor: '#FF9E2C', towerHeight: 5.3, hasSandbagPerimeter: true, hasRadarAndComms: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert Sandbag Bastion',
            values: { colorway: 'desert_tan', accentColor: '#00E5FF', towerHeight: 4.3, hasSandbagPerimeter: true, hasRadarAndComms: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tactical_sandbag_bunker', 'armored_radar_truck', 'field_supply_crate', 'perimeter_security_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, inferWorldTerrainRoleProfile,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'arctic_slate'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 3.8, 5.8, 4.8);
    const hasSandbagPerimeter = options.hasSandbagPerimeter !== undefined ? Boolean(options.hasSandbagPerimeter) : true;
    const hasRadarAndComms = options.hasRadarAndComms !== undefined ? Boolean(options.hasRadarAndComms) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasSandbagPerimeter, hasRadarAndComms, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: {
            concrete: '#7A828E', armor: '#556B4E', trim: '#3D473B', sandbag: '#C9B28A',
            steel: '#AAB6C2', iron: '#383F47', brass: '#D4A24C', glow: '#FF9E2C', beacon: '#00E5FF', stripe: '#E3B23C'
        },
        desert_tan: {
            concrete: '#9A8C78', armor: '#B89B72', trim: '#6B5842', sandbag: '#D8C5A0',
            steel: '#B6BFC8', iron: '#433D37', brass: '#D4A24C', glow: '#FF9E2C', beacon: '#00E5FF', stripe: '#C94B3B'
        },
        arctic_slate: {
            concrete: '#8D99A6', armor: '#5A6E82', trim: '#384554', sandbag: '#CFD7DF',
            steel: '#C0CCD8', iron: '#353D47', brass: '#D4A24C', glow: '#00E5FF', beacon: '#FF9E2C', stripe: '#E69A2E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const glowHex = resolveHex(accentColor, pal.glow);
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const plinthH = 0.26 * S;
    const padH = 0.14 * S;
    const padTopY = plinthH + padH - 0.02 * S;
    const cabH = 1.38 * S;
    const roofH = 0.22 * S;
    const deckFloorH = 0.20 * S;
    const shaftH = Math.max(1.85 * S, towerHeight * S - padTopY - deckFloorH - cabH - roofH);
    const shaftBotY = padTopY - 0.03 * S;
    const shaftTopY = shaftBotY + shaftH;
    const deckFloorY = shaftTopY + deckFloorH * 0.5 - 0.03 * S;
    const deckTopY = shaftTopY + deckFloorH - 0.03 * S;
    const cabCenterY = deckTopY + cabH * 0.5 - 0.02 * S;
    const roofCenterY = deckTopY + cabH + roofH * 0.5 - 0.04 * S;
    const roofTopY = roofCenterY + roofH * 0.5;
    const slewH = 0.20 * S;
    const turretY = roofTopY + slewH - 0.02 * S;

    const L = strictLayout({
        S,
        plinthW: 3.65 * S, plinthH, plinthD: 3.65 * S,
        padW: 3.10 * S, padH, padD: 3.10 * S, padTopY,
        shaftW: 1.72 * S, shaftH, shaftD: 1.72 * S, shaftTaper: 0.88, shaftBotY, shaftTopY,
        deckW: 2.68 * S, deckD: 2.68 * S, deckFloorH, deckFloorY, deckTopY,
        cabW: 2.18 * S, cabH, cabD: 2.18 * S, cabCenterY,
        roofW: 2.52 * S, roofH, roofD: 2.52 * S, roofCenterY, roofTopY,
        slewH, turretY,
        trunnionH: 0.34 * S,
        doorW: 0.94 * S, doorH: 1.44 * S, doorD: 0.24 * S,
        rSlew: 0.52 * S, rLens: 0.20 * S, rDish: 0.34 * S, rPipe: 0.038 * S,
        hasSandbagPerimeter, hasRadarAndComms
    });

    const matConcrete = makeMat('mat_post_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_post_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.52, metalness: 0.18, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_post_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.28, microKind: 'metal'
    });
    const matSandbag = makeMat('mat_post_sandbag', 'cloth_accent', {
        color: pal.sandbag, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matSteel = makeMat('mat_post_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_post_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.84
    });
    const matBrass = makeMat('mat_post_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_post_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.52, depthWrite: false, side: THREE.FrontSide
    });
    const matWindowGlow = makeMat('mat_post_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_post_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.36,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.36,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const gHex = rHex(applied.accentColor, p.glow);
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_post_concrete) matByName.mat_post_concrete.color.set(p.concrete);
        if (matByName.mat_post_armor) matByName.mat_post_armor.color.set(p.armor);
        if (matByName.mat_post_trim) matByName.mat_post_trim.color.set(p.trim);
        if (matByName.mat_post_sandbag) matByName.mat_post_sandbag.color.set(p.sandbag);
        if (matByName.mat_post_steel) matByName.mat_post_steel.color.set(p.steel);
        if (matByName.mat_post_window_glow) {
            matByName.mat_post_window_glow.color.set(gHex);
            setDayEmissive(matByName.mat_post_window_glow, gHex, 0.22);
            setNightEmissive(matByName.mat_post_window_glow, gHex, 1.45);
        }
        if (matByName.mat_post_beacon) {
            matByName.mat_post_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_post_beacon, bHex, 0.36);
            setNightEmissive(matByName.mat_post_beacon, bHex, 1.65);
        }
    });

    // 1. Stepped Concrete Plinth & Corner Bollards
    const plinthBase = markNamedPart(makeMesh('watch_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.45), matConcrete));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthPad = markNamedPart(makeMesh('watch_plinth_pad', makeRoundedBox(L.padW, L.padH, L.padD, 0.06 * S, 2, 2.5), matTrim));
    plinthPad.position.set(0, L.plinthH + L.padH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinthPad);

    const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.32 * S, 0.24 * S, 0.04 * S, 2, 2.5, 0.86));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bollard = makeMesh(`plinth_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bollardGeo, matConcrete);
            bollard.position.set(sx * (L.plinthW * 0.5 - 0.28 * S), L.plinthH + 0.14 * S, sz * (L.plinthD * 0.5 - 0.28 * S));
            animGroup.add(bollard);
        }
    }
    bollardGeo.dispose();

    // 2. Tapered Reinforced Tower Shaft & Corner Buttresses
    const shaftMesh = markNamedPart(makeMesh('watch_tower_shaft', makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.09 * S, 2, 2.45, L.shaftTaper), matConcrete));
    shaftMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const shaftDado = makeMesh('watch_shaft_dado', makeRoundedBox(L.shaftW + 0.14 * S, 0.48 * S, L.shaftD + 0.14 * S, 0.06 * S, 2, 2.5, 0.94), matTrim);
    shaftDado.position.set(0, L.padTopY + 0.22 * S, 0);
    animGroup.add(shaftDado);

    const collarY = L.shaftBotY + L.shaftH * 0.62;
    const collarScale = 1 - (1 - L.shaftTaper) * 0.62;
    const shaftCollar = markNamedPart(makeMesh('watch_shaft_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * collarScale + 0.16 * S, 0.18 * S, L.shaftD * collarScale + 0.16 * S, 0.04 * S, 2, 2.5)), matArmor));
    shaftCollar.position.set(0, collarY, 0);
    animGroup.add(shaftCollar);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `shaft_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * (L.shaftW * 0.52), L.padTopY, sz * (L.shaftD * 0.52)],
                [sx * (L.shaftW * L.shaftTaper * 0.50), L.shaftTopY - 0.04 * S, sz * (L.shaftD * L.shaftTaper * 0.50)],
                [0.10 * S, 0.08 * S], matSteel, { parent: animGroup, embed: 0.04 * S, radialSeg: 8 }
            );
        }
    }

    // 3. Recessed Blast Door (+Z Front) with Tapered-Wall Clearance & Tactical Decal
    const doorBotY = L.padTopY + 0.02 * S;
    const doorCenterY = doorBotY + L.doorH * 0.5;
    const zWallAtDoorBot = L.shaftD * 0.5 * (1 - (1 - L.shaftTaper) * ((doorBotY - L.shaftBotY) / L.shaftH));
    const doorRecessD = 0.14 * S;
    const doorCenterZ = zWallAtDoorBot + L.doorD * 0.5 - (L.doorD - doorRecessD) + 0.024 * S;

    const blastDoor = markNamedPart(makeMesh('watch_blast_door', makeRecessedPanel(L.doorW, L.doorH, L.doorD, 0.09 * S, doorRecessD, 0.02 * S), matArmor));
    blastDoor.position.set(0, doorCenterY, doorCenterZ);
    animGroup.add(blastDoor);

    const doorCanopy = makeMesh('watch_door_visor', makeRoundedBox(L.doorW + 0.22 * S, 0.12 * S, 0.42 * S, 0.03 * S, 2, 2.5), matTrim);
    doorCanopy.position.set(0, doorBotY + L.doorH + 0.06 * S, doorCenterZ + 0.14 * S);
    doorCanopy.rotation.x = 0.18;
    animGroup.add(doorCanopy);

    const doorStep = makeMesh('watch_entry_step', makeRoundedBox(L.doorW + 0.26 * S, 0.10 * S, 0.44 * S, 0.03 * S, 2, 2.5), matConcrete);
    doorStep.position.set(0, L.padTopY + 0.03 * S, doorCenterZ + 0.16 * S);
    animGroup.add(doorStep);

    const doorHandle = makeMesh('watch_door_wheel', makeLatheProfile([[0, -0.02 * S], [0.11 * S, -0.02 * S], [0.11 * S, 0.02 * S], [0, 0.02 * S]], lodSeg(12, 8)), matBrass);
    doorHandle.rotation.x = Math.PI * 0.5;
    doorHandle.position.set(0.24 * S, doorCenterY - 0.06 * S, doorCenterZ + L.doorD * 0.5 - doorRecessD + 0.025 * S);
    animGroup.add(doorHandle);

    const doorDecalMat = makeCanvasDecal('mat_watch_door_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B3138';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(24, 28, w - 48, 36);
        ctx2d.fillRect(24, h - 64, w - 48, 36);
        ctx2d.strokeStyle = '#E6ECEF';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(36, 86, w - 72, h - 172);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('POST-04', w * 0.5, h * 0.44, w - 110);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('SECTOR 07', w * 0.5, h * 0.61, w - 110);
    }, { width: 512, height: 512, roughness: 0.46, metalness: 0.14 });
    mountSurfaceDecal('watch_door_stencil', blastDoor, doorDecalMat, [0.56 * S, 0.56 * S], {
        face: '+z', insideRecess: true, recessDepth: doorRecessD, offsetUV: [0, 0.16 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 4. Rear Access Ladder (-Z Back-3/4 Detail) & Side Cable Conduit (-X)
    const ladderBotZ = -(L.shaftD * 0.5 + 0.12 * S);
    const ladderTopZ = -(L.shaftD * L.shaftTaper * 0.5 + 0.12 * S);
    const ladderTopY = L.deckFloorY - 0.04 * S;
    for (const sx of [-1, 1]) {
        makeStrutBetween(`ladder_rail_${sx > 0 ? 'l' : 'r'}`, [sx * 0.24 * S, L.padTopY, ladderBotZ], [sx * 0.24 * S, ladderTopY, ladderTopZ], 0.026 * S, matIron, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 });
    }
    const rungCount = Math.max(5, Math.round(L.shaftH / (0.38 * S)));
    for (let r = 1; r <= rungCount; r++) {
        const t = r / (rungCount + 1);
        const ry = L.padTopY + (ladderTopY - L.padTopY) * t;
        const rz = ladderBotZ + (ladderTopZ - ladderBotZ) * t;
        makeStrutBetween(`ladder_rung_${r}`, [-0.24 * S, ry, rz], [0.24 * S, ry, rz], 0.018 * S, matSteel, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 });
        if (r === 2 || r === rungCount - 1) {
            for (const sx of [-1, 1]) {
                makeStrutBetween(`ladder_standoff_${r}_${sx > 0 ? 'l' : 'r'}`, [sx * 0.24 * S, ry, rz], [sx * 0.24 * S, ry, rz + 0.18 * S], 0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
            }
        }
    }

    const conduitPts = [
        [-(L.shaftW * 0.5 + 0.06 * S), L.padTopY + 0.06 * S, 0.22 * S],
        [-(L.shaftW * 0.5 + 0.10 * S), L.shaftBotY + L.shaftH * 0.45, 0.22 * S],
        [-(L.shaftW * L.shaftTaper * 0.5 + 0.08 * S), L.shaftTopY - 0.16 * S, 0.22 * S],
        [-(L.shaftW * L.shaftTaper * 0.42), L.deckFloorY, 0.22 * S]
    ];
    const conduitMesh = makeMesh('watch_power_conduit', makeTaperedTube(conduitPts, L.rPipe, 12, 8), matIron);
    animGroup.add(conduitMesh);

    // 5. Cantilevered Armored Observation Deck, Corbels & Bunker Cab
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `deck_corbel_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * (L.shaftW * L.shaftTaper * 0.44), L.shaftTopY - 0.52 * S, sz * (L.shaftD * L.shaftTaper * 0.44)],
                [sx * (L.deckW * 0.45), L.deckFloorY - 0.02 * S, sz * (L.deckD * 0.45)],
                [0.08 * S, 0.07 * S], matTrim, { parent: animGroup, embed: 0.04 * S, radialSeg: 8 }
            );
        }
    }

    const deckFloor = markNamedPart(makeMesh('watch_deck_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckFloorH, L.deckD, 0.06 * S, 2, 2.45)), matTrim));
    deckFloor.position.set(0, L.deckFloorY, 0);
    animGroup.add(deckFloor);

    const cabBody = markNamedPart(makeMesh('watch_cab_body', makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.09 * S, 2, 2.42, 0.95), matArmor));
    cabBody.position.set(0, L.cabCenterY, 0);
    animGroup.add(cabBody);

    const cabSkirt = makeMesh('watch_cab_skirt', makeRoundedBox(L.cabW + 0.12 * S, 0.46 * S, L.cabD + 0.12 * S, 0.05 * S, 2, 2.5), matTrim);
    cabSkirt.position.set(0, L.deckTopY + 0.22 * S, 0);
    animGroup.add(cabSkirt);

    // 360-degree Recessed Viewing Slits (All 4 Faces) + Armored Brow Visors
    const slitY = L.deckTopY + 0.84 * S;
    const slitTaper = 1 - 0.05 * ((slitY - L.deckTopY) / L.cabH);
    const slitFaces = [
        { tag: 'front', axis: '+z', x: 0, z: L.cabD * 0.5 * slitTaper + 0.04 * S, isX: false, sgn: 1 },
        { tag: 'back', axis: '-z', x: 0, z: -(L.cabD * 0.5 * slitTaper + 0.04 * S), isX: false, sgn: -1 },
        { tag: 'left', axis: '+x', x: L.cabW * 0.5 * slitTaper + 0.04 * S, z: 0, isX: true, sgn: 1 },
        { tag: 'right', axis: '-x', x: -(L.cabW * 0.5 * slitTaper + 0.04 * S), z: 0, isX: true, sgn: -1 }
    ];
    for (const sf of slitFaces) {
        const frameW = sf.isX ? 0.16 * S : 1.46 * S;
        const frameD = sf.isX ? 1.46 * S : 0.16 * S;
        const frame = makeMesh(`watch_slit_frame_${sf.tag}`, makeRecessedPanel(frameW, 0.44 * S, frameD, 0.06 * S, 0.10 * S, 0.015 * S, { upAxis: sf.axis }), matTrim);
        frame.position.set(sf.x, slitY, sf.z);
        animGroup.add(frame);

        const glowW = sf.isX ? 0.03 * S : 1.24 * S;
        const glowD = sf.isX ? 1.24 * S : 0.03 * S;
        const glow = makeMesh(`watch_slit_glow_${sf.tag}`, makeRoundedBox(glowW, 0.24 * S, glowD, 0.008 * S, 1, 2.6), matWindowGlow, false);
        glow.position.set(sf.x + (sf.isX ? sf.sgn * 0.01 * S : 0), slitY, sf.z + (sf.isX ? 0 : sf.sgn * 0.01 * S));
        animGroup.add(glow);

        const glassW = sf.isX ? 0.025 * S : 1.28 * S;
        const glassD = sf.isX ? 1.28 * S : 0.025 * S;
        const glass = makeMesh(`watch_slit_glass_${sf.tag}`, makeRoundedBox(glassW, 0.27 * S, glassD, 0.006 * S, 1, 2.6), matGlass, false);
        glass.position.set(sf.x + (sf.isX ? sf.sgn * 0.045 * S : 0), slitY, sf.z + (sf.isX ? 0 : sf.sgn * 0.045 * S));
        animGroup.add(glass);

        const hoodW = sf.isX ? 0.28 * S : 1.56 * S;
        const hoodD = sf.isX ? 1.56 * S : 0.28 * S;
        const hood = makeMesh(`watch_slit_hood_${sf.tag}`, makeRoundedBox(hoodW, 0.07 * S, hoodD, 0.02 * S, 1, 2.5), matSteel);
        hood.position.set(sf.x + (sf.isX ? sf.sgn * 0.08 * S : 0), slitY + 0.23 * S, sf.z + (sf.isX ? 0 : sf.sgn * 0.08 * S));
        if (sf.isX) hood.rotation.z = -sf.sgn * 0.24;
        else hood.rotation.x = sf.sgn * 0.24;
        animGroup.add(hood);
    }

    // Catwalk Perimeter Safety Handrails (Bridged cleanly to deck corners)
    const railHalf = L.deckW * 0.5 - 0.09 * S;
    const railTopY = L.deckTopY + 0.56 * S;
    const railMidY = L.deckTopY + 0.30 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(`deck_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [sx * railHalf, L.deckTopY - 0.02 * S, sz * railHalf], [sx * railHalf, railTopY, sz * railHalf], 0.026 * S, matIron, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 });
        }
    }
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`deck_rail_top_z_${sgn > 0 ? 'f' : 'b'}`, [-railHalf, railTopY, sgn * railHalf], [railHalf, railTopY, sgn * railHalf], 0.022 * S, matSteel, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 });
        makeStrutBetween(`deck_rail_mid_z_${sgn > 0 ? 'f' : 'b'}`, [-railHalf, railMidY, sgn * railHalf], [railHalf, railMidY, sgn * railHalf], 0.018 * S, matIron, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 });
        makeStrutBetween(`deck_rail_top_x_${sgn > 0 ? 'l' : 'r'}`, [sgn * railHalf, railTopY - 0.012 * S, -railHalf], [sgn * railHalf, railTopY - 0.012 * S, railHalf], 0.022 * S, matSteel, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 });
        makeStrutBetween(`deck_rail_mid_x_${sgn > 0 ? 'l' : 'r'}`, [sgn * railHalf, railMidY - 0.012 * S, -railHalf], [sgn * railHalf, railMidY - 0.012 * S, railHalf], 0.018 * S, matIron, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 });
    }

    // 6. Armored Roof Slab, Top-Down Hatch, Louver Vent & Corner Beacons
    const roofSlab = markNamedPart(makeMesh('watch_roof_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW, L.roofH, L.roofD, 0.07 * S, 2, 2.45)), matArmor));
    roofSlab.position.set(0, L.roofCenterY, 0);
    animGroup.add(roofSlab);

    const roofHatch = makeMesh('watch_roof_hatch', makeRecessedPanel(0.62 * S, 0.10 * S, 0.62 * S, 0.07 * S, 0.05 * S, 0.015 * S, { upAxis: '+y' }), matTrim);
    roofHatch.position.set(-0.74 * S, L.roofTopY + 0.02 * S, -0.68 * S);
    animGroup.add(roofHatch);

    const roofVent = makeMesh('watch_roof_vent', makeRoundedBox(0.56 * S, 0.14 * S, 0.42 * S, 0.03 * S, 2, 2.5), matSteel);
    roofVent.position.set(0.76 * S, L.roofTopY + 0.05 * S, -0.72 * S);
    animGroup.add(roofVent);

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.07 * S, 0.05 * S], [0, 0.05 * S]], lodSeg(10, 8));
    const beaconBulbGeo = makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.0, scaleY: 1.2, scaleZ: 1.0 });
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bx = sx * (L.roofW * 0.5 - 0.16 * S);
            const bz = sz * (L.roofD * 0.5 - 0.16 * S);
            const bBase = makeMesh(`roof_beacon_base_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, beaconBaseGeo, matIron);
            bBase.position.set(bx, L.roofTopY - 0.01 * S, bz);
            const bBulb = makeMesh(`roof_beacon_bulb_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, beaconBulbGeo, matBeacon, false);
            bBulb.position.set(bx, L.roofTopY + 0.065 * S, bz);
            animGroup.add(bBase, bBulb);
        }
    }
    beaconBaseGeo.dispose();
    beaconBulbGeo.dispose();

    // 7. Rooftop Slew Ring & 360-Degree Rotary Searchlight / Radar Turret (rotary_mechanism)
    const slewGeo = makeLatheProfile([
        [0, 0],
        [L.rSlew * 1.12, 0],
        [L.rSlew * 1.12, 0.07 * S],
        [L.rSlew * 0.96, 0.10 * S],
        [L.rSlew * 0.96, L.slewH],
        [0, L.slewH]
    ], lodSeg(20, 12));
    const slewRing = markNamedPart(makeMesh('watch_turret_slew_ring', slewGeo, matTrim));
    slewRing.position.set(0, L.roofTopY - 0.02 * S, 0);
    animGroup.add(slewRing);

    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.turretY, 0], {
        role: 'turret_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 4, spinAxis: 'y' }
    }));

    const turretDeck = makeMesh('turret_rotary_deck', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.16 * S, 0.92 * S, 0.04 * S, 2, 2.45)), matArmor);
    turretDeck.position.set(0, 0.06 * S, -0.04 * S);
    turretYawPivot.add(turretDeck);

    const counterweight = makeMesh('turret_counterweight', makeRoundedBox(0.68 * S, 0.34 * S, 0.36 * S, 0.05 * S, 2, 2.45), matTrim);
    counterweight.position.set(0, 0.24 * S, -0.34 * S);
    turretYawPivot.add(counterweight);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.42 * S, 0.34 * S, 0.025 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`turret_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matSteel);
        cheek.position.set(sgn * 0.30 * S, 0.24 * S, 0.04 * S);
        turretYawPivot.add(cheek);
    }
    cheekGeo.dispose();

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionH, 0.04 * S], {
        role: 'turret_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 18] }
    }));

    const drumGeo = makeLatheProfile([
        [0, -0.32 * S],
        [L.rLens * 0.88, -0.32 * S],
        [L.rLens * 1.14, -0.18 * S],
        [L.rLens * 1.18, 0.22 * S],
        [L.rLens * 1.06, 0.28 * S],
        [0, 0.28 * S]
    ], lodSeg(18, 12));
    const searchlightDrum = markNamedPart(makeMesh('turret_searchlight_drum', drumGeo, matArmor));
    searchlightDrum.rotation.x = Math.PI * 0.5;
    barrelPitchPivot.add(searchlightDrum);

    const lensGlowGeo = makeLatheProfile([[0, 0], [L.rLens * 0.86, 0], [L.rLens * 0.86, 0.04 * S], [0, 0.04 * S]], lodSeg(16, 10));
    const lensGlow = makeMesh('turret_searchlight_lens', lensGlowGeo, matBeacon, false);
    lensGlow.rotation.x = Math.PI * 0.5;
    lensGlow.position.set(0, 0, 0.25 * S);
    barrelPitchPivot.add(lensGlow);

    const lensDome = makeMesh('turret_searchlight_glass', makeSmoothBlob(L.rLens * 0.90, { wSeg: 12, hSeg: 8, amp: 0.01, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.42 }), matGlass, false);
    lensDome.position.set(0, 0, 0.28 * S);
    barrelPitchPivot.add(lensDome);

    const rangefinder = makeMesh('turret_sensor_pod', makeRoundedBox(0.14 * S, 0.14 * S, 0.44 * S, 0.025 * S, 2, 2.5), matTrim);
    rangefinder.position.set(0.24 * S, 0.10 * S, 0.06 * S);
    barrelPitchPivot.add(rangefinder);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0.28 * S], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.08 * S, 0] }
    }));

    const shroudGeo = makeLatheProfile([
        [0, -0.02 * S],
        [L.rLens * 1.10, -0.02 * S],
        [L.rLens * 1.18, 0.10 * S],
        [L.rLens * 1.02, 0.10 * S],
        [L.rLens * 0.96, 0.01 * S],
        [0, 0.01 * S]
    ], lodSeg(18, 12));
    const frontShroud = makeMesh('turret_lens_shroud', shroudGeo, matSteel);
    frontShroud.rotation.x = Math.PI * 0.5;
    recoilPivot.add(frontShroud);

    // 8. Optional Asymmetric Comms Box (Below Yaw Sweep) & Co-Rotating Radar Dish
    if (L.hasRadarAndComms) {
        const commsY = L.padTopY + 1.02 * S;
        const commsTaper = 1 - (1 - L.shaftTaper) * ((commsY - L.shaftBotY) / L.shaftH);
        const commsBox = markNamedPart(makeMesh('watch_comms_box', makeRecessedPanel(0.32 * S, 0.64 * S, 0.56 * S, 0.06 * S, 0.08 * S, 0.02 * S, { upAxis: '+x' }), matTrim));
        commsBox.position.set(L.shaftW * 0.5 * commsTaper + 0.14 * S, commsY, -0.08 * S);
        animGroup.add(commsBox);

        makeStrutBetween('watch_comms_whip', [L.shaftW * 0.5 * commsTaper + 0.24 * S, commsY + 0.28 * S, -0.24 * S], [L.shaftW * 0.5 * commsTaper + 0.24 * S, L.deckFloorY - 0.18 * S, -0.24 * S], [0.024 * S, 0.010 * S], matSteel, { parent: animGroup, embed: 0.03 * S, radialSeg: 8 });

        // Co-rotating radar dish mounted on turret_yaw_pivot so 360-degree sweep stays 100% clear
        const radarMastX = -0.34 * S;
        const radarMastZ = -0.26 * S;
        makeStrutBetween('turret_radar_mast', [radarMastX, 0.10 * S, radarMastZ], [radarMastX, 0.62 * S, radarMastZ], 0.036 * S, matSteel, { parent: turretYawPivot, embed: 0.03 * S, radialSeg: 8 });
        const dishGeo = makeLatheProfile([
            [0, 0],
            [L.rDish * 0.45, 0.03 * S],
            [L.rDish * 0.85, 0.10 * S],
            [L.rDish, 0.16 * S],
            [L.rDish * 0.94, 0.18 * S],
            [L.rDish * 0.40, 0.07 * S],
            [0, 0.05 * S]
        ], lodSeg(18, 12));
        const radarDish = markNamedPart(makeMesh('turret_radar_dish', dishGeo, matSteel));
        radarDish.position.set(radarMastX, 0.64 * S, radarMastZ + 0.04 * S);
        radarDish.rotation.set(Math.PI * 0.36, -0.22, 0);
        turretYawPivot.add(radarDish);

        makeStrutBetween('turret_radar_feed', [radarMastX, 0.64 * S, radarMastZ + 0.04 * S], [radarMastX - 0.04 * S, 0.72 * S, radarMastZ + 0.26 * S], 0.016 * S, matBrass, { parent: turretYawPivot, embed: 0.02 * S, radialSeg: 6 });
        const feedBulb = makeMesh('turret_radar_bulb', makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBeacon, false);
        feedBulb.position.set(radarMastX - 0.04 * S, 0.72 * S, radarMastZ + 0.26 * S);
        turretYawPivot.add(feedBulb);
    }

    // 9. Optional Plinth-Clamped Sandbag Perimeter & Tactical Supply Crate
    if (L.hasSandbagPerimeter) {
        const bagGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.55, scaleY: 0.66, scaleZ: 0.95 });
        const maxX = L.plinthW * 0.5 - 0.30 * S;
        const maxZ = L.plinthD * 0.5 - 0.26 * S;
        const bagSpots = [
            [-1.08 * S, maxZ - 0.04 * S, 0.12],
            [-0.64 * S, maxZ - 0.02 * S, -0.06],
            [0.64 * S, maxZ - 0.02 * S, 0.08],
            [1.08 * S, maxZ - 0.04 * S, -0.14],
            [-maxX + 0.04 * S, 0.88 * S, Math.PI * 0.5 + 0.08],
            [-maxX + 0.04 * S, 0.42 * S, Math.PI * 0.5 - 0.05]
        ];
        bagSpots.forEach(([bx, bz, ry], idx) => {
            const clampedX = Math.max(-maxX, Math.min(maxX, bx));
            const clampedZ = Math.max(-maxZ, Math.min(maxZ, bz));
            for (let tier = 0; tier < 2; tier++) {
                const bag = makeMesh(`perimeter_sandbag_${idx + 1}_t${tier + 1}`, bagGeo, matSandbag);
                bag.position.set(clampedX + (tier * 0.04 - 0.02) * S, L.plinthH + 0.09 * S + tier * 0.18 * S, clampedZ);
                bag.rotation.set((rand() - 0.5) * 0.06, ry + (rand() - 0.5) * 0.10, (rand() - 0.5) * 0.06);
                animGroup.add(bag);
            }
        });
        bagGeo.dispose();

        const crateX = 1.06 * S;
        const crateZ = 0.86 * S;
        const supplyCrate = markNamedPart(makeMesh('watch_supply_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.38 * S, 0.44 * S, 0.03 * S, 2, 2.5)), matArmor));
        supplyCrate.position.set(crateX, L.padTopY + 0.18 * S, crateZ);
        supplyCrate.rotation.y = -0.24;
        animGroup.add(supplyCrate);

        const crateLid = makeMesh('watch_supply_crate_lid', makeRoundedBox(0.60 * S, 0.08 * S, 0.48 * S, 0.025 * S, 2, 2.5), matTrim);
        crateLid.position.set(crateX, L.padTopY + 0.38 * S, crateZ);
        crateLid.rotation.y = -0.24;
        animGroup.add(crateLid);
    }

    // 10. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.padTopY, L.plinthD * 0.5 - 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.roofTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, 0.12 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('mount_point_1', animGroup, [0, L.deckTopY + 0.56 * S, L.deckD * 0.5 - 0.09 * S], [0, 0, 0], { accepts: ['weapon_ranged', 'prop_small'] });

    addAutoCollider(plinthBase, { name: 'col_watch_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaftMesh, deckFloor, cabBody, roofSlab], { name: 'col_watch_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(turretYawPivot, { name: 'col_watch_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}