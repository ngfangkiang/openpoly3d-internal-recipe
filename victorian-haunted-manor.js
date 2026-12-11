// Asset: victorian_haunted_manor | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Victorian Gothic haunted manor miniature diorama with tapered walls, steep flared roof, recessed porch, asymmetric turret spire, crooked chimney, wrought-iron fence, and gnarled tree.

export const meta = {
    id: 'victorian_haunted_manor',
    name: 'Victorian Haunted Manor',
    pack: 'victorian_gothic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'haunted_house', 'manor', 'victorian', 'gothic', 'spooky', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'midnight_plum', options: ['midnight_plum', 'weathered_slate', 'crimson_manor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.4, step: 0.3 },
        floors: { type: 'number', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        hasSpireAndFence: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Midnight Plum Manor', values: { colorway: 'midnight_plum', accentColor: '', footprintWidth: 4.8, floors: 2, hasSpireAndFence: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Spooky Cottage', values: { colorway: 'weathered_slate', accentColor: '', footprintWidth: 4.2, floors: 1, hasSpireAndFence: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Haunted Estate', values: { colorway: 'crimson_manor', accentColor: '', footprintWidth: 5.4, floors: 2, hasSpireAndFence: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Spectral Glow Manor', values: { colorway: 'midnight_plum', accentColor: '#39FF88', footprintWidth: 4.5, floors: 2, hasSpireAndFence: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'One-Story Spire Lodge', values: { colorway: 'crimson_manor', accentColor: '#FF9E2C', footprintWidth: 5.1, floors: 1, hasSpireAndFence: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['victorian_wrought_iron_gate', 'gothic_street_lantern', 'haunted_graveyard_crypt', 'weathered_gargoyle_statue'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeBranchingTree,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['midnight_plum', 'weathered_slate', 'crimson_manor'], 'midnight_plum');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.2, 5.4, 4.8);
    const floors = clampInt(options.floors, 1, 2, 2);
    const hasSpireAndFence = options.hasSpireAndFence !== undefined ? Boolean(options.hasSpireAndFence) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, floors, hasSpireAndFence, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        midnight_plum: { siding: '#4B445C', trim: '#2A2535', stone: '#646A76', roof: '#2E2A42', turf: '#3E5242', glow: '#FF9E2C', pumpkin: '#D97228' },
        weathered_slate: { siding: '#55606E', trim: '#2E343D', stone: '#6D747E', roof: '#2B3A48', turf: '#455444', glow: '#66FFAA', pumpkin: '#CF6E2A' },
        crimson_manor: { siding: '#5E3842', trim: '#2B2228', stone: '#686770', roof: '#2A2530', turf: '#4A4E3C', glow: '#FFB338', pumpkin: '#DE7B24' }
    };
    const pal = PALETTES[colorway] || PALETTES.midnight_plum;
    const glowHex = resolveHex(accentColor, pal.glow);

    const floor1H = 2.25 * S;
    const floor2H = floors === 2 ? 1.85 * S : 0;
    const totalWallH = floor1H + floor2H;

    const L = strictLayout({
        S,
        floors,
        hasSpireAndFence,
        plinthW: (footprintWidth + 2.2) * S,
        plinthH: 0.28 * S,
        plinthD: 5.8 * S,
        turfH: 0.08 * S,
        wallW: footprintWidth * S,
        wallD: 3.45 * S,
        floor1H,
        floor2H,
        upperW: footprintWidth * 0.90 * S,
        upperD: 3.05 * S,
        totalWallH,
        roofW: ((floors === 2 ? footprintWidth * 0.90 : footprintWidth) + 0.88) * S,
        roofD: ((floors === 2 ? 3.05 : 3.45) + 0.92) * S,
        pitchH: (floors === 2 ? 2.15 : 1.95) * S,
        roofThick: 0.16 * S,
        roofSag: Math.max(0.11, roleProfile.roofSag || 0.11) * S,
        porchW: 1.95 * S,
        porchD: 0.92 * S,
        porchH: 0.22 * S,
        rTurret: 0.72 * S,
        turretH: totalWallH + 1.05 * S,
        spireH: 2.35 * S
    });

    const matSiding = makeMat('mat_manor_siding', 'primary_surface', {
        color: pal.siding, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_manor_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.70, metalness: 0.04, microKind: 'wood', weathering: 'subtle'
    });
    const matStone = makeMat('mat_manor_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matRoof = makeMat('mat_manor_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.56, metalness: 0.08, microKind: 'roof_tiles', weathering: 'subtle'
    });
    const matIron = makeMat('mat_manor_iron', 'metal_hardware', {
        color: '#2B3038', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_manor_brass', 'metal_hardware', {
        color: '#C99B44', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matTurf = makeMat('mat_manor_turf', 'primary_surface', {
        color: pal.turf, roughness: 0.88, metalness: 0.02
    });
    const matBark = makeMat('mat_manor_bark', 'wood_natural', {
        color: '#463730', roughness: 0.88, metalness: 0.02, microKind: 'bark'
    });
    const matPumpkin = makeMat('mat_manor_pumpkin', 'cloth_accent', {
        color: pal.pumpkin, roughness: 0.44, metalness: 0.02
    });
    const matGlow = makeMat('mat_manor_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const crestMat = makeCanvasDecal('mat_manor_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.trim, primaryColor: '#C99B44', accentColor: pal.roof
        });
        ctx2d.save();
        ctx2d.fillStyle = '#F2E8C8';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.36, w * 0.13, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.trim;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.55, h * 0.33, w * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.restore();
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.midnight_plum;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_manor_siding) matByName.mat_manor_siding.color.set(p.siding);
        if (matByName.mat_manor_trim) matByName.mat_manor_trim.color.set(p.trim);
        if (matByName.mat_manor_stone) matByName.mat_manor_stone.color.set(p.stone);
        if (matByName.mat_manor_roof) matByName.mat_manor_roof.color.set(p.roof);
        if (matByName.mat_manor_turf) matByName.mat_manor_turf.color.set(p.turf);
        if (matByName.mat_manor_pumpkin) matByName.mat_manor_pumpkin.color.set(p.pumpkin);
        if (matByName.mat_manor_window_glow) {
            matByName.mat_manor_window_glow.color.set(g);
            setDayEmissive(matByName.mat_manor_window_glow, g, 0.24);
            setNightEmissive(matByName.mat_manor_window_glow, g, 1.55);
        }
    });

    // 1. Stepped Miniature Diorama Plinth & Ground
    const plinthBase = markNamedPart(makeMesh('manor_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.4), matStone));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const turfTopY = L.plinthH + L.turfH * 0.55;
    const plinthTurf = makeMesh('manor_plinth_turf', makeRoundedBox(L.plinthW - 0.18 * S, L.turfH, L.plinthD - 0.18 * S, 0.05 * S, 2, 2.4), matTurf);
    plinthTurf.position.set(0, L.plinthH + L.turfH * 0.05, 0);
    animGroup.add(plinthTurf);

    const wallBaseY = turfTopY - 0.02 * S;

    // 2. Ground Floor Stone Dado, Tapered Walls & Corner Pilasters
    const stoneDadoH = 0.54 * S;
    const stoneDado = markNamedPart(makeMesh('manor_stone_dado', makeRoundedBox(L.wallW + 0.10 * S, stoneDadoH, L.wallD + 0.10 * S, 0.05 * S, 2, 2.45), matStone));
    stoneDado.position.set(0, wallBaseY + stoneDadoH * 0.5, 0);
    animGroup.add(stoneDado);

    const wall1 = markNamedPart(makeMesh('manor_ground_walls', makeRoundedBox(L.wallW, L.floor1H, L.wallD, 0.06 * S, 2, 2.45, 0.94), matSiding));
    wall1.position.set(0, wallBaseY + L.floor1H * 0.5, 0);
    animGroup.add(wall1);

    const pilaster1Geo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.floor1H + 0.04 * S, 0.22 * S, 0.03 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`manor_pilaster_g_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilaster1Geo, matTrim);
            p.position.set(sx * (L.wallW * 0.48), wallBaseY + L.floor1H * 0.5, sz * (L.wallD * 0.48));
            animGroup.add(p);
        }
    }
    pilaster1Geo.dispose();

    const beltY = wallBaseY + L.floor1H - 0.02 * S;
    const beltCornice = makeMesh('manor_belt_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.18 * S, 0.14 * S, L.wallD + 0.18 * S, 0.03 * S, 2, 2.5)), matTrim);
    beltCornice.position.set(0, beltY, 0);
    animGroup.add(beltCornice);

    // 3. Optional Second Floor Massing
    let topWallY = beltY + 0.04 * S;
    const activeTopW = floors === 2 ? L.upperW : L.wallW;
    const activeTopD = floors === 2 ? L.upperD : L.wallD;

    if (floors === 2) {
        const wall2 = markNamedPart(makeMesh('manor_upper_walls', makeRoundedBox(L.upperW, L.floor2H, L.upperD, 0.06 * S, 2, 2.45, 0.93), matSiding));
        wall2.position.set(0, beltY + L.floor2H * 0.5 + 0.02 * S, 0);
        animGroup.add(wall2);

        const pilaster2Geo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.floor2H + 0.04 * S, 0.20 * S, 0.03 * S, 1, 2.55));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const p2 = makeMesh(`manor_pilaster_u_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilaster2Geo, matTrim);
                p2.position.set(sx * (L.upperW * 0.48), beltY + L.floor2H * 0.5 + 0.02 * S, sz * (L.upperD * 0.48));
                animGroup.add(p2);
            }
        }
        pilaster2Geo.dispose();

        const upperCornice = makeMesh('manor_upper_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.upperW + 0.16 * S, 0.12 * S, L.upperD + 0.16 * S, 0.03 * S, 2, 2.5)), matTrim);
        upperCornice.position.set(0, beltY + L.floor2H + 0.02 * S, 0);
        animGroup.add(upperCornice);
        topWallY = beltY + L.floor2H + 0.04 * S;
    }

    // 4. Steep Flared Gothic Roof, Gables, Ridge Cresting & Front/Back Dormers
    const roofBaseY = topWallY - 0.06 * S;
    const mainRoof = markNamedPart(makeMesh('manor_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    mainRoof.position.set(0, roofBaseY, 0);
    animGroup.add(mainRoof);

    const ridgeY = roofBaseY + L.pitchH + 0.07 * S;
    const ridgeBeam = makeMesh('manor_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matTrim);
    ridgeBeam.position.set(0, ridgeY, 0);
    animGroup.add(ridgeBeam);

    // Wrought-iron ridge cresting spikes (visible from all 4 views + top-down)
    const crestBar = makeMesh('manor_iron_crest_rail', makeRoundedBox(L.roofW - 0.30 * S, 0.04 * S, 0.04 * S, 0.01 * S, 1, 2.5), matIron);
    crestBar.position.set(0, ridgeY + 0.26 * S, 0);
    animGroup.add(crestBar);
    const spikeCount = 9;
    const spikeGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.024 * S, 0.24 * S], [0.045 * S, 0.30 * S], [0.012 * S, 0.42 * S], [0, 0.46 * S]], 6);
    for (let i = 0; i < spikeCount; i++) {
        const sx = (-0.5 + i / (spikeCount - 1)) * (L.roofW - 0.36 * S);
        const sp = makeMesh(`manor_ridge_spike_${i + 1}`, spikeGeo, matIron);
        sp.position.set(sx, ridgeY + 0.04 * S, 0);
        animGroup.add(sp);
    }
    spikeGeo.dispose();

    // Left & Right Gables matched strictly to evalFlaredRoofY(..., 'x')
    const gHalfD = activeTopD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(activeTopW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`manor_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matSiding);
        g.position.set(sgn * (activeTopW * 0.44), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // Front & Back Gothic Roof Dormers
    const buildDormer = (tag, zSign) => {
        const dW = 0.96 * S, dH = 0.92 * S, dD = 0.95 * S;
        const dY = roofBaseY + L.pitchH * 0.46;
        const dZ = zSign * (activeTopD * 0.32);
        const body = makeMesh(`manor_dormer_body_${tag}`, makeRoundedBox(dW, dH, dD, 0.04 * S, 2, 2.5), matSiding);
        body.position.set(0, dY, dZ);
        const cap = makeMesh(`manor_dormer_roof_${tag}`, makeFlaredRoof(dW + 0.32 * S, 0.64 * S, dD + 0.28 * S, 0.09 * S, 0.05 * S, { ridgeAxis: 'z' }), matRoof);
        cap.position.set(0, dY + dH * 0.44, dZ + zSign * 0.04 * S);
        const wf = makeMesh(`manor_dormer_frame_${tag}`, makeRecessedPanel(0.56 * S, 0.62 * S, 0.14 * S, 0.06 * S, 0.08 * S, 0.014 * S), matTrim);
        wf.position.set(0, dY + 0.02 * S, dZ + zSign * (dD * 0.5 + 0.01 * S));
        if (zSign < 0) wf.rotation.y = Math.PI;
        const wg = makeMesh(`manor_dormer_glass_${tag}`, makeRoundedBox(0.40 * S, 0.46 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
        wg.position.set(0, dY + 0.02 * S, dZ + zSign * (dD * 0.5 + 0.02 * S));
        animGroup.add(body, cap, wf, wg);
    };
    buildDormer('front', 1);
    buildDormer('back', -1);

    // 5. Recessed Front Porch, Arched Gothic Door, Steps, Lanterns & 512px Crest
    const porchZ = L.wallD * 0.5 + L.porchD * 0.5 - 0.04 * S;
    const porchDeck = markNamedPart(makeMesh('manor_porch_deck', makeRoundedBox(L.porchW, L.porchH, L.porchD, 0.04 * S, 2, 2.45), matStone));
    porchDeck.position.set(0, wallBaseY + L.porchH * 0.5, porchZ);
    animGroup.add(porchDeck);

    // Two stepped front entry stairs strictly clamped inside plinthD
    const step1 = makeMesh('manor_porch_step_1', makeRoundedBox(1.36 * S, 0.13 * S, 0.34 * S, 0.025 * S, 2, 2.5), matStone);
    step1.position.set(0, wallBaseY + 0.065 * S, porchZ + L.porchD * 0.5 + 0.14 * S);
    const step2 = makeMesh('manor_porch_step_2', makeRoundedBox(1.22 * S, 0.09 * S, 0.26 * S, 0.02 * S, 2, 2.5), matStone);
    step2.position.set(0, wallBaseY + 0.045 * S, porchZ + L.porchD * 0.5 + 0.38 * S);
    animGroup.add(step1, step2);

    const doorFrame = markNamedPart(makeMesh('manor_front_door', makeRecessedPanel(1.14 * S, 1.78 * S, 0.26 * S, 0.11 * S, 0.18 * S, 0.02 * S), matTrim));
    doorFrame.position.set(0, wallBaseY + L.porchH + 0.86 * S, L.wallD * 0.5 + 0.04 * S);
    animGroup.add(doorFrame);

    const doorPanel = makeMesh('manor_door_leaf', makeRoundedBox(0.86 * S, 1.54 * S, 0.06 * S, 0.02 * S, 1, 2.5), matSiding);
    doorPanel.position.set(0, wallBaseY + L.porchH + 0.84 * S, L.wallD * 0.5 + 0.06 * S);
    const knocker = makeMesh('manor_door_knocker', makeRoundedBox(0.11 * S, 0.14 * S, 0.05 * S, 0.02 * S, 1, 2.5), matBrass);
    knocker.position.set(0, wallBaseY + L.porchH + 0.96 * S, L.wallD * 0.5 + 0.10 * S);
    animGroup.add(doorPanel, knocker);

    // Porch Canopy, Columns & Hanging Lanterns
    const porchTopY = wallBaseY + L.floor1H - 0.18 * S;
    const porchRoof = markNamedPart(makeMesh('manor_porch_canopy', makeFlaredRoof(L.porchW + 0.36 * S, 0.56 * S, L.porchD + 0.34 * S, 0.10 * S, 0.04 * S, { ridgeAxis: 'z' }), matRoof));
    porchRoof.position.set(0, porchTopY, porchZ + 0.06 * S);
    animGroup.add(porchRoof);

    const porchPediment = makeMesh('manor_porch_pediment', makeRoundedBox(1.18 * S, 0.42 * S, 0.12 * S, 0.025 * S, 2, 2.5), matTrim);
    porchPediment.position.set(0, porchTopY + 0.18 * S, porchZ + L.porchD * 0.5 + 0.04 * S);
    animGroup.add(porchPediment);
    mountSurfaceDecal('manor_porch_crest', porchPediment, crestMat, [0.34 * S, 0.34 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });

    const colH = porchTopY - (wallBaseY + L.porchH) + 0.06 * S;
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, colH, 0.14 * S, 0.025 * S, 1, 2.5));
    const lanternCapGeo = makeLatheProfile([[0, 0], [0.10 * S, 0.02 * S], [0.06 * S, 0.10 * S], [0, 0.13 * S]], 6);
    const lanternGlassGeo = makeRoundedBox(0.11 * S, 0.16 * S, 0.11 * S, 0.02 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const px = sgn * (L.porchW * 0.43);
        const pz = porchZ + L.porchD * 0.42;
        const col = makeMesh(`manor_porch_col_${sgn > 0 ? 'l' : 'r'}`, colGeo, matTrim);
        col.position.set(px, wallBaseY + L.porchH + colH * 0.5 - 0.02 * S, pz);
        animGroup.add(col);
        makeStrutBetween(`manor_porch_brace_${sgn > 0 ? 'l' : 'r'}`, [px, porchTopY - 0.36 * S, pz], [px - sgn * 0.28 * S, porchTopY - 0.02 * S, pz], 0.032 * S, matTrim, { parent: animGroup, embed: 0.02 * S });

        const lx = px - sgn * 0.18 * S;
        const ly = porchTopY - 0.24 * S;
        makeStrutBetween(`manor_lantern_chain_${sgn > 0 ? 'l' : 'r'}`, [lx, porchTopY + 0.02 * S, pz], [lx, ly + 0.08 * S, pz], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        const lCap = makeMesh(`manor_lantern_cap_${sgn > 0 ? 'l' : 'r'}`, lanternCapGeo, matIron);
        lCap.position.set(lx, ly + 0.06 * S, pz);
        const lGlass = makeMesh(`manor_lantern_glow_${sgn > 0 ? 'l' : 'r'}`, lanternGlassGeo, matGlow, false);
        lGlass.position.set(lx, ly - 0.02 * S, pz);
        animGroup.add(lCap, lGlass);
    }
    colGeo.dispose(); lanternCapGeo.dispose(); lanternGlassGeo.dispose();

    // 6. Recessed Shuttered Gothic Windows (All 4 Sides, Ground & Upper Floor)
    const winFrameGeo = makeRecessedPanel(0.76 * S, 1.06 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.56 * S, 0.86 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winMullionVGeo = makeRoundedBox(0.05 * S, 0.84 * S, 0.05 * S, 0.008 * S, 1, 2.6);
    const winMullionHGeo = makeRoundedBox(0.54 * S, 0.05 * S, 0.05 * S, 0.008 * S, 1, 2.6);
    const winSillGeo = makeRoundedBox(0.88 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const shutterGeo = makeRoundedBox(0.24 * S, 0.98 * S, 0.05 * S, 0.015 * S, 1, 2.5);

    const mountWindow = (idTag, wx, wy, wz, ry, tilt, withShutters) => {
        const wf = makeMesh(`manor_win_frame_${idTag}`, winFrameGeo, matTrim);
        wf.position.set(wx, wy, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const nx = Math.sin(ry), nz = Math.cos(ry);
        const tx = Math.cos(ry), tz = -Math.sin(ry);

        const wg = makeMesh(`manor_win_glass_${idTag}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + nx * 0.02 * S, wy, wz + nz * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);

        const mv = makeMesh(`manor_win_mulv_${idTag}`, winMullionVGeo, matTrim);
        mv.position.set(wx + nx * 0.045 * S, wy, wz + nz * 0.045 * S);
        mv.rotation.set(0, ry, 0);
        mv.rotateX(tilt);

        const mh = makeMesh(`manor_win_mulh_${idTag}`, winMullionHGeo, matTrim);
        mh.position.set(wx + nx * 0.045 * S, wy + 0.08 * S, wz + nz * 0.045 * S);
        mh.rotation.set(0, ry, 0);
        mh.rotateX(tilt);

        const ws = makeMesh(`manor_win_sill_${idTag}`, winSillGeo, matStone);
        ws.position.set(wx + nx * 0.04 * S, wy - 0.54 * S, wz + nz * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, mv, mh, ws);

        if (withShutters) {
            for (const sgn of [-1, 1]) {
                const sh = makeMesh(`manor_win_shutter_${idTag}_${sgn > 0 ? 'l' : 'r'}`, shutterGeo, matTrim);
                sh.position.set(wx + tx * sgn * 0.50 * S + nx * 0.05 * S, wy, wz + tz * sgn * 0.50 * S + nz * 0.05 * S);
                sh.rotation.y = ry + sgn * 0.14;
                sh.rotation.z = (rand() - 0.5) * 0.09;
                animGroup.add(sh);
            }
        }
    };

    const win1Y = wallBaseY + 1.32 * S;
    const taper1 = 1 - 0.06 * ((win1Y - wallBaseY) / L.floor1H);
    const slope1Z = Math.atan2(L.wallD * 0.5 * 0.06, L.floor1H);
    const slope1X = Math.atan2(L.wallW * 0.5 * 0.06, L.floor1H);

    // Front ground windows (flanking porch; skip left-front if turret occupies corner)
    mountWindow('g_fr', -L.wallW * 0.32, win1Y, L.wallD * 0.5 * taper1 + 0.02 * S, 0, -slope1Z, true);
    if (!hasSpireAndFence) {
        mountWindow('g_fl', L.wallW * 0.32, win1Y, L.wallD * 0.5 * taper1 + 0.02 * S, 0, -slope1Z, true);
    }
    // Back ground windows (rich back_34 view)
    mountWindow('g_bl', L.wallW * 0.24, win1Y, -(L.wallD * 0.5 * taper1 + 0.02 * S), Math.PI, -slope1Z, true);
    mountWindow('g_br', -L.wallW * 0.24, win1Y, -(L.wallD * 0.5 * taper1 + 0.02 * S), Math.PI, -slope1Z, true);
    // Side ground windows
    mountWindow('g_r', -(L.wallW * 0.5 * taper1 + 0.02 * S), win1Y, 0.15 * S, -Math.PI * 0.5, -slope1X, true);
    mountWindow('g_l', L.wallW * 0.5 * taper1 + 0.02 * S, win1Y, -0.35 * S, Math.PI * 0.5, -slope1X, false);

    if (floors === 2) {
        const win2Y = beltY + L.floor2H * 0.54;
        const taper2 = 1 - 0.07 * ((win2Y - beltY) / L.floor2H);
        const slope2Z = Math.atan2(L.upperD * 0.5 * 0.07, L.floor2H);
        const slope2X = Math.atan2(L.upperW * 0.5 * 0.07, L.floor2H);
        mountWindow('u_fc', 0, win2Y, L.upperD * 0.5 * taper2 + 0.02 * S, 0, -slope2Z, true);
        mountWindow('u_fr', -L.upperW * 0.30, win2Y, L.upperD * 0.5 * taper2 + 0.02 * S, 0, -slope2Z, false);
        mountWindow('u_bc', 0, win2Y, -(L.upperD * 0.5 * taper2 + 0.02 * S), Math.PI, -slope2Z, true);
        mountWindow('u_r', -(L.upperW * 0.5 * taper2 + 0.02 * S), win2Y, 0, -Math.PI * 0.5, -slope2X, true);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); winMullionVGeo.dispose();
    winMullionHGeo.dispose(); winSillGeo.dispose(); shutterGeo.dispose();

    // 7. Hero Asymmetric Gothic Features (Corner Witch-Hat Turret, Crooked Chimney, Iron Fence, Dead Tree)
    const turretX = L.wallW * 0.44;
    const turretZ = L.wallD * 0.34;

    if (hasSpireAndFence) {
        // 7A. Octagonal Tapered Corner Turret + Witch-Hat Spire
        const turretShaftGeo = makeLatheProfile([
            [0, 0], [L.rTurret * 1.12, 0], [L.rTurret * 1.08, 0.48 * S],
            [L.rTurret * 0.98, 0.54 * S], [L.rTurret * 0.92, L.turretH - 0.14 * S],
            [L.rTurret * 1.06, L.turretH - 0.06 * S], [L.rTurret * 1.06, L.turretH], [0, L.turretH]
        ], 8);
        const turretShaft = markNamedPart(makeMesh('manor_corner_turret', turretShaftGeo, matStone));
        turretShaft.position.set(turretX, wallBaseY, turretZ);
        animGroup.add(turretShaft);

        const spireGeo = makeLatheProfile([
            [0, 0], [L.rTurret * 1.38, 0], [L.rTurret * 1.16, L.spireH * 0.18],
            [L.rTurret * 0.68, L.spireH * 0.54], [L.rTurret * 0.24, L.spireH * 0.86],
            [0.04 * S, L.spireH], [0, L.spireH]
        ], 8);
        const spireMesh = markNamedPart(makeMesh('manor_witch_hat_spire', spireGeo, matRoof));
        spireMesh.position.set(turretX, wallBaseY + L.turretH - 0.04 * S, turretZ);
        animGroup.add(spireMesh);

        // Spire iron finial & weathervane arrow
        const finialY = wallBaseY + L.turretH + L.spireH - 0.04 * S;
        makeStrutBetween('manor_spire_finial_rod', [turretX, finialY - 0.08 * S, turretZ], [turretX, finialY + 0.62 * S, turretZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const vaneOrb = makeMesh('manor_spire_orb', makeSmoothBlob(0.08 * S, { wSeg: 8, hSeg: 6, amp: 0.01 }), matBrass);
        vaneOrb.position.set(turretX, finialY + 0.26 * S, turretZ);
        const vaneBar = makeMesh('manor_weathervane_arrow', makeRoundedBox(0.56 * S, 0.05 * S, 0.04 * S, 0.01 * S, 1, 2.5), matIron);
        vaneBar.position.set(turretX, finialY + 0.44 * S, turretZ);
        vaneBar.rotation.y = 0.55;
        animGroup.add(vaneOrb, vaneBar);

        // Turret upper belfry glowing window
        const belfryY = wallBaseY + L.turretH - 0.58 * S;
        const belfryFrame = makeMesh('manor_turret_win_frame', makeRecessedPanel(0.46 * S, 0.66 * S, 0.16 * S, 0.06 * S, 0.08 * S, 0.014 * S), matTrim);
        belfryFrame.position.set(turretX + 0.26 * S, belfryY, turretZ + L.rTurret * 0.86);
        belfryFrame.rotation.y = 0.32;
        const belfryGlass = makeMesh('manor_turret_win_glow', makeRoundedBox(0.32 * S, 0.50 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
        belfryGlass.position.set(turretX + 0.27 * S, belfryY, turretZ + L.rTurret * 0.88);
        belfryGlass.rotation.y = 0.32;
        animGroup.add(belfryFrame, belfryGlass);

        // 7B. Crooked Stone Chimney on Back-Right Roof Slope
        const chimX = -activeTopW * 0.30;
        const chimZ = -activeTopD * 0.24;
        const chimH = L.totalWallH + L.pitchH + 0.55 * S;
        const chimney = markNamedPart(makeMesh('manor_crooked_chimney', makeRoundedBox(0.68 * S, chimH, 0.68 * S, 0.05 * S, 2, 2.5, 0.86), matStone));
        chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
        chimney.rotation.z = 0.055;
        const chimCrown = makeMesh('manor_chimney_crown', makeRoundedBox(0.86 * S, 0.18 * S, 0.86 * S, 0.04 * S, 2, 2.5), matStone);
        chimCrown.position.set(chimX - Math.sin(0.055) * chimH * 0.48, wallBaseY + chimH + 0.02 * S, chimZ);
        chimCrown.rotation.z = 0.055;
        animGroup.add(chimney, chimCrown);

        const potGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.09 * S, 0.32 * S], [0.12 * S, 0.36 * S], [0, 0.36 * S]], 8);
        for (const dx of [-0.15 * S, 0.15 * S]) {
            const pot = makeMesh(`manor_chimney_pot_${dx > 0 ? 'l' : 'r'}`, potGeo, matTrim);
            pot.position.set(chimX - Math.sin(0.055) * chimH * 0.48 + dx, wallBaseY + chimH + 0.08 * S, chimZ);
            pot.rotation.z = 0.055;
            animGroup.add(pot);
        }
        potGeo.dispose();

        // 7C. Wrought-Iron Plinth Fence (Strictly Clamped Inside Plinth Bounds, Open Front Entry)
        const fHalfW = L.plinthW * 0.5 - 0.22 * S;
        const fHalfD = L.plinthD * 0.5 - 0.22 * S;
        const postH = 0.78 * S;
        const stonePostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, postH, 0.24 * S, 0.03 * S, 1, 2.5));
        const postCapGeo = makeRoundedBox(0.30 * S, 0.08 * S, 0.30 * S, 0.02 * S, 1, 2.5);
        const picketGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.58 * S], [0.038 * S, 0.64 * S], [0, 0.74 * S]], 6);

        const gateHalfGap = 0.88 * S;
        const fencePosts = [
            ['fl_corner', fHalfW, fHalfD],
            ['fr_corner', -fHalfW, fHalfD],
            ['fl_gate', gateHalfGap, fHalfD],
            ['fr_gate', -gateHalfGap, fHalfD],
            ['bl_corner', fHalfW, -fHalfD],
            ['br_corner', -fHalfW, -fHalfD]
        ];
        for (const [tag, px, pz] of fencePosts) {
            const sp = makeMesh(`manor_fence_pillar_${tag}`, stonePostGeo, matStone);
            sp.position.set(px, turfTopY + postH * 0.5 - 0.04 * S, pz);
            const sc = makeMesh(`manor_fence_cap_${tag}`, postCapGeo, matStone);
            sc.position.set(px, turfTopY + postH - 0.02 * S, pz);
            animGroup.add(sp, sc);
        }

        const buildFenceSpan = (spanTag, pA, pB, pickets) => {
            for (const railY of [turfTopY + 0.16 * S, turfTopY + 0.52 * S]) {
                makeStrutBetween(`manor_fence_rail_${spanTag}_${railY > turfTopY + 0.3 * S ? 't' : 'b'}`, [pA[0], railY, pA[1]], [pB[0], railY, pB[1]], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
            }
            for (let k = 1; k <= pickets; k++) {
                const t = k / (pickets + 1);
                const px = pA[0] + (pB[0] - pA[0]) * t;
                const pz = pA[1] + (pB[1] - pA[1]) * t;
                const pk = makeMesh(`manor_picket_${spanTag}_${k}`, picketGeo, matIron);
                pk.position.set(px, turfTopY - 0.02 * S, pz);
                animGroup.add(pk);
            }
        };
        buildFenceSpan('front_l', [gateHalfGap, fHalfD], [fHalfW, fHalfD], 5);
        buildFenceSpan('front_r', [-fHalfW, fHalfD], [-gateHalfGap, fHalfD], 5);
        buildFenceSpan('side_l', [fHalfW, fHalfD], [fHalfW, -fHalfD], 8);
        buildFenceSpan('side_r', [-fHalfW, fHalfD], [-fHalfW, -fHalfD], 8);
        stonePostGeo.dispose(); postCapGeo.dispose(); picketGeo.dispose();

        // 7D. Gnarled Dead Tree on Back-Right Plinth Corner (Strictly Clamped Inside Plinth)
        const treeRes = makeBranchingTree('manor_gnarled_tree', matBark, {
            trunkHeight: 2.35 * S, baseRadius: 0.18 * S, rootFlare: 1.65,
            branchCount: 4, subBranches: 2, lean: 0.14, seed: 404
        });
        treeRes.group.position.set(-L.plinthW * 0.5 + 0.68 * S, turfTopY - 0.03 * S, L.plinthD * 0.5 - 1.15 * S);
        treeRes.group.rotation.y = 0.65;
        animGroup.add(treeRes.group);
    }

    // 8. Chunky Vinyl Autumn Pumpkins & Shrubs Flanking Porch Steps (Clamped Inside Plinth)
    const rPumpkin = 0.19 * S;
    const pumpkinGeo = makeSmoothBlob(rPumpkin, { wSeg: 10, hSeg: 8, amp: 0.07, scaleX: 1.18, scaleY: 0.84, scaleZ: 1.18 });
    const stemGeo = makeLatheProfile([[0, 0], [0.035 * S, 0], [0.025 * S, 0.09 * S], [0, 0.11 * S]], 6);
    for (const [idx, px, pz, sc] of [
        [1, 1.02 * S, porchZ + L.porchD * 0.5 + 0.12 * S, 1.0],
        [2, -0.96 * S, porchZ + L.porchD * 0.5 + 0.18 * S, 0.82]
    ]) {
        const pMesh = makeMesh(`manor_pumpkin_${idx}`, pumpkinGeo, matPumpkin);
        pMesh.scale.setScalar(sc);
        pMesh.position.set(px, turfTopY + rPumpkin * 0.72 * sc, pz);
        const sMesh = makeMesh(`manor_pumpkin_stem_${idx}`, stemGeo, matBark);
        sMesh.scale.setScalar(sc);
        sMesh.position.set(px, turfTopY + rPumpkin * 1.44 * sc, pz);
        sMesh.rotation.z = 0.18 * (idx === 1 ? 1 : -1);
        animGroup.add(pMesh, sMesh);
    }
    pumpkinGeo.dispose(); stemGeo.dispose();

    // 9. Standard Building Sockets (Bounded-Autonomy Protocol)
    addSocket('front_entry', animGroup, [0, wallBaseY + L.porchH, porchZ + L.porchD * 0.5 + 0.45 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, ridgeY + 0.34 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('window_sill_1', animGroup, [-L.wallW * 0.32, win1Y - 0.50 * S, L.wallD * 0.5 * taper1 + 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    // 10. Low-Poly Analytical Physics Colliders (4–5 total, with OBB roof slopes)
    addCollider({
        name: 'col_manor_plinth', type: 'box', parentNode: animGroup,
        center: [0, (L.plinthH + L.turfH * 0.5) * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, (L.plinthH + L.turfH * 0.5) * 0.5, L.plinthD * 0.5],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_manor_body', type: 'box', parentNode: animGroup,
        center: [0, wallBaseY + L.totalWallH * 0.5, 0],
        halfExtents: [L.wallW * 0.5, L.totalWallH * 0.5, L.wallD * 0.5],
        layer: 'architecture'
    });
    const roofSlopeAng = Math.atan2(L.pitchH, L.roofD * 0.5);
    const roofSlopeLen = Math.hypot(L.pitchH, L.roofD * 0.5);
    addCollider({
        name: 'col_manor_roof_front', type: 'box', parentNode: animGroup,
        center: [0, roofBaseY + L.pitchH * 0.5, L.roofD * 0.25],
        rot: [roofSlopeAng, 0, 0],
        halfExtents: [L.roofW * 0.5, 0.14 * S, roofSlopeLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_manor_roof_back', type: 'box', parentNode: animGroup,
        center: [0, roofBaseY + L.pitchH * 0.5, -L.roofD * 0.25],
        rot: [-roofSlopeAng, 0, 0],
        halfExtents: [L.roofW * 0.5, 0.14 * S, roofSlopeLen * 0.5],
        layer: 'architecture'
    });
    if (hasSpireAndFence) {
        addCollider({
            name: 'col_manor_turret', type: 'capsule', parentNode: animGroup,
            center: [turretX, wallBaseY + (L.turretH + L.spireH) * 0.5, turretZ],
            radius: L.rTurret * 1.05,
            height: L.turretH + L.spireH,
            axis: 'y',
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}