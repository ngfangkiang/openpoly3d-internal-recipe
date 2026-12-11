// Asset: card_creature_token | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Collectible 3D tabletop CCG creature token with recessed portrait card, sculpted crest, stat badges, mana core, and orbiting aura ring.

export const meta = {
    id: 'card_creature_token',
    name: 'Card Creature Token',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tabletop_token'],
    sceneTags: ['boardgame', 'card', 'token', 'creature', 'tabletop', 'collectible', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cardHeight: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.46, step: 0.02 },
        hasCrownCrest: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Epic Drake Token',
            values: { rarity: 'epic', accentColor: '', cardHeight: 0.36, hasCrownCrest: true, hasOrbitRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Starter Minion Chip',
            values: { rarity: 'common', accentColor: '', cardHeight: 0.28, hasCrownCrest: false, hasOrbitRing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Mythic Boss Standee',
            values: { rarity: 'legendary', accentColor: '#FF9E2C', cardHeight: 0.44, hasCrownCrest: true, hasOrbitRing: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Luminous Summon Token',
            values: { rarity: 'epic', accentColor: '#00E5FF', cardHeight: 0.38, hasCrownCrest: true, hasOrbitRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sleek Tactical Card',
            values: { rarity: 'rare', accentColor: '#2F81F7', cardHeight: 0.34, hasCrownCrest: false, hasOrbitRing: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tabletop_polyhedral_dice_set', 'mana_crystal_counter_tray', 'fantasy_card_deck_box', 'hex_battle_grid_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeBeveledExtrude, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cardHeight = clamp(options.cardHeight, 0.28, 0.46, 0.36);
    const hasCrownCrest = options.hasCrownCrest !== undefined ? Boolean(options.hasCrownCrest) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, cardHeight, hasCrownCrest, hasOrbitRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        common: { metal: '#98A4B3', velvet: '#3A4E6C', wood: '#6E4726', crest: '#7A828E', gem: '#56E39F', cardBg: '#2B3548', atk: '#C93B4B', hp: '#3B8C5A' },
        rare: { metal: '#B8C4D0', velvet: '#244A8A', wood: '#5A3A22', crest: '#4E7EC2', gem: '#00E5FF', cardBg: '#1E2F54', atk: '#D9483B', hp: '#2F8F6B' },
        epic: { metal: '#D4A24C', velvet: '#52296E', wood: '#4D2F1E', crest: '#8F5AC9', gem: '#C84BFF', cardBg: '#2E1B47', atk: '#D94141', hp: '#32966A' },
        legendary: { metal: '#E6B84C', velvet: '#7A1E2E', wood: '#3E2216', crest: '#D96B27', gem: '#FF9E2C', cardBg: '#3D171E', atk: '#E03E3E', hp: '#38A169' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const gemHex = resolveHex(accentColor, pal.gem);

    const cardH = cardHeight * S;
    const cardW = cardH * 0.70;
    const cardD = 0.032 * S;
    const baseH = 0.056 * S;
    const rBase = Math.max(cardW * 0.56, 0.145 * S);
    const frameBorder = 0.022 * S;
    const recessD = 0.011 * S;
    const tiltRad = 0.105;
    const maxBodyOuterR = Math.hypot(cardW * 0.5 + (hasCrownCrest ? 0.028 * S : 0.008 * S), cardD * 0.5 + cardH * Math.sin(tiltRad) * 0.5 + 0.024 * S);

    const L = strictLayout({
        S,
        cardH,
        cardW,
        cardD,
        baseH,
        rBase,
        frameBorder,
        recessD,
        cardBevel: 0.006 * S,
        tiltRad,
        cradleH: 0.034 * S,
        cradleW: cardW * 0.78,
        rBadge: 0.034 * S,
        rGem: 0.026 * S,
        rStud: 0.009 * S,
        rRing: Math.max(maxBodyOuterR + 0.044 * S, rBase + 0.046 * S),
        rRingTube: 0.0075 * S,
        ringY: baseH + cardH * 0.52
    });

    const matWood = makeMat('mat_token_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matVelvet = makeMat('mat_token_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_token_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
    });
    const matRingMetal = makeMat('mat_token_ring_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matParchment = makeMat('mat_token_parchment', 'primary_surface', {
        color: '#F4E8D1', roughness: 0.52, metalness: 0.02
    });
    const matCrest = makeMat('mat_token_crest', 'secondary_trim', {
        color: pal.crest, roughness: 0.42, metalness: 0.14
    });
    const matAtk = makeMat('mat_token_atk', 'secondary_trim', {
        color: pal.atk, roughness: 0.34, metalness: 0.18
    });
    const matHp = makeMat('mat_token_hp', 'secondary_trim', {
        color: pal.hp, roughness: 0.34, metalness: 0.18
    });
    const matGem = makeMat('mat_token_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.16,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.35,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const decalFrontMat = makeCanvasDecal('decal_card_front', (ctx, w, h) => {
        const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
        bgGrad.addColorStop(0, '#1B142E');
        bgGrad.addColorStop(0.55, pal.cardBg);
        bgGrad.addColorStop(1, '#120E1D');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, w, h);

        // Radial arcane halo behind creature silhouette
        const rad = ctx.createRadialGradient(w * 0.5, h * 0.39, w * 0.05, w * 0.5, h * 0.39, w * 0.38);
        rad.addColorStop(0, gemHex);
        rad.addColorStop(0.55, 'rgba(212, 162, 76, 0.25)');
        rad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = rad;
        ctx.fillRect(0, 0, w, h * 0.72);

        // Inner gilded border
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = Math.max(4, w * 0.022);
        ctx.strokeRect(w * 0.05, h * 0.04, w * 0.90, h * 0.92);

        // Stylized horned drake crest silhouette
        ctx.save();
        ctx.translate(w * 0.5, h * 0.40);
        // Wings
        ctx.fillStyle = '#F4E8D1';
        ctx.beginPath();
        ctx.moveTo(0, h * 0.04);
        ctx.lineTo(-w * 0.34, -h * 0.14);
        ctx.lineTo(-w * 0.26, h * 0.08);
        ctx.lineTo(-w * 0.12, h * 0.12);
        ctx.lineTo(0, h * 0.06);
        ctx.lineTo(w * 0.12, h * 0.12);
        ctx.lineTo(w * 0.26, h * 0.08);
        ctx.lineTo(w * 0.34, -h * 0.14);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.014;
        ctx.stroke();

        // Dragon head & horns
        ctx.fillStyle = pal.crest;
        ctx.beginPath();
        ctx.moveTo(0, -h * 0.17);
        ctx.lineTo(-w * 0.14, -h * 0.04);
        ctx.lineTo(-w * 0.09, h * 0.12);
        ctx.lineTo(0, h * 0.17);
        ctx.lineTo(w * 0.09, h * 0.12);
        ctx.lineTo(w * 0.14, -h * 0.04);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Twin glowing eyes
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.ellipse(-w * 0.048, -h * 0.01, w * 0.024, h * 0.015, -0.25, 0, Math.PI * 2);
        ctx.ellipse(w * 0.048, -h * 0.01, w * 0.024, h * 0.015, 0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Name ribbon & parchment rule box
        ctx.fillStyle = '#F4E8D1';
        ctx.fillRect(w * 0.09, h * 0.65, w * 0.82, h * 0.23);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.014;
        ctx.strokeRect(w * 0.09, h * 0.65, w * 0.82, h * 0.23);

        ctx.fillStyle = '#2B1D14';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `bold ${Math.round(w * 0.092)}px Georgia, serif`;
        ctx.fillText('ASTRAL DRAKE', w * 0.5, h * 0.725, w * 0.74);

        ctx.fillStyle = '#5A3A22';
        ctx.font = `600 ${Math.round(w * 0.056)}px sans-serif`;
        ctx.fillText('CREATURE TOKEN', w * 0.5, h * 0.815, w * 0.74);
    }, { width: 512, height: 512, roughness: 0.44, metalness: 0.06, transparent: false });

    const decalBackMat = makeCanvasDecal('decal_card_back', (ctx, w, h) => {
        ctx.fillStyle = pal.velvet;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.032;
        ctx.strokeRect(w * 0.07, h * 0.06, w * 0.86, h * 0.88);
        ctx.lineWidth = w * 0.012;
        ctx.strokeRect(w * 0.12, h * 0.11, w * 0.76, h * 0.78);

        // Central compass star sigil
        ctx.save();
        ctx.translate(w * 0.5, h * 0.5);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(0, 0, w * 0.24, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = pal.metal;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const r = i % 2 === 0 ? w * 0.22 : w * 0.08;
            const px = Math.cos(ang) * r;
            const py = Math.sin(ang) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(0, 0, w * 0.055, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }, { width: 512, height: 512, roughness: 0.56, metalness: 0.14, transparent: false });

    const decalAtkMat = makeCanvasDecal('decal_stat_atk', (ctx, w, h) => {
        ctx.fillStyle = pal.atk;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.08;
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `bold ${Math.round(w * 0.54)}px Georgia, serif`;
        ctx.fillText('4', w * 0.5, h * 0.53, w * 0.65);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.12, clipCircle: true });

    const decalHpMat = makeCanvasDecal('decal_stat_hp', (ctx, w, h) => {
        ctx.fillStyle = pal.hp;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.08;
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `bold ${Math.round(w * 0.54)}px Georgia, serif`;
        ctx.fillText('5', w * 0.5, h * 0.53, w * 0.65);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.12, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_token_metal) matByName.mat_token_metal.color.set(p.metal);
        if (matByName.mat_token_ring_metal) matByName.mat_token_ring_metal.color.set(p.metal);
        if (matByName.mat_token_velvet) matByName.mat_token_velvet.color.set(p.velvet);
        if (matByName.mat_token_wood) matByName.mat_token_wood.color.set(p.wood);
        if (matByName.mat_token_crest) matByName.mat_token_crest.color.set(p.crest);
        if (matByName.mat_token_atk) matByName.mat_token_atk.color.set(p.atk);
        if (matByName.mat_token_hp) matByName.mat_token_hp.color.set(p.hp);
        if (matByName.mat_token_gem) {
            matByName.mat_token_gem.color.set(g);
            setDayEmissive(matByName.mat_token_gem, g, 0.35);
            setNightEmissive(matByName.mat_token_gem, g, 1.45);
        }
    });

    // 1. Weighted Tabletop Token Plinth (Base)
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rBase * 0.96, 0],
        [L.rBase, L.baseH * 0.22],
        [L.rBase * 0.94, L.baseH * 0.58],
        [L.rBase * 0.84, L.baseH * 0.84],
        [L.rBase * 0.78, L.baseH],
        [0, L.baseH]
    ], 16);
    const plinthMesh = markNamedPart(makeMesh('token_plinth_base', plinthGeo, matWood));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const plinthRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBase * 0.89, L.baseH * 0.44],
        [L.rBase * 1.03, L.baseH * 0.50],
        [L.rBase * 1.03, L.baseH * 0.66],
        [L.rBase * 0.85, L.baseH * 0.74]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('token_plinth_rim', plinthRimGeo, matMetal)));
    plinthRimGeo.dispose();

    const feltDeckGeo = makeLatheProfile([
        [0, L.baseH - 0.002 * S],
        [L.rBase * 0.72, L.baseH - 0.002 * S],
        [L.rBase * 0.70, L.baseH + 0.006 * S],
        [0, L.baseH + 0.006 * S]
    ], 16);
    animGroup.add(makeMesh('token_plinth_felt', feltDeckGeo, matVelvet));
    feltDeckGeo.dispose();

    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3 + Math.PI / 6;
        const stud = makeMesh(`token_base_stud_${i + 1}`, studGeo, matMetal);
        stud.position.set(Math.cos(ang) * L.rBase * 0.98, L.baseH * 0.58, Math.sin(ang) * L.rBase * 0.98);
        animGroup.add(stud);
    }
    studGeo.dispose();

    // Twin cradle jaws gripping card bottom
    const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cradleW, L.cradleH, 0.018 * S, 0.005 * S, 2, 2.3));
    for (const [tag, zSign] of [['front', 1], ['rear', -1]]) {
        const jaw = makeMesh(`token_cradle_${tag}`, jawGeo, matMetal);
        jaw.position.set(0, L.baseH + L.cradleH * 0.36, zSign * (L.cardD * 0.5 + 0.006 * S));
        animGroup.add(jaw);
    }
    jawGeo.dispose();

    // 2. Card Standee Assembly (Zeroed card_pivot + showcase tilt in card_offset)
    const cardPivot = mountPivotAtLocal('card_pivot', animGroup, [0, L.baseH + 0.004 * S, 0], {
        role: 'showcase_tilt',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'y'],
        limitsDeg: { x: [-15, 15], y: [-180, 180] }
    });
    const cardOffset = makeOffsetGroup(cardPivot, 'card_offset', { rot: [-L.tiltRad, 0, 0] });

    // Main recessed card frame (front recessed well + solid back face)
    const cardBodyGeo = bakeConvexEdgeHighlight(
        makeRecessedPanel(L.cardW, L.cardH, L.cardD, L.frameBorder, L.recessD, L.cardBevel, { upAxis: '+z' })
    );
    const cardBodyMesh = markNamedPart(makeMesh('token_card_frame', cardBodyGeo, matMetal));
    cardBodyMesh.position.set(0, L.cardH * 0.5 - 0.008 * S, 0);
    cardOffset.add(cardBodyMesh);
    cardBodyGeo.dispose();

    // Inner recessed portrait backing plate (unobstructed host for front card art decal)
    const innerW = L.cardW - L.frameBorder * 2.15;
    const innerH = L.cardH - L.frameBorder * 2.15;
    const plateD = 0.006 * S;
    const portraitPlateGeo = makeRoundedBox(innerW, innerH, plateD, 0.002 * S, 1, 2.2);
    const portraitPlate = markNamedPart(makeMesh('token_portrait_plate', portraitPlateGeo, matParchment));
    portraitPlate.position.set(0, L.cardH * 0.5 - 0.008 * S, L.cardD * 0.5 - L.recessD + plateD * 0.5 + 0.001 * S);
    cardOffset.add(portraitPlate);
    portraitPlateGeo.dispose();

    mountSurfaceDecal('decal_card_front_mesh', portraitPlate, decalFrontMat, [innerW * 0.96, innerH * 0.96], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: false, parent: cardOffset
    });

    // Ornate card back decal on solid rear face
    mountSurfaceDecal('decal_card_back_mesh', cardBodyMesh, decalBackMat, [L.cardW * 0.84, L.cardH * 0.86], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: false, parent: cardOffset
    });

    // 4 Sculpted Corner Filigree Claws
    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, L.cardD + 0.010 * S, 0.007 * S, 2, 2.4));
    for (const [ctag, sx, sy] of [['tl', -1, 1], ['tr', 1, 1], ['bl', -1, -1], ['br', 1, -1]]) {
        const corner = makeMesh(`card_corner_${ctag}`, cornerGeo, matCrest);
        corner.position.set(sx * (L.cardW * 0.5 - 0.012 * S), L.cardH * 0.5 - 0.008 * S + sy * (L.cardH * 0.5 - 0.012 * S), 0);
        cardOffset.add(corner);
    }
    cornerGeo.dispose();

    // Side beveled edge ribs for rich side & back_34 silhouette
    const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.cardH * 0.52, L.cardD + 0.006 * S, 0.004 * S, 2, 2.3));
    for (const [stag, sx] of [['l', -1], ['r', 1]]) {
        const rib = makeMesh(`card_side_rib_${stag}`, sideRibGeo, matMetal);
        rib.position.set(sx * (L.cardW * 0.5 + 0.002 * S), L.cardH * 0.5 - 0.008 * S, 0);
        cardOffset.add(rib);
    }
    sideRibGeo.dispose();

    // 3. Physical 3D Stat Badges (ATK bottom-left, HP bottom-right)
    const badgeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBadge, 0],
        [L.rBadge * 1.06, 0.006 * S],
        [L.rBadge * 0.92, 0.016 * S],
        [0, 0.016 * S]
    ], 14));
    badgeGeo.rotateX(Math.PI * 0.5);

    const badgeY = 0.026 * S;
    const badgeZ = L.cardD * 0.5 + 0.002 * S;
    const atkMesh = markNamedPart(makeMesh('stat_atk_badge', badgeGeo, matAtk));
    atkMesh.position.set(-L.cardW * 0.44, badgeY, badgeZ);
    cardOffset.add(atkMesh);

    const hpMesh = markNamedPart(makeMesh('stat_hp_badge', badgeGeo, matHp));
    hpMesh.position.set(L.cardW * 0.44, badgeY, badgeZ);
    cardOffset.add(hpMesh);
    badgeGeo.dispose();

    mountSurfaceDecal('decal_atk_badge_mesh', atkMesh, decalAtkMat, [L.rBadge * 1.62, L.rBadge * 1.62], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false, parent: cardOffset
    });
    mountSurfaceDecal('decal_hp_badge_mesh', hpMesh, decalHpMat, [L.rBadge * 1.62, L.rBadge * 1.62], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false, parent: cardOffset
    });

    // 4. Top Mana Cost Bezel & Faceted Energy Core (core_pivot)
    const bezelY = L.cardH - 0.006 * S;
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S],
        [L.rGem * 1.25, -0.012 * S],
        [L.rGem * 1.38, 0.006 * S],
        [L.rGem * 1.08, 0.016 * S],
        [0, 0.010 * S]
    ], 12));
    const bezelMesh = markNamedPart(makeMesh('mana_crown_bezel', bezelGeo, matMetal));
    bezelMesh.position.set(0, bezelY, 0);
    cardOffset.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', cardOffset, [0, bezelY + 0.018 * S, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y' }
    });
    const gemRawGeo = new THREE.OctahedronGeometry(L.rGem, 0);
    gemRawGeo.scale(0.86, 1.32, 0.72);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRawGeo));
    corePivot.add(markNamedPart(makeMesh('mana_crystal_core', gemGeo, matGem)));
    gemGeo.dispose();

    // 5. Optional Sculpted Dragon Crown Crest & Plinth Rune Plaques (hasCrownCrest)
    if (hasCrownCrest) {
        const wingPts = [
            [0.0, 0.0],
            [0.032 * S, 0.004 * S],
            [0.072 * S, 0.028 * S],
            [0.082 * S, 0.050 * S],
            [0.044 * S, 0.036 * S],
            [0.016 * S, 0.024 * S]
        ];
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.014 * S, 0.003 * S, { bevelSegments: 2 }));
        for (const [wtag, sx] of [['l', -1], ['r', 1]]) {
            const wing = makeMesh(`crest_wing_${wtag}`, wingGeo, matMetal);
            wing.position.set(sx * (L.rGem * 1.05), bezelY - 0.006 * S, 0);
            if (sx < 0) wing.rotation.y = Math.PI;
            cardOffset.add(wing);
        }
        wingGeo.dispose();

        // Sculpted curved horns flanking the mana bezel
        for (const [htag, sx] of [['l', -1], ['r', 1]]) {
            const hornPts = [
                [sx * L.rGem * 0.95, bezelY - 0.004 * S, 0],
                [sx * (L.rGem * 1.85), bezelY + 0.024 * S, -0.004 * S],
                [sx * (L.rGem * 2.15), bezelY + 0.062 * S, -0.010 * S]
            ];
            const hornGeo = makeTaperedTube(hornPts, [0.009 * S, 0.0065 * S, 0.002 * S], 8, 6);
            cardOffset.add(makeMesh(`crest_horn_${htag}`, hornGeo, matCrest));
            hornGeo.dispose();
        }

        // Flanking plinth rune tablets seated firmly on plinth top
        const runeTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.028 * S, 0.016 * S, 0.004 * S, 2, 2.3));
        for (const [rtag, sx] of [['l', -1], ['r', 1]]) {
            const tab = makeMesh(`plinth_rune_${rtag}`, runeTabGeo, matCrest);
            tab.position.set(sx * (L.rBase * 0.68), L.baseH + 0.010 * S, 0.016 * S);
            tab.rotation.y = sx * -0.32;
            animGroup.add(tab);
        }
        runeTabGeo.dispose();
    }

    // 6. Optional Orbiting Arcane Tabletop Aura Ring (hasOrbitRing)
    if (hasOrbitRing) {
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.ringY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.8 }
        });
        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.18, 0, -0.10] });

        const ringPts = [];
        const segs = 28;
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            ringPts.push([Math.cos(a) * L.rRing, 0, Math.sin(a) * L.rRing]);
        }
        const ringGeo = makeTaperedTube(ringPts, L.rRingTube, segs, 6, { closed: true, profile: 'strap', aspect: 1.5 });
        const ringMesh = markNamedPart(makeMesh('token_aura_ring', ringGeo, matRingMetal, false));
        ringMesh.userData.allowFloat = true;
        ringOffset.add(ringMesh);
        ringGeo.dispose();

        const pipRaw = new THREE.OctahedronGeometry(0.015 * S, 0);
        const pipGeo = bakeConvexEdgeHighlight(makeFaceted(pipRaw));
        for (const [pi, ang] of [[1, 0], [2, Math.PI]]) {
            const pip = makeMesh(`token_ring_pip_${pi}`, pipGeo, matGem, false);
            pip.position.set(Math.cos(ang) * L.rRing, 0, Math.sin(ang) * L.rRing);
            pip.userData.allowFloat = true;
            ringOffset.add(pip);
        }
        pipGeo.dispose();
    }

    // 7. Sockets & Analytical Physics Collider
    addSocket('pickup_center', animGroup, [0, L.baseH + L.cardH * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider([plinthMesh, cardBodyMesh], { name: 'col_token_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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