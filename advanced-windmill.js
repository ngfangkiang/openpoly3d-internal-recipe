// Asset: advanced_windmill | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'advanced_windmill',
    name: 'Advanced Windmill',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'rotary_blades', 'night_windows', 'equippable_sockets'],
    sceneTags: ['windmill', 'mill', 'building', 'medieval', 'rotary', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'stone_oak', options: ['stone_oak', 'royal_slate', 'gilded_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 5.6, min: 4.8, max: 6.4, step: 0.4 },
        sailSpan: { type: 'number', group: 'proportion', default: 3.1, min: 2.5, max: 3.7, step: 0.3 },
        hasCraneAndAnnex: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Stone Oak Mill', values: { colorway: 'stone_oak', accentColor: '', towerHeight: 5.6, sailSpan: 3.1, hasCraneAndAnnex: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Mill', values: { colorway: 'stone_oak', accentColor: '', towerHeight: 4.8, sailSpan: 2.5, hasCraneAndAnnex: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Royal Mill', values: { colorway: 'royal_slate', accentColor: '', towerHeight: 6.4, sailSpan: 3.7, hasCraneAndAnnex: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Mill', values: { colorway: 'gilded_amber', accentColor: '#FF9E2C', towerHeight: 5.2, sailSpan: 3.1, hasCraneAndAnnex: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Tower Mill', values: { colorway: 'royal_slate', accentColor: '#00E5FF', towerHeight: 6.0, sailSpan: 3.4, hasCraneAndAnnex: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medieval_grain_barn', 'wooden_waterwheel_mill', 'medieval_flour_cart', 'medieval_stone_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeCogPoints, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, attachCenteredSpinMesh, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['stone_oak', 'royal_slate', 'gilded_amber'], 'stone_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 4.8, 6.4, 5.6);
    const sailSpan = clamp(options.sailSpan, 2.5, 3.7, 3.1);
    const hasCraneAndAnnex = options.hasCraneAndAnnex !== undefined ? Boolean(options.hasCraneAndAnnex) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, sailSpan, hasCraneAndAnnex, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        stone_oak: { plaster: '#EFE5D4', stone: '#767F8B', timber: '#7A4F2B', roof: '#3D526B', sail: '#F7EFE0', brass: '#D4A24C', glow: '#FF9E2C' },
        royal_slate: { plaster: '#E8ECF2', stone: '#616B7A', timber: '#583B28', roof: '#2E4C7D', sail: '#EEF3FA', brass: '#C8A858', glow: '#FFAE38' },
        gilded_amber: { plaster: '#F3E7CE', stone: '#80766A', timber: '#694022', roof: '#8A3B36', sail: '#FFF5DC', brass: '#E0AE48', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.stone_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const towerH = towerHeight * S;
    const plinthH = 0.28 * S;
    const towerBaseY = plinthH - 0.03 * S;
    const capBaseY = towerBaseY + towerH - 0.06 * S;
    const galleryY = towerBaseY + towerH * 0.34;
    const rTowerBot = 1.66 * S;
    const rTowerTop = 1.18 * S;
    const rCap = 1.38 * S;

    const L = strictLayout({
        S,
        plinthH,
        rPlinth: 2.75 * S,
        towerBaseY,
        towerH,
        rTowerBot,
        rTowerMid: 1.40 * S,
        rTowerTop,
        galleryY,
        rGallery: 1.92 * S,
        railH: 0.54 * S,
        capBaseY,
        capH: 1.68 * S,
        rCap,
        rotorLocalY: 0.62 * S,
        rotorLocalZ: rCap + 0.56 * S,
        sailSpanLen: sailSpan * S,
        rHub: 0.30 * S,
        rFantail: 0.68 * S,
        fantailZ: -(rCap + 0.96 * S),
        fantailY: 0.72 * S,
        hasCraneAndAnnex: hasCraneAndAnnex ? 1 : 0
    });

    const matPlaster = makeMat('mat_mill_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.85, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_mill_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matTimber = makeMat('mat_mill_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.03
    });
    const matRoof = makeMat('mat_mill_roof', 'secondary_trim', {
        color: pal.roof, roughness: 0.56, metalness: 0.08, microKind: 'roof_tiles'
    });
    const matSail = makeMat('mat_mill_sail', 'cloth_accent', {
        color: pal.sail, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_mill_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_mill_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.85
    });
    const matGrass = makeMat('mat_mill_foliage', 'primary_surface', {
        color: '#56A846', roughness: 0.82, metalness: 0.02
    });
    const matBurlap = makeMat('mat_mill_burlap', 'cloth_accent', {
        color: '#C7A97B', roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
    });
    const matGlow = makeMat('mat_mill_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.stone_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mill_plaster) matByName.mat_mill_plaster.color.set(p.plaster);
        if (matByName.mat_mill_stone) matByName.mat_mill_stone.color.set(p.stone);
        if (matByName.mat_mill_timber) matByName.mat_mill_timber.color.set(p.timber);
        if (matByName.mat_mill_roof) matByName.mat_mill_roof.color.set(p.roof);
        if (matByName.mat_mill_sail) matByName.mat_mill_sail.color.set(p.sail);
        if (matByName.mat_mill_brass) matByName.mat_mill_brass.color.set(p.brass);
        if (matByName.mat_mill_glow) {
            matByName.mat_mill_glow.color.set(g);
            setDayEmissive(matByName.mat_mill_glow, g, 0.20);
            setNightEmissive(matByName.mat_mill_glow, g, 1.50);
        }
    });

    const towerSegs = lodSeg(12, 8);
    const plinthGeo = makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth, L.plinthH * 0.65],
        [L.rPlinth - 0.10 * S, L.plinthH], [0, L.plinthH]
    ], towerSegs);
    const plinthMesh = markNamedPart(makeMesh('windmill_plinth', plinthGeo, matStone));
    animGroup.add(plinthMesh);

    const plinthGrassGeo = makeLatheProfile([
        [0, 0], [L.rPlinth - 0.18 * S, 0], [L.rPlinth - 0.24 * S, 0.06 * S], [0, 0.06 * S]
    ], towerSegs);
    const plinthGrass = makeMesh('windmill_plinth_turf', plinthGrassGeo, matGrass);
    plinthGrass.position.y = L.plinthH - 0.01 * S;
    animGroup.add(plinthGrass);

    const dadoH = L.towerH * 0.28;
    const dadoGeo = makeLatheProfile([
        [0, 0], [L.rTowerBot + 0.10 * S, 0], [L.rTowerBot + 0.06 * S, dadoH * 0.85],
        [L.rTowerBot - 0.04 * S, dadoH], [0, dadoH]
    ], towerSegs);
    const dadoMesh = markNamedPart(makeMesh('windmill_stone_dado', dadoGeo, matStone));
    dadoMesh.position.y = L.towerBaseY;
    animGroup.add(dadoMesh);

    const towerGeo = makeLatheProfile([
        [0, 0],
        [L.rTowerBot, 0],
        [L.rTowerMid, L.towerH * 0.52],
        [L.rTowerTop, L.towerH],
        [0, L.towerH]
    ], towerSegs);
    const towerMesh = markNamedPart(makeMesh('windmill_tower_body', towerGeo, matPlaster));
    towerMesh.position.y = L.towerBaseY;
    animGroup.add(towerMesh);

    const evalTowerRadiusAt = (yVal) => {
        const t = Math.max(0, Math.min(1, (yVal - L.towerBaseY) / L.towerH));
        if (t <= 0.52) {
            const u = t / 0.52;
            return L.rTowerBot + (L.rTowerMid - L.rTowerBot) * u;
        }
        const u = (t - 0.52) / 0.48;
        return L.rTowerMid + (L.rTowerTop - L.rTowerMid) * u;
    };

    const collarGeo = makeLatheProfile([
        [0, 0], [L.rTowerTop + 0.14 * S, 0], [L.rTowerTop + 0.18 * S, 0.10 * S],
        [L.rTowerTop + 0.14 * S, 0.22 * S], [0, 0.22 * S]
    ], towerSegs);
    const trackCollar = markNamedPart(makeMesh('windmill_yaw_track', collarGeo, matBrass));
    trackCollar.position.y = L.capBaseY - 0.16 * S;
    animGroup.add(trackCollar);

    const bandYList = [L.towerBaseY + dadoH + 0.04 * S, L.towerBaseY + L.towerH * 0.68];
    bandYList.forEach((by, bi) => {
        const rb = evalTowerRadiusAt(by) + 0.05 * S;
        const pts = [];
        for (let k = 0; k < 12; k++) {
            const ang = (k / 12) * Math.PI * 2;
            pts.push([Math.cos(ang) * rb, by, Math.sin(ang) * rb]);
        }
        const bandMesh = makeMesh(`tower_timber_band_${bi + 1}`, makeTaperedTube(pts, 0.065 * S, 24, 6, { closed: true, profile: 'rect' }), matTimber);
        animGroup.add(bandMesh);
    });

    const buttressCount = 6;
    for (let i = 0; i < buttressCount; i++) {
        const ang = (i / buttressCount) * Math.PI * 2 + Math.PI / 6;
        const rBot = L.rTowerBot + 0.05 * S;
        const rTop = evalTowerRadiusAt(L.galleryY) + 0.02 * S;
        makeStrutBetween(
            `tower_buttress_${i + 1}`,
            [Math.cos(ang) * rBot, L.towerBaseY + 0.05 * S, Math.sin(ang) * rBot],
            [Math.cos(ang) * rTop, L.galleryY - 0.06 * S, Math.sin(ang) * rTop],
            [0.09 * S, 0.07 * S],
            matTimber,
            { parent: animGroup, embed: 0.04 * S }
        );
    }

    const deckGeo = makeLatheProfile([
        [0, 0], [L.rGallery, 0], [L.rGallery, 0.12 * S], [L.rGallery - 0.05 * S, 0.16 * S], [0, 0.16 * S]
    ], towerSegs);
    const galleryDeck = markNamedPart(makeMesh('windmill_gallery_deck', deckGeo, matTimber));
    galleryDeck.position.y = L.galleryY;
    animGroup.add(galleryDeck);

    const rPost = L.rGallery - 0.10 * S;
    const postCount = 8;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, L.railH, 0.09 * S, 0.015 * S, 1, 2.5));
    const railPtsTop = [];
    const railPtsLow = [];
    for (let i = 0; i < postCount; i++) {
        const ang = (i / postCount) * Math.PI * 2 + Math.PI / 8;
        const px = Math.cos(ang) * rPost;
        const pz = Math.sin(ang) * rPost;
        const post = makeMesh(`gallery_post_${i + 1}`, postGeo, matTimber);
        post.position.set(px, L.galleryY + 0.14 * S + L.railH * 0.5, pz);
        post.rotation.y = -ang;
        animGroup.add(post);

        const rWallCorbel = evalTowerRadiusAt(L.galleryY - 0.42 * S) - 0.04 * S;
        makeStrutBetween(
            `gallery_corbel_${i + 1}`,
            [Math.cos(ang) * rWallCorbel, L.galleryY - 0.42 * S, Math.sin(ang) * rWallCorbel],
            [Math.cos(ang) * (L.rGallery - 0.12 * S), L.galleryY + 0.04 * S, Math.sin(ang) * (L.rGallery - 0.12 * S)],
            0.055 * S,
            matTimber,
            { parent: animGroup, embed: 0.03 * S }
        );

        railPtsTop.push([px, L.galleryY + 0.14 * S + L.railH - 0.03 * S, pz]);
        railPtsLow.push([px, L.galleryY + 0.14 * S + L.railH * 0.42, pz]);
    }
    postGeo.dispose();

    const topRail = makeMesh('gallery_handrail_top', makeTaperedTube(railPtsTop, 0.042 * S, 24, 6, { closed: true, profile: 'rect' }), matTimber);
    const lowRail = makeMesh('gallery_handrail_low', makeTaperedTube(railPtsLow, 0.028 * S, 24, 6, { closed: true }), matIron);
    animGroup.add(topRail, lowRail);

    const doorFrame = markNamedPart(makeMesh('windmill_front_door', makeRecessedPanel(1.06 * S, 1.66 * S, 0.30 * S, 0.11 * S, 0.19 * S, 0.02 * S), matTimber));
    doorFrame.position.set(0, L.towerBaseY + 0.85 * S, L.rTowerBot - 0.02 * S);
    animGroup.add(doorFrame);

    const doorCanopy = makeMesh('windmill_door_canopy', makeRoundedBox(1.42 * S, 0.12 * S, 0.62 * S, 0.03 * S, 2, 2.4), matRoof);
    doorCanopy.position.set(0, L.towerBaseY + 1.82 * S, L.rTowerBot + 0.20 * S);
    doorCanopy.rotation.x = 0.24;
    animGroup.add(doorCanopy);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `door_brace_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.52 * S, L.towerBaseY + 1.38 * S, L.rTowerBot - 0.04 * S],
            [sgn * 0.52 * S, L.towerBaseY + 1.74 * S, L.rTowerBot + 0.44 * S],
            0.038 * S,
            matTimber,
            { parent: animGroup, embed: 0.03 * S }
        );
    }

    const step1 = makeMesh('entry_step_1', makeRoundedBox(1.36 * S, 0.14 * S, 0.46 * S, 0.03 * S, 2, 2.5), matStone);
    step1.position.set(0, L.plinthH + 0.05 * S, L.rTowerBot + 0.26 * S);
    animGroup.add(step1);

    const lanternBracketZ = L.rTowerBot + 0.26 * S;
    makeStrutBetween('entry_lantern_arm', [0.68 * S, L.towerBaseY + 1.54 * S, L.rTowerBot - 0.06 * S], [0.68 * S, L.towerBaseY + 1.54 * S, lanternBracketZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    const lanternCap = makeMesh('entry_lantern_cap', makeLatheProfile([[0, 0], [0.13 * S, 0], [0.05 * S, 0.12 * S], [0, 0.14 * S]], 8), matIron);
    lanternCap.position.set(0.68 * S, L.towerBaseY + 1.40 * S, lanternBracketZ);
    const lanternCore = makeMesh('entry_lantern_glow', makeRoundedBox(0.14 * S, 0.20 * S, 0.14 * S, 0.03 * S, 1, 2.5), matGlow, false);
    lanternCore.position.set(0.68 * S, L.towerBaseY + 1.30 * S, lanternBracketZ);
    animGroup.add(lanternCap, lanternCore);

    const heraldryMat = makeCanvasDecal('mat_mill_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.timber, primaryColor: '#E6B84C', accentColor: pal.roof
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('mill_lintel_crest', doorFrame, heraldryMat, [0.42 * S, 0.42 * S], {
        face: '+z', offsetUV: [0, 0.52 * S], surfaceOffset: 0.012 * S, parent: animGroup
    });

    const winFrameGeo = makeRecessedPanel(0.68 * S, 0.80 * S, 0.22 * S, 0.075 * S, 0.12 * S, 0.015 * S);
    const winGlassGeo = makeRoundedBox(0.50 * S, 0.62 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winSillGeo = makeRoundedBox(0.80 * S, 0.08 * S, 0.26 * S, 0.02 * S, 1, 2.5);
    const winSpecs = [
        { id: 1, y: L.towerBaseY + L.towerH * 0.56, ang: 0 },
        { id: 2, y: L.towerBaseY + L.towerH * 0.56, ang: Math.PI },
        { id: 3, y: L.towerBaseY + L.towerH * 0.78, ang: Math.PI * 0.5 },
        { id: 4, y: L.towerBaseY + L.towerH * 0.78, ang: -Math.PI * 0.5 },
        { id: 5, y: L.towerBaseY + L.towerH * 0.22, ang: Math.PI }
    ];
    for (const ws of winSpecs) {
        const rw = evalTowerRadiusAt(ws.y) + 0.01 * S;
        const wx = Math.sin(ws.ang) * rw;
        const wz = Math.cos(ws.ang) * rw;
        const wf = makeMesh(`mill_win_frame_${ws.id}`, winFrameGeo, matTimber);
        wf.position.set(wx, ws.y, wz);
        wf.rotation.y = ws.ang;
        const wg = makeMesh(`mill_win_glass_${ws.id}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ws.ang) * 0.03 * S, ws.y, wz + Math.cos(ws.ang) * 0.03 * S);
        wg.rotation.y = ws.ang;
        const sill = makeMesh(`mill_win_sill_${ws.id}`, winSillGeo, matStone);
        sill.position.set(wx + Math.sin(ws.ang) * 0.04 * S, ws.y - 0.40 * S, wz + Math.cos(ws.ang) * 0.04 * S);
        sill.rotation.y = ws.ang;
        animGroup.add(wf, wg, sill);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winSillGeo.dispose();

    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.15 });
    for (const [bi, bx, bz] of [
        [1, -1.25 * S, 1.55 * S],
        [2, 1.28 * S, 1.52 * S],
        [3, -1.55 * S, -1.15 * S]
    ]) {
        const bush = makeMesh(`mill_bush_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, L.plinthH + 0.16 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    if (hasCraneAndAnnex) {
        const annexW = 1.48 * S;
        const annexH = 1.62 * S;
        const annexD = 1.42 * S;
        const annexX = L.rTowerBot + 0.36 * S;
        const annexZ = -0.18 * S;
        const annexBody = markNamedPart(makeMesh('mill_grain_annex', makeRoundedBox(annexW, annexH, annexD, 0.05 * S, 2, 2.45, 0.94), matPlaster));
        annexBody.position.set(annexX, L.towerBaseY + annexH * 0.5, annexZ);
        animGroup.add(annexBody);

        const annexRoof = makeMesh('mill_annex_roof', makeRoundedBox(annexW + 0.28 * S, 0.16 * S, annexD + 0.30 * S, 0.04 * S, 2, 2.4), matRoof);
        annexRoof.position.set(annexX + 0.08 * S, L.towerBaseY + annexH + 0.06 * S, annexZ);
        annexRoof.rotation.z = -0.26;
        animGroup.add(annexRoof);

        const sackGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 0.95, scaleY: 1.25, scaleZ: 0.85 });
        for (const [si, sx, sy, sz] of [
            [1, annexX + 0.18 * S, L.plinthH + 0.26 * S, annexZ + annexD * 0.5 + 0.24 * S],
            [2, annexX - 0.20 * S, L.plinthH + 0.24 * S, annexZ + annexD * 0.5 + 0.26 * S]
        ]) {
            const sack = makeMesh(`flour_sack_${si}`, sackGeo, matBurlap);
            sack.position.set(sx, sy, sz);
            sack.rotation.z = si === 1 ? 0.08 : -0.12;
            animGroup.add(sack);
        }

        const craneY = L.capBaseY - 0.58 * S;
        const rWallCrane = evalTowerRadiusAt(craneY) - 0.06 * S;
        const craneTipX = -(rWallCrane + 0.96 * S);
        makeStrutBetween('hoist_crane_boom', [-rWallCrane, craneY, 0], [craneTipX, craneY + 0.12 * S, 0], 0.065 * S, matTimber, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('hoist_crane_brace', [-rWallCrane, craneY - 0.62 * S, 0], [craneTipX + 0.22 * S, craneY + 0.08 * S, 0], 0.045 * S, matTimber, { parent: animGroup, embed: 0.03 * S });

        const pulley = markNamedPart(makeMesh('hoist_pulley_wheel', makeBeveledExtrude(makeCogPoints(10, 0.14 * S, 0.11 * S, 0.5), 0.06 * S, 0.01 * S, { axis: 'z' }), matBrass));
        pulley.position.set(craneTipX + 0.08 * S, craneY + 0.02 * S, 0);
        animGroup.add(pulley);

        const hangSackY = craneY - 1.15 * S;
        makeStrutBetween('hoist_rope', [craneTipX + 0.08 * S, craneY - 0.06 * S, 0], [craneTipX + 0.08 * S, hangSackY + 0.22 * S, 0], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const hangSack = makeMesh('hoist_hanging_sack', sackGeo, matBurlap);
        hangSack.position.set(craneTipX + 0.08 * S, hangSackY, 0);
        animGroup.add(hangSack);
        sackGeo.dispose();
    }

    const turretYawPivot = mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.capBaseY, 0], {
        role: 'cap_yaw',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    });

    const capDomeGeo = makeLatheProfile([
        [0, 0],
        [L.rCap + 0.06 * S, 0],
        [L.rCap, L.capH * 0.22],
        [L.rCap * 0.86, L.capH * 0.58],
        [L.rCap * 0.42, L.capH * 0.88],
        [0.14 * S, L.capH],
        [0, L.capH]
    ], towerSegs);
    const capDome = markNamedPart(makeMesh('windmill_cap_dome', capDomeGeo, matRoof));
    turretYawPivot.add(capDome);

    const capRim = makeMesh('windmill_cap_rim', makeLatheProfile([
        [0, -0.04 * S], [L.rCap + 0.12 * S, -0.04 * S], [L.rCap + 0.12 * S, 0.10 * S], [0, 0.10 * S]
    ], towerSegs), matTimber);
    turretYawPivot.add(capRim);

    const finialGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.08 * S, 0.18 * S], [0.12 * S, 0.30 * S],
        [0.04 * S, 0.46 * S], [0, 0.56 * S]
    ], 10);
    const finial = markNamedPart(makeMesh('windmill_cap_finial', finialGeo, matBrass));
    finial.position.y = L.capH - 0.04 * S;
    turretYawPivot.add(finial);

    const dormer = makeMesh('windmill_shaft_dormer', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.78 * S, 0.92 * S, 0.06 * S, 2, 2.4)), matTimber);
    dormer.position.set(0, L.rotorLocalY, L.rCap * 0.72);
    turretYawPivot.add(dormer);

    const dormerRoof = makeMesh('windmill_dormer_roof', makeRoundedBox(0.96 * S, 0.14 * S, 1.02 * S, 0.03 * S, 2, 2.4), matRoof);
    dormerRoof.position.set(0, L.rotorLocalY + 0.42 * S, L.rCap * 0.74);
    dormerRoof.rotation.x = 0.14;
    turretYawPivot.add(dormerRoof);

    const shaftCollar = makeMesh('windmill_shaft_collar', makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.30 * S, 0.22 * S], [0.22 * S, 0.55 * S], [0, 0.55 * S]
    ], 12), matBrass);
    shaftCollar.rotation.x = Math.PI * 0.5;
    shaftCollar.position.set(0, L.rotorLocalY, L.rCap * 0.96);
    turretYawPivot.add(shaftCollar);

    const rotorPivot = mountPivotAtLocal('rotor_pivot', turretYawPivot, [0, L.rotorLocalY, L.rotorLocalZ], {
        role: 'windmill_rotor',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'z' }
    });

    const hubGeo = makeLatheProfile([
        [0, -0.22 * S], [L.rHub, -0.22 * S], [L.rHub * 1.06, 0.06 * S],
        [L.rHub * 0.72, 0.34 * S], [0.06 * S, 0.50 * S], [0, 0.54 * S]
    ], 12);
    const hubMesh = markNamedPart(makeMesh('rotor_hub_cone', hubGeo, matBrass));
    hubMesh.rotation.x = Math.PI * 0.5;
    attachCenteredSpinMesh(rotorPivot, hubMesh, 'z', { autoRecenter: false });

    const hubRing = makeMesh('rotor_hub_flange', makeBeveledExtrude(makeCogPoints(12, L.rHub * 1.18, L.rHub * 0.98, 0.55), 0.10 * S, 0.015 * S, { axis: 'z' }), matIron);
    hubRing.position.z = -0.06 * S;
    rotorPivot.add(hubRing);

    const compassMat = makeCanvasDecal('mat_rotor_compass', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: '#2B323D', primaryColor: '#E6B84C', accentColor: '#F7EFE0'
        });
    }, { width: 512, height: 512, roughness: 0.28, metalness: 0.42, clipCircle: true });
    mountSurfaceDecal('rotor_hub_medallion', hubRing, compassMat, [L.rHub * 1.45, L.rHub * 1.45], {
        face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: rotorPivot
    });

    const sparLen = L.sailSpanLen;
    const sailStart = 0.62 * S;
    const sailLen = sparLen - sailStart - 0.08 * S;
    const sailW = 0.68 * S;

    const sparGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, sparLen, 0.11 * S, 0.02 * S, 1, 2.5));
    const clampGeo = makeRoundedBox(0.15 * S, 0.14 * S, 0.15 * S, 0.02 * S, 1, 2.5);
    const clothGeo = makeSubdividedSheet(sailW, sailLen, 0.028 * S, {
        segX: 4, segY: 6, topWidthRatio: 1.06, bottomWidthRatio: 0.88,
        curveZ: -0.07 * S, pleatAmp: 0.012 * S, pleatCount: 4, centered: true
    });
    const ribGeo = makeRoundedBox(sailW + 0.06 * S, 0.045 * S, 0.055 * S, 0.01 * S, 1, 2.5);
    const edgeBeamGeo = makeRoundedBox(0.05 * S, sailLen, 0.055 * S, 0.01 * S, 1, 2.5);

    for (let b = 0; b < 4; b++) {
        const ang = b * Math.PI * 0.5;
        const bladeGrp = new THREE.Group();
        bladeGrp.name = `rotor_blade_${b + 1}`;
        bladeGrp.rotation.z = ang;

        const spar = makeMesh(`blade_spar_${b + 1}`, sparGeo, matTimber);
        spar.position.set(0, sparLen * 0.5, 0);
        bladeGrp.add(spar);

        const clampBand = makeMesh(`blade_clamp_${b + 1}`, clampGeo, matIron);
        clampBand.position.set(0, sailStart * 0.65, 0);
        bladeGrp.add(clampBand);

        const sailFrame = new THREE.Group();
        sailFrame.position.set(sailW * 0.5 + 0.03 * S, sailStart + sailLen * 0.5, -0.02 * S);
        sailFrame.rotation.y = 0.18;

        const cloth = makeMesh(`blade_sail_cloth_${b + 1}`, clothGeo, matSail);
        sailFrame.add(cloth);

        const outerBeam = makeMesh(`blade_outer_rail_${b + 1}`, edgeBeamGeo, matTimber);
        outerBeam.position.set(sailW * 0.48, 0, -0.01 * S);
        sailFrame.add(outerBeam);

        for (let r = 0; r < 4; r++) {
            const ry = -sailLen * 0.44 + (r / 3) * sailLen * 0.88;
            const rib = makeMesh(`blade_rib_${b + 1}_${r + 1}`, ribGeo, matTimber);
            rib.position.set(0, ry, -0.02 * S);
            sailFrame.add(rib);
        }

        bladeGrp.add(sailFrame);

        makeStrutBetween(
            `blade_stay_rod_${b + 1}`,
            [0, 0.06 * S, 0.42 * S],
            [0, sailStart + sailLen * 0.42, 0.03 * S],
            0.022 * S,
            matBrass,
            { parent: bladeGrp, embed: 0.02 * S }
        );

        rotorPivot.add(bladeGrp);
    }
    sparGeo.dispose();
    clampGeo.dispose();
    clothGeo.dispose();
    ribGeo.dispose();
    edgeBeamGeo.dispose();

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `fantail_boom_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.32 * S, L.fantailY - 0.10 * S, -L.rCap * 0.72],
            [sgn * 0.14 * S, L.fantailY, L.fantailZ + 0.04 * S],
            0.055 * S,
            matTimber,
            { parent: turretYawPivot, embed: 0.04 * S }
        );
    }

    const gearPivot = mountPivotAtLocal('gear_pivot', turretYawPivot, [0, L.fantailY, L.fantailZ], {
        role: 'fantail_vane',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 22, spinAxis: 'x' }
    });

    const tailHub = markNamedPart(makeMesh('fantail_hub', makeBeveledExtrude(makeCogPoints(10, 0.16 * S, 0.12 * S, 0.5), 0.10 * S, 0.015 * S, { axis: 'x' }), matBrass));
    attachCenteredSpinMesh(gearPivot, tailHub, 'x', { autoRecenter: false });

    const vaneGeo = makeRoundedBox(0.03 * S, L.rFantail * 0.76, 0.16 * S, 0.008 * S, 1, 2.5);
    for (let v = 0; v < 6; v++) {
        const vang = (v / 6) * Math.PI * 2;
        const vaneGrp = new THREE.Group();
        vaneGrp.rotation.x = vang;
        const vane = makeMesh(`fantail_vane_${v + 1}`, vaneGeo, matSail);
        vane.position.set(0, L.rFantail * 0.56, 0);
        vane.rotation.y = 0.28;
        vaneGrp.add(vane);
        gearPivot.add(vaneGrp);
    }
    vaneGeo.dispose();

    addSocket('front_entry', animGroup, [0, L.plinthH, L.rTowerBot + 0.42 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', turretYawPivot, [0, L.capH + 0.52 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.rTowerBot * 0.68, L.towerBaseY + 1.50 * S, L.rTowerBot * 0.68], [0, Math.PI * 0.25, 0], { accepts: ['prop_small'] });

    addAutoCollider([plinthMesh, dadoMesh, towerMesh, galleryDeck], { name: 'col_mill_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([capDome, dormer], { name: 'col_mill_cap', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_mill_rotor', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });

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