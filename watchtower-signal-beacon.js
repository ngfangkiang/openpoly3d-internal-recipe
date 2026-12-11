// Asset: watchtower_signal_beacon | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'watchtower_signal_beacon',
    name: 'Watchtower Signal Beacon',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'rotary_beacon', 'night_windows', 'equippable_sockets'],
    sceneTags: ['watchtower', 'beacon', 'tower', 'medieval', 'fortress', 'signal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_oak', options: ['granite_oak', 'sandstone_brass', 'iron_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 6.2, min: 5.0, max: 7.8, step: 0.4 },
        hasSideBannerAndHoist: { type: 'boolean', group: 'structure', default: true },
        roofStyle: { type: 'select', group: 'structure', default: 'open_brazier', options: ['open_brazier', 'canopy_spire'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Granite Signal Watchtower', values: { colorway: 'granite_oak', accentColor: '', towerHeight: 6.2, hasSideBannerAndHoist: true, roofStyle: 'open_brazier', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Tower', values: { colorway: 'granite_oak', accentColor: '', towerHeight: 5.0, hasSideBannerAndHoist: false, roofStyle: 'open_brazier', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Spire Citadel', values: { colorway: 'iron_citadel', accentColor: '', towerHeight: 7.8, hasSideBannerAndHoist: true, roofStyle: 'canopy_spire', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lit Night Beacon', values: { colorway: 'granite_oak', accentColor: '#FF9E2C', towerHeight: 6.6, hasSideBannerAndHoist: true, roofStyle: 'open_brazier', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Canopy Beacon', values: { colorway: 'sandstone_brass', accentColor: '#00E5FF', towerHeight: 5.8, hasSideBannerAndHoist: false, roofStyle: 'canopy_spire', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medieval_stone_gatehouse', 'fortress_ballista_turret', 'wooden_supply_cart', 'castle_wall_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeCogPoints, makeLatheProfile, makeCurvedPatch, makeSubdividedSheet,
        makeFlaredRoof, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_oak', 'sandstone_brass', 'iron_citadel'], 'granite_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 5.0, 7.8, 6.2);
    const hasSideBannerAndHoist = options.hasSideBannerAndHoist !== undefined ? Boolean(options.hasSideBannerAndHoist) : true;
    const roofStyle = pick(options.roofStyle, ['open_brazier', 'canopy_spire'], 'open_brazier');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasSideBannerAndHoist, roofStyle, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        granite_oak: {
            stone: '#7B838F', stoneDark: '#575E69', timber: '#7A4F2B',
            roof: '#3C536B', cloth: '#C93B4B', brass: '#D4A24C',
            iron: '#3A414A', grass: '#56A846', glow: '#FF9E2C'
        },
        sandstone_brass: {
            stone: '#C9AD82', stoneDark: '#9A7D56', timber: '#6B4628',
            roof: '#8F4330', cloth: '#2F6FD6', brass: '#E0B254',
            iron: '#423E3B', grass: '#7FA348', glow: '#FFB838'
        },
        iron_citadel: {
            stone: '#5E6673', stoneDark: '#3E444F', timber: '#4F3624',
            roof: '#2C384A', cloth: '#3B8C5A', brass: '#C79B4B',
            iron: '#2E343D', grass: '#478C4A', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftH = Math.max(3.1, towerHeight - 2.2) * S;
    const plinthH = 0.28 * S;
    const stepH = 0.14 * S;
    const shaftBotY = plinthH + stepH - 0.02 * S;
    const deckH = 0.28 * S;
    const deckY = shaftBotY + shaftH + deckH * 0.5 - 0.04 * S;
    const deckTopY = deckY + deckH * 0.5;
    const pedestalH = 0.56 * S;
    const beaconPivotY = deckTopY + pedestalH - 0.02 * S;

    const L = strictLayout({
        S,
        plinthW: 4.35 * S, plinthH, plinthD: 4.35 * S,
        stepW: 3.72 * S, stepH, stepD: 3.72 * S,
        shaftW: 2.38 * S, shaftH, shaftD: 2.38 * S, shaftTaper: 0.86,
        shaftBotY,
        deckW: 2.98 * S, deckH, deckD: 2.98 * S, deckY, deckTopY,
        parapetH: 0.68 * S,
        pedestalH,
        beaconPivotY,
        canopyPostH: 1.88 * S,
        canopyW: 3.45 * S, canopyD: 3.45 * S, canopyPitchH: 1.38 * S, canopySag: 0.10 * S,
        rBeaconGear: 0.48 * S,
        rBeaconBowl: 0.42 * S,
        rBeaconCore: 0.24 * S
    });

    const evalShaftHalf = (yWorld) => {
        const t = Math.max(0, Math.min(1, (yWorld - L.shaftBotY) / L.shaftH));
        return L.shaftW * 0.5 * (1 - (1 - L.shaftTaper) * t);
    };

    const matStone = makeMat('mat_wt_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matStoneDark = makeMat('mat_wt_stone_dark', 'stone_mineral', { color: pal.stoneDark, roughness: 0.84, metalness: 0.04 });
    const matTimber = makeMat('mat_wt_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matRoof = makeMat('mat_wt_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matCloth = makeMat('mat_wt_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matIron = makeMat('mat_wt_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_wt_brass', 'secondary_trim', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matGrass = makeMat('mat_wt_grass', 'primary_surface', { color: pal.grass, roughness: 0.86, metalness: 0.02 });
    const matGlass = makeMat('mat_wt_glass', 'glass_clear', {
        color: '#AEE3FA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matBeaconCore = makeMat('mat_wt_beacon_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matWinGlow = makeMat('mat_wt_win_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wt_stone) matByName.mat_wt_stone.color.set(p.stone);
        if (matByName.mat_wt_stone_dark) matByName.mat_wt_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_wt_timber) matByName.mat_wt_timber.color.set(p.timber);
        if (matByName.mat_wt_roof) matByName.mat_wt_roof.color.set(p.roof);
        if (matByName.mat_wt_cloth) matByName.mat_wt_cloth.color.set(p.cloth);
        if (matByName.mat_wt_brass) matByName.mat_wt_brass.color.set(p.brass);
        if (matByName.mat_wt_iron) matByName.mat_wt_iron.color.set(p.iron);
        if (matByName.mat_wt_grass) matByName.mat_wt_grass.color.set(p.grass);
        if (matByName.mat_wt_beacon_core) {
            matByName.mat_wt_beacon_core.color.set(g);
            setDayEmissive(matByName.mat_wt_beacon_core, g, 0.45);
            setNightEmissive(matByName.mat_wt_beacon_core, g, 1.85);
        }
        if (matByName.mat_wt_win_glow) {
            matByName.mat_wt_win_glow.color.set(g);
            setDayEmissive(matByName.mat_wt_win_glow, g, 0.18);
            setNightEmissive(matByName.mat_wt_win_glow, g, 1.35);
        }
    });

    // 1. Stepped Miniature Diorama Plinth & Ground Scatter
    const plinthBase = markNamedPart(makeMesh('watchtower_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.4), matStoneDark));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthStep = markNamedPart(makeMesh('watchtower_plinth_step', makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.06 * S, 2, 2.45), matStone));
    plinthStep.position.set(0, L.plinthH + L.stepH * 0.5 - 0.015 * S, 0);
    animGroup.add(plinthStep);

    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.80, scaleZ: 1.12, seed: 11 });
    for (const [bi, bx, bz, bScale] of [
        [1, 1.48 * S, 1.38 * S, 1.0],
        [2, -1.52 * S, 1.28 * S, 0.86],
        [3, 1.45 * S, -1.42 * S, 0.92]
    ]) {
        const bush = makeMesh(`plinth_bush_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, L.plinthH + 0.16 * S, bz);
        bush.scale.setScalar(bScale);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.24 * S, { wSeg: 7, hSeg: 6, amp: 0.16, scaleX: 1.2, scaleY: 0.72, scaleZ: 1.0, seed: 27 })));
    for (const [ri, rx, rz, ry] of [
        [1, -1.46 * S, -1.36 * S, 0.4],
        [2, 1.62 * S, 0.82 * S, 1.8]
    ]) {
        const rock = makeMesh(`plinth_rock_${ri}`, rockGeo, matStoneDark);
        rock.position.set(rx, L.plinthH + 0.11 * S, rz);
        rock.rotation.y = ry;
        animGroup.add(rock);
    }
    rockGeo.dispose();

    // 2. Battered Stone Tower Shaft, Dado & Corner Quoins
    const shaftMesh = markNamedPart(makeMesh('watchtower_shaft', makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.14 * S, 2, 2.45, L.shaftTaper), matStone));
    shaftMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const dadoH = 0.86 * S;
    const dadoMesh = makeMesh('watchtower_stone_dado', makeRoundedBox(L.shaftW + 0.24 * S, dadoH, L.shaftD + 0.24 * S, 0.10 * S, 2, 2.45, 0.90), matStoneDark);
    dadoMesh.position.set(0, L.shaftBotY + dadoH * 0.5, 0);
    animGroup.add(dadoMesh);

    const quoinGeoA = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.28 * S, 0.22 * S, 0.04 * S, 1, 2.5));
    const quoinGeoB = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.28 * S, 0.34 * S, 0.04 * S, 1, 2.5));
    const quoinRows = 4;
    for (let row = 0; row < quoinRows; row++) {
        const qy = L.shaftBotY + dadoH + 0.32 * S + (row / Math.max(1, quoinRows - 1)) * (L.shaftH - dadoH - 0.78 * S);
        const hw = evalShaftHalf(qy);
        const geo = row % 2 === 0 ? quoinGeoA : quoinGeoB;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const q = makeMesh(`tower_quoin_${row}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, geo, matStoneDark);
                q.position.set(sx * (hw - 0.02 * S), qy, sz * (hw - 0.02 * S));
                q.rotation.y = (rand() - 0.5) * 0.04;
                animGroup.add(q);
            }
        }
    }
    quoinGeoA.dispose();
    quoinGeoB.dispose();

    // 3. Front Recessed Entry Vestibule, Door, Porch Hood & Heraldic Crest
    const doorH = 1.66 * S;
    const doorW = 1.14 * S;
    const doorBotY = L.shaftBotY + 0.04 * S;
    const zWallDoor = evalShaftHalf(doorBotY);
    const doorDepth = 0.34 * S;
    const doorRecess = 0.20 * S;
    const doorCenterZ = zWallDoor + doorDepth * 0.5 - (doorDepth - doorRecess) + 0.06 * S;

    const doorFrame = markNamedPart(makeMesh('watchtower_front_door_frame', makeRecessedPanel(doorW, doorH, doorDepth, 0.14 * S, doorRecess, 0.024 * S), matStoneDark));
    doorFrame.position.set(0, doorBotY + doorH * 0.5, doorCenterZ);
    animGroup.add(doorFrame);

    const doorLeaf = makeMesh('watchtower_door_leaf', makeRoundedBox(doorW - 0.30 * S, doorH - 0.28 * S, 0.09 * S, 0.02 * S, 1, 2.5), matTimber);
    doorLeaf.position.set(0, doorBotY + doorH * 0.5 - 0.02 * S, doorCenterZ + 0.01 * S);
    animGroup.add(doorLeaf);

    for (const [si, sy] of [[1, doorBotY + 0.44 * S], [2, doorBotY + 1.12 * S]]) {
        const strap = makeMesh(`door_iron_strap_${si}`, makeRoundedBox(doorW - 0.34 * S, 0.08 * S, 0.03 * S, 0.01 * S, 1, 2.6), matIron);
        strap.position.set(0, sy, doorCenterZ + 0.065 * S);
        animGroup.add(strap);
    }

    const doorStep = makeMesh('watchtower_entry_step', makeRoundedBox(1.38 * S, 0.16 * S, 0.54 * S, 0.03 * S, 2, 2.5), matStoneDark);
    doorStep.position.set(0, L.plinthH + 0.08 * S, doorCenterZ + 0.24 * S);
    animGroup.add(doorStep);

    const porchHoodY = doorBotY + doorH + 0.14 * S;
    const porchHood = makeMesh('watchtower_entry_hood', makeRoundedBox(1.46 * S, 0.12 * S, 0.68 * S, 0.03 * S, 2, 2.4), matRoof);
    porchHood.position.set(0, porchHoodY, doorCenterZ + 0.22 * S);
    porchHood.rotation.x = 0.26;
    animGroup.add(porchHood);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `entry_hood_brace_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.56 * S, porchHoodY - 0.46 * S, doorCenterZ - 0.02 * S],
            [sgn * 0.56 * S, porchHoodY - 0.06 * S, doorCenterZ + 0.44 * S],
            0.042 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
        );
    }

    const crestPlaque = makeMesh('watchtower_crest_plaque', makeRoundedBox(0.56 * S, 0.56 * S, 0.12 * S, 0.03 * S, 2, 2.5), matStoneDark);
    const crestY = porchHoodY + 0.48 * S;
    crestPlaque.position.set(0, crestY, evalShaftHalf(crestY) + 0.04 * S);
    animGroup.add(crestPlaque);

    const heraldryMat = makeCanvasDecal('mat_wt_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.stoneDark, primaryColor: pal.brass, accentColor: pal.cloth });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('watchtower_heraldry_decal', crestPlaque, heraldryMat, [0.44 * S, 0.44 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    // 4. Four-Side Signal Slit Windows & Rear Climbing Ladder
    const winY = L.shaftBotY + L.shaftH * 0.64;
    const hwWin = evalShaftHalf(winY);
    const shaftSlope = Math.atan2(L.shaftW * 0.5 * (1 - L.shaftTaper), L.shaftH);
    const winFrameGeo = makeRecessedPanel(0.54 * S, 0.92 * S, 0.20 * S, 0.09 * S, 0.11 * S, 0.018 * S);
    const winGlassGeo = makeRoundedBox(0.32 * S, 0.70 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winSillGeo = makeRoundedBox(0.66 * S, 0.10 * S, 0.26 * S, 0.02 * S, 1, 2.5);
    const winPush = 0.06 * S;
    for (const [wi, wx, wz, ry] of [
        [1, 0, hwWin + winPush, 0],
        [2, 0, -(hwWin + winPush), Math.PI],
        [3, hwWin + winPush, 0, Math.PI * 0.5],
        [4, -(hwWin + winPush), 0, -Math.PI * 0.5]
    ]) {
        const wf = makeMesh(`tower_win_frame_${wi}`, winFrameGeo, matStoneDark);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(-shaftSlope);
        const wg = makeMesh(`tower_win_glow_${wi}`, winGlassGeo, matWinGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.025 * S, winY, wz + Math.cos(ry) * 0.025 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(-shaftSlope);
        const ws = makeMesh(`tower_win_sill_${wi}`, winSillGeo, matStoneDark);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.46 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winSillGeo.dispose();

    const rearButtressH = L.shaftH * 0.44;
    const rearButtress = makeMesh('watchtower_rear_buttress', makeRoundedBox(0.56 * S, rearButtressH, 0.42 * S, 0.05 * S, 2, 2.5, 0.78), matStoneDark);
    rearButtress.position.set(-0.52 * S, L.shaftBotY + rearButtressH * 0.5, -(L.shaftD * 0.5 + 0.08 * S));
    animGroup.add(rearButtress);

    const ladX = 0.54 * S;
    const ladBotY = L.shaftBotY + 0.06 * S;
    const ladTopY = L.deckY - 0.06 * S;
    const ladBotZ = -(evalShaftHalf(ladBotY) + 0.14 * S);
    const ladTopZ = -(evalShaftHalf(ladTopY) + 0.14 * S);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `rear_ladder_rail_${sgn > 0 ? 'l' : 'r'}`,
            [ladX + sgn * 0.18 * S, ladBotY, ladBotZ],
            [ladX + sgn * 0.18 * S, ladTopY, ladTopZ],
            0.026 * S, matIron, { parent: animGroup, embed: 0.03 * S }
        );
    }
    const rungCount = 6;
    for (let r = 0; r < rungCount; r++) {
        const f = (r + 0.5) / rungCount;
        const ry = ladBotY + (ladTopY - ladBotY) * f;
        const rz = ladBotZ + (ladTopZ - ladBotZ) * f;
        makeStrutBetween(
            `rear_ladder_rung_${r + 1}`,
            [ladX - 0.18 * S, ry, rz],
            [ladX + 0.18 * S, ry, rz],
            0.016 * S, matIron, { parent: animGroup, embed: 0.015 * S }
        );
    }

    // 5. Cantilevered Timber Gallery Deck, Corbels & Crenellated Parapet
    const corbelBotY = L.deckY - 0.78 * S;
    const corbelTopY = L.deckY - 0.10 * S;
    const hwCorbel = evalShaftHalf(corbelBotY);
    for (const [ci, ax, az, bx, bz] of [
        [1, -0.72 * S, hwCorbel - 0.04 * S, -0.72 * S, L.deckD * 0.44],
        [2, 0.72 * S, hwCorbel - 0.04 * S, 0.72 * S, L.deckD * 0.44],
        [3, -0.72 * S, -(hwCorbel - 0.04 * S), -0.72 * S, -L.deckD * 0.44],
        [4, 0.72 * S, -(hwCorbel - 0.04 * S), 0.72 * S, -L.deckD * 0.44],
        [5, hwCorbel - 0.04 * S, -0.72 * S, L.deckW * 0.44, -0.72 * S],
        [6, hwCorbel - 0.04 * S, 0.72 * S, L.deckW * 0.44, 0.72 * S],
        [7, -(hwCorbel - 0.04 * S), -0.72 * S, -L.deckW * 0.44, -0.72 * S],
        [8, -(hwCorbel - 0.04 * S), 0.72 * S, -L.deckW * 0.44, 0.72 * S]
    ]) {
        makeStrutBetween(`gallery_corbel_${ci}`, [ax, corbelBotY, az], [bx, corbelTopY, bz], 0.075 * S, matTimber, { parent: animGroup, embed: 0.04 * S });
    }

    const galleryDeck = markNamedPart(makeMesh('watchtower_gallery_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.06 * S, 2, 2.45)), matTimber));
    galleryDeck.position.set(0, L.deckY, 0);
    animGroup.add(galleryDeck);

    const deckBand = makeMesh('gallery_iron_band', makeRoundedBox(L.deckW + 0.04 * S, 0.08 * S, L.deckD + 0.04 * S, 0.02 * S, 1, 2.6), matIron);
    deckBand.position.set(0, L.deckY, 0);
    animGroup.add(deckBand);

    const cornerOff = L.deckW * 0.44;
    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, L.parapetH + 0.14 * S, 0.38 * S, 0.04 * S, 2, 2.5));
    const pierCapGeo = makeRoundedBox(0.44 * S, 0.10 * S, 0.44 * S, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pier = makeMesh(`gallery_pier_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pierGeo, matStoneDark);
            pier.position.set(sx * cornerOff, L.deckTopY + (L.parapetH + 0.14 * S) * 0.5 - 0.02 * S, sz * cornerOff);
            const cap = makeMesh(`gallery_pier_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pierCapGeo, matTimber);
            cap.position.set(sx * cornerOff, L.deckTopY + L.parapetH + 0.14 * S, sz * cornerOff);
            animGroup.add(pier, cap);
        }
    }
    pierGeo.dispose();
    pierCapGeo.dispose();

    const spanLen = L.deckW - 0.78 * S;
    const wallSideGeoX = makeRoundedBox(spanLen, L.parapetH, 0.24 * S, 0.04 * S, 2, 2.5);
    const wallSideGeoZ = makeRoundedBox(0.24 * S, L.parapetH, spanLen, 0.04 * S, 2, 2.5);
    const merlonGeoX = makeRoundedBox(0.46 * S, 0.24 * S, 0.28 * S, 0.03 * S, 1, 2.5);
    const merlonGeoZ = makeRoundedBox(0.28 * S, 0.24 * S, 0.46 * S, 0.03 * S, 1, 2.5);
    const paraY = L.deckTopY + L.parapetH * 0.5 - 0.02 * S;
    for (const sz of [-1, 1]) {
        const pw = makeMesh(`gallery_parapet_${sz > 0 ? 'f' : 'b'}`, wallSideGeoX, matStone);
        pw.position.set(0, paraY, sz * cornerOff);
        animGroup.add(pw);
        for (const mx of [-0.52 * S, 0.52 * S]) {
            const m = makeMesh(`parapet_merlon_${sz > 0 ? 'f' : 'b'}_${mx > 0 ? 'l' : 'r'}`, merlonGeoX, matStoneDark);
            m.position.set(mx, L.deckTopY + L.parapetH + 0.08 * S, sz * cornerOff);
            animGroup.add(m);
        }
    }
    for (const sx of [-1, 1]) {
        const pw = makeMesh(`gallery_parapet_${sx > 0 ? 'l' : 'r'}`, wallSideGeoZ, matStone);
        pw.position.set(sx * cornerOff, paraY, 0);
        animGroup.add(pw);
        for (const mz of [-0.52 * S, 0.52 * S]) {
            const m = makeMesh(`parapet_merlon_${sx > 0 ? 'l' : 'r'}_${mz > 0 ? 'f' : 'b'}`, merlonGeoZ, matStoneDark);
            m.position.set(sx * cornerOff, L.deckTopY + L.parapetH + 0.08 * S, mz);
            animGroup.add(m);
        }
    }
    wallSideGeoX.dispose();
    wallSideGeoZ.dispose();
    merlonGeoX.dispose();
    merlonGeoZ.dispose();

    // 6. Central Beacon Pedestal & Rotating Signal Beacon Assembly (rotor_pivot)
    const pedestalGeo = makeLatheProfile([
        [0, 0],
        [0.64 * S, 0],
        [0.60 * S, 0.14 * S],
        [0.46 * S, 0.24 * S],
        [0.44 * S, L.pedestalH - 0.10 * S],
        [0.54 * S, L.pedestalH - 0.04 * S],
        [0.52 * S, L.pedestalH],
        [0, L.pedestalH]
    ], 16);
    const beaconPedestal = markNamedPart(makeMesh('beacon_stone_pedestal', pedestalGeo, matStoneDark));
    beaconPedestal.position.set(0, L.deckTopY - 0.02 * S, 0);
    animGroup.add(beaconPedestal);

    const rotorPivot = mountPivotAtLocal('rotor_pivot', animGroup, [0, L.beaconPivotY, 0], {
        role: 'beacon_rotor',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y' }
    });

    const gearPts = makeCogPoints(12, L.rBeaconGear, L.rBeaconGear * 0.80, 0.48);
    const gearMesh = markNamedPart(makeMesh('beacon_turntable_gear', makeBeveledExtrude(gearPts, 0.10 * S, 0.015 * S, { axis: 'y' }), matBrass));
    gearMesh.position.set(0, 0.05 * S, 0);
    rotorPivot.add(gearMesh);

    const bowlGeo = makeLatheProfile([
        [0, 0.08 * S],
        [0.32 * S, 0.08 * S],
        [L.rBeaconBowl, 0.22 * S],
        [L.rBeaconBowl * 1.06, 0.30 * S],
        [L.rBeaconBowl * 0.88, 0.32 * S],
        [0, 0.24 * S]
    ], 16);
    const brazierBowl = markNamedPart(makeMesh('beacon_brazier_bowl', bowlGeo, matIron));
    rotorPivot.add(brazierBowl);

    const coreGeo = makeLatheProfile([
        [0, 0.24 * S],
        [L.rBeaconCore * 0.72, 0.28 * S],
        [L.rBeaconCore, 0.46 * S],
        [L.rBeaconCore * 0.80, 0.68 * S],
        [L.rBeaconCore * 0.36, 0.82 * S],
        [0, 0.90 * S]
    ], 14);
    const beaconCore = markNamedPart(makeMesh('beacon_flame_core', coreGeo, matBeaconCore, false));
    rotorPivot.add(beaconCore);

    const lensGeo = makeLatheProfile([
        [0, 0.26 * S],
        [0.35 * S, 0.28 * S],
        [0.39 * S, 0.54 * S],
        [0.35 * S, 0.84 * S],
        [0.24 * S, 0.94 * S],
        [0, 0.96 * S]
    ], 16);
    const lensMesh = makeMesh('beacon_glass_lens', lensGeo, matGlass, false);
    rotorPivot.add(lensMesh);

    const capGeo = makeLatheProfile([
        [0, 0.92 * S],
        [0.44 * S, 0.94 * S],
        [0.38 * S, 1.06 * S],
        [0.14 * S, 1.18 * S],
        [0.05 * S, 1.38 * S],
        [0, 1.44 * S]
    ], 16);
    const lanternCap = markNamedPart(makeMesh('beacon_brass_cap', capGeo, matBrass));
    rotorPivot.add(lanternCap);

    for (let k = 0; k < 4; k++) {
        const ang = Math.PI * 0.25 + k * Math.PI * 0.5;
        const rx = Math.cos(ang) * 0.41 * S;
        const rz = Math.sin(ang) * 0.41 * S;
        makeStrutBetween(`beacon_cage_rib_${k + 1}`, [rx, 0.26 * S, rz], [rx * 0.94, 0.96 * S, rz * 0.94], 0.026 * S, matBrass, { parent: rotorPivot, embed: 0.02 * S });
    }

    const reflectorMesh = markNamedPart(makeMesh('beacon_parabolic_reflector', makeCurvedPatch(0.62 * S, 0.60 * S, 0.04 * S, 0.28 * S, 0.08 * S, { segX: 10, segY: 6 }), matBrass));
    reflectorMesh.position.set(0, 0.58 * S, -0.42 * S);
    reflectorMesh.rotation.y = Math.PI;
    rotorPivot.add(reflectorMesh);

    const hoodGeo = makeLatheProfile([
        [0, 0],
        [0.24 * S, 0],
        [0.28 * S, 0.16 * S],
        [0.24 * S, 0.18 * S],
        [0.20 * S, 0.04 * S],
        [0, 0.04 * S]
    ], 16);
    const focusHood = makeMesh('beacon_focus_hood', hoodGeo, matBrass);
    focusHood.position.set(0, 0.56 * S, 0.36 * S);
    focusHood.rotation.x = Math.PI * 0.5;
    rotorPivot.add(focusHood);

    // 7. Conditional Crown Structure: Canopy Spire vs Open Corner Torches
    if (roofStyle === 'canopy_spire') {
        const colH = L.canopyPostH;
        const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, colH, 0.24 * S, 0.03 * S, 1, 2.5));
        const colBaseY = L.deckTopY + L.parapetH + 0.12 * S;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const col = makeMesh(`canopy_col_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, colGeo, matTimber);
                col.position.set(sx * cornerOff, colBaseY + colH * 0.5 - 0.02 * S, sz * cornerOff);
                animGroup.add(col);
                makeStrutBetween(
                    `canopy_knee_brace_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [sx * cornerOff, colBaseY + colH - 0.52 * S, sz * cornerOff],
                    [sx * (cornerOff - 0.44 * S), colBaseY + colH - 0.04 * S, sz * (cornerOff - 0.44 * S)],
                    0.042 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
                );
            }
        }
        colGeo.dispose();

        const canopyBaseY = colBaseY + colH - 0.06 * S;
        const canopyRoof = markNamedPart(makeMesh('watchtower_canopy_roof', makeFlaredRoof(L.canopyW, L.canopyPitchH, L.canopyD, 0.14 * S, L.canopySag, { ridgeAxis: 'x' }), matRoof));
        canopyRoof.position.set(0, canopyBaseY, 0);
        animGroup.add(canopyRoof);

        const ridgeCap = makeMesh('canopy_ridge_cap', makeRoundedBox(L.canopyW + 0.12 * S, 0.18 * S, 0.22 * S, 0.04 * S, 2, 2.5), matTimber);
        ridgeCap.position.set(0, canopyBaseY + L.canopyPitchH + 0.04 * S, 0);
        animGroup.add(ridgeCap);

        const finialGeo = makeLatheProfile([
            [0, 0],
            [0.14 * S, 0],
            [0.10 * S, 0.24 * S],
            [0.15 * S, 0.34 * S],
            [0.05 * S, 0.68 * S],
            [0, 0.82 * S]
        ], 12);
        const spireFinial = markNamedPart(makeMesh('canopy_spire_finial', finialGeo, matBrass));
        spireFinial.position.set(0, canopyBaseY + L.canopyPitchH + 0.10 * S, 0);
        animGroup.add(spireFinial);
    } else {
        const torchStemGeo = makeLatheProfile([
            [0, 0],
            [0.10 * S, 0],
            [0.06 * S, 0.38 * S],
            [0.14 * S, 0.48 * S],
            [0.12 * S, 0.56 * S],
            [0, 0.52 * S]
        ], 10);
        const torchGemGeo = makeSmoothBlob(0.09 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 0.9, scaleY: 1.35, scaleZ: 0.9, seed: 5 });
        const torchBaseY = L.deckTopY + L.parapetH + 0.17 * S;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const stem = makeMesh(`corner_torch_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, torchStemGeo, matIron);
                stem.position.set(sx * cornerOff, torchBaseY, sz * cornerOff);
                const flame = makeMesh(`corner_torch_flame_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, torchGemGeo, matWinGlow, false);
                flame.position.set(sx * cornerOff, torchBaseY + 0.60 * S, sz * cornerOff);
                animGroup.add(stem, flame);
            }
        }
        torchStemGeo.dispose();
        torchGemGeo.dispose();
    }

    // 8. Hero Asymmetric Accents: Cargo Hoist Crane (-X) & Heraldic Signal Banner (+X)
    if (hasSideBannerAndHoist) {
        const hoistY = L.deckY - 0.38 * S;
        const hwHoist = evalShaftHalf(hoistY);
        const hoistTipX = -(hwHoist + 0.72 * S);
        makeStrutBetween('hoist_jib_beam', [-hwHoist + 0.08 * S, hoistY, 0.24 * S], [hoistTipX, hoistY, 0.24 * S], 0.055 * S, matTimber, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('hoist_jib_brace', [-hwHoist + 0.06 * S, hoistY - 0.56 * S, 0.24 * S], [hoistTipX + 0.16 * S, hoistY - 0.02 * S, 0.24 * S], 0.042 * S, matTimber, { parent: animGroup, embed: 0.04 * S });

        const pulleyGeo = makeLatheProfile([
            [0, -0.05 * S], [0.14 * S, -0.05 * S], [0.11 * S, 0], [0.14 * S, 0.05 * S], [0, 0.05 * S]
        ], 12);
        const pulley = makeMesh('hoist_pulley_wheel', pulleyGeo, matIron);
        pulley.position.set(hoistTipX + 0.08 * S, hoistY - 0.14 * S, 0.24 * S);
        pulley.rotation.x = Math.PI * 0.5;
        animGroup.add(pulley);

        const crateX = Math.max(-(L.plinthW * 0.5 - 0.42 * S), hoistTipX + 0.08 * S);
        const crateY = L.plinthH + 0.28 * S;
        makeStrutBetween('hoist_rope', [hoistTipX + 0.08 * S, hoistY - 0.14 * S, 0.24 * S], [crateX, crateY + 0.24 * S, 0.24 * S], 0.016 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

        const supplyCrate = markNamedPart(makeMesh('hoist_supply_crate', makeRoundedBox(0.56 * S, 0.56 * S, 0.56 * S, 0.04 * S, 2, 2.5), matTimber));
        supplyCrate.position.set(crateX, crateY, 0.24 * S);
        const crateBand = makeMesh('hoist_crate_band', makeRoundedBox(0.60 * S, 0.10 * S, 0.60 * S, 0.02 * S, 1, 2.6), matIron);
        crateBand.position.set(crateX, crateY, 0.24 * S);
        animGroup.add(supplyCrate, crateBand);

        const bannerY = L.deckY - 0.22 * S;
        const hwBanner = evalShaftHalf(bannerY);
        const bannerX = hwBanner + 0.52 * S;
        makeStrutBetween('banner_pole_arm', [hwBanner - 0.06 * S, bannerY, 0], [bannerX + 0.22 * S, bannerY, 0], 0.028 * S, matIron, { parent: animGroup, embed: 0.04 * S });

        const bannerSheet = markNamedPart(makeMesh(
            'watchtower_signal_banner',
            makeSubdividedSheet(0.62 * S, 1.48 * S, 0.026 * S, {
                segX: 6, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.64,
                curveZ: 0.06 * S, wrapCurvX: 0.5, pleatAmp: 0.03 * S, pleatCount: 2, centered: false
            }),
            matCloth
        ));
        bannerSheet.position.set(bannerX - 0.08 * S, bannerY - 0.02 * S, 0);
        bannerSheet.rotation.y = Math.PI * 0.5;
        animGroup.add(bannerSheet);
    }

    // 9. Sockets & Analytical Colliders
    const roofSocketY = roofStyle === 'canopy_spire'
        ? (L.deckTopY + L.parapetH + L.canopyPostH + L.canopyPitchH + 0.86 * S)
        : (L.beaconPivotY + 1.46 * S);

    addSocket('front_entry', animGroup, [0, L.plinthH, doorCenterZ + 0.56 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofSocketY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('turret_muzzle', rotorPivot, [0, 0.56 * S, 0.56 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider(plinthBase, { name: 'col_watchtower_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(shaftMesh, { name: 'col_watchtower_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(galleryDeck, { name: 'col_watchtower_gallery', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(rotorPivot, { name: 'col_beacon_rotor', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}