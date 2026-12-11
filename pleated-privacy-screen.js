// Asset: pleated_privacy_screen | Pack: interior | OpenPoly3D V1.0 Recipe
// 3-panel articulated pleated acoustic privacy screen with hardwood frame, brass barrel hinges, and optional clerestory transom.
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot) | alignMode: bottom-only

export const meta = {
    id: 'pleated_privacy_screen',
    name: 'Pleated Privacy Screen',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['room_divider', 'folding_screen', 'acoustic_privacy'],
    sceneTags: ['privacy_screen', 'room_divider', 'pleated', 'furniture', 'interior', 'folding', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'linen_walnut', options: ['linen_walnut', 'sage_oak', 'charcoal_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        screenHeight: { type: 'number', group: 'proportion', default: 1.75, min: 1.45, max: 2.05, step: 0.10 },
        hasTopTransom: { type: 'boolean', group: 'structure', default: true },
        foldAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 0.9, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Linen & Walnut Divider', values: { colorway: 'linen_walnut', accentColor: '', screenHeight: 1.75, hasTopTransom: true, foldAmount: 0.35, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Low Screen', values: { colorway: 'sage_oak', accentColor: '', screenHeight: 1.45, hasTopTransom: false, foldAmount: 0.20, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Tall Studio Partition', values: { colorway: 'charcoal_brass', accentColor: '', screenHeight: 2.05, hasTopTransom: true, foldAmount: 0.55, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Warm Evening Cove', values: { colorway: 'linen_walnut', accentColor: '#FF9E2C', screenHeight: 1.85, hasTopTransom: true, foldAmount: 0.40, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Accordion', values: { colorway: 'sage_oak', accentColor: '#00E5FF', screenHeight: 1.65, hasTopTransom: false, foldAmount: 0.70, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['upholstered_lounge_chair', 'modular_bookshelf_tower', 'ceramic_floor_planter', 'arched_floor_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSubdividedSheet,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['linen_walnut', 'sage_oak', 'charcoal_brass'], 'linen_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const screenHeight = clamp(options.screenHeight, 1.45, 2.05, 1.75);
    const hasTopTransom = options.hasTopTransom !== undefined ? Boolean(options.hasTopTransom) : true;
    const foldAmount = clamp(options.foldAmount, 0.0, 0.9, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, screenHeight, hasTopTransom, foldAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        linen_walnut: { wood: '#7D512D', woodDark: '#5C3A1E', fabric: '#EFE7D6', pocket: '#C48A5A', brass: '#D4A24C', iron: '#383E47', glow: '#FF9E2C' },
        sage_oak: { wood: '#C8A474', woodDark: '#9A784B', fabric: '#8EA58E', pocket: '#5B6E5C', brass: '#C7A258', iron: '#444B54', glow: '#FFE49E' },
        charcoal_brass: { wood: '#3A404A', woodDark: '#262B33', fabric: '#5E6673', pocket: '#9C4A3E', brass: '#D8A94F', iron: '#22262D', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.linen_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalH = screenHeight * S;
    const transomH = hasTopTransom ? 0.22 * S : 0;
    const L = strictLayout({
        S,
        totalH,
        panelW: 0.56 * S,
        panelD: 0.044 * S,
        stileW: 0.046 * S,
        railH: 0.052 * S,
        legH: 0.105 * S,
        kickH: 0.34 * S,
        transomH,
        hingeGap: 0.018 * S,
        pleatAmp: 0.015 * S,
        pleatThick: 0.010 * S,
        foldRad: foldAmount * 0.96,
        rLegBot: 0.014 * S,
        rLegTop: 0.021 * S,
        rHinge: 0.010 * S,
        rFinial: 0.018 * S,
        smoothness: roleProfile.smoothness || 2.45
    });

    const frameBotY = L.legH;
    const frameTopY = L.totalH - L.transomH;
    const kickBotY = frameBotY + L.railH;
    const dadoY = kickBotY + L.kickH;
    const pleatBotY = dadoY + L.railH * 0.5;
    const pleatTopY = frameTopY - L.railH;
    const pleatH = Math.max(0.45 * S, pleatTopY - pleatBotY);
    const innerW = L.panelW - L.stileW * 2;

    const matWood = makeMat('mat_screen_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, aoMode: 'warm'
    });
    const matWoodDark = makeMat('mat_screen_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02, aoMode: 'warm'
    });
    const matFabric = makeMat('mat_screen_fabric', 'cloth_accent', {
        color: pal.fabric, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matPocket = makeMat('mat_screen_pocket', 'secondary_trim', {
        color: pal.pocket, roughness: 0.82, metalness: 0.02, microKind: 'leather', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_screen_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_screen_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGlow = makeMat('mat_screen_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_screen_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#3B2B1C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D8AE5C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F6E6BE';
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER', w * 0.5, h * 0.40, w - 44);
        ctx.fillStyle = '#D8AE5C';
        ctx.font = '600 22px sans-serif';
        ctx.fillText('ACOUSTIC STUDIO', w * 0.5, h * 0.72, w - 44);
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.linen_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_screen_wood) matByName.mat_screen_wood.color.set(p.wood);
        if (matByName.mat_screen_wood_dark) matByName.mat_screen_wood_dark.color.set(p.woodDark);
        if (matByName.mat_screen_fabric) matByName.mat_screen_fabric.color.set(p.fabric);
        if (matByName.mat_screen_pocket) matByName.mat_screen_pocket.color.set(p.pocket);
        if (matByName.mat_screen_brass) matByName.mat_screen_brass.color.set(p.brass);
        if (matByName.mat_screen_iron) matByName.mat_screen_iron.color.set(p.iron);
        if (matByName.mat_screen_glow) {
            matByName.mat_screen_glow.color.set(g);
            setDayEmissive(matByName.mat_screen_glow, g, 0.18);
            setNightEmissive(matByName.mat_screen_glow, g, 1.45);
        }
    });

    const legGeo = makeLatheProfile([
        [0, 0.008 * S], [L.rLegBot, 0.008 * S], [L.rLegBot * 1.08, 0.042 * S],
        [L.rLegTop, L.legH + 0.018 * S], [0, L.legH + 0.018 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0.008 * S], [L.rLegBot * 1.06, 0.008 * S], [L.rLegBot * 1.14, 0.044 * S], [0, 0.044 * S]
    ], 12);
    const glideGeo = makeLatheProfile([
        [0, 0], [L.rLegBot * 1.18, 0], [L.rLegBot * 1.18, 0.011 * S], [0, 0.011 * S]
    ], 10);
    const hingeBarrelGeo = makeLatheProfile([
        [0, -0.042 * S], [L.rHinge * 0.72, -0.042 * S], [L.rHinge, -0.034 * S],
        [L.rHinge, 0.034 * S], [L.rHinge * 0.72, 0.042 * S], [0, 0.042 * S]
    ], 10);
    const finialGeo = makeLatheProfile([
        [0, 0], [L.rFinial * 0.92, 0], [L.rFinial * 0.65, 0.014 * S],
        [L.rFinial * 1.05, 0.034 * S], [L.rFinial * 0.78, 0.050 * S], [0, 0.056 * S]
    ], 12);
    const pleatGeo = makeSubdividedSheet(innerW + 0.016 * S, pleatH + 0.016 * S, L.pleatThick, {
        segX: 28, segY: 4, pleatAmp: L.pleatAmp, pleatCount: 7, centered: true
    });

    const buildPanel = (tag, host, centerX) => {
        const panelGrp = makeGroup(`panel_${tag}_group`);
        panelGrp.position.set(centerX, 0, 0);
        host.add(panelGrp);

        const stileH = L.totalH - frameBotY;
        const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW, stileH, L.panelD, 0.010 * S, 2, L.smoothness));
        for (const sx of [-1, 1]) {
            const st = makeMesh(`panel_${tag}_stile_${sx > 0 ? 'l' : 'r'}`, stileGeo, matWood);
            st.position.set(sx * (L.panelW * 0.5 - L.stileW * 0.5), frameBotY + stileH * 0.5, 0);
            panelGrp.add(st);

            const lx = sx * (L.panelW * 0.5 - L.stileW * 0.62);
            const leg = makeMesh(`panel_${tag}_leg_${sx > 0 ? 'l' : 'r'}`, legGeo, matWoodDark);
            leg.position.set(lx, 0, 0);
            const fer = makeMesh(`panel_${tag}_ferrule_${sx > 0 ? 'l' : 'r'}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, 0);
            const glide = makeMesh(`panel_${tag}_glide_${sx > 0 ? 'l' : 'r'}`, glideGeo, matIron);
            glide.position.set(lx, 0, 0);
            panelGrp.add(leg, fer, glide);
        }
        stileGeo.dispose();

        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW + 0.014 * S, L.railH, L.panelD * 0.92, 0.008 * S, 2, L.smoothness));
        const botRail = makeMesh(`panel_${tag}_rail_bot`, railGeo, matWood);
        botRail.position.set(0, frameBotY + L.railH * 0.5, 0);
        const dadoRail = makeMesh(`panel_${tag}_rail_dado`, railGeo, matWood);
        dadoRail.position.set(0, dadoY, 0);
        const topRail = makeMesh(`panel_${tag}_rail_top`, railGeo, matWood);
        topRail.position.set(0, frameTopY - L.railH * 0.5, 0);
        panelGrp.add(botRail, dadoRail, topRail);
        railGeo.dispose();

        const kickCore = makeMesh(`panel_${tag}_kick_core`, makeRoundedBox(innerW + 0.010 * S, L.kickH + 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.4), matWoodDark);
        kickCore.position.set(0, kickBotY + L.kickH * 0.5, 0);
        const kickFrameGeo = makeRecessedPanel(innerW - 0.012 * S, L.kickH - 0.018 * S, 0.012 * S, 0.026 * S, 0.007 * S, 0.004 * S, { omitBack: true, face: '+z' });
        const kickFront = makeMesh(`panel_${tag}_kick_front`, kickFrameGeo, matWood);
        kickFront.position.set(0, kickBotY + L.kickH * 0.5, 0.014 * S);
        const kickBack = makeMesh(`panel_${tag}_kick_back`, kickFrameGeo, matWood);
        kickBack.rotation.y = Math.PI;
        kickBack.position.set(0, kickBotY + L.kickH * 0.5, -0.014 * S);
        panelGrp.add(kickCore, kickFront, kickBack);
        kickFrameGeo.dispose();

        const pleatMesh = markNamedPart(makeMesh(`panel_${tag}_pleated_fabric`, pleatGeo, matFabric));
        pleatMesh.position.set(0, pleatBotY + pleatH * 0.5, 0);
        panelGrp.add(pleatMesh);

        const battenGeo = makeRoundedBox(innerW + 0.012 * S, 0.024 * S, 0.014 * S, 0.004 * S, 1, 2.5);
        const rearBatten = makeMesh(`panel_${tag}_rear_batten`, battenGeo, matWoodDark);
        rearBatten.position.set(0, pleatBotY + pleatH * 0.5, -(L.pleatAmp + L.pleatThick * 0.5 + 0.006 * S));
        panelGrp.add(rearBatten);
        battenGeo.dispose();

        if (hasTopTransom) {
            const crownRail = makeMesh(`panel_${tag}_crown_rail`, bakeConvexEdgeHighlight(makeRoundedBox(L.panelW + 0.012 * S, L.railH * 0.85, L.panelD * 1.06, 0.009 * S, 2, L.smoothness)), matWood);
            crownRail.position.set(0, L.totalH - L.railH * 0.425, 0);
            panelGrp.add(crownRail);

            const slatH = L.transomH - L.railH * 0.72;
            const slatGeo = makeRoundedBox(0.018 * S, slatH + 0.014 * S, L.panelD * 0.55, 0.004 * S, 1, 2.5);
            for (let i = 0; i < 4; i++) {
                const u = (i + 0.5) / 4 - 0.5;
                const slat = makeMesh(`panel_${tag}_transom_slat_${i + 1}`, slatGeo, matWoodDark);
                slat.position.set(u * (innerW - 0.03 * S), frameTopY + slatH * 0.5 - 0.004 * S, 0);
                panelGrp.add(slat);
            }
            slatGeo.dispose();

            for (const sx of [-1, 1]) {
                const fin = makeMesh(`panel_${tag}_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
                fin.position.set(sx * (L.panelW * 0.5 - L.stileW * 0.5), L.totalH - 0.004 * S, 0);
                panelGrp.add(fin);
            }

            const coveGlow = makeMesh(`panel_${tag}_cove_led`, makeRoundedBox(innerW * 0.84, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.4), matGlow, false);
            coveGlow.position.set(0, L.totalH - L.railH * 0.88, 0.014 * S);
            panelGrp.add(coveGlow);
        } else {
            const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panelW + 0.008 * S, 0.018 * S, L.panelD * 1.04, 0.006 * S, 2, L.smoothness));
            const topCap = makeMesh(`panel_${tag}_top_cap`, capGeo, matBrass);
            topCap.position.set(0, frameTopY + 0.005 * S, 0);
            panelGrp.add(topCap);
            capGeo.dispose();
        }

        return { panelGrp, dadoRail, topRail };
    };

    const centerRes = buildPanel('center', animGroup, 0);

    const plaqueBar = makeMesh('screen_plaque_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.044 * S, 0.010 * S, 0.003 * S, 1, 2.5)), matBrass);
    plaqueBar.position.set(0, dadoY, L.panelD * 0.5 + 0.002 * S);
    animGroup.add(plaqueBar);
    mountSurfaceDecal('screen_plaque_decal', plaqueBar, matPlaque, [0.096 * S, 0.034 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const pocketBody = markNamedPart(makeMesh('screen_organizer_pocket', makeRecessedPanel(0.19 * S, 0.16 * S, 0.052 * S, 0.014 * S, 0.12 * S, 0.008 * S, { upAxis: '+y' }), matPocket));
    pocketBody.position.set(-0.11 * S, dadoY - 0.095 * S, L.panelD * 0.5 + 0.024 * S);
    const pocketStrapL = makeMesh('screen_pocket_strap_l', makeRoundedBox(0.018 * S, 0.060 * S, 0.014 * S, 0.004 * S, 1, 2.4), matBrass);
    pocketStrapL.position.set(-0.18 * S, dadoY - 0.010 * S, L.panelD * 0.5 + 0.005 * S);
    const pocketStrapR = makeMesh('screen_pocket_strap_r', makeRoundedBox(0.018 * S, 0.060 * S, 0.014 * S, 0.004 * S, 1, 2.4), matBrass);
    pocketStrapR.position.set(-0.04 * S, dadoY - 0.010 * S, L.panelD * 0.5 + 0.005 * S);
    animGroup.add(pocketBody, pocketStrapL, pocketStrapR);

    const hookPlate = makeMesh('screen_hook_plate', makeRoundedBox(0.052 * S, 0.090 * S, 0.012 * S, 0.004 * S, 1, 2.5), matBrass);
    hookPlate.position.set(0.15 * S, frameTopY - L.railH * 0.5 - 0.065 * S, L.panelD * 0.5 + 0.003 * S);
    const hookPeg = makeMesh('screen_hook_peg', makeLatheProfile([[0, 0], [0.010 * S, 0], [0.008 * S, 0.042 * S], [0.014 * S, 0.052 * S], [0, 0.056 * S]], 10), matBrass);
    hookPeg.rotation.x = Math.PI * 0.42;
    hookPeg.position.set(0.15 * S, frameTopY - L.railH * 0.5 - 0.075 * S, L.panelD * 0.5 + 0.006 * S);
    animGroup.add(hookPlate, hookPeg);

    const hingeYs = [frameBotY + 0.20 * S, dadoY + 0.28 * S, frameTopY - 0.22 * S];
    const hingeLeafGeo = makeRoundedBox(0.048 * S, 0.058 * S, 0.012 * S, 0.003 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const hTag = sgn > 0 ? 'l' : 'r';
        const hx = sgn * (L.panelW * 0.5 + L.hingeGap * 0.5);
        for (const [idx, hy] of hingeYs.entries()) {
            const barrel = makeMesh(`screen_hinge_barrel_${hTag}_${idx + 1}`, hingeBarrelGeo, matBrass);
            barrel.position.set(hx, hy, 0);
            const leaf = makeMesh(`screen_hinge_leaf_${hTag}_${idx + 1}`, hingeLeafGeo, matBrass);
            leaf.position.set(sgn * (L.panelW * 0.5 - 0.012 * S), hy, -(L.panelD * 0.5 - 0.002 * S));
            animGroup.add(barrel, leaf);
        }
    }
    hingeLeafGeo.dispose();

    const hingeX = L.panelW * 0.5 + L.hingeGap * 0.5;
    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [hingeX, 0, 0], {
        role: 'wing_hinge_l', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-120, 120] }, defaultOpenRatio: foldAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_fold_offset', { rot: [0, -L.foldRad, 0] });
    buildPanel('left', doorLOff, L.panelW * 0.5 + L.hingeGap * 0.5);

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-hingeX, 0, 0], {
        role: 'wing_hinge_r', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-120, 120] }, defaultOpenRatio: foldAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_fold_offset', { rot: [0, L.foldRad, 0] });
    buildPanel('right', doorROff, -(L.panelW * 0.5 + L.hingeGap * 0.5));

    legGeo.dispose();
    ferruleGeo.dispose();
    glideGeo.dispose();
    hingeBarrelGeo.dispose();
    finialGeo.dispose();
    pleatGeo.dispose();

    addSocket('interior_socket', animGroup, [-0.11 * S, dadoY - 0.06 * S, L.panelD * 0.5 + 0.024 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [0.15 * S, frameTopY - L.railH * 0.5 - 0.070 * S, L.panelD * 0.5 + 0.048 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(centerRes.panelGrp, { name: 'col_screen_center', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(doorLOff, { name: 'col_screen_wing_l', type: 'box', parentNode: doorLOff, layer: 'prop' });
    addAutoCollider(doorROff, { name: 'col_screen_wing_r', type: 'box', parentNode: doorROff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}