// Asset: arena_mage_statue | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi arena centerpiece mage statue on stepped rune plinth with staff orb & braziers.

export const meta = {
    id: 'arena_mage_statue',
    name: 'Arena Mage Statue',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_monument', 'arcane_beacon', 'night_glow'],
    sceneTags: ['statue', 'mage', 'arena', 'monument', 'fantasy', 'arcane', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moonstone_gold', options: ['moonstone_gold', 'obsidian_arcane', 'mossy_granite'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plinthHeight: { type: 'number', group: 'proportion', default: 1.35, min: 1.0, max: 1.75, step: 0.15 },
        hasBraziersAndRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Moonstone Archmage', values: { colorway: 'moonstone_gold', accentColor: '', plinthHeight: 1.35, hasBraziersAndRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Weathered Sanctuary Statue', values: { colorway: 'mossy_granite', accentColor: '', plinthHeight: 1.0, hasBraziersAndRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Arena Monument', values: { colorway: 'moonstone_gold', accentColor: '', plinthHeight: 1.75, hasBraziersAndRing: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Arcane Beacon', values: { colorway: 'obsidian_arcane', accentColor: '#00E5FF', plinthHeight: 1.45, hasBraziersAndRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Obsidian Duelist Pillar', values: { colorway: 'obsidian_arcane', accentColor: '#FF3B6B', plinthHeight: 1.35, hasBraziersAndRing: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['arena_arcane_brazier', 'elven_mage_obelisk', 'arena_champion_banner', 'fantasy_mana_fountain'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
        registerStyleUpdater, registerMaterialEffect,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeHoodShell, makeTaperedTube, makeSubdividedSheet,
        wrapRibbonOnSurface, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moonstone_gold', 'obsidian_arcane', 'mossy_granite'], 'moonstone_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plinthHeight = clamp(options.plinthHeight, 1.0, 1.75, 1.35);
    const hasBraziersAndRing = options.hasBraziersAndRing !== undefined ? Boolean(options.hasBraziersAndRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, plinthHeight, hasBraziersAndRing, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        moonstone_gold: { stone: '#D8D4CC', darkStone: '#6E7480', robeStone: '#EAE5DC', trim: '#D4A24C', iron: '#3A414A', glow: '#00E5FF' },
        obsidian_arcane: { stone: '#404756', darkStone: '#252A34', robeStone: '#586173', trim: '#C8A45D', iron: '#2A2F38', glow: '#FF3B6B' },
        mossy_granite: { stone: '#7C857F', darkStone: '#505854', robeStone: '#99A19A', trim: '#B58D4A', iron: '#3D423E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.moonstone_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const step1H = 0.24 * S;
    const step2H = 0.22 * S;
    const pedH = plinthHeight * S;
    const corniceH = 0.18 * S;
    const plinthTopY = step1H + step2H + pedH + corniceH - 0.06 * S;
    const discH = 0.14 * S;
    const statueBaseY = plinthTopY + discH - 0.02 * S;
    const robeH = 1.42 * S;
    const torsoH = 0.72 * S;
    const headH = 0.62 * S;
    const waistY = statueBaseY + robeH - 0.06 * S;
    const shoulderY = waistY + torsoH - 0.08 * S;
    const neckTopY = shoulderY + 0.14 * S;
    const statueTopY = neckTopY + headH * 1.12;
    const staffX = -0.82 * S;
    const staffZ = 0.24 * S;
    const staffTopY = statueTopY + 0.42 * S;

    const L = strictLayout({
        S,
        plinthW: 3.15 * S,
        step1H,
        step2W: 2.52 * S,
        step2H,
        pedW: 1.76 * S,
        pedH,
        pedTaper: 0.88,
        corniceW: 2.04 * S,
        corniceH,
        plinthTopY,
        rDisc: 0.86 * S,
        discH,
        statueBaseY,
        robeH,
        torsoH,
        headH,
        waistY,
        shoulderY,
        neckTopY,
        statueTopY,
        staffX,
        staffZ,
        staffTopY,
        orbY: staffTopY + 0.22 * S,
        rOrb: 0.22 * S
    });

    const matStone = makeMat('mat_statue_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matDarkStone = makeMat('mat_statue_dark_stone', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.90, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matRobeStone = makeMat('mat_statue_robe', 'primary_surface', {
        color: pal.robeStone, roughness: 0.72, metalness: 0.03, microKind: 'stone', aoBottom: 0.62, aoTop: 1.0
    });
    const matGold = makeMat('mat_statue_gold', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_statue_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_statue_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moonstone_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_statue_stone) matByName.mat_statue_stone.color.set(p.stone);
        if (matByName.mat_statue_dark_stone) matByName.mat_statue_dark_stone.color.set(p.darkStone);
        if (matByName.mat_statue_robe) matByName.mat_statue_robe.color.set(p.robeStone);
        if (matByName.mat_statue_gold) matByName.mat_statue_gold.color.set(p.trim);
        if (matByName.mat_statue_iron) matByName.mat_statue_iron.color.set(p.iron);
        if (matByName.mat_statue_glow) {
            matByName.mat_statue_glow.color.set(g);
            setDayEmissive(matByName.mat_statue_glow, g, 0.38);
            setNightEmissive(matByName.mat_statue_glow, g, 1.65);
        }
    });

    // ---- 1. Stepped Arena Plinth & Rune Pedestal ----
    const step1 = markNamedPart(makeMesh('statue_plinth_step1', makeRoundedBox(L.plinthW, L.step1H, L.plinthW, 0.07 * S, 2, 2.45, 0.95), matDarkStone));
    step1.position.set(0, L.step1H * 0.5, 0);
    animGroup.add(step1);

    const step2 = markNamedPart(makeMesh('statue_plinth_step2', makeRoundedBox(L.step2W, L.step2H, L.step2W, 0.06 * S, 2, 2.45, 0.93), matStone));
    step2.position.set(0, L.step1H + L.step2H * 0.5 - 0.02 * S, 0);
    animGroup.add(step2);

    const pedBaseY = L.step1H + L.step2H - 0.04 * S;
    const pedestal = markNamedPart(makeMesh('statue_pedestal_core', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedW, 0.08 * S, 2, 2.5, L.pedTaper)), matStone));
    pedestal.position.set(0, pedBaseY + L.pedH * 0.5, 0);
    animGroup.add(pedestal);

    const cornice = markNamedPart(makeMesh('statue_pedestal_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.corniceW, L.corniceH, L.corniceW, 0.05 * S, 2, 2.45, 1.04)), matDarkStone));
    cornice.position.set(0, pedBaseY + L.pedH + L.corniceH * 0.5 - 0.02 * S, 0);
    animGroup.add(cornice);

    const corniceTrim = makeMesh('statue_cornice_gold_band', makeRoundedBox(L.corniceW + 0.04 * S, 0.055 * S, L.corniceW + 0.04 * S, 0.02 * S, 1, 2.5), matGold);
    corniceTrim.position.set(0, pedBaseY + L.pedH + L.corniceH * 0.65 - 0.02 * S, 0);
    animGroup.add(corniceTrim);

    const pilGeo = makeRoundedBox(0.24 * S, L.pedH - 0.06 * S, 0.24 * S, 0.04 * S, 1, 2.5, 0.88);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`pedestal_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilGeo, matDarkStone);
            pil.position.set(sx * (L.pedW * 0.45), pedBaseY + L.pedH * 0.5, sz * (L.pedW * 0.45));
            animGroup.add(pil);
        }
    }
    pilGeo.dispose();

    const nicheH = Math.min(0.86 * S, L.pedH * 0.68);
    const nicheW = 0.84 * S;
    const nicheD = 0.16 * S;
    const nicheY = pedBaseY + L.pedH * 0.50;
    const nicheBotFrac = clamp((nicheY - nicheH * 0.5 - pedBaseY) / L.pedH, 0, 1, 0.15);
    const pedHalfAtNicheBot = L.pedW * 0.5 * (1 - (1 - L.pedTaper) * nicheBotFrac);
    const nicheCenterDist = pedHalfAtNicheBot + 0.03 * S;
    const nicheGeo = makeRecessedPanel(nicheW, nicheH, nicheD, 0.08 * S, 0.07 * S, 0.018 * S);

    const matPlaque = makeCanvasDecal('mat_statue_rune_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: '#222833', primaryColor: pal.trim, accentColor: glowHex });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.22, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ARCANA', w * 0.5, h * 0.84, w * 0.72);
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22, dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true });

    let frontNiche = null;
    let backNiche = null;
    for (const [ni, nx, nz, ry] of [
        ['f', 0, nicheCenterDist, 0],
        ['b', 0, -nicheCenterDist, Math.PI],
        ['l', nicheCenterDist, 0, Math.PI * 0.5],
        ['r', -nicheCenterDist, 0, -Math.PI * 0.5]
    ]) {
        const niche = makeMesh(`pedestal_rune_niche_${ni}`, nicheGeo, matDarkStone);
        niche.position.set(nx, nicheY, nz);
        niche.rotation.y = ry;
        animGroup.add(niche);
        if (ni === 'f') frontNiche = niche;
        if (ni === 'b') backNiche = niche;
    }
    nicheGeo.dispose();

    if (frontNiche) {
        mountSurfaceDecal('pedestal_plaque_front', frontNiche, matPlaque, [nicheW * 0.72, nicheH * 0.72], { face: '+z', insideRecess: true, surfaceOffset: 0.008 * S, parent: animGroup });
    }
    if (backNiche) {
        mountSurfaceDecal('pedestal_plaque_back', backNiche, matPlaque, [nicheW * 0.72, nicheH * 0.72], { face: '+z', insideRecess: true, surfaceOffset: 0.008 * S, parent: animGroup });
    }

    // ---- 2. Sculpted Stone Mage Figure ----
    const baseDiscGeo = makeLatheProfile([
        [0, 0], [L.rDisc, 0], [L.rDisc * 0.98, L.discH * 0.45],
        [L.rDisc * 0.88, L.discH], [0, L.discH]
    ], 16);
    const baseDisc = markNamedPart(makeMesh('mage_base_dais', baseDiscGeo, matStone));
    baseDisc.position.set(0, L.plinthTopY - 0.02 * S, 0);
    animGroup.add(baseDisc);
    baseDiscGeo.dispose();

    const robeSkirtGeo = makeLatheProfile([
        [0, 0], [0.64 * S, 0], [0.66 * S, 0.14 * S], [0.56 * S, 0.55 * S],
        [0.44 * S, 1.05 * S], [0.38 * S, L.robeH], [0, L.robeH]
    ], 18, [1.05, 1.0, 0.96]);
    const robeSkirt = markNamedPart(makeMesh('mage_robe_lower', robeSkirtGeo, matRobeStone));
    robeSkirt.position.set(0, L.statueBaseY - 0.02 * S, 0);
    animGroup.add(robeSkirt);
    robeSkirtGeo.dispose();

    const stoleGeo = makeSubdividedSheet(0.32 * S, L.robeH * 0.94, 0.05 * S, {
        segX: 4, segY: 8, topWidthRatio: 0.72, bottomWidthRatio: 1.18,
        slopeZ: 0.24 * S, wrapCurvX: 0.8, centered: false
    });
    const frontStole = markNamedPart(makeMesh('mage_front_stole', stoleGeo, matGold));
    frontStole.position.set(0, L.waistY + 0.02 * S, 0.37 * S);
    animGroup.add(frontStole);
    stoleGeo.dispose();

    const backCloakGeo = makeSubdividedSheet(0.88 * S, L.robeH + 0.48 * S, 0.065 * S, {
        segX: 8, segY: 10, topWidthRatio: 0.72, bottomWidthRatio: 1.28,
        slopeZ: -0.26 * S, wrapCurvX: -1.15, pleatAmp: 0.035 * S, pleatCount: 4, centered: false
    });
    const backCloak = markNamedPart(makeMesh('mage_sculpted_cloak', backCloakGeo, matStone));
    backCloak.position.set(0, L.shoulderY - 0.04 * S, -0.34 * S);
    animGroup.add(backCloak);
    backCloakGeo.dispose();

    const sashGeo = makeLatheProfile([
        [0, 0], [0.43 * S, 0], [0.45 * S, 0.08 * S], [0.43 * S, 0.16 * S], [0, 0.16 * S]
    ], 16, [1.06, 1.0, 0.98]);
    const waistSash = markNamedPart(makeMesh('mage_waist_sash', sashGeo, matGold));
    waistSash.position.set(0, L.waistY - 0.06 * S, 0);
    animGroup.add(waistSash);
    sashGeo.dispose();

    const buckle = makeMesh('mage_belt_buckle', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.16 * S, 0.09 * S, 0.025 * S, 1, 2.5)), matGold);
    buckle.position.set(0, L.waistY + 0.02 * S, 0.44 * S);
    animGroup.add(buckle);

    const buckleGem = makeMesh('mage_belt_gem', makeFaceted(new THREE.OctahedronGeometry(0.055 * S, 0)), matGlow, false);
    buckleGem.position.set(0, L.waistY + 0.02 * S, 0.49 * S);
    animGroup.add(buckleGem);

    // Hero Asymmetry #1: Side Scroll Case hung on left hip (+X)
    const scrollCaseGeo = makeLatheProfile([
        [0, -0.18 * S], [0.075 * S, -0.18 * S], [0.08 * S, -0.14 * S],
        [0.068 * S, 0.14 * S], [0.08 * S, 0.16 * S], [0.075 * S, 0.18 * S], [0, 0.18 * S]
    ], 12);
    const scrollCase = markNamedPart(makeMesh('mage_hip_scroll_case', scrollCaseGeo, matDarkStone));
    scrollCase.position.set(0.45 * S, L.waistY - 0.18 * S, 0.08 * S);
    scrollCase.rotation.set(0.32, 0.12, -0.26);
    animGroup.add(scrollCase);
    scrollCaseGeo.dispose();

    const torsoUpper = markNamedPart(makeMesh('mage_torso_upper', makeRoundedBox(0.76 * S, L.torsoH, 0.62 * S, 0.14 * S, 2, 2.35, 1.15), matRobeStone));
    torsoUpper.position.set(0, L.waistY + L.torsoH * 0.5 - 0.04 * S, 0);
    animGroup.add(torsoUpper);

    const mantleGeo = makeLatheProfile([
        [0, 0], [0.58 * S, 0], [0.55 * S, 0.10 * S], [0.36 * S, 0.24 * S], [0, 0.24 * S]
    ], 16, [1.14, 1.0, 0.92]);
    const shoulderMantle = markNamedPart(makeMesh('mage_shoulder_mantle', mantleGeo, matStone));
    shoulderMantle.position.set(0, L.shoulderY - 0.14 * S, 0);
    animGroup.add(shoulderMantle);
    mantleGeo.dispose();

    const pauldronGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.24 * S, 0.36 * S, 0.08 * S, 2, 2.3, 0.85));
    for (const sgn of [-1, 1]) {
        const pauldron = markNamedPart(makeMesh(`mage_pauldron_${sgn > 0 ? 'l' : 'r'}`, pauldronGeo, matGold));
        pauldron.position.set(sgn * 0.48 * S, L.shoulderY + 0.02 * S, 0);
        pauldron.rotation.z = -sgn * 0.28;
        animGroup.add(pauldron);
    }
    pauldronGeo.dispose();

    const collarGeo = makeSubdividedSheet(0.66 * S, 0.34 * S, 0.055 * S, {
        segX: 8, segY: 4, topWidthRatio: 1.28, bottomWidthRatio: 0.82,
        slopeZ: -0.10 * S, wrapCurvX: -2.1, centered: false
    });
    const highCollar = makeMesh('mage_arcane_collar', collarGeo, matGold);
    highCollar.position.set(0, L.shoulderY + 0.38 * S, -0.24 * S);
    animGroup.add(highCollar);
    collarGeo.dispose();

    // ---- 3. Head, Deep Hood, Beard & Glowing Inlaid Eyes ----
    const neckGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.14 * S, 0.20 * S], [0, 0.20 * S]], 12);
    const neck = makeMesh('mage_neck', neckGeo, matRobeStone);
    neck.position.set(0, L.shoulderY + 0.02 * S, 0);
    animGroup.add(neck);
    neckGeo.dispose();

    const headGroup = makeGroup('mage_head_assembly');
    headGroup.position.set(0, L.neckTopY, 0.02 * S);
    animGroup.add(headGroup);

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('mage_head', makeVinylHead(L.headH, 16), matRobeStone));
    headMesh.position.set(0, headCenterY, 0);
    headGroup.add(headMesh);

    const hoodGeo = makeHoodShell(L.headH, {
        style: 'mage_deep', expand: 0.06 * S, crownExpand: 0.08 * S, wallThick: 0.036 * S,
        faceOpenHalfWDeg: 52, browPeak: 0.07 * S, browOverhang: 0.08 * S,
        tailLength: 0.24 * S, tailDroop: 0.14 * S, shoulderFlare: 0.10 * S
    });
    const hoodMesh = markNamedPart(makeMesh('mage_hood', hoodGeo, matStone));
    hoodMesh.position.set(0, headCenterY, 0);
    headGroup.add(hoodMesh);
    hoodGeo.dispose();

    const circletGeo = makeLatheProfile([
        [0, 0], [L.headH * 0.56, 0], [L.headH * 0.58, 0.045 * S], [L.headH * 0.55, 0.07 * S], [0, 0.07 * S]
    ], 16, [1.0, 1.0, 1.04]);
    const circlet = makeMesh('mage_hood_circlet', circletGeo, matGold);
    circlet.position.set(0, headCenterY + L.headH * 0.34, 0.02 * S);
    circlet.rotation.x = 0.22;
    headGroup.add(circlet);
    circletGeo.dispose();

    const eyeGeo = new THREE.SphereGeometry(0.036 * S, 8, 6);
    for (const sgn of [-1, 1]) {
        const ep = evalVinylHeadPoint(L.headH, sgn * 22, 4, 0.008 * S);
        const eye = makeMesh(`mage_eye_${sgn > 0 ? 'l' : 'r'}`, eyeGeo, matGlow, false);
        eye.position.set(ep[0], headCenterY + ep[1], ep[2]);
        headGroup.add(eye);
    }
    eyeGeo.dispose();

    const beardPts = [
        [0, headCenterY - L.headH * 0.22, L.headH * 0.36],
        [0, headCenterY - L.headH * 0.44, L.headH * 0.42],
        [0, headCenterY - L.headH * 0.72, L.headH * 0.36],
        [0, headCenterY - L.headH * 0.96, L.headH * 0.26]
    ];
    const beardGeo = makeTaperedTube(beardPts, [0.16 * S, 0.14 * S, 0.10 * S, 0.03 * S], 10, 10, {
        profile: 'd_trim', aspect: 0.75, normalHint: [0, 0, 1]
    });
    const beard = markNamedPart(makeMesh('mage_sculpted_beard', beardGeo, matRobeStone));
    headGroup.add(beard);
    beardGeo.dispose();

    // ---- 4. Sculpted Sleeved Arms & Open Arcane Grimoire ----
    const armRightPts = [
        [-0.42 * S, L.shoulderY - 0.04 * S, 0],
        [-0.64 * S, L.shoulderY - 0.22 * S, 0.10 * S],
        [L.staffX + 0.04 * S, L.shoulderY - 0.10 * S, L.staffZ]
    ];
    const armRightGeo = makeTaperedTube(armRightPts, [0.15 * S, 0.19 * S, 0.13 * S], 10, 10);
    animGroup.add(markNamedPart(makeMesh('mage_arm_sleeve_r', armRightGeo, matRobeStone)));
    armRightGeo.dispose();

    const cuffR = makeMesh('mage_cuff_r', makeRoundedBox(0.22 * S, 0.22 * S, 0.18 * S, 0.05 * S, 1, 2.4), matGold);
    cuffR.position.set(L.staffX + 0.08 * S, L.shoulderY - 0.12 * S, L.staffZ - 0.02 * S);
    cuffR.rotation.set(0.25, 0.4, 0.35);
    animGroup.add(cuffR);

    const handR = makeMesh('mage_hand_r', makeRoundedBox(0.16 * S, 0.16 * S, 0.18 * S, 0.05 * S, 2, 2.3), matStone);
    handR.position.set(L.staffX, L.shoulderY - 0.08 * S, L.staffZ);
    animGroup.add(handR);

    const tomePos = [0.58 * S, L.shoulderY - 0.16 * S, 0.42 * S];
    const armLeftPts = [
        [0.42 * S, L.shoulderY - 0.04 * S, 0],
        [0.58 * S, L.shoulderY - 0.26 * S, 0.16 * S],
        [tomePos[0], tomePos[1] - 0.06 * S, tomePos[2] - 0.04 * S]
    ];
    const armLeftGeo = makeTaperedTube(armLeftPts, [0.15 * S, 0.19 * S, 0.13 * S], 10, 10);
    animGroup.add(markNamedPart(makeMesh('mage_arm_sleeve_l', armLeftGeo, matRobeStone)));
    armLeftGeo.dispose();

    const cuffL = makeMesh('mage_cuff_l', makeRoundedBox(0.22 * S, 0.20 * S, 0.18 * S, 0.05 * S, 1, 2.4), matGold);
    cuffL.position.set(tomePos[0] - 0.02 * S, tomePos[1] - 0.09 * S, tomePos[2] - 0.08 * S);
    cuffL.rotation.set(-0.3, -0.35, -0.2);
    animGroup.add(cuffL);

    const handL = makeMesh('mage_hand_l', makeRoundedBox(0.16 * S, 0.13 * S, 0.18 * S, 0.05 * S, 2, 2.3), matStone);
    handL.position.set(tomePos[0], tomePos[1] - 0.06 * S, tomePos[2]);
    animGroup.add(handL);

    // Hero Asymmetry #2: Open Arcane Grimoire in left hand (+X)
    const tomeGroup = makeGroup('mage_grimoire_group');
    tomeGroup.position.set(tomePos[0], tomePos[1] + 0.04 * S, tomePos[2] + 0.04 * S);
    tomeGroup.rotation.set(0.42, -0.32, 0.08);
    animGroup.add(tomeGroup);

    const tomeSpine = makeMesh('mage_tome_spine', makeRoundedBox(0.08 * S, 0.06 * S, 0.36 * S, 0.018 * S, 1, 2.5), matGold);
    tomeGroup.add(tomeSpine);

    const coverGeo = makeRoundedBox(0.24 * S, 0.036 * S, 0.36 * S, 0.012 * S, 1, 2.5);
    const pageGeo = makeRoundedBox(0.21 * S, 0.042 * S, 0.32 * S, 0.012 * S, 1, 2.4);
    let pageMeshL = null;
    for (const sgn of [-1, 1]) {
        const cov = makeMesh(`mage_tome_cover_${sgn > 0 ? 'l' : 'r'}`, coverGeo, matIron);
        cov.position.set(sgn * 0.13 * S, 0.02 * S, 0);
        cov.rotation.z = sgn * 0.24;
        tomeGroup.add(cov);

        const pg = makeMesh(`mage_tome_page_${sgn > 0 ? 'l' : 'r'}`, pageGeo, matRobeStone);
        pg.position.set(sgn * 0.12 * S, 0.048 * S, 0);
        pg.rotation.z = sgn * 0.24;
        tomeGroup.add(pg);
        if (sgn > 0) pageMeshL = pg;
    }
    coverGeo.dispose(); pageGeo.dispose();

    const matTomeRune = makeCanvasDecal('mat_tome_page_rune', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#EAE5DC';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.42, w * 0.20, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.trim;
        for (let i = 0; i < 3; i++) {
            ctx2d.fillRect(54, h * 0.68 + i * 24, w - 108, 10);
        }
    }, { width: 256, height: 256, dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true });
    if (pageMeshL) {
        mountSurfaceDecal('mage_tome_rune_decal', pageMeshL, matTomeRune, [0.16 * S, 0.24 * S], { face: '+y', surfaceOffset: 0.005 * S, parent: tomeGroup });
    }

    // ---- 5. Towering Arcane Staff & core_pivot Energy Crystal ----
    const staffBotY = L.plinthTopY - 0.03 * S;
    const staffLen = L.staffTopY - staffBotY;
    const staffGeo = makeTaperedTube([
        [L.staffX, staffBotY, L.staffZ],
        [L.staffX, staffBotY + staffLen * 0.5, L.staffZ],
        [L.staffX, L.staffTopY, L.staffZ]
    ], [0.055 * S, 0.048 * S, 0.062 * S], 12, 10);
    animGroup.add(markNamedPart(makeMesh('mage_staff_shaft', staffGeo, matIron)));
    staffGeo.dispose();

    const ferruleGeo = makeLatheProfile([[0, 0], [0.10 * S, 0], [0.09 * S, 0.14 * S], [0.065 * S, 0.20 * S], [0, 0.20 * S]], 12);
    const ferrule = makeMesh('mage_staff_ferrule', ferruleGeo, matGold);
    ferrule.position.set(L.staffX, staffBotY, L.staffZ);
    animGroup.add(ferrule);
    ferruleGeo.dispose();

    const staffRibbonGeo = wrapRibbonOnSurface(0.064 * S, staffBotY + 0.35 * S, L.staffTopY - 0.22 * S, {
        turns: 3.0, samples: 28, thickness: 0.018 * S, width: 0.042 * S, embed: 0.005 * S
    });
    const staffRibbon = makeMesh('mage_staff_ribbon', staffRibbonGeo, matGold);
    staffRibbon.position.set(L.staffX, 0, L.staffZ);
    animGroup.add(staffRibbon);
    staffRibbonGeo.dispose();

    const staffCollarGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.14 * S, 0.08 * S], [0.09 * S, 0.16 * S], [0, 0.16 * S]], 12);
    const staffCollar = makeMesh('mage_staff_collar', staffCollarGeo, matGold);
    staffCollar.position.set(L.staffX, L.staffTopY - 0.06 * S, L.staffZ);
    animGroup.add(staffCollar);
    staffCollarGeo.dispose();

    for (const sgn of [-1, 1]) {
        const prongGeo = makeTaperedTube([
            [L.staffX, L.staffTopY + 0.04 * S, L.staffZ],
            [L.staffX + sgn * 0.24 * S, L.staffTopY + 0.18 * S, L.staffZ],
            [L.staffX + sgn * 0.26 * S, L.staffTopY + 0.42 * S, L.staffZ],
            [L.staffX + sgn * 0.11 * S, L.staffTopY + 0.56 * S, L.staffZ]
        ], [0.042 * S, 0.036 * S, 0.028 * S, 0.014 * S], 10, 8);
        animGroup.add(makeMesh(`mage_staff_prong_${sgn > 0 ? 'l' : 'r'}`, prongGeo, matGold));
        prongGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.staffX, L.orbY, L.staffZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 0.8 }
    }));

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rOrb, 0)));
    crystalGeo.scale(0.85, 1.32, 0.85);
    const coreCrystal = markNamedPart(makeMesh('mage_staff_crystal', crystalGeo, matGlow, false));
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);
    crystalGeo.dispose();

    const orbRingPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        orbRingPts.push([Math.cos(a) * L.rOrb * 1.48, Math.sin(a) * L.rOrb * 0.52, Math.sin(a) * L.rOrb * 1.38]);
    }
    const orbRingGeo = makeTaperedTube(orbRingPts, 0.018 * S, 16, 6, { closed: true });
    const orbRing = makeMesh('mage_staff_astrolabe_ring', orbRingGeo, matGold);
    orbRing.userData.allowFloat = true;
    corePivot.add(orbRing);
    orbRingGeo.dispose();

    // ---- 6. Optional Corner Arena Braziers & Rear Arcane Halo Arch ----
    if (hasBraziersAndRing) {
        const brazPedGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.20 * S, 0.08 * S], [0.12 * S, 0.24 * S],
            [0.14 * S, 0.44 * S], [0.24 * S, 0.56 * S], [0.22 * S, 0.62 * S], [0, 0.62 * S]
        ], 12);
        const brazRimGeo = makeLatheProfile([
            [0, 0], [0.25 * S, 0], [0.27 * S, 0.08 * S], [0.21 * S, 0.12 * S], [0, 0.12 * S]
        ], 12);
        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.14 * S, 0));

        for (const [tag, rx, rz] of [['fl', 0.84, 0.84], ['fr', -0.84, 0.84], ['bl', 0.84, -0.84], ['br', -0.84, -0.84]]) {
            const bPed = makeMesh(`arena_brazier_ped_${tag}`, brazPedGeo, matDarkStone);
            placeOnPlinth(bPed, step1, { xRatio: rx, zRatio: rz, margin: 0.26 * S, embed: 0.02 * S });
            animGroup.add(bPed);

            const bRim = makeMesh(`arena_brazier_rim_${tag}`, brazRimGeo, matGold);
            bRim.position.set(bPed.position.x, bPed.position.y + 0.58 * S, bPed.position.z);
            animGroup.add(bRim);

            const ember = makeMesh(`arena_brazier_ember_${tag}`, emberGeo, matGlow, false);
            ember.scale.set(1.0, 1.35, 1.0);
            ember.position.set(bPed.position.x, bPed.position.y + 0.74 * S, bPed.position.z);
            animGroup.add(ember);
        }
        brazPedGeo.dispose(); brazRimGeo.dispose(); emberGeo.dispose();

        // Rear Carved Arcane Halo Arch bridged solidly to the pedestal cornice
        const haloCenterY = L.shoulderY + 0.34 * S;
        const haloZ = -0.58 * S;
        const rHalo = 1.06 * S;
        const haloPts = [];
        for (let i = 0; i <= 14; i++) {
            const ang = -Math.PI * 0.16 + (i / 14) * (Math.PI * 1.32);
            haloPts.push([Math.cos(ang) * rHalo, haloCenterY + Math.sin(ang) * rHalo, haloZ]);
        }
        const haloGeo = makeTaperedTube(haloPts, 0.068 * S, 20, 8, { profile: 'd_trim', aspect: 0.75, normalHint: [0, 0, 1] });
        animGroup.add(markNamedPart(makeMesh('arena_rear_halo_arch', haloGeo, matGold)));
        haloGeo.dispose();

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `halo_arch_strut_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.76 * S, L.plinthTopY - 0.04 * S, haloZ],
                [sgn * Math.cos(-Math.PI * 0.16) * rHalo, haloCenterY + Math.sin(-Math.PI * 0.16) * rHalo, haloZ],
                [0.08 * S, 0.06 * S],
                matDarkStone,
                { parent: animGroup, embed: 0.04 * S }
            );
        }

        const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.085 * S, 0));
        for (let gi = 0; gi < 5; gi++) {
            const ang = Math.PI * 0.12 + (gi / 4) * (Math.PI * 0.76);
            const gem = makeMesh(`halo_rune_crystal_${gi + 1}`, gemGeo, matGlow, false);
            gem.position.set(Math.cos(ang) * (rHalo + 0.10 * S), haloCenterY + Math.sin(ang) * (rHalo + 0.10 * S), haloZ);
            gem.rotation.z = ang - Math.PI * 0.5;
            animGroup.add(gem);
        }
        gemGeo.dispose();
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.step1H, L.plinthW * 0.5 + 0.35 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.statueTopY + 0.22 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('vfx_emitter', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider([step1, step2, pedestal, cornice], { name: 'col_statue_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([baseDisc, robeSkirt, torsoUpper, headGroup, handR, tomeGroup], { name: 'col_statue_figure', type: 'box', parentNode: animGroup, layer: 'architecture' });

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