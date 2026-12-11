// Asset: tv_console_stand | Pack: interior | OpenPoly3D V1.0 Recipe
// Mid-century modern TV console stand with slatted hinged doors, prismatic media drawer, rear cable management, and optional media set.
export const meta = {
    id: 'tv_console_stand',
    name: 'Mid-Century TV Console Stand',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['media_console', 'openable_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['tv_stand', 'console', 'furniture', 'interior', 'living_room', 'wood', 'media', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'nordic_oak', 'matte_charcoal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.68, min: 1.38, max: 1.98, step: 0.15 },
        hasMediaSet: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Living Room', values: { colorway: 'walnut_brass', accentColor: '', widthSpan: 1.68, hasMediaSet: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Console', values: { colorway: 'nordic_oak', accentColor: '', widthSpan: 1.38, hasMediaSet: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Open Studio', values: { colorway: 'matte_charcoal', accentColor: '', widthSpan: 1.98, hasMediaSet: true, openAmount: 0.7, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Movie Night Bias Glow', values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', widthSpan: 1.68, hasMediaSet: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Minimal Oak Credenza', values: { colorway: 'nordic_oak', accentColor: '#00E5FF', widthSpan: 1.83, hasMediaSet: false, openAmount: 0.3, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['midcentury_lounge_sofa', 'artisan_coffee_table', 'vinyl_floor_lamp', 'hi_fi_turntable_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'nordic_oak', 'matte_charcoal'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.38, 1.98, 1.68);
    const hasMediaSet = options.hasMediaSet !== undefined ? Boolean(options.hasMediaSet) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasMediaSet, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_brass: { wood: '#8B5A32', darkWood: '#5A381D', brass: '#D4A24C', steel: '#363C45', fabric: '#4B525C', ceramic: '#F2E8D5', bookA: '#C93B4B', bookB: '#2F6FD6', leaf: '#4D9454', glow: '#FF9E2C' },
        nordic_oak: { wood: '#D6B68B', darkWood: '#A7845A', brass: '#C8A458', steel: '#4D5560', fabric: '#6D7682', ceramic: '#FFF6E5', bookA: '#3B8C5A', bookB: '#D48A3B', leaf: '#56A846', glow: '#FFE599' },
        matte_charcoal: { wood: '#3D434D', darkWood: '#272C34', brass: '#C5CED8', steel: '#20242B', fabric: '#2E343D', ceramic: '#E3E8EE', bookA: '#D9534F', bookB: '#00A8C6', leaf: '#3B8C5A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const consoleW = widthSpan * S;
    const consoleD = 0.46 * S;
    const legH = 0.19 * S;
    const botThick = 0.030 * S;
    const topThick = 0.036 * S;
    const bodyH = 0.37 * S;
    const consoleH = legH + botThick + bodyH + topThick;
    const bodyBotY = legH + botThick;
    const bodyTopY = bodyBotY + bodyH;
    const bodyMidY = bodyBotY + bodyH * 0.5;
    const sideWallT = 0.028 * S;
    const innerW = consoleW - sideWallT * 2;
    const centerBayW = innerW * 0.36;
    const sideBayW = (innerW - centerBayW - sideWallT * 2) * 0.5;
    const shelfThick = 0.022 * S;
    const centerShelfY = bodyBotY + bodyH * 0.48;
    const drawerH = (centerShelfY - shelfThick * 0.5 - bodyBotY) - 0.016 * S;
    const drawerW = centerBayW - 0.018 * S;
    const drawerD = consoleD - 0.075 * S;

    const L = strictLayout({
        S, consoleW, consoleD, legH, botThick, topThick, bodyH, consoleH,
        bodyBotY, bodyTopY, bodyMidY, sideWallT, innerW, centerBayW, sideBayW,
        shelfThick, centerShelfY,
        shelfTopY: centerShelfY + shelfThick * 0.5,
        drawerH, drawerW, drawerD,
        drawerStroke: 0.24 * S,
        doorW: sideBayW + 0.008 * S,
        doorH: bodyH - 0.014 * S,
        doorT: 0.022 * S,
        doorMaxDeg: 105,
        smooth: roleProfile.smoothness || 2.4
    });

    const matWood = makeMat('mat_console_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood', weathering: 'subtle' });
    const matDarkWood = makeMat('mat_console_darkwood', 'secondary_trim', { color: pal.darkWood, roughness: 0.78, metalness: 0.02, microKind: 'wood' });
    const matBrass = makeMat('mat_console_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_console_steel', 'metal_hardware', { color: pal.steel, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
    const matFabric = makeMat('mat_console_fabric', 'cloth_accent', { color: pal.fabric, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matCeramic = makeMat('mat_console_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.42, metalness: 0.04 });
    const matBookA = makeMat('mat_console_book_a', 'cloth_accent', { color: pal.bookA, roughness: 0.76, metalness: 0.02, microKind: 'cloth' });
    const matBookB = makeMat('mat_console_book_b', 'cloth_accent', { color: pal.bookB, roughness: 0.76, metalness: 0.02, microKind: 'cloth' });
    const matLeaf = makeMat('mat_console_leaf', 'organic_skin', { color: pal.leaf, roughness: 0.62, metalness: 0.02 });
    const matGlow = makeMat('mat_console_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matReceiverUi = makeCanvasDecal('mat_receiver_oled', (ctx, w, h) => {
        ctx.fillStyle = '#0D131A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#253545';
        ctx.lineWidth = 4;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('HDMI 1 · 4K HDR', 22, h * 0.38, w * 0.62);
        ctx.fillStyle = '#9BC2D8';
        ctx.font = '20px monospace';
        ctx.fillText('DOLBY ATMOS · -24.5 dB', 22, h * 0.72, w * 0.62);
        for (let i = 0; i < 8; i++) {
            const barH = 14 + ((i * 11) % 34);
            ctx.fillStyle = i < 6 ? glowHex : '#FF5A5F';
            ctx.fillRect(w - 132 + i * 14, h * 0.78 - barH, 9, barH);
        }
    }, {
        width: 512, height: 128, transparent: false, roughness: 0.16, metalness: 0.08,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.35,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_console_wood) matByName.mat_console_wood.color.set(p.wood);
        if (matByName.mat_console_darkwood) matByName.mat_console_darkwood.color.set(p.darkWood);
        if (matByName.mat_console_brass) matByName.mat_console_brass.color.set(p.brass);
        if (matByName.mat_console_steel) matByName.mat_console_steel.color.set(p.steel);
        if (matByName.mat_console_fabric) matByName.mat_console_fabric.color.set(p.fabric);
        if (matByName.mat_console_ceramic) matByName.mat_console_ceramic.color.set(p.ceramic);
        if (matByName.mat_console_book_a) matByName.mat_console_book_a.color.set(p.bookA);
        if (matByName.mat_console_book_b) matByName.mat_console_book_b.color.set(p.bookB);
        if (matByName.mat_console_glow) {
            matByName.mat_console_glow.color.set(g);
            setDayEmissive(matByName.mat_console_glow, g, 0.18);
            setNightEmissive(matByName.mat_console_glow, g, 1.45);
        }
    });

    // 1. Primary Carcass: Top Slab, Bottom Plinth Deck & Continuous Underframe
    const topSlab = markNamedPart(makeMesh('console_top_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW, L.topThick, L.consoleD, 0.012 * S, 2, L.smooth)), matWood));
    topSlab.position.set(0, L.bodyTopY + L.topThick * 0.5, 0);
    animGroup.add(topSlab);

    const botDeck = markNamedPart(makeMesh('console_bottom_deck', makeRoundedBox(L.consoleW - 0.016 * S, L.botThick, L.consoleD - 0.014 * S, 0.009 * S, 2, L.smooth), matWood));
    botDeck.position.set(0, L.legH + L.botThick * 0.5, 0);
    animGroup.add(botDeck);

    const biasStrip = makeMesh('console_bias_led', makeRoundedBox(L.consoleW * 0.74, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5), matGlow, false);
    biasStrip.position.set(0, L.bodyTopY - 0.004 * S, -L.consoleD * 0.5 + 0.010 * S);
    animGroup.add(biasStrip);

    // Undercarriage stretcher frame (guarantees continuous contact for all 5 floor legs)
    const railY = L.legH - 0.014 * S;
    const legSpanX = L.consoleW * 0.5 - 0.13 * S;
    const legSpanZ = L.consoleD * 0.5 - 0.08 * S;
    for (const sz of [-1, 1]) {
        const rail = makeMesh(`console_under_rail_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(legSpanX * 2 + 0.05 * S, 0.032 * S, 0.030 * S, 0.007 * S, 1, 2.5), matDarkWood);
        rail.position.set(0, railY, sz * legSpanZ);
        animGroup.add(rail);
    }
    for (const sx of [-1, 0, 1]) {
        const cross = makeMesh(`console_under_cross_${sx === 0 ? 'c' : sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, 0.030 * S, legSpanZ * 2 + 0.04 * S, 0.007 * S, 1, 2.5), matDarkWood);
        cross.position.set(sx * legSpanX, railY, 0);
        animGroup.add(cross);
    }

    // 4 Splayed Turned Legs + Brass Ferrules + 1 Center Stabilizer Leg
    const legGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.019 * S, 0.045 * S], [0.028 * S, L.legH + 0.016 * S], [0, L.legH + 0.016 * S]], 10);
    const ferGeo = makeLatheProfile([[0, 0], [0.0165 * S, 0], [0.021 * S, 0.052 * S], [0, 0.052 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`console_leg_${tag}`, legGeo, matWood));
            leg.position.set(sx * (legSpanX + 0.014 * S), 0, sz * (legSpanZ + 0.010 * S));
            leg.rotation.set(sz * 0.09, 0, -sx * 0.11);
            const fer = makeMesh(`console_ferrule_${tag}`, ferGeo, matBrass);
            fer.position.copy(leg.position);
            fer.rotation.copy(leg.rotation);
            animGroup.add(leg, fer);
        }
    }
    const centerLeg = markNamedPart(makeMesh('console_leg_center', legGeo, matDarkWood));
    centerLeg.position.set(0, 0, 0);
    const centerFer = makeMesh('console_ferrule_center', ferGeo, matBrass);
    centerFer.position.set(0, 0, 0);
    animGroup.add(centerLeg, centerFer);
    legGeo.dispose();
    ferGeo.dispose();

    // 2. Side Walls, Internal Dividers & True Recessed 3-Bay Cavities
    const carcaseD = L.consoleD - 0.030 * S;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const outerWall = markNamedPart(makeMesh(`console_side_wall_${tag}`, makeRoundedBox(L.sideWallT, L.bodyH + 0.012 * S, carcaseD, 0.008 * S, 2, L.smooth), matWood));
        outerWall.position.set(sx * (L.consoleW * 0.5 - L.sideWallT * 0.5 - 0.008 * S), L.bodyMidY, -0.004 * S);
        const innerDiv = makeMesh(`console_divider_${tag}`, makeRoundedBox(L.sideWallT, L.bodyH + 0.010 * S, carcaseD - 0.016 * S, 0.006 * S, 1, 2.5), matDarkWood);
        innerDiv.position.set(sx * (L.centerBayW * 0.5 + L.sideWallT * 0.5), L.bodyMidY, -0.006 * S);
        animGroup.add(outerWall, innerDiv);

        // True recessed cabinet cavity behind each side door (zero blind sealed door)
        const bayX = sx * (L.centerBayW * 0.5 + L.sideWallT + L.sideBayW * 0.5);
        const bayCavity = makeMesh(`console_cabinet_cavity_${tag}`, makeRecessedPanel(L.sideBayW, L.bodyH - 0.008 * S, carcaseD - 0.032 * S, 0.016 * S, carcaseD - 0.068 * S, 0.005 * S, { upAxis: '+z' }), matDarkWood);
        bayCavity.position.set(bayX, L.bodyMidY, -0.014 * S);
        const innerShelf = makeMesh(`console_side_shelf_${tag}`, makeRoundedBox(L.sideBayW - 0.024 * S, L.shelfThick, carcaseD - 0.09 * S, 0.005 * S, 1, 2.5), matWood);
        innerShelf.position.set(bayX, L.bodyMidY, -0.028 * S);
        animGroup.add(bayCavity, innerShelf);
    }

    // Center open media bay cavity + middle shelf
    const centerCavity = markNamedPart(makeMesh('console_center_bay', makeRecessedPanel(L.centerBayW, L.bodyH - 0.008 * S, carcaseD - 0.032 * S, 0.014 * S, carcaseD - 0.068 * S, 0.005 * S, { upAxis: '+z' }), matDarkWood));
    centerCavity.position.set(0, L.bodyMidY, -0.014 * S);
    const centerShelf = markNamedPart(makeMesh('console_center_shelf', makeRoundedBox(L.centerBayW - 0.010 * S, L.shelfThick, carcaseD - 0.05 * S, 0.006 * S, 1, 2.5), matWood));
    centerShelf.position.set(0, L.centerShelfY, -0.010 * S);
    animGroup.add(centerCavity, centerShelf);

    // 3. Back 3/4 Service Panel, Louvered Vents, Brass Cable Grommets & Steel Cable Trough
    const rearPanel = markNamedPart(makeMesh('console_rear_panel', makeRecessedPanel(L.consoleW - 0.07 * S, L.bodyH - 0.03 * S, 0.026 * S, 0.024 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }), matDarkWood));
    rearPanel.position.set(0, L.bodyMidY, -L.consoleD * 0.5 + 0.022 * S);
    animGroup.add(rearPanel);

    const rGrommet = 0.026 * S;
    const grommetGeo = makeLatheProfile([[0, 0], [rGrommet, 0], [rGrommet, 0.012 * S], [rGrommet * 0.65, 0.012 * S], [rGrommet * 0.65, 0.004 * S], [0, 0.004 * S]], 12);
    for (const gx of [-L.centerBayW * 0.5 - L.sideWallT - L.sideBayW * 0.5, 0, L.centerBayW * 0.5 + L.sideWallT + L.sideBayW * 0.5]) {
        const grom = makeMesh(`console_cable_grommet_${gx === 0 ? 'c' : gx > 0 ? 'l' : 'r'}`, grommetGeo, matBrass);
        grom.rotation.x = -Math.PI * 0.5;
        grom.position.set(gx, L.bodyMidY + 0.06 * S, -L.consoleD * 0.5 + 0.010 * S);
        animGroup.add(grom);
    }
    grommetGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const vent = makeMesh(`console_rear_vent_${i}`, makeRoundedBox(L.centerBayW * 0.64, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5), matSteel);
        vent.position.set(0, L.bodyBotY + 0.07 * S + i * 0.026 * S, -L.consoleD * 0.5 + 0.010 * S);
        animGroup.add(vent);
    }

    const rearTrough = markNamedPart(makeMesh('console_rear_cable_tray', makeRecessedPanel(L.consoleW * 0.48, 0.062 * S, 0.070 * S, 0.010 * S, 0.048 * S, 0.004 * S, { upAxis: '+y' }), matSteel));
    rearTrough.position.set(0, L.legH - 0.024 * S, -L.consoleD * 0.5 + 0.068 * S);
    animGroup.add(rearTrough);

    // 4. Articulated Left & Right Slatted Cabinet Doors (Zeroed Pivots + Offset Groups)
    const doorOpenRad = openAmount * (L.doorMaxDeg * Math.PI / 180) * 0.85;
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeX = sgn * (L.consoleW * 0.5 - L.sideWallT - 0.006 * S);
        const hingeZ = L.consoleD * 0.5 - 0.018 * S;
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, L.bodyMidY, hingeZ], {
            role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: sgn > 0 ? [0, L.doorMaxDeg] : [-L.doorMaxDeg, 0] },
            defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, sgn * doorOpenRad, 0] });

        const doorPanel = markNamedPart(makeMesh(`console_door_panel_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorT, 0.007 * S, 2, L.smooth)), matWood));
        doorPanel.position.set(-sgn * (L.doorW * 0.5), 0, 0);
        doorOff.add(doorPanel);

        // Fluted mid-century vertical slats on door exterior (+Z proud >= 0.008*S)
        const slatCount = 5;
        const slatSpan = L.doorW - 0.064 * S;
        for (let i = 0; i < slatCount; i++) {
            const u = slatCount > 1 ? i / (slatCount - 1) - 0.5 : 0;
            const slatX = -sgn * (L.doorW * 0.5) + u * slatSpan;
            const slat = makeMesh(`console_door_slat_${tag}_${i}`, makeRoundedBox(0.020 * S, L.doorH - 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.5), matDarkWood);
            slat.position.set(slatX, 0, L.doorT * 0.5 + 0.005 * S);
            doorOff.add(slat);
        }

        // Brass vertical door handle pull + upper/lower barrel hinges
        const pull = makeMesh(`console_door_pull_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.115 * S, 0.022 * S, 0.005 * S, 1, 2.6)), matBrass);
        pull.position.set(-sgn * (L.doorW - 0.026 * S), 0, L.doorT * 0.5 + 0.014 * S);
        doorOff.add(pull);

        for (const hy of [-L.doorH * 0.32, L.doorH * 0.32]) {
            const hingePin = makeMesh(`console_hinge_${tag}_${hy > 0 ? 'top' : 'bot'}`, makeRoundedBox(0.014 * S, 0.036 * S, 0.016 * S, 0.004 * S, 1, 2.5), matBrass);
            hingePin.position.set(-sgn * 0.004 * S, hy, -0.002 * S);
            doorOff.add(hingePin);
        }
    }

    // 5. Center Prismatic Sliding Media Drawer (True Hollow +Y Cavity)
    const drawerCenterY = L.bodyBotY + L.drawerH * 0.5 + 0.008 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_center_pivot', animGroup, [0, drawerCenterY, L.consoleD * 0.5 - 0.020 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_center_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh('console_drawer_box', makeRecessedPanel(L.drawerW - 0.016 * S, L.drawerH - 0.010 * S, L.drawerD, 0.018 * S, (L.drawerH - 0.010 * S) * 0.78, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, -0.003 * S, -L.drawerD * 0.5 - 0.006 * S);
    const drawerFront = makeMesh('console_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW, L.drawerH, 0.022 * S, 0.007 * S, 2, L.smooth)), matWood);
    drawerFront.position.set(0, 0, 0.002 * S);
    const drawerPull = makeMesh('console_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.6)), matBrass);
    drawerPull.position.set(0, 0, 0.020 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // 6. Optional Media Set Props (Soundbar, AV Receiver w/ 512px OLED, Planter & Art Books)
    if (hasMediaSet) {
        // Soundbar centered near front of tabletop
        const sbW = Math.min(L.consoleW * 0.54, 0.96 * S);
        const sbH = 0.068 * S;
        const sbD = 0.098 * S;
        const soundbar = markNamedPart(makeMesh('console_soundbar', bakeConvexEdgeHighlight(makeRoundedBox(sbW, sbH, sbD, 0.016 * S, 2, 2.5)), matSteel));
        soundbar.position.set(0, L.consoleH + sbH * 0.5 - 0.002 * S, L.consoleD * 0.24);
        const sbGrille = makeMesh('console_soundbar_grille', makeRoundedBox(sbW - 0.045 * S, sbH - 0.018 * S, 0.016 * S, 0.006 * S, 1, 2.5), matFabric);
        sbGrille.position.set(0, L.consoleH + sbH * 0.5 - 0.002 * S, L.consoleD * 0.24 + sbD * 0.5 - 0.001 * S);
        const sbLed = makeMesh('console_soundbar_led', makeRoundedBox(0.028 * S, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.5), matGlow, false);
        sbLed.position.set(sbW * 0.38, L.consoleH + sbH * 0.65, L.consoleD * 0.24 + sbD * 0.5 + 0.005 * S);
        animGroup.add(soundbar, sbGrille, sbLed);

        // Hi-Fi AV Receiver inside center open bay
        const avW = L.centerBayW - 0.065 * S;
        const avH = 0.110 * S;
        const avD = L.consoleD - 0.14 * S;
        const avY = L.shelfTopY + avH * 0.5 - 0.002 * S;
        const avBody = markNamedPart(makeMesh('console_av_receiver', bakeConvexEdgeHighlight(makeRoundedBox(avW, avH, avD, 0.010 * S, 2, 2.5)), matSteel));
        avBody.position.set(0, avY, 0.006 * S);
        animGroup.add(avBody);

        mountSurfaceDecal('console_av_oled_decal', avBody, matReceiverUi, [avW * 0.58, avH * 0.52], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.004 * S]
        });

        const rKnob = 0.020 * S;
        const knobGeo = makeLatheProfile([[0, 0], [rKnob, 0], [rKnob * 0.92, 0.018 * S], [0, 0.018 * S]], 12);
        for (const ks of [-1, 1]) {
            const knob = makeMesh(`console_av_knob_${ks > 0 ? 'l' : 'r'}`, knobGeo, matBrass);
            knob.rotation.x = Math.PI * 0.5;
            knob.position.set(ks * (avW * 0.39), avY, 0.006 * S + avD * 0.5 + 0.002 * S);
            animGroup.add(knob);
        }
        knobGeo.dispose();

        // Asymmetric Left Tabletop Ceramic Succulent Planter
        const potX = L.consoleW * 0.38;
        const potZ = -L.consoleD * 0.10;
        const rPot = 0.056 * S;
        const potGeo = makeLatheProfile([[0, 0], [rPot * 0.72, 0], [rPot, 0.068 * S], [rPot * 0.92, 0.115 * S], [rPot * 0.76, 0.115 * S], [rPot * 0.72, 0.088 * S], [0, 0.088 * S]], 12);
        const pot = markNamedPart(makeMesh('console_planter_pot', potGeo, matCeramic));
        pot.position.set(potX, L.consoleH - 0.003 * S, potZ);
        animGroup.add(pot);
        potGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + 0.35;
            const leaf = makeMesh(`console_succulent_leaf_${i}`, makeSmoothBlob(0.030 * S, { scaleX: 0.85, scaleY: 1.45, scaleZ: 0.65, amp: 0.08, seed: i + 7 }), matLeaf);
            leaf.position.set(potX + Math.cos(ang) * 0.022 * S, L.consoleH + 0.118 * S, potZ + Math.sin(ang) * 0.022 * S);
            leaf.rotation.set(Math.sin(ang) * 0.32, ang, -Math.cos(ang) * 0.32);
            animGroup.add(leaf);
        }

        // Asymmetric Right Tabletop Hardcover Art Book Stack
        const bkX = -L.consoleW * 0.37;
        const bkZ = -L.consoleD * 0.08;
        const book1 = makeMesh('console_book_lower', makeRoundedBox(0.21 * S, 0.028 * S, 0.15 * S, 0.005 * S, 1, 2.5), matBookB);
        book1.position.set(bkX, L.consoleH + 0.013 * S, bkZ);
        book1.rotation.y = (rand() - 0.5) * 0.14;
        const book2 = makeMesh('console_book_upper', makeRoundedBox(0.18 * S, 0.024 * S, 0.13 * S, 0.005 * S, 1, 2.5), matBookA);
        book2.position.set(bkX + 0.006 * S, L.consoleH + 0.038 * S, bkZ - 0.004 * S);
        book2.rotation.y = 0.18 + (rand() - 0.5) * 0.10;
        animGroup.add(book1, book2);

        // Subtle rear riser strut tying soundbar power lead neatly to rear edge
        makeStrutBetween('console_soundbar_lead', [0, L.consoleH + 0.012 * S, L.consoleD * 0.24 - sbD * 0.45], [0, L.consoleH + 0.006 * S, -L.consoleD * 0.46], 0.005 * S, matSteel, { parent: animGroup, embed: 0.008 * S });
    }

    // 7. Standard Sockets & Analytical Collider
    addSocket('tabletop_center', animGroup, [0, L.consoleH, -0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [0, L.shelfTopY, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -L.drawerH * 0.14, -L.drawerD * 0.46], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_console_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}