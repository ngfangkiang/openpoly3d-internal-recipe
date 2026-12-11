// Asset: park_statue | Pack: nature | OpenPoly3D V1.0 Recipe
// Civic park memorial statue on a tiered stone plaza with sculpted bronze/marble figure,
// engraved brass plaque, civic crest, garden cloud shrubs, and optional Victorian park lanterns.

export const meta = {
    id: 'park_statue',
    name: 'Civic Park Memorial Statue',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_focal', 'night_lights', 'garden_diorama'],
    sceneTags: ['park', 'statue', 'monument', 'garden', 'plinth', 'civic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'verdigris_bronze', options: ['verdigris_bronze', 'marble_gold', 'granite_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pedestalHeight: { type: 'number', group: 'proportion', default: 1.55, min: 1.2, max: 1.9, step: 0.1 },
        hasParkLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Verdigris Park Monument', values: { colorway: 'verdigris_bronze', accentColor: '', pedestalHeight: 1.55, hasParkLanterns: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Garden Bust', values: { colorway: 'granite_iron', accentColor: '', pedestalHeight: 1.2, hasParkLanterns: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Marble Memorial', values: { colorway: 'marble_gold', accentColor: '', pedestalHeight: 1.9, hasParkLanterns: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Evening Lantern Plaza', values: { colorway: 'verdigris_bronze', accentColor: '#FF9E2C', pedestalHeight: 1.65, hasParkLanterns: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Marble Plinth', values: { colorway: 'marble_gold', accentColor: '#00E5FF', pedestalHeight: 1.45, hasParkLanterns: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['park_wooden_bench', 'park_stone_fountain', 'park_arched_gazebo', 'park_iron_lamppost'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeSmoothBlob, makeVinylHead,
        makeFaceted, makeStrutBetween, placeOnPlinth, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['verdigris_bronze', 'marble_gold', 'granite_iron'], 'verdigris_bronze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pedestalHeight = clamp(options.pedestalHeight, 1.2, 1.9, 1.55);
    const hasParkLanterns = options.hasParkLanterns !== undefined ? Boolean(options.hasParkLanterns) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pedestalHeight, hasParkLanterns, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        verdigris_bronze: {
            stone: '#CFC9BE', stoneDark: '#737B84', statue: '#4E8276', statueRough: 0.42, statueMetal: 0.42, statueHdrMetal: 0.84,
            brass: '#D4A24C', iron: '#353C45', foliage: '#4E9A44', blossom: '#F07488', glow: '#FF9E2C'
        },
        marble_gold: {
            stone: '#EAE4D8', stoneDark: '#9A9790', statue: '#F2ECE0', statueRough: 0.46, statueMetal: 0.04, statueHdrMetal: 0.08,
            brass: '#DFB154', iron: '#3C444F', foliage: '#56A846', blossom: '#FFB05C', glow: '#FFBE42'
        },
        granite_iron: {
            stone: '#9BA2AA', stoneDark: '#525964', statue: '#444C56', statueRough: 0.36, statueMetal: 0.50, statueHdrMetal: 0.86,
            brass: '#C69546', iron: '#2A3038', foliage: '#3E8242', blossom: '#7FB8E8', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.verdigris_bronze;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        step1W: 3.30 * S, step1H: 0.18 * S,
        step2W: 2.62 * S, step2H: 0.18 * S,
        baseMoldW: 1.66 * S, baseMoldH: 0.24 * S,
        pedW: 1.24 * S, pedH: pedestalHeight * S, pedTaper: 0.90,
        corniceW: 1.50 * S, corniceH: 0.22 * S,
        plinthTopW: 1.06 * S, plinthTopH: 0.16 * S,
        statueH: 1.92 * S,
        headH: 0.42 * S,
        rTorch: 0.032 * S,
        rPole: 0.042 * S,
        lanternH: 1.68 * S
    });

    const matStone = makeMat('mat_statue_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStoneDark = makeMat('mat_statue_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.90, metalness: 0.03, microKind: 'stone'
    });
    const matStatue = makeMat('mat_statue_body', 'primary_surface', {
        color: pal.statue, roughness: pal.statueRough, metalness: pal.statueMetal, hdrMetalness: pal.statueHdrMetal,
        aoMode: 'warm', aoBottom: 0.62, aoTop: 1.0
    });
    const matBrass = makeMat('mat_statue_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_statue_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matFoliage = makeMat('mat_statue_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.82, metalness: 0.02, aoBottom: 0.55
    });
    const matBlossom = makeMat('mat_statue_blossom', 'cloth_accent', {
        color: pal.blossom, roughness: 0.52, metalness: 0.02
    });
    const matGlass = makeMat('mat_statue_glass', 'glass_clear', {
        color: '#DDF2FF', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.42,
        depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_statue_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.verdigris_bronze;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_statue_stone) matByName.mat_statue_stone.color.set(p.stone);
        if (matByName.mat_statue_stone_dark) matByName.mat_statue_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_statue_body) {
            matByName.mat_statue_body.color.set(p.statue);
            setBasePbr(matByName.mat_statue_body, { roughness: p.statueRough, metalness: p.statueMetal, hdrMetalness: p.statueHdrMetal });
        }
        if (matByName.mat_statue_brass) matByName.mat_statue_brass.color.set(p.brass);
        if (matByName.mat_statue_iron) matByName.mat_statue_iron.color.set(p.iron);
        if (matByName.mat_statue_foliage) matByName.mat_statue_foliage.color.set(p.foliage);
        if (matByName.mat_statue_blossom) matByName.mat_statue_blossom.color.set(p.blossom);
        if (matByName.mat_statue_glow) {
            matByName.mat_statue_glow.color.set(g);
            setDayEmissive(matByName.mat_statue_glow, g, 0.25);
            setNightEmissive(matByName.mat_statue_glow, g, 1.55);
        }
    });

    // ---- 1. Stepped Plaza & Pedestal Architecture ----
    const step1 = markNamedPart(makeMesh('plaza_step_lower', makeRoundedBox(L.step1W, L.step1H, L.step1W, 0.06 * S, 2, 2.45), matStoneDark));
    step1.position.set(0, L.step1H * 0.5, 0);
    animGroup.add(step1);

    const step2Y = L.step1H - 0.02 * S;
    const step2 = markNamedPart(makeMesh('plaza_step_upper', makeRoundedBox(L.step2W, L.step2H, L.step2W, 0.05 * S, 2, 2.45), matStone));
    step2.position.set(0, step2Y + L.step2H * 0.5, 0);
    animGroup.add(step2);

    const baseMoldY = step2Y + L.step2H - 0.02 * S;
    const baseMold = markNamedPart(makeMesh('pedestal_base_molding', bakeConvexEdgeHighlight(makeRoundedBox(L.baseMoldW, L.baseMoldH, L.baseMoldW, 0.05 * S, 2, 2.4, 0.90)), matStoneDark));
    baseMold.position.set(0, baseMoldY + L.baseMoldH * 0.5, 0);
    animGroup.add(baseMold);

    const pedBaseY = baseMoldY + L.baseMoldH - 0.02 * S;
    const pedShaft = markNamedPart(makeMesh('pedestal_main_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedW, 0.05 * S, 2, 2.5, L.pedTaper)), matStone));
    pedShaft.position.set(0, pedBaseY + L.pedH * 0.5, 0);
    animGroup.add(pedShaft);

    const pilasterGeo = makeRoundedBox(0.16 * S, L.pedH * 0.90, 0.16 * S, 0.03 * S, 1, 2.5, 0.92);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`pedestal_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matStoneDark);
            pil.position.set(sx * (L.pedW * 0.45), pedBaseY + L.pedH * 0.48, sz * (L.pedW * 0.45));
            animGroup.add(pil);
        }
    }
    pilasterGeo.dispose();

    // Recessed relief panels on all 4 faces, kept strictly proud of tapered shaft
    const panelH = Math.min(0.86 * S, L.pedH * 0.62);
    const panelW = 0.78 * S;
    const panelD = 0.10 * S;
    const panelRecess = 0.045 * S;
    const panelCenterY = pedBaseY + L.pedH * 0.52;
    const panelBotY = panelCenterY - panelH * 0.5;
    const wallAtBot = L.pedW * 0.5 * (1 - (1 - L.pedTaper) * Math.max(0, (panelBotY - pedBaseY) / L.pedH));
    const panelDist = wallAtBot + panelRecess - panelD * 0.5 + 0.015 * S;
    const pedSlope = Math.atan2(L.pedW * 0.5 * (1 - L.pedTaper), L.pedH);

    const panelGeo = makeRecessedPanel(panelW, panelH, panelD, 0.07 * S, panelRecess, 0.012 * S);
    const panelF = markNamedPart(makeMesh('pedestal_panel_front', panelGeo, matStoneDark));
    panelF.position.set(0, panelCenterY, panelDist);
    panelF.rotation.x = -pedSlope;
    const panelB = markNamedPart(makeMesh('pedestal_panel_back', panelGeo, matStoneDark));
    panelB.position.set(0, panelCenterY, -panelDist);
    panelB.rotation.set(0, Math.PI, 0);
    panelB.rotateX(-pedSlope);
    const panelL = makeMesh('pedestal_panel_left', panelGeo, matStoneDark);
    panelL.position.set(panelDist, panelCenterY, 0);
    panelL.rotation.set(0, Math.PI * 0.5, 0);
    panelL.rotateX(-pedSlope);
    const panelR = makeMesh('pedestal_panel_right', panelGeo, matStoneDark);
    panelR.position.set(-panelDist, panelCenterY, 0);
    panelR.rotation.set(0, -Math.PI * 0.5, 0);
    panelR.rotateX(-pedSlope);
    animGroup.add(panelF, panelB, panelL, panelR);
    panelGeo.dispose();

    // 512px Engraved Brass Commemorative Plaque (Front) & Civic Medallion (Back)
    const matPlaque = makeCanvasDecal('mat_statue_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#3A2E1E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = '#F2D28B';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(28, 28, w - 56, h - 56);
        ctx2d.fillStyle = '#F6DF9E';
        ctx2d.font = 'bold 44px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('FOUNDERS PARK', w * 0.5, h * 0.36, w - 90);
        ctx2d.fillStyle = pal.brass;
        ctx2d.fillRect(w * 0.22, h * 0.54, w * 0.56, 6);
        ctx2d.font = '600 30px Georgia, serif';
        ctx2d.fillStyle = '#E8C87A';
        ctx2d.fillText('EST. MDCCCXCII', w * 0.5, h * 0.72, w - 110);
    }, { width: 512, height: 256, roughness: 0.28, metalness: 0.52 });
    mountSurfaceDecal('statue_plaque_decal', panelF, matPlaque, [0.58 * S, 0.29 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.008 * S, parent: animGroup
    });

    const matCrest = makeCanvasDecal('mat_statue_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: '#2D343E', primaryColor: pal.brass, accentColor: pal.statue
        });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.38, clipCircle: true });
    mountSurfaceDecal('statue_crest_decal', panelB, matCrest, [0.44 * S, 0.44 * S], {
        face: '-z', insideRecess: true, shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    const corniceY = pedBaseY + L.pedH - 0.02 * S;
    const cornice = markNamedPart(makeMesh('pedestal_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.corniceW, L.corniceH, L.corniceW, 0.05 * S, 2, 2.45, 1.08)), matStoneDark));
    cornice.position.set(0, corniceY + L.corniceH * 0.5, 0);
    const corniceTrim = makeMesh('pedestal_brass_collar', makeRoundedBox(L.pedW * 0.94, 0.06 * S, L.pedW * 0.94, 0.02 * S, 1, 2.5), matBrass);
    corniceTrim.position.set(0, corniceY - 0.02 * S, 0);
    animGroup.add(cornice, corniceTrim);

    const plinthTopY = corniceY + L.corniceH - 0.02 * S;
    const statuePlinth = markNamedPart(makeMesh('statue_upper_plinth', makeRoundedBox(L.plinthTopW, L.plinthTopH, L.plinthTopW, 0.04 * S, 2, 2.5, 0.94), matStone));
    statuePlinth.position.set(0, plinthTopY + L.plinthTopH * 0.5, 0);
    animGroup.add(statuePlinth);

    // ---- 2. Sculpted Heroic Park Statue (Vinyl-Chibi Monumental Proportions) ----
    const statueBaseY = plinthTopY + L.plinthTopH - 0.02 * S;
    const statueGroup = makeGroup('statue_figure_group');
    statueGroup.position.set(0, statueBaseY, 0);
    animGroup.add(statueGroup);

    // Boots planted into upper plinth
    const bootGeo = makeRoundedBox(0.18 * S, 0.24 * S, 0.28 * S, 0.06 * S, 2, 2.4);
    const bootLeft = makeMesh('statue_boot_l', bootGeo, matStatue);
    bootLeft.position.set(0.15 * S, 0.10 * S, 0.04 * S);
    bootLeft.rotation.y = 0.18;
    const bootRight = makeMesh('statue_boot_r', bootGeo, matStatue);
    bootRight.position.set(-0.15 * S, 0.10 * S, -0.02 * S);
    bootRight.rotation.y = -0.14;
    statueGroup.add(bootLeft, bootRight);
    bootGeo.dispose();

    // Draped heroic tunic base (watertight closed lathe)
    const robeGeo = makeLatheProfile([
        [0, 0.04 * S],
        [0.34 * S, 0.06 * S],
        [0.36 * S, 0.18 * S],
        [0.30 * S, 0.46 * S],
        [0.24 * S, 0.72 * S],
        [0.27 * S, 0.86 * S],
        [0, 0.88 * S]
    ], 16, [1.0, 1.0, 0.86]);
    const robeMesh = markNamedPart(makeMesh('statue_draped_robe', robeGeo, matStatue));
    statueGroup.add(robeMesh);
    robeGeo.dispose();

    // Heroic chest cuirass & brass waist sash
    const torsoMesh = markNamedPart(makeMesh('statue_torso_cuirass', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.54 * S, 0.42 * S, 0.12 * S, 2, 2.35, 1.14)), matStatue));
    torsoMesh.position.set(0, 1.06 * S, 0);
    const sashGeo = makeLatheProfile([
        [0, -0.05 * S], [0.27 * S, -0.05 * S], [0.28 * S, 0.0], [0.27 * S, 0.05 * S], [0, 0.05 * S]
    ], 16, [1.0, 1.0, 0.86]);
    const waistSash = makeMesh('statue_waist_sash', sashGeo, matBrass);
    waistSash.position.set(0, 0.80 * S, 0);
    statueGroup.add(torsoMesh, waistSash);
    sashGeo.dispose();

    // Asymmetric draped shoulder mantle & back cloak (hero asymmetry + back_34 richness)
    const mantleGeo = makeSubdividedSheet(0.62 * S, 1.12 * S, 0.045 * S, {
        segX: 8, segY: 10, topWidthRatio: 0.72, bottomWidthRatio: 1.24,
        curveZ: -0.14 * S, wrapCurvX: 1.15, pleatAmp: 0.028 * S, pleatCount: 4, centered: false
    });
    const shoulderMantle = markNamedPart(makeMesh('statue_flowing_cloak', mantleGeo, matStatue));
    shoulderMantle.position.set(0.06 * S, 1.30 * S, -0.18 * S);
    shoulderMantle.rotation.set(0.14, 0.12, -0.06);
    statueGroup.add(shoulderMantle);
    mantleGeo.dispose();

    const sashStrapGeo = makeTaperedTube([
        [0.24 * S, 1.32 * S, 0.10 * S],
        [0.12 * S, 1.14 * S, 0.22 * S],
        [-0.08 * S, 0.96 * S, 0.21 * S],
        [-0.24 * S, 0.82 * S, 0.12 * S]
    ], 0.052 * S, 12, 8, { profile: 'strap', aspect: 0.45 });
    const chestSash = makeMesh('statue_shoulder_drape', sashStrapGeo, matBrass);
    const mantleClasp = makeMesh('statue_cloak_clasp', new THREE.SphereGeometry(0.065 * S, 10, 8), matBrass);
    mantleClasp.position.set(0.22 * S, 1.28 * S, 0.16 * S);
    statueGroup.add(chestSash, mantleClasp);
    sashStrapGeo.dispose();

    // Neck, Vinyl Head & Brass Laurel Wreath Crown
    const neckMesh = makeMesh('statue_neck', makeRoundedBox(0.16 * S, 0.14 * S, 0.16 * S, 0.05 * S, 1, 2.5), matStatue);
    neckMesh.position.set(0, 1.36 * S, 0);
    const headMesh = markNamedPart(makeMesh('statue_head', makeVinylHead(L.headH, 16), matStatue));
    headMesh.position.set(0, 1.59 * S, 0.02 * S);
    headMesh.rotation.y = -0.14;
    statueGroup.add(neckMesh, headMesh);

    const wreathPts = [];
    for (let i = 0; i <= 14; i++) {
        const ang = (i / 14) * Math.PI * 1.65 - Math.PI * 0.825 + Math.PI;
        wreathPts.push([Math.sin(ang) * 0.21 * S, 1.69 * S + Math.cos(ang) * 0.03 * S, 0.02 * S + Math.cos(ang) * 0.20 * S]);
    }
    const wreathGeo = makeTaperedTube(wreathPts, 0.032 * S, 16, 6);
    const laurelWreath = markNamedPart(makeMesh('statue_laurel_wreath', wreathGeo, matBrass));
    statueGroup.add(laurelWreath);
    wreathGeo.dispose();

    const leafGeo = makeRoundedBox(0.05 * S, 0.12 * S, 0.03 * S, 0.015 * S, 1, 2.4, 0.6);
    for (const sgn of [-1, 1]) {
        const crest = makeMesh(`statue_laurel_crest_${sgn > 0 ? 'l' : 'r'}`, leafGeo, matBrass);
        crest.position.set(sgn * 0.18 * S, 1.75 * S, 0.10 * S);
        crest.rotation.set(-0.2, sgn * 0.3, -sgn * 0.55);
        statueGroup.add(crest);
    }
    leafGeo.dispose();

    // Right Arm (-X): Raised holding the Civic Torch
    const armRightGeo = makeTaperedTube([
        [-0.25 * S, 1.24 * S, 0.0],
        [-0.42 * S, 1.30 * S, 0.12 * S],
        [-0.46 * S, 1.54 * S, 0.24 * S]
    ], [0.088 * S, 0.074 * S, 0.062 * S], 12, 8);
    const armRight = markNamedPart(makeMesh('statue_arm_r', armRightGeo, matStatue));
    const handRight = makeMesh('statue_hand_r', new THREE.SphereGeometry(0.072 * S, 10, 8), matStatue);
    handRight.position.set(-0.46 * S, 1.56 * S, 0.24 * S);
    statueGroup.add(armRight, handRight);
    armRightGeo.dispose();

    const torchBaseX = -0.46 * S, torchBaseZ = 0.24 * S;
    const torchShaftGeo = makeLatheProfile([
        [0, -0.22 * S], [L.rTorch * 0.85, -0.20 * S], [L.rTorch, 0.0], [L.rTorch * 1.35, 0.28 * S],
        [0.11 * S, 0.36 * S], [0.13 * S, 0.44 * S], [0.09 * S, 0.46 * S], [0, 0.44 * S]
    ], 12);
    const torchMesh = markNamedPart(makeMesh('statue_civic_torch', torchShaftGeo, matBrass));
    torchMesh.position.set(torchBaseX, 1.56 * S, torchBaseZ);
    torchMesh.rotation.set(0.14, 0, 0.12);
    statueGroup.add(torchMesh);
    torchShaftGeo.dispose();

    const flameGeo = makeFaceted(makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 8, amp: 0.18, scaleX: 0.82, scaleY: 1.55, scaleZ: 0.82, seed: 11 }));
    const torchFlame = markNamedPart(makeMesh('statue_torch_flame', flameGeo, matGlow, false));
    torchFlame.position.set(torchBaseX - 0.05 * S, 2.08 * S, torchBaseZ + 0.06 * S);
    statueGroup.add(torchFlame);
    flameGeo.dispose();

    // Left Arm (+X): Resting proudly on a grounded Heraldic Civic Shield
    const armLeftGeo = makeTaperedTube([
        [0.25 * S, 1.24 * S, 0.0],
        [0.39 * S, 1.02 * S, 0.08 * S],
        [0.38 * S, 0.82 * S, 0.18 * S]
    ], [0.088 * S, 0.074 * S, 0.062 * S], 12, 8);
    const armLeft = markNamedPart(makeMesh('statue_arm_l', armLeftGeo, matStatue));
    const handLeft = makeMesh('statue_hand_l', new THREE.SphereGeometry(0.07 * S, 10, 8), matStatue);
    handLeft.position.set(0.38 * S, 0.80 * S, 0.18 * S);
    statueGroup.add(armLeft, handLeft);
    armLeftGeo.dispose();

    const shieldPts = [
        [0, 0], [0.22 * S, 0.16 * S], [0.27 * S, 0.48 * S], [0.25 * S, 0.78 * S],
        [0, 0.84 * S], [-0.25 * S, 0.78 * S], [-0.27 * S, 0.48 * S], [-0.22 * S, 0.16 * S]
    ];
    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.07 * S, 0.018 * S, { cornerRadius: 0.03 * S }));
    const shieldBody = markNamedPart(makeMesh('statue_civic_shield', shieldGeo, matStatue));
    shieldBody.position.set(0.36 * S, -0.01 * S, 0.22 * S);
    shieldBody.rotation.set(-0.08, 0.34, 0);
    const shieldBoss = makeMesh('statue_shield_boss', new THREE.SphereGeometry(0.085 * S, 10, 8), matBrass);
    shieldBoss.scale.set(1.0, 1.0, 0.55);
    shieldBoss.position.set(0.38 * S, 0.45 * S, 0.26 * S);
    statueGroup.add(shieldBody, shieldBoss);
    shieldGeo.dispose();

    // Charming asymmetric park pigeon perched on the statue's left shoulder
    const birdBody = makeMesh('statue_perched_bird_body', makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.85, scaleY: 0.9, scaleZ: 1.35, seed: 3 }), matStone);
    birdBody.position.set(0.31 * S, 1.36 * S, -0.02 * S);
    birdBody.rotation.y = 0.45;
    const birdHead = makeMesh('statue_perched_bird_head', new THREE.SphereGeometry(0.042 * S, 8, 6), matStone);
    birdHead.position.set(0.34 * S, 1.43 * S, 0.04 * S);
    statueGroup.add(birdBody, birdHead);

    // ---- 3. Garden Cloud Shrubs, Flower Clusters & Corner Stone Curbs ----
    const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.82, scaleZ: 1.15, seed: 7 });
    const flowerGeo = new THREE.SphereGeometry(0.058 * S, 8, 6);
    const shrubCoords = [
        [0.98 * S, 0.96 * S, 1.05],
        [-0.96 * S, -0.94 * S, 1.12],
        [0.96 * S, -0.92 * S, 0.88],
        [-1.02 * S, 0.90 * S, 0.84]
    ];
    shrubCoords.forEach(([bx, bz, bs], idx) => {
        const bush = makeMesh(`park_shrub_${idx + 1}`, bushGeo, matFoliage);
        bush.scale.setScalar(bs);
        bush.position.set(bx, step2Y + L.step2H + 0.14 * S * bs, bz);
        bush.rotation.y = (rand() - 0.5) * 1.2;
        animGroup.add(bush);
        const blossom = makeMesh(`park_blossom_${idx + 1}`, flowerGeo, matBlossom);
        blossom.position.set(bx + (idx % 2 === 0 ? 0.12 : -0.10) * S, step2Y + L.step2H + 0.28 * S * bs, bz + 0.10 * S);
        animGroup.add(blossom);
    });
    bushGeo.dispose();
    flowerGeo.dispose();

    const curbGeo = makeRoundedBox(0.32 * S, 0.24 * S, 0.32 * S, 0.04 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const curb = makeMesh(`plaza_corner_curb_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, curbGeo, matStone);
            placeOnPlinth(curb, step1, { xRatio: sx * 0.88, zRatio: sz * 0.88, margin: 0.12 * S, embed: 0.02 * S });
            animGroup.add(curb);
        }
    }
    curbGeo.dispose();

    // ---- 4. Structure Toggle: Victorian Park Lantern Posts, Bollards & Sagged Chains ----
    if (hasParkLanterns) {
        const lampBaseGeo = makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.12 * S, 0.18 * S], [0.08 * S, 0.32 * S], [L.rPole, 0.38 * S], [0, 0.38 * S]
        ], 10);
        const lampPoleGeo = makeLatheProfile([
            [0, 0], [L.rPole, 0], [L.rPole * 0.78, L.lanternH - 0.36 * S], [0.09 * S, L.lanternH - 0.30 * S], [0, L.lanternH - 0.28 * S]
        ], 10);
        const lanternGlassGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0.02 * S], [0.15 * S, 0.26 * S], [0, 0.28 * S]
        ], 6);
        const lanternCapGeo = makeLatheProfile([
            [0, 0], [0.18 * S, 0], [0.10 * S, 0.10 * S], [0.025 * S, 0.22 * S], [0, 0.24 * S]
        ], 6);
        const bulbGeo = new THREE.SphereGeometry(0.068 * S, 8, 6);

        const lampCorners = [
            ['fl', 1, 1],
            ['br', -1, -1]
        ];
        for (const [tag, sx, sz] of lampCorners) {
            const lx = sx * (L.step1W * 0.41);
            const lz = sz * (L.step1W * 0.41);
            const ly = L.step1H - 0.02 * S;
            const lBase = markNamedPart(makeMesh(`park_lantern_base_${tag}`, lampBaseGeo, matIron));
            lBase.position.set(lx, ly, lz);
            const lPole = makeMesh(`park_lantern_pole_${tag}`, lampPoleGeo, matIron);
            lPole.position.set(lx, ly + 0.36 * S, lz);
            const glassY = ly + L.lanternH + 0.04 * S;
            const lGlass = makeMesh(`park_lantern_glass_${tag}`, lanternGlassGeo, matGlass, false);
            lGlass.position.set(lx, glassY, lz);
            const lBulb = makeMesh(`park_lantern_bulb_${tag}`, bulbGeo, matGlow, false);
            lBulb.position.set(lx, glassY + 0.13 * S, lz);
            const lCap = makeMesh(`park_lantern_cap_${tag}`, lanternCapGeo, matBrass);
            lCap.position.set(lx, glassY + 0.26 * S, lz);
            makeStrutBetween(`park_lantern_brace_${tag}`, [lx, ly + L.lanternH - 0.20 * S, lz], [lx - sx * 0.16 * S, ly + L.lanternH + 0.02 * S, lz - sz * 0.16 * S], 0.018 * S, matIron, { parent: animGroup, embed: 0.015 * S });
            animGroup.add(lBase, lPole, lGlass, lBulb, lCap);
        }
        lampBaseGeo.dispose(); lampPoleGeo.dispose(); lanternGlassGeo.dispose(); lanternCapGeo.dispose(); bulbGeo.dispose();

        // Decorative Corner Bollards & Sagged Catenary Chains along the plaza perimeter
        const bolGeo = makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.085 * S, 0.52 * S], [0.105 * S, 0.58 * S], [0.055 * S, 0.66 * S], [0, 0.68 * S]
        ], 10);
        const bolPos = [];
        for (const [bTag, sx, sz] of [['fr', -1, 1], ['bl', 1, -1]]) {
            const bx = sx * (L.step1W * 0.41);
            const bz = sz * (L.step1W * 0.41);
            const bol = makeMesh(`park_bollard_${bTag}`, bolGeo, matIron);
            bol.position.set(bx, L.step1H - 0.02 * S, bz);
            animGroup.add(bol);
            bolPos.push([bx, bz]);
        }
        bolGeo.dispose();

        const corners = [
            [L.step1W * 0.41, L.step1W * 0.41],
            [-L.step1W * 0.41, L.step1W * 0.41],
            [-L.step1W * 0.41, -L.step1W * 0.41],
            [L.step1W * 0.41, -L.step1W * 0.41]
        ];
        const chainY = L.step1H + 0.50 * S;
        for (let ci = 0; ci < 4; ci++) {
            const [ax, az] = corners[ci];
            const [bx, bz] = corners[(ci + 1) % 4];
            const chainPts = [];
            for (let k = 0; k <= 8; k++) {
                const t = k / 8;
                const sag = Math.sin(t * Math.PI) * 0.16 * S;
                chainPts.push([ax + (bx - ax) * t, chainY - sag, az + (bz - az) * t]);
            }
            const chainGeo = makeTaperedTube(chainPts, 0.016 * S, 12, 6);
            animGroup.add(makeMesh(`park_perimeter_chain_${ci + 1}`, chainGeo, matIron));
            chainGeo.dispose();
        }
    }

    // ---- 5. Standard Sockets & Colliders ----
    const statueTopY = statueBaseY + 2.18 * S;
    addSocket('front_entry', animGroup, [0, step2Y + L.step2H, L.step2W * 0.5 + 0.12 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [0, statueTopY + 0.06 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });

    addAutoCollider([step1, step2], { name: 'col_plaza_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([baseMold, pedShaft, cornice, statuePlinth], { name: 'col_pedestal_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(statueGroup, { name: 'col_statue_figure', type: 'capsule', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}