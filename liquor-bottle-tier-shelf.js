// Asset: liquor_bottle_tier_shelf | Pack: interior | OpenPoly3D V1.0 Recipe
// Stepped illuminated bar liquor bottle display tier shelf with brass guard rails, LED step inlays, rear dimmer box, and stylized bottles.

export const meta = {
    id: 'liquor_bottle_tier_shelf',
    name: 'Liquor Bottle Tier Shelf',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['display_shelf', 'bottle_storage', 'surface_placement', 'illuminated_bar_riser'],
    sceneTags: ['bar', 'liquor', 'shelf', 'bottles', 'display', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_brass', options: ['mahogany_brass', 'espresso_amber', 'obsidian_neon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.10, min: 0.80, max: 1.45, step: 0.15 },
        tierCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasBottles: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mahogany 3-Tier Bar', values: { colorway: 'mahogany_brass', accentColor: '', widthSpan: 1.10, tierCount: 3, hasBottles: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 2-Tier Counter', values: { colorway: 'espresso_amber', accentColor: '', widthSpan: 0.80, tierCount: 2, hasBottles: true, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand 4-Tier Reserve', values: { colorway: 'obsidian_neon', accentColor: '', widthSpan: 1.45, tierCount: 4, hasBottles: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Neon Lounge Night', values: { colorway: 'obsidian_neon', accentColor: '#00E5FF', widthSpan: 1.25, tierCount: 4, hasBottles: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Empty Display Riser', values: { colorway: 'mahogany_brass', accentColor: '#FF9E2C', widthSpan: 1.25, tierCount: 3, hasBottles: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['art_deco_bar_counter', 'velvet_bar_stool', 'brass_cocktail_shaker_set', 'hanging_stemware_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_brass', 'espresso_amber', 'obsidian_neon'], 'mahogany_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.80, 1.45, 1.10);
    const tierCount = clampInt(options.tierCount, 2, 4, 3);
    const hasBottles = options.hasBottles !== undefined ? Boolean(options.hasBottles) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, tierCount, hasBottles, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smoothVal = clamp(roleProfile?.smoothness, 2.2, 2.6, 2.45);

    const PALETTES = {
        mahogany_brass: { wood: '#6E3B23', woodDark: '#472415', metal: '#D4A24C', rubber: '#282C34', glow: '#FF9E2C', plaqueBg: '#3D2314' },
        espresso_amber: { wood: '#432B1E', woodDark: '#291A12', metal: '#C6964B', rubber: '#23272E', glow: '#FFB84D', plaqueBg: '#2A1B12' },
        obsidian_neon: { wood: '#2D323D', woodDark: '#1E222A', metal: '#B8C4D0', rubber: '#181B22', glow: '#00E5FF', plaqueBg: '#1D222B' }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shelfW = widthSpan * S;
    const stepD = 0.132 * S;
    const stepH = 0.105 * S;
    const footH = 0.028 * S;
    const baseH = 0.068 * S;
    const sideWallT = 0.032 * S;
    const backLipH = 0.034 * S;
    const shelfD = tierCount * stepD + 0.044 * S;
    const innerW = shelfW - sideWallT * 2;
    const zRear = -shelfD * 0.5 + 0.022 * S;
    const topTierY = footH + baseH + (tierCount - 1) * stepH;

    const L = strictLayout({
        S, tierCount, hasBottles,
        shelfW, shelfD, innerW, sideWallT,
        stepD, stepH, footH, baseH, backLipH,
        zRear, topTierY,
        railHeight: 0.038 * S,
        rFoot: 0.024 * S,
        rPost: 0.008 * S,
        rRail: 0.006 * S,
        plaqueW: Math.min(0.30 * S, innerW * 0.34),
        plaqueH: 0.044 * S
    });

    const matWood = makeMat('mat_shelf_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matWoodDark = makeMat('mat_shelf_wood_dark', 'secondary_trim', { color: pal.woodDark, roughness: 0.78, metalness: 0.03, microKind: 'wood' });
    const matMetal = makeMat('mat_shelf_metal', 'metal_hardware', { color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matRubber = makeMat('mat_shelf_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matLed = makeMat('mat_shelf_led', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matCork = makeMat('mat_bottle_cork', 'wood_natural', { color: '#C89F6B', roughness: 0.86, metalness: 0.01, microKind: 'cork' });
    const matFoil = makeMat('mat_bottle_foil', 'metal_hardware', { color: '#9E2A38', roughness: 0.28, metalness: 0.52, hdrMetalness: 0.84 });

    const matGlassClear = makeMat('mat_glass_clear', 'glass_clear', {
        color: '#D8F1FA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.44,
        side: THREE.FrontSide, depthWrite: false, transparentLayer: 'outer'
    });
    const matGlassAmber = makeMat('mat_glass_amber', 'glass_clear', {
        color: '#B86622', roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.62,
        side: THREE.FrontSide, depthWrite: false, transparentLayer: 'outer'
    });
    const matGlassEmerald = makeMat('mat_glass_emerald', 'glass_clear', {
        color: '#2F8A58', roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.62,
        side: THREE.FrontSide, depthWrite: false, transparentLayer: 'outer'
    });
    const matLiquidAmber = makeMat('mat_liquid_amber', 'primary_surface', { color: '#C46D1B', roughness: 0.14, metalness: 0.12 });
    const matLiquidRuby = makeMat('mat_liquid_ruby', 'primary_surface', { color: '#A82438', roughness: 0.14, metalness: 0.12 });
    const matLiquidCrystal = makeMat('mat_liquid_crystal', 'primary_surface', { color: '#DCEAF2', roughness: 0.12, metalness: 0.16 });

    const matPlaqueDecal = makeCanvasDecal('decal_bar_plaque', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6BD6A';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F7DF9C';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RESERVE SPIRITS', w * 0.5, h * 0.42, w - 56);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('EST. 1928 · TOP SHELF', w * 0.5, h * 0.74, w - 70);
    }, { width: 512, height: 160, roughness: 0.28, metalness: 0.42, transparent: false });

    const matRearSpecDecal = makeCanvasDecal('decal_rear_spec', (ctx, w, h) => {
        ctx.fillStyle = '#1E222A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9AA6B5';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LED STEP CTRL', w * 0.5, h * 0.36, w - 36);
        ctx.fillStyle = '#A8B6C6';
        ctx.font = '20px monospace';
        ctx.fillText('12V DC · DIMMER', w * 0.5, h * 0.68, w - 36);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.24, transparent: false });

    const makeBottleLabelMat = (name, bgHex, borderHex, title, subtitle) => makeCanvasDecal(name, (ctx, w, h) => {
        ctx.fillStyle = bgHex;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = borderHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = borderHex;
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.fillStyle = borderHex;
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(title, w * 0.5, h * 0.42, w - 68);
        ctx.fillStyle = '#3B2B1E';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText(subtitle, w * 0.5, h * 0.68, w - 76);
    }, { width: 256, height: 192, roughness: 0.68, metalness: 0.08, transparent: false });

    const matLabelCream = makeBottleLabelMat('decal_label_cream', '#F5ECD8', '#8C5B2B', 'OAK CASK', 'AGED 12 YRS');
    const matLabelGold = makeBottleLabelMat('decal_label_gold', '#232832', '#D4A24C', 'RESERVE', 'SINGLE MALT');
    const matLabelBotanical = makeBottleLabelMat('decal_label_botanical', '#EBF3EE', '#2F6B48', 'BOTANIC', 'DRY SPIRIT');

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shelf_wood) matByName.mat_shelf_wood.color.set(p.wood);
        if (matByName.mat_shelf_wood_dark) matByName.mat_shelf_wood_dark.color.set(p.woodDark);
        if (matByName.mat_shelf_metal) matByName.mat_shelf_metal.color.set(p.metal);
        if (matByName.mat_shelf_rubber) matByName.mat_shelf_rubber.color.set(p.rubber);
        if (matByName.mat_shelf_led) {
            matByName.mat_shelf_led.color.set(g);
            setDayEmissive(matByName.mat_shelf_led, g, 0.28);
            setNightEmissive(matByName.mat_shelf_led, g, 1.45);
        }
    });

    // 1. Leveling feet (4 or 6 turned rubber + brass collar feet)
    const footPadGeo = makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot * 1.04, 0.008 * S], [L.rFoot * 0.90, 0.015 * S], [0, 0.015 * S]
    ], 10);
    const footCollarGeo = makeLatheProfile([
        [0, 0.014 * S], [L.rFoot * 0.88, 0.014 * S], [L.rFoot * 0.78, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
    ], 10);
    const footXs = widthSpan > 1.20 ? [-L.shelfW * 0.42, 0, L.shelfW * 0.42] : [-L.shelfW * 0.42, L.shelfW * 0.42];
    const footZs = [-L.shelfD * 0.40, L.shelfD * 0.40];
    for (const [ix, fx] of footXs.entries()) {
        for (const [iz, fz] of footZs.entries()) {
            const pad = makeMesh(`shelf_foot_pad_${ix}_${iz}`, footPadGeo, matRubber);
            pad.position.set(fx, 0, fz);
            const col = makeMesh(`shelf_foot_collar_${ix}_${iz}`, footCollarGeo, matMetal);
            col.position.set(fx, 0, fz);
            animGroup.add(pad, col);
        }
    }
    footPadGeo.dispose();
    footCollarGeo.dispose();

    // 2. Main base plinth
    const basePlinth = markNamedPart(makeMesh(
        'shelf_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW - 0.008 * S, L.baseH, L.shelfD - 0.008 * S, 0.010 * S, 2, smoothVal)),
        matWoodDark
    ));
    basePlinth.position.set(0, L.footH + L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    // 3. Sculpted stepped side cheek panels (axis: 'x', u -> +Z, v -> +Y)
    const cheekPts = [];
    cheekPts.push([-L.shelfD * 0.5, L.footH + 0.006 * S]);
    cheekPts.push([L.shelfD * 0.5, L.footH + 0.006 * S]);
    for (let i = 0; i < L.tierCount; i++) {
        const zFront = L.zRear + (L.tierCount - i) * L.stepD;
        const zBack = L.zRear + (L.tierCount - 1 - i) * L.stepD;
        const yStep = L.footH + L.baseH + i * L.stepH + 0.018 * S;
        cheekPts.push([zFront, yStep]);
        cheekPts.push([zBack, yStep]);
    }
    cheekPts.push([-L.shelfD * 0.5, L.topTierY + L.backLipH]);
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.sideWallT, 0.006 * S, { axis: 'x', bevelSegments: 2 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`shelf_side_cheek_${tag}`, cheekGeo, matWood));
        cheek.position.set(sgn * (L.shelfW * 0.5 - L.sideWallT * 0.5), 0, 0);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    // 4. Stepped tier decks, risers, illuminated LED diffuser inlays, and brass guard rails
    const postGeo = makeLatheProfile([
        [0, -0.010 * S], [L.rPost * 1.45, -0.010 * S], [L.rPost * 1.45, 0.008 * S],
        [L.rPost, 0.012 * S], [L.rPost, L.railHeight], [L.rPost * 1.32, L.railHeight + 0.006 * S],
        [0, L.railHeight + 0.010 * S]
    ], 8);
    const postCount = widthSpan >= 1.20 ? 4 : 3;

    const tierInfo = [];
    for (let i = 0; i < L.tierCount; i++) {
        const tierTopY = L.footH + L.baseH + i * L.stepH;
        const tierCenterZ = L.zRear + (L.tierCount - 1 - i + 0.5) * L.stepD;
        const deckW = L.innerW - 0.006 * S;
        const deckD = L.stepD - 0.004 * S;

        if (i === 0) {
            const slab0 = markNamedPart(makeMesh(
                'shelf_tier_0_deck',
                bakeConvexEdgeHighlight(makeRoundedBox(deckW, 0.022 * S, deckD, 0.005 * S, 2, smoothVal)),
                matWood
            ));
            slab0.position.set(0, tierTopY - 0.006 * S, tierCenterZ);
            animGroup.add(slab0);
        } else {
            const blockH = i * L.stepH + 0.012 * S;
            const block = markNamedPart(makeMesh(
                `shelf_tier_${i}_riser`,
                bakeConvexEdgeHighlight(makeRoundedBox(deckW, blockH, deckD, 0.006 * S, 2, smoothVal)),
                matWood
            ));
            block.position.set(0, tierTopY - blockH * 0.5, tierCenterZ);
            animGroup.add(block);

            const riserTrim = makeMesh(
                `shelf_tier_${i}_brass_trim`,
                makeRoundedBox(deckW - 0.04 * S, 0.012 * S, 0.008 * S, 0.003 * S, 1, 2.5),
                matMetal
            );
            riserTrim.position.set(0, tierTopY - L.stepH * 0.5, tierCenterZ + deckD * 0.5 + 0.004 * S);
            animGroup.add(riserTrim);
        }

        // Frosted acrylic LED step diffuser strip (localized accent <= 10% surface area)
        const ledW = deckW - 0.056 * S;
        const ledD = L.stepD * 0.34;
        const ledTopY = tierTopY + 0.005 * S;
        const ledStrip = markNamedPart(makeMesh(
            `shelf_tier_${i}_led_strip`,
            makeRoundedBox(ledW, 0.010 * S, ledD, 0.003 * S, 1, 2.5),
            matLed,
            false
        ));
        ledStrip.position.set(0, tierTopY, tierCenterZ - 0.006 * S);
        animGroup.add(ledStrip);

        // Brass anti-tip guard rail + stanchion posts
        const railZ = tierCenterZ + deckD * 0.5 - 0.014 * S;
        const railSpan = deckW - 0.044 * S;
        for (let p = 0; p < postCount; p++) {
            const px = -railSpan * 0.5 + (railSpan * p) / (postCount - 1);
            const post = makeMesh(`shelf_tier_${i}_post_${p}`, postGeo, matMetal);
            post.position.set(px, tierTopY, railZ);
            animGroup.add(post);
        }
        makeStrutBetween(
            `shelf_tier_${i}_guard_rail`,
            [-railSpan * 0.5, tierTopY + L.railHeight, railZ],
            [railSpan * 0.5, tierTopY + L.railHeight, railZ],
            L.rRail,
            matMetal,
            { parent: animGroup, embed: 0.006 * S, radialSeg: 8 }
        );

        tierInfo.push({ index: i, topY: ledTopY, centerZ: tierCenterZ - 0.006 * S, usableW: ledW });
    }
    postGeo.dispose();

    // Top rear backstop lip
    const backLip = markNamedPart(makeMesh(
        'shelf_rear_backstop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.004 * S, L.backLipH + 0.012 * S, 0.022 * S, 0.005 * S, 2, smoothVal)),
        matWood
    ));
    backLip.position.set(0, L.topTierY + L.backLipH * 0.5 - 0.006 * S, -L.shelfD * 0.5 + 0.013 * S);
    animGroup.add(backLip);

    // 5. Front brass nameplate plaque + surface decal
    const plaqueFrame = markNamedPart(makeMesh(
        'shelf_front_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.012 * S, 0.004 * S, 1, 2.5)),
        matMetal
    ));
    plaqueFrame.position.set(0, L.footH + L.baseH * 0.5, L.shelfD * 0.5 + 0.004 * S);
    animGroup.add(plaqueFrame);
    mountSurfaceDecal('shelf_front_plaque_decal', plaqueFrame, matPlaqueDecal, [L.plaqueW * 0.88, L.plaqueH * 0.78], {
        face: '+z', surfaceOffset: 0.0045, parent: animGroup
    });

    // 6. Back-3/4 Polish: recessed rear service panel, LED dimmer control box, coiled cord & corner brackets
    const rearH = Math.max(0.12 * S, L.topTierY - L.footH - 0.02 * S);
    const rearPanel = markNamedPart(makeMesh(
        'shelf_rear_wainscot',
        makeRecessedPanel(L.innerW - 0.04 * S, rearH, 0.020 * S, 0.026 * S, 0.010 * S, 0.004 * S),
        matWoodDark
    ));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, L.footH + rearH * 0.5 + 0.012 * S, -L.shelfD * 0.5 - 0.004 * S);
    animGroup.add(rearPanel);

    const ctrlW = 0.14 * S, ctrlH = 0.072 * S, ctrlD = 0.026 * S;
    const ctrlX = -L.innerW * 0.28;
    const ctrlY = L.footH + L.baseH + 0.028 * S;
    const ctrlZ = -L.shelfD * 0.5 - ctrlD * 0.5 - 0.004 * S;
    const dimmerBox = markNamedPart(makeMesh(
        'shelf_rear_dimmer_box',
        bakeConvexEdgeHighlight(makeRoundedBox(ctrlW, ctrlH, ctrlD, 0.006 * S, 1, 2.5)),
        matRubber
    ));
    dimmerBox.position.set(ctrlX, ctrlY, ctrlZ);
    animGroup.add(dimmerBox);
    mountSurfaceDecal('shelf_rear_spec_decal', dimmerBox, matRearSpecDecal, [ctrlW * 0.54, ctrlH * 0.62], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0.022 * S, 0], parent: animGroup
    });

    const rKnob = 0.014 * S;
    const knobGeo = makeLatheProfile([
        [0, 0], [rKnob, 0], [rKnob, 0.014 * S], [rKnob * 0.85, 0.018 * S], [0, 0.018 * S]
    ], 10);
    const dimmerKnob = makeMesh('shelf_rear_dimmer_knob', knobGeo, matMetal);
    dimmerKnob.rotation.x = -Math.PI * 0.5;
    dimmerKnob.position.set(ctrlX - 0.042 * S, ctrlY - 0.004 * S, ctrlZ - ctrlD * 0.5 + 0.002 * S);
    const powerLed = makeMesh('shelf_rear_power_led', new THREE.SphereGeometry(0.005 * S, 8, 6), matLed, false);
    powerLed.position.set(ctrlX - 0.042 * S, ctrlY + 0.022 * S, ctrlZ - ctrlD * 0.5 - 0.001 * S);
    animGroup.add(dimmerKnob, powerLed);
    knobGeo.dispose();

    const cordPts = [
        [ctrlX + ctrlW * 0.45, ctrlY - 0.010 * S, ctrlZ],
        [ctrlX + ctrlW * 0.72, ctrlY - 0.024 * S, ctrlZ - 0.008 * S],
        [ctrlX + ctrlW * 0.96, L.footH + 0.020 * S, ctrlZ - 0.004 * S],
        [ctrlX + ctrlW * 1.18, L.footH + 0.012 * S, -L.shelfD * 0.5 + 0.010 * S]
    ];
    const powerCord = makeMesh('shelf_rear_power_cord', makeTaperedTube(cordPts, 0.0055 * S, 12, 6), matRubber);
    animGroup.add(powerCord);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const brk = makeMesh(`shelf_rear_corner_bracket_${tag}`, makeRoundedBox(0.048 * S, 0.048 * S, 0.012 * S, 0.003 * S, 1, 2.5), matMetal);
        brk.position.set(sgn * (L.shelfW * 0.5 - 0.032 * S), L.topTierY - 0.024 * S, -L.shelfD * 0.5 - 0.004 * S);
        animGroup.add(brk);
    }

    // 7. Curated stylized liquor bottles (4 distinct archetypes across tiers)
    const buildLiquorBottle = (idx, styleIdx, bx, by, bz) => {
        const bGroup = new THREE.Group();
        bGroup.name = `liquor_bottle_${idx}`;
        bGroup.position.set(bx, by - 0.002 * S, bz);
        bGroup.rotation.y = (rand() - 0.5) * 0.32;

        let rBody, hBody, hShoulder, hNeck, rNeck, glassMat, liqMat, labelMat, hasFoil = false, stopperKind = 'cork';
        if (styleIdx === 0) {
            // Classic whiskey / bourbon bottle
            rBody = 0.038 * S; hBody = 0.145 * S; hShoulder = 0.185 * S; hNeck = 0.250 * S; rNeck = 0.014 * S;
            glassMat = matGlassAmber; liqMat = matLiquidAmber; labelMat = matLabelCream; stopperKind = 'wood_cork';
        } else if (styleIdx === 1) {
            // Tall botanical gin / vodka bottle
            rBody = 0.035 * S; hBody = 0.170 * S; hShoulder = 0.212 * S; hNeck = 0.280 * S; rNeck = 0.013 * S;
            glassMat = matGlassClear; liqMat = matLiquidCrystal; labelMat = matLabelBotanical; stopperKind = 'metal_cap';
        } else if (styleIdx === 2) {
            // Emerald reserve / aperitif bottle
            rBody = 0.036 * S; hBody = 0.160 * S; hShoulder = 0.218 * S; hNeck = 0.285 * S; rNeck = 0.013 * S;
            glassMat = matGlassEmerald; liqMat = matLiquidRuby; labelMat = matLabelGold; hasFoil = true; stopperKind = 'cork';
        } else {
            // Squat aged rum decanter
            rBody = 0.044 * S; hBody = 0.115 * S; hShoulder = 0.155 * S; hNeck = 0.208 * S; rNeck = 0.016 * S;
            glassMat = matGlassClear; liqMat = matLiquidAmber; labelMat = matLabelGold; stopperKind = 'crystal_decanter';
        }

        const outerGeo = makeLatheProfile([
            [0, 0], [rBody * 0.92, 0], [rBody, 0.012 * S], [rBody, hBody],
            [rBody * 0.84, (hBody + hShoulder) * 0.5], [rNeck * 1.15, hShoulder],
            [rNeck, hNeck - 0.012 * S], [rNeck * 1.24, hNeck - 0.006 * S], [rNeck * 1.24, hNeck], [0, hNeck]
        ], 10);
        const outerMesh = makeMesh(`bottle_${idx}_glass`, outerGeo, glassMat);
        outerGeo.dispose();

        const liqFill = 0.68 + rand() * 0.24;
        const hLiq = hBody * liqFill + 0.012 * S;
        const rLiq = rBody - 0.005 * S;
        const liqGeo = makeLatheProfile([
            [0, 0.014 * S], [rLiq * 0.94, 0.014 * S], [rLiq, 0.022 * S], [rLiq, hLiq], [0, hLiq]
        ], 8);
        const liqMesh = makeMesh(`bottle_${idx}_liquid`, liqGeo, liqMat, false);
        liqGeo.dispose();

        bGroup.add(liqMesh, outerMesh);

        // Wrapped cylindrical vintage label (zero Z-fighting, proud by 0.0025 * S)
        const labelH = Math.min(0.082 * S, hBody * 0.56);
        const labelGeo = new THREE.CylinderGeometry(rBody + 0.0025 * S, rBody + 0.0025 * S, labelH, 8, 1, true, -0.68, 1.36);
        const labelMesh = makeMesh(`bottle_${idx}_label`, labelGeo, labelMat, false);
        labelMesh.position.set(0, 0.022 * S + hBody * 0.44, 0);
        bGroup.add(labelMesh);
        labelGeo.dispose();

        if (hasFoil) {
            const foilGeo = makeLatheProfile([
                [0, hShoulder + 0.010 * S], [rNeck * 1.14, hShoulder + 0.010 * S],
                [rNeck * 1.26, hNeck + 0.004 * S], [0, hNeck + 0.004 * S]
            ], 8);
            const foilMesh = makeMesh(`bottle_${idx}_foil`, foilGeo, matFoil);
            bGroup.add(foilMesh);
            foilGeo.dispose();
        }

        // Stopper / cap
        let capGeo, capMat;
        if (stopperKind === 'wood_cork') {
            capGeo = makeLatheProfile([
                [0, hNeck - 0.004 * S], [rNeck * 0.92, hNeck - 0.004 * S],
                [rNeck * 0.92, hNeck + 0.012 * S], [rNeck * 1.38, hNeck + 0.014 * S],
                [rNeck * 1.38, hNeck + 0.030 * S], [0, hNeck + 0.032 * S]
            ], 8);
            capMat = matWoodDark;
        } else if (stopperKind === 'metal_cap') {
            capGeo = makeLatheProfile([
                [0, hNeck - 0.006 * S], [rNeck * 1.28, hNeck - 0.006 * S],
                [rNeck * 1.28, hNeck + 0.024 * S], [rNeck * 1.10, hNeck + 0.028 * S], [0, hNeck + 0.028 * S]
            ], 8);
            capMat = matMetal;
        } else if (stopperKind === 'crystal_decanter') {
            capGeo = makeLatheProfile([
                [0, hNeck - 0.004 * S], [rNeck * 0.85, hNeck - 0.004 * S],
                [rNeck * 0.85, hNeck + 0.010 * S], [rNeck * 1.55, hNeck + 0.022 * S],
                [rNeck * 1.35, hNeck + 0.040 * S], [0, hNeck + 0.044 * S]
            ], 8);
            capMat = matGlassClear;
        } else {
            capGeo = makeLatheProfile([
                [0, hNeck - 0.004 * S], [rNeck * 0.95, hNeck - 0.004 * S],
                [rNeck * 1.05, hNeck + 0.022 * S], [0, hNeck + 0.022 * S]
            ], 8);
            capMat = matCork;
        }
        const capMesh = makeMesh(`bottle_${idx}_stopper`, capGeo, capMat);
        bGroup.add(capMesh);
        capGeo.dispose();

        animGroup.add(bGroup);
    };

    const bottlesPerTier = Math.max(4, Math.min(7, Math.floor((L.innerW - 0.06 * S) / (0.145 * S))));
    if (L.hasBottles) {
        let bIdx = 0;
        for (const tier of tierInfo) {
            const spanW = tier.usableW - 0.08 * S;
            for (let k = 0; k < bottlesPerTier; k++) {
                const u = bottlesPerTier > 1 ? k / (bottlesPerTier - 1) - 0.5 : 0;
                const bx = u * spanW + (rand() - 0.5) * 0.010 * S;
                const styleIdx = (tier.index * 3 + k) % 4;
                buildLiquorBottle(bIdx++, styleIdx, bx, tier.topY, tier.centerZ);
            }
        }
    }

    // 8. Standard Sockets & Analytical Collider
    const topTier = tierInfo[tierInfo.length - 1];
    addSocket('tabletop_center', animGroup, [0, topTier.topY, topTier.centerZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    let slotIdx = 1;
    for (const tier of tierInfo) {
        for (const frac of [-0.32, 0, 0.32]) {
            if (slotIdx <= 12) {
                addSocket(`shelf_slot_${slotIdx++}`, animGroup, [frac * tier.usableW, tier.topY, tier.centerZ], [0, 0, 0], {
                    accepts: ['pickup', 'prop_small']
                });
            }
        }
    }

    addAutoCollider(animGroup, { name: 'col_liquor_shelf_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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