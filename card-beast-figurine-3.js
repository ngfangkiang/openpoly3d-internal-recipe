// Asset: card_beast_figurine | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Tabletop TCG collectible vinyl-chibi card beast figurine with tiered display plinth,
// optional holographic trading-card backdrop, chest mana core, and orbiting mana ring.

export const meta = {
    id: 'card_beast_figurine',
    name: 'Card Beast Figurine',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.24,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['collectible_pickup', 'boardgame_piece', 'tabletop_figurine'],
    sceneTags: ['boardgame', 'tcg', 'card', 'beast', 'dragon', 'figurine', 'miniature', 'collectible', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plinthHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        hasCardBackdrop: { type: 'boolean', group: 'structure', default: true },
        hasManaRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arcane Drake Foil',
            values: { rarity: 'epic', accentColor: '', plinthHeight: 1.0, hasCardBackdrop: true, hasManaRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Tabletop Token Mini',
            values: { rarity: 'rare', accentColor: '', plinthHeight: 0.75, hasCardBackdrop: false, hasManaRing: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Mythic Trophy',
            values: { rarity: 'legendary', accentColor: '', plinthHeight: 1.35, hasCardBackdrop: true, hasManaRing: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Holographic Night Duel',
            values: { rarity: 'epic', accentColor: '#00E5FF', plinthHeight: 1.05, hasCardBackdrop: true, hasManaRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crimson Ringed Beast',
            values: { rarity: 'legendary', accentColor: '#FF3B6B', plinthHeight: 1.15, hasCardBackdrop: false, hasManaRing: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['polyhedral_dice_tray', 'mana_crystal_counter', 'wooden_deck_box', 'tabletop_arena_plinth'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeTaperedTube, makeSmoothBlob, makeFaceted,
        makeCreatureHeadLoft, evalCreatureHeadPoint, buildStylizedEye,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferPropVfxRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plinthHeight = clamp(options.plinthHeight, 0.75, 1.35, 1.0);
    const hasCardBackdrop = options.hasCardBackdrop !== undefined ? Boolean(options.hasCardBackdrop) : true;
    const hasManaRing = options.hasManaRing !== undefined ? Boolean(options.hasManaRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, plinthHeight, hasCardBackdrop, hasManaRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: {
            beast: '#2F6FD6', belly: '#EAF2FC', wingInner: '#1E468F',
            velvet: '#1E2F4D', hardware: '#B8C4D0', core: '#00E5FF',
            cardBg: '#162847', rank: 'RARE ★★★', atk: 'ATK 2200  DEF 1800', title: 'FROST DRAKE'
        },
        epic: {
            beast: '#6E42B8', belly: '#F7ECD8', wingInner: '#42227A',
            velvet: '#331E4A', hardware: '#D4A24C', core: '#A371F7',
            cardBg: '#261740', rank: 'EPIC ★★★★', atk: 'ATK 2800  DEF 2100', title: 'ARCANE BEAST'
        },
        legendary: {
            beast: '#C93B4B', belly: '#FFF2DC', wingInner: '#7D1E2B',
            velvet: '#471B24', hardware: '#E6B84C', core: '#FF9E2C',
            cardBg: '#3D141C', rank: 'MYTHIC ★★★★★', atk: 'ATK 3500  DEF 2900', title: 'SOLAR WYRM'
        }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        plinthH: 0.082 * plinthHeight * S,
        footH: 0.026 * plinthHeight * S,
        rPlinthBot: 0.142 * S,
        rPlinthTop: 0.124 * S,
        velvetH: 0.008 * S,
        beastBaseY: 0.082 * plinthHeight * S + 0.006 * S,
        torsoH: 0.155 * S,
        rTorsoMid: 0.062 * S,
        headLen: 0.128 * S,
        headW: 0.112 * S,
        headH: 0.102 * S,
        rEye: 0.017 * S,
        cardW: 0.215 * S,
        cardH: 0.305 * S,
        cardD: 0.016 * S,
        cardBackZ: 0.092 * S,
        rRingInner: 0.186 * S,
        rRingOuter: 0.198 * S,
        ringY: 0.082 * plinthHeight * S + 0.058 * S,
        centerY: 0.082 * plinthHeight * S + 0.14 * S
    });

    const matPlinth = makeMat('mat_plinth_slate', 'stone_mineral', {
        color: '#2E333B', roughness: 0.84, metalness: 0.04, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matVelvet = makeMat('mat_plinth_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matHardware = makeMat('mat_figurine_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBeast = makeMat('mat_beast_scales', 'organic_skin', {
        color: pal.beast, roughness: 0.44, metalness: 0.04, aoMode: 'warm', microKind: 'scales'
    });
    const matBelly = makeMat('mat_beast_belly', 'primary_surface', {
        color: pal.belly, roughness: 0.48, metalness: 0.02, aoMode: 'warm'
    });
    const matWingWeb = makeMat('mat_beast_wing_web', 'secondary_trim', {
        color: pal.wingInner, roughness: 0.54, metalness: 0.04, aoMode: 'warm'
    });
    const matHorn = makeMat('mat_beast_horn', 'secondary_trim', {
        color: '#E8DEC8', roughness: 0.68, metalness: 0.02, microKind: 'horn_bone'
    });
    const matCardSlab = makeMat('mat_card_slab', 'secondary_trim', {
        color: '#232833', roughness: 0.36, metalness: 0.14
    });
    const matCore = makeMat('mat_mana_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.08,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.38,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matRing = makeMat('mat_mana_ring', 'emissive_core', {
        color: coreHex, roughness: 0.18, metalness: 0.24, aoAxis: 'radial_y',
        emissive: coreHex, emissiveIntensity: nightMode ? 1.25 : 0.28,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.hardware;
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.title, w * 0.5, h * 0.36, w - 36);
        ctx.fillStyle = pal.hardware;
        ctx.font = 'bold 28px monospace';
        ctx.fillText(pal.atk, w * 0.5, h * 0.72, w - 36);
    }, { width: 512, height: 192, transparent: false, roughness: 0.34, metalness: 0.22 });

    const matCardFrontDecal = makeCanvasDecal('mat_card_front_decal', (ctx, w, h) => {
        const grad = ctx.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0, pal.cardBg);
        grad.addColorStop(0.5, pal.velvet);
        grad.addColorStop(1, '#12161F');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = pal.hardware;
        ctx.lineWidth = 16;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.lineWidth = 4;
        ctx.strokeRect(36, 36, w - 72, h - 72);

        // Diagonal holographic foil sheen bands
        ctx.save();
        ctx.globalAlpha = 0.16;
        ctx.fillStyle = coreHex;
        for (let i = -1; i < 4; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 150, 0);
            ctx.lineTo(i * 150 + 60, 0);
            ctx.lineTo(i * 150 - 160, h);
            ctx.lineTo(i * 150 - 220, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();

        // Arcane summoning circle behind beast
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.48, w * 0.32, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.48, w * 0.25, 0, Math.PI * 2);
        ctx.stroke();

        // Header banner
        ctx.fillStyle = 'rgba(18, 22, 31, 0.82)';
        ctx.fillRect(46, 48, w - 92, 68);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.title, w * 0.5, 82, w - 110);

        // Rarity stars
        ctx.fillStyle = pal.hardware;
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText(pal.rank, w * 0.5, 142, w - 100);

        // Bottom stat bar
        ctx.fillStyle = 'rgba(18, 22, 31, 0.88)';
        ctx.fillRect(46, h - 122, w - 92, 72);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 26px monospace';
        ctx.fillText(pal.atk, w * 0.5, h - 86, w - 110);
    }, {
        width: 512, height: 720, transparent: false, roughness: 0.22, metalness: 0.28,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.08,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.32, nightUseAccent: true
    });

    const matCardBackDecal = makeCanvasDecal('mat_card_back_decal', (ctx, w, h) => {
        ctx.fillStyle = '#181C26';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.hardware;
        ctx.lineWidth = 14;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = 4;
        for (let r = 60; r <= 180; r += 40) {
            ctx.beginPath();
            ctx.ellipse(w * 0.5, h * 0.5, r, r * 1.4, 0, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.fillStyle = pal.hardware;
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TCG', w * 0.5, h * 0.46, w - 120);
        ctx.font = 'bold 22px monospace';
        ctx.fillText('SERIES I', w * 0.5, h * 0.54, w - 120);
    }, { width: 512, height: 720, transparent: false, roughness: 0.34, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_beast_scales) matByName.mat_beast_scales.color.set(p.beast);
        if (matByName.mat_beast_belly) matByName.mat_beast_belly.color.set(p.belly);
        if (matByName.mat_beast_wing_web) matByName.mat_beast_wing_web.color.set(p.wingInner);
        if (matByName.mat_plinth_velvet) matByName.mat_plinth_velvet.color.set(p.velvet);
        if (matByName.mat_figurine_hardware) matByName.mat_figurine_hardware.color.set(p.hardware);
        if (matByName.mat_mana_core) {
            matByName.mat_mana_core.color.set(g);
            setDayEmissive(matByName.mat_mana_core, g, 0.38);
            setNightEmissive(matByName.mat_mana_core, g, 1.45);
        }
        if (matByName.mat_mana_ring) {
            matByName.mat_mana_ring.color.set(g);
            setDayEmissive(matByName.mat_mana_ring, g, 0.28);
            setNightEmissive(matByName.mat_mana_ring, g, 1.25);
        }
        if (matByName.mat_card_front_decal) {
            setDayEmissive(matByName.mat_card_front_decal, g, 0.08);
            setNightEmissive(matByName.mat_card_front_decal, g, 0.32);
        }
    });

    // ---- 1. Tiered Octagonal Display Plinth ----
    const plinthGroup = makeGroup('plinth_group');
    animGroup.add(plinthGroup);

    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinthBot, 0],
        [L.rPlinthBot, L.footH * 0.72],
        [L.rPlinthBot * 0.94, L.footH],
        [0, L.footH]
    ], 8));
    const footMesh = markNamedPart(makeMesh('plinth_foot_tier', footGeo, matPlinth));
    footMesh.rotation.y = Math.PI / 8;
    plinthGroup.add(footMesh);
    footGeo.dispose();

    const midGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.footH - 0.008 * S],
        [L.rPlinthTop * 1.05, L.footH - 0.008 * S],
        [L.rPlinthTop, L.plinthH - 0.008 * S],
        [L.rPlinthTop * 0.96, L.plinthH],
        [0, L.plinthH]
    ], 8));
    const midMesh = markNamedPart(makeMesh('plinth_mid_tier', midGeo, matPlinth));
    midMesh.rotation.y = Math.PI / 8;
    plinthGroup.add(midMesh);
    midGeo.dispose();

    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlinthTop * 0.88, L.plinthH - 0.010 * S],
        [L.rPlinthTop * 1.02, L.plinthH - 0.008 * S],
        [L.rPlinthTop * 1.02, L.plinthH + 0.006 * S],
        [L.rPlinthTop * 0.86, L.plinthH + 0.006 * S]
    ], 16));
    plinthGroup.add(markNamedPart(makeMesh('plinth_brass_rim', rimGeo, matHardware)));
    rimGeo.dispose();

    const velvetGeo = makeLatheProfile([
        [0, L.plinthH - 0.004 * S],
        [L.rPlinthTop * 0.88, L.plinthH - 0.004 * S],
        [L.rPlinthTop * 0.86, L.plinthH + L.velvetH],
        [0, L.plinthH + L.velvetH]
    ], 16);
    plinthGroup.add(markNamedPart(makeMesh('plinth_velvet_pad', velvetGeo, matVelvet)));
    velvetGeo.dispose();

    // Front nameplate plaque + decal
    const plaqueW = 0.104 * S;
    const plaqueH = 0.038 * S;
    const plaqueD = 0.016 * S;
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.004 * S, 2, 2.3));
    const plaqueMesh = markNamedPart(makeMesh('plinth_front_plaque', plaqueGeo, matHardware));
    plaqueMesh.position.set(0, L.footH + (L.plinthH - L.footH) * 0.52, L.rPlinthTop * 0.96);
    plaqueMesh.rotation.x = -0.14;
    plinthGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    mountSurfaceDecal('plinth_plaque_decal', plaqueMesh, matPlaqueDecal, [plaqueW * 0.86, plaqueH * 0.78], {
        face: '+z', surfaceOffset: 0.003 * S, conformToSurface: 'auto', parent: plinthGroup
    });

    // Rear collectible edition badge for back_34 polish
    const rearBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.028 * S, 0.014 * S, 0.004 * S, 2, 2.4));
    const rearBadge = makeMesh('plinth_rear_badge', rearBadgeGeo, matHardware);
    rearBadge.position.set(0, L.footH + (L.plinthH - L.footH) * 0.50, -L.rPlinthTop * 0.95);
    plinthGroup.add(rearBadge);
    rearBadgeGeo.dispose();

    // 4 brass corner rivets on plinth
    const studGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const stud = makeMesh(`plinth_rim_stud_${i + 1}`, studGeo, matHardware);
        stud.position.set(Math.cos(ang) * L.rPlinthTop * 0.95, L.plinthH + 0.003 * S, Math.sin(ang) * L.rPlinthTop * 0.95);
        plinthGroup.add(stud);
    }
    studGeo.dispose();

    // ---- 2. Vinyl-Chibi Card Beast Miniature ----
    const beastGroup = makeGroup('beast_figurine_group');
    beastGroup.position.set(0, L.beastBaseY, 0.014 * S);
    animGroup.add(beastGroup);

    // Chunky pear-shaped torso embedded into velvet pad
    const torsoGeo = makeLatheProfile([
        [0, -0.006 * S],
        [L.rTorsoMid * 0.82, 0.004 * S],
        [L.rTorsoMid * 1.08, L.torsoH * 0.34],
        [L.rTorsoMid * 0.96, L.torsoH * 0.72],
        [L.rTorsoMid * 0.68, L.torsoH * 0.96],
        [0, L.torsoH * 1.04]
    ], 16, [1.0, 1.0, 1.12]);
    const torsoMesh = markNamedPart(makeMesh('beast_torso', torsoGeo, matBeast));
    torsoMesh.rotation.x = 0.14;
    beastGroup.add(torsoMesh);
    torsoGeo.dispose();

    // Stepped cream belly scutes on +Z chest
    for (let i = 0; i < 3; i++) {
        const scuteW = (0.068 - i * 0.009) * S;
        const scuteH = 0.032 * S;
        const scuteD = 0.020 * S;
        const scuteGeo = makeRoundedBox(scuteW, scuteH, scuteD, 0.007 * S, 2, 2.35);
        const scute = makeMesh(`beast_belly_scute_${i + 1}`, scuteGeo, matBelly);
        scute.position.set(0, (0.034 + i * 0.032) * S, (0.056 - i * 0.004) * S);
        scute.rotation.x = 0.12 - i * 0.08;
        beastGroup.add(scute);
        scuteGeo.dispose();
    }

    // Chest Mana Core Pivot (energy_core contract)
    const corePivot = mountPivotAtLocal('core_pivot', beastGroup, [0, L.torsoH * 0.68, 0.064 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { bobAmpMeters: 0.005 * S, bobHz: 1.2 }
    });
    const coreBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [0.022 * S, -0.004 * S], [0.024 * S, 0.008 * S], [0.016 * S, 0.012 * S], [0, 0.006 * S]
    ], 8));
    const coreBezel = makeMesh('beast_core_bezel', coreBezelGeo, matHardware);
    coreBezel.rotation.x = Math.PI * 0.5;
    corePivot.add(coreBezel);
    coreBezelGeo.dispose();

    const coreGemRaw = new THREE.OctahedronGeometry(0.018 * S, 0);
    coreGemRaw.scale(0.88, 1.22, 0.72);
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(coreGemRaw));
    const coreGem = markNamedPart(makeMesh('beast_mana_crystal', coreGemGeo, matCore, false));
    coreGem.position.set(0, 0, 0.008 * S);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    // Seated haunches & 4 planted paws with claws
    const haunchGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.85, scaleY: 0.95, scaleZ: 1.15, seed: 11 });
    const pawGeo = makeRoundedBox(0.036 * S, 0.026 * S, 0.048 * S, 0.009 * S, 2, 2.3);
    const clawGeo = makeLatheProfile([[0, 0], [0.0055 * S, 0.003 * S], [0.002 * S, 0.018 * S], [0, 0.020 * S]], 6);

    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const haunch = makeMesh(`beast_haunch_${sideTag}`, haunchGeo, matBeast);
        haunch.position.set(sgn * 0.056 * S, 0.036 * S, -0.012 * S);
        beastGroup.add(haunch);

        // Hind paw planted firmly on velvet pad
        const hindPaw = markNamedPart(makeMesh(`beast_hind_paw_${sideTag}`, pawGeo, matBeast));
        hindPaw.position.set(sgn * 0.064 * S, 0.008 * S, 0.022 * S);
        hindPaw.rotation.y = sgn * 0.24;
        beastGroup.add(hindPaw);

        // Front leg + paw
        const armGeo = makeTaperedTube([
            [sgn * 0.048 * S, L.torsoH * 0.72, 0.026 * S],
            [sgn * 0.060 * S, L.torsoH * 0.36, 0.048 * S],
            [sgn * 0.048 * S, 0.014 * S, 0.064 * S]
        ], [0.022 * S, 0.019 * S, 0.017 * S], 8, 8);
        beastGroup.add(makeMesh(`beast_foreleg_${sideTag}`, armGeo, matBeast));
        armGeo.dispose();

        const frontPaw = markNamedPart(makeMesh(`beast_front_paw_${sideTag}`, pawGeo, matBeast));
        frontPaw.position.set(sgn * 0.048 * S, 0.008 * S, 0.068 * S);
        frontPaw.rotation.y = sgn * 0.14;
        beastGroup.add(frontPaw);

        for (let ci = -1; ci <= 1; ci++) {
            const claw = makeMesh(`beast_claw_${sideTag}_${ci + 2}`, clawGeo, matHorn);
            claw.position.set(ci * 0.010 * S, -0.002 * S, 0.020 * S);
            claw.rotation.x = Math.PI * 0.44;
            frontPaw.add(claw);
        }
    }
    haunchGeo.dispose();
    pawGeo.dispose();
    clawGeo.dispose();

    // Layered vinyl mane ruff around neck
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.2;
        const tuftGeo = makeRoundedBox(0.032 * S, 0.036 * S, 0.024 * S, 0.009 * S, 2, 2.2);
        const tuft = makeMesh(`beast_mane_tuft_${i + 1}`, tuftGeo, matBelly);
        tuft.position.set(Math.sin(ang) * 0.046 * S, L.torsoH * 0.94, Math.cos(ang) * 0.048 * S + 0.012 * S);
        tuft.rotation.set(0.28 * Math.cos(ang) + (rand() - 0.5) * 0.08, ang, -0.22 * Math.sin(ang));
        beastGroup.add(tuft);
        tuftGeo.dispose();
    }

    // Expressive Draconic Vinyl-Chibi Head
    const headGroup = makeGroup('beast_head_group');
    headGroup.position.set(0, L.torsoH * 1.06, 0.024 * S);
    headGroup.rotation.set(0.06, -0.08, 0.04); // Heroic subtle head tilt
    beastGroup.add(headGroup);

    const headSpec = {
        stylizedPet: true,
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: L.headW,
        craniumH: L.headH,
        snoutW: L.headW * 0.58,
        snoutH: L.headH * 0.44,
        snoutDrop: 0.06,
        browRidge: 0.16,
        cheekFullness: 0.20,
        tubularSeg: 14,
        radialSeg: 16
    };
    const headGeo = makeCreatureHeadLoft(headSpec);
    const headMesh = markNamedPart(makeMesh('beast_head', headGeo, matBeast));
    headGroup.add(headMesh);
    headGeo.dispose();

    // Stylized glossy slit-pupil eyes
    const eyeIrisHex = rarity === 'rare' ? '#00E5FF' : (rarity === 'legendary' ? '#FF9E2C' : '#E080FF');
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const eyeRes = buildStylizedEye(`beast_eye_${sideTag}`, {
            radius: L.rEye,
            irisColor: eyeIrisHex,
            scleraColor: '#FFFDF7',
            pupilShape: 'slit',
            highlightStyle: 'anime_dual',
            showLash: false,
            showEyelid: false
        });
        const eyePos = evalCreatureHeadPoint(headSpec, 0.44, sgn * 48, -0.004 * S);
        eyeRes.group.position.set(eyePos[0], eyePos[1] + 0.004 * S, eyePos[2]);
        eyeRes.group.rotation.y = sgn * 0.42;
        headGroup.add(eyeRes.group);
    }

    // Snout crest & twin ivory fangs
    const snoutCrestGeo = makeRoundedBox(0.018 * S, 0.012 * S, 0.042 * S, 0.005 * S, 2, 2.3);
    const snoutCrest = makeMesh('beast_snout_crest', snoutCrestGeo, matHorn);
    const crestPt = evalCreatureHeadPoint(headSpec, 0.68, 0, 0.002 * S);
    snoutCrest.position.set(0, crestPt[1], crestPt[2]);
    headGroup.add(snoutCrest);
    snoutCrestGeo.dispose();

    const fangGeo = makeLatheProfile([[0, 0], [0.0045 * S, 0], [0.0018 * S, -0.014 * S], [0, -0.016 * S]], 6);
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const fang = makeMesh(`beast_fang_${sideTag}`, fangGeo, matHorn);
        const fPt = evalCreatureHeadPoint(headSpec, 0.78, sgn * 128, -0.002 * S);
        fang.position.set(fPt[0], fPt[1], fPt[2]);
        headGroup.add(fang);
    }
    fangGeo.dispose();

    // Swept-back horns + asymmetric golden battle band on left horn + pointed ears
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const hRoot = evalCreatureHeadPoint(headSpec, 0.24, sgn * 28, -0.008 * S);
        const hornPts = [
            hRoot,
            [hRoot[0] + sgn * 0.024 * S, hRoot[1] + 0.036 * S, hRoot[2] - 0.028 * S],
            [hRoot[0] + sgn * 0.036 * S, hRoot[1] + 0.064 * S, hRoot[2] - 0.064 * S]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.015 * S, 0.011 * S, 0.003 * S], 10, 8);
        headGroup.add(markNamedPart(makeMesh(`beast_horn_${sideTag}`, hornGeo, matHorn)));
        hornGeo.dispose();

        if (sideTag === 'l') {
            const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0.011 * S, -0.006 * S], [0.015 * S, -0.005 * S], [0.015 * S, 0.005 * S], [0.011 * S, 0.006 * S]
            ], 12));
            const band = makeMesh('beast_horn_gold_band_l', bandGeo, matHardware);
            band.position.set(hornPts[1][0], hornPts[1][1], hornPts[1][2]);
            band.rotation.set(-0.62, 0, -0.45);
            headGroup.add(band);
            bandGeo.dispose();
        }

        const eRoot = evalCreatureHeadPoint(headSpec, 0.26, sgn * 72, -0.006 * S);
        const earPts = [
            eRoot,
            [eRoot[0] + sgn * 0.032 * S, eRoot[1] + 0.012 * S, eRoot[2] - 0.022 * S],
            [eRoot[0] + sgn * 0.052 * S, eRoot[1] + 0.020 * S, eRoot[2] - 0.044 * S]
        ];
        const earGeo = makeTaperedTube(earPts, [0.014 * S, 0.010 * S, 0.003 * S], 8, 6, { profile: 'ribbon', aspect: 0.55 });
        headGroup.add(makeMesh(`beast_ear_${sideTag}`, earGeo, matBeast));
        earGeo.dispose();
    }

    // Sculpted chibi bat-dragon wings (swept out for dramatic 4-view silhouette)
    const wingShape = [
        [0, 0],
        [0.055 * S, 0.068 * S],
        [0.102 * S, 0.052 * S],
        [0.086 * S, 0.008 * S],
        [0.064 * S, 0.016 * S],
        [0.044 * S, -0.012 * S],
        [0.020 * S, -0.002 * S]
    ];
    const wingGeo = makeBeveledExtrude(wingShape, 0.009 * S, 0.003 * S, { cornerRadius: 0.005 * S, bevelSegments: 2 });
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const wingHost = makeGroup(`beast_wing_${sideTag}_host`);
        wingHost.position.set(sgn * 0.036 * S, L.torsoH * 0.78, -0.026 * S);
        wingHost.rotation.set(0.16, sgn * -0.58, sgn * 0.14);
        beastGroup.add(wingHost);

        const wingMesh = markNamedPart(makeMesh(`beast_wing_${sideTag}`, wingGeo, matWingWeb));
        if (sgn < 0) wingMesh.rotation.y = Math.PI;
        wingHost.add(wingMesh);

        const sparPts = [
            [0, 0, 0],
            [sgn * 0.052 * S, 0.066 * S, 0],
            [sgn * 0.098 * S, 0.050 * S, 0]
        ];
        const sparGeo = makeTaperedTube(sparPts, [0.009 * S, 0.007 * S, 0.0035 * S], 8, 6);
        wingHost.add(makeMesh(`beast_wing_spar_${sideTag}`, sparGeo, matBeast));
        sparGeo.dispose();
    }
    wingGeo.dispose();

    // Asymmetric curled sweeping tail + faceted spade tip
    const tailPts = [
        [0, 0.028 * S, -0.046 * S],
        [-0.048 * S, 0.022 * S, -0.068 * S],
        [-0.088 * S, 0.026 * S, -0.032 * S],
        [-0.092 * S, 0.046 * S, 0.022 * S]
    ];
    const tailGeo = makeTaperedTube(tailPts, [0.022 * S, 0.017 * S, 0.013 * S, 0.008 * S], 12, 8);
    beastGroup.add(markNamedPart(makeMesh('beast_tail', tailGeo, matBeast)));
    tailGeo.dispose();

    const spadeRaw = new THREE.OctahedronGeometry(0.018 * S, 0);
    spadeRaw.scale(0.65, 1.15, 1.35);
    const spadeGeo = bakeConvexEdgeHighlight(makeFaceted(spadeRaw));
    const spadeMesh = makeMesh('beast_tail_spade', spadeGeo, matHardware);
    spadeMesh.position.set(-0.094 * S, 0.052 * S, 0.032 * S);
    spadeMesh.rotation.set(0.35, -0.42, 0.25);
    beastGroup.add(spadeMesh);
    spadeGeo.dispose();

    // ---- 3. Optional Framed Holographic TCG Card Backdrop ----
    if (hasCardBackdrop) {
        const cardGroup = makeGroup('card_backdrop_group');
        cardGroup.position.set(0, L.plinthH + L.cardH * 0.48, -L.cardBackZ);
        cardGroup.rotation.x = -0.10;
        animGroup.add(cardGroup);

        const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW, L.cardH, L.cardD, 0.006 * S, 2, 2.4));
        const slabMesh = markNamedPart(makeMesh('card_backdrop_slab', slabGeo, matCardSlab));
        cardGroup.add(slabMesh);
        slabGeo.dispose();

        const frameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            L.cardW + 0.014 * S, L.cardH + 0.014 * S, L.cardD + 0.008 * S,
            0.014 * S, 0.006 * S, 0.003 * S, { upAxis: '+z', omitBack: true }
        ));
        const frameMesh = markNamedPart(makeMesh('card_brass_frame', frameGeo, matHardware));
        frameMesh.position.set(0, 0, 0.002 * S);
        cardGroup.add(frameMesh);
        frameGeo.dispose();

        mountSurfaceDecal('card_front_art_decal', slabMesh, matCardFrontDecal, [L.cardW * 0.90, L.cardH * 0.92], {
            face: '+z', surfaceOffset: 0.004 * S, conformToSurface: 'auto', parent: cardGroup
        });
        mountSurfaceDecal('card_back_art_decal', slabMesh, matCardBackDecal, [L.cardW * 0.90, L.cardH * 0.92], {
            face: '-z', surfaceOffset: 0.004 * S, conformToSurface: 'auto', parent: cardGroup
        });

        // Solid stepped mounting brackets anchoring card slab into rear plinth
        const brkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.044 * S, 0.036 * S, 0.005 * S, 2, 2.3));
        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const brk = makeMesh(`card_mount_bracket_${sideTag}`, brkGeo, matHardware);
            brk.position.set(sgn * 0.056 * S, L.plinthH + 0.012 * S, -L.cardBackZ + 0.014 * S);
            animGroup.add(brk);
        }
        brkGeo.dispose();
    }

    // ---- 4. Optional Orbiting Elemental Mana Ring (ring_1_pivot) ----
    if (hasManaRing) {
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.ringY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y' }
        });
        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.06, 0, -0.04] });

        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRingInner, -0.006 * S],
            [L.rRingOuter, -0.004 * S],
            [L.rRingOuter, 0.004 * S],
            [L.rRingInner, 0.006 * S],
            [L.rRingInner, -0.006 * S]
        ], 28));
        const ringMesh = markNamedPart(makeMesh('mana_orbit_ring', ringGeo, matRing, false));
        ringMesh.userData.allowFloat = true;
        ringOffset.add(ringMesh);
        ringGeo.dispose();

        const shardRaw = new THREE.OctahedronGeometry(0.014 * S, 0);
        shardRaw.scale(0.72, 1.35, 0.72);
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(shardRaw));
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2;
            const shard = makeMesh(`mana_orbit_shard_${i + 1}`, shardGeo, matCore, false);
            shard.position.set(Math.cos(ang) * (L.rRingOuter + 0.006 * S), 0.006 * S, Math.sin(ang) * (L.rRingOuter + 0.006 * S));
            shard.userData.allowFloat = true;
            ringOffset.add(shard);
        }
        shardGeo.dispose();
    }

    // ---- 5. Standard Sockets & Analytical Collider ----
    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider([plinthGroup, beastGroup], {
        name: 'col_card_beast_figurine',
        type: 'capsule',
        axis: 'y',
        parentNode: animGroup,
        layer: 'pickup'
    });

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