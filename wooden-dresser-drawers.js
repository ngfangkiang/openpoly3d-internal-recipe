// Asset: wooden_dresser_drawers | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: #10 ergonomic_furniture | Rig: hinge_mechanism (prismatic_slide drawers + vanity mirror)

export const meta = {
    id: 'wooden_dresser_drawers',
    name: 'Wooden Dresser Drawers',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_dresser', 'openable_drawer', 'surface_placement'],
    sceneTags: ['dresser', 'drawers', 'furniture', 'interior', 'wood', 'bedroom', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_walnut', options: ['warm_walnut', 'nordic_oak', 'vintage_cherry'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.30, step: 0.05 },
        drawerTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasVanityMirror: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warm Walnut Dresser', values: { colorway: 'warm_walnut', widthSpan: 1.05, drawerTiers: 4, hasVanityMirror: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Chest', values: { colorway: 'nordic_oak', widthSpan: 0.85, drawerTiers: 3, hasVanityMirror: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Cherry Tallboy', values: { colorway: 'vintage_cherry', widthSpan: 1.30, drawerTiers: 5, hasVanityMirror: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Bedroom Glow', values: { colorway: 'warm_walnut', widthSpan: 1.15, drawerTiers: 4, hasVanityMirror: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Oak Credenza', values: { colorway: 'nordic_oak', widthSpan: 1.20, drawerTiers: 4, hasVanityMirror: false, openAmount: 0.3, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_bedside_nightstand', 'cozy_wardrobe_closet', 'artisan_vanity_stool', 'woven_laundry_hamper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_walnut', 'nordic_oak', 'vintage_cherry'], 'warm_walnut');
    const widthSpan = clamp(options.widthSpan, 0.85, 1.30, 1.05);
    const drawerTiers = clampInt(options.drawerTiers, 3, 5, 4);
    const hasVanityMirror = options.hasVanityMirror !== undefined ? Boolean(options.hasVanityMirror) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, drawerTiers, hasVanityMirror, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_walnut: {
            wood: '#8F5E38', woodDark: '#5E3A20', brass: '#D4A24C',
            liner: '#D8CCB8', ceramic: '#EDE4D6', shade: '#F7EFE0',
            bookA: '#3B6E5C', bookB: '#B84A39', mirror: '#B8D4E6', glow: '#FF9E2C'
        },
        nordic_oak: {
            wood: '#C8A274', woodDark: '#9A744B', brass: '#C6B07B',
            liner: '#DCE2E8', ceramic: '#527082', shade: '#FFF7EA',
            bookA: '#2F6FD6', bookB: '#D48C46', mirror: '#C4DDE9', glow: '#FFE394'
        },
        vintage_cherry: {
            wood: '#7E3E2E', woodDark: '#52251A', brass: '#DCAD52',
            liner: '#E2D4C0', ceramic: '#C9B59C', shade: '#F5E8D2',
            bookA: '#3B4E70', bookB: '#4B7A54', mirror: '#B6CEDF', glow: '#FF9632'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_walnut;
    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

    const tierH = 0.215 * S;
    const carcassH = drawerTiers * tierH + 0.056 * S;
    const legH = 0.145 * S;
    const baseH = 0.048 * S;
    const topThick = 0.044 * S;
    const carcassBotY = legH + baseH - 0.008 * S;
    const dresserW = widthSpan * S;
    const dresserD = 0.50 * S;
    const sideThick = 0.036 * S;
    const railH = 0.024 * S;

    const L = strictLayout({
        S, drawerTiers, hasVanityMirror,
        dresserW, dresserD, legH, baseH, topThick, sideThick, railH,
        tierH, carcassH, carcassBotY,
        carcassTopY: carcassBotY + carcassH,
        topY: carcassBotY + carcassH + topThick,
        drawerW: dresserW - sideThick * 2 - 0.022 * S,
        drawerH: tierH - railH - 0.008 * S,
        drawerD: dresserD - 0.072 * S,
        drawerStroke: 0.27 * S,
        mirrorW: Math.min(dresserW * 0.52, 0.56 * S),
        mirrorH: 0.48 * S,
        rKnob: 0.014 * S,
        rPost: 0.018 * S,
        rBulb: 0.022 * S
    });

    const matWood = makeMat('mat_dresser_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_dresser_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_dresser_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLiner = makeMat('mat_dresser_liner', 'cloth_accent', {
        color: pal.liner, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matCeramic = makeMat('mat_dresser_ceramic', 'secondary_trim', {
        color: pal.ceramic, roughness: 0.42, metalness: 0.04
    });
    const matShade = makeMat('mat_dresser_shade', 'cloth_accent', {
        color: pal.shade, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold',
        emissive: pal.glow, emissiveIntensity: nightMode ? 0.32 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: pal.glow, nightEmissiveIntensity: 0.32
    });
    const matMirror = makeMat('mat_dresser_mirror', 'glass_clear', {
        color: pal.mirror, roughness: 0.08, metalness: 0.45, hdrMetalness: 0.92
    });
    const matBookA = makeMat('mat_dresser_book_a', 'cloth_accent', {
        color: pal.bookA, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matBookB = makeMat('mat_dresser_book_b', 'cloth_accent', {
        color: pal.bookB, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matGlow = makeMat('mat_dresser_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
    });

    const matPlaqueDecal = makeCanvasDecal('mat_dresser_maker_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#3B2514';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(4, w * 0.022);
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F2D69B';
        ctx.font = `bold ${Math.round(h * 0.28)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARTISAN WOODCRAFT', w * 0.5, h * 0.38, w * 0.82);
        ctx.fillStyle = '#C9A25B';
        ctx.font = `${Math.round(h * 0.18)}px sans-serif`;
        ctx.fillText('HAND-JOINED · SERIES IV', w * 0.5, h * 0.68, w * 0.80);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
        if (matByName.mat_dresser_wood) matByName.mat_dresser_wood.color.set(p.wood);
        if (matByName.mat_dresser_wood_dark) matByName.mat_dresser_wood_dark.color.set(p.woodDark);
        if (matByName.mat_dresser_brass) matByName.mat_dresser_brass.color.set(p.brass);
        if (matByName.mat_dresser_liner) matByName.mat_dresser_liner.color.set(p.liner);
        if (matByName.mat_dresser_ceramic) matByName.mat_dresser_ceramic.color.set(p.ceramic);
        if (matByName.mat_dresser_mirror) matByName.mat_dresser_mirror.color.set(p.mirror);
        if (matByName.mat_dresser_book_a) matByName.mat_dresser_book_a.color.set(p.bookA);
        if (matByName.mat_dresser_book_b) matByName.mat_dresser_book_b.color.set(p.bookB);
        if (matByName.mat_dresser_shade) {
            matByName.mat_dresser_shade.color.set(p.shade);
            setDayEmissive(matByName.mat_dresser_shade, '#000000', 0.0);
            setNightEmissive(matByName.mat_dresser_shade, p.glow, 0.32);
        }
        if (matByName.mat_dresser_glow) {
            matByName.mat_dresser_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_dresser_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_dresser_glow, p.glow, 1.55);
        }
    });

    // --- 1. Turned Legs, Brass Ferrules & Stretchers ---
    const legGeo = makeLatheProfile([
        [0, 0], [0.017 * S, 0], [0.021 * S, 0.042 * S],
        [0.028 * S, L.legH * 0.62], [0.033 * S, L.legH + 0.015 * S], [0, L.legH + 0.015 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.0185 * S, 0], [0.0225 * S, 0.044 * S], [0, 0.044 * S]
    ], 12);

    const legX = L.dresserW * 0.5 - 0.078 * S;
    const legZ = L.dresserD * 0.5 - 0.072 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`dresser_leg_${tag}`, legGeo, matWoodDark));
            leg.position.set(sx * legX, 0, sz * legZ);
            const fer = makeMesh(`dresser_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(sx * legX, 0, sz * legZ);
            animGroup.add(leg, fer);
        }
        makeStrutBetween(
            `dresser_side_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * legX, L.legH * 0.52, -legZ],
            [sx * legX, L.legH * 0.52, legZ],
            0.013 * S, matWoodDark, { parent: animGroup, embed: 0.014 * S }
        );
    }
    makeStrutBetween(
        'dresser_rear_stretcher',
        [-legX, L.legH * 0.52, -legZ],
        [legX, L.legH * 0.52, -legZ],
        0.013 * S, matWoodDark, { parent: animGroup, embed: 0.014 * S }
    );
    legGeo.dispose();
    ferruleGeo.dispose();

    // --- 2. Base Plinth, Recessed Carcass Sides, Rear Panel & Overhanging Top ---
    const plinthBase = markNamedPart(makeMesh(
        'dresser_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.dresserW + 0.028 * S, L.baseH, L.dresserD + 0.024 * S, 0.012 * S, 2, smooth)),
        matWoodDark
    ));
    plinthBase.position.set(0, L.legH + L.baseH * 0.5 - 0.004 * S, 0);
    animGroup.add(plinthBase);

    const carcassCenterY = L.carcassBotY + L.carcassH * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = markNamedPart(makeMesh(
            `dresser_side_panel_${tag}`,
            makeRecessedPanel(L.sideThick, L.carcassH, L.dresserD - 0.016 * S, 0.044 * S, 0.011 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWood
        ));
        sidePanel.position.set(sgn * (L.dresserW * 0.5 - L.sideThick * 0.5), carcassCenterY, 0);
        animGroup.add(sidePanel);

        const frontPilaster = makeMesh(
            `dresser_front_pilaster_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.sideThick + 0.008 * S, L.carcassH + 0.004 * S, 0.032 * S, 0.008 * S, 2, smooth)),
            matWoodDark
        );
        frontPilaster.position.set(sgn * (L.dresserW * 0.5 - L.sideThick * 0.5), carcassCenterY, L.dresserD * 0.5 - 0.016 * S);
        animGroup.add(frontPilaster);
    }

    const backPanel = markNamedPart(makeMesh(
        'dresser_back_panel',
        makeRecessedPanel(L.dresserW - L.sideThick * 1.4, L.carcassH - 0.008 * S, 0.028 * S, 0.052 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }),
        matWoodDark
    ));
    backPanel.position.set(0, carcassCenterY, -L.dresserD * 0.5 + 0.018 * S);
    animGroup.add(backPanel);

    const backStile = makeMesh(
        'dresser_back_center_stile',
        makeRoundedBox(0.048 * S, L.carcassH - 0.09 * S, 0.016 * S, 0.005 * S, 1, 2.5),
        matWood
    );
    backStile.position.set(0, carcassCenterY, -L.dresserD * 0.5 + 0.008 * S);
    animGroup.add(backStile);

    const plaqueFrame = makeMesh(
        'dresser_rear_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.078 * S, 0.012 * S, 0.004 * S, 1, 2.5)),
        matBrass
    );
    plaqueFrame.position.set(0, L.carcassTopY - 0.095 * S, -L.dresserD * 0.5 - 0.002 * S);
    animGroup.add(plaqueFrame);
    mountSurfaceDecal('dresser_maker_plaque_decal', plaqueFrame, matPlaqueDecal, [0.142 * S, 0.064 * S], {
        face: '-z', surfaceOffset: 0.0045
    });

    const corniceTrim = makeMesh(
        'dresser_top_cornice',
        makeRoundedBox(L.dresserW + 0.016 * S, 0.024 * S, L.dresserD + 0.016 * S, 0.008 * S, 2, smooth),
        matWoodDark
    );
    corniceTrim.position.set(0, L.carcassTopY - 0.004 * S, 0);
    const topSlab = markNamedPart(makeMesh(
        'dresser_tabletop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.dresserW + 0.056 * S, L.topThick, L.dresserD + 0.052 * S, 0.016 * S, 2, smooth)),
        matWood
    ));
    topSlab.position.set(0, L.carcassTopY + L.topThick * 0.5, 0);
    animGroup.add(corniceTrim, topSlab);

    // --- 3. Horizontal Divider Rails & Prismatic-Slide Drawers ---
    const rosetteGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.015 * S, 0.008 * S], [0.008 * S, 0.012 * S], [0, 0.012 * S]
    ], 10);
    const knobGeo = makeLatheProfile([
        [0, 0], [0.007 * S, 0], [0.006 * S, 0.012 * S], [L.rKnob, 0.019 * S],
        [L.rKnob * 0.92, 0.027 * S], [0, 0.029 * S]
    ], 12);

    const firstTierCenterY = L.carcassBotY + 0.028 * S + L.tierH * 0.5;
    for (let r = 0; r <= L.drawerTiers; r++) {
        const ry = L.carcassBotY + 0.028 * S + r * L.tierH;
        const frontRail = makeMesh(
            `dresser_divider_rail_${r + 1}`,
            makeRoundedBox(L.dresserW - L.sideThick * 1.8, L.railH, 0.036 * S, 0.005 * S, 1, 2.5),
            matWoodDark
        );
        frontRail.position.set(0, ry, L.dresserD * 0.5 - 0.028 * S);
        animGroup.add(frontRail);
    }

    const useDoublePulls = widthSpan >= 1.00;
    const pullOffsetX = L.drawerW * 0.24;
    let topDrawerOff = animGroup;

    for (let i = 0; i < L.drawerTiers; i++) {
        const tierFromTop = L.drawerTiers - i;
        const tierCenterY = firstTierCenterY + i * L.tierH;
        const cascadeFactor = tierFromTop === 1 ? 1.0 : tierFromTop === 2 ? 0.62 : tierFromTop === 3 ? 0.28 : 0.10;
        const tierOpen = openAmount * cascadeFactor;

        const dPivot = markNamedPart(mountPivotAtLocal(
            `drawer_${tierFromTop}_pivot`,
            animGroup,
            [0, tierCenterY, L.dresserD * 0.5 - 0.018 * S],
            {
                role: 'drawer_slide',
                kind: 'prismatic_slide',
                axes: ['z'],
                limitsMeters: { z: [0, L.drawerStroke] },
                defaultOpenRatio: tierOpen
            }
        ));
        const dOff = makeOffsetGroup(dPivot, `drawer_${tierFromTop}_offset`, { pos: [0, 0, tierOpen * L.drawerStroke] });
        if (tierFromTop === 1) topDrawerOff = dOff;

        const dBox = markNamedPart(makeMesh(
            `dresser_drawer_box_${tierFromTop}`,
            makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.80, 0.005 * S, { upAxis: '+y' }),
            matWoodDark
        ));
        dBox.position.set(0, 0, -L.drawerD * 0.5 - 0.004 * S);

        const dLiner = makeMesh(
            `dresser_drawer_liner_${tierFromTop}`,
            makeRoundedBox(L.drawerW - 0.048 * S, 0.006 * S, L.drawerD - 0.048 * S, 0.002 * S, 1, 2.5),
            matLiner
        );
        dLiner.position.set(0, -L.drawerH * 0.34, -L.drawerD * 0.5 - 0.004 * S);

        const dFront = makeMesh(
            `dresser_drawer_front_${tierFromTop}`,
            bakeConvexEdgeHighlight(makeRecessedPanel(L.drawerW + 0.012 * S, L.drawerH + 0.006 * S, 0.026 * S, 0.028 * S, 0.007 * S, 0.005 * S, { upAxis: '+z' })),
            matWood
        );
        dFront.position.set(0, 0, 0.006 * S);
        dOff.add(dBox, dLiner, dFront);

        const pullPositions = useDoublePulls ? [-pullOffsetX, pullOffsetX] : [0];
        for (const [pIdx, px] of pullPositions.entries()) {
            const pTag = pullPositions.length > 1 ? (pIdx === 0 ? 'r' : 'l') : 'c';
            const ros = makeMesh(`drawer_${tierFromTop}_rosette_${pTag}`, rosetteGeo, matBrass);
            ros.rotation.x = Math.PI * 0.5;
            ros.position.set(px, 0, 0.018 * S);

            const handleArch = makeMesh(
                `drawer_${tierFromTop}_pull_${pTag}`,
                makeTaperedTube([
                    [px - 0.036 * S, 0.002 * S, 0.016 * S],
                    [px - 0.028 * S, -0.010 * S, 0.036 * S],
                    [px, -0.014 * S, 0.040 * S],
                    [px + 0.028 * S, -0.010 * S, 0.036 * S],
                    [px + 0.036 * S, 0.002 * S, 0.016 * S]
                ], 0.0065 * S, 10, 8),
                matBrass
            );
            const knob = makeMesh(`drawer_${tierFromTop}_knob_${pTag}`, knobGeo, matBrass);
            knob.rotation.x = Math.PI * 0.5;
            knob.position.set(px, 0, 0.018 * S);
            dOff.add(ros, handleArch, knob);
        }

        if (tierFromTop === 1) {
            const keyhole = makeMesh(
                'dresser_top_keyhole_plate',
                bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.044 * S, 0.008 * S, 0.003 * S, 1, 2.5)),
                matBrass
            );
            keyhole.position.set(0, 0.016 * S, 0.020 * S);
            dOff.add(keyhole);

            const foldedCloth = makeMesh(
                'drawer_folded_linen',
                makeRoundedBox(L.drawerW * 0.36, 0.056 * S, L.drawerD * 0.52, 0.018 * S, 2, 2.2),
                matShade
            );
            foldedCloth.position.set(-L.drawerW * 0.22, -L.drawerH * 0.14, -L.drawerD * 0.46);
            foldedCloth.rotation.y = (rand() - 0.5) * 0.08;

            const keepsakeBox = makeMesh(
                'drawer_keepsake_box',
                bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.058 * S, 0.10 * S, 0.008 * S, 2, 2.4)),
                matWood
            );
            keepsakeBox.position.set(L.drawerW * 0.20, -L.drawerH * 0.15, -L.drawerD * 0.42);
            keepsakeBox.rotation.y = 0.14 + (rand() - 0.5) * 0.06;
            dOff.add(foldedCloth, keepsakeBox);
        }
    }
    rosetteGeo.dispose();
    knobGeo.dispose();

    // --- 4. Optional Articulated Tabletop Vanity Mirror ---
    if (L.hasVanityMirror) {
        const mCenterX = -L.dresserW * 0.10;
        const mCenterZ = -L.dresserD * 0.18;
        const postSpanX = L.mirrorW * 0.5 + 0.036 * S;
        const postH = L.mirrorH * 0.58 + 0.06 * S;

        const mirrorPlinth = markNamedPart(makeMesh(
            'vanity_mirror_base',
            bakeConvexEdgeHighlight(makeRoundedBox(L.mirrorW + 0.14 * S, 0.028 * S, 0.14 * S, 0.009 * S, 2, smooth)),
            matWoodDark
        ));
        mirrorPlinth.position.set(mCenterX, L.topY + 0.010 * S, mCenterZ);
        animGroup.add(mirrorPlinth);

        const postGeo = makeLatheProfile([
            [0, 0], [L.rPost * 1.25, 0], [L.rPost * 1.05, 0.03 * S],
            [L.rPost * 0.85, postH * 0.55], [L.rPost * 1.1, postH - 0.02 * S],
            [L.rPost * 0.65, postH + 0.02 * S], [0, postH + 0.032 * S]
        ], 10);
        const capGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.012 * S, 0.016 * S], [0, 0.018 * S]], 10);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const post = makeMesh(`vanity_post_${tag}`, postGeo, matWood);
            post.position.set(mCenterX + sgn * postSpanX, L.topY + 0.018 * S, mCenterZ);
            const thumbKnob = makeMesh(`vanity_pivot_knob_${tag}`, capGeo, matBrass);
            thumbKnob.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            thumbKnob.position.set(mCenterX + sgn * (postSpanX + 0.016 * S), L.topY + postH * 0.84, mCenterZ);
            animGroup.add(post, thumbKnob);
        }
        postGeo.dispose();
        capGeo.dispose();

        const mirrorPivot = markNamedPart(mountPivotAtLocal(
            'mirror_tilt_pivot',
            animGroup,
            [mCenterX, L.topY + postH * 0.84, mCenterZ],
            { role: 'mirror_tilt', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-22, 22] } }
        ));
        const mirrorOff = makeOffsetGroup(mirrorPivot, 'mirror_tilt_offset', { rot: [-0.08, 0, 0] });

        const mirrorFrame = makeMesh(
            'vanity_mirror_frame',
            bakeConvexEdgeHighlight(makeRecessedPanel(L.mirrorW, L.mirrorH, 0.034 * S, 0.036 * S, 0.012 * S, 0.008 * S, { upAxis: '+z' })),
            matWood
        );
        const mirrorGlass = makeMesh(
            'vanity_mirror_glass',
            makeRoundedBox(L.mirrorW - 0.068 * S, L.mirrorH - 0.068 * S, 0.008 * S, 0.003 * S, 1, 2.5),
            matMirror
        );
        mirrorGlass.position.set(0, 0, 0.006 * S);

        const mirrorBackTrim = makeMesh(
            'vanity_mirror_back_panel',
            makeRecessedPanel(L.mirrorW - 0.032 * S, L.mirrorH - 0.032 * S, 0.010 * S, 0.024 * S, 0.004 * S, 0.003 * S, { upAxis: '-z' }),
            matWoodDark
        );
        mirrorBackTrim.position.set(0, 0, -0.016 * S);
        mirrorOff.add(mirrorFrame, mirrorGlass, mirrorBackTrim);
    }

    // --- 5. Cozy Bedside Lamp & Asymmetric Tabletop Vignette ---
    const lampX = L.dresserW * 0.34;
    const lampZ = -L.dresserD * 0.14;
    const lampBaseGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.068 * S, 0.042 * S],
        [0.058 * S, 0.105 * S], [0.024 * S, 0.148 * S], [0, 0.152 * S]
    ], 14);
    const lampBase = markNamedPart(makeMesh('dresser_lamp_base', lampBaseGeo, matCeramic));
    lampBase.position.set(lampX, L.topY - 0.004 * S, lampZ);

    const lampNeck = makeMesh('dresser_lamp_neck', new THREE.CylinderGeometry(0.009 * S, 0.011 * S, 0.058 * S, 8), matBrass);
    lampNeck.position.set(lampX, L.topY + 0.168 * S, lampZ);

    const lampShadeGeo = makeLatheProfile([
        [0.054 * S, 0.145 * S], [0.098 * S, 0], [0.088 * S, 0], [0.046 * S, 0.138 * S]
    ], 16);
    const lampShade = makeMesh('dresser_lamp_shade', lampShadeGeo, matShade);
    lampShade.position.set(lampX, L.topY + 0.172 * S, lampZ);

    const lampBulb = makeMesh('dresser_lamp_bulb', new THREE.SphereGeometry(L.rBulb, 10, 8), matGlow, false);
    lampBulb.position.set(lampX, L.topY + 0.215 * S, lampZ);
    animGroup.add(lampBase, lampNeck, lampShade, lampBulb);
    lampBaseGeo.dispose();
    lampShadeGeo.dispose();

    const dishX = -L.dresserW * 0.33;
    const dishZ = L.dresserD * 0.16;
    const dishGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.064 * S, 0.018 * S],
        [0.058 * S, 0.022 * S], [0.042 * S, 0.008 * S], [0, 0.008 * S]
    ], 14);
    const dish = makeMesh('dresser_trinket_dish', dishGeo, matCeramic);
    dish.position.set(dishX, L.topY - 0.003 * S, dishZ);
    const ringGeo = new THREE.TorusGeometry(0.012 * S, 0.0035 * S, 6, 12);
    const ringA = makeMesh('dresser_dish_ring_a', ringGeo, matBrass);
    ringA.rotation.set(Math.PI * 0.44, 0.2, 0.1);
    ringA.position.set(dishX - 0.014 * S, L.topY + 0.012 * S, dishZ + 0.006 * S);
    const ringB = makeMesh('dresser_dish_ring_b', ringGeo, matBrass);
    ringB.rotation.set(Math.PI * 0.48, -0.35, 0.2);
    ringB.position.set(dishX + 0.016 * S, L.topY + 0.011 * S, dishZ - 0.008 * S);
    animGroup.add(dish, ringA, ringB);
    dishGeo.dispose();
    ringGeo.dispose();

    const bookX = L.dresserW * 0.18;
    const bookZ = L.dresserD * 0.18;
    const bookLow = makeMesh('dresser_book_bottom', makeRoundedBox(0.17 * S, 0.026 * S, 0.125 * S, 0.005 * S, 1, 2.4), matBookA);
    bookLow.position.set(bookX, L.topY + 0.011 * S, bookZ);
    bookLow.rotation.y = -0.18 + (rand() - 0.5) * 0.05;
    const bookTop = makeMesh('dresser_book_top', makeRoundedBox(0.15 * S, 0.022 * S, 0.11 * S, 0.005 * S, 1, 2.4), matBookB);
    bookTop.position.set(bookX + 0.006 * S, L.topY + 0.034 * S, bookZ - 0.004 * S);
    bookTop.rotation.y = 0.09 + (rand() - 0.5) * 0.05;
    animGroup.add(bookLow, bookTop);

    // --- 6. Sockets & Analytical Physics Collider ---
    addSocket('tabletop_center', animGroup, [0, L.topY, 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [L.dresserW * 0.16, L.topY, 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', topDrawerOff, [0, -L.drawerH * 0.22, -L.drawerD * 0.46], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_dresser_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}