// Asset: fractured_stone_aqueduct | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Two-tier fractured Roman stone aqueduct ruin with water cascade, recessed catch basin, bronze braziers, and mossy rubble.
export const meta = {
    id: 'fractured_stone_aqueduct',
    name: 'Fractured Stone Aqueduct',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_ruin', 'water_channel', 'night_torches', 'equippable_sockets'],
    sceneTags: ['aqueduct', 'ruin', 'greco_roman', 'stone', 'arch', 'water', 'fractured', 'architecture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'travertine_moss', options: ['travertine_moss', 'sandstone_arid', 'basalt_twilight'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasUpperArcade: { type: 'boolean', group: 'structure', default: true },
        hasBraziersAndVines: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Travertine Ruin', values: { colorway: 'travertine_moss', accentColor: '', archSpan: 1.0, hasUpperArcade: true, hasBraziersAndVines: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Single-Tier Remnant', values: { colorway: 'sandstone_arid', accentColor: '', archSpan: 0.85, hasUpperArcade: false, hasBraziersAndVines: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Double Arcade', values: { colorway: 'travertine_moss', accentColor: '', archSpan: 1.15, hasUpperArcade: true, hasBraziersAndVines: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Torchlit Basalt Ruin', values: { colorway: 'basalt_twilight', accentColor: '#FF9E2C', archSpan: 1.05, hasUpperArcade: true, hasBraziersAndVines: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Arid Viaduct', values: { colorway: 'sandstone_arid', accentColor: '#FFBE42', archSpan: 0.95, hasUpperArcade: true, hasBraziersAndVines: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['roman_marble_forum_arch', 'classical_amphitheater_ruin', 'weathered_stone_fountain', 'cypress_terrace_grove'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['travertine_moss', 'sandstone_arid', 'basalt_twilight'], 'travertine_moss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archSpan = clamp(options.archSpan, 0.85, 1.15, 1.0);
    const hasUpperArcade = options.hasUpperArcade !== undefined ? Boolean(options.hasUpperArcade) : true;
    const hasBraziersAndVines = options.hasBraziersAndVines !== undefined ? Boolean(options.hasBraziersAndVines) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archSpan, hasUpperArcade, hasBraziersAndVines, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        travertine_moss: {
            stone: '#C9BFA9', stoneDark: '#7C786E', trim: '#E0D6C3',
            bronze: '#B88946', water: '#4EC2D8', moss: '#4C8C44', glow: '#FF9E2C'
        },
        sandstone_arid: {
            stone: '#D6B180', stoneDark: '#8F6F49', trim: '#E8CCA2',
            bronze: '#C49448', water: '#3FAEC4', moss: '#7A8A45', glow: '#FFBE42'
        },
        basalt_twilight: {
            stone: '#6B727E', stoneDark: '#3E444F', trim: '#98A1B0',
            bronze: '#C99B50', water: '#3B9AC2', moss: '#3B7352', glow: '#FF8C32'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.travertine_moss;
    const glowHex = resolveHex(accentColor, pal.glow);

    const pierSpacing = 2.65 * S * archSpan;
    const L = strictLayout({
        S, archSpan, hasUpperArcade, hasBraziersAndVines,
        plinthW: pierSpacing * 2 + 2.55 * S,
        plinthH: 0.34 * S,
        plinthD: 3.15 * S,
        pierSpacing,
        pierW: 1.08 * S,
        pierD: 1.32 * S,
        pierH: 2.65 * S,
        brokenPierH: 1.78 * S,
        archR: (pierSpacing - 1.08 * S) * 0.5,
        archDepth: 1.16 * S,
        spandrelTopPad: 0.42 * S,
        corniceH: 0.24 * S,
        channelW: 0.88 * S,
        parapetW: 0.20 * S,
        parapetH: 0.36 * S,
        upperPierH: 1.32 * S,
        upperPierW: 0.58 * S,
        upperPierD: 0.96 * S,
        upperCorniceH: 0.18 * S
    });

    const smooth = roleProfile.smoothness || 2.42;
    const matStone = makeMat('mat_aq_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matStoneDark = makeMat('mat_aq_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.91, metalness: 0.03, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_aq_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.04, weathering: 'subtle'
    });
    const matBronze = makeMat('mat_aq_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWater = makeMat('mat_aq_water', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.82, depthWrite: false
    });
    const matMoss = makeMat('mat_aq_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.82, metalness: 0.02
    });
    const matEmber = makeMat('mat_aq_ember', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.travertine_moss;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_aq_stone) matByName.mat_aq_stone.color.set(p.stone);
        if (matByName.mat_aq_stone_dark) matByName.mat_aq_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_aq_trim) matByName.mat_aq_trim.color.set(p.trim);
        if (matByName.mat_aq_bronze) matByName.mat_aq_bronze.color.set(p.bronze);
        if (matByName.mat_aq_water) matByName.mat_aq_water.color.set(p.water);
        if (matByName.mat_aq_moss) matByName.mat_aq_moss.color.set(p.moss);
        if (matByName.mat_aq_ember) {
            matByName.mat_aq_ember.color.set(g);
            setDayEmissive(matByName.mat_aq_ember, g, 0.32);
            setNightEmissive(matByName.mat_aq_ember, g, 1.55);
        }
    });

    // ---- 1. Stepped Miniature Diorama Plinth & Catch Basin ----
    const baseCollar = makeMesh('aqueduct_plinth_collar', makeRoundedBox(L.plinthW + 0.34 * S, 0.16 * S, L.plinthD + 0.34 * S, 0.06 * S, 2, smooth), matStoneDark);
    baseCollar.position.set(0, 0.08 * S, 0);
    animGroup.add(baseCollar);

    const plinth = markNamedPart(makeMesh('aqueduct_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, smooth), matStone));
    plinth.position.set(0, L.plinthH * 0.5 + 0.02 * S, 0);
    animGroup.add(plinth);
    const deckY = L.plinthH + 0.02 * S;

    const basinX = L.pierSpacing * 0.56;
    const basinW = Math.min(L.archR * 1.38, 1.68 * S);
    const basinD = 1.62 * S;
    const basinMesh = markNamedPart(makeMesh('aqueduct_catch_basin', makeRecessedPanel(basinW, 0.24 * S, basinD, 0.18 * S, 0.14 * S, 0.03 * S, { upAxis: '+y' }), matStoneDark));
    basinMesh.position.set(basinX, deckY + 0.08 * S, 0);
    animGroup.add(basinMesh);

    const poolWater = makeMesh('aqueduct_basin_pool', makeRoundedBox(basinW - 0.38 * S, 0.06 * S, basinD - 0.38 * S, 0.02 * S, 1, 2.4), matWater, false);
    poolWater.position.set(basinX, deckY + 0.13 * S, 0);
    animGroup.add(poolWater);

    // ---- 2. Lower Tier: Three Roman Piers (Left Intact, Center Intact, Right Fractured) ----
    const pierConfigs = [
        { tag: 'l', x: -L.pierSpacing, h: L.pierH, broken: false },
        { tag: 'c', x: 0, h: L.pierH, broken: false },
        { tag: 'r', x: L.pierSpacing, h: L.brokenPierH, broken: true }
    ];

    let centerPierMesh = null;
    for (const pc of pierConfigs) {
        const ped = makeMesh(`aqueduct_pier_pedestal_${pc.tag}`, makeRoundedBox(L.pierW + 0.26 * S, 0.34 * S, L.pierD + 0.26 * S, 0.06 * S, 2, smooth), matStoneDark);
        ped.position.set(pc.x, deckY + 0.15 * S, 0);
        animGroup.add(ped);

        const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, pc.h, L.pierD, 0.06 * S, 2, smooth, 0.94));
        const shaft = markNamedPart(makeMesh(`aqueduct_pier_shaft_${pc.tag}`, shaftGeo, matStone));
        shaft.position.set(pc.x, deckY + pc.h * 0.5 - 0.02 * S, 0);
        animGroup.add(shaft);
        if (pc.tag === 'c') centerPierMesh = shaft;

        for (let qi = 0; qi < (pc.broken ? 2 : 3); qi++) {
            const qy = deckY + (0.62 + qi * 0.68) * S;
            const qSide = qi % 2 === 0 ? 1 : -1;
            const quoin = makeMesh(`aqueduct_pier_quoin_${pc.tag}_${qi + 1}`, makeRoundedBox(0.24 * S, 0.26 * S, L.pierD + 0.08 * S, 0.03 * S, 1, 2.5), matTrim);
            quoin.position.set(pc.x + qSide * (L.pierW * 0.44), qy, 0);
            animGroup.add(quoin);
        }

        if (!pc.broken) {
            const cap = makeMesh(`aqueduct_pier_capital_${pc.tag}`, makeRoundedBox(L.pierW + 0.24 * S, 0.24 * S, L.pierD + 0.24 * S, 0.05 * S, 2, smooth), matTrim);
            cap.position.set(pc.x, deckY + pc.h - 0.08 * S, 0);
            animGroup.add(cap);
        } else {
            const fracTopY = deckY + pc.h - 0.06 * S;
            for (const [fi, dx, dz, fw, fh, fd, tilt] of [
                [1, -0.22 * S, 0.14 * S, 0.56 * S, 0.34 * S, 0.64 * S, 0.14],
                [2, 0.24 * S, -0.16 * S, 0.50 * S, 0.24 * S, 0.58 * S, -0.18],
                [3, 0.02 * S, -0.28 * S, 0.44 * S, 0.18 * S, 0.42 * S, 0.10]
            ]) {
                const fGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(fw, fh, fd, 0.04 * S, 1, 2.2)));
                const fBlock = makeMesh(`aqueduct_broken_pier_cap_${fi}`, fGeo, fi === 2 ? matStoneDark : matStone);
                fBlock.position.set(pc.x + dx, fracTopY + fh * 0.42, dz);
                fBlock.rotation.set(tilt * 0.5, (rand() - 0.5) * 0.22, tilt);
                animGroup.add(fBlock);
            }
        }
    }

    // Center Pier Recessed Classical Medallion Plaques (+Z front & -Z back for 4-view detail)
    const crestDecalMat = makeCanvasDecal('mat_aq_roman_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#3A352C';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 8;
        for (let a = 0; a < 8; a++) {
            const ang = (a / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.16, h * 0.5 + Math.sin(ang) * h * 0.16);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.34, h * 0.5 + Math.sin(ang) * h * 0.34);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = pal.bronze;
        ctx2d.font = 'bold 64px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AQVA', w * 0.5, h * 0.5, w * 0.56);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.44, metalness: 0.24 });

    const plaqueY = deckY + L.pierH * 0.52;
    const plaqueTaper = 1 - 0.06 * ((plaqueY - deckY) / L.pierH);
    for (const sz of [1, -1]) {
        const plaqueHost = makeMesh(`aqueduct_center_plaque_${sz > 0 ? 'f' : 'b'}`, makeRecessedPanel(0.68 * S, 0.68 * S, 0.16 * S, 0.08 * S, 0.07 * S, 0.02 * S, { upAxis: sz > 0 ? '+z' : '-z' }), matTrim);
        plaqueHost.position.set(0, plaqueY, sz * (L.pierD * 0.5 * plaqueTaper + 0.03 * S));
        animGroup.add(plaqueHost);
        mountSurfaceDecal(`aqueduct_roman_medallion_${sz > 0 ? 'f' : 'b'}`, plaqueHost, crestDecalMat, [0.46 * S, 0.46 * S], {
            face: sz > 0 ? '+z' : '-z', shape: 'circle', insideRecess: true, surfaceOffset: 0.008 * S, parent: animGroup
        });
    }

    // ---- 3. Lower Arches (Left Complete Arch + Right Fractured Arch Stubs) ----
    const springY = deckY + L.pierH - 0.12 * S;
    const archTopH = L.archR + L.spandrelTopPad;
    const spanHalf = L.archR + 0.14 * S;
    const archSegs = lodSeg(14, 10);

    // Intact Left Arch Spandrel
    const leftArchPts = [[-spanHalf, 0], [-spanHalf, archTopH], [spanHalf, archTopH], [spanHalf, 0]];
    for (let i = 0; i <= archSegs; i++) {
        const ang = (i / archSegs) * Math.PI;
        leftArchPts.push([Math.cos(ang) * L.archR, Math.sin(ang) * L.archR]);
    }
    const leftArchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leftArchPts, L.archDepth, 0.04 * S, { axis: 'z', cornerRadius: 0.02 * S, bevelSegments: 2 }));
    const leftArch = markNamedPart(makeMesh('aqueduct_lower_arch_intact', leftArchGeo, matStone));
    leftArch.position.set(-L.pierSpacing * 0.5, springY, 0);
    animGroup.add(leftArch);

    // Protruding Roman Keystone on Left Arch
    const keystone = markNamedPart(makeMesh('aqueduct_lower_keystone', bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.44 * S, L.archDepth + 0.16 * S, 0.04 * S, 2, 2.4, 1.18)), matTrim));
    keystone.position.set(-L.pierSpacing * 0.5, springY + L.archR + 0.16 * S, 0);
    animGroup.add(keystone);

    // Bronze Spandrel Tie-Clamps (Front & Back)
    const clampGeo = makeRoundedBox(0.18 * S, 0.18 * S, 0.08 * S, 0.03 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        for (const cx of [-L.pierSpacing * 0.78, -L.pierSpacing * 0.22]) {
            const cl = makeMesh(`aqueduct_bronze_clamp_${cx < -L.pierSpacing * 0.5 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matBronze);
            cl.position.set(cx, springY + archTopH * 0.62, sz * (L.archDepth * 0.5 + 0.02 * S));
            animGroup.add(cl);
        }
    }
    clampGeo.dispose();

    // Right Span — Fractured Left Stub (Cantilevering off Center Pier)
    const stubLeftPts = [[-spanHalf, 0], [-spanHalf, archTopH], [0.06 * S, archTopH], [0.16 * S, archTopH * 0.78], [-0.04 * S, L.archR * 0.96]];
    for (let i = Math.floor(archSegs * 0.48); i <= archSegs; i++) {
        const ang = (i / archSegs) * Math.PI;
        stubLeftPts.push([Math.cos(ang) * L.archR, Math.sin(ang) * L.archR]);
    }
    const stubLeftGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(stubLeftPts, L.archDepth, 0.035 * S, { axis: 'z', cornerRadius: 0.015 * S, bevelSegments: 1 })));
    const stubLeft = markNamedPart(makeMesh('aqueduct_broken_arch_stub_l', stubLeftGeo, matStone));
    stubLeft.position.set(L.pierSpacing * 0.5, springY, 0);
    animGroup.add(stubLeft);

    // Right Span — Fractured Right Stub (Rising from Broken Right Pier)
    const rightStubPts = [
        [spanHalf, -0.46 * S],
        [spanHalf, 0.34 * S],
        [L.archR * 0.58, 0.54 * S],
        [L.archR * 0.44, 0.30 * S],
        [L.archR * 0.88, -0.10 * S],
        [L.archR * 0.98, -0.46 * S]
    ];
    const rightStubGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(rightStubPts, L.archDepth * 0.96, 0.03 * S, { axis: 'z', cornerRadius: 0.015 * S, bevelSegments: 1 })));
    const rightStub = markNamedPart(makeMesh('aqueduct_broken_arch_stub_r', rightStubGeo, matStoneDark));
    rightStub.position.set(L.pierSpacing * 0.5, springY - 0.34 * S, 0);
    animGroup.add(rightStub);

    // ---- 4. Mid-Level Cornice, Parapets, Water Channel & Cascade ----
    const midDeckY = springY + archTopH;
    const intactStartX = -L.pierSpacing - L.pierW * 0.58;
    const intactEndX = L.pierSpacing * 0.5 + 0.10 * S;
    const intactLen = intactEndX - intactStartX;
    const intactMidX = (intactStartX + intactEndX) * 0.5;

    const midCornice = markNamedPart(makeMesh('aqueduct_mid_cornice', makeRoundedBox(intactLen, L.corniceH, L.pierD + 0.24 * S, 0.05 * S, 2, smooth), matTrim));
    midCornice.position.set(intactMidX, midDeckY + L.corniceH * 0.5 - 0.02 * S, 0);
    animGroup.add(midCornice);

    const specusFloorY = midDeckY + L.corniceH - 0.02 * S;
    let cascadeStartY = specusFloorY + 0.14 * S;
    let cascadeStartX = intactEndX - 0.06 * S;
    let topDeckY = specusFloorY + L.parapetH;

    if (!hasUpperArcade) {
        // Single-tier mode: primary water channel sits directly on mid-level cornice
        for (const sz of [-1, 1]) {
            const para = makeMesh(`aqueduct_mid_parapet_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(intactLen - 0.08 * S, L.parapetH, L.parapetW, 0.04 * S, 2, smooth), matStone);
            para.position.set(intactMidX, specusFloorY + L.parapetH * 0.5 - 0.02 * S, sz * (L.channelW * 0.5 + L.parapetW * 0.46));
            animGroup.add(para);
        }
        const midWater = makeMesh('aqueduct_channel_water', makeRoundedBox(intactLen - 0.12 * S, 0.16 * S, L.channelW - 0.04 * S, 0.03 * S, 1, 2.4), matWater, false);
        midWater.position.set(intactMidX, specusFloorY + 0.10 * S, 0);
        animGroup.add(midWater);
    } else {
        // ---- 5. Upper Tier Roman Arcade (Double-Tier Pont du Gard Silhouette) ----
        const upperSpacing = L.pierSpacing * 0.56;
        const upperXs = [-L.pierSpacing + 0.06 * S, -L.pierSpacing * 0.44, 0.14 * S];
        const uArchR = (upperSpacing - L.upperPierW) * 0.5;
        const uSpringY = specusFloorY + L.upperPierH - 0.10 * S;
        const uArchTopH = uArchR + 0.28 * S;

        for (let ui = 0; ui < upperXs.length; ui++) {
            const ux = upperXs[ui];
            const isLast = ui === upperXs.length - 1;
            const uh = isLast ? L.upperPierH * 0.92 : L.upperPierH;
            const uPier = markNamedPart(makeMesh(`aqueduct_upper_pier_${ui + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(L.upperPierW, uh, L.upperPierD, 0.04 * S, 2, smooth, 0.94)), matStone));
            uPier.position.set(ux, specusFloorY + uh * 0.5 - 0.02 * S, 0);
            animGroup.add(uPier);

            const uCap = makeMesh(`aqueduct_upper_cap_${ui + 1}`, makeRoundedBox(L.upperPierW + 0.14 * S, 0.14 * S, L.upperPierD + 0.14 * S, 0.03 * S, 1, 2.5), matTrim);
            uCap.position.set(ux, specusFloorY + uh - 0.05 * S, 0);
            animGroup.add(uCap);
        }

        // Two Upper Arches (1st intact, 2nd intact-to-fractured lip)
        const uHalf = uArchR + 0.08 * S;
        const uPts = [[-uHalf, 0], [-uHalf, uArchTopH], [uHalf, uArchTopH], [uHalf, 0]];
        for (let i = 0; i <= 10; i++) {
            const ang = (i / 10) * Math.PI;
            uPts.push([Math.cos(ang) * uArchR, Math.sin(ang) * uArchR]);
        }
        const uArchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(uPts, L.upperPierD - 0.08 * S, 0.03 * S, { axis: 'z', cornerRadius: 0.015 * S, bevelSegments: 1 }));
        for (let ai = 0; ai < 2; ai++) {
            const ax = (upperXs[ai] + upperXs[ai + 1]) * 0.5;
            const ua = markNamedPart(makeMesh(`aqueduct_upper_arch_${ai + 1}`, uArchGeo, matStone));
            ua.position.set(ax, uSpringY, 0);
            animGroup.add(ua);
        }
        uArchGeo.dispose();

        // Fractured Upper Stub Jutting Past Pier 3
        const uStubPts = [[-0.08 * S, 0], [-0.08 * S, uArchTopH], [0.58 * S, uArchTopH * 0.92], [0.76 * S, uArchTopH * 0.45], [0.36 * S, 0.08 * S]];
        const uStubGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(uStubPts, L.upperPierD - 0.10 * S, 0.025 * S, { axis: 'z', bevelSegments: 1 })));
        const uStub = makeMesh('aqueduct_upper_fractured_stub', uStubGeo, matStoneDark);
        uStub.position.set(upperXs[2] + L.upperPierW * 0.36, uSpringY, 0);
        animGroup.add(uStub);

        // Upper Cornice & Top Specus Water Trough
        const uDeckY = uSpringY + uArchTopH;
        const uStartX = upperXs[0] - L.upperPierW * 0.65;
        const uEndX = upperXs[2] + 0.72 * S;
        const uLen = uEndX - uStartX;
        const uMidX = (uStartX + uEndX) * 0.5;

        const uCornice = markNamedPart(makeMesh('aqueduct_upper_cornice', makeRoundedBox(uLen, L.upperCorniceH, L.upperPierD + 0.22 * S, 0.04 * S, 2, smooth), matTrim));
        uCornice.position.set(uMidX, uDeckY + L.upperCorniceH * 0.5 - 0.02 * S, 0);
        animGroup.add(uCornice);

        const uFloorY = uDeckY + L.upperCorniceH - 0.02 * S;
        for (const sz of [-1, 1]) {
            const up = makeMesh(`aqueduct_upper_parapet_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(uLen - 0.08 * S, L.parapetH * 0.88, 0.16 * S, 0.03 * S, 2, smooth), matStone);
            up.position.set(uMidX, uFloorY + L.parapetH * 0.42 - 0.02 * S, sz * (L.upperPierD * 0.36));
            animGroup.add(up);
        }

        const upperWater = makeMesh('aqueduct_upper_water', makeRoundedBox(uLen - 0.10 * S, 0.14 * S, L.upperPierD * 0.54, 0.02 * S, 1, 2.4), matWater, false);
        upperWater.position.set(uMidX, uFloorY + 0.09 * S, 0);
        animGroup.add(upperWater);

        cascadeStartY = uFloorY + 0.10 * S;
        cascadeStartX = uEndX - 0.06 * S;
        topDeckY = uFloorY + L.parapetH * 0.88;
    }

    // ---- 6. Arching Water Cascade & Basin Splash ----
    const cascadePts = [
        [cascadeStartX - 0.12 * S, cascadeStartY, 0],
        [cascadeStartX + 0.28 * S, cascadeStartY - 0.18 * S, 0],
        [(cascadeStartX + basinX) * 0.52, (cascadeStartY + deckY) * 0.58, 0.04 * S],
        [basinX - 0.06 * S, deckY + 0.72 * S, 0.02 * S],
        [basinX, deckY + 0.10 * S, 0]
    ];
    const cascadeGeo = makeTaperedTube(cascadePts, [0.16 * S, 0.18 * S, 0.15 * S, 0.17 * S, 0.22 * S], lodSeg(18, 12), lodSeg(8, 6), {
        profile: 'ribbon', aspect: 0.42, normalHint: [0, 0, 1]
    });
    animGroup.add(markNamedPart(makeMesh('aqueduct_water_cascade', cascadeGeo, matWater, false)));

    const splashFoam = makeMesh('aqueduct_basin_splash', makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.45, scaleY: 0.42, scaleZ: 1.35 }), matWater, false);
    splashFoam.position.set(basinX, deckY + 0.16 * S, 0);
    animGroup.add(splashFoam);

    // ---- 7. Grounded Fallen Masonry & Keystone Rubble (Clamped Inside Plinth) ----
    const maxRubbleX = L.plinthW * 0.5 - 0.55 * S;
    const maxRubbleZ = L.plinthD * 0.5 - 0.48 * S;
    const rubbleSpecs = [
        { x: L.pierSpacing * 0.22, z: 0.92 * S, w: 0.54 * S, h: 0.32 * S, d: 0.44 * S, ry: 0.42, mat: matStone },
        { x: L.pierSpacing * 0.88, z: -0.82 * S, w: 0.48 * S, h: 0.38 * S, d: 0.46 * S, ry: -0.65, mat: matTrim },
        { x: L.pierSpacing * 0.74, z: 0.96 * S, w: 0.42 * S, h: 0.26 * S, d: 0.36 * S, ry: 1.12, mat: matStoneDark },
        { x: -L.pierSpacing * 0.46, z: -0.94 * S, w: 0.46 * S, h: 0.28 * S, d: 0.38 * S, ry: -0.35, mat: matStone }
    ];
    for (let ri = 0; ri < rubbleSpecs.length; ri++) {
        const rb = rubbleSpecs[ri];
        const rx = clamp(rb.x, -maxRubbleX, maxRubbleX, 0);
        const rz = clamp(rb.z, -maxRubbleZ, maxRubbleZ, 0);
        const rbGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(rb.w, rb.h, rb.d, 0.04 * S, 1, 2.2)));
        const rbMesh = makeMesh(`aqueduct_fallen_rubble_${ri + 1}`, rbGeo, rb.mat);
        rbMesh.position.set(rx, deckY + rb.h * 0.44, rz);
        rbMesh.rotation.set((rand() - 0.5) * 0.12, rb.ry, (rand() - 0.5) * 0.14);
        animGroup.add(rbMesh);
    }

    // ---- 8. Optional Bronze Tripod Braziers & Moss/Ivy Cushions ----
    if (hasBraziersAndVines) {
        const brazierBowlGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0.02 * S], [0.28 * S, 0.16 * S], [0.30 * S, 0.24 * S],
            [0.24 * S, 0.24 * S], [0.18 * S, 0.10 * S], [0, 0.08 * S]
        ], lodSeg(14, 10));
        const emberGeo = makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.18, scaleX: 1.05, scaleY: 0.85, scaleZ: 1.05 });

        const brazierSpots = [
            { tag: 'plinth', x: clamp(-L.pierSpacing * 0.52, -maxRubbleX, maxRubbleX, -1.2 * S), y: deckY, z: clamp(0.95 * S, -maxRubbleZ, maxRubbleZ, 0.85 * S) },
            { tag: 'upper', x: -L.pierSpacing - 0.12 * S, y: specusFloorY, z: 0.44 * S }
        ];
        for (const bs of brazierSpots) {
            const bowlY = bs.y + 0.52 * S;
            const bowl = markNamedPart(makeMesh(`aqueduct_brazier_bowl_${bs.tag}`, brazierBowlGeo, matBronze));
            bowl.position.set(bs.x, bowlY, bs.z);
            animGroup.add(bowl);

            const ember = makeMesh(`aqueduct_brazier_ember_${bs.tag}`, emberGeo, matEmber, false);
            ember.position.set(bs.x, bowlY + 0.18 * S, bs.z);
            animGroup.add(ember);

            for (let li = 0; li < 3; li++) {
                const ang = (li / 3) * Math.PI * 2 + 0.35;
                makeStrutBetween(
                    `aqueduct_brazier_leg_${bs.tag}_${li + 1}`,
                    [bs.x + Math.cos(ang) * 0.24 * S, bs.y - 0.02 * S, bs.z + Math.sin(ang) * 0.24 * S],
                    [bs.x + Math.cos(ang) * 0.14 * S, bowlY + 0.06 * S, bs.z + Math.sin(ang) * 0.14 * S],
                    0.028 * S, matBronze, { parent: animGroup, embed: 0.025 * S }
                );
            }
        }
        brazierBowlGeo.dispose();
        emberGeo.dispose();

        // Plump Vinyl-Chibi Moss & Ivy Clusters Embedded into Stone Joints
        const mossSpots = [
            { x: -L.pierSpacing + 0.46 * S, y: deckY + 0.36 * S, z: 0.56 * S, r: 0.28 * S, sx: 1.3, sy: 0.72, sz: 1.1 },
            { x: -L.pierSpacing * 0.5, y: springY + archTopH - 0.04 * S, z: L.archDepth * 0.48, r: 0.24 * S, sx: 1.5, sy: 0.65, sz: 0.9 },
            { x: L.pierSpacing - 0.18 * S, y: deckY + L.brokenPierH - 0.02 * S, z: 0.34 * S, r: 0.26 * S, sx: 1.35, sy: 0.68, sz: 1.15 },
            { x: 0.36 * S, y: deckY + 0.32 * S, z: -0.62 * S, r: 0.25 * S, sx: 1.25, sy: 0.70, sz: 1.05 },
            { x: -L.pierSpacing - 0.32 * S, y: midDeckY + 0.12 * S, z: -0.52 * S, r: 0.24 * S, sx: 1.2, sy: 0.75, sz: 1.1 }
        ];
        for (let mi = 0; mi < mossSpots.length; mi++) {
            const ms = mossSpots[mi];
            const mGeo = makeSmoothBlob(ms.r, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: ms.sx, scaleY: ms.sy, scaleZ: ms.sz, seed: mi + 11 });
            const mMesh = makeMesh(`aqueduct_moss_cluster_${mi + 1}`, mGeo, matMoss);
            mMesh.position.set(ms.x, ms.y, ms.z);
            animGroup.add(mMesh);
        }
    }

    // ---- 9. Mandatory Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, deckY, L.plinthD * 0.5 + 0.15 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [-L.pierSpacing * 0.5, topDeckY + 0.08 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinth, baseCollar], { name: 'col_aqueduct_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([leftArch, midCornice, centerPierMesh], { name: 'col_aqueduct_arcade', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}