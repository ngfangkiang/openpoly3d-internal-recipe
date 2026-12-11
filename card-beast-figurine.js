// Asset: card_beast_figurine | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Collectible vinyl-chibi tabletop trading card beast figurine on a tiered display plinth
// with optional rear summoning card cradle, sculpted wings, and glowing chest crystal core.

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
    affordances: ['collectible_pickup', 'tabletop_piece'],
    sceneTags: ['boardgame', 'card', 'beast', 'figurine', 'collectible', 'tabletop', 'monster', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plinthHeight: { type: 'number', group: 'proportion', default: 0.075, min: 0.05, max: 0.11, step: 0.01 },
        hasSummonCard: { type: 'boolean', group: 'structure', default: true },
        hasWings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arcane Drake Trophy',
            values: { rarity: 'epic', accentColor: '', plinthHeight: 0.075, hasSummonCard: true, hasWings: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Pawn Token',
            values: { rarity: 'common', accentColor: '', plinthHeight: 0.05, hasSummonCard: false, hasWings: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Champion Statue',
            values: { rarity: 'legendary', accentColor: '', plinthHeight: 0.11, hasSummonCard: true, hasWings: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Luminous Holo Edition',
            values: { rarity: 'rare', accentColor: '#00E5FF', plinthHeight: 0.085, hasSummonCard: true, hasWings: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Wingless Brawler Card',
            values: { rarity: 'epic', accentColor: '#FF3B6B', plinthHeight: 0.065, hasSummonCard: true, hasWings: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['polyhedral_dice_set', 'wooden_card_deck_box', 'miniature_dungeon_tile', 'tabletop_victory_trophy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCreatureHeadLoft, evalCreatureHeadPoint, buildStylizedEye,
        makeCanvasDecal, mountSurfaceDecal, inferPropVfxRoleProfile,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plinthHeight = clamp(options.plinthHeight, 0.05, 0.11, 0.075);
    const hasSummonCard = options.hasSummonCard !== undefined ? Boolean(options.hasSummonCard) : true;
    const hasWings = options.hasWings !== undefined ? Boolean(options.hasWings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, plinthHeight, hasSummonCard, hasWings, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        common: { skin: '#3B8C5A', belly: '#F6E8CC', horn: '#E4D8BE', metal: '#8E99A8', felt: '#2E4C3E', gem: '#4EE28B', card: '#283340', rank: 'ATK 1600 · LV 4', tier: 'COMMON' },
        rare: { skin: '#2F6FD6', belly: '#EAF3FF', horn: '#E6DEC8', metal: '#B8C4D0', felt: '#1D3354', gem: '#00E5FF', card: '#1F2C44', rank: 'ATK 2100 · LV 5', tier: 'RARE' },
        epic: { skin: '#7A3E9D', belly: '#FCEFD8', horn: '#EFE2C4', metal: '#D4A24C', felt: '#3D1E4D', gem: '#FF3B6B', card: '#2B1F3A', rank: 'ATK 2600 · LV 7', tier: 'EPIC' },
        legendary: { skin: '#C93B4B', belly: '#FFF2D6', horn: '#F5E7C4', metal: '#E6B84C', felt: '#4F1824', gem: '#FF9E2C', card: '#381B22', rank: 'ATK 3200 · LV 9', tier: 'LEGEND' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        plinthH: plinthHeight * S,
        rPlinthBot: 0.148 * S,
        rPlinthTop: 0.126 * S,
        feltH: 0.010 * S,
        beastBaseY: (plinthHeight + 0.008) * S,
        beastZ: 0.018 * S,
        footH: 0.036 * S,
        torsoH: 0.132 * S,
        rTorsoBot: 0.068 * S,
        rTorsoTop: 0.052 * S,
        neckH: 0.034 * S,
        rNeck: 0.032 * S,
        headLen: 0.124 * S,
        craniumW: 0.106 * S,
        craniumH: 0.096 * S,
        rEye: 0.0165 * S,
        rHornBase: 0.015 * S,
        rTailBase: 0.022 * S,
        cardW: 0.148 * S,
        cardH: 0.214 * S,
        cardD: 0.009 * S,
        cardZ: -0.106 * S,
        hasSummonCard: hasSummonCard ? 1 : 0,
        hasWings: hasWings ? 1 : 0
    });

    const plinthTopY = L.plinthH + L.feltH;
    const torsoBotY = plinthTopY + L.footH * 0.72;
    const torsoTopY = torsoBotY + L.torsoH;
    const headBaseY = torsoTopY + L.neckH * 0.76;

    // ---- Materials (5-Tier PBR Roughness Ladder, spread >= 0.70) ----
    const matPlinth = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: '#343A46', roughness: 0.86, metalness: 0.04, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matFelt = makeMat('mat_plinth_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.89, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_brass_trim', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSkin = makeMat('mat_beast_skin', 'primary_surface', {
        color: pal.skin, roughness: 0.44, metalness: 0.04, aoMode: 'warm', microKind: 'scales', normalScale: 0.35
    });
    const matBelly = makeMat('mat_beast_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02, aoMode: 'warm'
    });
    const matHorn = makeMat('mat_beast_horn', 'secondary_trim', {
        color: pal.horn, roughness: 0.68, metalness: 0.02, microKind: 'horn_bone'
    });
    const matGem = makeMat('mat_core_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.18,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.35,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matCardStock = makeMat('mat_card_stock', 'secondary_trim', {
        color: pal.card, roughness: 0.34, metalness: 0.08
    });

    const matPlaqueDecal = makeCanvasDecal('mat_decal_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#20242E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DRAKE BEAST', w * 0.5, h * 0.36, w - 32);
        ctx.fillStyle = gemHex;
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText(pal.rank, w * 0.5, h * 0.72, w - 32);
    }, { width: 256, height: 96, roughness: 0.32, metalness: 0.18, transparent: false });

    const matCardFrontDecal = makeCanvasDecal('mat_decal_card_front', (ctx, w, h) => {
        const grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, pal.card);
        grad.addColorStop(1, '#141822');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = 3;
        ctx.strokeRect(22, 22, w - 44, h - 44);
        ctx.fillStyle = 'rgba(255,255,255,0.08)';
        ctx.fillRect(28, 28, w - 56, 38);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CARD BEAST', w * 0.5, 48, w - 72);
        // Elemental sigil circle in upper art window
        const cx = w * 0.5;
        const cy = h * 0.44;
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cx, cy, 56, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * 48;
            const py = cy + Math.sin(a) * 48;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fill();
        // Bottom stats box
        ctx.fillStyle = 'rgba(0,0,0,0.45)';
        ctx.fillRect(28, h - 98, w - 56, 68);
        ctx.fillStyle = pal.metal;
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText(pal.tier, w * 0.5, h - 74, w - 72);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 17px sans-serif';
        ctx.fillText(pal.rank, w * 0.5, h - 48, w - 72);
    }, {
        width: 256, height: 384, roughness: 0.28, metalness: 0.14, transparent: false,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.08,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });

    const matCardBackDecal = makeCanvasDecal('mat_decal_card_back', (ctx, w, h) => {
        ctx.fillStyle = '#181C26';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.ellipse(cx, cy, 68, 108, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - 42);
        ctx.lineTo(cx + 28, cy);
        ctx.lineTo(cx, cy + 42);
        ctx.lineTo(cx - 28, cy);
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 384, roughness: 0.36, metalness: 0.14, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_beast_skin) matByName.mat_beast_skin.color.set(p.skin);
        if (matByName.mat_beast_belly) matByName.mat_beast_belly.color.set(p.belly);
        if (matByName.mat_beast_horn) matByName.mat_beast_horn.color.set(p.horn);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.metal);
        if (matByName.mat_plinth_felt) matByName.mat_plinth_felt.color.set(p.felt);
        if (matByName.mat_card_stock) matByName.mat_card_stock.color.set(p.card);
        if (matByName.mat_core_gem) {
            matByName.mat_core_gem.color.set(g);
            setDayEmissive(matByName.mat_core_gem, g, 0.35);
            setNightEmissive(matByName.mat_core_gem, g, 1.45);
        }
        if (matByName.mat_decal_card_front) {
            setDayEmissive(matByName.mat_decal_card_front, g, 0.08);
            setNightEmissive(matByName.mat_decal_card_front, g, 0.45);
        }
    });

    // ---- 1. Sculpted Tabletop Display Plinth ----
    const plinthGroup = makeGroup('figurine_plinth_group');
    animGroup.add(plinthGroup);

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinthBot, 0],
        [L.rPlinthBot, L.plinthH * 0.24],
        [L.rPlinthBot * 0.92, L.plinthH * 0.34],
        [L.rPlinthTop * 1.04, L.plinthH * 0.80],
        [L.rPlinthTop, L.plinthH],
        [0, L.plinthH]
    ], 16));
    const plinthMesh = markNamedPart(makeMesh('figurine_plinth_base', plinthGeo, matPlinth));
    plinthGroup.add(plinthMesh);
    plinthGeo.dispose();

    const trimRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlinthTop * 0.90, L.plinthH * 0.78],
        [L.rPlinthTop * 1.09, L.plinthH * 0.82],
        [L.rPlinthTop * 1.09, L.plinthH + 0.008 * S],
        [L.rPlinthTop * 0.94, L.plinthH + 0.008 * S],
        [L.rPlinthTop * 0.90, L.plinthH * 0.94]
    ], 16));
    plinthGroup.add(markNamedPart(makeMesh('plinth_brass_collar', trimRingGeo, matMetal)));
    trimRingGeo.dispose();

    const feltGeo = makeLatheProfile([
        [0, L.plinthH - 0.004 * S],
        [L.rPlinthTop * 0.92, L.plinthH - 0.004 * S],
        [L.rPlinthTop * 0.90, plinthTopY],
        [0, plinthTopY]
    ], 16);
    plinthGroup.add(markNamedPart(makeMesh('plinth_felt_inlay', feltGeo, matFelt)));
    feltGeo.dispose();

    // Front brass nameplate + decal
    const plaqueW = 0.096 * S;
    const plaqueH = 0.036 * S;
    const plaqueD = 0.014 * S;
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.004 * S, 2, 2.4));
    const plaqueMesh = markNamedPart(makeMesh('plinth_front_plaque', plaqueGeo, matMetal));
    plaqueMesh.position.set(0, L.plinthH * 0.50, L.rPlinthTop * 0.97);
    plaqueMesh.rotation.x = -0.18;
    plinthGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    mountSurfaceDecal('plinth_plaque_decal', plaqueMesh, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.80], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: plaqueMesh
    });

    // 4 decorative corner rivets around plinth collar
    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const riv = makeMesh(`plinth_rim_rivet_${i + 1}`, rivetGeo, matMetal);
        riv.position.set(Math.cos(ang) * L.rPlinthTop * 1.07, L.plinthH * 0.92, Math.sin(ang) * L.rPlinthTop * 1.07);
        plinthGroup.add(riv);
    }
    rivetGeo.dispose();

    // ---- 2. Vinyl Chibi Card Beast Figurine ----
    const beastGroup = makeGroup('card_beast_group');
    animGroup.add(beastGroup);

    // Sculpted chunky feet + 3 claws per foot planted solidly into felt inlay
    const footGeo = makeRoundedBox(0.044 * S, L.footH, 0.064 * S, 0.014 * S, 2, 2.3);
    const clawGeo = makeLatheProfile([
        [0, 0], [0.0068 * S, 0], [0.0045 * S, 0.012 * S], [0, 0.022 * S]
    ], 8);
    for (const [idx, side] of ['l', 'r'].entries()) {
        const sgn = idx === 0 ? 1 : -1;
        const footX = sgn * 0.044 * S;
        const footZ = L.beastZ + 0.012 * S;
        const foot = markNamedPart(makeMesh(`beast_foot_${side}`, footGeo, matSkin));
        foot.position.set(footX, plinthTopY + L.footH * 0.42, footZ);
        foot.rotation.y = sgn * 0.24;
        beastGroup.add(foot);

        for (let c = -1; c <= 1; c++) {
            const claw = makeMesh(`beast_claw_${side}_${c + 2}`, clawGeo, matHorn);
            claw.position.set(footX + c * 0.013 * S, plinthTopY + 0.008 * S, footZ + 0.028 * S);
            claw.rotation.x = Math.PI * 0.46;
            claw.rotation.z = -sgn * 0.14 - c * 0.12;
            beastGroup.add(claw);
        }
    }
    footGeo.dispose();
    clawGeo.dispose();

    // Plump vinyl-chibi torso (pear-shaped draconic body)
    const torsoGeo = makeLatheProfile([
        [0, 0],
        [L.rTorsoBot * 0.86, 0.008 * S],
        [L.rTorsoBot, L.torsoH * 0.34],
        [L.rTorsoBot * 0.90, L.torsoH * 0.68],
        [L.rTorsoTop, L.torsoH * 0.92],
        [L.rNeck * 0.92, L.torsoH],
        [0, L.torsoH]
    ], 18, [1.0, 1.0, 0.94]);
    const torsoMesh = markNamedPart(makeMesh('beast_torso', torsoGeo, matSkin));
    torsoMesh.position.set(0, torsoBotY, L.beastZ);
    beastGroup.add(torsoMesh);
    torsoGeo.dispose();

    // 3 stepped cream belly plates on front (+Z)
    for (let b = 0; b < 3; b++) {
        const t = b / 2;
        const plateW = (0.068 - t * 0.016) * S;
        const plateH = 0.028 * S;
        const plateD = 0.016 * S;
        const plateGeo = makeRoundedBox(plateW, plateH, plateD, 0.006 * S, 2, 2.4);
        const plate = makeMesh(`beast_belly_plate_${b + 1}`, plateGeo, matBelly);
        plate.position.set(0, torsoBotY + (0.028 + b * 0.030) * S, L.beastZ + (0.056 - t * 0.010) * S);
        plate.rotation.x = -0.14 + t * 0.18;
        beastGroup.add(plate);
        plateGeo.dispose();
    }

    // Chest emblem bezel + rotating energy core (core_pivot)
    const chestCoreY = torsoBotY + L.torsoH * 0.80;
    const chestCoreZ = L.beastZ + L.rTorsoTop * 0.94;
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0.012 * S, 0], [0.021 * S, 0.003 * S], [0.021 * S, 0.010 * S], [0.013 * S, 0.012 * S]
    ], 10));
    const bezelMesh = markNamedPart(makeMesh('beast_chest_bezel', bezelGeo, matMetal));
    bezelMesh.position.set(0, chestCoreY, chestCoreZ - 0.004 * S);
    bezelMesh.rotation.x = Math.PI * 0.5;
    beastGroup.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, chestCoreY, chestCoreZ + 0.006 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z' }
    });
    const coreOffset = makeOffsetGroup(corePivot, 'core_gem_offset', { rot: [0, 0, Math.PI * 0.25] });
    const coreGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0));
    coreGemGeo.scale(0.85, 1.15, 0.65);
    coreOffset.add(markNamedPart(makeMesh('beast_chest_crystal', coreGemGeo, matGem)));
    coreGemGeo.dispose();

    // Muscular neck bridging torso to chibi dragon head
    const neckGeo = makeTaperedTube(
        [[0, torsoTopY - 0.014 * S, L.beastZ], [0, headBaseY + 0.012 * S, L.beastZ + 0.006 * S]],
        [L.rNeck * 1.12, L.rNeck * 0.92],
        8, 12
    );
    beastGroup.add(makeMesh('beast_neck', neckGeo, matSkin));
    neckGeo.dispose();

    // Expressive Vinyl-Chibi Dragon Head
    const headSpec = {
        stylizedPet: true,
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.craniumW * 0.56,
        snoutH: L.craniumH * 0.44,
        snoutDrop: -0.008 * S,
        browRidge: 0.010 * S,
        cheekFullness: 0.16,
        snoutProtrude: 0.34,
        tubularSeg: 14,
        radialSeg: 16
    };
    const headPivot = makeGroup('beast_head_mount');
    headPivot.position.set(0, headBaseY + L.craniumH * 0.42, L.beastZ - 0.008 * S);
    headPivot.rotation.x = 0.08;
    beastGroup.add(headPivot);

    const headGeo = makeCreatureHeadLoft(headSpec);
    const headMesh = markNamedPart(makeMesh('beast_head', headGeo, matSkin));
    headPivot.add(headMesh);
    headGeo.dispose();

    // Dual stylized glossy chibi eyes + fierce-cute brow ridges
    const browGeo = makeRoundedBox(0.030 * S, 0.010 * S, 0.012 * S, 0.004 * S, 2, 2.4);
    for (const [idx, side] of ['l', 'r'].entries()) {
        const sgn = idx === 0 ? 1 : -1;
        const eyeRes = buildStylizedEye(`beast_eye_${side}`, {
            radius: L.rEye,
            irisColor: gemHex,
            scleraColor: '#FFFDF7',
            pupilShape: 'slit',
            highlightStyle: 'anime_dual',
            showLash: false,
            showEyelid: true,
            eyelidColor: pal.skin,
            skinMat: matSkin
        });
        const eyePos = evalCreatureHeadPoint(headSpec, 0.54, sgn * 36, -0.003 * S);
        eyeRes.group.position.set(eyePos[0], eyePos[1] + 0.005 * S, eyePos[2] + 0.002 * S);
        eyeRes.group.rotation.y = sgn * 0.42;
        headPivot.add(eyeRes.group);

        const brow = makeMesh(`beast_brow_${side}`, browGeo, matSkin);
        brow.position.set(eyePos[0] * 0.96, eyePos[1] + L.rEye * 1.10, eyePos[2] + 0.008 * S);
        brow.rotation.y = sgn * 0.36;
        brow.rotation.z = -sgn * 0.24;
        headPivot.add(brow);
    }
    browGeo.dispose();

    // Snout crest + twin mini fangs
    const snoutCrestGeo = makeRoundedBox(0.028 * S, 0.014 * S, 0.036 * S, 0.006 * S, 2, 2.3);
    const snoutCrest = makeMesh('beast_snout_bridge', snoutCrestGeo, matBelly);
    const snoutPt = evalCreatureHeadPoint(headSpec, 0.86, 0, -0.004 * S);
    snoutCrest.position.set(0, snoutPt[1] - 0.012 * S, snoutPt[2] - 0.010 * S);
    headPivot.add(snoutCrest);
    snoutCrestGeo.dispose();

    const fangGeo = makeLatheProfile([[0, 0], [0.0045 * S, 0], [0, -0.014 * S]], 6);
    for (const [idx, side] of ['l', 'r'].entries()) {
        const sgn = idx === 0 ? 1 : -1;
        const fang = makeMesh(`beast_fang_${side}`, fangGeo, matHorn);
        fang.position.set(sgn * 0.016 * S, snoutPt[1] - 0.022 * S, snoutPt[2] - 0.012 * S);
        headPivot.add(fang);
    }
    fangGeo.dispose();

    // Twin swept horns + asymmetric gold horn ring on right horn (-X)
    for (const [idx, side] of ['l', 'r'].entries()) {
        const sgn = idx === 0 ? 1 : -1;
        const hRoot = evalCreatureHeadPoint(headSpec, 0.32, sgn * 48, -0.012 * S);
        const hornPts = [
            [hRoot[0], hRoot[1] + 0.012 * S, hRoot[2]],
            [hRoot[0] + sgn * 0.022 * S, hRoot[1] + 0.044 * S, hRoot[2] - 0.018 * S],
            [hRoot[0] + sgn * 0.034 * S, hRoot[1] + 0.068 * S, hRoot[2] - 0.042 * S],
            [hRoot[0] + sgn * 0.028 * S, hRoot[1] + 0.088 * S, hRoot[2] - 0.050 * S]
        ];
        const hornGeo = makeTaperedTube(hornPts, [L.rHornBase, L.rHornBase * 0.72, L.rHornBase * 0.42, 0.002 * S], 10, 8);
        headPivot.add(markNamedPart(makeMesh(`beast_horn_${side}`, hornGeo, matHorn)));
        hornGeo.dispose();

        if (side === 'r') {
            const cuffGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [L.rHornBase * 0.56, -0.006 * S], [L.rHornBase * 0.90, -0.005 * S],
                [L.rHornBase * 0.90, 0.005 * S], [L.rHornBase * 0.56, 0.006 * S]
            ], 10));
            const cuff = makeMesh('beast_horn_band_r', cuffGeo, matMetal);
            cuff.position.set(hornPts[1][0], hornPts[1][1], hornPts[1][2]);
            cuff.rotation.set(-0.55, 0, -0.45);
            headPivot.add(cuff);
            cuffGeo.dispose();
        }
    }

    // Dynamic vinyl chibi arms + hero asymmetric brass shoulder pauldron on left (+X)
    for (const [idx, side] of ['l', 'r'].entries()) {
        const sgn = idx === 0 ? 1 : -1;
        const shX = sgn * (L.rTorsoTop * 0.88);
        const shY = torsoBotY + L.torsoH * 0.74;
        const armPts = side === 'l'
            ? [[shX - sgn * 0.010 * S, shY, L.beastZ], [shX + sgn * 0.032 * S, shY + 0.010 * S, L.beastZ + 0.022 * S], [shX + sgn * 0.044 * S, shY + 0.032 * S, L.beastZ + 0.046 * S]]
            : [[shX - sgn * 0.010 * S, shY, L.beastZ], [shX + sgn * 0.030 * S, shY - 0.018 * S, L.beastZ + 0.024 * S], [shX + sgn * 0.024 * S, shY - 0.034 * S, L.beastZ + 0.052 * S]];
        const armGeo = makeTaperedTube(armPts, [0.019 * S, 0.016 * S, 0.015 * S], 8, 8);
        beastGroup.add(markNamedPart(makeMesh(`beast_arm_${side}`, armGeo, matSkin)));
        armGeo.dispose();

        const pawGeo = new THREE.SphereGeometry(0.0165 * S, 10, 8);
        const paw = makeMesh(`beast_paw_${side}`, pawGeo, matBelly);
        paw.position.set(armPts[2][0], armPts[2][1], armPts[2][2]);
        beastGroup.add(paw);
        pawGeo.dispose();
    }

    // Hero asymmetric shoulder pauldron on left (+X)
    const pauldronGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.034 * S, 0.048 * S, 0.012 * S, 2, 2.3));
    const pauldronMesh = markNamedPart(makeMesh('beast_shoulder_pauldron_l', pauldronGeo, matMetal));
    pauldronMesh.position.set(L.rTorsoTop * 1.04, torsoBotY + L.torsoH * 0.84, L.beastZ + 0.004 * S);
    pauldronMesh.rotation.z = -0.34;
    beastGroup.add(pauldronMesh);
    pauldronGeo.dispose();

    // Dorsal crystal spines along head-back and spine (4-view back_34 polish)
    const spineGeo = makeFaceted(makeLatheProfile([[0, 0], [0.011 * S, 0], [0.008 * S, 0.016 * S], [0, 0.032 * S]], 5));
    for (let i = 0; i < 4; i++) {
        const sp = makeMesh(`beast_dorsal_crest_${i + 1}`, spineGeo, i % 2 === 0 ? matGem : matHorn);
        const t = i / 3;
        sp.position.set(0, torsoBotY + (0.040 + t * 0.095) * S, L.beastZ - (0.056 - t * 0.010) * S);
        sp.rotation.x = -1.25 - t * 0.15;
        sp.scale.setScalar(0.82 + (1 - Math.abs(t - 0.45)) * 0.35);
        beastGroup.add(sp);
    }
    spineGeo.dispose();

    // Expressive curled dragon tail sweeping to right-rear (-X, -Z) with faceted crystal spade tip
    const tailPts = [
        [0, torsoBotY + 0.026 * S, L.beastZ - L.rTorsoBot * 0.72],
        [-0.038 * S, torsoBotY + 0.018 * S, L.beastZ - 0.072 * S],
        [-0.088 * S, torsoBotY + 0.026 * S, L.beastZ - 0.062 * S],
        [-0.106 * S, torsoBotY + 0.060 * S, L.beastZ - 0.026 * S],
        [-0.094 * S, torsoBotY + 0.092 * S, L.beastZ + 0.002 * S]
    ];
    const tailGeo = makeTaperedTube(tailPts, [L.rTailBase, 0.018 * S, 0.014 * S, 0.010 * S, 0.006 * S], 14, 10);
    beastGroup.add(markNamedPart(makeMesh('beast_tail', tailGeo, matSkin)));
    tailGeo.dispose();

    const tailTipGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
    tailTipGeo.scale(0.80, 1.35, 0.70);
    const tailTip = markNamedPart(makeMesh('beast_tail_crystal', tailTipGeo, matGem));
    tailTip.position.set(tailPts[4][0], tailPts[4][1] + 0.008 * S, tailPts[4][2] + 0.006 * S);
    tailTip.rotation.set(0.35, 0.25, -0.32);
    beastGroup.add(tailTip);
    tailTipGeo.dispose();

    // ---- 3. Optional Sculpted Chibi Dragon Wings (`hasWings`) ----
    if (hasWings) {
        const wingPts = [
            [0, 0],
            [0.088 * S, 0.054 * S],
            [0.106 * S, 0.014 * S],
            [0.076 * S, -0.024 * S],
            [0.048 * S, -0.012 * S],
            [0.022 * S, -0.032 * S],
            [0, -0.018 * S]
        ];
        for (const [idx, side] of ['l', 'r'].entries()) {
            const sgn = idx === 0 ? 1 : -1;
            const pts = sgn === 1 ? wingPts : wingPts.map(([x, y]) => [-x, y]).reverse();
            const webGeo = makeBeveledExtrude(pts, 0.008 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });
            const web = markNamedPart(makeMesh(`beast_wing_web_${side}`, webGeo, matBelly));
            const wy = torsoBotY + L.torsoH * 0.72;
            const wz = L.beastZ - L.rTorsoTop * 0.78;
            web.position.set(sgn * 0.024 * S, wy, wz);
            web.rotation.y = -sgn * 0.42;
            web.rotation.z = sgn * (0.06 + (rand() - 0.5) * 0.04);
            beastGroup.add(web);
            webGeo.dispose();

            const sparPts = [
                [sgn * 0.018 * S, wy, wz + 0.004 * S],
                [sgn * 0.062 * S, wy + 0.032 * S, wz - 0.022 * S],
                [sgn * 0.104 * S, wy + 0.052 * S, wz - 0.042 * S]
            ];
            const sparGeo = makeTaperedTube(sparPts, [0.0085 * S, 0.0068 * S, 0.0042 * S], 8, 6);
            beastGroup.add(makeMesh(`beast_wing_spar_${side}`, sparGeo, matSkin));
            sparGeo.dispose();
        }
    }

    // ---- 4. Optional Rear Brass Card Cradle & Summoning Card (`hasSummonCard`) ----
    if (hasSummonCard) {
        const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW * 0.86, 0.032 * S, 0.030 * S, 0.006 * S, 2, 2.4));
        const cradleMesh = markNamedPart(makeMesh('plinth_card_cradle', cradleGeo, matMetal));
        cradleMesh.position.set(0, plinthTopY + 0.006 * S, L.cardZ);
        plinthGroup.add(cradleMesh);
        cradleGeo.dispose();

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.046 * S, 0.024 * S, 0.004 * S, 2, 2.4));
        for (const [idx, side] of ['l', 'r'].entries()) {
            const sgn = idx === 0 ? 1 : -1;
            const clasp = makeMesh(`card_cradle_clasp_${side}`, claspGeo, matMetal);
            clasp.position.set(sgn * (L.cardW * 0.46), plinthTopY + 0.018 * S, L.cardZ);
            plinthGroup.add(clasp);
        }
        claspGeo.dispose();

        const cardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW, L.cardH, L.cardD, 0.004 * S, 2, 2.6));
        const cardMesh = markNamedPart(makeMesh('summon_card_body', cardGeo, matCardStock));
        cardMesh.position.set(0, plinthTopY + L.cardH * 0.48, L.cardZ - 0.012 * S);
        cardMesh.rotation.x = -0.15;
        plinthGroup.add(cardMesh);
        cardGeo.dispose();

        mountSurfaceDecal('summon_card_front_decal', cardMesh, matCardFrontDecal, [L.cardW * 0.92, L.cardH * 0.93], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: cardMesh
        });
        mountSurfaceDecal('summon_card_back_decal', cardMesh, matCardBackDecal, [L.cardW * 0.92, L.cardH * 0.93], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: cardMesh
        });
    }

    // ---- 5. Standard Socket & Analytical Colliders ----
    addSocket('pickup_center', animGroup, [0, plinthTopY + L.torsoH * 0.65, L.beastZ], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(plinthGroup, { name: 'col_figurine_plinth', type: 'box', parentNode: animGroup, layer: 'pickup' });
    addAutoCollider(beastGroup, { name: 'col_figurine_beast', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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