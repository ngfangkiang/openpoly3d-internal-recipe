// Asset: victorian_steam_viaduct | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m Elevated Victorian Steam-Train Viaduct with vaulted masonry arch, steel rails, and optional gaslamps/iron parapet.

export const meta = {
    id: 'victorian_steam_viaduct',
    name: 'Elevated Victorian Steam-Train Viaduct',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_bridge_6m', 'railway_viaduct', 'tiling_surface'],
    sceneTags: ['viaduct', 'bridge', 'victorian', 'steam_train', 'railway', 'arch', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'victorian_red_brick', options: ['victorian_red_brick', 'scottish_granite', 'soot_limestone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.2, max: 3.4, step: 0.2 },
        sleeperCount: { type: 'number', group: 'structure', default: 10, min: 8, max: 12, step: 2 },
        hasGasLamps: { type: 'boolean', group: 'structure', default: true },
        hasIronParapet: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Victorian Brick Viaduct', values: { colorway: 'victorian_red_brick', accentColor: '', archHeight: 2.8, sleeperCount: 10, hasGasLamps: true, hasIronParapet: true, nightMode: false } },
        compact_min: { label: 'Low Granite Span', values: { colorway: 'scottish_granite', accentColor: '', archHeight: 2.2, sleeperCount: 8, hasGasLamps: false, hasIronParapet: false, nightMode: false } },
        grand_max: { label: 'Grand Highland Viaduct', values: { colorway: 'victorian_red_brick', accentColor: '', archHeight: 3.4, sleeperCount: 12, hasGasLamps: true, hasIronParapet: true, nightMode: false } },
        night_or_state: { label: 'Foggy Night Crossing', values: { colorway: 'soot_limestone', accentColor: '#FF9E2C', archHeight: 2.8, sleeperCount: 10, hasGasLamps: true, hasIronParapet: false, nightMode: true } },
        alt_silhouette: { label: 'Iron-Railed Granite', values: { colorway: 'scottish_granite', accentColor: '#00E5FF', archHeight: 3.0, sleeperCount: 8, hasGasLamps: false, hasIronParapet: true, nightMode: false } }
    },
    relatedAssets: ['victorian_steam_locomotive', 'victorian_stone_station', 'victorian_tunnel_portal', 'victorian_iron_signal_box'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['victorian_red_brick', 'scottish_granite', 'soot_limestone'], 'victorian_red_brick');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 2.2, 3.4, 2.8);
    const sleeperCount = clampInt(options.sleeperCount, 8, 12, 10);
    const hasGasLamps = options.hasGasLamps !== undefined ? Boolean(options.hasGasLamps) : true;
    const hasIronParapet = options.hasIronParapet !== undefined ? Boolean(options.hasIronParapet) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, sleeperCount, hasGasLamps, hasIronParapet, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        victorian_red_brick: {
            brick: '#8D493A', stone: '#9B9488', ballast: '#5E6268', wood: '#6E4726',
            iron: '#333942', steel: '#B8C4D0', brass: '#D4A24C', signal: '#C93B4B', glow: '#FF9E2C'
        },
        scottish_granite: {
            brick: '#767D86', stone: '#9DA4AE', ballast: '#525760', wood: '#7C5330',
            iron: '#2E343D', steel: '#C2CDD8', brass: '#CCA04E', signal: '#C93B4B', glow: '#FFAE42'
        },
        soot_limestone: {
            brick: '#7D7465', stone: '#A69D8D', ballast: '#4B4E54', wood: '#5E3D22',
            iron: '#2B3038', steel: '#B0BCC8', brass: '#D4A24C', signal: '#B83644', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.victorian_red_brick;
    const glowHex = resolveHex(accentColor, pal.glow);

    const snap = 6.0;
    const halfSnap = snap * 0.5;
    const rArchX = 1.92;
    const crownThick = 0.44;
    const rArchY = clamp(archHeight - 0.88, 1.24, 1.66, 1.48);
    const springY = archHeight - crownThick - rArchY;
    const corniceH = 0.22;
    const deckTopY = archHeight + corniceH;
    const ballastH = 0.18;
    const ballastTopY = deckTopY + ballastH;
    const sleeperH = 0.11;
    const sleeperTopY = ballastTopY + sleeperH - 0.03;
    const railH = 0.132;
    const railTopY = sleeperTopY + railH;
    const copingH = 0.34;
    const copingCapH = 0.08;
    const copingTopY = deckTopY + copingH + copingCapH;

    const L = strictLayout({
        snap, halfSnap,
        bodyW: 4.20,
        deckW: 4.64,
        archH: archHeight,
        rArchX, rArchY, springY, crownThick,
        pierHalfD: halfSnap - rArchX,
        corniceH, deckTopY,
        ballastW: 2.86, ballastH, ballastTopY,
        sleeperW: 2.36, sleeperH, sleeperD: 0.22, sleeperTopY,
        railX: 0.7175, railH, railTopY,
        copingX: 2.08, copingW: 0.44, copingH, copingCapH, copingTopY,
        ironRailH: 0.62,
        smooth: roleProfile.smoothness || 2.4
    });

    const matBrick = makeMat('mat_viaduct_brick', 'stone_mineral', {
        color: pal.brick, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matStone = makeMat('mat_viaduct_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matBallast = makeMat('mat_track_ballast', 'stone_mineral', {
        color: pal.ballast, roughness: 0.92, metalness: 0.01,
        microTexture: true, microKind: 'stone'
    });
    const matSleeper = makeMat('mat_track_sleeper', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.03,
        microTexture: true, microKind: 'wood'
    });
    const matIron = makeMat('mat_cast_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82
    });
    const matSteel = makeMat('mat_rail_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSignal = makeMat('mat_signal_enamel', 'primary_surface', {
        color: pal.signal, roughness: 0.36, metalness: 0.08
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#D8EEF8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false
    });
    const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_viaduct_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2F22';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.lineWidth = 3;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#E6BD6A';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('1887', w * 0.5, h * 0.34, w - 72);
        ctx.font = 'bold 28px Georgia, serif';
        ctx.fillText('ROYAL VIADUCT', w * 0.5, h * 0.68, w - 72);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.45, transparent: false });

    const signalDecalMat = makeCanvasDecal('mat_semaphore_decal', (ctx, w, h) => {
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(w * 0.62, 0, w * 0.16, h);
        ctx.strokeStyle = '#2B3038';
        ctx.lineWidth = 10;
        ctx.strokeRect(5, 5, w - 10, h - 10);
    }, { width: 256, height: 128, roughness: 0.38, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.victorian_red_brick;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_viaduct_brick) matByName.mat_viaduct_brick.color.set(p.brick);
        if (matByName.mat_viaduct_stone) matByName.mat_viaduct_stone.color.set(p.stone);
        if (matByName.mat_track_ballast) matByName.mat_track_ballast.color.set(p.ballast);
        if (matByName.mat_track_sleeper) matByName.mat_track_sleeper.color.set(p.wood);
        if (matByName.mat_cast_iron) matByName.mat_cast_iron.color.set(p.iron);
        if (matByName.mat_rail_steel) matByName.mat_rail_steel.color.set(p.steel);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_lamp_glow, g, 0.25);
            setNightEmissive(matByName.mat_lamp_glow, g, 1.65);
        }
    });

    // ---- 1. PRIMARY: Sculpted Vaulted Masonry Arch & Spandrel Body ----
    const archPts = [];
    const uMax = L.halfSnap - 0.016;
    archPts.push([-uMax, 0]);
    archPts.push([-uMax, L.archH]);
    archPts.push([uMax, L.archH]);
    archPts.push([uMax, 0]);
    archPts.push([L.rArchX, 0]);
    archPts.push([L.rArchX, L.springY]);
    const archSegs = 16;
    for (let i = 1; i < archSegs; i++) {
        const ang = (i / archSegs) * Math.PI;
        archPts.push([Math.cos(ang) * L.rArchX, L.springY + Math.sin(ang) * L.rArchY]);
    }
    archPts.push([-L.rArchX, L.springY]);
    archPts.push([-L.rArchX, 0]);

    const spandrelGeo = makeBeveledExtrude(archPts, L.bodyW, 0.016, {
        axis: 'x', bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.08
    });
    const spandrelBody = markNamedPart(makeMesh('viaduct_masonry_arch', spandrelGeo, matBrick));
    animGroup.add(spandrelBody);

    // Cut-Stone Pier Footing Plinths, Impost Caps, and Buttress Pilasters (flush at z = ±3.0m)
    const plinthD = L.pierHalfD + 0.14;
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.34, 0.32, plinthD, 0.022, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const impostD = L.pierHalfD + 0.10;
    const impostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.24, 0.16, impostD, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const pilasterH = Math.max(0.4, L.archH - 0.34);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, pilasterH, 0.56, 0.018, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));

    for (const zSgn of [-1, 1]) {
        const endTag = zSgn > 0 ? 'front' : 'rear';
        const plinth = markNamedPart(makeMesh(`pier_plinth_${endTag}`, plinthGeo, matStone));
        plinth.position.set(0, 0.16, zSgn * (L.halfSnap - plinthD * 0.5));
        animGroup.add(plinth);

        const impost = markNamedPart(makeMesh(`pier_impost_${endTag}`, impostGeo, matStone));
        impost.position.set(0, L.springY, zSgn * (L.halfSnap - impostD * 0.5));
        animGroup.add(impost);

        for (const xSgn of [-1, 1]) {
            const sideTag = xSgn > 0 ? 'l' : 'r';
            const pilaster = makeMesh(`pier_pilaster_${endTag}_${sideTag}`, pilasterGeo, matStone);
            pilaster.position.set(xSgn * (L.bodyW * 0.5 + 0.05), 0.30 + pilasterH * 0.5, zSgn * (L.halfSnap - 0.28));
            animGroup.add(pilaster);
        }
    }
    plinthGeo.dispose(); impostGeo.dispose(); pilasterGeo.dispose();

    // Arch Voussoir Trim Rings, Keystones, and Iron Tie-Rod Medallions on Both Sides
    const archRingPts = [];
    for (let i = 0; i <= 14; i++) {
        const ang = (i / 14) * Math.PI;
        archRingPts.push([0, L.springY + Math.sin(ang) * (L.rArchY + 0.06), Math.cos(ang) * (L.rArchX + 0.06)]);
    }
    const voussoirGeo = bakeConvexEdgeHighlight(makeTaperedTube(archRingPts, 0.095, 18, 8, {
        profile: 'rect', aspect: 1.35, normalHint: [1, 0, 0], capEnds: true
    }));
    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.34, 0.28, 0.018, { segments: 1, smoothness: 2.4, taper: 1.24 }));
    const medallionGeo = makeLatheProfile([[0, 0], [0.16, 0], [0.16, 0.045], [0.11, 0.065], [0.05, 0.08], [0, 0.08]], 8);
    const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.26, 0.22, 0.014, { segments: 1, smoothness: 2.4, taper: 1.32 }));

    for (const xSgn of [-1, 1]) {
        const sideTag = xSgn > 0 ? 'l' : 'r';
        const voussoir = markNamedPart(makeMesh(`arch_voussoir_${sideTag}`, voussoirGeo, matStone));
        voussoir.position.set(xSgn * (L.bodyW * 0.5 + 0.01), 0, 0);
        animGroup.add(voussoir);

        const keystone = markNamedPart(makeMesh(`arch_keystone_${sideTag}`, keystoneGeo, matStone));
        keystone.position.set(xSgn * (L.bodyW * 0.5 + 0.06), L.springY + L.rArchY + 0.08, 0);
        animGroup.add(keystone);

        for (const zSgn of [-1, 1]) {
            const med = makeMesh(`spandrel_tie_plate_${sideTag}_${zSgn > 0 ? 'f' : 'r'}`, medallionGeo, matIron);
            med.rotation.z = -xSgn * Math.PI * 0.5;
            med.position.set(xSgn * (L.bodyW * 0.5 - 0.01), L.springY + L.rArchY * 0.72, zSgn * 1.72);
            animGroup.add(med);
        }

        for (const cz of [-2.10, -1.05, 0, 1.05, 2.10]) {
            const corbel = makeMesh(`cornice_corbel_${sideTag}_${cz}`, corbelGeo, matStone);
            corbel.position.set(xSgn * (L.bodyW * 0.5 + 0.08), L.archH - 0.11, cz);
            animGroup.add(corbel);
        }
    }
    voussoirGeo.dispose(); keystoneGeo.dispose(); medallionGeo.dispose(); corbelGeo.dispose();

    // ---- 2. SECONDARY: Overhanging Stone Cornice Deck & Plaque ----
    const corniceDeck = markNamedPart(makeMesh(
        'viaduct_cornice_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.corniceH, L.snap, 0.020, { segments: 1, smoothness: 2.5, flatAxes: ['z'] })),
        matStone
    ));
    corniceDeck.position.set(0, L.archH + L.corniceH * 0.5, 0);
    animGroup.add(corniceDeck);

    const plaqueBase = markNamedPart(makeMesh(
        'viaduct_brass_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.05, 0.24, 0.52, 0.008, 1, 2.6)),
        matBrass
    ));
    plaqueBase.position.set(L.deckW * 0.5 + 0.012, L.archH + L.corniceH * 0.5, 0);
    animGroup.add(plaqueBase);
    mountSurfaceDecal('viaduct_plaque_text', plaqueBase, plaqueDecalMat, [0.46, 0.19], {
        face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // ---- 3. RAILWAY TRACK BED: Ballast, Sleepers, Tie-Plates, Steel I-Rails & Drains ----
    const ballastBed = markNamedPart(makeMesh(
        'track_ballast_bed',
        makeRoundedBox(L.ballastW, L.ballastH, L.snap, 0.032, { segments: 1, smoothness: 2.3, taper: 0.84, flatAxes: ['z'] }),
        matBallast
    ));
    ballastBed.position.set(0, L.deckTopY + L.ballastH * 0.5, 0);
    animGroup.add(ballastBed);

    const expJointGeo = makeRoundedBox(L.deckW - 0.88, 0.022, 0.08, 0.004, 1, 2.6);
    for (const zSgn of [-1, 1]) {
        const ej = makeMesh(`expansion_joint_${zSgn > 0 ? 'f' : 'r'}`, expJointGeo, matIron);
        ej.position.set(0, L.deckTopY + 0.008, zSgn * (L.halfSnap - 0.06));
        animGroup.add(ej);
    }
    expJointGeo.dispose();

    const drainGeo = makeRecessedPanel(0.28, 0.045, 0.42, 0.035, 0.030, 0.005, { upAxis: '+y' });
    for (const xSgn of [-1, 1]) {
        const drain = markNamedPart(makeMesh(`deck_scupper_drain_${xSgn > 0 ? 'l' : 'r'}`, drainGeo, matIron));
        drain.position.set(xSgn * 1.62, L.deckTopY - 0.014, xSgn * 1.45);
        animGroup.add(drain);
    }
    drainGeo.dispose();

    const sleeperGeo = makeRoundedBox(L.sleeperW, L.sleeperH, L.sleeperD, 0.012, 1, 2.4);
    const tiePlateGeo = new THREE.BoxGeometry(0.18, 0.022, 0.16);
    const sleeperStep = L.snap / sleeperCount;
    for (let i = 0; i < sleeperCount; i++) {
        const sz = -L.halfSnap + (i + 0.5) * sleeperStep;
        const sleeper = makeMesh(`track_sleeper_${i + 1}`, sleeperGeo, matSleeper);
        sleeper.position.set(0, L.ballastTopY + L.sleeperH * 0.5 - 0.03, sz);
        sleeper.rotation.y = (rand() - 0.5) * 0.022;
        animGroup.add(sleeper);

        for (const xSgn of [-1, 1]) {
            const tp = makeMesh(`rail_tieplate_${i + 1}_${xSgn > 0 ? 'l' : 'r'}`, tiePlateGeo, matIron, false);
            tp.position.set(xSgn * L.railX, L.sleeperTopY + 0.008, sz);
            animGroup.add(tp);
        }
    }
    sleeperGeo.dispose(); tiePlateGeo.dispose();

    const railFootGeo = makeRoundedBox(0.116, 0.026, L.snap, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const railWebGeo = makeRoundedBox(0.042, 0.068, L.snap, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const railHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.042, L.snap, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    for (const xSgn of [-1, 1]) {
        const sideTag = xSgn > 0 ? 'l' : 'r';
        const rx = xSgn * L.railX;
        const rFoot = makeMesh(`steel_rail_foot_${sideTag}`, railFootGeo, matIron);
        rFoot.position.set(rx, L.sleeperTopY + 0.013, 0);
        animGroup.add(rFoot);

        const rWeb = makeMesh(`steel_rail_web_${sideTag}`, railWebGeo, matIron);
        rWeb.position.set(rx, L.sleeperTopY + 0.026 + 0.032, 0);
        animGroup.add(rWeb);

        const rHead = markNamedPart(makeMesh(`steel_rail_head_${sideTag}`, railHeadGeo, matSteel));
        rHead.position.set(rx, L.sleeperTopY + 0.090 + 0.021, 0);
        animGroup.add(rHead);
    }
    railFootGeo.dispose(); railWebGeo.dispose(); railHeadGeo.dispose();

    // ---- 4. STONE PARAPET COPING & OPTIONAL VICTORIAN IRON RAILING ----
    const copingWallGeo = makeRoundedBox(L.copingW, L.copingH, L.snap, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    const copingCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.copingW + 0.07, L.copingCapH, L.snap, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075, L.ironRailH + 0.04, 0.075, 0.010, 1, 2.5));
    const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.055, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const botRailGeo = makeRoundedBox(0.052, 0.042, L.snap, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    const girderFasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.16, L.snap, 0.006, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }));
    const finialGeo = makeLatheProfile([[0, 0], [0.044, 0.01], [0.048, 0.04], [0.024, 0.07], [0.032, 0.095], [0, 0.125]], 8);

    const postZs = [-2.4, -1.2, 0, 1.2, 2.4];
    for (const xSgn of [-1, 1]) {
        const sideTag = xSgn > 0 ? 'l' : 'r';
        const cx = xSgn * L.copingX;

        const cWall = markNamedPart(makeMesh(`parapet_stone_wall_${sideTag}`, copingWallGeo, matBrick));
        cWall.position.set(cx, L.deckTopY + L.copingH * 0.5 - 0.01, 0);
        animGroup.add(cWall);

        const cCap = markNamedPart(makeMesh(`parapet_stone_cap_${sideTag}`, copingCapGeo, matStone));
        cCap.position.set(cx, L.deckTopY + L.copingH + L.copingCapH * 0.5 - 0.01, 0);
        animGroup.add(cCap);

        if (hasIronParapet) {
            const fascia = makeMesh(`iron_girder_fascia_${sideTag}`, girderFasciaGeo, matIron);
            fascia.position.set(xSgn * (L.deckW * 0.5 + 0.006), L.archH + L.corniceH * 0.5, 0);
            animGroup.add(fascia);

            const tRail = markNamedPart(makeMesh(`iron_parapet_toprail_${sideTag}`, topRailGeo, matIron));
            tRail.position.set(cx, L.copingTopY + L.ironRailH, 0);
            animGroup.add(tRail);

            const bRail = makeMesh(`iron_parapet_botrail_${sideTag}`, botRailGeo, matIron);
            bRail.position.set(cx, L.copingTopY + 0.11, 0);
            animGroup.add(bRail);

            for (let i = 0; i < postZs.length; i++) {
                const pz = postZs[i];
                const post = makeMesh(`iron_stanchion_${sideTag}_${i + 1}`, stanchionGeo, matIron);
                post.position.set(cx, L.copingTopY + L.ironRailH * 0.5 - 0.01, pz);
                animGroup.add(post);

                const fin = makeMesh(`iron_finial_${sideTag}_${i + 1}`, finialGeo, matBrass, false);
                fin.position.set(cx, L.copingTopY + L.ironRailH + 0.02, pz);
                animGroup.add(fin);

                if (i < postZs.length - 1) {
                    const zA = pz + 0.04;
                    const zB = postZs[i + 1] - 0.04;
                    const yBot = L.copingTopY + 0.12;
                    const yTop = L.copingTopY + L.ironRailH - 0.02;
                    makeStrutBetween(`iron_xbrace_a_${sideTag}_${i + 1}`, [cx + 0.006, yBot, zA], [cx + 0.006, yTop, zB], 0.018, matIron, { radialSeg: 6, parent: animGroup });
                    makeStrutBetween(`iron_xbrace_b_${sideTag}_${i + 1}`, [cx - 0.006, yBot, zB], [cx - 0.006, yTop, zA], 0.018, matIron, { radialSeg: 6, parent: animGroup });
                }
            }
        }
    }
    copingWallGeo.dispose(); copingCapGeo.dispose(); stanchionGeo.dispose();
    topRailGeo.dispose(); botRailGeo.dispose(); girderFasciaGeo.dispose(); finialGeo.dispose();

    // ---- 5. OPTIONAL VICTORIAN GASLAMPS & ASYMMETRIC SEMAPHORE SIGNAL ----
    if (hasGasLamps) {
        const lampPostGeo = makeLatheProfile([
            [0, 0], [0.11, 0], [0.10, 0.18], [0.068, 0.34],
            [0.056, 0.38], [0.048, 1.38], [0.072, 1.46], [0.042, 1.54], [0, 1.54]
        ], 10);
        const lanternBaseGeo = makeLatheProfile([[0, 0], [0.095, 0.02], [0.135, 0.08], [0, 0.08]], 6);
        const lanternGlassGeo = makeLatheProfile([[0, 0], [0.11, 0.01], [0.145, 0.24], [0.125, 0.28], [0, 0.28]], 6);
        const lanternCapGeo = makeLatheProfile([[0, 0], [0.175, 0], [0.145, 0.06], [0.055, 0.16], [0.022, 0.24], [0, 0.29]], 6);
        const mantleGeo = makeRoundedBox(0.068, 0.12, 0.068, 0.026, 1, 2.2);

        const lampCoords = [
            { tag: 'l', x: L.copingX, z: 1.2 },
            { tag: 'r', x: -L.copingX, z: -1.2 }
        ];
        for (const lc of lampCoords) {
            const baseY = L.copingTopY - 0.02;
            const post = markNamedPart(makeMesh(`victorian_gaslamp_post_${lc.tag}`, lampPostGeo, matIron));
            post.position.set(lc.x, baseY, lc.z);
            animGroup.add(post);

            const lBase = makeMesh(`gaslamp_collar_${lc.tag}`, lanternBaseGeo, matBrass);
            lBase.position.set(lc.x, baseY + 1.52, lc.z);
            animGroup.add(lBase);

            const mantle = makeMesh(`gaslamp_mantle_${lc.tag}`, mantleGeo, matGlow, false);
            mantle.position.set(lc.x, baseY + 1.72, lc.z);
            animGroup.add(mantle);

            const glass = makeMesh(`gaslamp_glass_${lc.tag}`, lanternGlassGeo, matGlass, false);
            glass.position.set(lc.x, baseY + 1.59, lc.z);
            animGroup.add(glass);

            const cap = makeMesh(`gaslamp_cap_${lc.tag}`, lanternCapGeo, matBrass);
            cap.position.set(lc.x, baseY + 1.86, lc.z);
            animGroup.add(cap);
        }
        lampPostGeo.dispose(); lanternBaseGeo.dispose(); lanternGlassGeo.dispose(); lanternCapGeo.dispose(); mantleGeo.dispose();

        // Asymmetric Hero Accent: Trackside Victorian Semaphore Signal Post
        const sigX = 1.62;
        const sigZ = -2.08;
        const sigBaseY = L.deckTopY - 0.02;
        const sigMast = markNamedPart(makeMesh(
            'semaphore_signal_mast',
            makeLatheProfile([[0, 0], [0.09, 0], [0.08, 0.24], [0.048, 0.34], [0.042, 2.18], [0.065, 2.24], [0, 2.34]], 8),
            matIron
        ));
        sigMast.position.set(sigX, sigBaseY, sigZ);
        animGroup.add(sigMast);

        const sigBlade = markNamedPart(makeMesh(
            'semaphore_signal_blade',
            bakeConvexEdgeHighlight(makeRoundedBox(0.68, 0.16, 0.036, 0.008, 1, 2.6)),
            matSignal
        ));
        sigBlade.position.set(sigX - 0.24, sigBaseY + 1.98, sigZ + 0.055);
        sigBlade.rotation.z = -0.52;
        animGroup.add(sigBlade);
        mountSurfaceDecal('semaphore_blade_stripe', sigBlade, signalDecalMat, [0.62, 0.13], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const sigLampHousing = makeMesh('semaphore_lamp_box', bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.18, 0.16, 0.016, 1, 2.4)), matIron);
        sigLampHousing.position.set(sigX, sigBaseY + 1.82, sigZ + 0.06);
        animGroup.add(sigLampHousing);

        const sigLens = makeMesh('semaphore_lamp_lens', makeRoundedBox(0.09, 0.09, 0.04, 0.020, 1, 2.2), matGlow, false);
        sigLens.position.set(sigX, sigBaseY + 1.82, sigZ + 0.14);
        animGroup.add(sigLens);
    }

    // ---- 6. SOCKETS & ANALYTICAL COLLIDERS ----
    addSocket('entry_port', animGroup, [0, L.railTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port', 'rail_port'] });
    addSocket('exit_port', animGroup, [0, L.railTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port', 'rail_port'] });

    const deckColH = L.copingTopY - (L.archH - L.crownThick);
    addCollider({
        name: 'col_viaduct_deck', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, (L.archH - L.crownThick) + deckColH * 0.5, 0],
        halfExtents: [L.deckW * 0.5, deckColH * 0.5, L.halfSnap]
    });
    const pierColH = L.archH - L.crownThick;
    addCollider({
        name: 'col_pier_rear', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, pierColH * 0.5, -L.halfSnap + L.pierHalfD * 0.5],
        halfExtents: [(L.bodyW + 0.34) * 0.5, pierColH * 0.5, L.pierHalfD * 0.5]
    });
    addCollider({
        name: 'col_pier_front', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, pierColH * 0.5, L.halfSnap - L.pierHalfD * 0.5],
        halfExtents: [(L.bodyW + 0.34) * 0.5, pierColH * 0.5, L.pierHalfD * 0.5]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}