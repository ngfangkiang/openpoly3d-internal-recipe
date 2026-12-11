// Asset: bedroom_dresser | Pack: interior | OpenPoly3D V1.0 Recipe
// Cozy artisan wooden dresser with prismatic-slide drawers, turned legs, rear wainscoting, and optional arched vanity mirror.
// Rig: hinge_mechanism (drawer_1..N_pivot prismatic_slide + optional mirror_pivot) | Align: bottom-only

export const meta = {
    id: 'bedroom_dresser',
    name: 'Artisan Bedroom Dresser',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['dresser', 'chest_of_drawers', 'bedroom', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_walnut', options: ['warm_walnut', 'nordic_oak', 'sage_cream'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.15, min: 0.90, max: 1.45, step: 0.05 },
        drawerTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasVanityMirror: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Vanity Dresser', values: { colorway: 'warm_walnut', widthSpan: 1.15, drawerTiers: 4, hasVanityMirror: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Chest', values: { colorway: 'nordic_oak', widthSpan: 0.90, drawerTiers: 3, hasVanityMirror: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand 5-Tier Open', values: { colorway: 'warm_walnut', widthSpan: 1.45, drawerTiers: 5, hasVanityMirror: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Bedside Evening Glow', values: { colorway: 'sage_cream', widthSpan: 1.15, drawerTiers: 4, hasVanityMirror: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Credenza Dresser', values: { colorway: 'sage_cream', widthSpan: 1.30, drawerTiers: 4, hasVanityMirror: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bedroom_nightstand', 'bedroom_wardrobe', 'vanity_mirror_stool', 'cozy_bed_frame'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_walnut', 'nordic_oak', 'sage_cream'], 'warm_walnut');
    const widthSpan = clamp(options.widthSpan, 0.90, 1.45, 1.15);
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
        warm_walnut: { wood: '#8B5A34', woodDark: '#5D391E', brass: '#D4A24C', linen: '#EDE3D2', ceramic: '#4B7B76', glow: '#FFB057', mirrorTint: '#DCEBF5' },
        nordic_oak: { wood: '#CFA778', woodDark: '#9A7248', brass: '#B8C4D0', linen: '#F5F0E6', ceramic: '#3E6B9E', glow: '#FFE8A3', mirrorTint: '#E2F0FA' },
        sage_cream: { wood: '#7D917B', woodDark: '#566855', brass: '#D8AD5C', linen: '#F6EFE2', ceramic: '#C97B63', glow: '#FFBA66', mirrorTint: '#E0EFEF' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_walnut;

    const bodyW = widthSpan * S;
    const bodyD = 0.50 * S;
    const legH = 0.155 * S;
    const plinthH = 0.052 * S;
    const sideThick = 0.042 * S;
    const backThick = 0.034 * S;
    const tierH = 0.175 * S;
    const drawerGap = 0.015 * S;
    const carcassH = drawerTiers * tierH + (drawerTiers + 1) * drawerGap;
    const carcassBotY = legH + plinthH - 0.008 * S;
    const carcassTopY = carcassBotY + carcassH;
    const topThick = 0.044 * S;
    const topY = carcassTopY + topThick - 0.006 * S;
    const innerW = bodyW - sideThick * 2 - 0.012 * S;

    const L = strictLayout({
        S, bodyW, bodyD, legH, plinthH, sideThick, backThick,
        tierH, drawerGap, carcassH, carcassBotY, carcassTopY, topThick, topY,
        topW: bodyW + 0.056 * S,
        topD: bodyD + 0.048 * S,
        innerW,
        drawerBoxW: innerW - 0.014 * S,
        drawerBoxH: tierH - 0.018 * S,
        drawerBoxD: bodyD - 0.072 * S,
        drawerFrontW: innerW + 0.008 * S,
        drawerFrontH: tierH - 0.006 * S,
        drawerFrontThick: 0.024 * S,
        drawerStroke: 0.28 * S,
        mirrorW: Math.min(bodyW * 0.56, 0.68 * S),
        mirrorH: 0.56 * S,
        mirrorBaseH: 0.036 * S,
        drawerTiers,
        hasVanityMirror: hasVanityMirror ? 1 : 0,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_dresser_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_dresser_trim', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_dresser_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLinen = makeMat('mat_dresser_linen', 'cloth_accent', {
        color: pal.linen, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matCeramic = makeMat('mat_dresser_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.34, metalness: 0.06, clearcoat: 0.45
    });
    const matMirror = makeMat('mat_dresser_mirror', 'glass_clear', {
        color: pal.mirrorTint, roughness: 0.08, metalness: 0.44, hdrMetalness: 0.90, clearcoat: 1.0, clearcoatRoughness: 0.06
    });
    const matGlow = makeMat('mat_dresser_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.16, metalness: 0.04,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matPlaqueDecal = makeCanvasDecal('mat_dresser_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#3B2816';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#F6E2B3';
        ctx.font = 'bold 42px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARTISAN WORKSHOP', w * 0.5, h * 0.42, w - 48);
        ctx.font = '26px sans-serif';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('HANDCRAFTED · NO. 04', w * 0.5, h * 0.72, w - 48);
    }, { width: 512, height: 192, roughness: 0.35, metalness: 0.45, transparent: false });

    const matPhotoDecal = makeCanvasDecal('mat_dresser_photo', (ctx, w, h) => {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#89C4E1');
        g.addColorStop(0.62, '#F7D9A8');
        g.addColorStop(1, '#588157');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#FFF5D6';
        ctx.beginPath();
        ctx.arc(w * 0.68, h * 0.30, w * 0.14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#3A5A40';
        ctx.beginPath();
        ctx.moveTo(0, h * 0.78);
        ctx.lineTo(w * 0.36, h * 0.48);
        ctx.lineTo(w * 0.72, h * 0.72);
        ctx.lineTo(w, h * 0.54);
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#FFF8EC';
        ctx.lineWidth = 18;
        ctx.strokeRect(9, 9, w - 18, h - 18);
    }, { width: 256, height: 320, roughness: 0.25, metalness: 0.05, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
        if (matByName.mat_dresser_wood) matByName.mat_dresser_wood.color.set(p.wood);
        if (matByName.mat_dresser_trim) matByName.mat_dresser_trim.color.set(p.woodDark);
        if (matByName.mat_dresser_brass) matByName.mat_dresser_brass.color.set(p.brass);
        if (matByName.mat_dresser_linen) matByName.mat_dresser_linen.color.set(p.linen);
        if (matByName.mat_dresser_ceramic) matByName.mat_dresser_ceramic.color.set(p.ceramic);
        if (matByName.mat_dresser_mirror) matByName.mat_dresser_mirror.color.set(p.mirrorTint);
        if (matByName.mat_dresser_glow) {
            matByName.mat_dresser_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_dresser_glow, p.glow, 0.20);
            setNightEmissive(matByName.mat_dresser_glow, p.glow, 1.45);
        }
    });

    // ---- 1. Turned Corner Legs & Continuous Bottom Plinth Frame ----
    const rLegBot = 0.018 * S;
    const rLegTop = 0.032 * S;
    const legGeo = makeLatheProfile([
        [0, 0], [rLegBot, 0], [rLegBot * 1.12, 0.035 * S],
        [rLegTop * 0.92, L.legH * 0.65], [rLegTop, L.legH + 0.016 * S], [0, L.legH + 0.016 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [rLegBot * 1.08, 0], [rLegBot * 1.24, 0.044 * S], [0, 0.044 * S]
    ], 12);

    const legX = L.bodyW * 0.5 - 0.072 * S;
    const legZ = L.bodyD * 0.5 - 0.072 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`dresser_leg_${tag}`, legGeo, matWoodDark));
            leg.position.set(sx * legX, 0, sz * legZ);
            leg.rotation.set(sz * -0.055, 0, sx * 0.055);
            const ferrule = makeMesh(`dresser_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(sx * legX, 0, sz * legZ);
            ferrule.rotation.set(sz * -0.055, 0, sx * 0.055);
            animGroup.add(leg, ferrule);
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    const plinthFrame = markNamedPart(makeMesh(
        'dresser_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.024 * S, L.plinthH, L.bodyD + 0.020 * S, 0.012 * S, 2, L.smoothness)),
        matWoodDark
    ));
    plinthFrame.position.set(0, L.legH + L.plinthH * 0.5, 0);
    animGroup.add(plinthFrame);

    const frontApronTrim = makeMesh(
        'dresser_front_apron_trim',
        makeRoundedBox(L.bodyW - 0.06 * S, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.5),
        matBrass
    );
    frontApronTrim.position.set(0, L.legH + L.plinthH * 0.45, L.bodyD * 0.5 + 0.012 * S);
    animGroup.add(frontApronTrim);

    // ---- 2. Open-Front Carcass with Recessed Wainscoting Sides & Detailed Rear Panel ----
    const carcassMidY = L.carcassBotY + L.carcassH * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = markNamedPart(makeMesh(
            `dresser_side_panel_${tag}`,
            makeRecessedPanel(L.sideThick, L.carcassH, L.bodyD, 0.052 * S, 0.014 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWood
        ));
        sidePanel.position.set(sgn * (L.bodyW * 0.5 - L.sideThick * 0.5), carcassMidY, 0);
        animGroup.add(sidePanel);
    }

    const backPanelW = L.bodyW - L.sideThick * 1.5;
    const backPanel = markNamedPart(makeMesh(
        'dresser_back_panel',
        makeRecessedPanel(backPanelW, L.carcassH, L.backThick, 0.056 * S, 0.013 * S, 0.006 * S, { upAxis: '-z' }),
        matWoodDark
    ));
    backPanel.position.set(0, carcassMidY, -(L.bodyD * 0.5 - L.backThick * 0.5));
    animGroup.add(backPanel);

    const backStile = makeMesh('dresser_back_center_stile', makeRoundedBox(0.048 * S, L.carcassH - 0.08 * S, 0.014 * S, 0.004 * S, 1, 2.5), matWood);
    backStile.position.set(0, carcassMidY, -(L.bodyD * 0.5 + 0.002 * S));
    animGroup.add(backStile);

    const plaqueBase = makeMesh('dresser_rear_plaque_plate', makeRoundedBox(0.18 * S, 0.068 * S, 0.010 * S, 0.003 * S, 1, 2.5), matBrass);
    plaqueBase.position.set(0, L.carcassTopY - 0.08 * S, -(L.bodyD * 0.5 + 0.010 * S));
    animGroup.add(plaqueBase);
    mountSurfaceDecal('dresser_rear_plaque_decal', plaqueBase, matPlaqueDecal, [0.165 * S, 0.056 * S], { face: '-z', surfaceOffset: 0.0035 });

    for (const sx of [-1, 1]) {
        const bracket = makeMesh(`dresser_antitip_bracket_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, 0.036 * S, 0.022 * S, 0.005 * S, 1, 2.5), matBrass);
        bracket.position.set(sx * (L.bodyW * 0.30), L.carcassTopY - 0.035 * S, -(L.bodyD * 0.5 + 0.008 * S));
        animGroup.add(bracket);
    }

    // Carcass top deck & horizontal front divider rails between drawers
    const topDeck = makeMesh('dresser_carcass_top_deck', makeRoundedBox(L.innerW + 0.02 * S, 0.022 * S, L.bodyD - 0.03 * S, 0.004 * S, 1, 2.5), matWoodDark);
    topDeck.position.set(0, L.carcassTopY - 0.011 * S, 0);
    animGroup.add(topDeck);

    for (let r = 0; r <= drawerTiers; r++) {
        const railY = L.carcassBotY + L.drawerGap * 0.5 + r * (L.tierH + L.drawerGap);
        const rail = makeMesh(`dresser_divider_rail_${r}`, makeRoundedBox(L.innerW + 0.016 * S, L.drawerGap * 0.85, 0.036 * S, 0.003 * S, 1, 2.5), matWoodDark);
        rail.position.set(0, railY, L.bodyD * 0.5 - 0.026 * S);
        animGroup.add(rail);
    }

    // ---- 3. Overhanging Bullnose Tabletop ----
    const topCove = makeMesh('dresser_top_cove_trim', makeRoundedBox(L.bodyW + 0.028 * S, 0.018 * S, L.bodyD + 0.024 * S, 0.006 * S, 2, 2.4), matWoodDark);
    topCove.position.set(0, L.carcassTopY + 0.003 * S, 0);
    const tabletop = markNamedPart(makeMesh(
        'dresser_tabletop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.topW, L.topThick, L.topD, 0.014 * S, 2, L.smoothness)),
        matWood
    ));
    tabletop.position.set(0, L.topY - L.topThick * 0.5, 0);
    animGroup.add(topCove, tabletop);

    // ---- 4. Articulated Prismatic-Slide Drawers (Top = drawer_1_pivot .. Bottom = drawer_N_pivot) ----
    const rKnob = 0.016 * S;
    const knobGeo = makeLatheProfile([
        [0, 0], [rKnob * 0.55, 0], [rKnob * 0.55, 0.012 * S],
        [rKnob, 0.020 * S], [rKnob * 0.88, 0.030 * S], [0, 0.032 * S]
    ], 10);
    knobGeo.rotateX(Math.PI * 0.5);

    const dualHandle = L.bodyW >= 1.05 * S;
    let topDrawerOff = null;

    for (let i = 0; i < drawerTiers; i++) {
        const tierFromBot = drawerTiers - 1 - i;
        const drawerY = L.carcassBotY + L.drawerGap + tierFromBot * (L.tierH + L.drawerGap) + L.tierH * 0.5;
        const slideFactor = i === 0 ? openAmount : (i === 1 ? openAmount * 0.45 : 0);
        const drawerNum = i + 1;

        const drawerPivot = markNamedPart(mountPivotAtLocal(
            `drawer_${drawerNum}_pivot`,
            animGroup,
            [0, drawerY, L.bodyD * 0.5 - 0.016 * S],
            {
                role: 'drawer_slide',
                kind: 'prismatic_slide',
                axes: ['z'],
                limitsMeters: { z: [0, L.drawerStroke] },
                defaultOpenRatio: slideFactor
            }
        ));
        const drawerOff = makeOffsetGroup(drawerPivot, `drawer_${drawerNum}_offset`, { pos: [0, 0, slideFactor * L.drawerStroke] });
        if (i === 0) topDrawerOff = drawerOff;

        const drawerBox = makeMesh(
            `drawer_${drawerNum}_box`,
            makeRecessedPanel(L.drawerBoxW, L.drawerBoxH, L.drawerBoxD, 0.018 * S, L.drawerBoxH * 0.78, 0.005 * S, { upAxis: '+y' }),
            matWoodDark
        );
        drawerBox.position.set(0, 0, -L.drawerBoxD * 0.5 - 0.008 * S);

        const drawerFront = makeMesh(
            `drawer_${drawerNum}_front`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.drawerFrontW, L.drawerFrontH, L.drawerFrontThick, 0.008 * S, 2, L.smoothness)),
            matWood
        );
        drawerFront.position.set(0, 0, 0.004 * S);

        const bevelInset = makeMesh(
            `drawer_${drawerNum}_bevel_trim`,
            makeRoundedBox(L.drawerFrontW - 0.056 * S, L.drawerFrontH - 0.044 * S, 0.008 * S, 0.004 * S, 1, 2.5),
            matWoodDark
        );
        bevelInset.position.set(0, 0, 0.015 * S);
        drawerOff.add(drawerBox, drawerFront, bevelInset);

        const pullPositions = dualHandle ? [-L.drawerFrontW * 0.25, L.drawerFrontW * 0.25] : [0];
        for (const [idx, px] of pullPositions.entries()) {
            const backplate = makeMesh(
                `drawer_${drawerNum}_plate_${idx}`,
                makeRoundedBox(0.088 * S, 0.032 * S, 0.008 * S, 0.004 * S, 1, 2.5),
                matBrass
            );
            backplate.position.set(px, 0, 0.020 * S);
            drawerOff.add(backplate);

            if (i === 0) {
                const knob = makeMesh(`drawer_${drawerNum}_knob_${idx}`, knobGeo, matBrass);
                knob.position.set(px, 0, 0.022 * S);
                drawerOff.add(knob);
            } else {
                const pullBar = makeMesh(
                    `drawer_${drawerNum}_pull_${idx}`,
                    bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.015 * S, 0.014 * S, 0.005 * S, 1, 2.5)),
                    matBrass
                );
                pullBar.position.set(px, 0, 0.038 * S);
                for (const sSide of [-1, 1]) {
                    const post = makeMesh(`drawer_${drawerNum}_post_${idx}_${sSide > 0 ? 'l' : 'r'}`, makeRoundedBox(0.012 * S, 0.012 * S, 0.018 * S, 0.003 * S, 1, 2.5), matBrass);
                    post.position.set(px + sSide * 0.024 * S, 0, 0.028 * S);
                    drawerOff.add(post);
                }
                drawerOff.add(pullBar);
            }
        }

        // Cozy interior contents inside top drawer when opened
        if (i === 0) {
            const foldedScarf = makeMesh('drawer_1_folded_linen', makeRoundedBox(L.drawerBoxW * 0.36, 0.042 * S, L.drawerBoxD * 0.56, 0.016 * S, 2, 2.2), matLinen);
            foldedScarf.position.set(-L.drawerBoxW * 0.22, -L.drawerBoxH * 0.20, -L.drawerBoxD * 0.48);
            foldedScarf.rotation.y = (rand() - 0.5) * 0.08;
            const keepsakeBox = makeMesh('drawer_1_keepsake_box', makeRoundedBox(0.14 * S, 0.048 * S, 0.11 * S, 0.008 * S, 2, 2.5), matCeramic);
            keepsakeBox.position.set(L.drawerBoxW * 0.22, -L.drawerBoxH * 0.18, -L.drawerBoxD * 0.44);
            keepsakeBox.rotation.y = 0.09;
            const keepsakeClasp = makeMesh('drawer_1_keepsake_clasp', makeRoundedBox(0.028 * S, 0.016 * S, 0.012 * S, 0.003 * S, 1, 2.5), matBrass);
            keepsakeClasp.position.set(L.drawerBoxW * 0.22, -L.drawerBoxH * 0.16, -L.drawerBoxD * 0.44 + 0.056 * S);
            drawerOff.add(foldedScarf, keepsakeBox, keepsakeClasp);
        }
    }
    knobGeo.dispose();

    // ---- 5. Tabletop Artisan Storytelling Props (Asymmetric Balance + Night Accent) ----
    const runner = makeMesh('dresser_linen_runner', makeRoundedBox(L.topW * 0.58, 0.006 * S, L.topD * 0.64, 0.003 * S, 1, 2.5), matLinen);
    runner.position.set(0, L.topY + 0.003 * S, 0.02 * S);
    animGroup.add(runner);

    // Right side (+X): Valet tray, ceramic perfume bottle & framed photo
    const trayX = L.bodyW * 0.31;
    const trayZ = 0.05 * S;
    const valetTray = markNamedPart(makeMesh(
        'dresser_valet_tray',
        makeRecessedPanel(0.22 * S, 0.026 * S, 0.16 * S, 0.014 * S, 0.016 * S, 0.005 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    valetTray.position.set(trayX, L.topY + 0.011 * S, trayZ);
    valetTray.rotation.y = -0.06;
    animGroup.add(valetTray);

    const vaseGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.036 * S, 0.042 * S], [0.032 * S, 0.078 * S],
        [0.015 * S, 0.105 * S], [0.019 * S, 0.125 * S], [0, 0.125 * S]
    ], 12);
    const ceramicBottle = makeMesh('dresser_ceramic_vase', vaseGeo, matCeramic);
    ceramicBottle.position.set(trayX - 0.045 * S, L.topY + 0.012 * S, trayZ - 0.015 * S);
    const bottleCap = makeMesh('dresser_bottle_stopper', makeRoundedBox(0.024 * S, 0.022 * S, 0.024 * S, 0.008 * S, 2, 2.4), matBrass);
    bottleCap.position.set(trayX - 0.045 * S, L.topY + 0.145 * S, trayZ - 0.015 * S);
    animGroup.add(ceramicBottle, bottleCap);
    vaseGeo.dispose();

    const photoFrame = makeMesh('dresser_photo_frame', makeRoundedBox(0.115 * S, 0.145 * S, 0.018 * S, 0.005 * S, 1, 2.5), matBrass);
    photoFrame.position.set(trayX + 0.068 * S, L.topY + 0.070 * S, trayZ - 0.085 * S);
    photoFrame.rotation.set(-0.18, -0.34, 0);
    animGroup.add(photoFrame);
    mountSurfaceDecal('dresser_photo_decal', photoFrame, matPhotoDecal, [0.096 * S, 0.124 * S], { face: '+z', surfaceOffset: 0.0035 });

    // Left side (-X): Warm brass & opal-glass bedside accent lamp (localized nightMode light)
    const lampX = -L.bodyW * 0.34;
    const lampZ = -0.02 * S;
    const lampBaseGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.052 * S, 0.018 * S],
        [0.022 * S, 0.040 * S], [0.018 * S, 0.115 * S], [0.038 * S, 0.125 * S], [0, 0.125 * S]
    ], 12);
    const lampBase = markNamedPart(makeMesh('dresser_accent_lamp_base', lampBaseGeo, matBrass));
    lampBase.position.set(lampX, L.topY - 0.002 * S, lampZ);
    const lampGlobe = makeMesh('dresser_accent_lamp_globe', new THREE.SphereGeometry(0.058 * S, 14, 10), matGlow, false);
    lampGlobe.position.set(lampX, L.topY + 0.168 * S, lampZ);
    const lampFinial = makeMesh('dresser_accent_lamp_finial', makeRoundedBox(0.020 * S, 0.016 * S, 0.020 * S, 0.006 * S, 1, 2.4), matBrass);
    lampFinial.position.set(lampX, L.topY + 0.228 * S, lampZ);
    animGroup.add(lampBase, lampGlobe, lampFinial);
    lampBaseGeo.dispose();

    // ---- 6. Optional Arched Vanity Mirror Assembly (Structure Knob: hasVanityMirror) ----
    if (hasVanityMirror) {
        const mirrorZ = -(L.bodyD * 0.5 - 0.095 * S);
        const mirrorPlinth = markNamedPart(makeMesh(
            'dresser_mirror_plinth',
            makeRoundedBox(L.mirrorW + 0.10 * S, L.mirrorBaseH, 0.095 * S, 0.009 * S, 2, L.smoothness),
            matWoodDark
        ));
        mirrorPlinth.position.set(0, L.topY + L.mirrorBaseH * 0.5 - 0.008 * S, mirrorZ);
        animGroup.add(mirrorPlinth);

        const postX = L.mirrorW * 0.5 + 0.028 * S;
        const postH = L.mirrorH * 0.64;
        const postYBase = L.topY + L.mirrorBaseH - 0.012 * S;
        const pivotY = postYBase + postH * 0.80;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `dresser_mirror_post_${tag}`,
                [sgn * postX, postYBase, mirrorZ],
                [sgn * postX, postYBase + postH, mirrorZ],
                [0.018 * S, 0.014 * S],
                matWood,
                { parent: animGroup, embed: 0.012 * S }
            );
            const postCap = makeMesh(`dresser_mirror_post_cap_${tag}`, new THREE.SphereGeometry(0.020 * S, 10, 8), matBrass);
            postCap.position.set(sgn * postX, postYBase + postH + 0.008 * S, mirrorZ);
            const pivotCollar = makeMesh(`dresser_mirror_collar_${tag}`, makeRoundedBox(0.036 * S, 0.030 * S, 0.030 * S, 0.006 * S, 1, 2.5), matBrass);
            pivotCollar.position.set(sgn * (postX - sgn * 0.008 * S), pivotY, mirrorZ);
            animGroup.add(postCap, pivotCollar);
        }

        const mirrorPivot = markNamedPart(mountPivotAtLocal('mirror_pivot', animGroup, [0, pivotY, mirrorZ], {
            role: 'mirror_tilt',
            kind: 'rigid_pivot',
            axes: ['x'],
            limitsDeg: { x: [-18, 18] }
        }));
        const mirrorOff = makeOffsetGroup(mirrorPivot, 'mirror_tilt_offset', { rot: [-0.06, 0, 0] });

        const mw = L.mirrorW * 0.5;
        const mh = L.mirrorH * 0.5;
        const archPts = [];
        archPts.push([-mw, -mh], [mw, -mh], [mw, mh * 0.25]);
        for (let s = 1; s <= 10; s++) {
            const ang = (s / 11) * Math.PI;
            archPts.push([Math.cos(ang) * mw, mh * 0.25 + Math.sin(ang) * (mh * 0.75)]);
        }
        archPts.push([-mw, mh * 0.25]);

        const frameGeo = makeBeveledExtrude(archPts, 0.030 * S, 0.007 * S, { axis: 'z', bevelSegments: 2 });
        const mirrorFrame = markNamedPart(makeMesh('dresser_mirror_frame', bakeConvexEdgeHighlight(frameGeo), matWood));
        mirrorFrame.position.set(0, 0.03 * S, 0);

        const glassScale = 0.87;
        const glassPts = archPts.map(([x, y]) => [x * glassScale, y * glassScale]);
        const glassGeo = makeBeveledExtrude(glassPts, 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
        const mirrorGlass = makeMesh('dresser_mirror_glass', glassGeo, matMirror, false);
        mirrorGlass.position.set(0, 0.03 * S, 0.016 * S);

        const mirrorBackPlate = makeMesh('dresser_mirror_backing', makeRoundedBox(L.mirrorW * 0.78, L.mirrorH * 0.64, 0.010 * S, 0.004 * S, 1, 2.5), matWoodDark);
        mirrorBackPlate.position.set(0, 0.01 * S, -0.016 * S);

        const mirrorCrown = makeMesh('dresser_mirror_crown_crest', makeRoundedBox(0.11 * S, 0.026 * S, 0.022 * S, 0.008 * S, 2, 2.4), matBrass);
        mirrorCrown.position.set(0, 0.03 * S + mh + 0.006 * S, 0.004 * S);

        mirrorOff.add(mirrorFrame, mirrorGlass, mirrorBackPlate, mirrorCrown);
    }

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.topY, 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [-L.bodyW * 0.16, L.topY, 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (topDrawerOff) {
        addSocket('interior_socket', topDrawerOff, [0, -L.drawerBoxH * 0.20, -L.drawerBoxD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }

    addCollider({
        name: 'col_dresser_body',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.topY * 0.5, 0],
        halfExtents: [L.topW * 0.5, L.topY * 0.5, L.topD * 0.5],
        layer: 'prop'
    });
    if (hasVanityMirror) {
        addCollider({
            name: 'col_dresser_mirror',
            type: 'box',
            parentNode: animGroup,
            center: [0, L.topY + L.mirrorH * 0.56, -(L.bodyD * 0.5 - 0.095 * S)],
            halfExtents: [(L.mirrorW + 0.10 * S) * 0.5, L.mirrorH * 0.56, 0.06 * S],
            layer: 'prop'
        });
    }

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