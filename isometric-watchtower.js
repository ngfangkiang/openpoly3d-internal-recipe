// Asset: isometric_watchtower | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi isometric stone-and-timber watchtower on stepped turf plinth
// Features: Tapered ashlar shaft, corbeled gallery, flared spire/battlement roof, skinned banner

export const meta = {
    id: 'isometric_watchtower',
    name: 'Isometric Watchtower',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'flag_banner'],
    sceneTags: ['watchtower', 'isometric', 'tower', 'medieval', 'fortification', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'slate_oak', options: ['slate_oak', 'royal_cobalt', 'crimson_keep'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerLevels: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        roofStyle: { type: 'select', group: 'structure', default: 'flared_spire', options: ['flared_spire', 'open_battlement'] },
        hasBannerAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Slate Spire Watchtower',
            values: { colorway: 'slate_oak', accentColor: '', towerLevels: 2, roofStyle: 'flared_spire', hasBannerAndLantern: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Outpost Guard Post',
            values: { colorway: 'slate_oak', accentColor: '', towerLevels: 1, roofStyle: 'open_battlement', hasBannerAndLantern: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Citadel Spire',
            values: { colorway: 'royal_cobalt', accentColor: '', towerLevels: 3, roofStyle: 'flared_spire', hasBannerAndLantern: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Beacon Lit Watchtower',
            values: { colorway: 'crimson_keep', accentColor: '#FF9E2C', towerLevels: 2, roofStyle: 'open_battlement', hasBannerAndLantern: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tall Bare Battlement',
            values: { colorway: 'royal_cobalt', accentColor: '#FFBE42', towerLevels: 3, roofStyle: 'open_battlement', hasBannerAndLantern: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['isometric_stone_gatehouse', 'isometric_barracks_hall', 'isometric_timber_palisade', 'isometric_guard_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSmoothBlob,
        makeSubdividedSheet, makeStrutBetween, bindAutoSkinByAxis,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['slate_oak', 'royal_cobalt', 'crimson_keep'], 'slate_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerLevels = clampInt(options.towerLevels, 1, 3, 2);
    const roofStyle = pick(options.roofStyle, ['flared_spire', 'open_battlement'], 'flared_spire');
    const hasBannerAndLantern = options.hasBannerAndLantern !== undefined ? Boolean(options.hasBannerAndLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerLevels, roofStyle, hasBannerAndLantern, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        slate_oak: { stone: '#7A828E', stoneDark: '#5A626E', plaster: '#EDE4D4', timber: '#7A502C', roof: '#3B526B', banner: '#C93B4B', grass: '#56A846', glow: '#FF9E2C' },
        royal_cobalt: { stone: '#838C98', stoneDark: '#5D6674', plaster: '#F2ECE2', timber: '#664224', roof: '#2F6FD6', banner: '#2F6FD6', grass: '#4FA04A', glow: '#FFBE42' },
        crimson_keep: { stone: '#76757C', stoneDark: '#52525A', plaster: '#EFE5D6', timber: '#5B371F', roof: '#8E323C', banner: '#C93B4B', grass: '#5A9E42', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.slate_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.24 * S;
    const turfH = 0.14 * S;
    const groundY = plinthH + turfH - 0.02 * S;
    const dadoH = 0.62 * S;
    const shaftBotY = groundY + dadoH - 0.06 * S;
    const shaftH = (1.95 + towerLevels * 1.12) * S;
    const shaftTopY = shaftBotY + shaftH;
    const galleryBotY = shaftTopY - 0.08 * S;
    const deckH = 0.26 * S;
    const deckTopY = galleryBotY + deckH;
    const galleryPostH = 1.42 * S;
    const roofBaseY = deckTopY + galleryPostH - 0.04 * S;

    const L = strictLayout({
        S, towerLevels,
        plinthW: 4.16 * S, plinthH, plinthD: 4.16 * S,
        turfW: 3.86 * S, turfH, turfD: 3.86 * S,
        groundY,
        dadoW: 2.52 * S, dadoH, dadoD: 2.52 * S,
        shaftW: 2.24 * S, shaftH, shaftD: 2.24 * S,
        shaftTaper: Math.min(0.92, roleProfile.wallTaper || 0.90),
        shaftBotY, shaftTopY,
        galleryBotY, deckW: 2.94 * S, deckH, deckD: 2.94 * S, deckTopY,
        parapetH: 0.68 * S, galleryPostH,
        roofBaseY, roofW: 3.48 * S, roofD: 3.48 * S, pitchH: 2.15 * S, roofThick: 0.16 * S,
        roofSag: Math.max(0.08, roleProfile.roofSag || 0.10) * S
    });

    const evalShaftHalf = (y) => {
        const t = Math.max(0, Math.min(1, (y - L.shaftBotY) / L.shaftH));
        return (L.shaftW * 0.5) * (1 - (1 - L.shaftTaper) * t);
    };

    const matStone = makeMat('mat_wt_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matStoneDark = makeMat('mat_wt_stone_dark', 'stone_mineral', { color: pal.stoneDark, roughness: 0.86, metalness: 0.03, microKind: 'stone' });
    const matPlaster = makeMat('mat_wt_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.84, metalness: 0.02 });
    const matTimber = makeMat('mat_wt_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matRoof = makeMat('mat_wt_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matGrass = makeMat('mat_wt_grass', 'primary_surface', { color: pal.grass, roughness: 0.86, metalness: 0.02 });
    const matBanner = makeMat('mat_wt_banner', 'cloth_accent', { color: pal.banner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matIron = makeMat('mat_wt_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_wt_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_wt_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.slate_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wt_stone) matByName.mat_wt_stone.color.set(p.stone);
        if (matByName.mat_wt_stone_dark) matByName.mat_wt_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_wt_plaster) matByName.mat_wt_plaster.color.set(p.plaster);
        if (matByName.mat_wt_timber) matByName.mat_wt_timber.color.set(p.timber);
        if (matByName.mat_wt_roof) matByName.mat_wt_roof.color.set(p.roof);
        if (matByName.mat_wt_banner) matByName.mat_wt_banner.color.set(p.banner);
        if (matByName.mat_wt_grass) matByName.mat_wt_grass.color.set(p.grass);
        if (matByName.mat_wt_glow) {
            matByName.mat_wt_glow.color.set(g);
            setDayEmissive(matByName.mat_wt_glow, g, 0.20);
            setNightEmissive(matByName.mat_wt_glow, g, 1.55);
        }
    });

    // 1. Stepped Diorama Plinth & Turf Base
    const plinth = markNamedPart(makeMesh('watchtower_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStoneDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const turf = markNamedPart(makeMesh('watchtower_turf', makeRoundedBox(L.turfW, L.turfH, L.turfD, 0.06 * S, 2, 2.45), matGrass));
    turf.position.set(0, L.plinthH + L.turfH * 0.5 - 0.02 * S, 0);
    animGroup.add(turf);

    // 2. Battered Stone Dado & Tapered Tower Shaft
    const dado = markNamedPart(makeMesh('watchtower_dado', makeRoundedBox(L.dadoW, L.dadoH, L.dadoD, 0.07 * S, 2, 2.45, 0.94), matStoneDark));
    dado.position.set(0, L.groundY + L.dadoH * 0.5 - 0.02 * S, 0);
    animGroup.add(dado);

    const shaft = markNamedPart(makeMesh('watchtower_shaft', makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.08 * S, 2, 2.45, L.shaftTaper), matStone));
    shaft.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(shaft);

    // Staggered Corner Quoins along all 4 edges of the tapered shaft
    const quoinCount = 3 + towerLevels * 2;
    const quoinH = 0.28 * S;
    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, quoinH, 0.22 * S, 0.03 * S, 1, 2.5));
    for (let q = 0; q < quoinCount; q++) {
        const qy = L.shaftBotY + 0.30 * S + (q / Math.max(1, quoinCount - 1)) * (L.shaftH - 0.68 * S);
        const halfW = evalShaftHalf(qy);
        const swap = q % 2 === 1;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const qm = makeMesh(`quoin_${q}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, q % 2 === 0 ? matStoneDark : matStone);
                qm.position.set(sx * (halfW - 0.08 * S), qy, sz * (halfW - 0.08 * S));
                qm.rotation.y = swap ? Math.PI * 0.5 : 0;
                animGroup.add(qm);
            }
        }
    }
    quoinGeo.dispose();

    // 3. Recessed Arched Front Entry Door, Steps & Heraldic Lintel Plaque (+Z)
    const doorW = 1.04 * S;
    const doorH = 1.46 * S;
    const doorD = 0.28 * S;
    const doorCenterZ = L.dadoD * 0.5 + 0.06 * S;
    const doorCenterY = L.groundY + doorH * 0.5 + 0.06 * S;

    const doorFrame = markNamedPart(makeMesh('watchtower_door_frame', makeRecessedPanel(doorW, doorH, doorD, 0.12 * S, 0.14 * S, 0.02 * S), matStoneDark));
    doorFrame.position.set(0, doorCenterY, doorCenterZ);
    animGroup.add(doorFrame);

    const doorLeaf = makeMesh('watchtower_door_leaf', makeRoundedBox(doorW - 0.26 * S, doorH - 0.24 * S, 0.08 * S, 0.02 * S, 1, 2.5), matTimber);
    doorLeaf.position.set(0, doorCenterY, doorCenterZ + 0.02 * S);
    animGroup.add(doorLeaf);

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW - 0.30 * S, 0.07 * S, 0.04 * S, 0.01 * S, 1, 2.5));
    for (const [si, dy] of [[1, 0.32 * S], [2, -0.28 * S]]) {
        const strap = makeMesh(`door_strap_${si}`, strapGeo, matIron);
        strap.position.set(0, doorCenterY + dy, doorCenterZ + 0.065 * S);
        animGroup.add(strap);
    }
    strapGeo.dispose();

    const handleMesh = makeMesh('door_ring_handle', makeRoundedBox(0.11 * S, 0.14 * S, 0.06 * S, 0.02 * S, 1, 2.4), matBrass);
    handleMesh.position.set(0.24 * S, doorCenterY - 0.06 * S, doorCenterZ + 0.08 * S);
    animGroup.add(handleMesh);

    const lintelPlaque = makeMesh('door_lintel_plaque', bakeConvexEdgeHighlight(makeRoundedBox(1.24 * S, 0.36 * S, 0.22 * S, 0.03 * S, 2, 2.5)), matStoneDark);
    lintelPlaque.position.set(0, doorCenterY + doorH * 0.5 + 0.16 * S, doorCenterZ + 0.02 * S);
    animGroup.add(lintelPlaque);

    const heraldryMat = makeCanvasDecal('mat_wt_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.stoneDark, primaryColor: '#E6B84C', accentColor: pal.banner });
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.18 });
    mountSurfaceDecal('watchtower_heraldic_crest', lintelPlaque, heraldryMat, [0.30 * S, 0.30 * S], {
        face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // Two Non-Overlapping Stepped Entry Stones strictly inside turf footprint
    const step1 = makeMesh('entry_step_upper', makeRoundedBox(1.24 * S, 0.12 * S, 0.30 * S, 0.025 * S, 1, 2.5), matStone);
    step1.position.set(0, L.groundY + 0.04 * S, doorCenterZ + 0.22 * S);
    const step2 = makeMesh('entry_step_lower', makeRoundedBox(1.42 * S, 0.08 * S, 0.28 * S, 0.02 * S, 1, 2.5), matStoneDark);
    step2.position.set(0, L.groundY + 0.02 * S, doorCenterZ + 0.48 * S);
    animGroup.add(step1, step2);

    // 4. Recessed Illuminated Windows across all 4 faces and tower levels
    const winFrameGeo = makeRecessedPanel(0.56 * S, 0.80 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.015 * S);
    const winGlassGeo = makeRoundedBox(0.38 * S, 0.62 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.68 * S, 0.08 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    const shaftSlope = Math.atan2(L.shaftW * 0.5 * (1 - L.shaftTaper), L.shaftH);

    for (let lv = 0; lv < towerLevels; lv++) {
        const wy = L.shaftBotY + 1.25 * S + lv * 1.12 * S;
        if (wy > L.galleryBotY - 0.55 * S) continue;
        const halfW = evalShaftHalf(wy);
        const faces = lv === 0
            ? [[0, Math.PI], [Math.PI * 0.5, -Math.PI * 0.5]]
            : [[0, Math.PI], [Math.PI * 0.5, -Math.PI * 0.5]];
        const faceAngles = lv === 0 ? [Math.PI, Math.PI * 0.5, -Math.PI * 0.5] : [0, Math.PI, Math.PI * 0.5, -Math.PI * 0.5];
        for (const [fi, ry] of faceAngles.entries()) {
            const nx = Math.sin(ry);
            const nz = Math.cos(ry);
            const dist = halfW + 0.03 * S;
            const wf = makeMesh(`win_frame_l${lv}_f${fi}`, winFrameGeo, matTimber);
            wf.position.set(nx * dist, wy, nz * dist);
            wf.rotation.set(0, ry, 0);
            wf.rotateX(-shaftSlope);

            const wg = makeMesh(`win_glass_l${lv}_f${fi}`, winGlassGeo, matGlow, false);
            wg.position.set(nx * (dist + 0.025 * S), wy, nz * (dist + 0.025 * S));
            wg.rotation.set(0, ry, 0);
            wg.rotateX(-shaftSlope);

            const ws = makeMesh(`win_sill_l${lv}_f${fi}`, sillGeo, matStoneDark);
            ws.position.set(nx * (dist + 0.04 * S), wy - 0.40 * S, nz * (dist + 0.04 * S));
            ws.rotation.y = ry;
            animGroup.add(wf, wg, ws);
        }
        void faces;
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    sillGeo.dispose();

    // 5. Cantilevered Timber Watch Gallery & Corbel Struts
    const galleryDeck = markNamedPart(makeMesh('watchtower_gallery_deck', makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.05 * S, 2, 2.45), matTimber));
    galleryDeck.position.set(0, L.galleryBotY + L.deckH * 0.5, 0);
    animGroup.add(galleryDeck);

    const corbelBotY = L.galleryBotY - 0.54 * S;
    const corbelHalfWall = evalShaftHalf(corbelBotY);
    const corbelOuter = L.deckW * 0.44;
    const corbelSpread = 0.64 * S;
    for (const [ci, ry] of [0, Math.PI * 0.5, Math.PI, -Math.PI * 0.5].entries()) {
        const cosR = Math.cos(ry), sinR = Math.sin(ry);
        for (const sgn of [-1, 1]) {
            const lxA = sgn * corbelSpread, lzA = corbelHalfWall - 0.04 * S;
            const lxB = sgn * corbelSpread, lzB = corbelOuter;
            const pA = [lxA * cosR + lzA * sinR, corbelBotY, -lxA * sinR + lzA * cosR];
            const pB = [lxB * cosR + lzB * sinR, L.galleryBotY + 0.04 * S, -lxB * sinR + lzB * cosR];
            makeStrutBetween(`gallery_corbel_${ci}_${sgn > 0 ? 'a' : 'b'}`, pA, pB, 0.068 * S, matTimber, { parent: animGroup, embed: 0.04 * S });
        }
    }

    // Gallery Parapet Rails, Balusters & Corner Posts (extended to roof if flared_spire, so zero co-located post Z-fighting)
    const cornerOffset = L.deckW * 0.44;
    const postH = roofStyle === 'flared_spire' ? L.galleryPostH : (L.parapetH + 0.24 * S);
    const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, postH, 0.24 * S, 0.03 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cp = makeMesh(`gallery_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matTimber);
            cp.position.set(sx * cornerOffset, L.deckTopY + postH * 0.5 - 0.03 * S, sz * cornerOffset);
            animGroup.add(cp);
        }
    }
    cornerPostGeo.dispose();

    const railSpan = cornerOffset * 2 - 0.24 * S;
    const topRailGeo = makeRoundedBox(railSpan, 0.12 * S, 0.14 * S, 0.02 * S, 1, 2.5);
    const midWallGeo = makeRoundedBox(railSpan, 0.42 * S, 0.11 * S, 0.02 * S, 1, 2.5);
    const balusterGeo = makeRoundedBox(0.08 * S, L.parapetH - 0.08 * S, 0.08 * S, 0.015 * S, 1, 2.5);
    for (const [ri, ry] of [0, Math.PI * 0.5, Math.PI, -Math.PI * 0.5].entries()) {
        const nx = Math.sin(ry), nz = Math.cos(ry);
        const rail = makeMesh(`gallery_top_rail_${ri}`, topRailGeo, matTimber);
        rail.position.set(nx * cornerOffset, L.deckTopY + L.parapetH - 0.04 * S, nz * cornerOffset);
        rail.rotation.y = ry;

        const wallPanel = makeMesh(`gallery_parapet_panel_${ri}`, midWallGeo, matPlaster);
        wallPanel.position.set(nx * cornerOffset, L.deckTopY + 0.24 * S, nz * cornerOffset);
        wallPanel.rotation.y = ry;
        animGroup.add(rail, wallPanel);

        for (const bOff of [-0.55 * S, 0, 0.55 * S]) {
            const bx = nx * cornerOffset + Math.cos(ry) * bOff;
            const bz = nz * cornerOffset - Math.sin(ry) * bOff;
            const bal = makeMesh(`gallery_baluster_${ri}_${bOff.toFixed(2)}`, balusterGeo, matTimber);
            bal.position.set(bx, L.deckTopY + L.parapetH * 0.48, bz);
            animGroup.add(bal);
        }
    }
    topRailGeo.dispose();
    midWallGeo.dispose();
    balusterGeo.dispose();

    // 6. Roof Structure: Flared Spire vs. Open Battlement Beacon
    let roofMountY = L.deckTopY + 1.05 * S;
    if (roofStyle === 'flared_spire') {
        const roofMesh = markNamedPart(makeMesh('watchtower_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
        roofMesh.position.set(0, L.roofBaseY, 0);
        animGroup.add(roofMesh);

        const ridgeBeam = makeMesh('watchtower_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.20 * S, 0.22 * S, 0.03 * S, 2, 2.5)), matTimber);
        ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.05 * S, 0);
        animGroup.add(ridgeBeam);

        // Matching Gable Walls along X-axis ridge
        const gHalfD = L.deckW * 0.44;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.deckW * 0.44, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const gMesh = makeMesh(`watchtower_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
            gMesh.position.set(sgn * (L.deckW * 0.42), L.roofBaseY, 0);
            animGroup.add(gMesh);
        }
        gableGeo.dispose();

        // Brass Spire Finial (closed watertight lathe)
        const finialGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.14 * S, 0.10 * S], [0.06 * S, 0.20 * S],
            [0.11 * S, 0.34 * S], [0.05 * S, 0.48 * S], [0.02 * S, 0.78 * S], [0, 0.84 * S]
        ], 12);
        const finial = markNamedPart(makeMesh('watchtower_spire_finial', finialGeo, matBrass));
        finial.position.set(0, L.roofBaseY + L.pitchH + 0.12 * S, 0);
        animGroup.add(finial);
        roofMountY = L.roofBaseY + L.pitchH + 0.96 * S;

        // Warm interior watchman lantern seated on gallery deck center
        const watchLanternBase = makeMesh('gallery_watch_brazier_base', makeRoundedBox(0.56 * S, 0.38 * S, 0.56 * S, 0.04 * S, 1, 2.5), matStoneDark);
        watchLanternBase.position.set(0, L.deckTopY + 0.18 * S, 0);
        const watchLanternGlow = makeMesh('gallery_watch_brazier_glow', makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleY: 1.2 }), matGlow, false);
        watchLanternGlow.position.set(0, L.deckTopY + 0.50 * S, 0);
        animGroup.add(watchLanternBase, watchLanternGlow);
    } else {
        // Open Crenelated Stone Battlement & Signal Fire Beacon
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.40 * S, 0.22 * S, 0.03 * S, 1, 2.5));
        for (const [mi, ry] of [0, Math.PI * 0.5, Math.PI, -Math.PI * 0.5].entries()) {
            const nx = Math.sin(ry), nz = Math.cos(ry);
            for (const mOff of [-0.66 * S, 0, 0.66 * S]) {
                const mx = nx * cornerOffset + Math.cos(ry) * mOff;
                const mz = nz * cornerOffset - Math.sin(ry) * mOff;
                const merlon = makeMesh(`battlement_merlon_${mi}_${mOff.toFixed(2)}`, merlonGeo, matStone);
                merlon.position.set(mx, L.deckTopY + L.parapetH + 0.16 * S, mz);
                merlon.rotation.y = ry;
                animGroup.add(merlon);
            }
        }
        merlonGeo.dispose();

        const beaconPlinth = markNamedPart(makeMesh('beacon_stone_plinth', makeRoundedBox(1.10 * S, 0.38 * S, 1.10 * S, 0.05 * S, 2, 2.4), matStoneDark));
        beaconPlinth.position.set(0, L.deckTopY + 0.18 * S, 0);
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.34 * S, 0], [0.24 * S, 0.14 * S], [0.48 * S, 0.36 * S],
            [0.52 * S, 0.44 * S], [0.42 * S, 0.44 * S], [0.36 * S, 0.24 * S], [0, 0.22 * S]
        ], 12);
        const beaconBowl = markNamedPart(makeMesh('beacon_iron_bowl', bowlGeo, matIron));
        beaconBowl.position.set(0, L.deckTopY + 0.34 * S, 0);
        const beaconEmber = makeMesh('beacon_ember_core', makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleY: 1.15 }), matGlow, false);
        beaconEmber.position.set(0, L.deckTopY + 0.72 * S, 0);
        animGroup.add(beaconPlinth, beaconBowl, beaconEmber);
        roofMountY = L.deckTopY + 1.12 * S;
    }

    // 7. Hero Asymmetric Accents: Skinned Banner, Hanging Iron Lantern & Supply Corner
    if (hasBannerAndLantern) {
        // Skinned Heraldic Banner mounted off +X gallery post
        const flagPoleX = cornerOffset + 0.08 * S;
        const flagPoleZ = cornerOffset - 0.04 * S;
        const poleTopY = L.deckTopY + 1.08 * S;
        makeStrutBetween('banner_pole_mast', [flagPoleX, L.deckTopY + 0.16 * S, flagPoleZ], [flagPoleX + 0.56 * S, poleTopY, flagPoleZ], 0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('banner_crossbar', [flagPoleX + 0.22 * S, poleTopY - 0.18 * S, flagPoleZ], [flagPoleX + 0.86 * S, poleTopY - 0.18 * S, flagPoleZ], 0.024 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

        const bannerW = 0.56 * S;
        const bannerH = 1.16 * S;
        const bannerGeo = makeSubdividedSheet(bannerW, bannerH, 0.024 * S, {
            segX: 5, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: 0.07 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: false
        });
        const flagRig = bindAutoSkinByAxis('watchtower_heraldic_banner', bannerGeo, matBanner, {
            boneCount: 3, bonePrefix: 'flag_', axis: 'y', invert: true, pinRoot: true, parent: animGroup
        });
        flagRig.mesh.receiveShadow = false;
        flagRig.group.position.set(flagPoleX + 0.54 * S, poleTopY - 0.18 * S - bannerH, flagPoleZ);

        // Hanging Iron Watch Lantern on -X front gallery corner
        const lanX = -(cornerOffset + 0.04 * S);
        const lanZ = cornerOffset;
        const lanArmY = L.deckTopY + 0.92 * S;
        makeStrutBetween('lantern_bracket_arm', [lanX + 0.08 * S, lanArmY, lanZ], [lanX - 0.44 * S, lanArmY, lanZ], 0.026 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('lantern_bracket_brace', [lanX + 0.08 * S, lanArmY - 0.34 * S, lanZ], [lanX - 0.30 * S, lanArmY, lanZ], 0.020 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('lantern_chain', [lanX - 0.40 * S, lanArmY, lanZ], [lanX - 0.40 * S, lanArmY - 0.20 * S, lanZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const lanCap = makeMesh('hanging_lantern_cap', makeRoundedBox(0.26 * S, 0.09 * S, 0.26 * S, 0.02 * S, 1, 2.5, 0.65), matIron);
        lanCap.position.set(lanX - 0.40 * S, lanArmY - 0.22 * S, lanZ);
        const lanCore = makeMesh('hanging_lantern_core', makeRoundedBox(0.18 * S, 0.24 * S, 0.18 * S, 0.025 * S, 1, 2.4), matGlow, false);
        lanCore.position.set(lanX - 0.40 * S, lanArmY - 0.37 * S, lanZ);
        const lanBot = makeMesh('hanging_lantern_base', makeRoundedBox(0.24 * S, 0.07 * S, 0.24 * S, 0.02 * S, 1, 2.5), matIron);
        lanBot.position.set(lanX - 0.40 * S, lanArmY - 0.50 * S, lanZ);
        animGroup.add(lanCap, lanCore, lanBot);

        // Asymmetric Supply Barrel & Crate on -X Plinth Corner (clamped strictly inside turf bounds)
        const supplyX = -(L.dadoW * 0.5 + 0.34 * S);
        const supplyZ = 0.34 * S;
        const barrelGeo = makeLatheProfile([
            [0, 0], [0.21 * S, 0], [0.25 * S, 0.18 * S], [0.26 * S, 0.34 * S],
            [0.24 * S, 0.50 * S], [0.20 * S, 0.62 * S], [0, 0.62 * S]
        ], 12);
        const barrel = markNamedPart(makeMesh('supply_barrel', barrelGeo, matTimber));
        barrel.position.set(supplyX, L.groundY - 0.01 * S, supplyZ);
        const crate = makeMesh('supply_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.42 * S, 0.46 * S, 0.03 * S, 1, 2.5)), matTimber);
        crate.position.set(supplyX + 0.04 * S, L.groundY + 0.20 * S, supplyZ - 0.54 * S);
        crate.rotation.y = 0.18 + (rand() - 0.5) * 0.08;
        animGroup.add(barrel, crate);
    }

    // 8. Grounded Vinyl Cloud-Puff Shrubs & Stepping Stones (clamped strictly inside turf)
    const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.24, scaleY: 0.80, scaleZ: 1.12 });
    const bushSpots = [
        [1.38 * S, 1.32 * S, 1.0],
        [1.52 * S, -1.24 * S, 0.88],
        [-1.42 * S, -1.36 * S, 0.94]
    ];
    for (const [bi, [bx, bz, bs]] of bushSpots.entries()) {
        const bush = makeMesh(`diorama_bush_${bi + 1}`, bushGeo, matGrass);
        bush.position.set(bx, L.groundY + 0.15 * S * bs, bz);
        bush.scale.setScalar(bs);
        bush.rotation.y = (rand() - 0.5) * 0.4;
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 9. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.groundY, doorCenterZ + 0.56 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mount_point_1', animGroup, [0, L.deckTopY + L.parapetH, cornerOffset + 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'weapon_ranged'] });

    addAutoCollider([plinth, turf, dado], { name: 'col_watchtower_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaft], { name: 'col_watchtower_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([galleryDeck], { name: 'col_watchtower_gallery', type: 'box', parentNode: animGroup, layer: 'architecture' });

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