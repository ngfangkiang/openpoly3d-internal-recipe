// Asset: talking_stinkbug_card | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Sculpted 3D talking stinkbug tabletop card with hinged mandible, glowing sigil core, decals, and optional easel stand.

export const meta = {
    id: 'talking_stinkbug_card',
    name: 'Talking Stinkbug Card',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tabletop_card', 'talking_companion'],
    sceneTags: ['card', 'boardgame', 'stinkbug', 'insect', 'talking', 'tabletop', 'collectible', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cardAspect: { type: 'number', group: 'proportion', default: 1.45, min: 1.25, max: 1.65, step: 0.05 },
        talkOpen: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.15 },
        hasStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Enchanted Stinkbug Card',
            values: { rarity: 'rare', accentColor: '', cardAspect: 1.45, talkOpen: 0.35, hasStand: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Field Card',
            values: { rarity: 'common', accentColor: '', cardAspect: 1.25, talkOpen: 0.0, hasStand: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Gilded Foil Edition',
            values: { rarity: 'legendary', accentColor: '', cardAspect: 1.65, talkOpen: 0.85, hasStand: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Whispering Night Sigil',
            values: { rarity: 'rare', accentColor: '#48FF88', cardAspect: 1.50, talkOpen: 0.70, hasStand: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Standalone Amber Relic',
            values: { rarity: 'legendary', accentColor: '#FF9E2C', cardAspect: 1.35, talkOpen: 0.50, hasStand: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['carved_wooden_deck_box', 'brass_tabletop_scale', 'glowing_bone_token_stack', 'painted_wolf_totem_figurine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferPropVfxRoleProfile, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        buildStylizedEye, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cardAspect = clamp(options.cardAspect, 1.25, 1.65, 1.45);
    const talkOpen = clamp(options.talkOpen, 0.0, 1.0, 0.35);
    const hasStand = options.hasStand !== undefined ? Boolean(options.hasStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, cardAspect, talkOpen, hasStand, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        rarity: rarity === 'legendary' ? 'legendary' : rarity === 'rare' ? 'rare' : 'common'
    });

    const PALETTES = {
        common: {
            paper: '#DFCFAF', paperTrim: '#B8A07A', wood: '#6A492E',
            metal: '#7D8792', shell: '#5A7844', shellTrim: '#8A7B50',
            wax: '#A8383B', glow: '#78E068', iris: '#8CE86C'
        },
        rare: {
            paper: '#EADBB9', paperTrim: '#C5AC7C', wood: '#5A3A22',
            metal: '#D4A24C', shell: '#447A4B', shellTrim: '#98814C',
            wax: '#C23545', glow: '#4CE88A', iris: '#66F09A'
        },
        legendary: {
            paper: '#F4E7C8', paperTrim: '#D6B978', wood: '#462B1A',
            metal: '#E6B84C', shell: '#2F6E58', shellTrim: '#B6944E',
            wax: '#9E2B5C', glow: '#FF9E2C', iris: '#FFB84D'
        }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cardW = 0.285 * S;
    const cardH = cardW * cardAspect;
    const cardD = 0.024 * S;
    const standH = hasStand ? 0.042 * S : 0;
    const tiltRad = hasStand ? -0.175 : 0;

    const L = strictLayout({
        S, cardW, cardH, cardD, standH, tiltRad,
        rCorner: 0.014 * S,
        frameMargin: 0.016 * S,
        portW: cardW * 0.78,
        portH: cardH * 0.44,
        portY: cardH * 0.54,
        titleY: cardH * 0.855,
        titleH: cardH * 0.115,
        statsY: cardH * 0.185,
        statsH: cardH * 0.175,
        bugScale: cardW * 0.56,
        jawY: cardH * 0.54 + cardW * 0.56 * 0.18,
        jawZ: cardD * 0.5 + 0.030 * S,
        sigilY: cardH * 0.068,
        sigilZ: cardD * 0.5 + 0.012 * S,
        rSigil: 0.020 * S,
        rEye: 0.0135 * S,
        rPin: 0.0065 * S,
        rSeal: 0.022 * S,
        rSpeaker: 0.032 * S,
        cardPivotY: hasStand ? standH * 0.72 : 0
    });

    const matPaper = makeMat('mat_card_parchment', 'primary_surface', {
        color: pal.paper, roughness: 0.86, metalness: 0.0, microKind: 'cloth', weathering: 'subtle'
    });
    const matPaperTrim = makeMat('mat_card_border', 'secondary_trim', {
        color: pal.paperTrim, roughness: 0.74, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_card_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBugShell = makeMat('mat_stinkbug_shell', 'organic_skin', {
        color: pal.shell, roughness: 0.42, metalness: 0.08, microKind: 'scales', aoMode: 'warm'
    });
    const matBugTrim = makeMat('mat_stinkbug_chitin', 'secondary_trim', {
        color: pal.shellTrim, roughness: 0.56, metalness: 0.06, microKind: 'leather'
    });
    const matBugDark = makeMat('mat_stinkbug_dark', 'secondary_trim', {
        color: '#2A2622', roughness: 0.62, metalness: 0.06
    });
    const matWax = makeMat('mat_wax_seal', 'cloth_accent', {
        color: pal.wax, roughness: 0.34, metalness: 0.04
    });
    const matSigil = makeMat('mat_sigil_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matTitleDecal = makeCanvasDecal('mat_card_title_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B2818';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#C9A45C';
        ctx.lineWidth = 4;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#F5E7C8';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('STINKBUG', 26, h * 0.52, w * 0.64);
        // Bone cost pips on top-right
        for (let i = 0; i < 2; i++) {
            const cx = w - 42 - i * 36;
            const cy = h * 0.5;
            ctx.fillStyle = '#EAD8B0';
            ctx.beginPath();
            ctx.arc(cx, cy, 12, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#5A3A22';
            ctx.lineWidth = 3;
            ctx.stroke();
        }
    }, { width: 512, height: 128, roughness: 0.72, metalness: 0.05 });

    const matStatsDecal = makeCanvasDecal('mat_card_stats_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#E5D3AD';
        ctx.fillRect(6, 6, w - 12, h - 12);
        ctx.strokeStyle = '#5A3E24';
        ctx.lineWidth = 5;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        // Speech line banner
        ctx.fillStyle = '#3A281A';
        ctx.font = 'italic bold 26px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('"Psst... play me!"', w * 0.5, h * 0.25, w * 0.86);
        // Divider
        ctx.strokeStyle = '#8B6D43';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(28, h * 0.44);
        ctx.lineTo(w - 28, h * 0.44);
        ctx.stroke();
        // Attack (left)
        ctx.fillStyle = '#7A2424';
        ctx.font = 'bold 64px Georgia, serif';
        ctx.textAlign = 'left';
        ctx.fillText('1', 42, h * 0.74, 80);
        ctx.fillStyle = '#4A3320';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('ATK', 92, h * 0.78, 60);
        // Bio-stink sigil (center)
        ctx.strokeStyle = '#3A6B3E';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.72, 26, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#3A6B3E';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('~', w * 0.5, h * 0.72, 36);
        // Health (right)
        ctx.fillStyle = '#2B5E3F';
        ctx.font = 'bold 64px Georgia, serif';
        ctx.textAlign = 'right';
        ctx.fillText('2', w - 42, h * 0.74, 80);
        ctx.fillStyle = '#4A3320';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('HP', w - 92, h * 0.78, 60);
    }, { width: 512, height: 224, roughness: 0.78, metalness: 0.02 });

    const matBackDecal = makeCanvasDecal('mat_card_back_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B281A';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#C99B49';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = '#8F6A34';
        ctx.lineWidth = 3;
        ctx.strokeRect(32, 32, w - 64, h - 64);
        // Central mystical beetle-eye emblem
        const cx = w * 0.5, cy = h * 0.48;
        ctx.strokeStyle = '#D8AE58';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(cx, cy - 82);
        ctx.lineTo(cx + 62, cy);
        ctx.lineTo(cx, cy + 82);
        ctx.lineTo(cx - 62, cy);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#4B7A4E';
        ctx.beginPath();
        ctx.arc(cx, cy, 34, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#F2E2BC';
        ctx.beginPath();
        ctx.ellipse(cx, cy, 10, 24, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#D8AE58';
        ctx.font = 'bold 24px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VOX INSECTA', cx, h - 54, w - 80);
    }, { width: 384, height: 384, roughness: 0.74, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_card_parchment) matByName.mat_card_parchment.color.set(p.paper);
        if (matByName.mat_card_border) matByName.mat_card_border.color.set(p.paperTrim);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_card_brass) matByName.mat_card_brass.color.set(p.metal);
        if (matByName.mat_stinkbug_shell) matByName.mat_stinkbug_shell.color.set(p.shell);
        if (matByName.mat_stinkbug_chitin) matByName.mat_stinkbug_chitin.color.set(p.shellTrim);
        if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.wax);
        if (matByName.mat_sigil_glow) {
            matByName.mat_sigil_glow.color.set(g);
            setDayEmissive(matByName.mat_sigil_glow, g, 0.32);
            setNightEmissive(matByName.mat_sigil_glow, g, 1.45);
        }
    });

    // ---- 1. Optional Carved Wooden Tabletop Card Stand ----
    const standGroup = makeGroup('card_stand_group');
    if (hasStand) {
        const baseW = L.cardW * 0.96;
        const baseD = 0.145 * S;
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(baseW, L.standH, baseD, 0.008 * S, 2, 2.3, 0.92));
        const plinthMesh = makeMesh('stand_wood_plinth', plinthGeo, matWood);
        plinthMesh.position.set(0, L.standH * 0.5, -0.012 * S);
        standGroup.add(markNamedPart(plinthMesh));
        plinthGeo.dispose();

        const frontLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(baseW * 0.90, 0.022 * S, 0.018 * S, 0.005 * S, 2, 2.3));
        const frontLip = makeMesh('stand_front_lip', frontLipGeo, matWood);
        frontLip.position.set(0, L.standH + 0.004 * S, 0.024 * S);
        standGroup.add(frontLip);
        frontLipGeo.dispose();

        const rearLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(baseW * 0.90, 0.028 * S, 0.022 * S, 0.005 * S, 2, 2.3));
        const rearLip = makeMesh('stand_rear_lip', rearLipGeo, matWood);
        rearLip.position.set(0, L.standH + 0.007 * S, -0.028 * S);
        standGroup.add(rearLip);
        rearLipGeo.dispose();

        const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW * 0.34, L.cardH * 0.32, 0.020 * S, 0.006 * S, 2, 2.3, 0.78));
        const braceMesh = makeMesh('stand_rear_brace', braceGeo, matWood);
        braceMesh.position.set(0, L.standH + L.cardH * 0.12, -0.056 * S);
        braceMesh.rotation.x = 0.22;
        standGroup.add(markNamedPart(braceMesh));
        braceGeo.dispose();

        const trimBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(baseW * 0.84, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.3));
        const trimBar = makeMesh('stand_brass_nameplate', trimBarGeo, matBrass);
        trimBar.position.set(0, L.standH * 0.48, baseD * 0.5 - 0.012 * S + 0.001 * S);
        standGroup.add(trimBar);
        trimBarGeo.dispose();

        const pinGeo = makeLatheProfile([
            [0, 0], [L.rPin * 1.1, 0], [L.rPin * 1.1, 0.007 * S], [L.rPin * 0.6, 0.010 * S], [0, 0.010 * S]
        ], 10);
        for (const [si, sx] of [-baseW * 0.34, baseW * 0.34].entries()) {
            const pin = makeMesh(`stand_brass_pin_${si + 1}`, pinGeo, matBrass);
            pin.position.set(sx, L.standH + 0.011 * S, 0.024 * S);
            standGroup.add(pin);
        }
        pinGeo.dispose();
        animGroup.add(standGroup);
    }

    // ---- 2. Card Pivot & Reclined Host ----
    const cardPivot = mountPivotAtLocal('card_pivot', animGroup, [0, L.cardPivotY, 0], {
        role: 'card_body', kind: 'rigid_pivot', order: 'YXZ',
        axes: ['x', 'y', 'z'], limitsDeg: { x: [-25, 25], y: [-180, 180], z: [-25, 25] }
    });
    const cardHost = makeOffsetGroup(cardPivot, 'card_tilt_offset', { rot: [L.tiltRad, 0, 0] });

    // Primary Card Slab
    const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW, L.cardH, L.cardD, L.rCorner, 2, 2.4));
    const cardSlabMesh = makeMesh('card_slab_body', slabGeo, matPaper);
    cardSlabMesh.position.set(0, L.cardH * 0.5, 0);
    cardHost.add(markNamedPart(cardSlabMesh));
    slabGeo.dispose();

    // Raised Border Rails (Inset cleanly around outer perimeter)
    const railThick = 0.012 * S;
    const railD = 0.010 * S;
    const railZ = L.cardD * 0.5 + 0.002 * S;
    const hRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW - 0.024 * S, railThick, railD, 0.003 * S, 1, 2.3));
    for (const [ri, ry] of [L.cardH - 0.012 * S, 0.012 * S].entries()) {
        const rail = makeMesh(`card_border_h_${ri + 1}`, hRailGeo, matPaperTrim);
        rail.position.set(0, ry, railZ);
        cardHost.add(rail);
    }
    hRailGeo.dispose();

    const vRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(railThick, L.cardH - 0.044 * S, railD, 0.003 * S, 1, 2.3));
    for (const [ri, rx] of [-L.cardW * 0.5 + 0.012 * S, L.cardW * 0.5 - 0.012 * S].entries()) {
        const rail = makeMesh(`card_border_v_${ri + 1}`, vRailGeo, matPaperTrim);
        rail.position.set(rx, L.cardH * 0.5, railZ);
        cardHost.add(rail);
    }
    vRailGeo.dispose();

    // 4 Corner Brass Guards + Rivets
    const cornerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.040 * S, 0], [0.040 * S, 0.014 * S], [0.014 * S, 0.014 * S], [0.014 * S, 0.040 * S], [0, 0.040 * S]
    ], L.cardD + 0.009 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }));
    const rivetGeo = new THREE.SphereGeometry(0.0052 * S, 8, 6);
    const cornerSpecs = [
        ['bl', -L.cardW * 0.5 - 0.002 * S, -0.002 * S, 0],
        ['br', L.cardW * 0.5 + 0.002 * S, -0.002 * S, Math.PI * 0.5],
        ['tr', L.cardW * 0.5 + 0.002 * S, L.cardH + 0.002 * S, Math.PI],
        ['tl', -L.cardW * 0.5 - 0.002 * S, L.cardH + 0.002 * S, -Math.PI * 0.5]
    ];
    for (const [tag, cx, cy, rz] of cornerSpecs) {
        const cap = makeMesh(`card_corner_cap_${tag}`, cornerGeo, matBrass);
        cap.position.set(cx, cy, 0);
        cap.rotation.z = rz;
        cardHost.add(cap);
        const rx = cx + (cx < 0 ? 0.012 * S : -0.012 * S);
        const ry = cy + (cy < L.cardH * 0.5 ? 0.012 * S : -0.012 * S);
        const riv = makeMesh(`card_corner_rivet_${tag}`, rivetGeo, matBrass);
        riv.position.set(rx, ry, L.cardD * 0.5 + 0.007 * S);
        cardHost.add(riv);
    }
    cornerGeo.dispose();
    rivetGeo.dispose();

    // ---- 3. Front Plaques & High-Contrast Canvas Decals ----
    const titlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW * 0.80, L.titleH, 0.010 * S, 0.003 * S, 1, 2.3));
    const titlePlateMesh = makeMesh('card_title_plaque', titlePlateGeo, matPaperTrim);
    titlePlateMesh.position.set(0, L.titleY, L.cardD * 0.5 + 0.003 * S);
    cardHost.add(markNamedPart(titlePlateMesh));
    titlePlateGeo.dispose();

    mountSurfaceDecal('card_title_decal', titlePlateMesh, matTitleDecal, [L.cardW * 0.76, L.titleH * 0.88], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: cardHost
    });

    const statsPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW * 0.80, L.statsH, 0.010 * S, 0.003 * S, 1, 2.3));
    const statsPlateMesh = makeMesh('card_stats_plaque', statsPlateGeo, matPaperTrim);
    statsPlateMesh.position.set(0, L.statsY, L.cardD * 0.5 + 0.003 * S);
    cardHost.add(markNamedPart(statsPlateMesh));
    statsPlateGeo.dispose();

    mountSurfaceDecal('card_stats_decal', statsPlateMesh, matStatsDecal, [L.cardW * 0.76, L.statsH * 0.90], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: cardHost
    });

    // Recessed Portrait Frame Bay
    const portFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        L.portW, L.portH, 0.018 * S, 0.013 * S, 0.008 * S, 0.003 * S, { upAxis: '+z', omitBack: false }
    ));
    const portFrameMesh = makeMesh('card_portrait_bay', portFrameGeo, matWood);
    portFrameMesh.position.set(0, L.portY, L.cardD * 0.5 + 0.004 * S);
    cardHost.add(markNamedPart(portFrameMesh));
    portFrameGeo.dispose();

    // ---- 4. Sculpted 3D Talking Stinkbug Relief (Hero Focal Assembly) ----
    const bugGroup = makeGroup('stinkbug_relief_group');
    bugGroup.position.set(0, L.portY - 0.004 * S, L.cardD * 0.5 + 0.012 * S);
    cardHost.add(bugGroup);

    const bS = L.bugScale;
    // Shield-shaped abdomen & scutellum (classic pentagonal stinkbug silhouette)
    const shieldPts = [
        [0, -0.44 * bS],
        [0.34 * bS, -0.18 * bS],
        [0.44 * bS, 0.14 * bS],
        [0.24 * bS, 0.34 * bS],
        [-0.24 * bS, 0.34 * bS],
        [-0.44 * bS, 0.14 * bS],
        [-0.34 * bS, -0.18 * bS]
    ];
    const bodyShieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.022 * S, 0.006 * S, { axis: 'z', bevelSegments: 2 }));
    const bodyShieldMesh = makeMesh('stinkbug_shield_body', bodyShieldGeo, matBugShell);
    bodyShieldMesh.position.set(0, -0.02 * bS, 0.005 * S);
    bugGroup.add(markNamedPart(bodyShieldMesh));
    bodyShieldGeo.dispose();

    // Pronotum shoulder collar
    const pronotumGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76 * bS, 0.24 * bS, 0.026 * S, 0.009 * S, 2, 2.35, 0.78));
    const pronotumMesh = makeMesh('stinkbug_pronotum', pronotumGeo, matBugShell);
    pronotumMesh.position.set(0, 0.22 * bS, 0.012 * S);
    bugGroup.add(markNamedPart(pronotumMesh));
    pronotumGeo.dispose();

    // Raised triangular scutellum ridge
    const scutPts = [
        [0, -0.26 * bS], [0.24 * bS, 0.14 * bS], [-0.24 * bS, 0.14 * bS]
    ];
    const scutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(scutPts, 0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }));
    const scutMesh = makeMesh('stinkbug_scutellum', scutGeo, matBugTrim);
    scutMesh.position.set(0, 0.02 * bS, 0.018 * S);
    bugGroup.add(scutMesh);
    scutGeo.dispose();

    // Paired wing-cover (elytra) side plates with subtle organic tilt
    const elytraGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * bS, 0.34 * bS, 0.014 * S, 0.006 * S, 2, 2.4, 0.74));
    for (const [ei, sgn] of [-1, 1].entries()) {
        const ely = makeMesh(`stinkbug_elytron_${ei === 0 ? 'r' : 'l'}`, elytraGeo, matBugShell);
        ely.position.set(sgn * 0.19 * bS, -0.10 * bS, 0.016 * S);
        ely.rotation.z = -sgn * 0.24;
        ely.rotation.y = sgn * 0.14;
        bugGroup.add(ely);
    }
    elytraGeo.dispose();

    // Chibi Stinkbug Head (upper-front of pronotum)
    const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.40 * bS, 0.30 * bS, 0.036 * S, 0.014 * S, 2, 2.45, 0.88));
    const headMesh = makeMesh('stinkbug_head', headGeo, matBugShell);
    headMesh.position.set(0, 0.34 * bS, 0.020 * S);
    bugGroup.add(markNamedPart(headMesh));
    headGeo.dispose();

    // Expressive Glossy Stylized Eyes
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const eye = buildStylizedEye(`stinkbug_eye_${side}`, {
            radius: L.rEye, irisColor: pal.iris, scleraColor: '#FFF7E8',
            pupilShape: 'round', highlightStyle: 'anime_dual', showLash: false, showEyelid: true,
            eyelidColor: pal.shell
        });
        eye.group.position.set(sgn * 0.125 * bS, 0.38 * bS, 0.035 * S);
        eye.group.rotation.y = sgn * 0.22;
        bugGroup.add(eye.group);
    }

    // Articulated Talking Jaw / Mandible Pivot
    const jawPivot = mountPivotAtLocal('jaw_pivot', cardHost, [0, L.jawY, L.jawZ], {
        role: 'mouth_hinge', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['x'], limitsDeg: { x: [0, 34] }, defaultOpenRatio: talkOpen
    });
    const jawOffset = makeOffsetGroup(jawPivot, 'jaw_open_offset', { rot: [talkOpen * 0.50, 0, 0] });

    const jawPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * bS, 0.10 * bS, 0.022 * S, 0.006 * S, 2, 2.35, 0.82));
    const jawPlate = makeMesh('stinkbug_lower_jaw', jawPlateGeo, matBugTrim);
    jawPlate.position.set(0, -0.025 * bS, 0.010 * S);
    jawOffset.add(markNamedPart(jawPlate));
    jawPlateGeo.dispose();

    // Inner glowing voice reed visible when jaw opens
    const reedGeo = makeFaceted(makeRoundedBox(0.12 * bS, 0.045 * bS, 0.012 * S, 0.003 * S, 1, 2.2));
    const reedMesh = makeMesh('stinkbug_voice_reed', reedGeo, matSigil, false);
    reedMesh.position.set(0, -0.008 * bS, 0.008 * S);
    jawOffset.add(reedMesh);
    reedGeo.dispose();

    // Paired Mandible Pincers on Jaw
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const pincerGeo = makeTaperedTube([
            [sgn * 0.08 * bS, -0.015 * bS, 0.012 * S],
            [sgn * 0.11 * bS, -0.028 * bS, 0.024 * S],
            [sgn * 0.05 * bS, -0.022 * bS, 0.032 * S]
        ], [0.006 * S, 0.0048 * S, 0.0022 * S], 8, 6);
        jawOffset.add(makeMesh(`stinkbug_mandible_${side}`, pincerGeo, matBugDark));
        pincerGeo.dispose();
    }

    // Curved Segmented Antennae breaking top portrait silhouette
    const bulbGeo = new THREE.SphereGeometry(0.0068 * S, 8, 6);
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const antPts = [
            [sgn * 0.08 * bS, 0.45 * bS, 0.022 * S],
            [sgn * 0.18 * bS, 0.62 * bS, 0.034 * S],
            [sgn * 0.30 * bS, 0.68 * bS, 0.030 * S]
        ];
        const antGeo = makeTaperedTube(antPts, [0.0055 * S, 0.0042 * S, 0.0035 * S], 10, 6);
        bugGroup.add(makeMesh(`stinkbug_antenna_${side}`, antGeo, matBugDark));
        antGeo.dispose();
        const tip = makeMesh(`stinkbug_antenna_tip_${side}`, bulbGeo, matBrass);
        tip.position.set(antPts[2][0], antPts[2][1], antPts[2][2]);
        bugGroup.add(tip);
    }
    bulbGeo.dispose();

    // 6 Articulated-Look Chitin Legs gripping the portrait frame
    const legRows = [
        ['front', 0.24 * bS, 0.46 * bS, 0.34 * bS],
        ['mid', 0.04 * bS, 0.50 * bS, 0.02 * bS],
        ['rear', -0.18 * bS, 0.44 * bS, -0.30 * bS]
    ];
    for (const [rowName, yRoot, xKnee, yFoot] of legRows) {
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const legGeo = makeTaperedTube([
                [sgn * 0.30 * bS, yRoot, 0.008 * S],
                [sgn * xKnee, (yRoot + yFoot) * 0.5 + 0.04 * bS, 0.020 * S],
                [sgn * (xKnee + 0.07 * bS), yFoot, 0.004 * S]
            ], [0.0062 * S, 0.0046 * S, 0.0034 * S], 8, 6);
            bugGroup.add(makeMesh(`stinkbug_leg_${rowName}_${side}`, legGeo, matBugDark));
            legGeo.dispose();
        }
    }

    // ---- 5. Energy Sigil Core Pivot (Bottom-Center Medallion) ----
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rSigil * 1.24, 0], [L.rSigil * 1.28, 0.008 * S],
        [L.rSigil * 0.92, 0.011 * S], [L.rSigil * 0.85, 0.004 * S], [0, 0.004 * S]
    ], 12));
    const bezelMesh = makeMesh('card_sigil_bezel', bezelGeo, matBrass);
    bezelMesh.position.set(0, L.sigilY, L.cardD * 0.5 + 0.002 * S);
    bezelMesh.rotation.x = Math.PI * 0.5;
    cardHost.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', cardHost, [0, L.sigilY, L.sigilZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['z'], limitsDeg: { z: [-180, 180] },
        idleMotion: { spinRpm: 12, spinAxis: 'z' }
    });
    const gemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rSigil * 0.78, 0));
    gemGeo.scale(1.0, 1.0, 0.52);
    corePivot.add(markNamedPart(makeMesh('card_sigil_crystal', gemGeo, matSigil, false)));
    gemGeo.dispose();

    // ---- 6. Asymmetric Hero Accents (Wax Seal + Acoustic Voice Grille) ----
    const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rSeal, 0], [L.rSeal * 1.06, 0.005 * S],
        [L.rSeal * 0.82, 0.010 * S], [L.rSeal * 0.62, 0.007 * S], [0, 0.008 * S]
    ], 14));
    const sealMesh = makeMesh('card_wax_seal', sealGeo, matWax);
    sealMesh.position.set(L.cardW * 0.36, L.cardH * 0.77, L.cardD * 0.5 + 0.005 * S);
    sealMesh.rotation.set(Math.PI * 0.5, 0, (rand() - 0.5) * 0.25);
    cardHost.add(markNamedPart(sealMesh));
    sealGeo.dispose();

    const ribbonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.010 * S, 0], [0.010 * S, 0], [0.013 * S, -0.044 * S], [0, -0.032 * S], [-0.013 * S, -0.044 * S]
    ], 0.004 * S, 0.001 * S, { axis: 'z', bevelSegments: 1 }));
    const ribbonMesh = makeMesh('card_seal_ribbon', ribbonGeo, matWax);
    ribbonMesh.position.set(L.cardW * 0.36, L.cardH * 0.76, L.cardD * 0.5 + 0.005 * S);
    ribbonMesh.rotation.z = 0.14;
    cardHost.add(ribbonMesh);
    ribbonGeo.dispose();

    // ---- 7. Back-3/4 Polish (Ornate Back Decal + Brass Voice Resonance Grille) ----
    mountSurfaceDecal('card_back_decal', cardSlabMesh, matBackDecal, [L.cardW * 0.80, L.cardH * 0.58], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0, 0.062 * S], conformToSurface: 'auto', parent: cardHost
    });

    const speakerRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rSpeaker, 0], [L.rSpeaker * 1.05, 0.008 * S],
        [L.rSpeaker * 0.80, 0.011 * S], [L.rSpeaker * 0.74, 0.005 * S], [0, 0.005 * S]
    ], 16));
    const speakerRim = makeMesh('card_back_speaker_rim', speakerRimGeo, matBrass);
    speakerRim.position.set(0, L.cardH * 0.14, -L.cardD * 0.5 - 0.001 * S);
    speakerRim.rotation.x = -Math.PI * 0.5;
    cardHost.add(markNamedPart(speakerRim));
    speakerRimGeo.dispose();

    const slatGeo = makeRoundedBox(L.rSpeaker * 1.32, 0.0042 * S, 0.005 * S, 0.0012 * S, 1, 2.2);
    for (const [si, sy] of [-0.012 * S, 0, 0.012 * S].entries()) {
        const slat = makeMesh(`card_back_speaker_slat_${si + 1}`, slatGeo, matBugDark);
        slat.position.set(0, L.cardH * 0.14 + sy, -L.cardD * 0.5 - 0.007 * S);
        cardHost.add(slat);
    }
    slatGeo.dispose();

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('pickup_center', animGroup, [0, L.cardPivotY + L.cardH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(cardHost, { name: 'col_card_slab', type: 'box', parentNode: cardHost, layer: 'pickup' });
    if (hasStand) {
        addAutoCollider(standGroup, { name: 'col_card_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}