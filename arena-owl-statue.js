// Asset: arena_owl_statue | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi Greco-Roman arena guardian owl statue on a fluted pedestal with spread feathered wings, glowing gemstone eyes, twin flame braziers, and ceremonial spear banner.

export const meta = {
    id: 'arena_owl_statue',
    name: 'Arena Owl Statue',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'arena_monument'],
    sceneTags: ['statue', 'owl', 'arena', 'greco_roman', 'monument', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'marble_bronze', options: ['marble_bronze', 'obsidian_gold', 'weathered_sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pedestalHeight: { type: 'number', group: 'proportion', default: 1.7, min: 1.3, max: 2.1, step: 0.1 },
        wingSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasBraziersAndCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Marble Athena Owl',
            values: { colorway: 'marble_bronze', accentColor: '', pedestalHeight: 1.7, wingSpread: 1.0, hasBraziersAndCrest: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Arena Marker',
            values: { colorway: 'weathered_sandstone', accentColor: '', pedestalHeight: 1.3, wingSpread: 0.85, hasBraziersAndCrest: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Colosseum Sentinel',
            values: { colorway: 'marble_bronze', accentColor: '', pedestalHeight: 2.1, wingSpread: 1.2, hasBraziersAndCrest: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Torch Guardian',
            values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', pedestalHeight: 1.8, wingSpread: 1.05, hasBraziersAndCrest: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Winged Monolith',
            values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', pedestalHeight: 1.5, wingSpread: 1.15, hasBraziersAndCrest: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['greco_roman_arena_arch', 'greco_roman_brazier_pillar', 'greco_roman_laurel_banner', 'greco_roman_colosseum_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeFeatherGeo, makeSubdividedSheet, makeSmoothBlob,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, placeOnPlinth, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['marble_bronze', 'obsidian_gold', 'weathered_sandstone'], 'marble_bronze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pedestalHeight = clamp(options.pedestalHeight, 1.3, 2.1, 1.7);
    const wingSpread = clamp(options.wingSpread, 0.85, 1.2, 1.0);
    const hasBraziersAndCrest = options.hasBraziersAndCrest !== undefined ? Boolean(options.hasBraziersAndCrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pedestalHeight, wingSpread, hasBraziersAndCrest, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        marble_bronze: { stone: '#EAE4D8', stoneDark: '#7A808A', bronze: '#C89646', banner: '#B8333E', dark: '#2A2F38', glow: '#FF9E2C' },
        obsidian_gold: { stone: '#3B4250', stoneDark: '#232833', bronze: '#DFB052', banner: '#2E5CA8', dark: '#161920', glow: '#00E5FF' },
        weathered_sandstone: { stone: '#D7BC92', stoneDark: '#8F7656', bronze: '#9E733B', banner: '#8C3B2B', dark: '#3D3228', glow: '#FFAE38' }
    };
    const pal = PALETTES[colorway] || PALETTES.marble_bronze;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        wingSpread,
        baseW: 3.35 * S,
        baseH: 0.28 * S,
        tier2W: 2.72 * S,
        tier2H: 0.30 * S,
        pedW: 1.82 * S,
        pedH: pedestalHeight * S,
        corniceW: 2.16 * S,
        corniceH: 0.24 * S,
        rPerch: 0.84 * S,
        perchH: 0.26 * S,
        rBody: 0.64 * S,
        bodyH: 1.48 * S,
        rHead: 0.56 * S,
        headH: 0.94 * S,
        rEye: 0.145 * S,
        rColumn: 0.14 * S,
        rBrazier: 0.26 * S,
        rSpear: 0.036 * S
    });

    const matStone = makeMat('mat_owl_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matStoneDark = makeMat('mat_owl_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.89, metalness: 0.03, microKind: 'stone'
    });
    const matBronze = makeMat('mat_owl_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBanner = makeMat('mat_owl_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matDark = makeMat('mat_owl_dark', 'primary_surface', {
        color: pal.dark, roughness: 0.14, metalness: 0.12
    });
    const matGlow = makeMat('mat_owl_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.marble_bronze;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_owl_stone) matByName.mat_owl_stone.color.set(p.stone);
        if (matByName.mat_owl_stone_dark) matByName.mat_owl_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_owl_bronze) matByName.mat_owl_bronze.color.set(p.bronze);
        if (matByName.mat_owl_banner) matByName.mat_owl_banner.color.set(p.banner);
        if (matByName.mat_owl_dark) matByName.mat_owl_dark.color.set(p.dark);
        if (matByName.mat_owl_glow) {
            matByName.mat_owl_glow.color.set(g);
            setDayEmissive(matByName.mat_owl_glow, g, 0.35);
            setNightEmissive(matByName.mat_owl_glow, g, 1.55);
        }
    });

    const pedestalNodes = [];
    const owlNodes = [];

    // ---- 1. Stepped Greco-Roman Dais & Fluted Pedestal ----
    const baseDais = markNamedPart(makeMesh('statue_base_dais', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseW, 0.08 * S, 2, 2.45)), matStoneDark));
    baseDais.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseDais);
    pedestalNodes.push(baseDais);

    const tier2Y = L.baseH - 0.015 * S;
    const tier2 = markNamedPart(makeMesh('statue_plinth_tier2', bakeConvexEdgeHighlight(makeRoundedBox(L.tier2W, L.tier2H, L.tier2W, 0.07 * S, 2, 2.45, 0.94)), matStone));
    tier2.position.set(0, tier2Y + L.tier2H * 0.5, 0);
    animGroup.add(tier2);
    pedestalNodes.push(tier2);

    const pedBaseY = tier2Y + L.tier2H - 0.02 * S;
    const pedBody = markNamedPart(makeMesh('statue_pedestal_die', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedW, 0.07 * S, 2, 2.45, 0.92)), matStone));
    pedBody.position.set(0, pedBaseY + L.pedH * 0.5, 0);
    animGroup.add(pedBody);
    pedestalNodes.push(pedBody);

    // Recessed relief panels on all 4 sides (proud of tapered pedestal walls)
    const panelH = L.pedH * 0.68;
    const panelW = L.pedW * 0.58;
    const panelD = 0.16 * S;
    const panelGeo = makeRecessedPanel(panelW, panelH, panelD, 0.10 * S, 0.07 * S, 0.016 * S);
    const panelMidY = pedBaseY + L.pedH * 0.50;
    const pedHalfAtMid = L.pedW * 0.5 * (1 - 0.08 * 0.5);
    let frontReliefPanel = null;
    for (const [pi, px, pz, ry] of [
        [1, 0, pedHalfAtMid + 0.035 * S, 0],
        [2, 0, -(pedHalfAtMid + 0.035 * S), Math.PI],
        [3, pedHalfAtMid + 0.035 * S, 0, Math.PI * 0.5],
        [4, -(pedHalfAtMid + 0.035 * S), 0, -Math.PI * 0.5]
    ]) {
        const panel = makeMesh(`pedestal_relief_panel_${pi}`, panelGeo, matStoneDark);
        panel.position.set(px, panelMidY, pz);
        panel.rotation.y = ry;
        animGroup.add(panel);
        if (pi === 1) frontReliefPanel = panel;
    }
    panelGeo.dispose();

    // 512px Front Greco-Roman Arena Plaque Decal inside front recess
    const matPlaque = makeCanvasDecal('mat_owl_arena_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.dark, primaryColor: pal.bronze, accentColor: glowHex });
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ARENA ATHENA', w * 0.5, h * 0.78, w - 72);
    }, {
        width: 512, height: 256, roughness: 0.32, metalness: 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.95
    });
    if (frontReliefPanel) {
        mountSurfaceDecal('pedestal_front_plaque', frontReliefPanel, matPlaque, [panelW * 0.74, panelH * 0.44], {
            face: '+z', insideRecess: true, recessDepth: 0.07 * S, surfaceOffset: 0.008 * S, parent: animGroup
        });
    }

    // 4 Corner Fluted Doric Pilasters (Watertight lathe shafts + bronze bases/capitals)
    const colGeo = makeLatheProfile([
        [0, 0],
        [L.rColumn * 1.28, 0],
        [L.rColumn * 1.28, 0.09 * S],
        [L.rColumn * 1.05, 0.14 * S],
        [L.rColumn * 0.96, L.pedH * 0.48],
        [L.rColumn * 0.86, L.pedH - 0.14 * S],
        [L.rColumn * 1.24, L.pedH - 0.08 * S],
        [L.rColumn * 1.24, L.pedH],
        [0, L.pedH]
    ], 12);
    const colOff = L.pedW * 0.46;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const col = makeMesh(`pedestal_corner_column_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, colGeo, matStone);
            col.position.set(sx * colOff, pedBaseY, sz * colOff);
            animGroup.add(col);
        }
    }
    colGeo.dispose();

    // Stepped Cornice & Bronze Collar Molding
    const corniceBaseY = pedBaseY + L.pedH - 0.02 * S;
    const cornice = markNamedPart(makeMesh('statue_pedestal_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.corniceW, L.corniceH, L.corniceW, 0.06 * S, 2, 2.45)), matStone));
    cornice.position.set(0, corniceBaseY + L.corniceH * 0.5, 0);
    animGroup.add(cornice);
    pedestalNodes.push(cornice);

    const corniceTrim = makeMesh('statue_cornice_bronze_trim', makeRoundedBox(L.corniceW + 0.08 * S, 0.075 * S, L.corniceW + 0.08 * S, 0.024 * S, 2, 2.5), matBronze);
    corniceTrim.position.set(0, corniceBaseY + L.corniceH - 0.04 * S, 0);
    animGroup.add(corniceTrim);

    // Sculpted Circular Stone Perch Capital (Watertight Lathe)
    const perchBaseY = corniceBaseY + L.corniceH - 0.02 * S;
    const perchGeo = makeLatheProfile([
        [0, 0],
        [L.rPerch * 1.04, 0],
        [L.rPerch * 1.08, L.perchH * 0.35],
        [L.rPerch * 0.94, L.perchH * 0.78],
        [L.rPerch * 0.82, L.perchH],
        [0, L.perchH]
    ], 18);
    const perch = markNamedPart(makeMesh('statue_perch_capital', perchGeo, matStoneDark));
    perch.position.set(0, perchBaseY, 0);
    animGroup.add(perch);
    perchGeo.dispose();

    const perchTopY = perchBaseY + L.perchH;

    // ---- 2. Hero Sculpted Owl Statue (Perch -> Talons -> Torso -> Wings -> Tail -> Head) ----
    // Sculpted Owl Legs & Bronze Talons gripping perch
    const legGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.18 * S, 0.12 * S],
        [0.24 * S, 0.28 * S],
        [0.21 * S, 0.42 * S],
        [0, 0.42 * S]
    ], 12);
    const talonGeo = makeTaperedTube([
        [0, 0.06 * S, 0],
        [0, 0.08 * S, 0.14 * S],
        [0, 0.01 * S, 0.25 * S],
        [0, -0.06 * S, 0.29 * S]
    ], [0.052 * S, 0.044 * S, 0.032 * S, 0.012 * S], 10, 8);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lx = sgn * 0.28 * S;
        const leg = makeMesh(`owl_leg_${tag}`, legGeo, matStone);
        leg.position.set(lx, perchTopY - 0.02 * S, 0.06 * S);
        animGroup.add(leg);
        owlNodes.push(leg);

        const ankleRing = makeMesh(`owl_ankle_ring_${tag}`, makeRoundedBox(0.24 * S, 0.07 * S, 0.24 * S, 0.025 * S, 1, 2.5), matBronze);
        ankleRing.position.set(lx, perchTopY + 0.04 * S, 0.06 * S);
        animGroup.add(ankleRing);

        for (const [ti, yaw] of [[1, -0.34], [2, 0], [3, 0.34], [4, Math.PI]]) {
            const talon = makeMesh(`owl_talon_${tag}_${ti}`, talonGeo, matBronze);
            talon.position.set(lx, perchTopY + 0.01 * S, 0.06 * S);
            talon.rotation.y = yaw;
            animGroup.add(talon);
        }
    }
    legGeo.dispose();
    talonGeo.dispose();

    // Plump Heraldic Owl Torso (Watertight Lathe)
    const bodyBaseY = perchTopY + 0.26 * S;
    const bodyGeo = makeLatheProfile([
        [0, 0],
        [L.rBody * 0.42, 0.04 * S],
        [L.rBody * 0.86, L.bodyH * 0.22],
        [L.rBody * 1.04, L.bodyH * 0.48],
        [L.rBody * 0.96, L.bodyH * 0.76],
        [L.rBody * 0.74, L.bodyH * 0.94],
        [L.rBody * 0.56, L.bodyH],
        [0, L.bodyH]
    ], 22, [1.0, 1.0, 0.92]);
    const owlTorso = markNamedPart(makeMesh('owl_statue_torso', bodyGeo, matStone));
    owlTorso.position.set(0, bodyBaseY, 0);
    animGroup.add(owlTorso);
    owlNodes.push(owlTorso);
    bodyGeo.dispose();

    // Sculpted Breast Medallion & Bronze Collar Gorget
    const chestMedallionGeo = makeLatheProfile([
        [0, 0],
        [L.rBody * 0.54, 0.02 * S],
        [L.rBody * 0.58, 0.08 * S],
        [L.rBody * 0.46, 0.14 * S],
        [0, 0.16 * S]
    ], 16, [0.92, 1.0, 1.15]);
    chestMedallionGeo.rotateX(Math.PI * 0.5);
    const chestMedallion = makeMesh('owl_breast_plumage', chestMedallionGeo, matStoneDark);
    chestMedallion.position.set(0, bodyBaseY + L.bodyH * 0.52, L.rBody * 0.78);
    animGroup.add(chestMedallion);
    chestMedallionGeo.dispose();

    const gorgetGeo = makeTaperedTube([
        [-L.rBody * 0.62, bodyBaseY + L.bodyH * 0.92, -0.10 * S],
        [-L.rBody * 0.52, bodyBaseY + L.bodyH * 0.80, L.rBody * 0.52],
        [0, bodyBaseY + L.bodyH * 0.72, L.rBody * 0.82],
        [L.rBody * 0.52, bodyBaseY + L.bodyH * 0.80, L.rBody * 0.52],
        [L.rBody * 0.62, bodyBaseY + L.bodyH * 0.92, -0.10 * S]
    ], [0.075 * S, 0.085 * S, 0.105 * S, 0.085 * S, 0.075 * S], 18, 8);
    animGroup.add(markNamedPart(makeMesh('owl_bronze_gorget', gorgetGeo, matBronze)));
    gorgetGeo.dispose();

    // Back-3/4 Sculpted Tail Plumage Fan (5 overlapping feathers)
    const tailBaseY = bodyBaseY + 0.24 * S;
    const tailBaseZ = -L.rBody * 0.72;
    const tailBand = makeMesh('owl_tail_band', makeRoundedBox(0.56 * S, 0.12 * S, 0.22 * S, 0.03 * S, 1, 2.5), matBronze);
    tailBand.position.set(0, tailBaseY, tailBaseZ + 0.04 * S);
    tailBand.rotation.x = 0.42;
    animGroup.add(tailBand);

    for (let ti = -2; ti <= 2; ti++) {
        const fLen = (0.72 - Math.abs(ti) * 0.07) * S;
        const fGeo = makeFeatherGeo(fLen, 0.17 * S, 0.045 * S, {
            segL: 5, ringPts: 6, droop: 0.06 * S, side: ti >= 0 ? 'l' : 'r', style: 'avian_organic'
        });
        const tailF = makeMesh(`owl_tail_feather_${ti + 3}`, fGeo, Math.abs(ti) % 2 === 0 ? matStone : matStoneDark);
        tailF.position.set(ti * 0.095 * S, tailBaseY + 0.02 * S, tailBaseZ + 0.06 * S);
        tailF.rotation.set(0.92, Math.PI + ti * 0.14, 0);
        animGroup.add(tailF);
        owlNodes.push(tailF);
        fGeo.dispose();
    }

    // Spread Guarding Sculpted Wings (Left & Right, scaled by wingSpread)
    const shoulderY = bodyBaseY + L.bodyH * 0.76;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wingSpanX = 1.18 * S * L.wingSpread;
        const wingArch = makeTaperedTube([
            [sgn * (L.rBody * 0.62), shoulderY, 0.04 * S],
            [sgn * (L.rBody * 0.85 + wingSpanX * 0.34), shoulderY + 0.36 * S * L.wingSpread, -0.10 * S],
            [sgn * (L.rBody * 0.85 + wingSpanX * 0.74), shoulderY + 0.28 * S * L.wingSpread, -0.26 * S],
            [sgn * (L.rBody * 0.85 + wingSpanX * 0.96), shoulderY - 0.12 * S, -0.34 * S]
        ], [0.16 * S, 0.14 * S, 0.11 * S, 0.065 * S], 14, 8);
        const wingSpar = markNamedPart(makeMesh(`owl_wing_arch_${tag}`, wingArch, matStone));
        animGroup.add(wingSpar);
        owlNodes.push(wingSpar);
        wingArch.dispose();

        // Bronze shoulder pauldron cap
        const pauldron = makeMesh(`owl_wing_pauldron_${tag}`, makeRoundedBox(0.32 * S, 0.22 * S, 0.34 * S, 0.06 * S, 2, 2.4), matBronze);
        pauldron.position.set(sgn * (L.rBody * 0.84), shoulderY + 0.08 * S, 0.02 * S);
        pauldron.rotation.z = sgn * -0.35;
        animGroup.add(pauldron);

        // Primary flight feathers (5 fanned downward-outward)
        for (let fi = 0; fi < 5; fi++) {
            const u = fi / 4;
            const fx = sgn * (L.rBody * 0.80 + wingSpanX * (0.24 + u * 0.68));
            const fy = shoulderY + (0.28 - u * 0.26) * S * L.wingSpread;
            const fz = (-0.08 - u * 0.22) * S;
            const fLen = (0.78 + (1 - Math.abs(u - 0.45)) * 0.38) * S * L.wingSpread;
            const fGeo = makeFeatherGeo(fLen, 0.20 * S, 0.052 * S, {
                segL: 5, ringPts: 6, droop: 0.08 * S, side: tag, style: 'avian_organic'
            });
            const feather = makeMesh(`owl_wing_primary_${tag}_${fi + 1}`, fGeo, fi % 2 === 0 ? matStone : matStoneDark);
            feather.position.set(fx, fy, fz - fi * 0.012 * S);
            feather.rotation.set(1.18 + u * 0.16, Math.PI + sgn * (0.48 + u * 0.32), sgn * (-0.28 - u * 0.18));
            animGroup.add(feather);
            owlNodes.push(feather);
            fGeo.dispose();
        }

        // Secondary bronze-accented covert feathers (3 layered in front)
        for (let ci = 0; ci < 3; ci++) {
            const u = ci / 2;
            const cx = sgn * (L.rBody * 0.82 + wingSpanX * (0.18 + u * 0.42));
            const cy = shoulderY + (0.22 - u * 0.08) * S * L.wingSpread;
            const cz = (-0.02 - u * 0.12) * S;
            const cGeo = makeFeatherGeo(0.52 * S * L.wingSpread, 0.16 * S, 0.044 * S, {
                segL: 4, ringPts: 6, droop: 0.05 * S, side: tag, style: 'avian_organic'
            });
            const covert = makeMesh(`owl_wing_covert_${tag}_${ci + 1}`, cGeo, ci === 1 ? matBronze : matStone);
            covert.position.set(cx, cy, cz + 0.03 * S);
            covert.rotation.set(1.12, Math.PI + sgn * (0.38 + u * 0.25), sgn * -0.22);
            animGroup.add(covert);
            cGeo.dispose();
        }
    }

    // ---- 3. Hero Owl Head, Facial Discs, Glowing Eyes, Beak, Ear Tufts & Diadem ----
    const headBaseY = bodyBaseY + L.bodyH - 0.14 * S;
    const headCenterY = headBaseY + L.headH * 0.48;
    const headGeo = makeLatheProfile([
        [0, 0],
        [L.rHead * 0.68, 0.04 * S],
        [L.rHead * 0.96, L.headH * 0.26],
        [L.rHead * 1.04, L.headH * 0.54],
        [L.rHead * 0.92, L.headH * 0.82],
        [L.rHead * 0.56, L.headH * 0.96],
        [0, L.headH]
    ], 22, [1.06, 1.0, 0.94]);
    const owlHead = markNamedPart(makeMesh('owl_statue_head', headGeo, matStone));
    owlHead.position.set(0, headBaseY, 0.04 * S);
    animGroup.add(owlHead);
    owlNodes.push(owlHead);
    headGeo.dispose();

    // Facial Discs, Bronze Orbital Rims, Glowing Gemstone Eyes & Pupils
    const discGeo = makeLatheProfile([
        [0, 0],
        [0.24 * S, 0],
        [0.26 * S, 0.04 * S],
        [0.22 * S, 0.08 * S],
        [0, 0.06 * S]
    ], 16);
    discGeo.rotateX(Math.PI * 0.5);
    const rimGeo = new THREE.TorusGeometry(L.rEye * 1.12, 0.032 * S, 8, 16);
    const irisGeo = new THREE.SphereGeometry(L.rEye, 12, 10);
    const pupilGeo = new THREE.SphereGeometry(L.rEye * 0.48, 10, 8);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ex = sgn * 0.22 * S;
        const ey = headCenterY + 0.02 * S;
        const ez = 0.04 * S + L.rHead * 0.82;

        const disc = makeMesh(`owl_facial_disc_${tag}`, discGeo, matStoneDark);
        disc.position.set(ex, ey, ez - 0.03 * S);
        disc.rotation.y = sgn * 0.22;
        animGroup.add(disc);

        const rim = makeMesh(`owl_eye_rim_${tag}`, rimGeo, matBronze);
        rim.position.set(ex, ey, ez + 0.035 * S);
        rim.rotation.y = sgn * 0.22;
        animGroup.add(rim);

        const iris = markNamedPart(makeMesh(`owl_eye_gem_${tag}`, irisGeo, matGlow, false));
        iris.position.set(ex, ey, ez + 0.015 * S);
        iris.scale.set(1.0, 1.0, 0.65);
        animGroup.add(iris);

        const pupil = makeMesh(`owl_eye_pupil_${tag}`, pupilGeo, matDark, false);
        pupil.position.set(ex + sgn * 0.015 * S, ey, ez + 0.095 * S);
        pupil.scale.set(0.72, 1.05, 0.45);
        animGroup.add(pupil);
    }
    discGeo.dispose(); rimGeo.dispose(); irisGeo.dispose(); pupilGeo.dispose();

    // Hooked Aquiline Bronze Beak
    const beakGeo = makeTaperedTube([
        [0, headCenterY + 0.02 * S, 0.04 * S + L.rHead * 0.72],
        [0, headCenterY - 0.04 * S, 0.04 * S + L.rHead * 1.06],
        [0, headCenterY - 0.22 * S, 0.04 * S + L.rHead * 1.14]
    ], [0.115 * S, 0.075 * S, 0.018 * S], 10, 8);
    animGroup.add(markNamedPart(makeMesh('owl_beak', beakGeo, matBronze)));
    beakGeo.dispose();

    // Signature Swept Ear Tufts (Plumicorns)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tuftGeo = makeTaperedTube([
            [sgn * 0.24 * S, headBaseY + L.headH * 0.78, 0.14 * S],
            [sgn * 0.46 * S, headBaseY + L.headH * 1.04, 0.02 * S],
            [sgn * 0.62 * S, headBaseY + L.headH * 1.24, -0.14 * S]
        ], [0.12 * S, 0.085 * S, 0.024 * S], 10, 8);
        const tuft = markNamedPart(makeMesh(`owl_ear_tuft_${tag}`, tuftGeo, matStone));
        animGroup.add(tuft);
        owlNodes.push(tuft);
        tuftGeo.dispose();
    }

    // Bronze Arena Diadem & Crown Gem
    const diademGeo = makeTaperedTube([
        [-0.38 * S, headBaseY + L.headH * 0.76, 0.12 * S],
        [-0.22 * S, headBaseY + L.headH * 0.84, 0.42 * S],
        [0, headBaseY + L.headH * 0.94, 0.50 * S],
        [0.22 * S, headBaseY + L.headH * 0.84, 0.42 * S],
        [0.38 * S, headBaseY + L.headH * 0.76, 0.12 * S]
    ], [0.036 * S, 0.048 * S, 0.068 * S, 0.048 * S, 0.036 * S], 16, 8);
    animGroup.add(markNamedPart(makeMesh('owl_crown_diadem', diademGeo, matBronze)));
    diademGeo.dispose();

    const crownGem = makeMesh('owl_crown_gem', new THREE.OctahedronGeometry(0.085 * S, 0), matGlow, false);
    crownGem.position.set(0, headBaseY + L.headH * 0.94, 0.54 * S);
    crownGem.scale.set(0.85, 1.25, 0.65);
    animGroup.add(crownGem);

    const statueTopY = headBaseY + L.headH * 1.22;

    // ---- 4. Optional Flanking Arena Braziers, Crest Shield & Asymmetric Ceremonial Spear Banner ----
    if (hasBraziersAndCrest) {
        const bowlGeo = makeLatheProfile([
            [0, 0],
            [L.rBrazier * 0.76, 0],
            [L.rBrazier * 0.62, 0.12 * S],
            [L.rBrazier * 0.44, 0.42 * S],
            [L.rBrazier * 1.05, 0.62 * S],
            [L.rBrazier * 1.12, 0.74 * S],
            [L.rBrazier * 0.88, 0.74 * S],
            [L.rBrazier * 0.68, 0.58 * S],
            [0, 0.56 * S]
        ], 14);
        const emberGeo = makeSmoothBlob(L.rBrazier * 0.56, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.0, scaleY: 0.52, scaleZ: 1.0 });
        const flameGeo = makeSmoothBlob(L.rBrazier * 0.34, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 0.78, scaleY: 1.65, scaleZ: 0.78 });

        for (const [tag, xRatio] of [['l', 0.78], ['r', -0.78]]) {
            const brazier = markNamedPart(makeMesh(`arena_brazier_${tag}`, bowlGeo, matBronze));
            placeOnPlinth(brazier, baseDais, { xRatio, zRatio: 0.76, margin: 0.12 * S, embed: 0.02 * S });
            animGroup.add(brazier);

            const ember = makeMesh(`arena_brazier_ember_${tag}`, emberGeo, matGlow, false);
            ember.position.set(brazier.position.x, brazier.position.y + 0.64 * S, brazier.position.z);
            animGroup.add(ember);

            const flame = makeMesh(`arena_brazier_flame_${tag}`, flameGeo, matGlow, false);
            flame.position.set(brazier.position.x, brazier.position.y + 0.84 * S, brazier.position.z);
            animGroup.add(flame);
        }
        bowlGeo.dispose(); emberGeo.dispose(); flameGeo.dispose();

        // Hero Asymmetric Ceremonial Arena Spear & Draped Cloth Banner on Right-Rear Dais
        const spearSocket = makeMesh('arena_spear_socket', makeRoundedBox(0.36 * S, 0.24 * S, 0.36 * S, 0.05 * S, 1, 2.5), matStoneDark);
        placeOnPlinth(spearSocket, baseDais, { xRatio: -0.78, zRatio: -0.66, margin: 0.14 * S, embed: 0.02 * S });
        animGroup.add(spearSocket);

        const spBaseX = spearSocket.position.x;
        const spBaseY = spearSocket.position.y + 0.08 * S;
        const spBaseZ = spearSocket.position.z;
        const spTopX = spBaseX - 0.18 * S;
        const spTopY = spBaseY + (L.pedH + 1.85 * S);
        const spTopZ = spBaseZ - 0.10 * S;

        makeStrutBetween('arena_ceremonial_spear', [spBaseX, spBaseY, spBaseZ], [spTopX, spTopY, spTopZ], L.rSpear, matBronze, {
            parent: animGroup, embed: 0.04 * S, radialSeg: 10
        });
        const spearTip = makeMesh('arena_spear_tip', makeLatheProfile([
            [0, 0], [0.065 * S, 0.08 * S], [0.048 * S, 0.22 * S], [0, 0.42 * S]
        ], 8), matBronze);
        spearTip.position.set(spTopX, spTopY - 0.02 * S, spTopZ);
        animGroup.add(spearTip);

        const crossBarY = spTopY - 0.32 * S;
        makeStrutBetween('arena_banner_crossbar', [spTopX - 0.04 * S, crossBarY, spTopZ], [spTopX - 0.72 * S, crossBarY, spTopZ], 0.022 * S, matBronze, {
            parent: animGroup, embed: 0.02 * S, radialSeg: 8
        });

        const bannerGeo = makeSubdividedSheet(0.62 * S, 1.38 * S, 0.018 * S, {
            segX: 6, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: 0.06 * S, pleatAmp: 0.024 * S, pleatCount: 2, centered: false
        });
        const bannerMesh = markNamedPart(makeMesh('arena_ceremonial_banner', bannerGeo, matBanner));
        bannerMesh.receiveShadow = false;
        bannerMesh.position.set(spTopX - 0.38 * S, crossBarY - 0.02 * S, spTopZ);
        animGroup.add(bannerMesh);
        bannerGeo.dispose();

        // Front Arena Bronze Shield Medallion cradled on lower dais
        const shieldGeo = makeLatheProfile([
            [0, 0],
            [0.44 * S, 0.02 * S],
            [0.46 * S, 0.07 * S],
            [0.34 * S, 0.13 * S],
            [0, 0.16 * S]
        ], 16);
        shieldGeo.rotateX(Math.PI * 0.5);
        const frontShield = markNamedPart(makeMesh('arena_front_shield', shieldGeo, matBronze));
        frontShield.position.set(0, L.baseH + 0.38 * S, L.tier2W * 0.5 + 0.06 * S);
        frontShield.rotation.x = -0.22;
        animGroup.add(frontShield);
        shieldGeo.dispose();
    }

    // ---- 5. Standard Building Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.baseH, L.baseW * 0.5 + 0.30 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, statueTopY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(pedestalNodes, { name: 'col_statue_pedestal', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(owlNodes, { name: 'col_statue_owl', type: 'box', parentNode: animGroup, layer: 'architecture' });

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