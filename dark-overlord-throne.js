// Asset: dark_overlord_throne | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Towering gothic obsidian & forged-iron overlord throne on a stepped dais with sliding reliquary drawer,
// armrest release lever, crowned soul-crystal core, heraldic rune medallion, and optional flanking braziers.

export const meta = {
    id: 'dark_overlord_throne',
    name: 'Dark Overlord Throne',
    pack: 'dungeon_pack',
    archetype: 'interactive_prop',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['throne_seating', 'openable_drawer', 'secret_lever', 'boss_centerpiece'],
    sceneTags: ['throne', 'dark_overlord', 'dungeon', 'gothic', 'obsidian', 'boss_room', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_crimson', options: ['obsidian_crimson', 'ashen_amethyst', 'iron_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        backHeight: { type: 'number', group: 'proportion', default: 2.05, min: 1.75, max: 2.35, step: 0.15 },
        hasBraziers: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Overlord', values: { colorway: 'obsidian_crimson', accentColor: '', backHeight: 2.05, hasBraziers: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Crypt Warden Seat', values: { colorway: 'ashen_amethyst', accentColor: '', backHeight: 1.75, hasBraziers: false, openAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Dread Citadel Sovereign', values: { colorway: 'iron_emerald', accentColor: '', backHeight: 2.35, hasBraziers: true, openAmount: 0.8, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Ritual Midnight', values: { colorway: 'obsidian_crimson', accentColor: '#FF3B6B', backHeight: 2.15, hasBraziers: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Frost Spire Throne', values: { colorway: 'ashen_amethyst', accentColor: '#00E5FF', backHeight: 2.20, hasBraziers: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cursed_iron_brazier', 'obsidian_rune_pedestal', 'dungeon_relic_chest', 'gothic_banner_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_crimson', 'ashen_amethyst', 'iron_emerald'], 'obsidian_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const backHeight = clamp(options.backHeight, 1.75, 2.35, 2.05);
    const hasBraziers = options.hasBraziers !== undefined ? Boolean(options.hasBraziers) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, backHeight, hasBraziers, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_crimson: { stone: '#363A44', iron: '#272B33', velvet: '#8E1E2E', trim: '#C89B4B', glow: '#FF3B4E', ember: '#FF7B29' },
        ashen_amethyst: { stone: '#4B4E5A', iron: '#303440', velvet: '#5D2A78', trim: '#B8C4D4', glow: '#B84DFF', ember: '#D580FF' },
        iron_emerald: { stone: '#2F383A', iron: '#232B2E', velvet: '#1D5E46', trim: '#CFA85C', glow: '#2BFF88', ember: '#00E5A0' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        daisLowW: 1.66 * S, daisLowH: 0.09 * S, daisLowD: 1.36 * S,
        daisTopW: 1.28 * S, daisTopH: 0.09 * S, daisTopD: 1.06 * S,
        baseW: 0.88 * S, baseH: 0.28 * S, baseD: 0.74 * S,
        baseY: 0.18 * S,
        seatDeckW: 0.96 * S, seatDeckH: 0.06 * S, seatDeckD: 0.80 * S,
        seatY: 0.46 * S,
        cushionW: 0.74 * S, cushionH: 0.072 * S, cushionD: 0.62 * S,
        armW: 0.13 * S, armH: 0.30 * S, armD: 0.72 * S,
        backW: 0.84 * S, backH: backHeight * S, backD: 0.14 * S,
        backZ: -0.29 * S,
        drawerW: 0.66 * S, drawerH: 0.128 * S, drawerD: 0.50 * S, drawerStroke: 0.28 * S,
        rRivet: 0.016 * S, rBrazierBowl: 0.135 * S, rCore: 0.078 * S,
        brazierX: 0.69 * S, brazierZ: 0.26 * S
    });

    const smoothVal = roleProfile.smoothness || 2.45;
    const matStone = makeMat('mat_throne_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.04,
        microKind: 'stone', weathering: 'subtle'
    });
    const matIron = makeMat('mat_throne_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
        microKind: 'metal', weathering: 'subtle'
    });
    const matVelvet = makeMat('mat_throne_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.84, metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matTrim = makeMat('mat_throne_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlow = makeMat('mat_throne_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matMedallion = makeCanvasDecal('mat_throne_medallion', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#1B1D24';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.56);
        ctx.lineTo(cx + r * 0.26, cy);
        ctx.lineTo(cx, cy + r * 0.56);
        ctx.lineTo(cx - r * 0.26, cy);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.028;
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3 - Math.PI * 0.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.34, cy + Math.sin(a) * r * 0.34);
            ctx.lineTo(cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.11, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 512, clipCircle: true, roughness: 0.28, metalness: 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_throne_stone) matByName.mat_throne_stone.color.set(p.stone);
        if (matByName.mat_throne_iron) matByName.mat_throne_iron.color.set(p.iron);
        if (matByName.mat_throne_velvet) matByName.mat_throne_velvet.color.set(p.velvet);
        if (matByName.mat_throne_trim) matByName.mat_throne_trim.color.set(p.trim);
        if (matByName.mat_throne_glow) {
            matByName.mat_throne_glow.color.set(g);
            setDayEmissive(matByName.mat_throne_glow, g, 0.32);
            setNightEmissive(matByName.mat_throne_glow, g, 1.65);
        }
        if (matByName.mat_throne_medallion) {
            setDayEmissive(matByName.mat_throne_medallion, g, 0.18);
            setNightEmissive(matByName.mat_throne_medallion, g, 0.95);
        }
    });

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    // 1. Two-Tier Stepped Stone Dais (non-coplanar inset tiers)
    const daisLow = markNamedPart(makeMesh(
        'throne_dais_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.daisLowW, L.daisLowH, L.daisLowD, 0.022 * S, 2, smoothVal)),
        matStone
    ));
    daisLow.position.set(0, L.daisLowH * 0.5, 0.04 * S);
    animGroup.add(daisLow);

    const daisTop = markNamedPart(makeMesh(
        'throne_dais_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.daisTopW, L.daisTopH + 0.010 * S, L.daisTopD, 0.020 * S, 2, smoothVal)),
        matStone
    ));
    daisTop.position.set(0, L.daisLowH + L.daisTopH * 0.5 - 0.005 * S, -0.02 * S);
    animGroup.add(daisTop);

    const runnerCarpet = makeMesh(
        'throne_dais_runner',
        makeRoundedBox(0.56 * S, 0.014 * S, 0.58 * S, 0.005 * S, 1, 2.5),
        matVelvet
    );
    runnerCarpet.position.set(0, L.daisLowH + 0.004 * S, 0.42 * S);
    animGroup.add(runnerCarpet);

    for (const sgn of [-1, 1]) {
        const trimRail = makeMesh(
            `dais_trim_bar_${sgn > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.022 * S, L.daisTopD - 0.08 * S, 0.006 * S, 1, 2.5)),
            matTrim
        );
        trimRail.position.set(sgn * (L.daisTopW * 0.5 - 0.04 * S), L.baseY + 0.006 * S, -0.02 * S);
        animGroup.add(trimRail);
    }

    // 2. Throne Pedestal Base with True Recessed Front Cavity for Secret Reliquary Drawer
    const baseFrame = markNamedPart(makeMesh(
        'throne_base_pedestal',
        makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.070 * S, 0.56 * S, 0.014 * S, { upAxis: '+z' }),
        matStone
    ));
    baseFrame.position.set(0, L.baseY + L.baseH * 0.5 - 0.008 * S, 0);
    animGroup.add(baseFrame);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideBand = makeMesh(
            `base_iron_band_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.baseH - 0.04 * S, L.baseD - 0.08 * S, 0.008 * S, 1, 2.5)),
            matIron
        );
        sideBand.position.set(sgn * (L.baseW * 0.5 + 0.008 * S), L.baseY + L.baseH * 0.5 - 0.008 * S, 0);
        animGroup.add(sideBand);
    }

    // 3. Sliding Secret Reliquary Drawer (prismatic_slide)
    const drawerPivotY = L.baseY + L.baseH * 0.5 - 0.008 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_relic_pivot', animGroup, [0, drawerPivotY, L.baseD * 0.5 - 0.012 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_relic_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'relic_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.024 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' }),
        matIron
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerLiner = makeMesh(
        'relic_drawer_liner',
        makeRoundedBox(L.drawerW - 0.056 * S, 0.014 * S, L.drawerD - 0.056 * S, 0.004 * S, 1, 2.4),
        matVelvet
    );
    drawerLiner.position.set(0, -L.drawerH * 0.34, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'relic_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.030 * S, L.drawerH + 0.022 * S, 0.028 * S, 0.009 * S, 2, smoothVal)),
        matIron
    );
    drawerFront.position.set(0, 0, 0.014 * S);

    const drawerPull = makeMesh(
        'relic_drawer_handle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.028 * S, 0.026 * S, 0.008 * S, 1, 2.5)),
        matTrim
    );
    drawerPull.position.set(0, 0, 0.036 * S);

    const relicGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0));
    const relicGem = makeMesh('relic_drawer_orb', bakeConvexEdgeHighlight(relicGemGeo), matGlow, false);
    relicGem.position.set(0.11 * S, -0.005 * S, -L.drawerD * 0.45);
    relicGem.rotation.set(0.3, 0.5, 0.2);

    const scrollGeo = makeLatheProfile([[0, -0.09 * S], [0.022 * S, -0.09 * S], [0.020 * S, 0.09 * S], [0, 0.09 * S]], 10);
    const relicScroll = makeMesh('relic_drawer_scroll', scrollGeo, matTrim);
    relicScroll.rotation.set(0, 0.22, Math.PI * 0.5);
    relicScroll.position.set(-0.10 * S, -0.016 * S, -L.drawerD * 0.48);

    drawerOff.add(drawerBox, drawerLiner, drawerFront, drawerPull, relicGem, relicScroll);
    scrollGeo.dispose();

    // 4. Seat Deck & Plump Velvet Cushion
    const seatDeck = markNamedPart(makeMesh(
        'throne_seat_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatDeckW, L.seatDeckH, L.seatDeckD, 0.018 * S, 2, smoothVal)),
        matStone
    ));
    seatDeck.position.set(0, L.seatY, 0.01 * S);
    animGroup.add(seatDeck);

    const seatCushion = markNamedPart(makeMesh(
        'throne_seat_cushion',
        makeRoundedBox(L.cushionW, L.cushionH, L.cushionD, 0.032 * S, 3, 2.2),
        matVelvet
    ));
    seatCushion.position.set(0, L.seatY + L.seatDeckH * 0.5 + L.cushionH * 0.42, 0.03 * S);
    animGroup.add(seatCushion);

    // 5. Sculpted Gothic Armrests + Iron Claw Caps + Articulated Release Lever
    const clawCurveL = [[0, 0, 0], [0.012 * S, 0.022 * S, 0.075 * S], [0.004 * S, -0.014 * S, 0.135 * S]];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ax = sgn * (L.seatDeckW * 0.5 - L.armW * 0.52);
        const armWall = markNamedPart(makeMesh(
            `throne_arm_wall_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.armW, L.armH, L.armD, 0.016 * S, 2, smoothVal)),
            matStone
        ));
        armWall.position.set(ax, L.seatY + L.armH * 0.5 + 0.012 * S, 0.01 * S);

        const armCap = makeMesh(
            `throne_arm_cap_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.armW + 0.036 * S, 0.048 * S, L.armD + 0.04 * S, 0.016 * S, 2, 2.4)),
            matIron
        );
        armCap.position.set(ax, L.seatY + L.armH + 0.030 * S, 0.02 * S);

        const armRecess = makeMesh(
            `throne_arm_recess_${tag}`,
            makeRecessedPanel(0.026 * S, L.armH * 0.62, L.armD * 0.68, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matIron
        );
        armRecess.position.set(ax + sgn * (L.armW * 0.5 + 0.005 * S), L.seatY + L.armH * 0.5 + 0.012 * S, 0.01 * S);

        const clawPts = clawCurveL.map(([x, y, z]) => [sgn * x, y, z]);
        const claw = makeMesh(
            `throne_arm_claw_${tag}`,
            makeTaperedTube(clawPts, [0.032 * S, 0.022 * S, 0.006 * S], 8, 7),
            matTrim
        );
        claw.position.set(ax, L.seatY + L.armH + 0.032 * S, L.armD * 0.5 + 0.01 * S);

        const frontPillar = makeMesh(
            `throne_arm_pillar_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.armH + 0.05 * S, 0.068 * S, 0.012 * S, 2, 2.5)),
            matIron
        );
        frontPillar.position.set(ax, L.seatY + L.armH * 0.5 + 0.010 * S, L.armD * 0.5 - 0.02 * S);

        animGroup.add(armWall, armCap, armRecess, claw, frontPillar);

        for (const rz of [-0.22 * S, 0.02 * S, 0.24 * S]) {
            const riv = makeMesh(`arm_rivet_${tag}_${Math.round((rz / S) * 100)}`, rivetGeo, matTrim);
            riv.position.set(ax + sgn * (L.armW * 0.5 + 0.016 * S), L.seatY + L.armH + 0.030 * S, rz);
            animGroup.add(riv);
        }
    }

    // Articulated Secret Release Lever on Right Armrest (-X side)
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-(L.seatDeckW * 0.5 + 0.022 * S), L.seatY + L.armH * 0.56, 0.16 * S], {
        role: 'secret_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 10] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [-openAmount * 0.52, 0, 0] });
    const leverMount = makeMesh('lever_housing', makeRoundedBox(0.042 * S, 0.088 * S, 0.088 * S, 0.010 * S, 1, 2.5), matIron);
    const leverStem = makeStrutBetween('lever_stem', [-0.014 * S, 0, 0], [-0.048 * S, 0.145 * S, 0.02 * S], 0.011 * S, matTrim, { parent: leverOff, embed: 0.008 * S });
    const leverKnob = makeMesh('lever_orb_grip', new THREE.SphereGeometry(0.028 * S, 10, 8), matGlow, false);
    leverKnob.position.set(-0.048 * S, 0.155 * S, 0.022 * S);
    leverOff.add(leverMount, leverKnob);
    void leverStem;

    // 6. Towering Gothic Backrest Spire + Velvet Pad + Crown Horns + Soul Crystal Core
    const backSpanH = L.backH - L.seatY;
    const bw = L.backW * 0.5;
    const archPts = [
        [-bw, 0], [bw, 0], [bw * 0.96, backSpanH * 0.62],
        [bw * 0.72, backSpanH * 0.84], [0, backSpanH],
        [-bw * 0.72, backSpanH * 0.84], [-bw * 0.96, backSpanH * 0.62]
    ];
    const backSlab = markNamedPart(makeMesh(
        'throne_backrest_slab',
        bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.backD, 0.022 * S, { axis: 'z', cornerRadius: 0.03 * S, bevelSegments: 2 })),
        matStone
    ));
    backSlab.position.set(0, L.seatY - 0.02 * S, L.backZ);
    animGroup.add(backSlab);

    const backPadH = backSpanH * 0.52;
    const backCushion = markNamedPart(makeMesh(
        'throne_backrest_cushion',
        makeRoundedBox(L.backW * 0.68, backPadH, 0.068 * S, 0.026 * S, 3, 2.2),
        matVelvet
    ));
    backCushion.position.set(0, L.seatY + 0.08 * S + backPadH * 0.5, L.backZ + L.backD * 0.5 + 0.028 * S);
    animGroup.add(backCushion);

    // Heraldic Medallion Plaque mounted strictly ABOVE velvet cushion on front backrest face
    const medY = L.seatY + 0.14 * S + backPadH + 0.16 * S;
    const medBezelGeo = makeLatheProfile([
        [0, 0], [0.135 * S, 0], [0.145 * S, 0.014 * S], [0.125 * S, 0.028 * S], [0, 0.028 * S]
    ], 16);
    const medBezel = markNamedPart(makeMesh('throne_heraldic_bezel', medBezelGeo, matTrim));
    medBezel.rotation.x = Math.PI * 0.5;
    medBezel.position.set(0, medY, L.backZ + L.backD * 0.5 + 0.008 * S);
    animGroup.add(medBezel);
    mountSurfaceDecal('throne_rune_crest_decal', medBezel, matMedallion, [0.22 * S, 0.22 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S
    });
    medBezelGeo.dispose();

    // Flanking Forged-Iron Gothic Spires & Sweeping Demon Horns
    const finialGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.044 * S, 0.09 * S], [0.026 * S, 0.24 * S], [0.006 * S, 0.36 * S], [0, 0.38 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.backW * 0.5 + 0.02 * S);
        const sidePillar = markNamedPart(makeMesh(
            `throne_back_pillar_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, backSpanH * 0.86, 0.155 * S, 0.014 * S, 2, 2.5)),
            matIron
        ));
        sidePillar.position.set(px, L.seatY + backSpanH * 0.43 - 0.01 * S, L.backZ);

        const finial = makeMesh(`throne_spire_finial_${tag}`, finialGeo, matIron);
        finial.position.set(px, L.seatY + backSpanH * 0.84, L.backZ);

        const hornPts = [
            [sgn * (L.backW * 0.42), L.backH - 0.24 * S, L.backZ],
            [sgn * (L.backW * 0.62), L.backH - 0.04 * S, L.backZ + 0.05 * S],
            [sgn * (L.backW * 0.44), L.backH + 0.22 * S, L.backZ + 0.09 * S],
            [sgn * (L.backW * 0.18), L.backH + 0.34 * S, L.backZ + 0.04 * S]
        ];
        const horn = markNamedPart(makeMesh(
            `throne_crown_horn_${tag}`,
            makeTaperedTube(hornPts, [0.048 * S, 0.036 * S, 0.022 * S, 0.007 * S], 12, 8),
            matIron
        ));

        const hornBand = makeMesh(
            `throne_horn_collar_${tag}`,
            makeRoundedBox(0.078 * S, 0.042 * S, 0.078 * S, 0.010 * S, 1, 2.4),
            matTrim
        );
        hornBand.position.set(sgn * (L.backW * 0.54), L.backH - 0.12 * S, L.backZ + 0.03 * S);
        hornBand.rotation.z = -sgn * 0.45;

        animGroup.add(sidePillar, finial, horn, hornBand);
    }
    finialGeo.dispose();

    // Central Crown Cradle + Energy Core Pivot (`core_pivot`)
    const crownBase = makeMesh(
        'throne_crown_cradle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.10 * S, 0.16 * S, 0.016 * S, 2, 2.5)),
        matTrim
    );
    crownBase.position.set(0, L.backH + 0.01 * S, L.backZ);
    animGroup.add(crownBase);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `crown_prong_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * 0.055 * S, L.backH + 0.03 * S, L.backZ + sz * 0.045 * S],
                [sx * 0.082 * S, L.backH + 0.16 * S, L.backZ + sz * 0.062 * S],
                [0.014 * S, 0.007 * S], matIron, { parent: animGroup, embed: 0.010 * S }
            );
        }
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.backH + 0.145 * S, L.backZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0.0 }
    }));
    const soulCrystalGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0));
    soulCrystalGeo.scale(0.85, 1.45, 0.85);
    const soulCrystal = markNamedPart(makeMesh('overlord_soul_crystal', bakeConvexEdgeHighlight(soulCrystalGeo), matGlow, false));
    corePivot.add(soulCrystal);

    // 7. Back-3/4 Polish (-Z Recessed Spine Panel + 3 Forged Buttress Ribs)
    const rearPanel = markNamedPart(makeMesh(
        'throne_rear_spine_panel',
        makeRecessedPanel(L.backW * 0.64, backSpanH * 0.62, 0.045 * S, 0.045 * S, 0.024 * S, 0.008 * S, { upAxis: '-z' }),
        matIron
    ));
    rearPanel.position.set(0, L.seatY + backSpanH * 0.36, L.backZ - L.backD * 0.5 - 0.012 * S);
    animGroup.add(rearPanel);

    for (const bx of [-0.26 * S, 0, 0.26 * S]) {
        const tag = bx < 0 ? 'r' : (bx > 0 ? 'l' : 'c');
        makeStrutBetween(
            `throne_rear_buttress_${tag}`,
            [bx, L.baseY + 0.02 * S, -L.daisTopD * 0.44],
            [bx * 0.85, L.seatY + backSpanH * 0.52, L.backZ - L.backD * 0.48],
            [0.032 * S, 0.020 * S], matIron, { parent: animGroup, embed: 0.018 * S }
        );
    }

    // 8. Optional Flanking Iron Braziers (Structure Knob)
    if (hasBraziers) {
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.062 * S, 0], [0.125 * S, 0.068 * S], [L.rBrazierBowl, 0.125 * S],
            [0.112 * S, 0.132 * S], [0.092 * S, 0.072 * S], [0, 0.062 * S]
        ], 12);
        const emberGeo = makeSmoothBlob(0.088 * S, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.2, scaleY: 0.68, seed: 17 });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * L.brazierX;
            const bz = L.brazierZ;
            const bFoot = makeMesh(`brazier_plinth_${tag}`, makeRoundedBox(0.22 * S, 0.048 * S, 0.22 * S, 0.010 * S, 1, 2.5), matStone);
            bFoot.position.set(bx, L.daisLowH + 0.018 * S, bz);
            const bBowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matIron));
            bBowl.position.set(bx, L.daisLowH + 0.36 * S, bz);
            const bEmber = makeMesh(`brazier_embers_${tag}`, emberGeo, matGlow, false);
            bEmber.position.set(bx, L.daisLowH + 0.465 * S, bz);
            bEmber.rotation.y = (rand() - 0.5) * 0.6;
            const bCollar = makeMesh(`brazier_collar_${tag}`, makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.008 * S, 1, 2.5), matTrim);
            bCollar.position.set(bx, L.daisLowH + 0.22 * S, bz);
            animGroup.add(bFoot, bBowl, bEmber, bCollar);

            for (let i = 0; i < 3; i++) {
                const ang = (i * Math.PI * 2) / 3 + 0.35;
                makeStrutBetween(
                    `brazier_leg_${tag}_${i}`,
                    [bx + Math.cos(ang) * 0.075 * S, L.daisLowH + 0.030 * S, bz + Math.sin(ang) * 0.075 * S],
                    [bx + Math.cos(ang) * 0.052 * S, L.daisLowH + 0.39 * S, bz + Math.sin(ang) * 0.052 * S],
                    0.012 * S, matIron, { parent: animGroup, embed: 0.012 * S }
                );
            }
        }
        bowlGeo.dispose();
        emberGeo.dispose();
    }

    rivetGeo.dispose();

    // 9. Standard Sockets & Colliders
    addSocket('seat_point', animGroup, [0, L.seatY + L.seatDeckH * 0.5 + L.cushionH * 0.80, 0.04 * S], [0, 0, 0], {
        accepts: ['character_rider', 'character_driver', 'prop_small']
    });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.46], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'tome']
    });
    addSocket('top_stack', animGroup, [0, L.backH + 0.28 * S, L.backZ], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });

    addAutoCollider([daisLow, daisTop, baseFrame, seatDeck], {
        name: 'col_throne_base', type: 'box', parentNode: animGroup, layer: 'prop'
    });
    addAutoCollider([backSlab, crownBase], {
        name: 'col_throne_backrest', type: 'box', parentNode: animGroup, layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}