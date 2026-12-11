// Asset: tribal_hut | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Style: vinyl_chibi
// Features: Tiered conical palm-thatch roof, bamboo rib walls, recessed porch, carved totem, fire brazier & 512px tribal crest

export const meta = {
    id: 'tribal_hut',
    name: 'Tribal Hut',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'hut', 'tribal', 'tropical', 'village', 'thatch', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sun_thatch', options: ['sun_thatch', 'crimson_chief', 'jade_lagoon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hutRadius: { type: 'number', group: 'proportion', default: 1.85, min: 1.55, max: 2.15, step: 0.15 },
        roofStyle: { type: 'select', group: 'structure', default: 'tiered_thatch', options: ['tiered_thatch', 'tall_spire'] },
        hasTotemAndBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sun Thatch Hut',
            values: { colorway: 'sun_thatch', accentColor: '', hutRadius: 1.85, roofStyle: 'tiered_thatch', hasTotemAndBrazier: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Outpost',
            values: { colorway: 'sun_thatch', accentColor: '', hutRadius: 1.55, roofStyle: 'tiered_thatch', hasTotemAndBrazier: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Chief Spire Lodge',
            values: { colorway: 'crimson_chief', accentColor: '', hutRadius: 2.15, roofStyle: 'tall_spire', hasTotemAndBrazier: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Torchlit Sanctuary',
            values: { colorway: 'jade_lagoon', accentColor: '#FF9E2C', hutRadius: 2.0, roofStyle: 'tiered_thatch', hasTotemAndBrazier: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tall Shaman Hut',
            values: { colorway: 'crimson_chief', accentColor: '#FF9E2C', hutRadius: 1.85, roofStyle: 'tall_spire', hasTotemAndBrazier: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tiki_totem_pillar', 'tropical_canoe_dock', 'tribal_campfire_ring', 'palm_grove_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeDiamondBlade,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sun_thatch', 'crimson_chief', 'jade_lagoon'], 'sun_thatch');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hutRadius = clamp(options.hutRadius, 1.55, 2.15, 1.85);
    const roofStyle = pick(options.roofStyle, ['tiered_thatch', 'tall_spire'], 'tiered_thatch');
    const hasTotemAndBrazier = options.hasTotemAndBrazier !== undefined ? Boolean(options.hasTotemAndBrazier) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hutRadius, roofStyle, hasTotemAndBrazier, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sun_thatch: {
            wall: '#DFC59B', thatch: '#C89B4B', thatchDeep: '#A67A32',
            timber: '#6B4226', cloth: '#C9423B', pottery: '#B85A3A',
            stone: '#7C7A72', foliage: '#4B9B42', glow: '#FF9E2C'
        },
        crimson_chief: {
            wall: '#D8B994', thatch: '#B8843C', thatchDeep: '#8E5E24',
            timber: '#56311C', cloth: '#A82834', pottery: '#C66A36',
            stone: '#706C68', foliage: '#3E8A46', glow: '#FF8A24'
        },
        jade_lagoon: {
            wall: '#E2D4B7', thatch: '#C4A154', thatchDeep: '#997B38',
            timber: '#5D3E28', cloth: '#2B8A7E', pottery: '#C26644',
            stone: '#6E7A78', foliage: '#3FA15B', glow: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sun_thatch;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isSpire = roofStyle === 'tall_spire';
    const rHutScaled = hutRadius * S;
    const L = strictLayout({
        S,
        isSpire: isSpire ? 1 : 0,
        rPlinth: rHutScaled + 1.08 * S,
        plinthH: 0.26 * S,
        rDeck: rHutScaled + 0.42 * S,
        deckH: 0.16 * S,
        rHut: rHutScaled,
        rWallTop: rHutScaled * 0.91,
        wallH: 2.02 * S,
        dadoH: 0.48 * S,
        rRoofEave: rHutScaled + 0.66 * S,
        roofPitchH: (isSpire ? 2.55 : 1.98) * S,
        doorW: 1.04 * S,
        doorH: 1.54 * S,
        porchDepth: 0.72 * S,
        rTotem: 0.20 * S,
        rBrazier: 0.28 * S
    });

    const deckTopY = L.plinthH + L.deckH - 0.02 * S;
    const wallBaseY = deckTopY - 0.02 * S;
    const roofBaseY = wallBaseY + L.wallH - 0.12 * S;

    const matPlinth = makeMat('mat_hut_plinth', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matWall = makeMat('mat_hut_wall', 'primary_surface', { color: pal.wall, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket' });
    const matThatch = makeMat('mat_hut_thatch', 'primary_surface', { color: pal.thatch, roughness: 0.86, metalness: 0.02, microKind: 'roof_tiles' });
    const matThatchDeep = makeMat('mat_hut_thatch_deep', 'secondary_trim', { color: pal.thatchDeep, roughness: 0.88, metalness: 0.02, microKind: 'roof_tiles' });
    const matTimber = makeMat('mat_hut_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.03, microKind: 'bark' });
    const matRope = makeMat('mat_hut_rope', 'wood_natural', { color: '#8A673D', roughness: 0.82, metalness: 0.02, microKind: 'woven_basket' });
    const matCloth = makeMat('mat_hut_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matPottery = makeMat('mat_hut_pottery', 'secondary_trim', { color: pal.pottery, roughness: 0.32, metalness: 0.06 });
    const matBrass = makeMat('mat_hut_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matFoliage = makeMat('mat_hut_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.76, metalness: 0.02 });
    const matGlow = makeMat('mat_hut_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sun_thatch;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hut_plinth) matByName.mat_hut_plinth.color.set(p.stone);
        if (matByName.mat_hut_wall) matByName.mat_hut_wall.color.set(p.wall);
        if (matByName.mat_hut_thatch) matByName.mat_hut_thatch.color.set(p.thatch);
        if (matByName.mat_hut_thatch_deep) matByName.mat_hut_thatch_deep.color.set(p.thatchDeep);
        if (matByName.mat_hut_timber) matByName.mat_hut_timber.color.set(p.timber);
        if (matByName.mat_hut_cloth) matByName.mat_hut_cloth.color.set(p.cloth);
        if (matByName.mat_hut_pottery) matByName.mat_hut_pottery.color.set(p.pottery);
        if (matByName.mat_hut_foliage) matByName.mat_hut_foliage.color.set(p.foliage);
        if (matByName.mat_hut_glow) {
            matByName.mat_hut_glow.color.set(g);
            setDayEmissive(matByName.mat_hut_glow, g, 0.22);
            setNightEmissive(matByName.mat_hut_glow, g, 1.55);
        }
    });

    // 1. Diorama Plinth, Timber Deck & Border Stones
    const plinthGeo = makeLatheProfile([
        [0, 0], [L.rPlinth * 0.96, 0], [L.rPlinth, L.plinthH * 0.35],
        [L.rPlinth * 0.98, L.plinthH * 0.85], [L.rPlinth * 0.92, L.plinthH], [0, L.plinthH]
    ], 24);
    const plinthMesh = markNamedPart(makeMesh('hut_earth_plinth', plinthGeo, matPlinth));
    animGroup.add(plinthMesh);

    const deckGeo = makeLatheProfile([
        [0, 0], [L.rDeck, 0], [L.rDeck + 0.02 * S, L.deckH * 0.55],
        [L.rDeck - 0.03 * S, L.deckH], [0, L.deckH]
    ], 20);
    const deckMesh = markNamedPart(makeMesh('hut_bamboo_deck', deckGeo, matTimber));
    deckMesh.position.y = L.plinthH - 0.02 * S;
    animGroup.add(deckMesh);

    const stepGeo1 = makeRoundedBox(1.36 * S, 0.14 * S, 0.38 * S, 0.03 * S, 2, 2.4);
    const step1 = makeMesh('hut_entry_step_upper', stepGeo1, matTimber);
    step1.position.set(0, L.plinthH + 0.06 * S, L.rDeck + 0.10 * S);
    const stepGeo2 = makeRoundedBox(1.52 * S, 0.12 * S, 0.34 * S, 0.03 * S, 2, 2.4);
    const step2 = makeMesh('hut_entry_step_lower', stepGeo2, matPlinth);
    step2.position.set(0, L.plinthH - 0.01 * S, L.rDeck + 0.38 * S);
    animGroup.add(step1, step2);

    const borderStoneGeo = makeSmoothBlob(0.22 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.05 });
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + 0.38;
        if (Math.abs(Math.sin(ang)) < 0.35 && Math.cos(ang) > 0.7) continue;
        const rDist = L.rPlinth - 0.24 * S;
        const st = makeMesh(`plinth_stone_${i + 1}`, borderStoneGeo, matPlinth);
        st.position.set(Math.sin(ang) * rDist, L.plinthH - 0.03 * S, Math.cos(ang) * rDist);
        st.rotation.set((rand() - 0.5) * 0.14, ang + rand() * 0.5, (rand() - 0.5) * 0.14);
        animGroup.add(st);
    }
    borderStoneGeo.dispose();

    // 2. Chunky Tapered Cylindrical Walls, Dado Skirt & Structural Bamboo Posts
    const wallGeo = makeLatheProfile([
        [0, 0], [L.rHut, 0], [L.rHut * 1.01, L.wallH * 0.38],
        [L.rWallTop * 1.01, L.wallH * 0.78], [L.rWallTop, L.wallH], [0, L.wallH]
    ], 24);
    const wallMesh = markNamedPart(makeMesh('hut_main_walls', wallGeo, matWall));
    wallMesh.position.y = wallBaseY;
    animGroup.add(wallMesh);

    const dadoGeo = makeLatheProfile([
        [0, 0], [L.rHut + 0.06 * S, 0], [L.rHut + 0.05 * S, L.dadoH * 0.85],
        [L.rHut + 0.01 * S, L.dadoH], [0, L.dadoH]
    ], 24);
    const dadoMesh = makeMesh('hut_stone_dado', dadoGeo, matPlinth);
    dadoMesh.position.y = wallBaseY;
    animGroup.add(dadoMesh);

    const bambooPostGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.088 * S, L.wallH * 0.32], [0.105 * S, L.wallH * 0.34],
        [0.086 * S, L.wallH * 0.36], [0.082 * S, L.wallH * 0.68], [0.098 * S, L.wallH * 0.70],
        [0.080 * S, L.wallH * 0.72], [0.078 * S, L.wallH + 0.08 * S], [0, L.wallH + 0.08 * S]
    ], 10);
    for (let p = 0; p < 8; p++) {
        const ang = (p / 8) * Math.PI * 2 + Math.PI / 8;
        const rPost = L.rHut - 0.02 * S;
        const post = makeMesh(`hut_bamboo_post_${p + 1}`, bambooPostGeo, matTimber);
        post.position.set(Math.sin(ang) * rPost, wallBaseY - 0.02 * S, Math.cos(ang) * rPost);
        post.rotation.z = -Math.sin(ang) * 0.045;
        post.rotation.x = Math.cos(ang) * 0.045;
        animGroup.add(post);
    }
    bambooPostGeo.dispose();

    const bandPtsMid = [];
    const bandPtsTop = [];
    for (let k = 0; k < 24; k++) {
        const a = (k / 24) * Math.PI * 2;
        const rMid = L.rHut * 0.995 + 0.03 * S;
        const rTop = L.rWallTop + 0.03 * S;
        bandPtsMid.push([Math.sin(a) * rMid, wallBaseY + L.dadoH + 0.03 * S, Math.cos(a) * rMid]);
        bandPtsTop.push([Math.sin(a) * rTop, wallBaseY + L.wallH - 0.16 * S, Math.cos(a) * rTop]);
    }
    const ropeBandMid = makeMesh('hut_rope_band_mid', makeTaperedTube(bandPtsMid, 0.036 * S, 24, 8, { closed: true }), matRope);
    const ropeBandTop = makeMesh('hut_rope_band_top', makeTaperedTube(bandPtsTop, 0.042 * S, 24, 8, { closed: true }), matCloth);
    animGroup.add(ropeBandMid, ropeBandTop);

    // 3. Recessed Arched Tribal Entrance, Porch Awning & 512px Sunburst Crest
    const doorZ = L.rHut + 0.05 * S;
    const doorFrame = markNamedPart(makeMesh(
        'hut_front_doorframe',
        makeRecessedPanel(L.doorW, L.doorH, 0.30 * S, 0.11 * S, 0.18 * S, 0.024 * S),
        matTimber
    ));
    doorFrame.position.set(0, wallBaseY + L.doorH * 0.5, doorZ);
    animGroup.add(doorFrame);

    const doorGlow = makeMesh('hut_door_hearth_glow', makeRoundedBox(L.doorW - 0.24 * S, L.doorH - 0.24 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    doorGlow.position.set(0, wallBaseY + L.doorH * 0.5, doorZ + 0.01 * S);
    animGroup.add(doorGlow);

    const lintelBar = makeMesh('hut_door_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.34 * S, 0.18 * S, 0.26 * S, 0.03 * S, 2, 2.4)), matTimber);
    lintelBar.position.set(0, wallBaseY + L.doorH + 0.06 * S, doorZ + 0.08 * S);
    animGroup.add(lintelBar);

    const beadGeo = makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleY: 1.45 });
    for (let b = -2; b <= 2; b++) {
        const bead = makeMesh(`door_curtain_bead_${b + 3}`, beadGeo, b % 2 === 0 ? matCloth : matBrass);
        bead.position.set(b * 0.16 * S, wallBaseY + L.doorH - 0.16 * S, doorZ + 0.15 * S);
        animGroup.add(bead);
    }
    beadGeo.dispose();

    const porchPostZ = doorZ + L.porchDepth * 0.72;
    const porchTopY = wallBaseY + L.doorH + 0.24 * S;
    for (const sgn of [-1, 1]) {
        const px = sgn * (L.doorW * 0.58);
        makeStrutBetween(`porch_post_${sgn > 0 ? 'l' : 'r'}`, [px, deckTopY - 0.02 * S, porchPostZ], [px, porchTopY, porchPostZ], 0.062 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`porch_brace_${sgn > 0 ? 'l' : 'r'}`, [px, porchTopY - 0.36 * S, porchPostZ], [px, porchTopY - 0.04 * S, doorZ], 0.038 * S, matRope, { parent: animGroup, embed: 0.02 * S });
    }
    const porchRoofPts = [[-0.86 * S, 0], [0, 0.36 * S], [0.86 * S, 0], [0.82 * S, -0.10 * S], [0, 0.22 * S], [-0.82 * S, -0.10 * S]];
    const porchRoof = markNamedPart(makeMesh('hut_porch_canopy', makeBeveledExtrude(porchRoofPts, L.porchDepth + 0.26 * S, 0.03 * S, { axis: 'z', cornerRadius: 0.03 * S }), matThatch));
    porchRoof.position.set(0, porchTopY - 0.04 * S, doorZ + L.porchDepth * 0.42);
    animGroup.add(porchRoof);

    const plaqueBase = makeMesh('hut_tribal_plaque', makeLatheProfile([[0, -0.04 * S], [0.24 * S, -0.04 * S], [0.25 * S, 0.04 * S], [0, 0.04 * S]], 16), matTimber);
    plaqueBase.rotation.x = Math.PI * 0.5;
    plaqueBase.position.set(0, porchTopY + 0.06 * S, doorZ + L.porchDepth + 0.06 * S);
    animGroup.add(plaqueBase);

    const crestMat = makeCanvasDecal('mat_tribal_sunburst_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', { bgColor: pal.timber, primaryColor: '#F2C14E', accentColor: pal.cloth });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.16, clipCircle: true });
    mountSurfaceDecal('hut_porch_sunburst_decal', plaqueBase, crestMat, [0.42 * S, 0.42 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 4. Side & Rear Windows + Back-3/4 Storytelling Props (Jars, Firewood, Drum)
    const winFrameGeo = makeRecessedPanel(0.68 * S, 0.68 * S, 0.22 * S, 0.08 * S, 0.12 * S, 0.018 * S);
    const winPaneGeo = makeRoundedBox(0.50 * S, 0.50 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const winAwningGeo = makeRoundedBox(0.84 * S, 0.10 * S, 0.34 * S, 0.025 * S, 2, 2.4);
    const winY = wallBaseY + 1.18 * S;
    const rWallAtWin = L.rHut * 0.96;
    for (const [wi, ang] of [[1, Math.PI * 0.5], [2, -Math.PI * 0.5], [3, Math.PI]]) {
        const wx = Math.sin(ang) * (rWallAtWin + 0.04 * S);
        const wz = Math.cos(ang) * (rWallAtWin + 0.04 * S);
        const wf = makeMesh(`hut_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.y = ang;
        const wp = makeMesh(`hut_win_glow_${wi}`, winPaneGeo, matGlow, false);
        wp.position.set(Math.sin(ang) * (rWallAtWin + 0.06 * S), winY, Math.cos(ang) * (rWallAtWin + 0.06 * S));
        wp.rotation.y = ang;
        const wa = makeMesh(`hut_win_awning_${wi}`, winAwningGeo, matThatchDeep);
        wa.position.set(Math.sin(ang) * (rWallAtWin + 0.18 * S), winY + 0.38 * S, Math.cos(ang) * (rWallAtWin + 0.18 * S));
        wa.rotation.y = ang;
        wa.rotateX(0.32);
        animGroup.add(wf, wp, wa);
    }
    winFrameGeo.dispose(); winPaneGeo.dispose(); winAwningGeo.dispose();

    const jarGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.23 * S, 0.20 * S], [0.21 * S, 0.40 * S],
        [0.12 * S, 0.50 * S], [0.15 * S, 0.56 * S], [0.11 * S, 0.56 * S], [0, 0.48 * S]
    ], 14);
    for (const [ji, jx, jz, jScale] of [
        [1, -0.58 * S, -(L.rHut + 0.24 * S), 1.0],
        [2, -0.96 * S, -(L.rHut + 0.05 * S), 0.78]
    ]) {
        const jar = makeMesh(`hut_terracotta_jar_${ji}`, jarGeo, matPottery);
        jar.position.set(jx, deckTopY - 0.02 * S, jz);
        jar.scale.setScalar(jScale);
        animGroup.add(jar);
    }
    jarGeo.dispose();

    const logGeo = makeLatheProfile([[0, -0.32 * S], [0.068 * S, -0.32 * S], [0.064 * S, 0.32 * S], [0, 0.32 * S]], 8);
    for (const [li, lx, ly, lz] of [
        [1, 0.58 * S, 0.05 * S, -(L.rHut + 0.20 * S)],
        [2, 0.72 * S, 0.05 * S, -(L.rHut + 0.22 * S)],
        [3, 0.86 * S, 0.05 * S, -(L.rHut + 0.18 * S)],
        [4, 0.65 * S, 0.15 * S, -(L.rHut + 0.20 * S)],
        [5, 0.79 * S, 0.15 * S, -(L.rHut + 0.20 * S)]
    ]) {
        const log = makeMesh(`hut_firewood_${li}`, logGeo, matTimber);
        log.position.set(lx, deckTopY + ly, lz);
        log.rotation.set(Math.PI * 0.5, 0.35 + (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.06);
        animGroup.add(log);
    }
    logGeo.dispose();

    // 5. Layered Conical Palm-Thatch Roof, Radial Rafters & Crown Finial
    const tierCount = isSpire ? 2 : 3;
    for (let t = 0; t < tierCount; t++) {
        const frac0 = t / tierCount;
        const frac1 = (t + 1) / tierCount;
        const y0 = roofBaseY + frac0 * L.roofPitchH * 0.78;
        const tierH = (L.roofPitchH * (frac1 - frac0)) * (t === tierCount - 1 ? 1.24 : 1.18);
        const rBot = L.rRoofEave * (1 - frac0 * 0.66) + (t > 0 ? 0.12 * S : 0);
        const rTop = t === tierCount - 1 ? 0.14 * S : L.rRoofEave * (1 - frac1 * 0.68);
        const rMid = (rBot + rTop) * 0.46;
        const tierGeo = makeLatheProfile([
            [0, 0.08 * S], [rBot * 0.86, 0.08 * S], [rBot, 0], [rBot * 1.01, 0.14 * S],
            [rMid, tierH * 0.54], [rTop, tierH], [0, tierH + 0.04 * S]
        ], 24);
        const tierMesh = markNamedPart(makeMesh(`hut_thatch_tier_${t + 1}`, tierGeo, t % 2 === 0 ? matThatch : matThatchDeep));
        tierMesh.position.y = y0;
        animGroup.add(tierMesh);

        if (t > 0) {
            const collarPts = [];
            const rCol = rBot * 0.94;
            for (let k = 0; k < 20; k++) {
                const a = (k / 20) * Math.PI * 2;
                collarPts.push([Math.sin(a) * rCol, y0 + 0.05 * S, Math.cos(a) * rCol]);
            }
            animGroup.add(makeMesh(`hut_roof_collar_${t}`, makeTaperedTube(collarPts, 0.04 * S, 20, 8, { closed: true }), matRope));
        }
    }

    const roofApexY = roofBaseY + L.roofPitchH + (isSpire ? 0.24 * S : 0.10 * S);
    for (let r = 0; r < 8; r++) {
        const a = (r / 8) * Math.PI * 2;
        const rPts = [
            [Math.sin(a) * (L.rRoofEave - 0.05 * S), roofBaseY + 0.10 * S, Math.cos(a) * (L.rRoofEave - 0.05 * S)],
            [Math.sin(a) * (L.rRoofEave * 0.52), roofBaseY + L.roofPitchH * 0.52, Math.cos(a) * (L.rRoofEave * 0.52)],
            [Math.sin(a) * 0.14 * S, roofApexY - 0.04 * S, Math.cos(a) * 0.14 * S]
        ];
        animGroup.add(makeMesh(`hut_roof_rib_${r + 1}`, makeTaperedTube(rPts, [0.042 * S, 0.036 * S, 0.028 * S], 10, 6), matTimber));
    }

    const capGeo = makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.32 * S, 0.12 * S], [0.22 * S, 0.26 * S], [0.14 * S, 0.34 * S], [0, 0.36 * S]
    ], 16);
    const capMesh = markNamedPart(makeMesh('hut_roof_crown_cap', capGeo, matPottery));
    capMesh.position.y = roofApexY - 0.08 * S;
    animGroup.add(capMesh);

    if (isSpire) {
        const spirePole = makeMesh('hut_spire_finial_pole', makeLatheProfile([[0, 0], [0.055 * S, 0], [0.04 * S, 0.78 * S], [0, 0.84 * S]], 10), matTimber);
        spirePole.position.y = roofApexY + 0.18 * S;
        const sunRing = makeMesh('hut_spire_sun_ring', makeLatheProfile([[0, -0.04 * S], [0.24 * S, -0.04 * S], [0.24 * S, 0.04 * S], [0, 0.04 * S]], 16), matBrass);
        sunRing.rotation.x = Math.PI * 0.5;
        sunRing.position.set(0, roofApexY + 0.72 * S, 0);
        animGroup.add(spirePole, sunRing);
    } else {
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`hut_finial_cross_${sgn > 0 ? 'l' : 'r'}`, [sgn * -0.26 * S, roofApexY + 0.04 * S, 0], [sgn * 0.32 * S, roofApexY + 0.56 * S, 0], 0.038 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        }
    }

    // 6. Tropical Foliage Clumps & Palm Fronds (Clamped Strictly Inside Plinth)
    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.84, scaleZ: 1.15 });
    const bushCoords = [
        [1, L.rHut * 0.88, L.rHut * 0.78, 1.0],
        [2, -L.rHut * 0.96, L.rHut * 0.52, 0.86],
        [3, L.rHut * 0.92, -L.rHut * 0.62, 1.08]
    ];
    for (const [bi, bx, bz, bScale] of bushCoords) {
        const dist = Math.hypot(bx, bz);
        const maxR = L.rPlinth - 0.34 * S;
        const clampedScale = dist > maxR ? maxR / dist : 1;
        const bush = makeMesh(`hut_tropical_bush_${bi}`, bushGeo, matFoliage);
        bush.position.set(bx * clampedScale, L.plinthH + 0.16 * S, bz * clampedScale);
        bush.scale.setScalar(bScale);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    const frondPts = [[0, 0], [0.14 * S, 0.24 * S], [0.18 * S, 0.58 * S], [0.08 * S, 0.86 * S], [0, 0.96 * S], [-0.08 * S, 0.86 * S], [-0.18 * S, 0.58 * S], [-0.14 * S, 0.24 * S]];
    const frondGeo = makeBeveledExtrude(frondPts, 0.035 * S, 0.01 * S, { axis: 'z', cornerRadius: 0.015 * S });
    for (let f = 0; f < 4; f++) {
        const ang = 0.55 + f * 0.45;
        const fx = Math.sin(ang) * (L.rPlinth - 0.42 * S);
        const fz = Math.cos(ang) * (L.rPlinth - 0.42 * S);
        const frond = makeMesh(`hut_palm_frond_${f + 1}`, frondGeo, matFoliage);
        frond.position.set(fx, L.plinthH + 0.06 * S, fz);
        frond.rotation.set(0.45 + (f % 2) * 0.15, ang, (rand() - 0.5) * 0.2);
        animGroup.add(frond);
    }
    frondGeo.dispose();

    // 7. Hero Asymmetric Accents: Carved Tiki Totem, Stone Fire Brazier & Spear Rack
    if (hasTotemAndBrazier) {
        const totemRDist = Math.min(L.rPlinth - 0.36 * S, L.rHut + 0.62 * S);
        const totemX = totemRDist * 0.78;
        const totemZ = totemRDist * 0.56;
        const totemH = 1.92 * S;

        const totemBody = markNamedPart(makeMesh('tribal_tiki_totem', makeLatheProfile([
            [0, 0], [L.rTotem * 1.15, 0], [L.rTotem, totemH * 0.32], [L.rTotem * 0.86, totemH * 0.36],
            [L.rTotem * 1.05, totemH * 0.64], [L.rTotem * 0.88, totemH * 0.68], [L.rTotem * 0.98, totemH], [0, totemH]
        ], 14), matTimber));
        totemBody.position.set(totemX, L.plinthH - 0.02 * S, totemZ);
        animGroup.add(totemBody);

        const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTotem * 1.9, 0.12 * S, L.rTotem * 1.35, 0.02 * S, 1, 2.5));
        const brow1 = makeMesh('totem_brow_upper', browGeo, matPottery);
        brow1.position.set(totemX, L.plinthH + totemH * 0.82, totemZ + 0.08 * S);
        brow1.rotation.y = 0.55;
        const brow2 = makeMesh('totem_brow_lower', browGeo, matCloth);
        brow2.position.set(totemX, L.plinthH + totemH * 0.46, totemZ + 0.08 * S);
        brow2.rotation.y = 0.55;
        animGroup.add(brow1, brow2);
        browGeo.dispose();

        const eyeGeo = makeSmoothBlob(0.045 * S, { wSeg: 8, hSeg: 6, amp: 0.03 });
        for (const sgn of [-1, 1]) {
            const eye = makeMesh(`totem_eye_${sgn > 0 ? 'l' : 'r'}`, eyeGeo, matGlow, false);
            eye.position.set(totemX + sgn * 0.08 * S * Math.cos(0.55) + 0.17 * S * Math.sin(0.55), L.plinthH + totemH * 0.74, totemZ - sgn * 0.08 * S * Math.sin(0.55) + 0.17 * S * Math.cos(0.55));
            animGroup.add(eye);
        }
        eyeGeo.dispose();

        const crestFinGeo = makeRoundedBox(0.08 * S, 0.34 * S, 0.16 * S, 0.02 * S, 1, 2.4);
        for (let c = -1; c <= 1; c++) {
            const cf = makeMesh(`totem_crown_feather_${c + 2}`, crestFinGeo, c === 0 ? matBrass : matCloth);
            cf.position.set(totemX + c * 0.12 * S, L.plinthH + totemH + 0.12 * S, totemZ);
            cf.rotation.z = -c * 0.32;
            animGroup.add(cf);
        }
        crestFinGeo.dispose();

        const brazRDist = Math.min(L.rPlinth - 0.40 * S, L.rHut + 0.66 * S);
        const brazX = -brazRDist * 0.72;
        const brazZ = brazRDist * 0.64;
        const brazMesh = markNamedPart(makeMesh('tribal_fire_brazier', makeLatheProfile([
            [0, 0], [L.rBrazier * 0.82, 0], [L.rBrazier * 0.52, 0.22 * S],
            [L.rBrazier * 0.58, 0.46 * S], [L.rBrazier * 1.10, 0.62 * S],
            [L.rBrazier * 1.02, 0.74 * S], [L.rBrazier * 0.72, 0.64 * S], [0, 0.62 * S]
        ], 14), matPlinth));
        brazierPos(brazMesh, brazX, L.plinthH - 0.02 * S, brazZ);
        animGroup.add(brazMesh);

        const brazRing = makeMesh('brazier_brass_band', makeLatheProfile([
            [0, 0], [L.rBrazier * 1.12, 0], [L.rBrazier * 1.12, 0.08 * S], [0, 0.08 * S]
        ], 14), matBrass);
        brazRing.position.set(brazX, L.plinthH + 0.58 * S, brazZ);
        const flameCore = makeMesh('brazier_flame_core', makeSmoothBlob(0.16 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 0.85, scaleY: 1.55, scaleZ: 0.85 }), matGlow, false);
        flameCore.position.set(brazX, L.plinthH + 0.78 * S, brazZ);
        animGroup.add(brazRing, flameCore);

        const spearBaseX = -(L.rHut + 0.28 * S);
        for (const [si, dz] of [[1, -0.14 * S], [2, 0.14 * S]]) {
            const pBot = [spearBaseX, deckTopY - 0.02 * S, dz];
            const pTop = [-(L.rWallTop + 0.02 * S), wallBaseY + 1.82 * S, dz * 0.6];
            makeStrutBetween(`tribal_spear_shaft_${si}`, pBot, pTop, 0.024 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
            const tip = makeMesh(`tribal_spear_tip_${si}`, makeDiamondBlade(0.28 * S, 0.06 * S, 0.08 * S, 0.018 * S, 0.35), matBrass);
            tip.position.set(pTop[0], pTop[1] + 0.02 * S, pTop[2]);
            tip.rotation.z = -0.18;
            animGroup.add(tip);
        }
    }

    function brazierPos(node, x, y, z) {
        node.position.set(x, y, z);
    }

    // 8. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, deckTopY, L.rDeck + 0.35 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofApexY + (isSpire ? 0.88 * S : 0.42 * S), 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, porchTopY + 0.06 * S, doorZ + L.porchDepth + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_hut_body',
        type: 'box',
        parentNode: animGroup,
        center: [0, (wallBaseY + L.wallH) * 0.5, 0],
        halfExtents: [L.rPlinth * 0.92, (wallBaseY + L.wallH) * 0.5, L.rPlinth * 0.92],
        layer: 'architecture'
    });
    addAutoCollider(animGroup, { name: 'col_hut_overall', type: 'box', parentNode: animGroup, layer: 'architecture' });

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