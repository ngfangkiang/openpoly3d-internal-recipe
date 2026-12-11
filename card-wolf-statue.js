// Asset: card_wolf_statue | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Tabletop collectible card-game wolf statue on a beveled plinth with an upright gilded card stele,
// sculpted howling wolf silhouette, orbiting rune halo, and 512px procedural card-art decals.

export const meta = {
    id: 'card_wolf_statue',
    name: 'Card Wolf Statue',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tabletop_piece', 'card_totem'],
    sceneTags: ['wolf', 'statue', 'card', 'boardgame', 'tabletop', 'collectible', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        statueHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        hasCardBackdrop: { type: 'boolean', group: 'structure', default: true },
        hasRuneRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arcane Pack Totem',
            values: { rarity: 'epic', accentColor: '', statueHeight: 1.0, hasCardBackdrop: true, hasRuneRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stone Pawn Figure',
            values: { rarity: 'common', accentColor: '', statueHeight: 0.82, hasCardBackdrop: false, hasRuneRing: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Mythic Alpha Relic',
            values: { rarity: 'legendary', accentColor: '', statueHeight: 1.20, hasCardBackdrop: true, hasRuneRing: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Moonlit Lunar Totem',
            values: { rarity: 'epic', accentColor: '#00E5FF', statueHeight: 1.05, hasCardBackdrop: true, hasRuneRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sapphire Card Stand',
            values: { rarity: 'rare', accentColor: '#FF9E2C', statueHeight: 0.95, hasCardBackdrop: true, hasRuneRing: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'tabletop_dice_tray', 'arcane_deck_box', 'carved_owl_totem'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCreatureHeadLoft, evalCreatureHeadPoint, makeSculptedPawOrHoof,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const statueHeight = clamp(options.statueHeight, 0.82, 1.22, 1.0);
    const hasCardBackdrop = options.hasCardBackdrop !== undefined ? Boolean(options.hasCardBackdrop) : true;
    const hasRuneRing = options.hasRuneRing !== undefined ? Boolean(options.hasRuneRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, statueHeight, hasCardBackdrop, hasRuneRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        common: { stone: '#8B929E', stoneDark: '#5B626E', deck: '#3E4B5B', brass: '#9EA7B3', cardBg: '#2C333E', glow: '#7BDFF2' },
        rare: { stone: '#DCE4EE', stoneDark: '#7C8FA6', deck: '#244A7C', brass: '#C7D3E0', cardBg: '#1D3354', glow: '#38B6FF' },
        epic: { stone: '#C9C4D4', stoneDark: '#5C5470', deck: '#3E2759', brass: '#D4A24C', cardBg: '#261C38', glow: '#A371F7' },
        legendary: { stone: '#F2E8D5', stoneDark: '#6A5B4B', deck: '#7A1F2B', brass: '#E6B84C', cardBg: '#331720', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const H = S * statueHeight;
    const L = strictLayout({
        S, H,
        plinthW: 0.28 * S,
        plinthD: 0.24 * S,
        plinthBaseH: 0.036 * S,
        plinthUpperH: 0.030 * S,
        plinthTopY: 0.066 * S,
        wolfBaseY: 0.058 * S,
        wolfChestY: 0.058 * S + 0.148 * H,
        wolfChestZ: 0.022 * S,
        wolfHaunchY: 0.058 * S + 0.056 * H,
        wolfHaunchZ: -0.036 * S,
        headLen: 0.116 * H,
        craniumW: 0.072 * H,
        craniumH: 0.068 * H,
        snoutW: 0.036 * H,
        snoutH: 0.034 * H,
        steleW: 0.228 * S,
        steleH: 0.355 * H,
        steleD: 0.020 * S,
        steleZ: -0.088 * S,
        rHaloInner: 0.172 * S,
        rHaloOuter: 0.184 * S,
        ringY: 0.066 * S + 0.150 * H,
        ringZ: -0.010 * S,
        coreY: 0.058 * S + 0.140 * H,
        coreZ: 0.068 * S,
        totalH: 0.066 * S + (hasCardBackdrop ? 0.390 * H : 0.310 * H)
    });

    // ---- Materials (5-Tier PBR Roughness Ladder: 0.86 stone -> 0.12 crystal) ----
    const matStone = makeMat('mat_wolf_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStoneDark = makeMat('mat_plinth_slate', 'secondary_trim', {
        color: pal.stoneDark, roughness: 0.74, metalness: 0.04, microKind: 'stone'
    });
    const matDeck = makeMat('mat_plinth_velvet', 'cloth_accent', {
        color: pal.deck, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_card_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCardSlab = makeMat('mat_card_slab', 'primary_surface', {
        color: pal.cardBg, roughness: 0.44, metalness: 0.08
    });
    const matRuneCore = makeMat('mat_wolf_rune_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wolf_stone) matByName.mat_wolf_stone.color.set(p.stone);
        if (matByName.mat_plinth_slate) matByName.mat_plinth_slate.color.set(p.stoneDark);
        if (matByName.mat_plinth_velvet) matByName.mat_plinth_velvet.color.set(p.deck);
        if (matByName.mat_card_brass) matByName.mat_card_brass.color.set(p.brass);
        if (matByName.mat_card_slab) matByName.mat_card_slab.color.set(p.cardBg);
        if (matByName.mat_wolf_rune_core) {
            matByName.mat_wolf_rune_core.color.set(g);
            setDayEmissive(matByName.mat_wolf_rune_core, g, 0.32);
            setNightEmissive(matByName.mat_wolf_rune_core, g, 1.55);
        }
    });

    // ---- 1. Stepped Tabletop Card Plinth ----
    const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthBaseH, L.plinthD, 0.012 * S, 2, 2.35, 0.94));
    const plinthBase = makeMesh('plinth_base_tier', baseGeo, matStoneDark);
    plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
    animGroup.add(markNamedPart(plinthBase));
    baseGeo.dispose();

    const upperW = L.plinthW - 0.024 * S;
    const upperD = L.plinthD - 0.024 * S;
    const upperGeo = bakeConvexEdgeHighlight(makeRoundedBox(upperW, L.plinthUpperH, upperD, 0.010 * S, 2, 2.40, 0.96));
    const plinthUpper = makeMesh('plinth_upper_tier', upperGeo, matBrass);
    plinthUpper.position.set(0, L.plinthBaseH + L.plinthUpperH * 0.5 - 0.004 * S, 0);
    animGroup.add(markNamedPart(plinthUpper));
    upperGeo.dispose();

    const deckH = 0.012 * S;
    const deckGeo = makeRoundedBox(upperW - 0.022 * S, deckH, upperD - 0.022 * S, 0.005 * S, 1, 2.2);
    const plinthDeck = makeMesh('plinth_velvet_deck', deckGeo, matDeck);
    plinthDeck.position.set(0, L.plinthTopY - deckH * 0.5 + 0.002 * S, 0);
    animGroup.add(plinthDeck);
    deckGeo.dispose();

    // Plinth corner brass studs
    const footStudGeo = makeRoundedBox(0.024 * S, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.3);
    let cornerIdx = 0;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            cornerIdx++;
            const stud = makeMesh(`plinth_corner_clasp_${cornerIdx}`, footStudGeo, matBrass);
            stud.position.set(sx * (L.plinthW * 0.5 - 0.014 * S), L.plinthBaseH * 0.48, sz * (L.plinthD * 0.5 - 0.014 * S));
            animGroup.add(stud);
        }
    }
    footStudGeo.dispose();

    // Front brass title plaque + unobstructed decal
    const plaqueW = 0.125 * S;
    const plaqueH = 0.026 * S;
    const plaqueD = 0.010 * S;
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.003 * S, 1, 2.2));
    const plaqueMesh = makeMesh('plinth_nameplate', plaqueGeo, matBrass);
    plaqueMesh.position.set(0, L.plinthBaseH * 0.52, L.plinthD * 0.5 + plaqueD * 0.30);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_plinth_nameplate_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E1A26';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LUPUS · IV', w * 0.5, h * 0.52, w * 0.84);
    }, { width: 512, height: 128, roughness: 0.34, metalness: 0.20, transparent: false });
    mountSurfaceDecal('plinth_nameplate_decal', plaqueMesh, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.78], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // ---- 2. Sculpted Seated Howling Wolf Statue ----
    const wolfGroup = makeGroup('wolf_statue_group');
    animGroup.add(wolfGroup);

    // Upright seated canine torso loft (haunches -> waist -> proud broad chest)
    const torsoPath = [
        [0, L.wolfBaseY + 0.016 * H, -0.056 * S],
        [0, L.wolfBaseY + 0.055 * H, -0.036 * S],
        [0, L.wolfBaseY + 0.105 * H, -0.008 * S],
        [0, L.wolfChestY, L.wolfChestZ],
        [0, L.wolfChestY + 0.034 * H, L.wolfChestZ + 0.010 * S]
    ];
    const torsoStations = [
        { t: 0.00, profile: 'circle', scaleX: 0.044 * S, scaleY: 0.038 * H },
        { t: 0.28, profile: 'circle', scaleX: 0.056 * S, scaleY: 0.052 * H },
        { t: 0.58, profile: 'circle', scaleX: 0.046 * S, scaleY: 0.046 * H },
        { t: 0.84, profile: 'circle', scaleX: 0.058 * S, scaleY: 0.056 * H },
        { t: 1.00, profile: 'circle', scaleX: 0.034 * S, scaleY: 0.034 * H }
    ];
    const torsoGeo = bakeConvexEdgeHighlight(makeLoftSurface(torsoPath, torsoStations, {
        tubularSeg: 14, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    }));
    wolfGroup.add(markNamedPart(makeMesh('wolf_torso', torsoGeo, matStone)));
    torsoGeo.dispose();

    // Sculpted chest mane / fur ruff tufts
    const ruffSpecs = [
        ['wolf_ruff_center', [0, L.wolfChestY + 0.022 * H, L.wolfChestZ + 0.032 * S], [0, L.wolfChestY - 0.038 * H, L.wolfChestZ + 0.052 * S], [0.028 * S, 0.018 * S, 0.005 * S]],
        ['wolf_ruff_l', [0.032 * S, L.wolfChestY + 0.020 * H, L.wolfChestZ + 0.022 * S], [0.052 * S, L.wolfChestY - 0.026 * H, L.wolfChestZ + 0.038 * S], [0.022 * S, 0.014 * S, 0.005 * S]],
        ['wolf_ruff_r', [-0.032 * S, L.wolfChestY + 0.020 * H, L.wolfChestZ + 0.022 * S], [-0.052 * S, L.wolfChestY - 0.026 * H, L.wolfChestZ + 0.038 * S], [0.022 * S, 0.014 * S, 0.005 * S]]
    ];
    for (const [rName, p0, p1, rArr] of ruffSpecs) {
        const pMid = [(p0[0] + p1[0]) * 0.5, (p0[1] + p1[1]) * 0.5 + 0.006 * H, (p0[2] + p1[2]) * 0.5 + 0.008 * S];
        const rGeo = makeTaperedTube([p0, pMid, p1], rArr, 8, 8, { profile: 'd_trim', normalHint: [0, 0, 1] });
        wolfGroup.add(makeMesh(rName, rGeo, matStone));
        rGeo.dispose();
    }

    // Neck rising cleanly from upper chest to head hinge
    const neckBase = [0, L.wolfChestY + 0.014 * H, L.wolfChestZ + 0.004 * S];
    const neckMid = [0, L.wolfChestY + 0.054 * H, L.wolfChestZ + 0.010 * S];
    const neckTop = [0, L.wolfChestY + 0.088 * H, L.wolfChestZ + 0.006 * S];
    const neckGeo = makeTaperedTube([neckBase, neckMid, neckTop], [0.038 * S, 0.032 * S, 0.027 * S], 10, 12);
    wolfGroup.add(markNamedPart(makeMesh('wolf_neck', neckGeo, matStone)));
    neckGeo.dispose();

    // Sculpted brass rune collar + energy core_pivot
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0.033 * S, 0], [0.044 * S, 0.004 * H], [0.044 * S, 0.018 * H], [0.033 * S, 0.022 * H]
    ], 16));
    const collarMesh = makeMesh('wolf_rune_collar', collarGeo, matBrass);
    collarMesh.position.set(0, L.wolfChestY + 0.024 * H, L.wolfChestZ + 0.010 * S);
    collarMesh.rotation.x = 0.24;
    wolfGroup.add(collarMesh);
    collarGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 1.2 }
    });
    const coreGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0));
    coreGemGeo.scale(0.85, 1.35, 0.65);
    corePivot.add(markNamedPart(makeMesh('wolf_chest_rune_core', coreGemGeo, matRuneCore, false)));
    coreGemGeo.dispose();

    // Sculpted Canine Wolf Head (mounted on tilted offset group at neck top)
    const headSpec = {
        headProfile: 'canine_fox',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.005 * H,
        browRidge: 0.22,
        orbitIndent: 0.16,
        cheekboneFlare: 0.24
    };
    const headAnchor = makeGroup('wolf_head_anchor');
    headAnchor.position.set(neckTop[0], neckTop[1] - 0.004 * H, neckTop[2]);
    wolfGroup.add(headAnchor);
    const headTilt = makeOffsetGroup(headAnchor, 'wolf_head_tilt_offset', { rot: [-0.24, 0, 0] });

    const headGeo = bakeConvexEdgeHighlight(makeCreatureHeadLoft(headSpec));
    headTilt.add(markNamedPart(makeMesh('wolf_head', headGeo, matStone)));
    headGeo.dispose();

    // Nose tip on snout
    const nosePt = evalCreatureHeadPoint(headSpec, 0.98, 0, 0.003 * S);
    const noseGeo = makeSmoothBlob(0.011 * H, { scaleX: 1.15, scaleY: 0.82, scaleZ: 0.92, amp: 0.04 });
    const noseMesh = makeMesh('wolf_nose_tip', noseGeo, matStoneDark);
    noseMesh.position.set(nosePt[0], nosePt[1], nosePt[2]);
    headTilt.add(noseMesh);
    noseGeo.dispose();

    // Glowing inlaid gemstone eyes & carved brow ridges
    const rEye = 0.0085 * H;
    const eyeGeo = new THREE.SphereGeometry(rEye, 10, 8);
    const browGeo = makeRoundedBox(0.020 * H, 0.007 * H, 0.012 * H, 0.002 * H, 1, 2.2);
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const eyePt = evalCreatureHeadPoint(headSpec, 0.44, sgn * 48, 0.001 * S);
        const eyeMesh = makeMesh(`wolf_eye_${sideTag}`, eyeGeo, matRuneCore, false);
        eyeMesh.position.set(eyePt[0], eyePt[1], eyePt[2]);
        eyeMesh.scale.set(0.85, 0.72, 0.95);
        headTilt.add(eyeMesh);

        const browPt = evalCreatureHeadPoint(headSpec, 0.42, sgn * 38, 0.004 * S);
        const browMesh = makeMesh(`wolf_brow_${sideTag}`, browGeo, matStone);
        browMesh.position.set(browPt[0], browPt[1] + 0.008 * H, browPt[2]);
        browMesh.rotation.set(0.18, sgn * 0.35, -sgn * 0.22);
        headTilt.add(browMesh);
    }
    eyeGeo.dispose();
    browGeo.dispose();

    // Pointed sculpted wolf ears + inner ear detail
    const earShape = [
        [-0.014 * H, 0], [0.014 * H, 0], [0.009 * H, 0.034 * H], [0, 0.056 * H], [-0.009 * H, 0.034 * H]
    ];
    const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earShape, 0.012 * H, 0.003 * H, { bevelSegments: 2 }));
    const earInnerShape = [
        [-0.007 * H, 0.006 * H], [0.007 * H, 0.006 * H], [0, 0.040 * H]
    ];
    const earInnerGeo = makeBeveledExtrude(earInnerShape, 0.005 * H, 0.0015 * H, { bevelSegments: 1 });
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const earPt = evalCreatureHeadPoint(headSpec, 0.16, sgn * 36, -0.006 * H);
        const earGrp = makeGroup(`wolf_ear_${sideTag}_grp`);
        earGrp.position.set(earPt[0], earPt[1], earPt[2]);
        earGrp.rotation.set(-0.14, sgn * 0.28, -sgn * 0.20);
        earGrp.add(makeMesh(`wolf_ear_${sideTag}`, earGeo, matStone));
        const inner = makeMesh(`wolf_ear_inner_${sideTag}`, earInnerGeo, matStoneDark);
        inner.position.set(0, 0, 0.005 * H);
        earGrp.add(inner);
        headTilt.add(earGrp);
    }
    earGeo.dispose();
    earInnerGeo.dispose();

    // Cheek fur flares
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const ck0 = evalCreatureHeadPoint(headSpec, 0.36, sgn * 82, -0.004 * H);
        const ck1 = [ck0[0] + sgn * 0.022 * H, ck0[1] - 0.012 * H, ck0[2] - 0.024 * H];
        const ckGeo = makeTaperedTube([ck0, ck1], [0.012 * H, 0.004 * H], 6, 6);
        headTilt.add(makeMesh(`wolf_cheek_ruff_${sideTag}`, ckGeo, matStone));
        ckGeo.dispose();
    }

    // Braced forelegs + sculpted canine paws planted on plinth
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const shX = sgn * 0.044 * S;
        const pawX = sgn * 0.036 * S;
        const legPts = [
            [shX, L.wolfChestY + 0.002 * H, L.wolfChestZ + 0.004 * S],
            [shX * 0.94, L.wolfBaseY + 0.075 * H, L.wolfChestZ + 0.020 * S],
            [pawX, L.plinthTopY + 0.008 * S, L.wolfChestZ + 0.032 * S]
        ];
        const forelegGeo = makeTaperedTube(legPts, [0.024 * S, 0.019 * S, 0.016 * S], 10, 10);
        wolfGroup.add(markNamedPart(makeMesh(`wolf_foreleg_${sideTag}`, forelegGeo, matStone)));
        forelegGeo.dispose();

        const pawGrp = makeSculptedPawOrHoof(`wolf_forepaw_${sideTag}`, 'canine_paw', {
            primary: matStone, claw: matBrass, pad: matStoneDark
        }, { scale: 0.36 * S });
        pawGrp.position.set(pawX, L.plinthTopY - 0.002 * S, L.wolfChestZ + 0.040 * S);
        wolfGroup.add(pawGrp);
    }

    // Seated haunches + hind paws
    const haunchGeo = makeSmoothBlob(0.044 * S, { scaleX: 0.78, scaleY: 1.05, scaleZ: 1.15, amp: 0.05, seed: 17 });
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const haunch = makeMesh(`wolf_haunch_${sideTag}`, haunchGeo, matStone);
        haunch.position.set(sgn * 0.044 * S, L.wolfHaunchY, L.wolfHaunchZ);
        haunch.rotation.set(0.22, sgn * 0.16, 0);
        wolfGroup.add(haunch);

        const hindPaw = makeSculptedPawOrHoof(`wolf_hindpaw_${sideTag}`, 'canine_paw', {
            primary: matStone, claw: matBrass, pad: matStoneDark
        }, { scale: 0.34 * S });
        hindPaw.position.set(sgn * 0.056 * S, L.plinthTopY - 0.002 * S, L.wolfHaunchZ + 0.036 * S);
        hindPaw.rotation.y = sgn * 0.28;
        wolfGroup.add(hindPaw);
    }
    haunchGeo.dispose();

    // Asymmetric curled bushy tail sweeping around right flank
    const tailPts = [
        [0, L.wolfBaseY + 0.026 * H, -0.060 * S],
        [-0.044 * S, L.plinthTopY + 0.022 * S, -0.068 * S],
        [-0.082 * S, L.plinthTopY + 0.024 * S, -0.030 * S],
        [-0.088 * S, L.plinthTopY + 0.028 * S, 0.022 * S],
        [-0.066 * S, L.plinthTopY + 0.036 * S, 0.056 * S]
    ];
    const tailGeo = makeTaperedTube(tailPts, [0.020 * S, 0.026 * S, 0.028 * S, 0.022 * S, 0.009 * S], 14, 10);
    wolfGroup.add(markNamedPart(makeMesh('wolf_curled_tail', tailGeo, matStone)));
    tailGeo.dispose();

    // ---- 3. Upright Ornate Playing-Card Stele Backdrop (Structure Knob) ----
    if (hasCardBackdrop) {
        const steleGroup = makeGroup('card_stele_group');
        animGroup.add(steleGroup);
        const steleCenterY = L.plinthTopY + L.steleH * 0.5 - 0.010 * S;

        // Outer gilded brass frame
        const frameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.steleW, L.steleH, L.steleD, 0.014 * S, 2, 2.3));
        const steleFrame = makeMesh('card_stele_frame', frameGeo, matBrass);
        steleFrame.position.set(0, steleCenterY, L.steleZ);
        steleGroup.add(markNamedPart(steleFrame));
        frameGeo.dispose();

        // Inner card face slab (stepped in X/Y by 0.018*S, slightly proud in Z by 0.006*S -> zero coplanar overlap)
        const slabW = L.steleW - 0.024 * S;
        const slabH = L.steleH - 0.024 * S;
        const slabD = L.steleD + 0.006 * S;
        const slabGeo = makeRoundedBox(slabW, slabH, slabD, 0.008 * S, 2, 2.2);
        const steleSlab = makeMesh('card_stele_slab', slabGeo, matCardSlab);
        steleSlab.position.set(0, steleCenterY, L.steleZ);
        steleGroup.add(markNamedPart(steleSlab));
        slabGeo.dispose();

        // 4 brass corner brackets on the card stele
        const brkGeo = makeRoundedBox(0.026 * S, 0.026 * S, L.steleD + 0.012 * S, 0.004 * S, 1, 2.2);
        let bIdx = 0;
        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                bIdx++;
                const brk = makeMesh(`card_stele_corner_${bIdx}`, brkGeo, matBrass);
                brk.position.set(sx * (L.steleW * 0.5 - 0.012 * S), steleCenterY + sy * (L.steleH * 0.5 - 0.012 * S), L.steleZ);
                steleGroup.add(brk);
            }
        }
        brkGeo.dispose();

        // Top crescent/diamond finial crowning the card stele
        const finialPts = [
            [-0.024 * S, 0], [0.024 * S, 0], [0.014 * S, 0.024 * H], [0, 0.044 * H], [-0.014 * S, 0.024 * H]
        ];
        const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finialPts, 0.014 * S, 0.003 * S, { bevelSegments: 2 }));
        const finial = makeMesh('card_stele_finial', finialGeo, matBrass);
        finial.position.set(0, L.plinthTopY + L.steleH - 0.014 * S, L.steleZ);
        steleGroup.add(finial);
        finialGeo.dispose();

        const finialGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0));
        const finialGem = makeMesh('card_stele_finial_gem', finialGemGeo, matRuneCore, false);
        finialGem.position.set(0, L.plinthTopY + L.steleH + 0.008 * H, L.steleZ + 0.008 * S);
        steleGroup.add(finialGem);
        finialGemGeo.dispose();

        // Front unobstructed upper header crest decal (positioned cleanly above wolf ear tips)
        const matCardHeaderDecal = makeCanvasDecal('mat_card_front_crest_decal', (ctx, w, h) => {
            ctx.fillStyle = pal.cardBg;
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = '#E6B84C';
            ctx.lineWidth = 10;
            ctx.strokeRect(14, 14, w - 28, h - 28);
            // Crescent moon emblem
            ctx.fillStyle = '#FFF6E5';
            ctx.beginPath();
            ctx.arc(w * 0.5, h * 0.44, h * 0.24, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = pal.cardBg;
            ctx.beginPath();
            ctx.arc(w * 0.56, h * 0.39, h * 0.20, 0, Math.PI * 2);
            ctx.fill();
            // Corner diamond suit pips
            ctx.fillStyle = '#E6B84C';
            for (const px of [w * 0.14, w * 0.86]) {
                ctx.beginPath();
                ctx.moveTo(px, h * 0.28);
                ctx.lineTo(px + 22, h * 0.50);
                ctx.lineTo(px, h * 0.72);
                ctx.lineTo(px - 22, h * 0.50);
                ctx.closePath();
                ctx.fill();
            }
            ctx.fillStyle = '#E6B84C';
            ctx.font = 'bold 34px Georgia, serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('ALPHA PACK', w * 0.5, h * 0.82, w * 0.72);
        }, { width: 512, height: 256, roughness: 0.36, metalness: 0.16, transparent: false });
        mountSurfaceDecal('card_front_crest_decal', steleSlab, matCardHeaderDecal, [slabW * 0.86, slabH * 0.26], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [0, slabH * 0.32], conformToSurface: 'auto', parent: steleGroup
        });

        // Full unobstructed ornate card-back filigree decal on rear face (-z) for back_34 polish
        const matCardBackDecal = makeCanvasDecal('mat_card_back_filigree_decal', (ctx, w, h) => {
            ctx.fillStyle = pal.cardBg;
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = '#D4A24C';
            ctx.lineWidth = 12;
            ctx.strokeRect(20, 20, w - 40, h - 40);
            ctx.lineWidth = 4;
            ctx.strokeRect(38, 38, w - 76, h - 76);
            // Central symmetrical compass / wolf-star medallion
            ctx.save();
            ctx.translate(w * 0.5, h * 0.5);
            ctx.strokeStyle = '#E6B84C';
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.arc(0, 0, w * 0.28, 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(0, 0, w * 0.19, 0, Math.PI * 2);
            ctx.stroke();
            for (let i = 0; i < 8; i++) {
                const a = (i * Math.PI) / 4;
                ctx.beginPath();
                ctx.moveTo(Math.cos(a) * w * 0.06, Math.sin(a) * w * 0.06);
                ctx.lineTo(Math.cos(a) * w * 0.34, Math.sin(a) * w * 0.34);
                ctx.stroke();
            }
            ctx.fillStyle = '#FFF6E5';
            ctx.beginPath();
            ctx.moveTo(0, -w * 0.12);
            ctx.lineTo(w * 0.09, 0);
            ctx.lineTo(0, w * 0.12);
            ctx.lineTo(-w * 0.09, 0);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
            // Top & bottom Roman numerals
            ctx.fillStyle = '#E6B84C';
            ctx.font = 'bold 42px Georgia, serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('IV', w * 0.5, h * 0.13, w * 0.5);
            ctx.fillText('IV', w * 0.5, h * 0.87, w * 0.5);
        }, { width: 512, height: 768, roughness: 0.38, metalness: 0.18, transparent: false });
        mountSurfaceDecal('card_back_filigree_decal', steleSlab, matCardBackDecal, [slabW * 0.88, slabH * 0.88], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: steleGroup
        });
    }

    // ---- 4. Orbiting Arcane Rune Halo & Mini Corner Cards (Structure Knob) ----
    if (hasRuneRing) {
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.ringY, L.ringZ], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y' }
        });
        const rMid = (L.rHaloInner + L.rHaloOuter) * 0.5;
        const rTube = (L.rHaloOuter - L.rHaloInner) * 0.5;
        const haloPts = [];
        for (let i = 0; i <= 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            haloPts.push([Math.cos(a) * rMid, 0, Math.sin(a) * rMid]);
        }
        const haloGeo = makeTaperedTube(haloPts, rTube, 28, 8, { closed: true, profile: 'strap', normalHint: [0, 1, 0] });
        const haloMesh = makeMesh('arcane_rune_halo', haloGeo, matBrass);
        haloMesh.userData.allowFloat = true;
        ringPivot.add(markNamedPart(haloMesh));
        haloGeo.dispose();

        const pipGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const pip = makeMesh(`halo_suit_gem_${i + 1}`, pipGeo, matRuneCore, false);
            pip.position.set(Math.cos(a) * rMid, 0, Math.sin(a) * rMid);
            pip.userData.allowFloat = true;
            ringPivot.add(pip);
        }
        pipGeo.dispose();

        // Asymmetric mini standing tabletop cards tucked at front-left & front-right deck corners
        const miniCardGeo = makeRoundedBox(0.032 * S, 0.046 * S, 0.005 * S, 0.002 * S, 1, 2.1);
        const cardClipGeo = makeRoundedBox(0.018 * S, 0.012 * S, 0.014 * S, 0.002 * S, 1, 2.1);
        for (const [tag, cx, cz, ry, rz] of [
            ['l', 0.095 * S, 0.072 * S, -0.45, 0.06],
            ['r', -0.098 * S, 0.066 * S, 0.52, -0.08]
        ]) {
            const clip = makeMesh(`mini_card_clip_${tag}`, cardClipGeo, matBrass);
            clip.position.set(cx, L.plinthTopY + 0.004 * S, cz);
            clip.rotation.y = ry;
            animGroup.add(clip);

            const mCard = makeMesh(`mini_tabletop_card_${tag}`, miniCardGeo, matCardSlab);
            mCard.position.set(cx, L.plinthTopY + 0.026 * S, cz);
            mCard.rotation.set(-0.12, ry, rz);
            animGroup.add(mCard);
        }
        miniCardGeo.dispose();
        cardClipGeo.dispose();
    }

    // ---- 5. Standard Pickup Socket & Analytical Collider ----
    addSocket('pickup_center', animGroup, [0, L.totalH * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_card_wolf_statue', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}