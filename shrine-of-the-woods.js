// Asset: shrine_of_the_woods | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi woodland sanctuary on a stepped mossy plinth with a flared tiled roof,
// recessed spirit altar, brass offering bell, and asymmetric branching sacred tree + stone lanterns.

export const meta = {
    id: 'shrine_of_the_woods',
    name: 'Shrine of the Woods',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['shrine', 'woods', 'forest', 'elven', 'sanctuary', 'nature', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moss_amber', options: ['moss_amber', 'autumn_vermilion', 'moonlit_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.3 },
        hasSacredTreeAndLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Mossy Amber Shrine',
            values: { colorway: 'moss_amber', accentColor: '', footprintWidth: 4.2, hasSacredTreeAndLanterns: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Quiet Grove Chapel',
            values: { colorway: 'moss_amber', accentColor: '', footprintWidth: 3.6, hasSacredTreeAndLanterns: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Autumn Grand Sanctuary',
            values: { colorway: 'autumn_vermilion', accentColor: '', footprintWidth: 4.8, hasSacredTreeAndLanterns: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Spirit Vigil',
            values: { colorway: 'moonlit_jade', accentColor: '#00E5FF', footprintWidth: 4.2, hasSacredTreeAndLanterns: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open Vermilion Pavilion',
            values: { colorway: 'autumn_vermilion', accentColor: '#FF9E2C', footprintWidth: 4.5, hasSacredTreeAndLanterns: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['elven_waystone_arch', 'forest_spirit_lantern', 'ancient_moonwell_fountain', 'woodland_offering_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
        makeBranchingTree, makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moss_amber', 'autumn_vermilion', 'moonlit_jade'], 'moss_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.6, 4.8, 4.2);
    const hasSacredTreeAndLanterns = options.hasSacredTreeAndLanterns !== undefined ? Boolean(options.hasSacredTreeAndLanterns) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasSacredTreeAndLanterns, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        moss_amber: {
            wall: '#EFE6D5',
            timber: '#6E4726',
            bark: '#5B3E28',
            stone: '#7A838A',
            roof: '#2E6648',
            foliage: '#4B9642',
            foliageHi: '#74B852',
            brass: '#D4A24C',
            glow: '#FF9E2C'
        },
        autumn_vermilion: {
            wall: '#F4EAE0',
            timber: '#8C322A',
            bark: '#5C3B28',
            stone: '#767D86',
            roof: '#3B4C5E',
            foliage: '#C96428',
            foliageHi: '#E89B3C',
            brass: '#DFAF52',
            glow: '#FFAE38'
        },
        moonlit_jade: {
            wall: '#E2E9EC',
            timber: '#465460',
            bark: '#3F4852',
            stone: '#6D7B88',
            roof: '#275966',
            foliage: '#2F7D6A',
            foliageHi: '#4EA892',
            brass: '#C9B374',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.moss_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        wallTaper: clamp(roleProfile && roleProfile.wallTaper, 0.90, 0.95, 0.93),
        plinthW: (footprintWidth + 1.5) * S,
        plinthH: 0.26 * S,
        plinthD: 4.9 * S,
        mossCapH: 0.08 * S,
        daisW: (footprintWidth + 0.52) * S,
        daisH: 0.34 * S,
        daisD: 3.85 * S,
        wallW: (footprintWidth - 0.55) * S,
        wallH: 2.38 * S,
        wallD: 2.75 * S,
        roofW: (footprintWidth + 0.65) * S,
        roofD: 3.85 * S,
        pitchH: 1.72 * S,
        roofThick: 0.16 * S,
        roofSag: 0.14 * S,
        porchZ: 1.82 * S,
        hasSacredTreeAndLanterns
    });

    const matStone = makeMat('mat_shrine_stone', 'stone_mineral', { color: pal.stone, roughness: 0.89, metalness: 0.02 });
    const matWall = makeMat('mat_shrine_wall', 'primary_surface', { color: pal.wall, roughness: 0.84, metalness: 0.02 });
    const matTimber = makeMat('mat_shrine_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.03 });
    const matBark = makeMat('mat_shrine_bark', 'wood_natural', { color: pal.bark, roughness: 0.88, metalness: 0.02, microKind: 'bark' });
    const matRoof = makeMat('mat_shrine_roof', 'primary_surface', { color: pal.roof, roughness: 0.56, metalness: 0.06, microKind: 'roof_tiles' });
    const matFoliage = makeMat('mat_shrine_foliage', 'secondary_trim', { color: pal.foliage, roughness: 0.78, metalness: 0.02 });
    const matFoliageHi = makeMat('mat_shrine_foliage_hi', 'cloth_accent', { color: pal.foliageHi, roughness: 0.74, metalness: 0.02 });
    const matBrass = makeMat('mat_shrine_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_shrine_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const fernTex = makeFoliageAlphaTexture('fern_frond', { size: 256, baseColor: pal.foliage, tipColor: pal.foliageHi });
    const matFern = makeMat('mat_shrine_fern', 'secondary_trim', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.78, metalness: 0.02, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moss_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shrine_stone) matByName.mat_shrine_stone.color.set(p.stone);
        if (matByName.mat_shrine_wall) matByName.mat_shrine_wall.color.set(p.wall);
        if (matByName.mat_shrine_timber) matByName.mat_shrine_timber.color.set(p.timber);
        if (matByName.mat_shrine_bark) matByName.mat_shrine_bark.color.set(p.bark);
        if (matByName.mat_shrine_roof) matByName.mat_shrine_roof.color.set(p.roof);
        if (matByName.mat_shrine_foliage) matByName.mat_shrine_foliage.color.set(p.foliage);
        if (matByName.mat_shrine_foliage_hi) matByName.mat_shrine_foliage_hi.color.set(p.foliageHi);
        if (matByName.mat_shrine_brass) matByName.mat_shrine_brass.color.set(p.brass);
        if (matByName.mat_shrine_glow) {
            matByName.mat_shrine_glow.color.set(g);
            setDayEmissive(matByName.mat_shrine_glow, g, 0.28);
            setNightEmissive(matByName.mat_shrine_glow, g, 1.55);
        }
    });

    // 1. Stepped Woodland Plinth & Moss Mound
    const plinth = markNamedPart(makeMesh('shrine_earth_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const mossCapY = L.plinthH + L.mossCapH * 0.5 - 0.015 * S;
    const mossCap = markNamedPart(makeMesh('shrine_moss_cap', makeRoundedBox(L.plinthW - 0.16 * S, L.mossCapH, L.plinthD - 0.16 * S, 0.035 * S, 2, 2.45), matFoliage));
    mossCap.position.set(0, mossCapY, 0);
    animGroup.add(mossCap);
    const groundY = L.plinthH + L.mossCapH - 0.015 * S;

    const daisZ = -0.18 * S;
    const dais = markNamedPart(makeMesh('shrine_stone_dais', makeRoundedBox(L.daisW, L.daisH, L.daisD, 0.07 * S, 2, 2.5), matStone));
    dais.position.set(0, groundY + L.daisH * 0.5 - 0.02 * S, daisZ);
    animGroup.add(dais);
    const daisTopY = groundY + L.daisH - 0.02 * S;

    // Front Entry Steps & Garden Stepping Stones (clamped inside plinth)
    const step1D = 0.34 * S, step2D = 0.32 * S;
    const daisFrontZ = daisZ + L.daisD * 0.5;
    const step1 = makeMesh('shrine_step_upper', makeRoundedBox(1.56 * S, 0.18 * S, step1D, 0.03 * S, 2, 2.5), matStone);
    step1.position.set(0, groundY + 0.16 * S, daisFrontZ + step1D * 0.42);
    const step2 = makeMesh('shrine_step_lower', makeRoundedBox(1.78 * S, 0.14 * S, step2D, 0.03 * S, 2, 2.5), matStone);
    step2.position.set(0, groundY + 0.06 * S, daisFrontZ + step1D * 0.85 + step2D * 0.42);
    animGroup.add(step1, step2);

    const waferGeo = makeRoundedBox(0.58 * S, 0.06 * S, 0.38 * S, 0.025 * S, 2, 2.35);
    const maxPlinthZ = L.plinthD * 0.5 - 0.28 * S;
    for (const [si, sx, sz, ry] of [
        [1, -0.22 * S, Math.min(daisFrontZ + 0.72 * S, maxPlinthZ - 0.18 * S), 0.12],
        [2, 0.24 * S, Math.min(daisFrontZ + 0.96 * S, maxPlinthZ), -0.15]
    ]) {
        const st = makeMesh(`shrine_stepping_stone_${si}`, waferGeo, matStone);
        st.position.set(sx, groundY + 0.02 * S, sz);
        st.rotation.y = ry;
        animGroup.add(st);
    }
    waferGeo.dispose();

    // 2. Main Sanctuary Hall (Tapered Walls, Stone Dado, Timber Framing & Porch)
    const hallZ = -0.34 * S;
    const wallBaseY = daisTopY - 0.02 * S;
    const hallWalls = markNamedPart(makeMesh('shrine_hall_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matWall));
    hallWalls.position.set(0, wallBaseY + L.wallH * 0.5, hallZ);
    animGroup.add(hallWalls);

    const stoneDado = makeMesh('shrine_stone_dado', makeRoundedBox(L.wallW + 0.10 * S, 0.52 * S, L.wallD + 0.10 * S, 0.04 * S, 2, 2.5), matStone);
    stoneDado.position.set(0, wallBaseY + 0.26 * S, hallZ);
    animGroup.add(stoneDado);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.wallH + 0.05 * S, 0.20 * S, 0.03 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`shrine_corner_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            p.position.set(sx * (L.wallW * 0.48), wallBaseY + L.wallH * 0.5, hallZ + sz * (L.wallD * 0.48));
            animGroup.add(p);
        }
    }
    postGeo.dispose();

    // Horizontal Eave Tie Beams (stepped cleanly in Y to avoid coplanar overlap)
    const beamFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.28 * S, 0.18 * S, 0.18 * S, 0.03 * S, 1, 2.5));
    const beamLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.18 * S, L.wallD + 0.28 * S, 0.03 * S, 1, 2.5));
    for (const sz of [-1, 1]) {
        const b = makeMesh(`shrine_eave_beam_${sz > 0 ? 'f' : 'b'}`, beamFBGeo, matTimber);
        b.position.set(0, wallBaseY + L.wallH - 0.10 * S, hallZ + sz * (L.wallD * 0.47));
        animGroup.add(b);
    }
    for (const sx of [-1, 1]) {
        const b = makeMesh(`shrine_eave_beam_${sx > 0 ? 'l' : 'r'}`, beamLRGeo, matTimber);
        b.position.set(sx * (L.wallW * 0.47), wallBaseY + L.wallH - 0.22 * S, hallZ);
        animGroup.add(b);
    }
    beamFBGeo.dispose();
    beamLRGeo.dispose();

    // Front Porch Columns & Stone Plinth Bases
    const porchColX = Math.min(L.wallW * 0.34, 1.18 * S);
    const porchColZ = daisFrontZ - 0.26 * S;
    const porchColH = 1.98 * S;
    const porchColGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, porchColH, 0.18 * S, 0.04 * S, 2, 2.35));
    const porchBaseGeo = makeRoundedBox(0.28 * S, 0.16 * S, 0.28 * S, 0.03 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cb = makeMesh(`shrine_porch_base_${tag}`, porchBaseGeo, matStone);
        cb.position.set(sgn * porchColX, daisTopY + 0.07 * S, porchColZ);
        const col = markNamedPart(makeMesh(`shrine_porch_col_${tag}`, porchColGeo, matTimber));
        col.position.set(sgn * porchColX, daisTopY + 0.12 * S + porchColH * 0.5, porchColZ);
        animGroup.add(cb, col);
    }
    porchColGeo.dispose();
    porchBaseGeo.dispose();

    // 3. Recessed Sanctuary Alcove, Offering Altar & Glowing Spirit Orb
    const alcoveW = 1.28 * S, alcoveH = 1.74 * S, alcoveD = 0.28 * S, alcoveRecess = 0.18 * S;
    const alcoveBotY = wallBaseY + 0.04 * S;
    const taperAtAlcoveBot = 1 - (1 - L.wallTaper) * ((alcoveBotY - wallBaseY) / L.wallH);
    const wallFrontAtBot = hallZ + L.wallD * 0.5 * taperAtAlcoveBot;
    const alcoveCenterZ = wallFrontAtBot + alcoveD * 0.5 - (alcoveD - alcoveRecess) + 0.015 * S;
    const alcoveFrame = markNamedPart(makeMesh('shrine_sanctuary_alcove', makeRecessedPanel(alcoveW, alcoveH, alcoveD, 0.12 * S, alcoveRecess, 0.022 * S), matTimber));
    alcoveFrame.position.set(0, alcoveBotY + alcoveH * 0.5, alcoveCenterZ);
    animGroup.add(alcoveFrame);

    const altarPedestal = markNamedPart(makeMesh('shrine_altar_pedestal', makeRoundedBox(0.76 * S, 0.48 * S, 0.40 * S, 0.035 * S, 2, 2.45), matStone));
    altarPedestal.position.set(0, daisTopY + 0.23 * S, alcoveCenterZ + 0.20 * S);
    animGroup.add(altarPedestal);
    const altarTopY = daisTopY + 0.47 * S;

    const bowlGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.14 * S, 0.04 * S], [0.09 * S, 0.09 * S],
        [0.19 * S, 0.16 * S], [0.21 * S, 0.21 * S], [0.16 * S, 0.21 * S],
        [0.13 * S, 0.15 * S], [0, 0.13 * S]
    ], 16);
    const altarBowl = makeMesh('shrine_offering_bowl', bowlGeo, matBrass);
    altarBowl.position.set(0, altarTopY - 0.01 * S, alcoveCenterZ + 0.20 * S);
    animGroup.add(altarBowl);

    const rOrb = 0.12 * S;
    const spiritOrb = markNamedPart(makeMesh('shrine_spirit_orb', makeSmoothBlob(rOrb, { wSeg: 14, hSeg: 10, amp: 0.05, scaleY: 1.15 }), matGlow, false));
    spiritOrb.position.set(0, altarTopY + 0.22 * S, alcoveCenterZ + 0.20 * S);
    animGroup.add(spiritOrb);

    // Lintel Filigree Plaque + 512px Civilization Motif Decal
    const lintelPlaque = makeMesh('shrine_lintel_plaque', makeRoundedBox(0.96 * S, 0.34 * S, 0.10 * S, 0.02 * S, 2, 2.5), matTimber);
    lintelPlaque.position.set(0, alcoveBotY + alcoveH + 0.22 * S, alcoveCenterZ + 0.06 * S);
    animGroup.add(lintelPlaque);

    const filigreeMat = makeCanvasDecal('mat_shrine_filigree_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.timber, primaryColor: pal.brass, accentColor: pal.roof });
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.20 });
    mountSurfaceDecal('shrine_lintel_crest', lintelPlaque, filigreeMat, [0.82 * S, 0.24 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    // 4. Side & Rear Sanctuary Windows + Rear Stone Medallion (4-View Polish)
    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.86 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.56 * S, 0.66 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.88 * S, 0.09 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    const winY = wallBaseY + 1.38 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    for (const [wi, wx, wz, ry, tilt] of [
        [1, L.wallW * 0.5 * taperAtWin + 0.03 * S, hallZ, Math.PI * 0.5, -slopeX],
        [2, -(L.wallW * 0.5 * taperAtWin + 0.03 * S), hallZ, -Math.PI * 0.5, -slopeX],
        [3, 0, hallZ - (L.wallD * 0.5 * taperAtWin + 0.03 * S), Math.PI, -slopeZ]
    ]) {
        const wf = makeMesh(`shrine_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`shrine_win_glow_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`shrine_win_sill_${wi}`, sillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.44 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    sillGeo.dispose();

    // Rear Circular Relief Medallion (above rear window for back_34 hero detail)
    const rMedallion = 0.24 * S;
    const medGeo = makeLatheProfile([
        [0, 0], [rMedallion, 0], [rMedallion * 1.04, 0.03 * S], [rMedallion * 0.94, 0.06 * S], [0, 0.06 * S]
    ], 20);
    medGeo.rotateX(-Math.PI * 0.5);
    const rearMedallion = makeMesh('shrine_rear_medallion', medGeo, matStone);
    rearMedallion.position.set(0, wallBaseY + 2.02 * S, hallZ - L.wallD * 0.5 * L.wallTaper - 0.02 * S);
    animGroup.add(rearMedallion);

    const medDecalMat = makeCanvasDecal('mat_shrine_rear_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.stone, primaryColor: pal.brass, accentColor: pal.foliage });
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.16 });
    mountSurfaceDecal('shrine_rear_crest_decal', rearMedallion, medDecalMat, [rMedallion * 1.72, rMedallion * 1.72], {
        face: '-z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 5. Sweeping Flared Sanctuary Roof (ridgeAxis: 'x'), Gables, Finials & Roof Moss
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('shrine_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, hallZ);
    animGroup.add(roofMesh);

    const gHalfD = L.wallD * 0.47;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`shrine_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matWall);
        g.position.set(sgn * (L.wallW * 0.44), roofBaseY, hallZ);
        animGroup.add(g);
    }
    gableGeo.dispose();

    const ridgeY = roofBaseY + L.pitchH + 0.06 * S;
    const ridgeBeam = makeMesh('shrine_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.18 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matTimber);
    ridgeBeam.position.set(0, ridgeY, hallZ);
    animGroup.add(ridgeBeam);

    // Ornate Brass Roof Crest & End Finials (watertight lathe profiles)
    const crestGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.18 * S, 0.06 * S], [0.09 * S, 0.16 * S],
        [0.14 * S, 0.26 * S], [0.05 * S, 0.44 * S], [0.08 * S, 0.54 * S], [0, 0.68 * S]
    ], 14);
    const roofCrest = markNamedPart(makeMesh('shrine_roof_crest', crestGeo, matBrass));
    roofCrest.position.set(0, ridgeY + 0.08 * S, hallZ);
    animGroup.add(roofCrest);

    const finialGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.13 * S, 0.08 * S], [0.07 * S, 0.22 * S], [0.10 * S, 0.30 * S], [0, 0.38 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const fin = makeMesh(`shrine_ridge_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
        fin.position.set(sgn * (L.roofW * 0.5 + 0.02 * S), ridgeY + 0.08 * S, hallZ);
        fin.rotation.z = -sgn * 0.22;
        animGroup.add(fin);
    }
    finialGeo.dispose();

    // Porch Canopy Roof, Diagonal Braces & Suspended Brass Temple Bell
    const porchRoofY = daisTopY + 0.12 * S + porchColH + 0.02 * S;
    const porchRoof = markNamedPart(makeMesh('shrine_porch_canopy', makeRoundedBox(porchColX * 2 + 0.72 * S, 0.14 * S, 1.12 * S, 0.035 * S, 2, 2.4), matRoof));
    porchRoof.position.set(0, porchRoofY + 0.10 * S, porchColZ - 0.14 * S);
    porchRoof.rotation.x = 0.24;
    animGroup.add(porchRoof);

    const bellBar = makeMesh('shrine_bell_bar', bakeConvexEdgeHighlight(makeRoundedBox(porchColX * 2 + 0.24 * S, 0.13 * S, 0.13 * S, 0.025 * S, 1, 2.5)), matTimber);
    bellBar.position.set(0, porchRoofY - 0.04 * S, porchColZ);
    animGroup.add(bellBar);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `shrine_porch_brace_${tag}`,
            [sgn * porchColX, porchRoofY - 0.44 * S, porchColZ],
            [sgn * (porchColX - 0.36 * S), porchRoofY - 0.04 * S, porchColZ],
            0.04 * S, matTimber, { parent: animGroup, embed: 0.025 * S }
        );
    }

    const rBell = 0.16 * S;
    const bellGeo = makeLatheProfile([
        [0, 0], [rBell * 0.35, 0], [rBell * 0.35, 0.06 * S], [rBell * 0.85, 0.08 * S],
        [rBell, 0.12 * S], [rBell * 0.82, 0.24 * S], [rBell * 0.56, 0.34 * S],
        [rBell * 0.24, 0.38 * S], [0, 0.40 * S]
    ], 16);
    const bellMesh = markNamedPart(makeMesh('shrine_offering_bell', bellGeo, matBrass));
    const bellTopY = porchRoofY - 0.32 * S;
    bellMesh.position.set(0, bellTopY - 0.38 * S, porchColZ);
    animGroup.add(bellMesh);
    makeStrutBetween('shrine_bell_cord', [0, porchRoofY - 0.04 * S, porchColZ], [0, bellTopY, porchColZ], 0.018 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

    // Organic Moss Cushions Seated on Roof Slopes (top_down & 3/4 storytelling)
    const roofMossGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.45, scaleY: 0.45, scaleZ: 1.15 });
    for (const [mi, mx, mz] of [
        [1, -L.roofW * 0.28, hallZ + L.roofD * 0.24],
        [2, L.roofW * 0.30, hallZ - L.roofD * 0.22],
        [3, -L.roofW * 0.16, hallZ - L.roofD * 0.32]
    ]) {
        const my = roofBaseY + evalFlaredRoofY(mx, mz - hallZ, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + L.roofThick * 0.38;
        const rm = makeMesh(`shrine_roof_moss_${mi}`, roofMossGeo, matFoliageHi);
        rm.position.set(mx, my, mz);
        rm.rotation.set(mz > hallZ ? 0.42 : -0.42, (rand() - 0.5) * 0.6, 0);
        animGroup.add(rm);
    }
    roofMossGeo.dispose();

    // 6. Corner Moss Bushes (always present for lush grounding)
    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.22, scaleY: 0.80, scaleZ: 1.12 });
    const bushX = Math.min(L.daisW * 0.5 + 0.12 * S, L.plinthW * 0.5 - 0.42 * S);
    for (const [bi, bx, bz] of [
        [1, -bushX, daisFrontZ - 0.28 * S],
        [2, bushX, daisFrontZ - 0.28 * S]
    ]) {
        const bush = makeMesh(`shrine_corner_bush_${bi}`, bushGeo, matFoliage);
        bush.position.set(bx, groundY + 0.16 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 7. Structure Knob: Asymmetric Sacred Branching Spirit Tree + Flanking Stone Lanterns + Ferns
    let sacredTreeGroup = null;
    if (hasSacredTreeAndLanterns) {
        const treeX = Math.min(L.wallW * 0.5 + 0.58 * S, L.plinthW * 0.5 - 0.55 * S);
        const treeZ = Math.max(hallZ - L.wallD * 0.34, -(L.plinthD * 0.5 - 0.58 * S));
        const tree = makeBranchingTree('shrine_sacred_tree', matBark, {
            trunkHeight: 3.15 * S,
            baseRadius: 0.26 * S,
            rootFlare: 1.62,
            branchCount: 5,
            subBranches: 2,
            lean: 0.14,
            seed: 42
        });
        tree.group.position.set(treeX, groundY - 0.04 * S, treeZ);
        animGroup.add(tree.group);
        sacredTreeGroup = tree.group;

        const puffSpecs = [
            { pos: [0, 0.26 * S, 0], r: 0.92 * S, sx: 1.32, sy: 0.72, sz: 1.24, hi: true },
            { pos: [-0.66 * S, 0.04 * S, 0.38 * S], r: 0.72 * S, sx: 1.24, sy: 0.70, sz: 1.18, hi: false },
            { pos: [0.58 * S, -0.02 * S, -0.34 * S], r: 0.68 * S, sx: 1.22, sy: 0.72, sz: 1.16, hi: false },
            { pos: [-0.18 * S, 0.58 * S, -0.14 * S], r: 0.64 * S, sx: 1.26, sy: 0.68, sz: 1.20, hi: true },
            { pos: [0.22 * S, -0.12 * S, 0.56 * S], r: 0.58 * S, sx: 1.18, sy: 0.68, sz: 1.14, hi: false }
        ];
        for (let pi = 0; pi < puffSpecs.length; pi++) {
            const ps = puffSpecs[pi];
            const puffGeo = makeSmoothBlob(ps.r, { wSeg: 12, hSeg: 9, amp: 0.10, scaleX: ps.sx, scaleY: ps.sy, scaleZ: ps.sz, seed: 100 + pi * 17 });
            const puff = makeMesh(`shrine_canopy_puff_${pi + 1}`, puffGeo, ps.hi ? matFoliageHi : matFoliage);
            puff.position.set(
                tree.canopyCenter[0] + ps.pos[0],
                tree.canopyCenter[1] + ps.pos[1],
                tree.canopyCenter[2] + ps.pos[2]
            );
            tree.group.add(puff);
        }

        // Flanking Carved Stone Spirit Lanterns (clamped strictly inside plinth edges)
        const lanternX = Math.min(1.42 * S, L.plinthW * 0.5 - 0.42 * S);
        const lanternZ = Math.min(daisFrontZ + 0.54 * S, L.plinthD * 0.5 - 0.42 * S);
        const lanPedGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.20 * S, 0.10 * S], [0.10 * S, 0.18 * S],
            [0.09 * S, 0.58 * S], [0.18 * S, 0.64 * S], [0.20 * S, 0.70 * S], [0, 0.70 * S]
        ], 10);
        const lanCoreGeo = makeRoundedBox(0.18 * S, 0.26 * S, 0.18 * S, 0.03 * S, 1, 2.4);
        const lanCapGeo = makeLatheProfile([
            [0, 0], [0.28 * S, 0], [0.26 * S, 0.05 * S], [0.10 * S, 0.16 * S],
            [0.04 * S, 0.22 * S], [0, 0.26 * S]
        ], 10);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * lanternX;
            const ped = markNamedPart(makeMesh(`shrine_lantern_pedestal_${tag}`, lanPedGeo, matStone));
            ped.position.set(lx, groundY - 0.02 * S, lanternZ);
            const core = makeMesh(`shrine_lantern_core_${tag}`, lanCoreGeo, matGlow, false);
            core.position.set(lx, groundY + 0.80 * S, lanternZ);
            const cap = makeMesh(`shrine_lantern_cap_${tag}`, lanCapGeo, matStone);
            cap.position.set(lx, groundY + 0.92 * S, lanternZ);
            animGroup.add(ped, core, cap);
        }
        lanPedGeo.dispose();
        lanCoreGeo.dispose();
        lanCapGeo.dispose();

        // Asymmetric Forest Boulders & Ground Fern Clumps on Right-Rear (-X) Side
        const rockX = -Math.min(L.wallW * 0.5 + 0.56 * S, L.plinthW * 0.5 - 0.54 * S);
        const rockZ = hallZ - 0.45 * S;
        const rock1Geo = makeSmoothBlob(0.42 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.10, seed: 31 });
        const rock1 = makeMesh('shrine_moss_boulder_1', rock1Geo, matStone);
        rock1.position.set(rockX, groundY + 0.20 * S, rockZ);
        const rock2Geo = makeSmoothBlob(0.28 * S, { wSeg: 8, hSeg: 6, amp: 0.15, scaleX: 1.18, scaleY: 0.72, scaleZ: 1.05, seed: 57 });
        const rock2 = makeMesh('shrine_moss_boulder_2', rock2Geo, matStone);
        rock2.position.set(rockX + 0.24 * S, groundY + 0.13 * S, rockZ + 0.46 * S);
        animGroup.add(rock1, rock2);

        for (const [fi, fx, fz] of [
            [1, rockX + 0.10 * S, rockZ + 0.78 * S],
            [2, treeX - 0.42 * S, treeZ + 0.56 * S]
        ]) {
            const fern = makeGroundFoliageClump(`shrine_fern_clump_${fi}`, matFern, {
                blades: 6, width: 0.52 * S, height: 0.44 * S, tiltDeg: 32, shadow: false
            });
            fern.position.set(fx, groundY - 0.01 * S, fz);
            fern.rotation.y = fi * 1.1;
            animGroup.add(fern);
        }
    }

    // 8. Hardware Interface Sockets & Analytical Physics Colliders
    addSocket('front_entry', animGroup, [0, groundY, Math.min(daisFrontZ + 0.85 * S, L.plinthD * 0.5 - 0.12 * S)], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, ridgeY + 0.78 * S, hallZ], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('tabletop_center', animGroup, [0, altarTopY, alcoveCenterZ + 0.20 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'tome']
    });

    addAutoCollider([plinth, mossCap], { name: 'col_shrine_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([dais, hallWalls, roofMesh, porchRoof], { name: 'col_shrine_sanctuary', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (sacredTreeGroup) {
        addAutoCollider(sacredTreeGroup, { name: 'col_shrine_sacred_tree', type: 'box', parentNode: animGroup, layer: 'foliage' });
    }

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