// Asset: card_beast_figurine | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Tabletop collectible card-beast vinyl figurine perched on a gilded summoning plinth with optional trading card backdrop and orbiting rarity halo.

export const meta = {
    id: 'card_beast_figurine',
    name: 'Card Beast Figurine',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tabletop_piece', 'boardgame_token'],
    sceneTags: ['boardgame', 'card', 'beast', 'figurine', 'miniature', 'collectible', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        beastHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasCardBackdrop: { type: 'boolean', group: 'structure', default: true },
        hasRarityRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Epic Card Beast',
            values: { rarity: 'epic', accentColor: '', beastHeight: 1.0, hasCardBackdrop: true, hasRarityRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Tabletop Mini',
            values: { rarity: 'common', accentColor: '', beastHeight: 0.85, hasCardBackdrop: false, hasRarityRing: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Foil Collector',
            values: { rarity: 'legendary', accentColor: '', beastHeight: 1.20, hasCardBackdrop: true, hasRarityRing: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Arcane Night Summon',
            values: { rarity: 'rare', accentColor: '#00E5FF', beastHeight: 1.05, hasCardBackdrop: true, hasRarityRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Card Standee Edition',
            values: { rarity: 'legendary', accentColor: '#FF9E2C', beastHeight: 1.10, hasCardBackdrop: true, hasRarityRing: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['runic_d20_polyhedral_die', 'gilded_card_deck_box', 'tabletop_mana_token_stack', 'arcane_battle_mat_scroll'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildStylizedEye, makeSculptedPawOrHoof,
        makeCanvasDecal, mountSurfaceDecal, inferPropVfxRoleProfile,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const beastHeight = clamp(options.beastHeight, 0.85, 1.20, 1.0);
    const hasCardBackdrop = options.hasCardBackdrop !== undefined ? Boolean(options.hasCardBackdrop) : true;
    const hasRarityRing = options.hasRarityRing !== undefined ? Boolean(options.hasRarityRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, beastHeight, hasCardBackdrop, hasRarityRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        common: { body: '#3B8C5A', belly: '#EADCC2', velvet: '#2E4C3E', metal: '#B8C4D0', gem: '#38E58C', cardBg: '#1F2C27', label: 'COMMON', stars: 2, atk: '1400' },
        rare: { body: '#2F6FD6', belly: '#EEF4FA', velvet: '#233863', metal: '#C6D2DF', gem: '#00E5FF', cardBg: '#1A243B', label: 'RARE', stars: 4, atk: '2100' },
        epic: { body: '#6D3FC7', belly: '#F4E8D4', velvet: '#3A235C', metal: '#D4A24C', gem: '#FF3B6B', cardBg: '#251B38', label: 'EPIC', stars: 6, atk: '2800' },
        legendary: { body: '#C93B4B', belly: '#FFF2D6', velvet: '#521D27', metal: '#E6B84C', gem: '#FF9E2C', cardBg: '#32181E', label: 'LEGEND', stars: 8, atk: '3500' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const gemHex = resolveHex(accentColor, pal.gem);

    const H = S * beastHeight;
    const L = strictLayout({
        S,
        H,
        rBase: 0.145 * S,
        rDeck: 0.122 * S,
        baseH: 0.056 * S,
        baseTopY: 0.056 * S,
        bodyLen: 0.155 * S,
        chestRx: 0.056 * S,
        chestRy: 0.052 * H,
        bodyCenterY: 0.056 * S + 0.118 * H,
        bodyZ: 0.012 * S,
        headLen: 0.115 * S,
        craniumW: 0.088 * S,
        craniumH: 0.078 * H,
        snoutW: 0.054 * S,
        snoutH: 0.044 * H,
        headY: 0.056 * S + 0.215 * H,
        headZ: 0.072 * S,
        rEye: 0.017 * S,
        cardW: 0.215 * S,
        cardH: 0.305 * H,
        cardD: 0.016 * S,
        cardInnerW: 0.184 * S,
        cardInnerH: 0.268 * H,
        cardInnerD: 0.009 * S,
        cardZ: -0.092 * S,
        rRing: 0.206 * S,
        ringY: 0.056 * S + 0.185 * H,
        totalH: 0.056 * S + (hasCardBackdrop ? 0.345 * H : 0.295 * H)
    });

    const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: '#3F4652', roughness: 0.86, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matVelvet = makeMat('mat_plinth_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matBody = makeMat('mat_beast_body', 'organic_skin', {
        color: pal.body, roughness: 0.44, metalness: 0.04, microKind: 'scales', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_beast_belly', 'secondary_trim', {
        color: pal.belly, roughness: 0.56, metalness: 0.02, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_brass_frame', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCardStock = makeMat('mat_card_stock', 'primary_surface', {
        color: pal.cardBg, roughness: 0.34, metalness: 0.16
    });
    const matGem = makeMat('mat_mana_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.14,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_beast_body) matByName.mat_beast_body.color.set(p.body);
        if (matByName.mat_beast_belly) matByName.mat_beast_belly.color.set(p.belly);
        if (matByName.mat_plinth_velvet) matByName.mat_plinth_velvet.color.set(p.velvet);
        if (matByName.mat_brass_frame) matByName.mat_brass_frame.color.set(p.metal);
        if (matByName.mat_card_stock) matByName.mat_card_stock.color.set(p.cardBg);
        if (matByName.mat_mana_gem) {
            matByName.mat_mana_gem.color.set(g);
            setDayEmissive(matByName.mat_mana_gem, g, 0.30);
            setNightEmissive(matByName.mat_mana_gem, g, 1.35);
        }
    });

    // 1. Stepped Tabletop Collector Plinth
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase, 0.018 * S],
        [L.rBase * 0.92, 0.028 * S],
        [L.rBase * 0.90, L.baseH - 0.008 * S],
        [L.rDeck, L.baseH],
        [0, L.baseH]
    ], 8));
    const plinthMesh = markNamedPart(makeMesh('plinth_stone_base', plinthGeo, matStone));
    plinthMesh.rotation.y = Math.PI / 8;
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const plinthRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rDeck * 0.95, L.baseH - 0.004 * S],
        [L.rDeck * 1.03, L.baseH - 0.004 * S],
        [L.rDeck * 1.03, L.baseH + 0.009 * S],
        [L.rDeck * 0.93, L.baseH + 0.009 * S]
    ], 8));
    const plinthRim = makeMesh('plinth_brass_rim', plinthRimGeo, matBrass);
    plinthRim.rotation.y = Math.PI / 8;
    animGroup.add(plinthRim);
    plinthRimGeo.dispose();

    const deckGeo = makeLatheProfile([
        [0, L.baseH - 0.002 * S],
        [L.rDeck * 0.91, L.baseH - 0.002 * S],
        [L.rDeck * 0.91, L.baseH + 0.005 * S],
        [0, L.baseH + 0.005 * S]
    ], 8);
    const deckMesh = markNamedPart(makeMesh('plinth_velvet_deck', deckGeo, matVelvet));
    deckMesh.rotation.y = Math.PI / 8;
    animGroup.add(deckMesh);
    deckGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.036 * S, 0.006 * S, 2, 2.3));
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const foot = makeMesh(`plinth_corner_clasp_${i + 1}`, footGeo, matBrass);
        foot.position.set(Math.cos(ang) * L.rBase * 0.88, 0.011 * S, Math.sin(ang) * L.rBase * 0.88);
        foot.rotation.y = -ang + Math.PI * 0.25;
        animGroup.add(foot);
    }
    footGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.034 * S, 0.016 * S, 0.004 * S, 2, 2.4));
    const plaqueMesh = markNamedPart(makeMesh('plinth_front_plaque', plaqueGeo, matBrass));
    plaqueMesh.position.set(0, 0.027 * S, L.rBase * 0.91);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('decal_plinth_plate', (ctx, w, h) => {
        ctx.fillStyle = '#1E2330';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`ATK ${pal.atk}  |  ${pal.label}`, w * 0.5, h * 0.52, w - 28);
    }, { width: 256, height: 96, roughness: 0.28, metalness: 0.20, transparent: false });
    mountSurfaceDecal('plinth_plaque_decal', plaqueMesh, matPlaqueDecal, [0.104 * S, 0.025 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // Sculpted terrain crystal outcrop under beast paws
    const rockGeo = makeFaceted(makeRoundedBox(0.088 * S, 0.032 * S, 0.082 * S, 0.014 * S, 2, 2.1, 0.82));
    const rockMesh = makeMesh('plinth_summon_crag', rockGeo, matStone);
    rockMesh.position.set(-0.006 * S, L.baseTopY + 0.012 * S, 0.010 * S);
    rockMesh.rotation.y = 0.24;
    animGroup.add(rockMesh);
    rockGeo.dispose();

    const shardGeo = makeFaceted(makeLatheProfile([
        [0, 0], [0.016 * S, 0.014 * S], [0.011 * S, 0.048 * S], [0, 0.068 * S]
    ], 5));
    for (const [idx, sx, sz, rx, rz, sc] of [
        [1, -0.072, 0.028, 0.18, 0.34, 1.0],
        [2, 0.074, 0.016, -0.14, -0.32, 0.84],
        [3, -0.056, -0.032, -0.22, 0.24, 0.72]
    ]) {
        const shard = makeMesh(`plinth_mana_shard_${idx}`, shardGeo, matGem);
        shard.position.set(sx * S, L.baseTopY - 0.002 * S, sz * S);
        shard.rotation.set(rx, idx * 0.9, rz);
        shard.scale.setScalar(sc);
        animGroup.add(shard);
    }
    shardGeo.dispose();

    // 2. Vinyl Chibi Card Beast Figurine
    const beastGroup = makeGroup('card_beast_body_group');
    animGroup.add(beastGroup);

    const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 0.78, 0.86, 0.018 * H, {
        proportionMode: 'chibi_steed', dorsalRidge: 0.008 * S, sternalKeel: 0.006 * S, bellyFlat: 0.08
    });
    const torsoGeo = torsoSpec.makeTorsoGeo({ tubularSeg: 14, radialSeg: 14, smoothCapNormals: true });
    const torsoMesh = markNamedPart(makeMesh('beast_torso', torsoGeo, matBody));
    torsoMesh.position.set(0, L.bodyCenterY, L.bodyZ);
    torsoMesh.rotation.x = -0.24;
    beastGroup.add(torsoMesh);
    torsoGeo.dispose();

    const bellyPlateGeo = makeRoundedBox(L.chestRx * 1.25, L.chestRy * 1.15, L.bodyLen * 0.56, 0.018 * S, 2, 2.4);
    const bellyPlate = makeMesh('beast_chest_plastron', bellyPlateGeo, matBelly);
    bellyPlate.position.set(0, L.bodyCenterY - 0.012 * H, L.bodyZ + L.bodyLen * 0.16);
    bellyPlate.rotation.x = -0.34;
    beastGroup.add(bellyPlate);
    bellyPlateGeo.dispose();

    // Chest Brass Collar & Energy Core Pivot
    const chestCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0.014 * S, -0.006 * S], [0.028 * S, -0.006 * S], [0.030 * S, 0.008 * S], [0.018 * S, 0.010 * S], [0.014 * S, 0.004 * S]
    ], 8));
    const chestCollar = makeMesh('beast_chest_bezel', chestCollarGeo, matBrass);
    chestCollar.position.set(0, L.bodyCenterY + 0.010 * H, L.bodyZ + L.bodyLen * 0.44);
    chestCollar.rotation.x = Math.PI * 0.42;
    beastGroup.add(chestCollar);
    chestCollarGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.bodyCenterY + 0.012 * H, L.bodyZ + L.bodyLen * 0.47], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0.002, bobHz: 1.2 }
    });
    const coreGemGeo = makeFaceted(makeLatheProfile([
        [0, -0.018 * S], [0.017 * S, 0], [0, 0.018 * S]
    ], 6));
    const coreGem = markNamedPart(makeMesh('beast_energy_core_gem', coreGemGeo, matGem));
    coreGem.rotation.x = Math.PI * 0.42;
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    // Sculpted Neck & Royal Mane Ruff
    const neckPts = [
        [0, L.bodyCenterY + 0.018 * H, L.bodyZ + L.bodyLen * 0.28],
        [0, L.bodyCenterY + 0.062 * H, L.bodyZ + L.bodyLen * 0.36],
        [0, L.headY - 0.012 * H, L.headZ - 0.008 * S]
    ];
    const neckGeo = makeTaperedTube(neckPts, [0.044 * S, 0.038 * S, 0.033 * S], 10, 12, { profile: 'round' });
    beastGroup.add(markNamedPart(makeMesh('beast_neck', neckGeo, matBody)));
    neckGeo.dispose();

    const maneSpikeGeo = makeFaceted(makeLatheProfile([
        [0, 0], [0.015 * S, 0.010 * S], [0.009 * S, 0.036 * S], [0, 0.048 * S]
    ], 5));
    for (let i = 0; i < 7; i++) {
        const frac = (i / 6) - 0.5;
        const ang = frac * Math.PI * 1.15;
        const ruff = makeMesh(`beast_mane_spike_${i + 1}`, maneSpikeGeo, i % 2 === 0 ? matBelly : matBrass);
        ruff.position.set(
            Math.sin(ang) * 0.040 * S,
            L.bodyCenterY + 0.058 * H + Math.cos(ang) * 0.018 * H,
            L.bodyZ + L.bodyLen * 0.30 - Math.abs(frac) * 0.016 * S
        );
        ruff.rotation.set(-0.55, 0, -ang * 0.92);
        beastGroup.add(ruff);
    }
    maneSpikeGeo.dispose();

    // Sculpted Draconic Beast Head + Eyes + Horns + Crest
    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.006 * H,
        browRidge: 0.010 * S,
        orbitIndent: 0.005 * S,
        cheekboneFlare: 0.010 * S
    };
    const headGroup = makeGroup('beast_head_group');
    headGroup.position.set(0, L.headY, L.headZ);
    headGroup.rotation.x = 0.08;
    beastGroup.add(headGroup);

    const headGeo = makeCreatureHeadLoft({ ...headSpec, tubularSeg: 14, radialSeg: 14 });
    headGroup.add(markNamedPart(makeMesh('beast_head_skull', headGeo, matBody)));
    headGeo.dispose();

    const jawGeo = makeRoundedBox(L.snoutW * 0.88, L.snoutH * 0.44, L.headLen * 0.54, 0.010 * S, 2, 2.3);
    const jawMesh = makeMesh('beast_lower_jaw', jawGeo, matBelly);
    jawMesh.position.set(0, -L.craniumH * 0.28, L.headLen * 0.34);
    jawMesh.rotation.x = 0.10;
    headGroup.add(jawMesh);
    jawGeo.dispose();

    // Twin Stylized Eyes
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeRes = buildStylizedEye(`beast_eye_${tag}`, {
            radius: L.rEye,
            irisColor: gemHex,
            scleraColor: '#FFF8EB',
            pupilShape: 'slit',
            highlightStyle: 'anime_dual',
            showLash: false,
            showEyelid: true,
            eyelidColor: pal.body
        });
        const ePt = evalCreatureHeadPoint(headSpec, 0.44, sgn > 0 ? 58 : -58, -0.002 * S);
        eyeRes.group.position.set(ePt[0], ePt[1] + 0.004 * H, ePt[2]);
        eyeRes.group.rotation.y = sgn * 0.58;
        headGroup.add(eyeRes.group);

        // Swept Curved Horns
        const hBase = evalCreatureHeadPoint(headSpec, 0.24, sgn > 0 ? 36 : -36, -0.008 * S);
        const hornPts = [
            hBase,
            [hBase[0] + sgn * 0.022 * S, hBase[1] + 0.036 * H, hBase[2] - 0.028 * S],
            [hBase[0] + sgn * 0.036 * S, hBase[1] + 0.064 * H, hBase[2] - 0.062 * S]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.014 * S, 0.009 * S, 0.0025 * S], 10, 8, { profile: 'round' });
        headGroup.add(markNamedPart(makeMesh(`beast_horn_${tag}`, hornGeo, matBelly)));
        hornGeo.dispose();

        // Hero Asymmetry: Brass horn band on left horn only
        if (idx === 0) {
            const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0.009 * S, -0.006 * S], [0.015 * S, -0.006 * S], [0.015 * S, 0.006 * S], [0.009 * S, 0.006 * S]
            ], 10));
            const bandMesh = makeMesh('beast_horn_brass_band', bandGeo, matBrass);
            bandMesh.position.set(hBase[0] + 0.019 * S, hBase[1] + 0.032 * H, hBase[2] - 0.024 * S);
            bandMesh.rotation.set(-0.72, 0, -0.34);
            headGroup.add(bandMesh);
            bandGeo.dispose();
        }

        // Cheek Ear Fins
        const fBase = evalCreatureHeadPoint(headSpec, 0.26, sgn > 0 ? 78 : -78, -0.006 * S);
        const finPts = [
            fBase,
            [fBase[0] + sgn * 0.026 * S, fBase[1] + 0.010 * H, fBase[2] - 0.022 * S],
            [fBase[0] + sgn * 0.042 * S, fBase[1] + 0.016 * H, fBase[2] - 0.046 * S]
        ];
        const earFinGeo = makeTaperedTube(finPts, [0.011 * S, 0.008 * S, 0.002 * S], 8, 6, { profile: 'ribbon', aspect: 1.5 });
        headGroup.add(makeMesh(`beast_ear_fin_${tag}`, earFinGeo, matBody));
        earFinGeo.dispose();
    }

    // Crown Diadem Gem
    const crownBase = evalCreatureHeadPoint(headSpec, 0.36, 0, -0.003 * S);
    const crownGemGeo = makeFaceted(makeLatheProfile([
        [0, 0], [0.011 * S, 0.014 * H], [0, 0.034 * H]
    ], 5));
    const crownGem = makeMesh('beast_forehead_crest', crownGemGeo, matGem);
    crownGem.position.set(crownBase[0], crownBase[1] + 0.002 * H, crownBase[2]);
    crownGem.rotation.x = -0.36;
    headGroup.add(crownGem);
    crownGemGeo.dispose();

    // 4 Planted Limbs + Sculpted Paws
    const legSpecs = [
        { tag: 'fl', sgn: 1, hip: [0.048 * S, L.bodyCenterY - 0.004 * H, L.bodyZ + 0.048 * S], paw: [0.062 * S, L.baseTopY + 0.002 * S, L.bodyZ + 0.064 * S] },
        { tag: 'fr', sgn: -1, hip: [-0.048 * S, L.bodyCenterY - 0.004 * H, L.bodyZ + 0.048 * S], paw: [-0.062 * S, L.baseTopY + 0.002 * S, L.bodyZ + 0.064 * S] },
        { tag: 'rl', sgn: 1, hip: [0.052 * S, L.bodyCenterY - 0.022 * H, L.bodyZ - 0.044 * S], paw: [0.064 * S, L.baseTopY + 0.002 * S, L.bodyZ - 0.046 * S] },
        { tag: 'rr', sgn: -1, hip: [-0.052 * S, L.bodyCenterY - 0.022 * H, L.bodyZ - 0.044 * S], paw: [-0.064 * S, L.baseTopY + 0.002 * S, L.bodyZ - 0.046 * S] }
    ];
    for (const lg of legSpecs) {
        const mid = [
            (lg.hip[0] + lg.paw[0]) * 0.5 + lg.sgn * 0.008 * S,
            (lg.hip[1] + lg.paw[1]) * 0.5,
            (lg.hip[2] + lg.paw[2]) * 0.5 - 0.010 * S
        ];
        const legGeo = makeTaperedTube([lg.hip, mid, [lg.paw[0], lg.paw[1] + 0.010 * S, lg.paw[2]]], [0.024 * S, 0.019 * S, 0.016 * S], 10, 10, { profile: 'round' });
        beastGroup.add(markNamedPart(makeMesh(`beast_leg_${lg.tag}`, legGeo, matBody)));
        legGeo.dispose();

        const pawGroup = makeSculptedPawOrHoof(`beast_paw_${lg.tag}`, 'reptile_talon', {
            primary: matBody, claw: matBrass, pad: matBelly
        }, { scale: 0.42 * S });
        pawGroup.position.set(lg.paw[0], lg.paw[1] - 0.004 * S, lg.paw[2]);
        pawGroup.rotation.y = lg.sgn * 0.18;
        beastGroup.add(pawGroup);
    }

    // Swept Stylized Figurine Wings (Clear of Rear Card Backdrop)
    const wingBlade2D = [
        [0, 0],
        [0.095 * S, 0.092 * H],
        [0.125 * S, 0.056 * H],
        [0.092 * S, 0.018 * H],
        [0.062 * S, -0.022 * H],
        [0.014 * S, -0.026 * H]
    ];
    const wingBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingBlade2D, 0.012 * S, 0.003 * S, {
        axis: 'z', bevelSegments: 2, cornerRadius: 0.006 * S
    }));
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wingHost = makeGroup(`beast_wing_${tag}_host`);
        wingHost.position.set(sgn * 0.042 * S, L.bodyCenterY + 0.036 * H, L.bodyZ - 0.004 * S);
        wingHost.rotation.set(0.10, sgn * -0.44, 0);
        beastGroup.add(wingHost);

        const sparPts = [
            [0, 0, 0],
            [sgn * 0.048 * S, 0.056 * H, -0.006 * S],
            [sgn * 0.102 * S, 0.094 * H, -0.016 * S]
        ];
        const sparGeo = makeTaperedTube(sparPts, [0.012 * S, 0.009 * S, 0.004 * S], 8, 8, { profile: 'round' });
        wingHost.add(makeMesh(`beast_wing_spar_${tag}`, sparGeo, matBrass));
        sparGeo.dispose();

        const blade = markNamedPart(makeMesh(`beast_wing_blade_${tag}`, wingBladeGeo, matBody));
        if (sgn < 0) blade.rotation.y = Math.PI;
        wingHost.add(blade);
    }
    wingBladeGeo.dispose();

    // Curled Tail + Faceted Crystal Tail Spade
    const tailPts = [
        [0, L.bodyCenterY - 0.022 * H, L.bodyZ - L.bodyLen * 0.42],
        [0.034 * S, L.bodyCenterY - 0.032 * H, L.bodyZ - L.bodyLen * 0.62],
        [0.078 * S, L.baseTopY + 0.046 * H, L.bodyZ - 0.042 * S],
        [0.094 * S, L.baseTopY + 0.068 * H, L.bodyZ + 0.024 * S]
    ];
    const tailGeo = makeTaperedTube(tailPts, [0.024 * S, 0.018 * S, 0.013 * S, 0.008 * S], 14, 8, { profile: 'round' });
    beastGroup.add(markNamedPart(makeMesh('beast_tail', tailGeo, matBody)));
    tailGeo.dispose();

    const tailTipGeo = makeFaceted(makeLatheProfile([
        [0, -0.008 * S], [0.016 * S, 0.008 * S], [0, 0.036 * S]
    ], 4));
    const tailTip = makeMesh('beast_tail_crystal_tip', tailTipGeo, matGem);
    tailTip.position.set(0.094 * S, L.baseTopY + 0.068 * H, L.bodyZ + 0.024 * S);
    tailTip.rotation.set(0.95, 0.25, -0.20);
    beastGroup.add(tailTip);
    tailTipGeo.dispose();

    // 3. Optional Gilded Trading Card Backdrop Standee
    if (hasCardBackdrop) {
        const cardGroup = makeGroup('card_backdrop_group');
        cardGroup.position.set(0, L.baseTopY - 0.004 * S, L.cardZ);
        cardGroup.rotation.x = -0.10;
        animGroup.add(cardGroup);

        const cardCenterY = L.cardH * 0.5 + 0.014 * S;

        // Brass Anchor Cradle seated solidly into Plinth
        const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW * 0.72, 0.030 * S, 0.038 * S, 0.006 * S, 2, 2.3));
        const cradleMesh = makeMesh('card_stand_cradle', cradleGeo, matBrass);
        cradleMesh.position.set(0, 0.014 * S, 0);
        cardGroup.add(cradleMesh);
        cradleGeo.dispose();

        // Outer Gilded Card Frame
        const frameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW, L.cardH, L.cardD, 0.010 * S, 2, 2.5));
        const frameMesh = markNamedPart(makeMesh('card_gilded_frame', frameGeo, matBrass));
        frameMesh.position.set(0, cardCenterY, 0);
        cardGroup.add(frameMesh);
        frameGeo.dispose();

        // Inner Card Foil Plate (stepped proud on +Z and -Z for zero coplanar Z-fighting)
        const plateGeo = makeRoundedBox(L.cardInnerW, L.cardInnerH, L.cardD + 0.005 * S, 0.005 * S, 1, 2.2);
        const plateMesh = markNamedPart(makeMesh('card_foil_plate', plateGeo, matCardStock));
        plateMesh.position.set(0, cardCenterY, 0);
        cardGroup.add(plateMesh);
        plateGeo.dispose();

        // Crown Apex Medallion on Top of Card
        const archCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.026 * S, 0.024 * S], [0, 0.038 * S]
        ], 6));
        const archCap = makeMesh('card_crown_crest', archCapGeo, matBrass);
        archCap.position.set(0, cardCenterY + L.cardH * 0.5 - 0.006 * S, 0);
        cardGroup.add(archCap);
        archCapGeo.dispose();

        const cardTopGemGeo = makeFaceted(makeLatheProfile([
            [0, -0.014 * S], [0.014 * S, 0], [0, 0.016 * S]
        ], 6));
        const cardTopGem = makeMesh('card_crown_mana_gem', cardTopGemGeo, matGem);
        cardTopGem.position.set(0, cardCenterY + L.cardH * 0.5 + 0.014 * S, 0.008 * S);
        cardGroup.add(cardTopGem);
        cardTopGemGeo.dispose();

        // 4 Corner Rivets on Card Frame
        const cornerGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0));
        for (const [ci, cx, cy] of [
            [1, -L.cardW * 0.44, cardCenterY + L.cardH * 0.44],
            [2, L.cardW * 0.44, cardCenterY + L.cardH * 0.44],
            [3, -L.cardW * 0.44, cardCenterY - L.cardH * 0.44],
            [4, L.cardW * 0.44, cardCenterY - L.cardH * 0.44]
        ]) {
            const cGem = makeMesh(`card_corner_stud_${ci}`, cornerGemGeo, matBrass);
            cGem.position.set(cx, cy, L.cardD * 0.5 + 0.002 * S);
            cardGroup.add(cGem);
        }
        cornerGemGeo.dispose();

        // Front Trading Card Graphic Decal
        const matCardFront = makeCanvasDecal('decal_card_front', (ctx, w, h) => {
            const grad = ctx.createLinearGradient(0, 0, w, h);
            grad.addColorStop(0, pal.cardBg);
            grad.addColorStop(0.5, pal.velvet);
            grad.addColorStop(1, '#121622');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, w, h);

            ctx.strokeStyle = pal.metal;
            ctx.lineWidth = 10;
            ctx.strokeRect(14, 14, w - 28, h - 28);

            // Arcane Summon Circle Backdrop
            ctx.strokeStyle = gemHex;
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.arc(w * 0.5, h * 0.48, w * 0.34, 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(w * 0.5, h * 0.48, w * 0.26, 0, Math.PI * 2);
            ctx.stroke();

            // Header Banner
            ctx.fillStyle = 'rgba(18, 22, 34, 0.85)';
            ctx.fillRect(26, 26, w - 52, 56);
            ctx.strokeStyle = pal.metal;
            ctx.lineWidth = 3;
            ctx.strokeRect(26, 26, w - 52, 56);

            ctx.fillStyle = '#FFF6E5';
            ctx.font = 'bold 28px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('CARD BEAST', w * 0.5, 55, w - 76);

            // Rarity Stars
            ctx.fillStyle = '#FFCE47';
            const starSpan = Math.min(pal.stars, 8) * 28;
            const startX = (w - starSpan) * 0.5 + 14;
            for (let s = 0; s < pal.stars; s++) {
                ctx.beginPath();
                ctx.arc(startX + s * 28, 102, 8, 0, Math.PI * 2);
                ctx.fill();
            }

            // Bottom Lore / Stat Box
            ctx.fillStyle = 'rgba(18, 22, 34, 0.88)';
            ctx.fillRect(26, h - 102, w - 52, 74);
            ctx.strokeStyle = pal.metal;
            ctx.strokeRect(26, h - 102, w - 52, 74);
            ctx.fillStyle = gemHex;
            ctx.font = 'bold 24px sans-serif';
            ctx.fillText(`${pal.label}  ·  ATK ${pal.atk}`, w * 0.5, h - 64, w - 72);
        }, {
            width: 384, height: 512, roughness: 0.24, metalness: 0.18, transparent: false,
            dayEmissive: gemHex, dayEmissiveIntensity: 0.08,
            nightEmissive: gemHex, nightEmissiveIntensity: 0.32, nightUseAccent: true
        });
        mountSurfaceDecal('card_front_art_decal', plateMesh, matCardFront, [L.cardInnerW * 0.92, L.cardInnerH * 0.92], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: cardGroup
        });

        // Back Trading Card Deck-Swirl Decal (Back-3/4 Polish)
        const matCardBack = makeCanvasDecal('decal_card_back', (ctx, w, h) => {
            ctx.fillStyle = '#181E2E';
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = pal.metal;
            ctx.lineWidth = 10;
            ctx.strokeRect(14, 14, w - 28, h - 28);
            ctx.strokeStyle = pal.metal;
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(w * 0.5, 42);
            ctx.lineTo(w - 42, h * 0.5);
            ctx.lineTo(w * 0.5, h - 42);
            ctx.lineTo(42, h * 0.5);
            ctx.closePath();
            ctx.stroke();

            ctx.fillStyle = gemHex;
            ctx.beginPath();
            ctx.arc(w * 0.5, h * 0.5, 34, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#FFF6E5';
            ctx.lineWidth = 4;
            ctx.stroke();
        }, { width: 256, height: 340, roughness: 0.36, metalness: 0.22, transparent: false });
        mountSurfaceDecal('card_back_art_decal', plateMesh, matCardBack, [L.cardInnerW * 0.90, L.cardInnerH * 0.90], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: cardGroup
        });
    }

    // 4. Optional Orbiting Rarity Halo Ring (Clear of Beast & Card Backdrop)
    if (hasRarityRing) {
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.ringY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.006, bobHz: 0.85 }
        });
        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.14, 0, -0.09] });

        const ringPts = [];
        const ringSegs = 28;
        for (let i = 0; i < ringSegs; i++) {
            const a = (i / ringSegs) * Math.PI * 2;
            ringPts.push([Math.cos(a) * L.rRing, 0, Math.sin(a) * L.rRing]);
        }
        const haloGeo = makeTaperedTube(ringPts, 0.0055 * S, ringSegs, 6, { closed: true, profile: 'round' });
        const haloMesh = markNamedPart(makeMesh('rarity_orbit_ring', haloGeo, matBrass, false));
        haloMesh.userData.allowFloat = true;
        ringOffset.add(haloMesh);
        haloGeo.dispose();

        const pipGeo = makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5 + (rand() - 0.5) * 0.04;
            const pip = makeMesh(`rarity_orbit_gem_${i + 1}`, pipGeo, matGem, false);
            pip.position.set(Math.cos(a) * L.rRing, 0, Math.sin(a) * L.rRing);
            pip.rotation.y = -a;
            pip.userData.allowFloat = true;
            ringOffset.add(pip);
        }
        pipGeo.dispose();
    }

    // 5. Sockets & Analytical Physics Collider
    addSocket('pickup_center', animGroup, [0, L.totalH * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('vfx_origin', animGroup, [0, L.baseTopY + 0.008 * S, 0.012 * S], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_card_beast_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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