// Asset: elven_spire_tower | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi elven spire tower with concave marble shaft, open belfry,
// helical living vine, cantilevered starlight balcony, and pulsing arcane crystal beacon.

export const meta = {
    id: 'elven_spire_tower',
    name: 'Fantasy Elven Tower',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'arcane_beacon'],
    sceneTags: ['tower', 'elven', 'fantasy', 'spire', 'magic', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moonstone_emerald', options: ['moonstone_emerald', 'sunleaf_gold', 'twilight_sapphire'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 8.4, min: 6.8, max: 10.4, step: 0.4 },
        hasSideBalconyAndVines: { type: 'boolean', group: 'structure', default: true },
        roofStyle: { type: 'select', group: 'structure', default: 'fluted_spire', options: ['fluted_spire', 'lotus_dome'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Moonstone Spire', values: { colorway: 'moonstone_emerald', accentColor: '', towerHeight: 8.4, hasSideBalconyAndVines: true, roofStyle: 'fluted_spire', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Garden Watchtower', values: { colorway: 'moonstone_emerald', accentColor: '', towerHeight: 6.8, hasSideBalconyAndVines: false, roofStyle: 'lotus_dome', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Sunleaf Citadel Spire', values: { colorway: 'sunleaf_gold', accentColor: '', towerHeight: 10.4, hasSideBalconyAndVines: true, roofStyle: 'fluted_spire', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlight Vigil', values: { colorway: 'twilight_sapphire', accentColor: '#00E5FF', towerHeight: 8.8, hasSideBalconyAndVines: true, roofStyle: 'fluted_spire', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Gilded Lotus Keep', values: { colorway: 'sunleaf_gold', accentColor: '#FF9E2C', towerHeight: 8.0, hasSideBalconyAndVines: false, roofStyle: 'lotus_dome', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['elven_moon_gate', 'elven_starlight_lantern', 'elven_archmage_hero', 'elven_crystal_fountain'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, lodSeg, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moonstone_emerald', 'sunleaf_gold', 'twilight_sapphire'], 'moonstone_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 6.8, 10.4, 8.4);
    const hasSideBalconyAndVines = options.hasSideBalconyAndVines !== undefined ? Boolean(options.hasSideBalconyAndVines) : true;
    const roofStyle = pick(options.roofStyle, ['fluted_spire', 'lotus_dome'], 'fluted_spire');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasSideBalconyAndVines, roofStyle, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        moonstone_emerald: {
            stone: '#ECEBE4', plinth: '#C8CFC9', roof: '#236B5E', brass: '#D4A84E',
            wood: '#8C6849', foliage: '#439655', glow: '#3DF2FF', motifBg: '#1D4E46'
        },
        sunleaf_gold: {
            stone: '#F5EFE2', plinth: '#D8CDB9', roof: '#B86E2E', brass: '#E2B448',
            wood: '#7E5434', foliage: '#66A342', glow: '#FFB838', motifBg: '#5C3A1E'
        },
        twilight_sapphire: {
            stone: '#E4E7F2', plinth: '#AEB6C9', roof: '#2D4886', brass: '#C9C4D6',
            wood: '#5E4B63', foliage: '#2E7D6E', glow: '#66E0FF', motifBg: '#1E2C52'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.moonstone_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalH = towerHeight * S;
    const plinthH1 = 0.26 * S;
    const plinthH2 = 0.22 * S;
    const plinthTopY = plinthH1 + plinthH2 - 0.02 * S;
    const shaftBotY = plinthTopY - 0.04 * S;
    const shaftH = totalH * 0.48;
    const shaftTopY = shaftBotY + shaftH;
    const deckH = 0.26 * S;
    const deckTopY = shaftTopY + deckH - 0.04 * S;
    const belfryH = totalH * 0.16;
    const belfryTopY = deckTopY + belfryH;
    const spireH = roofStyle === 'fluted_spire' ? totalH * 0.28 : totalH * 0.19;
    const crystalH = 0.56 * S;
    const crystalY = belfryTopY + spireH + 0.34 * S;

    const L = strictLayout({
        S, totalH, plinthH1, plinthH2, plinthTopY,
        rPlinth: 2.55 * S, rPlinthUpper: 2.12 * S,
        shaftBotY, shaftH, shaftTopY,
        rShaftBot: 1.44 * S, rShaftMid: 1.08 * S, rShaftTop: 1.24 * S,
        deckH, deckTopY, rDeck: 1.56 * S,
        belfryH, belfryTopY, rColRing: 1.28 * S, rCore: 0.72 * S,
        spireH, rRoofBot: 1.64 * S, crystalH, crystalY
    });

    const evalShaftRadius = (y) => {
        const t = Math.max(0, Math.min(1, (y - L.shaftBotY) / L.shaftH));
        const baseFlare = Math.pow(Math.max(0, 1 - t * 3.2), 2) * 0.26 * S;
        const topCorbel = Math.pow(Math.max(0, (t - 0.72) / 0.28), 2) * 0.16 * S;
        const waist = L.rShaftBot * (1 - t) + L.rShaftMid * t - Math.sin(t * Math.PI) * 0.14 * S;
        return waist + baseFlare + topCorbel;
    };

    const evalSpireRadius = (t) => {
        if (roofStyle === 'fluted_spire') {
            return L.rRoofBot * Math.pow(1 - t, 1.48) + 0.06 * S * (1 - t);
        }
        const bulge = Math.sin(t * Math.PI) * 0.26 * S;
        return Math.max(0.05 * S, L.rRoofBot * Math.pow(1 - t, 0.85) + bulge);
    };

    const matStone = makeMat('mat_elven_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.02 });
    const matPlinth = makeMat('mat_elven_plinth', 'stone_mineral', { color: pal.plinth, roughness: 0.88, metalness: 0.02 });
    const matRoof = makeMat('mat_elven_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.36, metalness: 0.12, microKind: 'roof_tiles'
    });
    const matBrass = makeMat('mat_elven_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_elven_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matFoliage = makeMat('mat_elven_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.82, metalness: 0.02 });
    const matGlow = makeMat('mat_elven_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.55, pulseAmpRange: [0.85, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moonstone_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_elven_stone) matByName.mat_elven_stone.color.set(p.stone);
        if (matByName.mat_elven_plinth) matByName.mat_elven_plinth.color.set(p.plinth);
        if (matByName.mat_elven_roof) matByName.mat_elven_roof.color.set(p.roof);
        if (matByName.mat_elven_brass) matByName.mat_elven_brass.color.set(p.brass);
        if (matByName.mat_elven_wood) matByName.mat_elven_wood.color.set(p.wood);
        if (matByName.mat_elven_foliage) matByName.mat_elven_foliage.color.set(p.foliage);
        if (matByName.mat_elven_glow) {
            matByName.mat_elven_glow.color.set(g);
            setDayEmissive(matByName.mat_elven_glow, g, 0.28);
            setNightEmissive(matByName.mat_elven_glow, g, 1.55);
        }
    });

    const segMain = lodSeg(24, 16);
    const segCol = lodSeg(10, 8);

    // 1. Stepped Marble Plinth & Entry Steps
    const plinthLower = markNamedPart(makeMesh('elven_plinth_lower', makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth, L.plinthH1 * 0.72],
        [L.rPlinth - 0.08 * S, L.plinthH1], [0, L.plinthH1]
    ], segMain), matPlinth));
    animGroup.add(plinthLower);

    const plinthUpper = markNamedPart(makeMesh('elven_plinth_upper', makeLatheProfile([
        [0, L.plinthH1 - 0.02 * S], [L.rPlinthUpper, L.plinthH1 - 0.02 * S],
        [L.rPlinthUpper, L.plinthTopY - 0.05 * S], [L.rPlinthUpper - 0.07 * S, L.plinthTopY],
        [0, L.plinthTopY]
    ], segMain), matStone));
    animGroup.add(plinthUpper);

    const step1 = makeMesh('elven_entry_step_low', makeRoundedBox(1.48 * S, 0.16 * S, 0.42 * S, 0.03 * S, 2, 2.4), matPlinth);
    step1.position.set(0, L.plinthH1 + 0.06 * S, L.rPlinthUpper - 0.04 * S);
    const step2 = makeMesh('elven_entry_step_high', makeRoundedBox(1.22 * S, 0.14 * S, 0.34 * S, 0.03 * S, 2, 2.4), matStone);
    step2.position.set(0, L.plinthTopY + 0.05 * S, L.rPlinthUpper - 0.32 * S);
    animGroup.add(step1, step2);

    // 2. Sculpted Concave-Waisted Elven Tower Shaft
    const shaftPairs = [[0, L.shaftBotY]];
    const shaftSteps = 12;
    for (let i = 0; i <= shaftSteps; i++) {
        const y = L.shaftBotY + (i / shaftSteps) * L.shaftH;
        shaftPairs.push([evalShaftRadius(y), y]);
    }
    shaftPairs.push([0, L.shaftTopY]);
    const shaftMesh = markNamedPart(makeMesh('elven_tower_shaft', makeLatheProfile(shaftPairs, segMain), matStone));
    animGroup.add(shaftMesh);

    // Gilded Belt Collars
    for (const [ci, frac] of [[1, 0.35], [2, 0.72]]) {
        const cy = L.shaftBotY + L.shaftH * frac;
        const rBase = evalShaftRadius(cy);
        const rOut = rBase + 0.08 * S;
        const collar = makeMesh(`elven_belt_collar_${ci}`, makeLatheProfile([
            [rBase - 0.04 * S, cy - 0.08 * S], [rOut, cy - 0.05 * S],
            [rOut + 0.02 * S, cy], [rOut, cy + 0.05 * S], [rBase - 0.04 * S, cy + 0.08 * S]
        ], segMain), matBrass);
        animGroup.add(collar);
    }

    // 4 Swept Diagonal Buttress Fins & Vertical Pilasters
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.58 * S, 0], [0.54 * S, 0.32 * S], [0.34 * S, 0.96 * S],
        [0.14 * S, 1.62 * S], [0, 1.88 * S]
    ], 0.20 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.03 * S }));
    for (let bi = 0; bi < 4; bi++) {
        const ang = (bi * Math.PI * 0.5) + Math.PI * 0.25;
        const rAtBase = evalShaftRadius(L.shaftBotY + 0.1 * S) - 0.14 * S;
        const fin = makeMesh(`elven_buttress_${bi + 1}`, buttressGeo, matPlinth);
        fin.position.set(Math.sin(ang) * rAtBase, L.plinthTopY - 0.04 * S, Math.cos(ang) * rAtBase);
        fin.rotation.y = ang;
        animGroup.add(fin);

        const pilPts = [];
        for (let k = 0; k <= 8; k++) {
            const py = L.shaftBotY + 0.12 * S + (k / 8) * (L.shaftH - 0.18 * S);
            const pr = evalShaftRadius(py) + 0.015 * S;
            pilPts.push([Math.sin(ang) * pr, py, Math.cos(ang) * pr]);
        }
        const pil = makeMesh(`elven_pilaster_${bi + 1}`, makeTaperedTube(pilPts, [0.075 * S, 0.055 * S], 10, 6, { profile: 'd_trim' }), matBrass);
        animGroup.add(pil);
    }
    buttressGeo.dispose();

    // 3. Grand Front Arched Portal (+Z) & 512px Elven Filigree Medallion
    const portalH = 1.86 * S;
    const portalW = 1.06 * S;
    const portalD = 0.36 * S;
    const portalY = L.plinthTopY + portalH * 0.5;
    const rPortalBase = evalShaftRadius(L.plinthTopY + 0.12 * S);
    const portalFrame = markNamedPart(makeMesh('elven_front_portal', makeRecessedPanel(
        portalW, portalH, portalD, 0.12 * S, 0.18 * S, 0.025 * S
    ), matStone));
    portalFrame.position.set(0, portalY, rPortalBase + 0.03 * S);
    animGroup.add(portalFrame);

    const doorLeaf = makeMesh('elven_portal_door', makeRoundedBox(0.76 * S, 1.54 * S, 0.08 * S, 0.02 * S, 2, 2.5), matWood);
    doorLeaf.position.set(0, L.plinthTopY + 0.80 * S, rPortalBase + 0.06 * S);
    animGroup.add(doorLeaf);

    const archPts = [
        [-0.64 * S, 0], [-0.56 * S, 0.34 * S], [-0.26 * S, 0.68 * S],
        [0, 0.94 * S], [0.26 * S, 0.68 * S], [0.56 * S, 0.34 * S], [0.64 * S, 0]
    ];
    const portalArch = makeMesh('elven_portal_arch', bakeConvexEdgeHighlight(
        makeBeveledExtrude(archPts, 0.30 * S, 0.025 * S, { axis: 'z', cornerRadius: 0.02 * S })
    ), matBrass);
    portalArch.position.set(0, L.plinthTopY + portalH - 0.14 * S, rPortalBase + 0.08 * S);
    animGroup.add(portalArch);

    const transomGlow = makeMesh('elven_portal_transom', makeRoundedBox(0.42 * S, 0.34 * S, 0.06 * S, 0.02 * S, 1, 2.6), matGlow, false);
    transomGlow.position.set(0, L.plinthTopY + portalH + 0.12 * S, rPortalBase + 0.22 * S);
    animGroup.add(transomGlow);

    const filigreeMat = makeCanvasDecal('mat_elven_filigree_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.motifBg, primaryColor: pal.brass, accentColor: glowHex
        });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22, clipCircle: true });
    mountSurfaceDecal('elven_portal_medallion', portalArch, filigreeMat, [0.38 * S, 0.38 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.08 * S], surfaceOffset: 0.012 * S, parent: animGroup
    });

    const sconceCupGeo = makeLatheProfile([[0, 0], [0.06 * S, 0], [0.09 * S, 0.14 * S], [0.05 * S, 0.18 * S], [0, 0.18 * S]], 8);
    const sconceBulbGeo = makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleY: 1.35 });
    for (const sgn of [-1, 1]) {
        const sx = sgn * 0.58 * S;
        const sz = rPortalBase + 0.22 * S;
        const cup = makeMesh(`elven_sconce_cup_${sgn > 0 ? 'l' : 'r'}`, sconceCupGeo, matBrass);
        cup.position.set(sx, L.plinthTopY + 1.24 * S, sz);
        const bulb = makeMesh(`elven_sconce_bulb_${sgn > 0 ? 'l' : 'r'}`, sconceBulbGeo, matGlow, false);
        bulb.position.set(sx, L.plinthTopY + 1.46 * S, sz);
        animGroup.add(cup, bulb);
    }
    sconceCupGeo.dispose(); sconceBulbGeo.dispose();

    // 4. Tall Lancet Windows (4 Cardinal Sides for 360-Degree Detail)
    const winY = L.shaftBotY + L.shaftH * 0.58;
    const rWin = evalShaftRadius(winY);
    const winFrameGeo = makeRecessedPanel(0.56 * S, 1.24 * S, 0.24 * S, 0.08 * S, 0.10 * S, 0.018 * S);
    const winGlassGeo = makeRoundedBox(0.38 * S, 1.04 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winSillGeo = makeRoundedBox(0.68 * S, 0.09 * S, 0.26 * S, 0.02 * S, 1, 2.5);
    const winCapGeo = makeBeveledExtrude([[-0.32 * S, 0], [0, 0.42 * S], [0.32 * S, 0]], 0.22 * S, 0.018 * S, { axis: 'z', cornerRadius: 0.02 * S });

    for (let wi = 0; wi < 4; wi++) {
        const ang = wi * Math.PI * 0.5;
        const nx = Math.sin(ang), nz = Math.cos(ang);
        const wf = makeMesh(`elven_lancet_frame_${wi + 1}`, winFrameGeo, matStone);
        wf.position.set(nx * (rWin + 0.02 * S), winY, nz * (rWin + 0.02 * S));
        wf.rotation.y = ang;
        const wg = makeMesh(`elven_lancet_glass_${wi + 1}`, winGlassGeo, matGlow, false);
        wg.position.set(nx * (rWin + 0.06 * S), winY, nz * (rWin + 0.06 * S));
        wg.rotation.y = ang;
        const ws = makeMesh(`elven_lancet_sill_${wi + 1}`, winSillGeo, matBrass);
        ws.position.set(nx * (rWin + 0.06 * S), winY - 0.63 * S, nz * (rWin + 0.06 * S));
        ws.rotation.y = ang;
        const wc = makeMesh(`elven_lancet_cap_${wi + 1}`, winCapGeo, matBrass);
        wc.position.set(nx * (rWin + 0.04 * S), winY + 0.58 * S, nz * (rWin + 0.04 * S));
        wc.rotation.y = ang;
        animGroup.add(wf, wg, ws, wc);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); winSillGeo.dispose(); winCapGeo.dispose();

    // 5. Upper Observation Gallery, Open 6-Column Belfry & Balustrade
    const galleryDeck = markNamedPart(makeMesh('elven_gallery_deck', makeLatheProfile([
        [0, L.shaftTopY - 0.04 * S], [L.rShaftTop - 0.02 * S, L.shaftTopY - 0.04 * S],
        [L.rDeck, L.deckTopY - 0.06 * S], [L.rDeck, L.deckTopY], [0, L.deckTopY]
    ], segMain), matStone));
    animGroup.add(galleryDeck);

    const sanctumCore = makeMesh('elven_belfry_core', makeLatheProfile([
        [0, L.deckTopY - 0.02 * S], [L.rCore, L.deckTopY - 0.02 * S],
        [L.rCore * 0.94, L.belfryTopY + 0.04 * S], [0, L.belfryTopY + 0.04 * S]
    ], segMain), matPlinth);
    animGroup.add(sanctumCore);

    const slitGeo = makeRoundedBox(0.24 * S, L.belfryH * 0.64, 0.06 * S, 0.015 * S, 1, 2.5);
    for (let si = 0; si < 3; si++) {
        const ang = si * (Math.PI * 2 / 3) + Math.PI / 6;
        const slit = makeMesh(`elven_belfry_slit_${si + 1}`, slitGeo, matGlow, false);
        slit.position.set(Math.sin(ang) * (L.rCore - 0.01 * S), L.deckTopY + L.belfryH * 0.5, Math.cos(ang) * (L.rCore - 0.01 * S));
        slit.rotation.y = ang;
        animGroup.add(slit);
    }
    slitGeo.dispose();

    const colGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.11 * S, 0.14 * S], [0.08 * S, 0.24 * S],
        [0.075 * S, L.belfryH - 0.22 * S], [0.12 * S, L.belfryH - 0.08 * S],
        [0.13 * S, L.belfryH + 0.04 * S], [0, L.belfryH + 0.04 * S]
    ], segCol);
    for (let ci = 0; ci < 6; ci++) {
        const ang = ci * (Math.PI / 3);
        const col = makeMesh(`elven_belfry_col_${ci + 1}`, colGeo, matStone);
        col.position.set(Math.sin(ang) * L.rColRing, L.deckTopY - 0.02 * S, Math.cos(ang) * L.rColRing);
        animGroup.add(col);
    }
    colGeo.dispose();

    const railY = L.deckTopY + 0.36 * S;
    const railPts = [];
    for (let rk = 0; rk < 24; rk++) {
        const ang = (rk / 24) * Math.PI * 2;
        railPts.push([Math.sin(ang) * (L.rDeck - 0.12 * S), railY, Math.cos(ang) * (L.rDeck - 0.12 * S)]);
    }
    const balRail = makeMesh('elven_balustrade_rail', makeTaperedTube(railPts, 0.042 * S, 24, 6, { closed: true }), matBrass);
    animGroup.add(balRail);

    const balusterGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.028 * S, 0.16 * S], [0.044 * S, 0.24 * S], [0.032 * S, 0.38 * S], [0, 0.38 * S]
    ], 8);
    for (let bi = 0; bi < 12; bi++) {
        const ang = (bi + 0.5) * (Math.PI / 6);
        const bal = makeMesh(`elven_baluster_${bi + 1}`, balusterGeo, matStone);
        bal.position.set(Math.sin(ang) * (L.rDeck - 0.12 * S), L.deckTopY - 0.02 * S, Math.cos(ang) * (L.rDeck - 0.12 * S));
        animGroup.add(bal);
    }
    balusterGeo.dispose();

    const upperCornice = markNamedPart(makeMesh('elven_upper_cornice', makeLatheProfile([
        [0, L.belfryTopY - 0.04 * S], [L.rColRing + 0.16 * S, L.belfryTopY - 0.04 * S],
        [L.rRoofBot, L.belfryTopY + 0.08 * S], [L.rRoofBot - 0.08 * S, L.belfryTopY + 0.18 * S],
        [0, L.belfryTopY + 0.18 * S]
    ], segMain), matBrass));
    animGroup.add(upperCornice);

    // 6. Roof Crown (Fluted Spire or Lotus Dome) & Arcane Crystal Beacon
    const roofBaseY = L.belfryTopY + 0.12 * S;
    const roofPairs = [[0, roofBaseY]];
    const roofSteps = 12;
    for (let i = 0; i <= roofSteps; i++) {
        const t = i / roofSteps;
        roofPairs.push([evalSpireRadius(t), roofBaseY + t * L.spireH]);
    }
    roofPairs.push([0, roofBaseY + L.spireH]);
    const roofMesh = markNamedPart(makeMesh('elven_roof_crown', makeLatheProfile(roofPairs, segMain), matRoof));
    animGroup.add(roofMesh);

    if (roofStyle === 'fluted_spire') {
        for (let ri = 0; ri < 6; ri++) {
            const ang = ri * (Math.PI / 3);
            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const t = k / 8;
                const rr = evalSpireRadius(t) + 0.025 * S;
                ribPts.push([Math.sin(ang) * rr, roofBaseY + t * L.spireH, Math.cos(ang) * rr]);
            }
            const rib = makeMesh(`elven_spire_rib_${ri + 1}`, makeTaperedTube(ribPts, [0.055 * S, 0.022 * S], 10, 6), matBrass);
            animGroup.add(rib);
        }
    } else {
        const petalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [0.24 * S, 0.14 * S], [0.28 * S, 0.56 * S], [0.12 * S, 0.92 * S], [0, 1.06 * S]
        ], 0.12 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.025 * S }));
        for (let pi = 0; pi < 6; pi++) {
            const ang = pi * (Math.PI / 3);
            const rPet = L.rRoofBot - 0.16 * S;
            const petal = makeMesh(`elven_lotus_petal_${pi + 1}`, petalGeo, matBrass);
            petal.position.set(Math.sin(ang) * rPet, roofBaseY + 0.02 * S, Math.cos(ang) * rPet);
            petal.rotation.y = ang;
            animGroup.add(petal);
        }
        petalGeo.dispose();
    }

    const finialBaseY = roofBaseY + L.spireH - 0.04 * S;
    const finialBase = makeMesh('elven_finial_pedestal', makeLatheProfile([
        [0, finialBaseY], [0.18 * S, finialBaseY], [0.12 * S, finialBaseY + 0.16 * S],
        [0.16 * S, finialBaseY + 0.24 * S], [0, finialBaseY + 0.24 * S]
    ], 12), matBrass);
    animGroup.add(finialBase);

    for (let fi = 0; fi < 4; fi++) {
        const ang = fi * Math.PI * 0.5 + Math.PI * 0.25;
        const prongPts = [
            [Math.sin(ang) * 0.10 * S, finialBaseY + 0.14 * S, Math.cos(ang) * 0.10 * S],
            [Math.sin(ang) * 0.24 * S, finialBaseY + 0.36 * S, Math.cos(ang) * 0.24 * S],
            [Math.sin(ang) * 0.18 * S, finialBaseY + 0.62 * S, Math.cos(ang) * 0.18 * S]
        ];
        const prong = makeMesh(`elven_finial_prong_${fi + 1}`, makeTaperedTube(prongPts, [0.036 * S, 0.016 * S], 8, 6), matBrass);
        animGroup.add(prong);
    }

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.crystalY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.04 * S, bobHz: 0.65 }
    });
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.crystalH * 0.5], [0.16 * S, -0.04 * S], [0.18 * S, 0.06 * S], [0, L.crystalH * 0.5]
    ], 6)));
    const crystalMesh = markNamedPart(makeMesh('elven_beacon_crystal', crystalGeo, matGlow, false));
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);

    // 7. Plinth Garden Shrubs & Waystone Lantern (Clamped Inside Upper Plinth)
    const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.2, scaleY: 0.78, scaleZ: 1.1 });
    for (const [bi, angDeg] of [[1, 32], [2, -36], [3, 142], [4, -138]]) {
        const ang = angDeg * Math.PI / 180;
        const rBush = Math.min(L.rPlinthUpper - 0.34 * S, L.rShaftBot + 0.26 * S);
        const bush = makeMesh(`elven_garden_bush_${bi}`, bushGeo, matFoliage);
        bush.position.set(Math.sin(ang) * rBush, L.plinthTopY + 0.14 * S, Math.cos(ang) * rBush);
        bush.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    const lanternAng = -56 * Math.PI / 180;
    const rLantern = L.rPlinthUpper - 0.32 * S;
    const lx = Math.sin(lanternAng) * rLantern;
    const lz = Math.cos(lanternAng) * rLantern;
    const wayPost = makeMesh('elven_waystone_post', makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.12 * S, 0.18 * S], [0.065 * S, 0.96 * S],
        [0.14 * S, 1.04 * S], [0.12 * S, 1.10 * S], [0, 1.10 * S]
    ], 10), matBrass);
    wayPost.position.set(lx, L.plinthTopY - 0.02 * S, lz);
    const wayOrb = makeMesh('elven_waystone_orb', makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleY: 1.2 }), matGlow, false);
    wayOrb.position.set(lx, L.plinthTopY + 1.18 * S, lz);
    const wayCap = makeMesh('elven_waystone_cap', makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.08 * S, 0.14 * S], [0, 0.24 * S]
    ], 10), matRoof);
    wayCap.position.set(lx, L.plinthTopY + 1.26 * S, lz);
    animGroup.add(wayPost, wayOrb, wayCap);

    // 8. Hero Asymmetry: Cantilevered Side Balcony + Hanging Lantern + Helical Ivy Vine
    if (hasSideBalconyAndVines) {
        const balcY = L.shaftBotY + L.shaftH * 0.44;
        const rBalc = evalShaftRadius(balcY);
        const balcX = rBalc + 0.32 * S;

        const corbel = markNamedPart(makeMesh('elven_balcony_corbel', bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.22 * S, -0.52 * S], [0.36 * S, -0.10 * S], [0.42 * S, 0], [-0.22 * S, 0]
        ], 0.56 * S, 0.025 * S, { axis: 'z', cornerRadius: 0.02 * S })), matPlinth));
        corbel.position.set(rBalc + 0.14 * S, balcY, 0);
        animGroup.add(corbel);

        const balcDeck = markNamedPart(makeMesh('elven_balcony_deck', makeRoundedBox(0.76 * S, 0.14 * S, 0.96 * S, 0.03 * S, 2, 2.4), matStone));
        balcDeck.position.set(balcX, balcY + 0.05 * S, 0);
        animGroup.add(balcDeck);

        for (const sz of [-0.40 * S, 0.40 * S]) {
            const post = makeMesh(`elven_balc_post_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.08 * S, 0.52 * S, 0.08 * S, 0.015 * S, 1, 2.5), matBrass);
            post.position.set(balcX + 0.30 * S, balcY + 0.34 * S, sz);
            animGroup.add(post);
            makeStrutBetween(`elven_balc_side_rail_${sz > 0 ? 'f' : 'b'}`,
                [rBalc - 0.04 * S, balcY + 0.54 * S, sz],
                [balcX + 0.30 * S, balcY + 0.54 * S, sz],
                0.024 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
        }
        makeStrutBetween('elven_balc_front_rail',
            [balcX + 0.30 * S, balcY + 0.54 * S, -0.40 * S],
            [balcX + 0.30 * S, balcY + 0.54 * S, 0.40 * S],
            0.026 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

        const lampX = balcX + 0.36 * S;
        const lampTopY = balcY + 1.24 * S;
        makeStrutBetween('elven_balc_lamp_arm',
            [evalShaftRadius(lampTopY) - 0.06 * S, lampTopY, 0.36 * S],
            [lampX, lampTopY, 0.36 * S],
            0.024 * S, matBrass, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('elven_balc_lamp_chain',
            [lampX, lampTopY, 0.36 * S],
            [lampX, lampTopY - 0.28 * S, 0.36 * S],
            0.012 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
        const hangLamp = makeMesh('elven_balc_lamp_orb', makeSmoothBlob(0.095 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleY: 1.3 }), matGlow, false);
        hangLamp.position.set(lampX, lampTopY - 0.36 * S, 0.36 * S);
        animGroup.add(hangLamp);

        const vineY0 = L.shaftBotY + 0.22 * S;
        const vineY1 = L.shaftTopY - 0.16 * S;
        const vineTurns = 1.35;
        const vineStartDeg = 36;
        const vineGeo = wrapRibbonOnSurface((y) => evalShaftRadius(y), vineY0, vineY1, {
            turns: vineTurns, samples: 44, thickness: 0.06 * S, width: 0.13 * S,
            embed: 0.022 * S, startDeg: vineStartDeg, profile: 'strap'
        });
        const vineMesh = markNamedPart(makeMesh('elven_helical_vine', vineGeo, matFoliage));
        animGroup.add(vineMesh);

        const leafGeo = makeSmoothBlob(0.15 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.15 });
        for (let li = 0; li < 5; li++) {
            const frac = 0.12 + li * 0.19;
            const ly = vineY0 + frac * (vineY1 - vineY0);
            const ang = (vineStartDeg * Math.PI / 180) + frac * vineTurns * Math.PI * 2;
            const lr = evalShaftRadius(ly) + 0.03 * S;
            const leaf = makeMesh(`elven_vine_leaf_${li + 1}`, leafGeo, matFoliage);
            leaf.position.set(Math.cos(ang) * lr, ly, Math.sin(ang) * lr);
            leaf.rotation.set((rand() - 0.5) * 0.2, rand() * Math.PI * 2, (rand() - 0.5) * 0.2);
            animGroup.add(leaf);
        }
        leafGeo.dispose();
    }

    // 9. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.rPlinth - 0.12 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [0, L.crystalY + L.crystalH * 0.65, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('vfx_emitter', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider([plinthLower, plinthUpper], { name: 'col_elven_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaftMesh, galleryDeck], { name: 'col_elven_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([roofMesh, upperCornice], { name: 'col_elven_spire', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}