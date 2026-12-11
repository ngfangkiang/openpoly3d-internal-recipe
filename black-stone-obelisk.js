// Asset: black_stone_obelisk | Pack: ancient_egypt | OpenPoly3D V1.0 Recipe
// Tapered obsidian-basalt obelisk on a 3-tier desert plinth with recessed hieroglyphic cartouches,
// gilded pyramidion capstone, apex energy core, optional corner braziers, and asymmetric altar stele.

export const meta = {
    id: 'black_stone_obelisk',
    name: 'Black Stone Obelisk',
    pack: 'ancient_egypt',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_monolith', 'night_runes', 'equippable_sockets'],
    sceneTags: ['obelisk', 'monolith', 'black_stone', 'obsidian', 'ancient_egypt', 'ruins', 'vinyl_chibi'],
    region: ['egypt', 'ancient'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_gold', options: ['obsidian_gold', 'basalt_turquoise', 'volcanic_ember'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.6, max: 6.0, step: 0.4 },
        hasCornerBraziers: { type: 'boolean', group: 'structure', default: true },
        hasSteppedAltar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian & Gold Monolith',
            values: { colorway: 'obsidian_gold', accentColor: '', shaftHeight: 4.8, hasCornerBraziers: true, hasSteppedAltar: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Weathered Waystone',
            values: { colorway: 'obsidian_gold', accentColor: '', shaftHeight: 3.6, hasCornerBraziers: false, hasSteppedAltar: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Pharaoh Spire',
            values: { colorway: 'basalt_turquoise', accentColor: '', shaftHeight: 6.0, hasCornerBraziers: true, hasSteppedAltar: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Awakened Ember Obelisk',
            values: { colorway: 'volcanic_ember', accentColor: '#FF9E2C', shaftHeight: 5.2, hasCornerBraziers: true, hasSteppedAltar: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sunken Desert Shrine',
            values: { colorway: 'basalt_turquoise', accentColor: '#00E5FF', shaftHeight: 4.4, hasCornerBraziers: false, hasSteppedAltar: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['ancient_sandstone_sphinx', 'desert_temple_pylon', 'egyptian_brazier_stand', 'canopic_altar_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_gold', 'basalt_turquoise', 'volcanic_ember'], 'obsidian_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftHeight = clamp(options.shaftHeight, 3.6, 6.0, 4.8);
    const hasCornerBraziers = options.hasCornerBraziers !== undefined ? Boolean(options.hasCornerBraziers) : true;
    const hasSteppedAltar = options.hasSteppedAltar !== undefined ? Boolean(options.hasSteppedAltar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, shaftHeight, hasCornerBraziers, hasSteppedAltar, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        obsidian_gold: {
            blackStone: '#232730',
            plinthStone: '#3B414C',
            sandstone: '#C9AE7E',
            brass: '#D4A24C',
            inlay: '#161A22',
            terracotta: '#B56345',
            scrub: '#6A8447',
            glow: '#FF9E2C'
        },
        basalt_turquoise: {
            blackStone: '#1F262E',
            plinthStone: '#37424A',
            sandstone: '#BFA882',
            brass: '#C8A35B',
            inlay: '#1A4B56',
            terracotta: '#A95E46',
            scrub: '#5B7F4E',
            glow: '#00E5FF'
        },
        volcanic_ember: {
            blackStone: '#272327',
            plinthStone: '#40383C',
            sandstone: '#9F8875',
            brass: '#C67B3E',
            inlay: '#2B1817',
            terracotta: '#8F4836',
            scrub: '#787842',
            glow: '#FF5A2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.22 * S;
    const dais1H = 0.28 * S;
    const dais2H = 0.50 * S;
    const collarH = 0.14 * S;
    const shaftH = shaftHeight * S;
    const shaftBotW = 1.04 * S;
    const shaftTaper = 0.60;
    const shaftTopW = shaftBotW * shaftTaper;
    const dais1BotY = plinthH - 0.02 * S;
    const dais2BotY = dais1BotY + dais1H - 0.02 * S;
    const collarBotY = dais2BotY + dais2H - 0.02 * S;
    const shaftBotY = collarBotY + collarH - 0.03 * S;
    const shaftTopY = shaftBotY + shaftH;
    const capCollarH = 0.11 * S;
    const capH = 0.78 * S;
    const apexY = shaftTopY + capCollarH + capH;

    const L = strictLayout({
        S,
        smoothness: clamp(roleProfile.smoothness, 2.25, 2.55, 2.38),
        plinthW: 3.65 * S,
        plinthH,
        plinthD: 3.65 * S,
        dais1W: 2.58 * S,
        dais1H,
        dais1D: 2.58 * S,
        dais1BotY,
        dais2W: 1.72 * S,
        dais2H,
        dais2D: 1.72 * S,
        dais2BotY,
        collarW: 1.24 * S,
        collarH,
        collarD: 1.24 * S,
        collarBotY,
        shaftBotW,
        shaftTopW,
        shaftH,
        shaftTaper,
        shaftBotY,
        shaftTopY,
        capCollarH,
        capH,
        apexY,
        hasCornerBraziers,
        hasSteppedAltar
    });

    const matBlackStone = makeMat('mat_obelisk_black_stone', 'stone_mineral', {
        color: pal.blackStone, roughness: 0.72, metalness: 0.08, microKind: 'stone', aoBottom: 0.56, aoTop: 1.06
    });
    const matPlinthStone = makeMat('mat_obelisk_plinth_stone', 'stone_mineral', {
        color: pal.plinthStone, roughness: 0.90, metalness: 0.02, microKind: 'stone', aoBottom: 0.48, aoTop: 1.02
    });
    const matSandstone = makeMat('mat_obelisk_sandstone', 'stone_mineral', {
        color: pal.sandstone, roughness: 0.88, metalness: 0.02, microKind: 'stone', aoBottom: 0.54, aoTop: 1.04
    });
    const matBrass = makeMat('mat_obelisk_gilded_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matInlay = makeMat('mat_obelisk_polished_inlay', 'stone_mineral', {
        color: pal.inlay, roughness: 0.15, metalness: 0.28, hdrClearcoat: 0.75, hdrClearcoatRoughness: 0.14
    });
    const matTerracotta = makeMat('mat_obelisk_terracotta', 'stone_mineral', {
        color: pal.terracotta, roughness: 0.78, metalness: 0.02, microKind: 'stone'
    });
    const matScrub = makeMat('mat_obelisk_scrub', 'primary_surface', {
        color: pal.scrub, roughness: 0.84, metalness: 0.02
    });
    const matGlow = makeMat('mat_obelisk_rune_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_obelisk_black_stone) matByName.mat_obelisk_black_stone.color.set(p.blackStone);
        if (matByName.mat_obelisk_plinth_stone) matByName.mat_obelisk_plinth_stone.color.set(p.plinthStone);
        if (matByName.mat_obelisk_sandstone) matByName.mat_obelisk_sandstone.color.set(p.sandstone);
        if (matByName.mat_obelisk_gilded_brass) matByName.mat_obelisk_gilded_brass.color.set(p.brass);
        if (matByName.mat_obelisk_polished_inlay) matByName.mat_obelisk_polished_inlay.color.set(p.inlay);
        if (matByName.mat_obelisk_terracotta) matByName.mat_obelisk_terracotta.color.set(p.terracotta);
        if (matByName.mat_obelisk_scrub) matByName.mat_obelisk_scrub.color.set(p.scrub);
        if (matByName.mat_obelisk_rune_glow) {
            matByName.mat_obelisk_rune_glow.color.set(g);
            setDayEmissive(matByName.mat_obelisk_rune_glow, g, 0.24);
            setNightEmissive(matByName.mat_obelisk_rune_glow, g, 1.55);
        }
    });

    // 1. Stepped Desert Plinth & Pedestal Tiers (Zero Coplanar Overlap)
    const plinth = markNamedPart(makeMesh('obelisk_sand_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, L.smoothness), matSandstone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const dais1 = markNamedPart(makeMesh('obelisk_dais_tier1', makeRoundedBox(L.dais1W, L.dais1H, L.dais1D, 0.06 * S, 2, L.smoothness, 0.94), matPlinthStone));
    dais1.position.set(0, L.dais1BotY + L.dais1H * 0.5, 0);
    animGroup.add(dais1);

    const dais2 = markNamedPart(makeMesh('obelisk_dais_tier2', bakeConvexEdgeHighlight(makeRoundedBox(L.dais2W, L.dais2H, L.dais2D, 0.05 * S, 2, L.smoothness, 0.88)), matPlinthStone));
    dais2.position.set(0, L.dais2BotY + L.dais2H * 0.5, 0);
    animGroup.add(dais2);

    const baseCollar = markNamedPart(makeMesh('obelisk_base_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.035 * S, 2, 2.5, 0.94)), matBrass));
    baseCollar.position.set(0, L.collarBotY + L.collarH * 0.5, 0);
    animGroup.add(baseCollar);

    const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.18 * S, 0.16 * S, 0.03 * S, 1, 2.5));
    for (const [si, [sx, sz]] of [[-1, -1], [1, -1], [-1, 1], [1, 1]].entries()) {
        const stud = makeMesh(`obelisk_collar_stud_${si + 1}`, studGeo, matBrass);
        stud.position.set(sx * (L.collarW * 0.48), L.collarBotY + L.collarH * 0.45, sz * (L.collarD * 0.48));
        animGroup.add(stud);
    }
    studGeo.dispose();

    const rearButtress = makeMesh('obelisk_rear_buttress', makeRoundedBox(1.16 * S, 0.34 * S, 0.42 * S, 0.04 * S, 2, 2.4, 0.90), matPlinthStone);
    rearButtress.position.set(0, L.dais1BotY + L.dais1H + 0.14 * S, -(L.dais2D * 0.5 + 0.14 * S));
    animGroup.add(rearButtress);

    const quoinGeo = makeRoundedBox(0.32 * S, 0.24 * S, 0.32 * S, 0.04 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const q = makeMesh(`obelisk_rear_quoin_${sgn > 0 ? 'l' : 'r'}`, quoinGeo, matSandstone);
        q.position.set(sgn * (L.dais1W * 0.45), L.plinthH + 0.10 * S, -(L.dais1D * 0.45));
        animGroup.add(q);
    }
    quoinGeo.dispose();

    // 2. Primary Tapered Black Stone Shaft, Structural Bands & 4-Face Recessed Cartouches
    const shaftMesh = markNamedPart(makeMesh('obelisk_main_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftBotW, L.shaftH, L.shaftBotW, 0.048 * S, 2, L.smoothness, L.shaftTaper)), matBlackStone));
    shaftMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const shaftWAt = (y) => {
        const u = clamp((y - L.shaftBotY) / L.shaftH, 0, 1, 0);
        return L.shaftBotW * (1 - (1 - L.shaftTaper) * u);
    };
    const slopeRad = Math.atan2(L.shaftBotW * 0.5 * (1 - L.shaftTaper), L.shaftH);

    for (const [bi, frac, hBand, matBand] of [
        [1, 0.18, 0.12 * S, matBrass],
        [2, 0.84, 0.11 * S, matBrass]
    ]) {
        const yBand = L.shaftBotY + L.shaftH * frac;
        const wBand = shaftWAt(yBand) + 0.055 * S;
        const band = markNamedPart(makeMesh(`obelisk_shaft_band_${bi}`, bakeConvexEdgeHighlight(makeRoundedBox(wBand, hBand, wBand, 0.028 * S, 2, 2.5, 0.96)), matBand));
        band.position.set(0, yBand, 0);
        animGroup.add(band);
    }

    const cartoucheH = Math.min(L.shaftH * 0.50, 2.35 * S);
    const cartoucheCenterY = L.shaftBotY + L.shaftH * 0.51;
    const cartoucheW = shaftWAt(cartoucheCenterY) * 0.56;
    const cartoucheD = 0.08 * S;
    const cartoucheRecess = 0.036 * S;
    const cartoucheGeo = makeRecessedPanel(cartoucheW, cartoucheH, cartoucheD, 0.048 * S, cartoucheRecess, 0.012 * S);
    const runeBarGeo = makeRoundedBox(cartoucheW * 0.20, cartoucheH * 0.72, 0.024 * S, 0.008 * S, 1, 2.5);

    const hieroglyphMat = makeCanvasDecal('mat_obelisk_hieroglyphs', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.inlay,
            primaryColor: pal.brass,
            accentColor: glowHex
        });
    }, {
        width: 512, height: 512, roughness: 0.28, metalness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const halfWallAtMid = shaftWAt(cartoucheCenterY) * 0.5;
    const cartoucheRad = halfWallAtMid + cartoucheD * 0.5 - 0.014 * S;
    const faces = [
        { tag: 'front', ry: 0, dx: 0, dz: 1, hasDecal: true },
        { tag: 'back', ry: Math.PI, dx: 0, dz: -1, hasDecal: true },
        { tag: 'left', ry: Math.PI * 0.5, dx: 1, dz: 0, hasDecal: false },
        { tag: 'right', ry: -Math.PI * 0.5, dx: -1, dz: 0, hasDecal: false }
    ];
    for (const f of faces) {
        const frame = markNamedPart(makeMesh(`obelisk_cartouche_${f.tag}`, cartoucheGeo, matInlay));
        frame.position.set(f.dx * cartoucheRad, cartoucheCenterY, f.dz * cartoucheRad);
        frame.rotation.set(0, f.ry, 0);
        frame.rotateX(-slopeRad);
        animGroup.add(frame);

        const glowOffset = cartoucheRad + 0.014 * S;
        const runeBar = makeMesh(`obelisk_rune_bar_${f.tag}`, runeBarGeo, matGlow, false);
        runeBar.position.set(f.dx * glowOffset, cartoucheCenterY, f.dz * glowOffset);
        runeBar.rotation.set(0, f.ry, 0);
        runeBar.rotateX(-slopeRad);
        animGroup.add(runeBar);

        if (f.hasDecal) {
            mountSurfaceDecal(`obelisk_glyph_decal_${f.tag}`, frame, hieroglyphMat, [cartoucheW * 0.72, cartoucheH * 0.76], {
                face: '+z', insideRecess: true, recessDepth: cartoucheRecess, surfaceOffset: 0.005 * S, parent: frame
            });
        }
    }
    cartoucheGeo.dispose();
    runeBarGeo.dispose();

    // 3. Pyramidion Capstone & Apex Energy Core
    const capCollarW = L.shaftTopW + 0.07 * S;
    const capCollar = markNamedPart(makeMesh('obelisk_cap_collar', bakeConvexEdgeHighlight(makeRoundedBox(capCollarW, L.capCollarH, capCollarW, 0.025 * S, 2, 2.5, 0.94)), matInlay));
    capCollar.position.set(0, L.shaftTopY + L.capCollarH * 0.5 - 0.02 * S, 0);
    animGroup.add(capCollar);

    const rPyrBase = (L.shaftTopW * 0.5) * Math.SQRT2 * 1.02;
    const pyrProfile = [
        [0, 0],
        [rPyrBase, 0],
        [rPyrBase * 0.98, 0.05 * S],
        [rPyrBase * 0.08, L.capH - 0.03 * S],
        [0, L.capH]
    ];
    const pyrGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(pyrProfile, 4, null, 20)));
    const pyramidion = markNamedPart(makeMesh('obelisk_pyramidion', pyrGeo, matBrass));
    pyramidion.position.set(0, L.shaftTopY + L.capCollarH - 0.03 * S, 0);
    pyramidion.rotation.y = Math.PI * 0.25;
    animGroup.add(pyramidion);

    const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.16 * S, 0.11 * S, 0.022 * S, 1, 2.4, 0.65));
    for (const [fi, [sx, sz]] of [[-1, -1], [1, -1], [-1, 1], [1, 1]].entries()) {
        const fin = makeMesh(`obelisk_cap_finial_${fi + 1}`, finialGeo, matBrass);
        fin.position.set(sx * (capCollarW * 0.47), L.shaftTopY + L.capCollarH + 0.04 * S, sz * (capCollarW * 0.47));
        animGroup.add(fin);
    }
    finialGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.apexY + 0.13 * S, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.02 * S, bobHz: 0.65 }
    });
    const rGem = 0.11 * S;
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.14 * S],
        [rGem, 0],
        [0, 0.16 * S]
    ], 6, null, 18)));
    const apexGem = markNamedPart(makeMesh('obelisk_apex_gem', gemGeo, matGlow, false));
    apexGem.userData.allowFloat = true;
    corePivot.add(apexGem);

    // 4. Optional Structure Knob 1: Plinth-Clamped Corner Braziers
    if (L.hasCornerBraziers) {
        const pedW = 0.42 * S;
        const pedH = 0.56 * S;
        const clampOffset = L.plinthW * 0.5 - pedW * 0.5 - 0.10 * S;
        const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(pedW, pedH, pedW, 0.035 * S, 2, 2.4, 0.82));
        const rBowl = 0.24 * S;
        const bowlGeo = makeLatheProfile([
            [0, 0],
            [rBowl * 0.58, 0],
            [rBowl * 0.88, 0.08 * S],
            [rBowl, 0.18 * S],
            [rBowl * 0.82, 0.20 * S],
            [rBowl * 0.55, 0.09 * S],
            [0, 0.08 * S]
        ], 12, null, 28);
        const emberGeo = makeFaceted(makeSmoothBlob(0.13 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0, seed: 19 }));

        for (const [ci, [sx, sz]] of [[-1, -1], [1, -1], [-1, 1], [1, 1]].entries()) {
            const bx = sx * clampOffset;
            const bz = sz * clampOffset;
            const ped = markNamedPart(makeMesh(`brazier_pedestal_${ci + 1}`, pedGeo, matPlinthStone));
            ped.position.set(bx, L.plinthH + pedH * 0.5 - 0.02 * S, bz);
            const bowl = makeMesh(`brazier_bowl_${ci + 1}`, bowlGeo, matBrass);
            bowl.position.set(bx, L.plinthH + pedH - 0.04 * S, bz);
            const ember = makeMesh(`brazier_ember_${ci + 1}`, emberGeo, matGlow, false);
            ember.position.set(bx, L.plinthH + pedH + 0.09 * S, bz);
            animGroup.add(ped, bowl, ember);
        }
        pedGeo.dispose();
        bowlGeo.dispose();
        emberGeo.dispose();
    }

    // 5. Optional Structure Knob 2: Front Stepped Altar & Hero Asymmetric Ruin Details
    let altarTopY = L.dais1BotY + L.dais1H;
    let altarZ = L.dais1D * 0.5 + 0.18 * S;
    if (L.hasSteppedAltar) {
        const stepSpecs = [
            { idx: 1, w: 1.32 * S, h: 0.11 * S, d: 0.26 * S, y: L.plinthH + 0.045 * S, z: L.dais1D * 0.5 + 0.34 * S },
            { idx: 2, w: 1.24 * S, h: 0.19 * S, d: 0.24 * S, y: L.plinthH + 0.085 * S, z: L.dais1D * 0.5 + 0.15 * S },
            { idx: 3, w: 1.14 * S, h: 0.27 * S, d: 0.22 * S, y: L.plinthH + 0.125 * S, z: L.dais1D * 0.5 - 0.04 * S }
        ];
        for (const st of stepSpecs) {
            const stepMesh = makeMesh(`obelisk_altar_step_${st.idx}`, makeRoundedBox(st.w, st.h, st.d, 0.022 * S, 1, 2.4), matSandstone);
            stepMesh.position.set(0, st.y, st.z);
            animGroup.add(stepMesh);
        }

        const altarW = 0.84 * S;
        const altarH = 0.44 * S;
        const altarD = 0.46 * S;
        altarZ = L.dais2D * 0.5 + 0.24 * S;
        altarTopY = L.dais1BotY + L.dais1H + altarH - 0.02 * S;
        const altarMesh = markNamedPart(makeMesh('obelisk_offering_altar', bakeConvexEdgeHighlight(makeRoundedBox(altarW, altarH, altarD, 0.03 * S, 2, 2.4, 0.92)), matBlackStone));
        altarMesh.position.set(0, L.dais1BotY + L.dais1H + altarH * 0.5 - 0.02 * S, altarZ);
        animGroup.add(altarMesh);

        const sunDiscMat = makeCanvasDecal('mat_altar_sundisc', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.inlay;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = w * 0.06;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.17, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = pal.brass;
            ctx2d.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
            ctx2d.textAlign = 'center';
            ctx2d.fillText('RA', w * 0.5, h * 0.82, w * 0.45);
        }, {
            size: 256, clipCircle: true, roughness: 0.24, metalness: 0.30,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
            nightEmissive: glowHex, nightEmissiveIntensity: 0.90, nightUseAccent: true
        });
        mountSurfaceDecal('obelisk_altar_sundisc', altarMesh, sunDiscMat, [0.34 * S, 0.34 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: altarMesh
        });

        // Hero Asymmetry 1: Left-Flank Leaning Fractured Rune Stele + Chiseled Basalt Boulders
        const steleX = L.plinthW * 0.5 - 0.54 * S;
        const steleZ = 0.24 * S;
        const stele = markNamedPart(makeMesh('obelisk_leaning_stele', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.92 * S, 0.48 * S, 0.03 * S, 2, 2.35, 0.78)), matBlackStone));
        stele.position.set(steleX, L.plinthH + 0.42 * S, steleZ);
        stele.rotation.set(0.03, -0.24, 0.08 + (rand() - 0.5) * 0.03);
        animGroup.add(stele);

        const rock1Geo = makeFaceted(makeSmoothBlob(0.22 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.2, scaleY: 0.75, scaleZ: 1.0, seed: 31 }));
        const rock1 = makeMesh('obelisk_flank_boulder_1', rock1Geo, matPlinthStone);
        rock1.position.set(steleX - 0.16 * S, L.plinthH + 0.11 * S, steleZ + 0.36 * S);
        rock1.rotation.y = 0.42;
        const rock2Geo = makeFaceted(makeSmoothBlob(0.16 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.1, scaleY: 0.80, scaleZ: 1.15, seed: 47 }));
        const rock2 = makeMesh('obelisk_flank_boulder_2', rock2Geo, matBlackStone);
        rock2.position.set(steleX + 0.10 * S, L.plinthH + 0.09 * S, steleZ - 0.34 * S);
        animGroup.add(rock1, rock2);

        // Hero Asymmetry 2: Right-Rear Offering Jars & Plump Vinyl Desert Scrub
        const rJar = 0.14 * S;
        const jarGeo = makeLatheProfile([
            [0, 0],
            [rJar * 0.65, 0],
            [rJar, 0.16 * S],
            [rJar * 0.88, 0.28 * S],
            [rJar * 0.52, 0.35 * S],
            [rJar * 0.64, 0.40 * S],
            [0, 0.40 * S]
        ], 12, null, 28);
        const jarX = -(L.plinthW * 0.5 - 0.52 * S);
        const jarZ = -0.32 * S;
        const jar1 = makeMesh('obelisk_offering_jar_1', jarGeo, matTerracotta);
        jar1.position.set(jarX, L.plinthH - 0.015 * S, jarZ);
        const jar2 = makeMesh('obelisk_offering_jar_2', jarGeo, matTerracotta);
        jar2.position.set(jarX + 0.26 * S, L.plinthH - 0.015 * S, jarZ + 0.18 * S);
        jar2.scale.set(0.78, 0.78, 0.78);
        jar2.rotation.z = 0.06;
        animGroup.add(jar1, jar2);
        jarGeo.dispose();

        const scrubGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.15, scaleX: 1.3, scaleY: 0.76, scaleZ: 1.15, seed: 63 });
        const scrub1 = makeMesh('obelisk_desert_scrub_1', scrubGeo, matScrub);
        scrub1.position.set(jarX - 0.02 * S, L.plinthH + 0.13 * S, jarZ + 0.42 * S);
        const scrub2 = makeMesh('obelisk_desert_scrub_2', scrubGeo, matScrub);
        scrub2.position.set(jarX + 0.20 * S, L.plinthH + 0.10 * S, jarZ - 0.30 * S);
        scrub2.scale.set(0.74, 0.74, 0.74);
        animGroup.add(scrub1, scrub2);
        scrubGeo.dispose();
    }

    // 6. Standard Sockets & Tight Dual-Box Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 - 0.08 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [0, L.apexY + 0.30 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });
    if (L.hasSteppedAltar) {
        addSocket('tabletop_center', animGroup, [0, altarTopY, altarZ], [0, 0, 0], {
            accepts: ['pickup', 'tome', 'prop_small']
        });
    }

    addAutoCollider([plinth, dais1, dais2], { name: 'col_obelisk_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaftMesh, pyramidion], { name: 'col_obelisk_spire', type: 'box', parentNode: animGroup, layer: 'architecture' });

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