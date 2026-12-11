// Asset: copper_dome_cupola | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Victorian octagonal stone-and-copper dome cupola with recessed arched bays, dormer oculi, and belvedere lantern.

export const meta = {
    id: 'copper_dome_cupola',
    name: 'Copper Dome Cupola',
    pack: 'victorian_gothic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['cupola', 'dome', 'copper', 'victorian', 'pavilion', 'architecture', 'roof', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'verdigris_patina', options: ['verdigris_patina', 'burnished_copper', 'midnight_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        drumRadius: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.85, step: 0.15 },
        drumHeight: { type: 'number', group: 'proportion', default: 1.95, min: 1.55, max: 2.35, step: 0.2 },
        hasLanternAndVane: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Verdigris Pavilion',
            values: { colorway: 'verdigris_patina', accentColor: '', drumRadius: 1.55, drumHeight: 1.95, hasLanternAndVane: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Roof Turret',
            values: { colorway: 'burnished_copper', accentColor: '', drumRadius: 1.25, drumHeight: 1.55, hasLanternAndVane: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Belvedere Dome',
            values: { colorway: 'verdigris_patina', accentColor: '', drumRadius: 1.85, drumHeight: 2.35, hasLanternAndVane: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Midnight Beacon',
            values: { colorway: 'midnight_bronze', accentColor: '#FF9E2C', drumRadius: 1.55, drumHeight: 2.15, hasLanternAndVane: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Low Observatory Dome',
            values: { colorway: 'burnished_copper', accentColor: '#FFBE42', drumRadius: 1.70, drumHeight: 1.75, hasLanternAndVane: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['victorian_clock_tower', 'wrought_iron_gazebo', 'ornate_street_lamp', 'stone_balustrade_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['verdigris_patina', 'burnished_copper', 'midnight_bronze'], 'verdigris_patina');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const drumRadius = clamp(options.drumRadius, 1.25, 1.85, 1.55);
    const drumHeight = clamp(options.drumHeight, 1.55, 2.35, 1.95);
    const hasLanternAndVane = options.hasLanternAndVane !== undefined ? Boolean(options.hasLanternAndVane) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, drumRadius, drumHeight, hasLanternAndVane, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        verdigris_patina: {
            copper: '#4D9B87',
            copperRib: '#346E60',
            stone: '#D6CEC0',
            stoneDark: '#737B84',
            timber: '#5C3A21',
            iron: '#363C45',
            brass: '#D4A24C',
            glow: '#FF9E2C'
        },
        burnished_copper: {
            copper: '#B96B44',
            copperRib: '#87482B',
            stone: '#E3D9C8',
            stoneDark: '#7C7772',
            timber: '#4E311D',
            iron: '#383C42',
            brass: '#E2B459',
            glow: '#FFAE38'
        },
        midnight_bronze: {
            copper: '#4B5B5E',
            copperRib: '#333F42',
            stone: '#B9BFC4',
            stoneDark: '#58606A',
            timber: '#432B1A',
            iron: '#2C313A',
            brass: '#C99844',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.verdigris_patina;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDrum = drumRadius * S;
    const rPlinth = (drumRadius + 0.56) * S;
    const rPlinthTop = (drumRadius + 0.36) * S;
    const rCornice = (drumRadius + 0.24) * S;
    const rDome = (drumRadius + 0.08) * S;
    const rLantern = (drumRadius * 0.32) * S;

    const L = strictLayout({
        S,
        rDrum,
        rPlinth,
        rPlinthTop,
        rCornice,
        rDome,
        rLantern,
        plinthLowH: 0.24 * S,
        plinthHighH: 0.22 * S,
        drumH: drumHeight * S,
        corniceH: 0.30 * S,
        domeH: (drumRadius * 1.06) * S,
        lanternH: 0.72 * S,
        capletH: 0.42 * S,
        spireH: 0.78 * S,
        wallTaper: roleProfile.wallTaper || 0.94,
        octCos: Math.cos(Math.PI / 8),
        octSin: Math.sin(Math.PI / 8)
    });

    const matCopper = makeMat('mat_cupola_copper', 'primary_surface', {
        color: pal.copper,
        roughness: 0.40,
        metalness: 0.48,
        hdrMetalness: 0.84,
        microKind: 'panel_lines',
        weathering: 'subtle'
    });
    const matCopperRib = makeMat('mat_cupola_copper_rib', 'secondary_trim', {
        color: pal.copperRib,
        roughness: 0.32,
        metalness: 0.54,
        hdrMetalness: 0.88,
        weathering: 'subtle'
    });
    const matStone = makeMat('mat_cupola_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        weathering: 'subtle'
    });
    const matStoneDark = makeMat('mat_cupola_stone_dark', 'stone_mineral', {
        color: pal.stoneDark,
        roughness: 0.86,
        metalness: 0.03
    });
    const matTimber = makeMat('mat_cupola_timber', 'wood_natural', {
        color: pal.timber,
        roughness: 0.74,
        metalness: 0.02
    });
    const matIron = makeMat('mat_cupola_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_cupola_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matFoliage = makeMat('mat_cupola_foliage', 'primary_surface', {
        color: '#4F9A46',
        roughness: 0.84,
        metalness: 0.02
    });
    const matGlow = makeMat('mat_cupola_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.verdigris_patina;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cupola_copper) matByName.mat_cupola_copper.color.set(p.copper);
        if (matByName.mat_cupola_copper_rib) matByName.mat_cupola_copper_rib.color.set(p.copperRib);
        if (matByName.mat_cupola_stone) matByName.mat_cupola_stone.color.set(p.stone);
        if (matByName.mat_cupola_stone_dark) matByName.mat_cupola_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_cupola_timber) matByName.mat_cupola_timber.color.set(p.timber);
        if (matByName.mat_cupola_iron) matByName.mat_cupola_iron.color.set(p.iron);
        if (matByName.mat_cupola_brass) matByName.mat_cupola_brass.color.set(p.brass);
        if (matByName.mat_cupola_glow) {
            matByName.mat_cupola_glow.color.set(g);
            setDayEmissive(matByName.mat_cupola_glow, g, 0.22);
            setNightEmissive(matByName.mat_cupola_glow, g, 1.45);
        }
    });

    const octOffsetY = Math.PI / 8;

    // 1. Stepped Octagonal Stone Plinth
    const plinthLowPts = [
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthLowH - 0.04 * S],
        [L.rPlinth - 0.04 * S, L.plinthLowH],
        [0, L.plinthLowH]
    ];
    const plinthLow = markNamedPart(makeMesh('cupola_plinth_base', makeLatheProfile(plinthLowPts, 8, null, 28), matStoneDark));
    plinthLow.rotation.y = octOffsetY;
    animGroup.add(plinthLow);

    const plinthTopY = L.plinthLowH + L.plinthHighH;
    const plinthHighPts = [
        [0, L.plinthLowH - 0.015 * S],
        [L.rPlinthTop, L.plinthLowH - 0.015 * S],
        [L.rPlinthTop, plinthTopY - 0.03 * S],
        [L.rPlinthTop - 0.035 * S, plinthTopY],
        [0, plinthTopY]
    ];
    const plinthHigh = markNamedPart(makeMesh('cupola_plinth_deck', makeLatheProfile(plinthHighPts, 8, null, 28), matStone));
    plinthHigh.rotation.y = octOffsetY;
    animGroup.add(plinthHigh);

    // Front Entry Steps (+Z flat face)
    const apothemPlinthTop = L.rPlinthTop * L.octCos;
    const stepW = Math.min(1.24 * S, L.rDrum * L.octSin * 1.55);
    const step1 = makeMesh('cupola_step_lower', makeRoundedBox(stepW + 0.16 * S, L.plinthLowH * 0.92, 0.34 * S, 0.03 * S, 1, 2.4), matStoneDark);
    step1.position.set(0, L.plinthLowH * 0.46, apothemPlinthTop + 0.32 * S);
    const step2 = makeMesh('cupola_step_upper', makeRoundedBox(stepW, L.plinthHighH * 0.94, 0.28 * S, 0.03 * S, 1, 2.4), matStone);
    step2.position.set(0, L.plinthLowH + L.plinthHighH * 0.47, apothemPlinthTop + 0.08 * S);
    animGroup.add(step1, step2);

    const cheekGeo = makeRoundedBox(0.18 * S, plinthTopY + 0.14 * S, 0.56 * S, 0.03 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`cupola_step_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matStone);
        cheek.position.set(sgn * (stepW * 0.5 + 0.12 * S), (plinthTopY + 0.14 * S) * 0.5, apothemPlinthTop + 0.20 * S);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    // 2. Tapered Octagonal Masonry Drum
    const drumBaseY = plinthTopY - 0.02 * S;
    const rDrumTop = L.rDrum * L.wallTaper;
    const drumTopY = drumBaseY + L.drumH;
    const drumPts = [
        [0, drumBaseY],
        [L.rDrum + 0.05 * S, drumBaseY],
        [L.rDrum + 0.05 * S, drumBaseY + 0.26 * S],
        [L.rDrum, drumBaseY + 0.32 * S],
        [rDrumTop, drumTopY],
        [0, drumTopY]
    ];
    const drumMesh = markNamedPart(makeMesh('cupola_drum_core', makeLatheProfile(drumPts, 8, null, 28), matStone));
    drumMesh.rotation.y = octOffsetY;
    animGroup.add(drumMesh);

    // 8 Corner Pilasters, Plinth Bollards & Corbel Brackets
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.drumH + 0.04 * S, 0.20 * S, 0.03 * S, 1, 2.5, L.wallTaper));
    const capGeo = makeRoundedBox(0.28 * S, 0.12 * S, 0.28 * S, 0.025 * S, 1, 2.5);
    const baseBlockGeo = makeRoundedBox(0.27 * S, 0.28 * S, 0.27 * S, 0.025 * S, 1, 2.5);
    const bollardGeo = makeRoundedBox(0.16 * S, 0.44 * S, 0.16 * S, 0.03 * S, 1, 2.4);
    const bollardPosList = [];

    for (let i = 0; i < 8; i++) {
        const ang = octOffsetY + i * (Math.PI / 4);
        const sx = Math.sin(ang);
        const cz = Math.cos(ang);
        const rMid = (L.rDrum + rDrumTop) * 0.5 - 0.03 * S;
        const pil = makeMesh(`cupola_pilaster_${i + 1}`, pilasterGeo, matStone);
        pil.position.set(sx * rMid, drumBaseY + L.drumH * 0.5, cz * rMid);
        pil.rotation.y = ang;
        const cap = makeMesh(`cupola_pilaster_cap_${i + 1}`, capGeo, matStoneDark);
        cap.position.set(sx * (rDrumTop - 0.01 * S), drumTopY - 0.05 * S, cz * (rDrumTop - 0.01 * S));
        cap.rotation.y = ang;
        const baseB = makeMesh(`cupola_pilaster_base_${i + 1}`, baseBlockGeo, matStoneDark);
        baseB.position.set(sx * (L.rDrum - 0.01 * S), drumBaseY + 0.14 * S, cz * (L.rDrum - 0.01 * S));
        baseB.rotation.y = ang;
        animGroup.add(pil, cap, baseB);

        const rBol = L.rPlinthTop - 0.11 * S;
        const bx = sx * rBol;
        const bz = cz * rBol;
        bollardPosList.push([bx, bz]);
        const bol = makeMesh(`cupola_bollard_${i + 1}`, bollardGeo, matStoneDark);
        bol.position.set(bx, plinthTopY + 0.20 * S, bz);
        bol.rotation.y = ang;
        animGroup.add(bol);
    }
    pilasterGeo.dispose();
    capGeo.dispose();
    baseBlockGeo.dispose();
    bollardGeo.dispose();

    // Wrought-Iron Perimeter Balustrade on Non-Entry Plinth Faces (faces 1..7; skip face 0 at +Z entry)
    for (let f = 1; f < 8; f++) {
        const pA = bollardPosList[(f + 7) % 8];
        const pB = bollardPosList[f];
        const railTopY = plinthTopY + 0.36 * S;
        const railBotY = plinthTopY + 0.11 * S;
        makeStrutBetween(`balustrade_top_${f}`, [pA[0], railTopY, pA[1]], [pB[0], railTopY, pB[1]], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`balustrade_bot_${f}`, [pA[0], railBotY, pA[1]], [pB[0], railBotY, pB[1]], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        for (const frac of [0.28, 0.50, 0.72]) {
            const vx = pA[0] + (pB[0] - pA[0]) * frac;
            const vz = pA[1] + (pB[1] - pA[1]) * frac;
            makeStrutBetween(`baluster_${f}_${Math.round(frac * 100)}`, [vx, plinthTopY - 0.01 * S, vz], [vx, railTopY, vz], 0.014 * S, matIron, { parent: animGroup, embed: 0.012 * S });
        }
    }

    // 3. Front Recessed Entry Portal (+Z face, angle = 0)
    const faceW = 2 * L.rDrum * L.octSin;
    const apothemBot = L.rDrum * L.octCos;
    const doorW = Math.min(faceW * 0.74, 0.94 * S);
    const doorH = Math.min(L.drumH * 0.74, 1.48 * S);
    const doorD = 0.24 * S;
    const doorFrame = markNamedPart(makeMesh('cupola_front_portal', makeRecessedPanel(doorW, doorH, doorD, 0.09 * S, 0.15 * S, 0.018 * S), matStoneDark));
    doorFrame.position.set(0, drumBaseY + doorH * 0.5 + 0.02 * S, apothemBot + doorD * 0.5 - 0.04 * S);
    animGroup.add(doorFrame);

    const leafW = (doorW - 0.20 * S) * 0.48;
    const leafGeo = makeRoundedBox(leafW, doorH - 0.18 * S, 0.05 * S, 0.012 * S, 1, 2.5);
    const pullGeo = makeLatheProfile([[0, -0.022 * S], [0.024 * S, -0.014 * S], [0.024 * S, 0.014 * S], [0, 0.022 * S]], 8);
    for (const sgn of [-1, 1]) {
        const leaf = makeMesh(`cupola_door_leaf_${sgn > 0 ? 'l' : 'r'}`, leafGeo, matTimber);
        leaf.position.set(sgn * (leafW * 0.5 + 0.008 * S), drumBaseY + doorH * 0.5 + 0.02 * S, apothemBot + 0.07 * S);
        const pull = makeMesh(`cupola_door_pull_${sgn > 0 ? 'l' : 'r'}`, pullGeo, matBrass);
        pull.position.set(sgn * 0.07 * S, drumBaseY + doorH * 0.46, apothemBot + 0.11 * S);
        animGroup.add(leaf, pull);
    }
    leafGeo.dispose();
    pullGeo.dispose();

    const portalHood = makeMesh('cupola_portal_pediment', makeRoundedBox(doorW + 0.18 * S, 0.14 * S, 0.34 * S, 0.03 * S, 1, 2.5), matStone);
    portalHood.position.set(0, drumBaseY + doorH + 0.08 * S, apothemBot + 0.09 * S);
    animGroup.add(portalHood);

    // Circular Brass Medallion & 512px Victorian Crest Decal above Front Entry
    const crestDisc = makeMesh('cupola_crest_medallion', makeLatheProfile([[0, -0.03 * S], [0.22 * S, -0.03 * S], [0.22 * S, 0.03 * S], [0, 0.03 * S]], 16), matBrass);
    crestDisc.rotation.x = Math.PI * 0.5;
    crestDisc.position.set(0, drumBaseY + doorH + 0.28 * S, apothemBot + 0.04 * S);
    animGroup.add(crestDisc);

    const crestDecalMat = makeCanvasDecal('mat_cupola_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: '#2B3538', primaryColor: pal.brass, accentColor: pal.copper });
    }, { width: 512, height: 512, roughness: 0.32, metalness: 0.24, clipCircle: true });
    mountSurfaceDecal('cupola_crest_face', crestDisc, crestDecalMat, [0.36 * S, 0.36 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup });

    // 4. Seven Recessed Glazed Window Bays around Remaining Octagonal Faces
    const winW = Math.min(faceW * 0.62, 0.76 * S);
    const winH = Math.min(L.drumH * 0.54, 1.06 * S);
    const winD = 0.20 * S;
    const winY = drumBaseY + L.drumH * 0.54;
    const winT = (winY - drumBaseY) / L.drumH;
    const apothemWin = L.rDrum * (1 - (1 - L.wallTaper) * winT) * L.octCos;
    const winFrameGeo = makeRecessedPanel(winW, winH, winD, 0.075 * S, 0.11 * S, 0.015 * S);
    const winGlassGeo = makeRoundedBox(winW - 0.16 * S, winH - 0.16 * S, 0.035 * S, 0.008 * S, 1, 2.6);
    const winSillGeo = makeRoundedBox(winW + 0.14 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const mullionVGeo = makeRoundedBox(0.032 * S, winH - 0.16 * S, 0.032 * S, 0.006 * S, 1, 2.5);
    const mullionHGeo = makeRoundedBox(winW - 0.16 * S, 0.032 * S, 0.028 * S, 0.006 * S, 1, 2.5);

    for (let f = 1; f < 8; f++) {
        const ang = f * (Math.PI / 4);
        const sx = Math.sin(ang);
        const cz = Math.cos(ang);
        const rFrame = apothemWin + winD * 0.5 - 0.04 * S;
        const wf = makeMesh(`cupola_win_frame_${f}`, winFrameGeo, matIron);
        wf.position.set(sx * rFrame, winY, cz * rFrame);
        wf.rotation.y = ang;

        const rGlass = apothemWin + 0.025 * S;
        const wg = makeMesh(`cupola_win_glass_${f}`, winGlassGeo, matGlow, false);
        wg.position.set(sx * rGlass, winY, cz * rGlass);
        wg.rotation.y = ang;

        const rMulV = apothemWin + 0.055 * S;
        const mv = makeMesh(`cupola_win_mullion_v_${f}`, mullionVGeo, matIron);
        mv.position.set(sx * rMulV, winY, cz * rMulV);
        mv.rotation.y = ang;

        const rMulH = apothemWin + 0.068 * S;
        const mh = makeMesh(`cupola_win_mullion_h_${f}`, mullionHGeo, matIron);
        mh.position.set(sx * rMulH, winY + winH * 0.08, cz * rMulH);
        mh.rotation.y = ang;

        const rSill = apothemWin + 0.06 * S;
        const ws = makeMesh(`cupola_win_sill_${f}`, winSillGeo, matStoneDark);
        ws.position.set(sx * rSill, winY - winH * 0.5 - 0.03 * S, cz * rSill);
        ws.rotation.y = ang;

        animGroup.add(wf, wg, mv, mh, ws);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winSillGeo.dispose();
    mullionVGeo.dispose();
    mullionHGeo.dispose();

    // 5. Moulded Octagonal Cornice Ring & Copper Drip Flashing
    const corniceBotY = drumTopY - 0.03 * S;
    const corniceTopY = corniceBotY + L.corniceH;
    const cornicePts = [
        [0, corniceBotY],
        [rDrumTop + 0.06 * S, corniceBotY],
        [L.rCornice - 0.04 * S, corniceBotY + L.corniceH * 0.42],
        [L.rCornice, corniceBotY + L.corniceH * 0.68],
        [L.rCornice - 0.03 * S, corniceTopY],
        [0, corniceTopY]
    ];
    const corniceMesh = markNamedPart(makeMesh('cupola_cornice_ring', makeLatheProfile(cornicePts, 8, null, 28), matStone));
    corniceMesh.rotation.y = octOffsetY;
    animGroup.add(corniceMesh);

    const flashPts = [
        [0, corniceTopY - 0.02 * S],
        [L.rDome + 0.14 * S, corniceTopY - 0.02 * S],
        [L.rDome + 0.08 * S, corniceTopY + 0.08 * S],
        [0, corniceTopY + 0.08 * S]
    ];
    const flashMesh = makeMesh('cupola_eave_flashing', makeLatheProfile(flashPts, 8, null, 28), matCopperRib);
    flashMesh.rotation.y = octOffsetY;
    animGroup.add(flashMesh);

    // 6. Sculpted Copper Ogee Dome + 8 Standing-Seam Ribs
    const domeBaseY = corniceTopY + 0.04 * S;
    const domeTopY = domeBaseY + L.domeH;
    const evalDomeRadius = (t) => {
        const u = Math.max(0, Math.min(1, t));
        const hemi = Math.pow(Math.max(0, 1 - Math.pow(u, 1.85)), 0.56);
        const ogeeSwell = 0.055 * Math.sin(u * Math.PI * 1.15);
        return Math.max(L.rLantern * 0.72, L.rDome * (hemi + ogeeSwell));
    };

    const domePts = [[0, domeBaseY - 0.02 * S], [L.rDome * 1.01, domeBaseY - 0.02 * S]];
    const domeSamples = 12;
    for (let k = 0; k <= domeSamples; k++) {
        const t = k / domeSamples;
        domePts.push([evalDomeRadius(t), domeBaseY + t * L.domeH]);
    }
    domePts.push([0, domeTopY + 0.02 * S]);

    const domeMesh = markNamedPart(makeMesh('cupola_copper_dome', makeLatheProfile(domePts, 16, null, 42), matCopper));
    domeMesh.rotation.y = octOffsetY;
    animGroup.add(domeMesh);

    const rivetGeo = makeLatheProfile([[0, -0.028 * S], [0.042 * S, -0.015 * S], [0.042 * S, 0.018 * S], [0, 0.032 * S]], 8);
    for (let i = 0; i < 8; i++) {
        const ang = octOffsetY + i * (Math.PI / 4);
        const sx = Math.sin(ang);
        const cz = Math.cos(ang);
        const ribPts = [];
        for (let k = 0; k <= 8; k++) {
            const t = k / 8;
            const rr = evalDomeRadius(t) + 0.022 * S;
            ribPts.push([sx * rr, domeBaseY + t * L.domeH, cz * rr]);
        }
        const ribGeo = makeTaperedTube(ribPts, [0.052 * S, 0.044 * S, 0.034 * S], 10, 6, { profile: 'd_trim', normalHint: [sx, 0.45, cz] });
        const ribMesh = makeMesh(`cupola_dome_rib_${i + 1}`, ribGeo, matCopperRib);
        const boss = makeMesh(`cupola_eave_boss_${i + 1}`, rivetGeo, matBrass);
        const rBoss = evalDomeRadius(0.03) + 0.035 * S;
        boss.position.set(sx * rBoss, domeBaseY + 0.05 * S, cz * rBoss);
        animGroup.add(ribMesh, boss);
    }
    rivetGeo.dispose();

    // 7. Four Cardinal Dormer Oculi (Portholes on +Z, -Z, +X, -X for 4-view & top-down detail)
    const oculusT = 0.26;
    const oculusY = domeBaseY + L.domeH * oculusT;
    const rOculusHost = evalDomeRadius(oculusT);
    const oculusFrameGeo = makeLatheProfile([
        [0, -0.14 * S], [0.22 * S, -0.14 * S], [0.22 * S, 0.06 * S],
        [0.19 * S, 0.10 * S], [0, 0.10 * S]
    ], 12);
    const oculusGlassGeo = makeLatheProfile([[0, -0.02 * S], [0.15 * S, -0.02 * S], [0.15 * S, 0.03 * S], [0, 0.03 * S]], 12);
    const oculusHoodGeo = makeRoundedBox(0.36 * S, 0.08 * S, 0.24 * S, 0.025 * S, 1, 2.5);

    for (let c = 0; c < 4; c++) {
        const ang = c * (Math.PI * 0.5);
        const sx = Math.sin(ang);
        const cz = Math.cos(ang);
        const frame = makeMesh(`cupola_oculus_frame_${c + 1}`, oculusFrameGeo, matCopperRib);
        frame.position.set(sx * (rOculusHost + 0.02 * S), oculusY, cz * (rOculusHost + 0.02 * S));
        frame.rotation.set(0, ang, 0);
        frame.rotateX(Math.PI * 0.5 - 0.18);

        const glass = makeMesh(`cupola_oculus_glass_${c + 1}`, oculusGlassGeo, matGlow, false);
        glass.position.set(sx * (rOculusHost + 0.11 * S), oculusY + 0.015 * S, cz * (rOculusHost + 0.11 * S));
        glass.rotation.set(0, ang, 0);
        glass.rotateX(Math.PI * 0.5 - 0.18);

        const hood = makeMesh(`cupola_oculus_hood_${c + 1}`, oculusHoodGeo, matBrass);
        hood.position.set(sx * (rOculusHost + 0.08 * S), oculusY + 0.21 * S, cz * (rOculusHost + 0.08 * S));
        hood.rotation.y = ang;
        hood.rotateX(0.22);

        animGroup.add(frame, glass, hood);
    }
    oculusFrameGeo.dispose();
    oculusGlassGeo.dispose();
    oculusHoodGeo.dispose();

    // 8. Crown Collar + Optional Glazed Belvedere Lantern & Weathervane
    const collarBaseY = domeTopY - 0.03 * S;
    const collarTopY = collarBaseY + 0.18 * S;
    const collarPts = [
        [0, collarBaseY],
        [L.rLantern * 1.18, collarBaseY],
        [L.rLantern * 1.24, collarBaseY + 0.10 * S],
        [L.rLantern * 1.06, collarTopY],
        [0, collarTopY]
    ];
    const crownCollar = markNamedPart(makeMesh('cupola_crown_collar', makeLatheProfile(collarPts, 12, null, 28), matCopperRib));
    animGroup.add(crownCollar);

    let roofSocketY = collarTopY + 0.36 * S;

    if (hasLanternAndVane) {
        const lanternTopY = collarTopY + L.lanternH;
        const lanternCorePts = [
            [0, collarTopY - 0.02 * S],
            [L.rLantern * 0.80, collarTopY - 0.02 * S],
            [L.rLantern * 0.78, lanternTopY + 0.02 * S],
            [0, lanternTopY + 0.02 * S]
        ];
        const lanternCore = markNamedPart(makeMesh('cupola_lantern_glass', makeLatheProfile(lanternCorePts, 12), matGlow, false));
        animGroup.add(lanternCore);

        const rCol = L.rLantern * 0.96;
        for (let m = 0; m < 6; m++) {
            const ang = m * (Math.PI / 3);
            const mx = Math.sin(ang) * rCol;
            const mz = Math.cos(ang) * rCol;
            makeStrutBetween(`lantern_mullion_${m + 1}`, [mx, collarTopY - 0.02 * S, mz], [mx, lanternTopY + 0.02 * S, mz], 0.034 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
        }

        const capletTopY = lanternTopY + L.capletH;
        const capletPts = [
            [0, lanternTopY - 0.02 * S],
            [L.rLantern * 1.24, lanternTopY - 0.02 * S],
            [L.rLantern * 1.18, lanternTopY + 0.08 * S],
            [L.rLantern * 0.84, lanternTopY + L.capletH * 0.54],
            [L.rLantern * 0.36, lanternTopY + L.capletH * 0.86],
            [0.08 * S, capletTopY],
            [0, capletTopY]
        ];
        const caplet = markNamedPart(makeMesh('cupola_lantern_caplet', makeLatheProfile(capletPts, 12, null, 34), matCopper));
        animGroup.add(caplet);

        const spireTopY = capletTopY + L.spireH;
        const spirePts = [
            [0, capletTopY - 0.03 * S],
            [0.10 * S, capletTopY - 0.03 * S],
            [0.13 * S, capletTopY + 0.10 * S],
            [0.05 * S, capletTopY + 0.22 * S],
            [0.032 * S, capletTopY + 0.56 * S],
            [0.075 * S, capletTopY + 0.64 * S],
            [0.015 * S, spireTopY],
            [0, spireTopY]
        ];
        const spire = markNamedPart(makeMesh('cupola_brass_spire', makeLatheProfile(spirePts, 10, null, 30), matBrass));
        animGroup.add(spire);

        // Asymmetric Weathervane Arrow & Cardinal Crossbar
        const vaneY = capletTopY + 0.48 * S;
        const vaneYaw = 0.48;
        const vCos = Math.cos(vaneYaw);
        const vSin = Math.sin(vaneYaw);
        makeStrutBetween('vane_shaft', [-vSin * 0.48 * S, vaneY, -vCos * 0.48 * S], [vSin * 0.52 * S, vaneY, vCos * 0.52 * S], 0.016 * S, matBrass, { parent: animGroup, embed: 0.01 * S });
        makeStrutBetween('vane_crossbar', [-vCos * 0.26 * S, vaneY - 0.14 * S, vSin * 0.26 * S], [vCos * 0.26 * S, vaneY - 0.14 * S, -vSin * 0.26 * S], 0.012 * S, matIron, { parent: animGroup, embed: 0.01 * S });

        const finPts = [
            [-0.48 * S, -0.09 * S], [-0.26 * S, -0.05 * S], [-0.24 * S, 0.05 * S], [-0.48 * S, 0.11 * S]
        ];
        const finMesh = makeMesh('cupola_vane_fin', makeBeveledExtrude(finPts, 0.018 * S, 0.005 * S, { axis: 'x' }), matBrass);
        finMesh.position.set(0, vaneY, 0);
        finMesh.rotation.y = vaneYaw;
        const arrowHeadPts = [
            [0.36 * S, -0.07 * S], [0.56 * S, 0], [0.36 * S, 0.07 * S], [0.40 * S, 0]
        ];
        const arrowMesh = makeMesh('cupola_vane_arrow', makeBeveledExtrude(arrowHeadPts, 0.022 * S, 0.005 * S, { axis: 'x' }), matBrass);
        arrowMesh.position.set(0, vaneY, 0);
        arrowMesh.rotation.y = vaneYaw;
        animGroup.add(finMesh, arrowMesh);

        roofSocketY = spireTopY + 0.06 * S;
    } else {
        const finialTopY = collarTopY + 0.36 * S;
        const finialPts = [
            [0, collarTopY - 0.02 * S],
            [L.rLantern * 0.64, collarTopY - 0.02 * S],
            [L.rLantern * 0.52, collarTopY + 0.14 * S],
            [0.12 * S, collarTopY + 0.26 * S],
            [0.03 * S, finialTopY],
            [0, finialTopY]
        ];
        const finial = markNamedPart(makeMesh('cupola_acorn_finial', makeLatheProfile(finialPts, 10, null, 32), matBrass));
        animGroup.add(finial);
        roofSocketY = finialTopY + 0.04 * S;
    }

    // 9. Hero Asymmetry: Copper Rainwater Downspout (-X side) + Stone Planter Urn (+X front plinth)
    const pipeAng = -Math.PI * 0.5 - Math.PI / 8;
    const px = Math.sin(pipeAng);
    const pz = Math.cos(pipeAng);
    const rPipe = L.rDrum + 0.09 * S;
    const pipePts = [
        [px * (rPipe + 0.08 * S), corniceBotY + 0.04 * S, pz * (rPipe + 0.08 * S)],
        [px * rPipe, corniceBotY - 0.16 * S, pz * rPipe],
        [px * rPipe, drumBaseY + 0.16 * S, pz * rPipe],
        [px * (rPipe + 0.12 * S), drumBaseY + 0.04 * S, pz * (rPipe + 0.12 * S)]
    ];
    const downspout = markNamedPart(makeMesh('cupola_copper_downspout', makeTaperedTube(pipePts, 0.045 * S, 12, 8), matCopperRib));
    const hopper = makeMesh('cupola_rain_hopper', makeRoundedBox(0.18 * S, 0.18 * S, 0.18 * S, 0.025 * S, 1, 2.4), matBrass);
    hopper.position.set(px * (rPipe + 0.05 * S), corniceBotY - 0.04 * S, pz * (rPipe + 0.05 * S));
    animGroup.add(downspout, hopper);

    const urnX = stepW * 0.5 + 0.34 * S;
    const urnZ = apothemPlinthTop - 0.14 * S;
    const urnPts = [
        [0, plinthTopY - 0.01 * S], [0.14 * S, plinthTopY - 0.01 * S],
        [0.10 * S, plinthTopY + 0.10 * S], [0.20 * S, plinthTopY + 0.28 * S],
        [0.22 * S, plinthTopY + 0.36 * S], [0.16 * S, plinthTopY + 0.36 * S],
        [0, plinthTopY + 0.32 * S]
    ];
    const urnMesh = markNamedPart(makeMesh('cupola_planter_urn', makeLatheProfile(urnPts, 10, null, 28), matStoneDark));
    urnMesh.position.set(urnX, 0, urnZ);
    const shrubMesh = makeMesh('cupola_planter_shrub', makeSmoothBlob(0.19 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.15, scaleY: 0.92, scaleZ: 1.15 }), matFoliage);
    shrubMesh.position.set(urnX, plinthTopY + 0.44 * S, urnZ);
    animGroup.add(urnMesh, shrubMesh);

    // 10. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, plinthTopY, apothemPlinthTop + 0.50 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofSocketY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [-(stepW * 0.5 + 0.12 * S), plinthTopY + 0.28 * S, apothemPlinthTop + 0.44 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinthLow, plinthHigh, drumMesh, corniceMesh], { name: 'col_cupola_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([domeMesh, crownCollar], { name: 'col_cupola_dome', type: 'box', parentNode: animGroup, layer: 'architecture' });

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