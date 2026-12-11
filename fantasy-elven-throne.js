// Asset: fantasy_elven_throne | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Sculpted sylvan ivory & gilded filigree royal throne with recessed reliquary drawer & optional bough canopy.
export const meta = {
    id: 'fantasy_elven_throne',
    name: 'Fantasy Elven Throne',
    pack: 'fantasy_elven',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_throne', 'openable_drawer', 'arcane_crest'],
    sceneTags: ['throne', 'elven', 'fantasy', 'royal', 'furniture', 'seating', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sylvan_ivory', options: ['sylvan_ivory', 'moonlit_silver', 'autumn_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        backrestHeight: { type: 'number', group: 'proportion', default: 1.80, min: 1.45, max: 2.15, step: 0.10 },
        hasCanopyBoughs: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sylvan Ivory Throne', values: { colorway: 'sylvan_ivory', accentColor: '', backrestHeight: 1.80, hasCanopyBoughs: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Autumn Council Chair', values: { colorway: 'autumn_amber', accentColor: '', backrestHeight: 1.45, hasCanopyBoughs: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Sovereign Throne', values: { colorway: 'moonlit_silver', accentColor: '', backrestHeight: 2.15, hasCanopyBoughs: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Starlit Vigil Throne', values: { colorway: 'moonlit_silver', accentColor: '#00E5FF', backrestHeight: 1.85, hasCanopyBoughs: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Amber High-Back', values: { colorway: 'autumn_amber', accentColor: '#FF9E2C', backrestHeight: 1.65, hasCanopyBoughs: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['elven_starlight_brazier', 'elven_royal_banquet_table', 'elven_arcane_lectern', 'elven_sylvan_archway'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeBeveledExtrude, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, drawCivilizationMotif, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sylvan_ivory', 'moonlit_silver', 'autumn_amber'], 'sylvan_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const backrestHeight = clamp(options.backrestHeight, 1.45, 2.15, 1.80);
    const hasCanopyBoughs = options.hasCanopyBoughs !== undefined ? Boolean(options.hasCanopyBoughs) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, backrestHeight, hasCanopyBoughs, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sylvan_ivory: { wood: '#E4D8BF', velvet: '#2A624A', stone: '#C9D0D4', gold: '#D8AE52', bronze: '#6A4F34', glow: '#4AF2E2' },
        moonlit_silver: { wood: '#C5CFD9', velvet: '#283E70', stone: '#D6DFE8', gold: '#CCD8E4', bronze: '#455164', glow: '#00E5FF' },
        autumn_amber: { wood: '#8D5834', velvet: '#8B2C38', stone: '#C9B89E', gold: '#D4A24C', bronze: '#4D3522', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.sylvan_ivory;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 1.06 * S, plinthD: 0.96 * S, plinthH: 0.056 * S,
        seatW: 0.78 * S, seatD: 0.68 * S, seatY: 0.46 * S,
        cushionH: 0.088 * S, deckThick: 0.044 * S, apronH: 0.148 * S,
        legH: 0.345 * S, legInsetX: 0.33 * S, legInsetZ: 0.27 * S,
        drawerW: 0.44 * S, drawerH: 0.112 * S, drawerD: 0.50 * S, drawerStroke: 0.28 * S,
        armX: 0.395 * S, armTopY: 0.70 * S,
        backTopY: backrestHeight * S, backZ: -0.31 * S,
        rMedallion: 0.125 * S, rGem: 0.056 * S
    });

    const smoothVal = roleProfile ? clamp(roleProfile.smoothness, 2.2, 2.6, 2.4) : 2.4;
    const matWood = makeMat('mat_throne_wood', 'wood_natural', { color: pal.wood, roughness: 0.68, metalness: 0.03, weathering: 'subtle' });
    const matVelvet = makeMat('mat_throne_velvet', 'cloth_accent', { color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matStone = makeMat('mat_throne_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matGold = makeMat('mat_throne_gold', 'metal_hardware', { color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matBronze = makeMat('mat_throne_bronze', 'secondary_trim', { color: pal.bronze, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.80 });
    const matGlow = makeMat('mat_throne_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_throne_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: pal.velvet, primaryColor: pal.gold, accentColor: glowHex, transparentBg: false
        });
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sylvan_ivory;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_throne_wood) matByName.mat_throne_wood.color.set(p.wood);
        if (matByName.mat_throne_velvet) matByName.mat_throne_velvet.color.set(p.velvet);
        if (matByName.mat_throne_stone) matByName.mat_throne_stone.color.set(p.stone);
        if (matByName.mat_throne_gold) matByName.mat_throne_gold.color.set(p.gold);
        if (matByName.mat_throne_bronze) matByName.mat_throne_bronze.color.set(p.bronze);
        if (matByName.mat_throne_glow) {
            matByName.mat_throne_glow.color.set(g);
            setDayEmissive(matByName.mat_throne_glow, g, 0.32);
            setNightEmissive(matByName.mat_throne_glow, g, 1.55);
        }
        if (matByName.mat_throne_crest_decal) {
            setDayEmissive(matByName.mat_throne_crest_decal, g, 0.06);
            setNightEmissive(matByName.mat_throne_crest_decal, g, 0.45);
        }
    });

    const plinthBase = markNamedPart(makeMesh('throne_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, smoothVal)), matStone));
    plinthBase.position.set(0, L.plinthH * 0.5, 0.02 * S);
    const plinthTrim = makeMesh('throne_plinth_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.08 * S, 0.022 * S, L.plinthD - 0.08 * S, 0.010 * S, 2, smoothVal)), matGold);
    plinthTrim.position.set(0, L.plinthH + 0.010 * S, 0.02 * S);
    const plinthStep = makeMesh('throne_plinth_front_step', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.036 * S, 0.16 * S, 0.012 * S, 2, smoothVal)), matStone);
    plinthStep.position.set(0, 0.018 * S, L.plinthD * 0.5 + 0.05 * S);
    animGroup.add(plinthBase, plinthTrim, plinthStep);

    const deckTopY = L.seatY - L.cushionH + 0.012 * S;
    const deckCenterY = deckTopY - L.deckThick * 0.5;
    const apronCenterY = deckTopY - L.deckThick - L.apronH * 0.5 + 0.008 * S;

    const legGeo = makeLatheProfile([
        [0, 0], [0.030 * S, 0], [0.036 * S, 0.04 * S], [0.026 * S, 0.11 * S],
        [0.040 * S, 0.21 * S], [0.034 * S, 0.29 * S], [0.044 * S, L.legH], [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.042 * S, 0.042 * S], [0.032 * S, 0.068 * S], [0, 0.068 * S]
    ], 12);
    const legBaseY = L.plinthH - 0.008 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legInsetX;
            const lz = sz * L.legInsetZ;
            const leg = markNamedPart(makeMesh(`throne_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, legBaseY, lz);
            const fer = makeMesh(`throne_ferrule_${tag}`, ferruleGeo, matGold);
            fer.position.set(lx, legBaseY, lz);
            animGroup.add(leg, fer);
        }
        makeStrutBetween(
            `throne_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.legInsetX, legBaseY + 0.105 * S, -L.legInsetZ],
            [sx * L.legInsetX, legBaseY + 0.105 * S, L.legInsetZ],
            0.017 * S, matBronze, { parent: animGroup, embed: 0.018 * S }
        );
    }
    makeStrutBetween(
        'throne_stretcher_back',
        [-L.legInsetX, legBaseY + 0.105 * S, -L.legInsetZ],
        [L.legInsetX, legBaseY + 0.105 * S, -L.legInsetZ],
        0.018 * S, matBronze, { parent: animGroup, embed: 0.018 * S }
    );
    legGeo.dispose();
    ferruleGeo.dispose();

    const seatDeck = markNamedPart(makeMesh('throne_seat_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, L.deckThick, L.seatD, 0.016 * S, 2, smoothVal)), matWood));
    seatDeck.position.set(0, deckCenterY, 0);
    const apronBack = markNamedPart(makeMesh('throne_apron_back', makeRecessedPanel(L.seatW - 0.10 * S, L.apronH, 0.044 * S, 0.024 * S, 0.020 * S, 0.006 * S), matWood));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, apronCenterY, -L.seatD * 0.5 + 0.05 * S);
    animGroup.add(seatDeck, apronBack);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = makeMesh(`throne_apron_side_${tag}`, makeRecessedPanel(0.042 * S, L.apronH, L.seatD - 0.12 * S, 0.022 * S, 0.016 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matWood);
        sideApron.position.set(sgn * (L.seatW * 0.5 - 0.055 * S), apronCenterY, 0);
        animGroup.add(sideApron);
    }

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_reliquary_pivot', animGroup, [0, apronCenterY, L.seatD * 0.5 - 0.045 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_reliquary_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('throne_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerLiner = makeMesh('throne_drawer_liner', makeRoundedBox(L.drawerW - 0.05 * S, 0.014 * S, L.drawerD - 0.05 * S, 0.004 * S, 1, 2.5), matVelvet);
    drawerLiner.position.set(0, -L.drawerH * 0.34, -L.drawerD * 0.5);
    const drawerFront = makeMesh('throne_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.014 * S, 0.026 * S, 0.008 * S, 2, smoothVal)), matWood);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('throne_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.022 * S, 0.007 * S, 2, 2.4)), matGold);
    drawerPull.position.set(0, 0, 0.026 * S);
    const drawerGem = makeMesh('throne_drawer_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0))), matGlow, false);
    drawerGem.position.set(0, 0, 0.038 * S);
    drawerOff.add(drawerBox, drawerLiner, drawerFront, drawerPull, drawerGem);

    const seatCushion = markNamedPart(makeMesh('throne_seat_cushion', makeRoundedBox(L.seatW - 0.06 * S, L.cushionH, L.seatD - 0.05 * S, 0.042 * S, 3, 2.2), matVelvet));
    seatCushion.position.set(0, L.seatY - L.cushionH * 0.5, 0.015 * S);
    const cushionPiping = makeMesh('throne_cushion_piping', makeRoundedBox(L.seatW - 0.03 * S, 0.018 * S, L.seatD - 0.02 * S, 0.008 * S, 2, 2.5), matGold);
    cushionPiping.position.set(0, deckTopY + 0.006 * S, 0.015 * S);
    animGroup.add(seatCushion, cushionPiping);

    const armPostGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.034 * S, 0.05 * S], [0.024 * S, 0.14 * S],
        [0.032 * S, 0.22 * S], [0.038 * S, 0.275 * S], [0, 0.275 * S]
    ], 12);
    const finialGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.044 * S, 0.026 * S], [0.022 * S, 0.064 * S],
        [0.010 * S, 0.088 * S], [0, 0.095 * S]
    ], 12);
    const armColNodes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ax = sgn * L.armX;
        const armPost = markNamedPart(makeMesh(`throne_arm_post_${tag}`, armPostGeo, matWood));
        armPost.position.set(ax, deckTopY - 0.012 * S, L.seatD * 0.36);
        const finial = makeMesh(`throne_arm_finial_${tag}`, finialGeo, matGold);
        finial.position.set(ax, L.armTopY - 0.012 * S, L.seatD * 0.36);
        const armRailGeo = makeTaperedTube([
            [ax, L.armTopY - 0.018 * S, L.backZ + 0.02 * S],
            [ax + sgn * 0.024 * S, L.armTopY + 0.024 * S, -0.06 * S],
            [ax + sgn * 0.014 * S, L.armTopY + 0.006 * S, 0.12 * S],
            [ax, L.armTopY - 0.006 * S, L.seatD * 0.36]
        ], [0.036 * S, 0.034 * S, 0.032 * S, 0.030 * S], 18, 10, { profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0] });
        const armRail = markNamedPart(makeMesh(`throne_arm_rail_${tag}`, bakeConvexEdgeHighlight(armRailGeo), matWood));
        const armPad = makeMesh(`throne_arm_pad_${tag}`, makeRoundedBox(0.068 * S, 0.026 * S, 0.34 * S, 0.012 * S, 2, 2.2), matVelvet);
        armPad.position.set(ax + sgn * 0.014 * S, L.armTopY + 0.026 * S, 0.02 * S);
        const armTrim = makeMesh(`throne_arm_scroll_${tag}`, makeTaperedTube([
            [ax, deckTopY + 0.04 * S, L.seatD * 0.34],
            [ax + sgn * 0.025 * S, deckTopY + 0.14 * S, 0.08 * S],
            [ax, deckTopY + 0.22 * S, L.backZ + 0.04 * S]
        ], [0.014 * S, 0.018 * S, 0.014 * S], 14, 8), matGold);
        animGroup.add(armPost, finial, armRail, armPad, armTrim);
        armColNodes.push(armRail);
    }
    armPostGeo.dispose();
    finialGeo.dispose();

    const backBaseY = deckTopY - 0.016 * S;
    const backSpanH = L.backTopY - backBaseY;
    const backColNodes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const outerArchPts = [
            [sgn * L.armX, backBaseY, L.backZ],
            [sgn * (L.armX + 0.06 * S), backBaseY + backSpanH * 0.32, L.backZ - 0.04 * S],
            [sgn * (L.armX + 0.02 * S), backBaseY + backSpanH * 0.68, L.backZ - 0.06 * S],
            [sgn * 0.16 * S, backBaseY + backSpanH * 0.90, L.backZ - 0.03 * S],
            [0, L.backTopY, L.backZ]
        ];
        const outerArch = markNamedPart(makeMesh(`throne_back_arch_${tag}`, bakeConvexEdgeHighlight(makeTaperedTube(outerArchPts, [0.048 * S, 0.044 * S, 0.040 * S, 0.034 * S, 0.028 * S], 22, 10, { profile: 'd_trim', aspect: 0.85, normalHint: [0, 0, 1] })), matWood));
        const innerRibPts = [
            [sgn * (L.armX - 0.07 * S), backBaseY + 0.05 * S, L.backZ + 0.015 * S],
            [sgn * (L.armX - 0.03 * S), backBaseY + backSpanH * 0.36, L.backZ - 0.018 * S],
            [sgn * (L.armX - 0.07 * S), backBaseY + backSpanH * 0.68, L.backZ - 0.032 * S],
            [sgn * 0.10 * S, backBaseY + backSpanH * 0.86, L.backZ - 0.012 * S],
            [0, L.backTopY - 0.09 * S, L.backZ + 0.012 * S]
        ];
        const innerRib = makeMesh(`throne_back_rib_${tag}`, bakeConvexEdgeHighlight(makeTaperedTube(innerRibPts, [0.018 * S, 0.017 * S, 0.016 * S, 0.014 * S, 0.012 * S], 18, 8)), matGold);
        animGroup.add(outerArch, innerRib);
        backColNodes.push(outerArch);
    }

    const panelPts = [
        [-0.31 * S, 0], [0.31 * S, 0],
        [0.35 * S, backSpanH * 0.34], [0.28 * S, backSpanH * 0.66],
        [0.12 * S, backSpanH * 0.84], [0, backSpanH * 0.90],
        [-0.12 * S, backSpanH * 0.84], [-0.28 * S, backSpanH * 0.66],
        [-0.35 * S, backSpanH * 0.34]
    ];
    const backShellRear = markNamedPart(makeMesh('throne_back_shell_rear', bakeConvexEdgeHighlight(makeBeveledExtrude(panelPts, 0.044 * S, 0.012 * S, { cornerRadius: 0.025 * S, bevelSegments: 2 })), matWood));
    backShellRear.position.set(0, backBaseY + 0.02 * S, L.backZ - 0.036 * S);

    const cushionPts = [
        [-0.25 * S, 0], [0.25 * S, 0],
        [0.28 * S, backSpanH * 0.34], [0.22 * S, backSpanH * 0.62],
        [0.09 * S, backSpanH * 0.78], [0, backSpanH * 0.83],
        [-0.09 * S, backSpanH * 0.78], [-0.22 * S, backSpanH * 0.62],
        [-0.28 * S, backSpanH * 0.34]
    ];
    const backCushion = markNamedPart(makeMesh('throne_back_cushion', makeBeveledExtrude(cushionPts, 0.046 * S, 0.022 * S, { cornerRadius: 0.022 * S, bevelSegments: 3 }), matVelvet));
    backCushion.position.set(0, backBaseY + 0.05 * S, L.backZ + 0.002 * S);

    const rearSpine = makeMesh('throne_back_rear_spine', bakeConvexEdgeHighlight(makeTaperedTube([
        [0, backBaseY + 0.04 * S, L.backZ - 0.068 * S],
        [0, backBaseY + backSpanH * 0.45, L.backZ - 0.088 * S],
        [0, L.backTopY - 0.06 * S, L.backZ - 0.048 * S]
    ], [0.028 * S, 0.024 * S, 0.016 * S], 16, 8)), matGold);
    animGroup.add(backShellRear, backCushion, rearSpine);

    const medallionGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rMedallion * 0.96, -0.018 * S], [L.rMedallion, -0.006 * S],
        [L.rMedallion, 0.008 * S], [L.rMedallion * 0.90, 0.018 * S], [0, 0.018 * S]
    ], 18);
    const medallionY = backBaseY + backSpanH * 0.62;
    const frontMedallion = markNamedPart(makeMesh('throne_crest_medallion_front', medallionGeo, matGold));
    frontMedallion.rotation.x = Math.PI * 0.5;
    frontMedallion.position.set(0, medallionY, L.backZ + 0.048 * S);
    const rearMedallion = makeMesh('throne_crest_medallion_rear', medallionGeo, matBronze);
    rearMedallion.rotation.x = Math.PI * 0.5;
    rearMedallion.position.set(0, medallionY, L.backZ - 0.082 * S);
    animGroup.add(frontMedallion, rearMedallion);
    medallionGeo.dispose();

    mountSurfaceDecal('throne_crest_decal_front', frontMedallion, crestDecalMat, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: false
    });
    mountSurfaceDecal('throne_crest_decal_rear', rearMedallion, crestDecalMat, [L.rMedallion * 1.66, L.rMedallion * 1.66], {
        face: '-y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: false
    });

    const crownBezel = makeMesh('throne_crown_bezel', bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.068 * S, 0.045 * S], [0.058 * S, 0.082 * S], [0, 0.072 * S]
    ], 12)), matGold);
    crownBezel.position.set(0, L.backTopY - 0.02 * S, L.backZ);
    const crownGem = markNamedPart(makeMesh('throne_crown_crystal', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0))), matGlow, false));
    crownGem.scale.set(0.82, 1.55, 0.68);
    crownGem.position.set(0, L.backTopY + 0.085 * S, L.backZ);
    animGroup.add(crownBezel, crownGem);

    if (hasCanopyBoughs) {
        const leafPts = [[0, 0], [0.045 * S, 0.06 * S], [0.028 * S, 0.16 * S], [0, 0.22 * S], [-0.028 * S, 0.16 * S], [-0.045 * S, 0.06 * S]];
        const leafGeo = makeBeveledExtrude(leafPts, 0.014 * S, 0.004 * S, { cornerRadius: 0.008 * S, bevelSegments: 1 });
        const lanternCapGeo = makeLatheProfile([[0, 0], [0.046 * S, 0], [0.034 * S, 0.036 * S], [0.012 * S, 0.054 * S], [0, 0.058 * S]], 10);
        const lanternBaseGeo = makeLatheProfile([[0, 0], [0.014 * S, 0.012 * S], [0.040 * S, 0.034 * S], [0, 0.034 * S]], 10);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const boughY0 = backBaseY + backSpanH * 0.66;
            const tipX = sgn * (L.armX + 0.22 * S);
            const tipY = L.backTopY + 0.08 * S;
            const tipZ = L.backZ + 0.24 * S;
            const bough = markNamedPart(makeMesh(`throne_canopy_bough_${tag}`, bakeConvexEdgeHighlight(makeTaperedTube([
                [sgn * (L.armX + 0.02 * S), boughY0, L.backZ - 0.05 * S],
                [sgn * (L.armX + 0.18 * S), boughY0 + backSpanH * 0.24, L.backZ + 0.04 * S],
                [tipX, tipY, tipZ]
            ], [0.028 * S, 0.022 * S, 0.013 * S], 16, 8)), matWood));

            const leafA = makeMesh(`throne_bough_leaf_${tag}_1`, leafGeo, matGold);
            leafA.position.set(sgn * (L.armX + 0.16 * S), boughY0 + backSpanH * 0.22, L.backZ + 0.04 * S);
            leafA.rotation.set(0.32, sgn * 0.45, -sgn * 0.58);

            const leafB = makeMesh(`throne_bough_leaf_${tag}_2`, leafGeo, matGold);
            leafB.position.set(tipX - sgn * 0.04 * S, tipY - 0.02 * S, tipZ - 0.04 * S);
            leafB.rotation.set(0.55, sgn * 0.25, -sgn * 0.35);

            const lanternY = tipY - 0.16 * S;
            makeStrutBetween(`throne_lantern_chain_${tag}`, [tipX, tipY + 0.005 * S, tipZ], [tipX, lanternY + 0.05 * S, tipZ], 0.006 * S, matGold, { parent: animGroup, embed: 0.010 * S });
            const cap = makeMesh(`throne_lantern_cap_${tag}`, lanternCapGeo, matGold);
            cap.position.set(tipX, lanternY + 0.028 * S, tipZ);
            const lBase = makeMesh(`throne_lantern_base_${tag}`, lanternBaseGeo, matGold);
            lBase.position.set(tipX, lanternY - 0.068 * S, tipZ);
            const lCore = makeMesh(`throne_lantern_core_${tag}`, bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0))), matGlow, false);
            lCore.scale.set(0.85, 1.25, 0.85);
            lCore.position.set(tipX, lanternY - 0.008 * S, tipZ);
            animGroup.add(bough, leafA, leafB, cap, lBase, lCore);
        }
        leafGeo.dispose();
        lanternCapGeo.dispose();
        lanternBaseGeo.dispose();
    }

    addSocket('seat_point', animGroup, [0, L.seatY, 0.03 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('interior_socket', drawerOff, [0, -0.012 * S, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    addSocket('familiar_perch', animGroup, [-L.armX, L.armTopY + 0.08 * S, L.seatD * 0.36], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([plinthBase, seatCushion, ...armColNodes], { name: 'col_throne_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([backShellRear, ...backColNodes], { name: 'col_throne_backrest', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}