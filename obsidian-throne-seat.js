// Asset: obsidian_throne_seat | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted volcanic obsidian royal throne with stepped basalt dais, tufted velvet cushion,
// gilded brass filigree, rear architectural relief, and optional crown spires & armrest braziers.

export const meta = {
    id: 'obsidian_throne_seat',
    name: 'Obsidian Throne Seat',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_throne', 'royal_focal_piece', 'surface_placement'],
    sceneTags: ['throne', 'obsidian', 'seat', 'chair', 'furniture', 'royal', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'volcanic_gold', options: ['volcanic_gold', 'amethyst_silver', 'abyssal_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.78, min: 0.66, max: 0.94, step: 0.04 },
        hasCrownSpires: { type: 'boolean', group: 'structure', default: true },
        hasSideBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Volcanic Sovereign Throne', values: { colorway: 'volcanic_gold', accentColor: '', seatWidth: 0.78, hasCrownSpires: true, hasSideBraziers: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Court Chair', values: { colorway: 'amethyst_silver', accentColor: '', seatWidth: 0.66, hasCrownSpires: false, hasSideBraziers: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Imperial Abyssal Dais', values: { colorway: 'abyssal_bronze', accentColor: '', seatWidth: 0.94, hasCrownSpires: true, hasSideBraziers: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Ember Reign (Night)', values: { colorway: 'volcanic_gold', accentColor: '#FF5A1F', seatWidth: 0.82, hasCrownSpires: true, hasSideBraziers: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Amethyst Spire Seat', values: { colorway: 'amethyst_silver', accentColor: '#B347FF', seatWidth: 0.74, hasCrownSpires: true, hasSideBraziers: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['obsidian_war_table', 'gilded_standing_brazier', 'velvet_royal_footstool', 'carved_basalt_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['volcanic_gold', 'amethyst_silver', 'abyssal_bronze'], 'volcanic_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.66, 0.94, 0.78);
    const hasCrownSpires = options.hasCrownSpires !== undefined ? Boolean(options.hasCrownSpires) : true;
    const hasSideBraziers = options.hasSideBraziers !== undefined ? Boolean(options.hasSideBraziers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasCrownSpires, hasSideBraziers, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        volcanic_gold: { obsidian: '#1D202A', basalt: '#3A3F4A', cloth: '#7C1D2D', metal: '#D4A24C', darkIron: '#2C313B', glow: '#FF5A1F' },
        amethyst_silver: { obsidian: '#221E2E', basalt: '#403B4D', cloth: '#3E2363', metal: '#B8C4D0', darkIron: '#302C3D', glow: '#B347FF' },
        abyssal_bronze: { obsidian: '#182328', basalt: '#354147', cloth: '#1B4D52', metal: '#C47E44', darkIron: '#263238', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.volcanic_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        seatW: seatWidth * S,
        seatD: 0.64 * S,
        seatTopY: 0.47 * S,
        seatSlabH: 0.068 * S,
        cushionH: 0.094 * S,
        daisLowerW: (seatWidth + 0.46) * S,
        daisLowerD: 0.98 * S,
        daisLowerH: 0.078 * S,
        daisUpperW: (seatWidth + 0.30) * S,
        daisUpperD: 0.84 * S,
        daisUpperH: 0.064 * S,
        daisTopY: 0.136 * S,
        armW: 0.115 * S,
        armY: 0.72 * S,
        armD: 0.62 * S,
        backW: (seatWidth + 0.12) * S,
        backTopY: 1.68 * S,
        backThick: 0.115 * S,
        backZ: -0.29 * S,
        legSpanX: (seatWidth * 0.5 + 0.035) * S,
        legFrontZ: 0.25 * S,
        legBackZ: -0.25 * S,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matObsidian = makeMat('mat_throne_obsidian', 'primary_surface', {
        color: pal.obsidian, roughness: 0.18, metalness: 0.16,
        hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.14,
        microKind: 'stone', weathering: 'subtle'
    });
    const matBasalt = makeMat('mat_throne_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.88, metalness: 0.03,
        microKind: 'stone', weathering: 'subtle'
    });
    const matCloth = makeMat('mat_throne_velvet', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_throne_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.25, metalness: 0.56,
        hdrMetalness: 0.90, microKind: 'metal'
    });
    const matIron = makeMat('mat_throne_iron', 'secondary_trim', {
        color: pal.darkIron, roughness: 0.42, metalness: 0.48,
        hdrMetalness: 0.82, microKind: 'metal'
    });
    const matGlow = makeMat('mat_throne_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_throne_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.fillStyle = '#1B1E28';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.metal;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.62);
        ctx.lineTo(cx + rOuter * 0.36, cy - rOuter * 0.06);
        ctx.lineTo(cx + rOuter * 0.16, cy + rOuter * 0.54);
        ctx.lineTo(cx, cy + rOuter * 0.36);
        ctx.lineTo(cx - rOuter * 0.16, cy + rOuter * 0.54);
        ctx.lineTo(cx - rOuter * 0.36, cy - rOuter * 0.06);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.30);
        ctx.lineTo(cx + rOuter * 0.14, cy);
        ctx.lineTo(cx, cy + rOuter * 0.24);
        ctx.lineTo(cx - rOuter * 0.14, cy);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.volcanic_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_throne_obsidian) matByName.mat_throne_obsidian.color.set(p.obsidian);
        if (matByName.mat_throne_basalt) matByName.mat_throne_basalt.color.set(p.basalt);
        if (matByName.mat_throne_velvet) matByName.mat_throne_velvet.color.set(p.cloth);
        if (matByName.mat_throne_metal) matByName.mat_throne_metal.color.set(p.metal);
        if (matByName.mat_throne_iron) matByName.mat_throne_iron.color.set(p.darkIron);
        if (matByName.mat_throne_glow) {
            matByName.mat_throne_glow.color.set(g);
            setDayEmissive(matByName.mat_throne_glow, g, 0.30);
            setNightEmissive(matByName.mat_throne_glow, g, 1.55);
        }
    });

    // 1. Stepped Basalt Dais Plinth (Zero coplanar overlap)
    const daisLower = markNamedPart(makeMesh(
        'throne_dais_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.daisLowerW, L.daisLowerH, L.daisLowerD, 0.022 * S, 2, L.smoothness, 0.96)),
        matBasalt
    ));
    daisLower.position.set(0, L.daisLowerH * 0.5, 0.02 * S);
    animGroup.add(daisLower);

    const daisUpper = markNamedPart(makeMesh(
        'throne_dais_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.daisUpperW, L.daisUpperH, L.daisUpperD, 0.018 * S, 2, L.smoothness, 0.96)),
        matBasalt
    ));
    daisUpper.position.set(0, L.daisLowerH + L.daisUpperH * 0.5 - 0.008 * S, 0.0);
    animGroup.add(daisUpper);

    const daisStepTrim = makeMesh(
        'throne_dais_front_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.daisUpperW * 0.72, 0.020 * S, 0.024 * S, 0.006 * S, 2, 2.5)),
        matMetal
    );
    daisStepTrim.position.set(0, L.daisLowerH + 0.018 * S, L.daisUpperD * 0.5 + 0.006 * S);
    animGroup.add(daisStepTrim);

    // 2. Corner Piers, Aprons & Stretchers (Continuous Structural Frame)
    const seatDeckY = L.seatTopY - L.cushionH - L.seatSlabH * 0.5 + 0.016 * S;
    const legH = seatDeckY - L.daisTopY + 0.036 * S;
    const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, legH, 0.11 * S, 0.018 * S, 2, 2.35, 0.88));
    const footShoeGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.066 * S, 0.028 * S], [0.056 * S, 0.048 * S], [0, 0.048 * S]
    ], 8);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legSpanX;
            const lz = sz > 0 ? L.legFrontZ : L.legBackZ;
            const leg = markNamedPart(makeMesh(`throne_leg_${tag}`, legGeo, matObsidian));
            leg.position.set(lx, L.daisTopY + legH * 0.5 - 0.014 * S, lz);
            const shoe = makeMesh(`throne_leg_shoe_${tag}`, footShoeGeo, matMetal);
            shoe.position.set(lx, L.daisTopY - 0.008 * S, lz);
            animGroup.add(leg, shoe);
        }
        const sTag = sx > 0 ? 'l' : 'r';
        const sideApron = makeMesh(
            `throne_apron_side_${sTag}`,
            makeRoundedBox(0.055 * S, 0.13 * S, L.legFrontZ - L.legBackZ, 0.012 * S, 2, 2.45),
            matObsidian
        );
        sideApron.position.set(sx * L.legSpanX, seatDeckY - 0.085 * S, 0);
        animGroup.add(sideApron);

        makeStrutBetween(
            `throne_stretcher_side_${sTag}`,
            [sx * L.legSpanX, L.daisTopY + 0.065 * S, L.legBackZ],
            [sx * L.legSpanX, L.daisTopY + 0.065 * S, L.legFrontZ],
            0.018 * S, matIron, { parent: animGroup, embed: 0.018 * S }
        );
    }
    legGeo.dispose();
    footShoeGeo.dispose();

    makeStrutBetween(
        'throne_stretcher_cross',
        [-L.legSpanX, L.daisTopY + 0.065 * S, 0],
        [L.legSpanX, L.daisTopY + 0.065 * S, 0],
        0.018 * S, matIron, { parent: animGroup, embed: 0.018 * S }
    );

    const apronW = L.legSpanX * 2 - 0.08 * S;
    const apronFront = markNamedPart(makeMesh(
        'throne_apron_front',
        makeRecessedPanel(apronW, 0.14 * S, 0.055 * S, 0.024 * S, 0.020 * S, 0.006 * S, { upAxis: '+z' }),
        matObsidian
    ));
    apronFront.position.set(0, seatDeckY - 0.085 * S, L.legFrontZ - 0.01 * S);
    animGroup.add(apronFront);

    const apronBack = makeMesh(
        'throne_apron_back',
        makeRecessedPanel(apronW, 0.14 * S, 0.055 * S, 0.024 * S, 0.020 * S, 0.006 * S, { upAxis: '-z' }),
        matObsidian
    );
    apronBack.position.set(0, seatDeckY - 0.085 * S, L.legBackZ + 0.01 * S);
    animGroup.add(apronBack);

    const frontPlaque = makeMesh(
        'throne_front_medallion_plate',
        makeLatheProfile([[0, 0], [0.062 * S, 0], [0.058 * S, 0.016 * S], [0, 0.016 * S]], 16),
        matMetal
    );
    frontPlaque.rotation.x = Math.PI * 0.5;
    mountOnBounds(frontPlaque, apronFront, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('throne_front_crest_decal', frontPlaque, matCrestDecal, [0.102 * S, 0.102 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S
    });

    // 3. Ergonomic Seat Deck & Tufted Velvet Cushion
    const seatSlab = markNamedPart(makeMesh(
        'throne_seat_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW + 0.12 * S, L.seatSlabH, L.seatD + 0.06 * S, 0.018 * S, 2, 2.4)),
        matObsidian
    ));
    seatSlab.position.set(0, seatDeckY, 0.01 * S);
    animGroup.add(seatSlab);

    const seatTrimFront = makeMesh(
        'throne_seat_brass_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW + 0.02 * S, 0.024 * S, 0.026 * S, 0.007 * S, 2, 2.5)),
        matMetal
    );
    seatTrimFront.position.set(0, seatDeckY, L.seatD * 0.5 + 0.036 * S);
    animGroup.add(seatTrimFront);

    const seatCushion = markNamedPart(makeMesh(
        'throne_seat_cushion',
        makeRoundedBox(L.seatW - 0.02 * S, L.cushionH, L.seatD - 0.05 * S, 0.038 * S, 3, 2.15),
        matCloth
    ));
    seatCushion.position.set(0, L.seatTopY - L.cushionH * 0.5, 0.02 * S);
    animGroup.add(seatCushion);

    const rivetGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.014 * S, 0.008 * S], [0.008 * S, 0.013 * S], [0, 0.014 * S]], 8);
    for (const sx of [-1, 1]) {
        const stud = makeMesh(`throne_seat_stud_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matMetal);
        stud.rotation.x = Math.PI * 0.5;
        stud.position.set(sx * (L.seatW * 0.42), seatDeckY, L.seatD * 0.5 + 0.044 * S);
        animGroup.add(stud);
    }

    // 4. Sculpted Armrest Walls, Contoured Bolsters & Optional Braziers
    const armWallH = L.armY - seatDeckY - 0.02 * S;
    const armCapPts = [
        [-L.armD * 0.52, -0.024 * S],
        [L.armD * 0.52, -0.024 * S],
        [L.armD * 0.56, 0.018 * S],
        [L.armD * 0.42, 0.042 * S],
        [-L.armD * 0.50, 0.036 * S]
    ];
    const armCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armCapPts, L.armW + 0.036 * S, 0.012 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }));

    const brazierCupGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.030 * S, 0.032 * S],
        [0.058 * S, 0.078 * S], [0.050 * S, 0.088 * S],
        [0.038 * S, 0.060 * S], [0, 0.056 * S]
    ], 10);
    const brazierEmberGeo = makeFaceted(makeLatheProfile([
        [0, 0], [0.032 * S, 0.020 * S], [0.026 * S, 0.056 * S], [0, 0.084 * S]
    ], 6));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ax = sgn * (L.seatW * 0.5 + L.armW * 0.42);
        const armWall = markNamedPart(makeMesh(
            `throne_arm_wall_${tag}`,
            makeRecessedPanel(L.armW, armWallH, L.armD * 0.86, 0.022 * S, 0.018 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matObsidian
        ));
        armWall.position.set(ax, seatDeckY + armWallH * 0.5 + 0.01 * S, 0.0);
        animGroup.add(armWall);

        const armCap = markNamedPart(makeMesh(`throne_arm_cap_${tag}`, armCapGeo, matObsidian));
        armCap.position.set(ax, L.armY, 0.02 * S);
        animGroup.add(armCap);

        const armPad = makeMesh(
            `throne_arm_pad_${tag}`,
            makeRoundedBox(L.armW * 0.72, 0.034 * S, L.armD * 0.62, 0.014 * S, 2, 2.2),
            matCloth
        );
        armPad.position.set(ax, L.armY + 0.044 * S, -0.02 * S);
        animGroup.add(armPad);

        const armKnuckle = makeMesh(
            `throne_arm_knuckle_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.armW + 0.046 * S, 0.068 * S, 0.042 * S, 0.012 * S, 2, 2.4)),
            matMetal
        );
        armKnuckle.position.set(ax, L.armY + 0.008 * S, L.armD * 0.52);
        animGroup.add(armKnuckle);

        if (hasSideBraziers) {
            const bCup = markNamedPart(makeMesh(`throne_brazier_cup_${tag}`, brazierCupGeo, matMetal));
            bCup.position.set(ax, L.armY + 0.036 * S, L.armD * 0.46);
            const bEmber = makeMesh(`throne_brazier_ember_${tag}`, brazierEmberGeo, matGlow, false);
            bEmber.position.set(ax, L.armY + 0.092 * S, L.armD * 0.46);
            animGroup.add(bCup, bEmber);
        }
    }
    armCapGeo.dispose();
    brazierCupGeo.dispose();
    brazierEmberGeo.dispose();
    rivetGeo.dispose();

    // 5. Towering Gothic Obsidian Backrest, Flanking Pillars & Velvet Cushions
    const backSpanH = L.backTopY - L.daisTopY;
    const halfBW = L.backW * 0.5;
    const backPts = [
        [-halfBW * 0.92, 0],
        [halfBW * 0.92, 0],
        [halfBW * 1.00, backSpanH * 0.62],
        [halfBW * 0.76, backSpanH * 0.86],
        [0, backSpanH],
        [-halfBW * 0.76, backSpanH * 0.86],
        [-halfBW * 1.00, backSpanH * 0.62]
    ];
    const backSpine = markNamedPart(makeMesh(
        'throne_back_spine',
        bakeConvexEdgeHighlight(makeBeveledExtrude(backPts, L.backThick, 0.018 * S, {
            axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
        })),
        matObsidian
    ));
    backSpine.position.set(0, L.daisTopY - 0.012 * S, L.backZ);
    animGroup.add(backSpine);

    const backCushionH = (L.backTopY - L.seatTopY) * 0.58;
    const backCushion = markNamedPart(makeMesh(
        'throne_back_cushion',
        makeRoundedBox(L.seatW * 0.84, backCushionH, 0.088 * S, 0.032 * S, 3, 2.2),
        matCloth
    ));
    backCushion.position.set(0, L.seatTopY + backCushionH * 0.5 + 0.02 * S, L.backZ + L.backThick * 0.5 + 0.026 * S);
    animGroup.add(backCushion);

    const headBolster = makeMesh(
        'throne_head_bolster',
        makeRoundedBox(L.seatW * 0.62, 0.16 * S, 0.074 * S, 0.030 * S, 3, 2.2),
        matCloth
    );
    headBolster.position.set(0, L.seatTopY + backCushionH + 0.11 * S, L.backZ + L.backThick * 0.5 + 0.020 * S);
    animGroup.add(headBolster);

    const crestInlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.22 * S, 0.024 * S, 0.008 * S, 2, 2.5));
    const pillarH = backSpanH * 0.84;
    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, pillarH, 0.125 * S, 0.018 * S, 2, 2.35, 0.86));
    const ringGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.072 * S, 0.024 * S], [0.064 * S, 0.044 * S], [0, 0.044 * S]
    ], 10);
    const finialGeo = makeFaceted(makeLatheProfile([
        [0, 0], [0.050 * S, 0], [0.060 * S, 0.045 * S], [0.032 * S, 0.135 * S], [0, 0.195 * S]
    ], 6));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (halfBW + 0.02 * S);
        const pillar = markNamedPart(makeMesh(`throne_pillar_${tag}`, pillarGeo, matObsidian));
        pillar.position.set(px, L.daisTopY + pillarH * 0.5 - 0.012 * S, L.backZ + 0.01 * S);
        animGroup.add(pillar);

        for (const [idx, frac] of [0.22, 0.62, 0.94].entries()) {
            const collar = makeMesh(`throne_pillar_collar_${tag}_${idx}`, ringGeo, matMetal);
            collar.position.set(px, L.daisTopY + pillarH * frac, L.backZ + 0.01 * S);
            animGroup.add(collar);
        }

        const finial = markNamedPart(makeMesh(`throne_pillar_finial_${tag}`, finialGeo, matMetal));
        finial.position.set(px, L.daisTopY + pillarH - 0.015 * S, L.backZ + 0.01 * S);
        animGroup.add(finial);

        const runeBar = makeMesh(`throne_crest_rune_${tag}`, crestInlayGeo, matGlow, false);
        runeBar.position.set(sgn * (L.seatW * 0.20), L.backTopY - 0.25 * S, L.backZ + L.backThick * 0.5 + 0.008 * S);
        runeBar.rotation.z = sgn * 0.24;
        animGroup.add(runeBar);
    }
    pillarGeo.dispose();
    ringGeo.dispose();
    finialGeo.dispose();
    crestInlayGeo.dispose();

    // 6. Rear Architectural Relief & Buttress (Back-3/4 Polish)
    const backReliefW = L.backW * 0.68;
    const backReliefH = backSpanH * 0.58;
    const backRelief = markNamedPart(makeMesh(
        'throne_back_relief_panel',
        makeRecessedPanel(backReliefW, backReliefH, 0.048 * S, 0.045 * S, 0.024 * S, 0.008 * S, { upAxis: '-z' }),
        matObsidian
    ));
    backRelief.position.set(0, L.daisTopY + backReliefH * 0.5 + 0.20 * S, L.backZ - L.backThick * 0.5 - 0.012 * S);
    animGroup.add(backRelief);

    const backButtress = makeMesh(
        'throne_back_buttress',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, backSpanH * 0.44, 0.14 * S, 0.018 * S, 2, 2.35, 0.68)),
        matBasalt
    );
    backButtress.position.set(0, L.daisTopY + backSpanH * 0.21, L.backZ - L.backThick * 0.5 - 0.045 * S);
    animGroup.add(backButtress);

    makeStrutBetween(
        'throne_back_brace_l',
        [-backReliefW * 0.36, L.daisTopY + 0.34 * S, L.backZ - L.backThick * 0.5 - 0.028 * S],
        [backReliefW * 0.36, L.daisTopY + 0.92 * S, L.backZ - L.backThick * 0.5 - 0.028 * S],
        0.014 * S, matMetal, { parent: animGroup, embed: 0.012 * S }
    );
    makeStrutBetween(
        'throne_back_brace_r',
        [backReliefW * 0.36, L.daisTopY + 0.34 * S, L.backZ - L.backThick * 0.5 - 0.028 * S],
        [-backReliefW * 0.36, L.daisTopY + 0.92 * S, L.backZ - L.backThick * 0.5 - 0.028 * S],
        0.014 * S, matMetal, { parent: animGroup, embed: 0.012 * S }
    );

    // 7. Optional Towering Obsidian Crown Spires & Energy Core Gem
    if (hasCrownSpires) {
        const spireSpecs = [
            { tag: 'center', x: 0, y: L.backTopY - 0.04 * S, h: 0.44 * S, r: 0.068 * S, tiltZ: 0 },
            { tag: 'inner_l', x: 0.14 * S, y: L.backTopY - 0.11 * S, h: 0.36 * S, r: 0.056 * S, tiltZ: -0.22 },
            { tag: 'inner_r', x: -0.14 * S, y: L.backTopY - 0.11 * S, h: 0.36 * S, r: 0.056 * S, tiltZ: 0.22 },
            { tag: 'outer_l', x: 0.27 * S, y: L.backTopY - 0.20 * S, h: 0.28 * S, r: 0.048 * S, tiltZ: -0.44 },
            { tag: 'outer_r', x: -0.27 * S, y: L.backTopY - 0.20 * S, h: 0.28 * S, r: 0.048 * S, tiltZ: 0.44 }
        ];
        for (const sp of spireSpecs) {
            const spGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0], [sp.r, 0], [sp.r * 0.82, sp.h * 0.58], [0, sp.h]
            ], 6)));
            const spire = markNamedPart(makeMesh(`throne_crown_spire_${sp.tag}`, spGeo, matObsidian));
            spire.position.set(sp.x, sp.y, L.backZ - 0.01 * S);
            spire.rotation.z = sp.tiltZ;
            animGroup.add(spire);
            spGeo.dispose();
        }

        const haloRing = makeMesh(
            'throne_crown_halo',
            makeBeveledExtrude(
                [[-0.105 * S, 0], [0, 0.135 * S], [0.105 * S, 0], [0, -0.135 * S]],
                0.026 * S, 0.006 * S,
                {
                    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2,
                    holes: [[[-0.068 * S, 0], [0, -0.092 * S], [0.068 * S, 0], [0, 0.092 * S]]]
                }
            ),
            matMetal
        );
        haloRing.position.set(0, L.backTopY - 0.12 * S, L.backZ + L.backThick * 0.5 + 0.026 * S);
        animGroup.add(haloRing);

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.backTopY - 0.12 * S, L.backZ + L.backThick * 0.5 + 0.032 * S], {
            role: 'energy_core', kind: 'rigid_pivot', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.8 }
        }));
        const gemGeo = makeFaceted(makeLatheProfile([
            [0, -0.062 * S], [0.042 * S, 0], [0, 0.062 * S]
        ], 6));
        const crownGem = markNamedPart(makeMesh('throne_crown_gem', gemGeo, matGlow, false));
        corePivot.add(crownGem);
        gemGeo.dispose();
    }

    // 8. Standard Hardware Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.04 * S], [0, 0, 0], {
        accepts: ['character_rider', 'character_driver', 'prop_small']
    });
    addSocket('familiar_perch', animGroup, [-(L.seatW * 0.5 + L.armW * 0.42), L.armY + 0.062 * S, -0.02 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    const totalBackH = hasCrownSpires ? L.backTopY + 0.40 * S : L.backTopY + 0.04 * S;
    addCollider({
        name: 'col_throne_base', type: 'box', parentNode: animGroup,
        center: [0, L.armY * 0.5 + 0.02 * S, 0.02 * S],
        halfExtents: [L.daisLowerW * 0.5, L.armY * 0.5 + 0.02 * S, L.daisLowerD * 0.5],
        layer: 'prop'
    });
    addCollider({
        name: 'col_throne_backrest', type: 'box', parentNode: animGroup,
        center: [0, (L.daisTopY + totalBackH) * 0.5, L.backZ],
        halfExtents: [L.backW * 0.55, (totalBackH - L.daisTopY) * 0.5, 0.18 * S],
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}