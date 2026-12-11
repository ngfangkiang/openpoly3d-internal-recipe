// Asset: gothic_throne_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'gothic_throne_chair',
    name: 'Gothic Throne Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_throne', 'openable_drawer', 'surface_placement'],
    sceneTags: ['gothic', 'throne', 'chair', 'medieval', 'royal', 'furniture', 'interior', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_crimson', options: ['obsidian_crimson', 'cathedral_plum', 'gilded_ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        backHeight: { type: 'number', group: 'proportion', default: 1.85, min: 1.45, max: 2.25, step: 0.10 },
        hasCandelabra: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Crimson Throne', values: { colorway: 'obsidian_crimson', accentColor: '', backHeight: 1.85, hasCandelabra: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Chapel Chair', values: { colorway: 'cathedral_plum', accentColor: '', backHeight: 1.45, hasCandelabra: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Sovereign High Throne', values: { colorway: 'gilded_ebony', accentColor: '', backHeight: 2.25, hasCandelabra: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelit Midnight Vigil', values: { colorway: 'obsidian_crimson', accentColor: '#FF9E2C', backHeight: 1.95, hasCandelabra: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Purified Cathedral Seat', values: { colorway: 'cathedral_plum', accentColor: '#FF3B6B', backHeight: 1.65, hasCandelabra: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gothic_stone_altar', 'wrought_iron_candelabra', 'royal_velvet_footstool', 'cathedral_banner_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_crimson', 'cathedral_plum', 'gilded_ebony'], 'obsidian_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const backHeight = clamp(options.backHeight, 1.45, 2.25, 1.85);
    const hasCandelabra = options.hasCandelabra !== undefined ? Boolean(options.hasCandelabra) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, backHeight, hasCandelabra, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_crimson: { wood: '#352724', stone: '#494E58', velvet: '#8B1E2D', iron: '#2A2F38', gold: '#D4A24C', wax: '#F2E7D0', glow: '#FF9E2C' },
        cathedral_plum: { wood: '#43312B', stone: '#646B78', velvet: '#582B5E', iron: '#343B46', gold: '#C9B07A', wax: '#EFE8DC', glow: '#FF3B6B' },
        gilded_ebony: { wood: '#262120', stone: '#3F444E', velvet: '#1F3B5C', iron: '#252930', gold: '#E0B24C', wax: '#FFF4DE', glow: '#FFB84D' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 0.96 * S,
        plinthD: 0.86 * S,
        plinthH: 0.08 * S,
        stepH: 0.055 * S,
        seatW: 0.76 * S,
        seatD: 0.64 * S,
        seatDeckY: 0.38 * S,
        seatCushionH: 0.085 * S,
        seatY: 0.46 * S,
        apronH: 0.19 * S,
        armH: 0.72 * S,
        armW: 0.082 * S,
        backH: backHeight * S,
        backZ: -0.28 * S,
        backThick: 0.095 * S,
        stileW: 0.095 * S,
        drawerW: 0.50 * S,
        drawerH: 0.13 * S,
        drawerD: 0.48 * S,
        drawerStroke: 0.28 * S,
        rLeg: 0.042 * S,
        rMedallion: 0.135 * S,
        rCandle: 0.022 * S,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.35)
    });

    const matWood = makeMat('mat_throne_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matStone = makeMat('mat_throne_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle' });
    const matVelvet = makeMat('mat_throne_velvet', 'cloth_accent', { color: pal.velvet, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matIron = makeMat('mat_throne_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal' });
    const matGold = makeMat('mat_throne_gold', 'secondary_trim', { color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matWax = makeMat('mat_throne_wax', 'primary_surface', { color: pal.wax, roughness: 0.48, metalness: 0.02 });
    const matGlow = makeMat('mat_throne_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_throne_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#241B20';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.018;
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            const px = cx + Math.cos(ang) * r * 0.54;
            const py = cy + Math.sin(ang) * r * 0.54;
            ctx.fillStyle = i % 2 === 0 ? pal.velvet : '#3D2638';
            ctx.beginPath();
            ctx.arc(px, py, r * 0.22, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
        }

        ctx.fillStyle = pal.gold;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.36);
        ctx.lineTo(cx + r * 0.14, cy - r * 0.08);
        ctx.lineTo(cx + r * 0.36, cy);
        ctx.lineTo(cx + r * 0.14, cy + r * 0.08);
        ctx.lineTo(cx, cy + r * 0.36);
        ctx.lineTo(cx - r * 0.14, cy + r * 0.08);
        ctx.lineTo(cx - r * 0.36, cy);
        ctx.lineTo(cx - r * 0.14, cy - r * 0.08);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.12, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 512, clipCircle: true, roughness: 0.30, metalness: 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_throne_wood) matByName.mat_throne_wood.color.set(p.wood);
        if (matByName.mat_throne_stone) matByName.mat_throne_stone.color.set(p.stone);
        if (matByName.mat_throne_velvet) matByName.mat_throne_velvet.color.set(p.velvet);
        if (matByName.mat_throne_iron) matByName.mat_throne_iron.color.set(p.iron);
        if (matByName.mat_throne_gold) matByName.mat_throne_gold.color.set(p.gold);
        if (matByName.mat_throne_wax) matByName.mat_throne_wax.color.set(p.wax);
        if (matByName.mat_throne_glow) {
            matByName.mat_throne_glow.color.set(g);
            setDayEmissive(matByName.mat_throne_glow, g, 0.22);
            setNightEmissive(matByName.mat_throne_glow, g, 1.55);
        }
        if (matByName.mat_throne_crest_decal) {
            setDayEmissive(matByName.mat_throne_crest_decal, g, 0.06);
            setNightEmissive(matByName.mat_throne_crest_decal, g, 0.42);
        }
    });

    // 1. Stepped Stone Dais Plinth
    const plinthBase = markNamedPart(makeMesh('throne_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, L.smooth)), matStone));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    const plinthStep = markNamedPart(makeMesh('throne_plinth_step', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.10 * S, L.stepH, L.plinthD - 0.10 * S, 0.016 * S, 2, L.smooth)), matStone));
    plinthStep.position.set(0, L.plinthH + L.stepH * 0.5 - 0.004 * S, -0.01 * S);
    const plinthTopY = L.plinthH + L.stepH - 0.004 * S;
    animGroup.add(plinthBase, plinthStep);

    // 2. Four Turned Gothic Legs & Stretcher Rails
    const legH = L.seatDeckY - plinthTopY + 0.02 * S;
    const legGeo = makeLatheProfile([
        [0, 0], [L.rLeg * 1.18, 0], [L.rLeg * 1.24, 0.03 * S],
        [L.rLeg * 0.85, 0.07 * S], [L.rLeg * 1.05, legH * 0.45],
        [L.rLeg * 0.80, legH * 0.72], [L.rLeg * 1.12, legH], [0, legH]
    ], 10);
    const collarGeo = makeLatheProfile([
        [0, 0], [L.rLeg * 1.26, 0], [L.rLeg * 1.32, 0.028 * S], [L.rLeg * 1.12, 0.044 * S], [0, 0.044 * S]
    ], 10);
    const legX = L.seatW * 0.5 - 0.055 * S;
    const legZf = L.seatD * 0.5 - 0.055 * S;
    const legZb = L.backZ;
    for (const sx of [-1, 1]) {
        const stag = sx > 0 ? 'l' : 'r';
        for (const [zPos, ztag] of [[legZf, 'f'], [legZb, 'b']]) {
            const leg = markNamedPart(makeMesh(`throne_leg_${stag}_${ztag}`, legGeo, matWood));
            leg.position.set(sx * legX, plinthTopY - 0.012 * S, zPos);
            const col = makeMesh(`throne_leg_collar_${stag}_${ztag}`, collarGeo, matGold);
            col.position.set(sx * legX, plinthTopY - 0.008 * S, zPos);
            animGroup.add(leg, col);
        }
        makeStrutBetween(`throne_stretcher_${stag}`, [sx * legX, plinthTopY + 0.075 * S, legZb], [sx * legX, plinthTopY + 0.075 * S, legZf], 0.020 * S, matIron, { parent: animGroup, embed: 0.018 * S });
    }
    makeStrutBetween('throne_stretcher_back', [-legX, plinthTopY + 0.075 * S, legZb], [legX, plinthTopY + 0.075 * S, legZb], 0.022 * S, matIron, { parent: animGroup, embed: 0.018 * S });
    legGeo.dispose();
    collarGeo.dispose();

    // 3. Seat Apron Box & Recessed Rear Panel
    const apronY = L.seatDeckY - L.apronH * 0.5;
    const seatDeck = markNamedPart(makeMesh('throne_seat_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW + 0.04 * S, 0.048 * S, L.seatD + 0.03 * S, 0.014 * S, 2, L.smooth)), matWood));
    seatDeck.position.set(0, L.seatDeckY - 0.012 * S, 0.01 * S);
    const apronBack = markNamedPart(makeMesh('throne_apron_back', makeRecessedPanel(L.seatW - 0.08 * S, L.apronH, 0.042 * S, 0.026 * S, 0.018 * S, 0.006 * S), matWood));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, apronY, legZb + 0.01 * S);
    animGroup.add(seatDeck, apronBack);

    for (const sx of [-1, 1]) {
        const stag = sx > 0 ? 'l' : 'r';
        const sideApron = makeMesh(`throne_apron_side_${stag}`, makeRecessedPanel(0.044 * S, L.apronH, L.seatD - 0.12 * S, 0.024 * S, 0.016 * S, 0.006 * S, { upAxis: sx > 0 ? '+x' : '-x' }), matWood);
        sideApron.position.set(sx * legX, apronY, 0.01 * S);
        const cornerBracket = makeMesh(`throne_front_bracket_${stag}`, makeRoundedBox(0.055 * S, L.apronH + 0.01 * S, 0.055 * S, 0.008 * S, 1, 2.5), matIron);
        cornerBracket.position.set(sx * legX, apronY, legZf);
        animGroup.add(sideApron, cornerBracket);
    }

    // 4. Hidden Under-Seat Reliquary Drawer (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_relic_pivot', animGroup, [0, apronY - 0.006 * S, legZf], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('throne_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerVelvet = makeMesh('throne_drawer_velvet', makeRoundedBox(L.drawerW - 0.056 * S, 0.014 * S, L.drawerD - 0.056 * S, 0.004 * S, 1, 2.5), matVelvet);
    drawerVelvet.position.set(0, -L.drawerH * 0.28, -L.drawerD * 0.5);
    const drawerFront = makeMesh('throne_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.026 * S, L.drawerH + 0.018 * S, 0.028 * S, 0.008 * S, 2, L.smooth)), matWood);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPlate = makeMesh('throne_drawer_plate', makeRoundedBox(0.11 * S, 0.052 * S, 0.012 * S, 0.004 * S, 1, 2.5), matIron);
    drawerPlate.position.set(0, 0, 0.026 * S);
    const drawerPull = makeMesh('throne_drawer_pull', new THREE.TorusGeometry(0.026 * S, 0.0065 * S, 8, 14), matGold);
    drawerPull.position.set(0, -0.006 * S, 0.036 * S);
    drawerOff.add(drawerBox, drawerVelvet, drawerFront, drawerPlate, drawerPull);

    // 5. Plush Royal Velvet Seat Cushion
    const seatCushion = markNamedPart(makeMesh('throne_seat_cushion', makeRoundedBox(L.seatW - 0.05 * S, L.seatCushionH, L.seatD - 0.06 * S, 0.038 * S, 3, 2.2), matVelvet));
    seatCushion.position.set(0, L.seatDeckY + L.seatCushionH * 0.5 - 0.004 * S, 0.02 * S);
    const seatPiping = makeMesh('throne_seat_piping', makeRoundedBox(L.seatW - 0.036 * S, 0.018 * S, L.seatD - 0.046 * S, 0.008 * S, 2, 2.4), matGold);
    seatPiping.position.set(0, L.seatDeckY + 0.014 * S, 0.02 * S);
    animGroup.add(seatCushion, seatPiping);

    // 6. Sculpted Gothic Armrests & Pierced Side Braces
    const armPostH = L.armH - L.seatDeckY;
    const armPostGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.042 * S, 0.04 * S], [0.026 * S, armPostH * 0.45],
        [0.036 * S, armPostH * 0.78], [0.040 * S, armPostH], [0, armPostH]
    ], 10);
    const finialGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.050 * S, 0.028 * S], [0.032 * S, 0.065 * S], [0, 0.088 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        const stag = sx > 0 ? 'l' : 'r';
        const ax = sx * (L.seatW * 0.5 - 0.03 * S);
        const post = markNamedPart(makeMesh(`throne_arm_post_${stag}`, armPostGeo, matWood));
        post.position.set(ax, L.seatDeckY - 0.008 * S, legZf - 0.01 * S);
        const armRail = markNamedPart(makeMesh(`throne_arm_rail_${stag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.armW, 0.058 * S, L.seatD + 0.04 * S, 0.018 * S, 2, L.smooth)), matWood));
        armRail.position.set(ax, L.armH, 0.02 * S);
        const armPad = makeMesh(`throne_arm_pad_${stag}`, makeRoundedBox(L.armW * 0.76, 0.028 * S, L.seatD * 0.68, 0.012 * S, 2, 2.2), matVelvet);
        armPad.position.set(ax, L.armH + 0.032 * S, -0.02 * S);
        const armFinial = makeMesh(`throne_arm_finial_${stag}`, finialGeo, matGold);
        armFinial.position.set(ax, L.armH + 0.015 * S, legZf + 0.02 * S);
        armFinial.rotation.x = Math.PI * 0.35;
        animGroup.add(post, armRail, armPad, armFinial);

        makeStrutBetween(`throne_arm_brace_a_${stag}`, [ax, L.seatDeckY + 0.02 * S, legZb + 0.04 * S], [ax, L.armH - 0.02 * S, legZf - 0.04 * S], 0.014 * S, matIron, { parent: animGroup, embed: 0.014 * S });
        makeStrutBetween(`throne_arm_brace_b_${stag}`, [ax, L.seatDeckY + 0.02 * S, legZf - 0.04 * S], [ax, L.armH - 0.02 * S, legZb + 0.04 * S], 0.014 * S, matIron, { parent: animGroup, embed: 0.014 * S });
    }
    armPostGeo.dispose();
    finialGeo.dispose();

    // 7. Towering Pointed Gothic Arch Backrest, Stiles & Spires
    const stileBotY = L.seatDeckY - 0.04 * S;
    const stileTopY = L.backH - 0.36 * S;
    const stileH = stileTopY - stileBotY;
    const stileX = L.seatW * 0.5 - 0.03 * S;
    const spireGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.056 * S, 0.04 * S], [0.036 * S, 0.14 * S],
        [0.042 * S, 0.18 * S], [0.018 * S, 0.30 * S], [0, 0.38 * S]
    ], 8);
    for (const sx of [-1, 1]) {
        const stag = sx > 0 ? 'l' : 'r';
        const stile = markNamedPart(makeMesh(`throne_stile_${stag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.stileW, stileH, L.backThick + 0.024 * S, 0.018 * S, 2, L.smooth)), matWood));
        stile.position.set(sx * stileX, stileBotY + stileH * 0.5, L.backZ);
        const spire = markNamedPart(makeMesh(`throne_spire_${stag}`, spireGeo, matStone));
        spire.position.set(sx * stileX, stileTopY - 0.01 * S, L.backZ);
        const band = makeMesh(`throne_stile_band_${stag}`, makeRoundedBox(L.stileW + 0.016 * S, 0.042 * S, L.backThick + 0.038 * S, 0.008 * S, 1, 2.5), matIron);
        band.position.set(sx * stileX, stileTopY - 0.08 * S, L.backZ);
        animGroup.add(stile, spire, band);
    }
    spireGeo.dispose();

    // Pointed Gothic Ogee Arch Crown (Extruded along Z)
    const archHalfW = stileX + 0.02 * S;
    const archBaseY = stileTopY - 0.24 * S;
    const archPeakY = L.backH - 0.12 * S;
    const archPts = [
        [-archHalfW, 0],
        [-archHalfW, 0.16 * S],
        [-archHalfW * 0.72, (archPeakY - archBaseY) * 0.62],
        [-archHalfW * 0.30, (archPeakY - archBaseY) * 0.88],
        [0, archPeakY - archBaseY],
        [archHalfW * 0.30, (archPeakY - archBaseY) * 0.88],
        [archHalfW * 0.72, (archPeakY - archBaseY) * 0.62],
        [archHalfW, 0.16 * S],
        [archHalfW, 0]
    ];
    const archMesh = markNamedPart(makeMesh('throne_arch_crown', bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.backThick, 0.016 * S, { axis: 'z', bevelSegments: 2 })), matStone));
    archMesh.position.set(0, archBaseY, L.backZ);
    animGroup.add(archMesh);

    // Central Crown Spire & Flanking Crockets
    const crownSpireGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.042 * S, 0.06 * S], [0.022 * S, 0.16 * S], [0, 0.24 * S]
    ], 8);
    const crownSpire = markNamedPart(makeMesh('throne_crown_spire', crownSpireGeo, matGold));
    crownSpire.position.set(0, archPeakY - 0.02 * S, L.backZ);
    animGroup.add(crownSpire);
    crownSpireGeo.dispose();

    const crocketGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.016 * S, 0.07 * S], [0, 0.11 * S]], 8);
    for (const sx of [-1, 1]) {
        const stag = sx > 0 ? 'l' : 'r';
        const crocket = makeMesh(`throne_crocket_${stag}`, crocketGeo, matGold);
        crocket.position.set(sx * archHalfW * 0.48, archBaseY + (archPeakY - archBaseY) * 0.74, L.backZ);
        crocket.rotation.z = -sx * 0.42;
        animGroup.add(crocket);
    }
    crocketGeo.dispose();

    // Front Recessed Backrest Panel + Velvet Tufted Cushion
    const panelW = L.seatW - L.stileW - 0.03 * S;
    const panelH = stileTopY - L.seatDeckY - 0.06 * S;
    const panelCenterY = L.seatDeckY + panelH * 0.5 + 0.02 * S;
    const frontPanel = markNamedPart(makeMesh('throne_back_panel_front', makeRecessedPanel(panelW, panelH, L.backThick, 0.045 * S, 0.028 * S, 0.008 * S, { upAxis: '+z' }), matWood));
    frontPanel.position.set(0, panelCenterY, L.backZ);
    const backCushion = markNamedPart(makeMesh('throne_back_cushion', makeRoundedBox(panelW - 0.10 * S, panelH - 0.10 * S, 0.052 * S, 0.024 * S, 3, 2.2), matVelvet));
    backCushion.position.set(0, panelCenterY, L.backZ + L.backThick * 0.5 - 0.004 * S);
    animGroup.add(frontPanel, backCushion);

    const studGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (const row of [-0.24, 0.0, 0.24]) {
        for (const col of [-0.16, 0.16]) {
            const stud = makeMesh(`throne_tuft_stud_${row > 0 ? 't' : row < 0 ? 'b' : 'm'}_${col > 0 ? 'l' : 'r'}`, studGeo, matGold);
            stud.position.set(col * S, panelCenterY + row * panelH, L.backZ + L.backThick * 0.5 + 0.020 * S);
            animGroup.add(stud);
        }
    }
    studGeo.dispose();

    // Rear Architectural Wainscoting & Wrought-Iron Straps (Back 3/4 Polish)
    const rearWainscot = markNamedPart(makeMesh('throne_rear_wainscot', makeRecessedPanel(panelW - 0.04 * S, panelH - 0.06 * S, 0.034 * S, 0.038 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' }), matStone));
    rearWainscot.position.set(0, panelCenterY, L.backZ - L.backThick * 0.5 - 0.010 * S);
    animGroup.add(rearWainscot);
    makeStrutBetween('throne_rear_strap_a', [-panelW * 0.42, panelCenterY - panelH * 0.36, L.backZ - L.backThick * 0.5 - 0.016 * S], [panelW * 0.42, panelCenterY + panelH * 0.36, L.backZ - L.backThick * 0.5 - 0.016 * S], 0.014 * S, matIron, { parent: animGroup, embed: 0.010 * S });
    makeStrutBetween('throne_rear_strap_b', [panelW * 0.42, panelCenterY - panelH * 0.36, L.backZ - L.backThick * 0.5 - 0.016 * S], [-panelW * 0.42, panelCenterY + panelH * 0.36, L.backZ - L.backThick * 0.5 - 0.016 * S], 0.014 * S, matIron, { parent: animGroup, embed: 0.010 * S });

    // 8. Circular Gothic Rose-Window Medallion & 512px Heraldry Decal
    const medY = archBaseY + (archPeakY - archBaseY) * 0.38;
    const medGeo = makeLatheProfile([
        [0, 0], [L.rMedallion * 1.06, 0], [L.rMedallion * 1.08, 0.018 * S],
        [L.rMedallion * 0.96, 0.032 * S], [0, 0.032 * S]
    ], 20);
    const medallion = markNamedPart(makeMesh('throne_rose_medallion', medGeo, matGold));
    medallion.rotation.x = Math.PI * 0.5;
    medallion.position.set(0, medY, L.backZ + L.backThick * 0.5 - 0.004 * S);
    animGroup.add(medallion);
    medGeo.dispose();

    const decalDiam = L.rMedallion * 1.72;
    mountSurfaceDecal('throne_crest_decal', medallion, matCrestDecal, [decalDiam, decalDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S
    });

    const crownGem = markNamedPart(makeMesh('throne_crest_gem', new THREE.OctahedronGeometry(0.030 * S, 1), matGlow));
    crownGem.scale.set(0.85, 1.35, 0.65);
    crownGem.position.set(0, archPeakY - 0.14 * S, L.backZ + L.backThick * 0.5 + 0.012 * S);
    animGroup.add(crownGem);

    // 9. Optional Wrought-Iron Shoulder Candelabra (Structure Knob)
    if (hasCandelabra) {
        const panGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.056 * S, 0.026 * S], [0.048 * S, 0.032 * S], [0, 0.016 * S]
        ], 12);
        const candleGeo = makeLatheProfile([
            [0, 0], [L.rCandle, 0], [L.rCandle * 0.96, 0.11 * S], [L.rCandle * 0.84, 0.13 * S], [0, 0.13 * S]
        ], 10);
        const flameGeo = makeLatheProfile([
            [0, 0], [0.011 * S, 0.012 * S], [0.014 * S, 0.028 * S], [0.007 * S, 0.050 * S], [0, 0.068 * S]
        ], 8);
        const sconceY = stileTopY - 0.16 * S;
        for (const sx of [-1, 1]) {
            const stag = sx > 0 ? 'l' : 'r';
            const sxStart = sx * (stileX + 0.02 * S);
            const sxEnd = sx * (stileX + 0.20 * S);
            const bracketGeo = makeTaperedTube([
                [sxStart, sconceY - 0.06 * S, L.backZ],
                [sxStart + sx * 0.08 * S, sconceY - 0.11 * S, L.backZ + 0.03 * S],
                [sxEnd, sconceY - 0.03 * S, L.backZ + 0.06 * S],
                [sxEnd, sconceY + 0.02 * S, L.backZ + 0.06 * S]
            ], [0.014 * S, 0.012 * S, 0.010 * S, 0.011 * S], 12, 8);
            const bracket = markNamedPart(makeMesh(`throne_sconce_arm_${stag}`, bracketGeo, matIron));
            const pan = makeMesh(`throne_sconce_pan_${stag}`, panGeo, matGold);
            pan.position.set(sxEnd, sconceY + 0.014 * S, L.backZ + 0.06 * S);
            const candle = markNamedPart(makeMesh(`throne_candle_${stag}`, candleGeo, matWax));
            candle.position.set(sxEnd, sconceY + 0.028 * S, L.backZ + 0.06 * S);
            candle.rotation.z = (rand() - 0.5) * 0.06;
            const flame = makeMesh(`throne_flame_${stag}`, flameGeo, matGlow, false);
            flame.position.set(sxEnd, sconceY + 0.156 * S, L.backZ + 0.06 * S);
            animGroup.add(bracket, pan, candle, flame);
        }
        panGeo.dispose();
        candleGeo.dispose();
        flameGeo.dispose();
    }

    // 10. Hardware Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatY, 0.04 * S], [0, 0, 0], {
        accepts: ['character_driver', 'character_rider', 'prop_small']
    });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'tome']
    });
    addSocket('top_stack', animGroup, [0, L.backH, L.backZ], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });

    addCollider({
        name: 'col_throne_seat',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.armH * 0.52, 0.01 * S],
        halfExtents: [L.plinthW * 0.5, L.armH * 0.52, L.plinthD * 0.5],
        layer: 'prop'
    });
    addCollider({
        name: 'col_throne_backrest',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.backH * 0.5, L.backZ],
        halfExtents: [L.seatW * 0.52, L.backH * 0.5, L.backThick * 0.85],
        layer: 'prop'
    });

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