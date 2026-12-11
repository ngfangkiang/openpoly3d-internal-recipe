// Asset: wooden_lattice_trellis | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi garden wooden lattice trellis with tapered planter box, dual-plane diagonal lattice,
// pergola crown rafters, brass corner hardware, climbing vines/blossoms, and asymmetric hanging lantern.

export const meta = {
    id: 'wooden_lattice_trellis',
    name: 'Wooden Lattice Trellis',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['garden_structure', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['trellis', 'garden', 'wood', 'lattice', 'planter', 'vines', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cedar_garden', options: ['cedar_garden', 'whitewash_cottage', 'dark_walnut'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trellisWidth: { type: 'number', group: 'proportion', default: 1.5, min: 1.1, max: 1.9, step: 0.2 },
        trellisHeight: { type: 'number', group: 'proportion', default: 2.25, min: 1.85, max: 2.65, step: 0.2 },
        hasVinesAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cedar Garden Trellis', values: { colorway: 'cedar_garden', accentColor: '', trellisWidth: 1.5, trellisHeight: 2.25, hasVinesAndLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bare Trellis', values: { colorway: 'cedar_garden', accentColor: '', trellisWidth: 1.1, trellisHeight: 1.85, hasVinesAndLantern: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Cottage Arch', values: { colorway: 'whitewash_cottage', accentColor: '', trellisWidth: 1.9, trellisHeight: 2.65, hasVinesAndLantern: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Walnut', values: { colorway: 'dark_walnut', accentColor: '#FF9E2C', trellisWidth: 1.5, trellisHeight: 2.45, hasVinesAndLantern: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Whitewash Frame', values: { colorway: 'whitewash_cottage', accentColor: '#FF7EA8', trellisWidth: 1.7, trellisHeight: 2.05, hasVinesAndLantern: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_garden_bench', 'terracotta_herb_planter', 'stone_garden_birdbath', 'cozy_potting_shed'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_garden', 'whitewash_cottage', 'dark_walnut'], 'cedar_garden');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trellisWidth = clamp(options.trellisWidth, 1.1, 1.9, 1.5);
    const trellisHeight = clamp(options.trellisHeight, 1.85, 2.65, 2.25);
    const hasVinesAndLantern = options.hasVinesAndLantern !== undefined ? Boolean(options.hasVinesAndLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, trellisWidth, trellisHeight, hasVinesAndLantern, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cedar_garden: {
            woodMain: '#9C6B3F', woodLight: '#B88454', woodDark: '#6E4726',
            stone: '#7E8690', soil: '#4C3626', leafMain: '#4E9E44', leafLight: '#76BC54',
            blossom: '#FF8AA8', brass: '#D4A24C', glow: '#FF9E2C', pot: '#C66B47'
        },
        whitewash_cottage: {
            woodMain: '#EAE2D3', woodLight: '#F4EFE4', woodDark: '#C8BCA8',
            stone: '#8B929B', soil: '#4A3628', leafMain: '#4B964E', leafLight: '#7CC064',
            blossom: '#F48FB1', brass: '#CFA052', glow: '#FFB84D', pot: '#D27A58'
        },
        dark_walnut: {
            woodMain: '#5C3C24', woodLight: '#7A5234', woodDark: '#3E2716',
            stone: '#6D747E', soil: '#3D2B1E', leafMain: '#3D8442', leafLight: '#63A852',
            blossom: '#FFA07A', brass: '#D8A850', glow: '#FF9E2C', pot: '#B55B3C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_garden;
    const glowHex = resolveHex(accentColor, pal.glow);
    const blossomHex = resolveHex(accentColor, pal.blossom);

    const wScaled = trellisWidth * S;
    const hScaled = trellisHeight * S;
    const planterH = 0.52 * S;
    const plinthH = 0.08 * S;
    const postW = 0.115 * S;
    const beamH = 0.125 * S;
    const postHalfSpan = wScaled * 0.5 - postW * 0.5;
    const postZ = -0.14 * S;
    const railBotY = plinthH + planterH + 0.06 * S;
    const railTopY = hScaled - beamH - 0.10 * S;

    const L = strictLayout({
        S,
        wScaled,
        hScaled,
        plinthW: wScaled + 0.34 * S,
        plinthH,
        plinthD: 0.84 * S,
        planterW: wScaled + 0.14 * S,
        planterH,
        planterD: 0.56 * S,
        planterBaseY: plinthH - 0.01 * S,
        planterTopY: plinthH - 0.01 * S + planterH,
        soilY: plinthH - 0.01 * S + planterH - 0.04 * S,
        postW,
        postHalfSpan,
        postZ,
        postBaseY: plinthH + 0.04 * S,
        postTopY: hScaled - beamH * 0.5,
        beamH,
        beamW: wScaled + 0.42 * S,
        beamD: 0.145 * S,
        topBeamY: hScaled - beamH * 0.5,
        railBotY,
        railTopY,
        railH: 0.068 * S,
        railD: 0.072 * S,
        slatW: 0.036 * S,
        slatThick: 0.015 * S,
        slatStepZ: 0.011 * S,
        rFinial: 0.058 * S,
        rRivet: 0.012 * S
    });

    const matStone = makeMat('mat_trellis_stone', 'stone_mineral', { color: pal.stone, roughness: 0.89, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matSoil = makeMat('mat_trellis_soil', 'stone_mineral', { color: pal.soil, roughness: 0.92, metalness: 0.0 });
    const matWoodMain = makeMat('mat_trellis_wood_main', 'wood_natural', { color: pal.woodMain, roughness: 0.74, metalness: 0.02 });
    const matWoodLight = makeMat('mat_trellis_wood_light', 'wood_natural', { color: pal.woodLight, roughness: 0.70, metalness: 0.02 });
    const matWoodDark = makeMat('mat_trellis_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.02 });
    const matBrass = makeMat('mat_trellis_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_trellis_iron', 'metal_hardware', { color: '#383E48', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
    const matLeafMain = makeMat('mat_trellis_leaf_main', 'primary_surface', { color: pal.leafMain, roughness: 0.52, metalness: 0.02 });
    const matLeafLight = makeMat('mat_trellis_leaf_light', 'primary_surface', { color: pal.leafLight, roughness: 0.48, metalness: 0.02 });
    const matVine = makeMat('mat_trellis_vine', 'wood_natural', { color: '#5A6E38', roughness: 0.72, metalness: 0.02, microKind: 'bark' });
    const matBlossom = makeMat('mat_trellis_blossom', 'cloth_accent', { color: blossomHex, roughness: 0.44, metalness: 0.04 });
    const matPollen = makeMat('mat_trellis_pollen', 'secondary_trim', { color: '#FFD25A', roughness: 0.36, metalness: 0.06 });
    const matPot = makeMat('mat_trellis_pot', 'stone_mineral', { color: pal.pot, roughness: 0.66, metalness: 0.02 });
    const matGlass = makeMat('mat_trellis_glass', 'glass_clear', {
        color: '#DDF4FF', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_trellis_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_garden;
        const g = rHex(applied.accentColor, p.glow);
        const b = rHex(applied.accentColor, p.blossom);
        if (matByName.mat_trellis_wood_main) matByName.mat_trellis_wood_main.color.set(p.woodMain);
        if (matByName.mat_trellis_wood_light) matByName.mat_trellis_wood_light.color.set(p.woodLight);
        if (matByName.mat_trellis_wood_dark) matByName.mat_trellis_wood_dark.color.set(p.woodDark);
        if (matByName.mat_trellis_stone) matByName.mat_trellis_stone.color.set(p.stone);
        if (matByName.mat_trellis_leaf_main) matByName.mat_trellis_leaf_main.color.set(p.leafMain);
        if (matByName.mat_trellis_leaf_light) matByName.mat_trellis_leaf_light.color.set(p.leafLight);
        if (matByName.mat_trellis_blossom) matByName.mat_trellis_blossom.color.set(b);
        if (matByName.mat_trellis_brass) matByName.mat_trellis_brass.color.set(p.brass);
        if (matByName.mat_trellis_pot) matByName.mat_trellis_pot.color.set(p.pot);
        if (matByName.mat_trellis_lantern_glow) {
            matByName.mat_trellis_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_trellis_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_trellis_lantern_glow, g, 1.65);
        }
    });

    const planterGroup = new THREE.Group();
    planterGroup.name = 'trellis_planter_assembly';
    animGroup.add(planterGroup);

    const plinth = markNamedPart(makeMesh('trellis_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    planterGroup.add(plinth);

    const planterBody = markNamedPart(makeMesh('planter_box_body', makeRoundedBox(L.planterW, L.planterH, L.planterD, 0.034 * S, 2, 2.45, 1.04), matWoodMain));
    planterBody.position.set(0, L.planterBaseY + L.planterH * 0.5, 0);
    planterGroup.add(planterBody);

    const planterRim = markNamedPart(makeMesh('planter_top_rim', bakeConvexEdgeHighlight(makeRoundedBox(L.planterW + 0.09 * S, 0.072 * S, L.planterD + 0.09 * S, 0.022 * S, 2, 2.4)), matWoodLight));
    planterRim.position.set(0, L.planterTopY - 0.018 * S, 0);
    planterGroup.add(planterRim);

    const planterFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.planterH + 0.02 * S, 0.088 * S, 0.018 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const st = makeMesh(`planter_corner_stile_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, planterFootGeo, matWoodDark);
            st.position.set(sx * (L.planterW * 0.5 - 0.022 * S), L.planterBaseY + L.planterH * 0.49, sz * (L.planterD * 0.5 - 0.022 * S));
            planterGroup.add(st);
        }
    }
    planterFootGeo.dispose();

    const frontPanelW = L.planterW - 0.24 * S;
    const frontPanelH = L.planterH - 0.16 * S;
    const frontPanelGeo = makeRecessedPanel(frontPanelW, frontPanelH, 0.044 * S, 0.045 * S, 0.022 * S, 0.01 * S);
    const frontPanel = markNamedPart(makeMesh('planter_front_panel', frontPanelGeo, matWoodLight));
    frontPanel.position.set(0, L.planterBaseY + L.planterH * 0.48, L.planterD * 0.5 + 0.024 * S);
    planterGroup.add(frontPanel);

    const backPanel = makeMesh('planter_back_panel', frontPanelGeo, matWoodLight);
    backPanel.position.set(0, L.planterBaseY + L.planterH * 0.48, -(L.planterD * 0.5 + 0.024 * S));
    backPanel.rotation.y = Math.PI;
    planterGroup.add(backPanel);
    frontPanelGeo.dispose();

    const crestMat = makeCanvasDecal('mat_trellis_botanical_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#3E2716';
        ctx2d.beginPath();
        ctx2d.roundRect(18, 18, w - 36, h - 36, 36);
        ctx2d.fill();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.roundRect(30, 30, w - 60, h - 60, 28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#76BC54';
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.5 - 32, h * 0.42, 34, 18, -0.55, 0, Math.PI * 2);
        ctx2d.ellipse(w * 0.5 + 32, h * 0.42, 34, 18, 0.55, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFD25A';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.36, 16, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 38px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BOTANICA', w * 0.5, h * 0.72, w - 100);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.16 });
    mountSurfaceDecal('planter_front_plaque', frontPanel, crestMat, [Math.min(0.46 * S, frontPanelW * 0.48), 0.22 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.005 * S, parent: planterGroup
    });

    const soilBed = markNamedPart(makeMesh('planter_soil_bed', makeRoundedBox(L.planterW - 0.10 * S, 0.07 * S, L.planterD - 0.10 * S, 0.02 * S, 2, 2.3), matSoil));
    soilBed.position.set(0, L.soilY + 0.006 * S, 0);
    planterGroup.add(soilBed);

    const moundGeo = makeSmoothBlob(0.11 * S, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.14, scaleX: 1.55, scaleY: 0.45, scaleZ: 1.15, seed: 11 });
    for (const [mi, mx, mz] of [[1, -L.planterW * 0.24, 0.06 * S], [2, 0.04 * S, 0.08 * S], [3, L.planterW * 0.26, 0.04 * S]]) {
        const m = makeMesh(`soil_mound_${mi}`, moundGeo, matSoil);
        m.position.set(mx, L.soilY + 0.036 * S, mz);
        m.rotation.y = (rand() - 0.5) * 1.4;
        planterGroup.add(m);
    }
    moundGeo.dispose();

    const grassGeo = makeSmoothBlob(0.085 * S, { wSeg: lodSeg(9, 7), hSeg: lodSeg(7, 6), amp: 0.18, scaleX: 1.3, scaleY: 0.78, scaleZ: 1.1, seed: 23 });
    for (const [gi, gx, gz, sc] of [
        [1, -L.planterW * 0.30, 0.08 * S, 1.0],
        [2, -L.planterW * 0.08, 0.11 * S, 0.85],
        [3, L.planterW * 0.22, 0.09 * S, 0.95]
    ]) {
        const g = makeMesh(`planter_tuft_${gi}`, grassGeo, gi % 2 === 0 ? matLeafLight : matLeafMain);
        g.position.set(gx, L.soilY + 0.065 * S, gz);
        g.scale.setScalar(sc);
        g.rotation.set((rand() - 0.5) * 0.1, (rand() - 0.5) * 2.0, (rand() - 0.5) * 0.1);
        planterGroup.add(g);
    }
    grassGeo.dispose();

    const potLathe = makeLatheProfile([
        [0, 0], [0.075 * S, 0], [0.095 * S, 0.13 * S], [0.108 * S, 0.145 * S],
        [0.108 * S, 0.175 * S], [0.086 * S, 0.175 * S], [0.080 * S, 0.14 * S], [0, 0.135 * S]
    ], lodSeg(14, 10));
    const sidePot = markNamedPart(makeMesh('plinth_terracotta_pot', potLathe, matPot));
    const potX = Math.min(L.plinthW * 0.5 - 0.13 * S, L.planterW * 0.5 + 0.02 * S);
    const potZ = Math.min(L.plinthD * 0.5 - 0.13 * S, L.planterD * 0.5 + 0.06 * S);
    sidePot.position.set(-potX * 0.72, L.plinthH - 0.008 * S, potZ * 0.92);
    planterGroup.add(sidePot);
    const potPlant = makeMesh('plinth_pot_sprout', makeSmoothBlob(0.068 * S, { wSeg: 9, hSeg: 7, amp: 0.16, scaleX: 1.15, scaleY: 0.92, scaleZ: 1.1, seed: 41 }), matLeafLight);
    potPlant.position.set(-potX * 0.72, L.plinthH + 0.165 * S, potZ * 0.92);
    planterGroup.add(potPlant);

    const frameGroup = new THREE.Group();
    frameGroup.name = 'trellis_frame_assembly';
    animGroup.add(frameGroup);

    const postH = L.postTopY - L.postBaseY;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postW, 0.022 * S, 2, 2.45));
    for (const sgn of [-1, 1]) {
        const post = markNamedPart(makeMesh(`trellis_post_${sgn > 0 ? 'l' : 'r'}`, postGeo, matWoodMain));
        post.position.set(sgn * L.postHalfSpan, L.postBaseY + postH * 0.5, L.postZ);
        frameGroup.add(post);
    }
    postGeo.dispose();

    const topBeam = markNamedPart(makeMesh('trellis_pergola_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.028 * S, 2, 2.4)), matWoodMain));
    topBeam.position.set(0, L.topBeamY, L.postZ);
    frameGroup.add(topBeam);

    const rafterCount = Math.max(3, Math.round(trellisWidth / 0.36));
    const rafterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.056 * S, 0.40 * S, 0.015 * S, 1, 2.45));
    for (let i = 0; i < rafterCount; i++) {
        const u = rafterCount === 1 ? 0 : (i / (rafterCount - 1)) * 2 - 1;
        const rx = u * (L.postHalfSpan + 0.06 * S);
        const raf = makeMesh(`pergola_rafter_${i + 1}`, rafterGeo, matWoodLight);
        raf.position.set(rx, L.topBeamY + L.beamH * 0.5 + 0.018 * S, L.postZ + 0.03 * S);
        frameGroup.add(raf);
    }
    rafterGeo.dispose();

    const finialGeo = makeLatheProfile([
        [0, 0], [L.rFinial * 0.95, 0], [L.rFinial * 0.85, 0.025 * S], [L.rFinial * 0.55, 0.048 * S],
        [L.rFinial * 0.78, 0.088 * S], [L.rFinial * 0.52, 0.128 * S], [0, 0.148 * S]
    ], lodSeg(12, 8));
    for (const sgn of [-1, 1]) {
        const fin = makeMesh(`trellis_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
        fin.position.set(sgn * (L.postHalfSpan + 0.14 * S), L.topBeamY + L.beamH * 0.5 - 0.008 * S, L.postZ);
        frameGroup.add(fin);
    }
    finialGeo.dispose();

    const innerSpanW = L.postHalfSpan * 2 - L.postW + 0.024 * S;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW, L.railH, L.railD, 0.015 * S, 1, 2.5));
    const botRail = markNamedPart(makeMesh('trellis_rail_bottom', railGeo, matWoodDark));
    botRail.position.set(0, L.railBotY, L.postZ);
    const topRail = markNamedPart(makeMesh('trellis_rail_top', railGeo, matWoodDark));
    topRail.position.set(0, L.railTopY, L.postZ);
    frameGroup.add(botRail, topRail);
    railGeo.dispose();

    const xMin = -(L.postHalfSpan - L.postW * 0.5 + 0.012 * S);
    const xMax = -xMin;
    const yMin = L.railBotY + L.railH * 0.5 - 0.012 * S;
    const yMax = L.railTopY - L.railH * 0.5 + 0.012 * S;
    const diagSpacing = 0.25 * S;
    const slatBaseGeo = makeRoundedBox(1.0, L.slatW, L.slatThick, 0.005 * S, 1, 2.5);

    const clipDiagSlat = (dir, offsetC) => {
        const pts = [];
        const addIfValid = (x, y) => {
            if (x >= xMin - 1e-4 && x <= xMax + 1e-4 && y >= yMin - 1e-4 && y <= yMax + 1e-4) {
                for (const p of pts) {
                    if (Math.hypot(p[0] - x, p[1] - y) < 1e-3) return;
                }
                pts.push([x, y]);
            }
        };
        addIfValid(xMin, dir * xMin + offsetC);
        addIfValid(xMax, dir * xMax + offsetC);
        addIfValid((yMin - offsetC) / dir, yMin);
        addIfValid((yMax - offsetC) / dir, yMax);
        if (pts.length < 2) return null;
        const dx = pts[1][0] - pts[0][0];
        const dy = pts[1][1] - pts[0][1];
        const len = Math.hypot(dx, dy);
        if (len < 0.12 * S) return null;
        return { cx: (pts[0][0] + pts[1][0]) * 0.5, cy: (pts[0][1] + pts[1][1]) * 0.5, len, ang: Math.atan2(dy, dx) };
    };

    const cMinPos = yMin - xMax;
    const cMaxPos = yMax - xMin;
    let slatIdx = 0;
    for (let c = cMinPos + diagSpacing * 0.65; c <= cMaxPos - diagSpacing * 0.65; c += diagSpacing) {
        const seg = clipDiagSlat(1, c);
        if (!seg) continue;
        slatIdx += 1;
        const slatGeo = makeRoundedBox(seg.len, L.slatW, L.slatThick, 0.004 * S, 1, 2.5);
        const slat = makeMesh(`lattice_slat_fwd_${slatIdx}`, slatGeo, matWoodLight);
        slat.position.set(seg.cx, seg.cy, L.postZ + L.slatStepZ);
        slat.rotation.z = seg.ang;
        frameGroup.add(slat);
    }

    const cMinNeg = yMin + xMin;
    const cMaxNeg = yMax + xMax;
    let slatBackIdx = 0;
    for (let c = cMinNeg + diagSpacing * 0.65; c <= cMaxNeg - diagSpacing * 0.65; c += diagSpacing) {
        const seg = clipDiagSlat(-1, c);
        if (!seg) continue;
        slatBackIdx += 1;
        const slatGeo = makeRoundedBox(seg.len, L.slatW, L.slatThick, 0.004 * S, 1, 2.5);
        const slat = makeMesh(`lattice_slat_back_${slatBackIdx}`, slatGeo, matWoodMain);
        slat.position.set(seg.cx, seg.cy, L.postZ - L.slatStepZ);
        slat.rotation.z = seg.ang;
        frameGroup.add(slat);
    }
    slatBaseGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, L.postW + 0.022 * S, 0.012 * S, 1, 2.5));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const byTop = L.topBeamY - L.beamH * 0.5 - 0.02 * S;
        const br = makeMesh(`brass_corner_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matBrass);
        br.position.set(sx * L.postHalfSpan, byTop, L.postZ);
        frameGroup.add(br);
        for (const sz of [-1, 1]) {
            const rv = makeMesh(`brass_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            rv.position.set(sx * L.postHalfSpan, byTop, L.postZ + sz * (L.postW * 0.5 + 0.012 * S));
            frameGroup.add(rv);
        }
        makeStrutBetween(
            `pergola_knee_brace_${sx > 0 ? 'l' : 'r'}`,
            [sx * (L.postHalfSpan - L.postW * 0.35), L.topBeamY - 0.28 * S, L.postZ],
            [sx * (L.postHalfSpan - 0.24 * S), L.topBeamY - L.beamH * 0.35, L.postZ],
            0.026 * S, matWoodDark, { parent: frameGroup, embed: 0.02 * S }
        );
    }
    bracketGeo.dispose();
    rivetGeo.dispose();

    if (hasVinesAndLantern) {
        const vinePtsL = [
            [-L.postHalfSpan * 0.72, L.soilY - 0.02 * S, L.postZ + 0.14 * S],
            [-L.postHalfSpan * 0.92, L.railBotY + 0.18 * S, L.postZ + 0.08 * S],
            [-L.postHalfSpan * 0.65, (L.railBotY + L.railTopY) * 0.45, L.postZ + 0.045 * S],
            [-L.postHalfSpan * 0.88, (L.railBotY + L.railTopY) * 0.68, L.postZ - 0.055 * S],
            [-L.postHalfSpan * 0.42, L.railTopY - 0.06 * S, L.postZ + 0.055 * S],
            [L.postHalfSpan * 0.18, L.topBeamY + 0.04 * S, L.postZ + 0.06 * S]
        ];
        const vineMain = markNamedPart(makeMesh('climbing_vine_main', makeTaperedTube(vinePtsL, [0.024 * S, 0.020 * S, 0.018 * S, 0.016 * S, 0.014 * S, 0.010 * S], lodSeg(20, 14), lodSeg(7, 6)), matVine));
        animGroup.add(vineMain);

        const vinePtsR = [
            [L.postHalfSpan * 0.68, L.soilY - 0.02 * S, L.postZ + 0.12 * S],
            [L.postHalfSpan * 0.84, L.railBotY + 0.24 * S, L.postZ - 0.055 * S],
            [L.postHalfSpan * 0.56, (L.railBotY + L.railTopY) * 0.52, L.postZ + 0.05 * S],
            [L.postHalfSpan * 0.24, L.railTopY - 0.16 * S, L.postZ - 0.045 * S]
        ];
        const vineSub = makeMesh('climbing_vine_secondary', makeTaperedTube(vinePtsR, [0.020 * S, 0.016 * S, 0.013 * S, 0.009 * S], lodSeg(16, 12), lodSeg(6, 5)), matVine);
        animGroup.add(vineSub);

        const leafClusterGeo = makeSmoothBlob(0.115 * S, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.18, scaleX: 1.28, scaleY: 0.85, scaleZ: 0.92, seed: 53 });
        const blossomGeo = makeSmoothBlob(0.046 * S, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.15, scaleX: 1.15, scaleY: 1.15, scaleZ: 0.65, seed: 67 });
        const pollenGeo = new THREE.SphereGeometry(0.018 * S, 7, 6);

        const foliageAnchors = [
            [-L.postHalfSpan * 0.86, L.railBotY + 0.22 * S, L.postZ + 0.08 * S, 1.05, true],
            [-L.postHalfSpan * 0.66, (L.railBotY + L.railTopY) * 0.44, L.postZ + 0.055 * S, 1.15, true],
            [-L.postHalfSpan * 0.82, (L.railBotY + L.railTopY) * 0.66, L.postZ - 0.065 * S, 1.0, true],
            [-L.postHalfSpan * 0.44, L.railTopY - 0.04 * S, L.postZ + 0.065 * S, 1.2, true],
            [-L.postHalfSpan * 0.08, L.topBeamY + 0.05 * S, L.postZ + 0.07 * S, 1.08, true],
            [L.postHalfSpan * 0.22, L.topBeamY + 0.04 * S, L.postZ - 0.06 * S, 0.96, false],
            [L.postHalfSpan * 0.78, L.railBotY + 0.26 * S, L.postZ - 0.06 * S, 0.95, true],
            [L.postHalfSpan * 0.52, (L.railBotY + L.railTopY) * 0.52, L.postZ + 0.055 * S, 1.02, true]
        ];

        for (let i = 0; i < foliageAnchors.length; i++) {
            const [fx, fy, fz, fScale, hasFlower] = foliageAnchors[i];
            const leaf = makeMesh(`vine_foliage_puff_${i + 1}`, leafClusterGeo, i % 2 === 0 ? matLeafMain : matLeafLight);
            leaf.position.set(fx, fy, fz);
            leaf.scale.setScalar(fScale);
            leaf.rotation.set((rand() - 0.5) * 0.22, (rand() - 0.5) * 1.2, (rand() - 0.5) * 0.22);
            animGroup.add(leaf);

            if (hasFlower) {
                const fDir = fz >= L.postZ ? 1 : -1;
                const flw = makeMesh(`vine_blossom_${i + 1}`, blossomGeo, matBlossom);
                flw.position.set(fx + (i % 2 === 0 ? 0.05 * S : -0.05 * S), fy + 0.03 * S, fz + fDir * 0.075 * S);
                flw.rotation.set((rand() - 0.5) * 0.3, fDir > 0 ? 0 : Math.PI, (rand() - 0.5) * 0.5);
                const pol = makeMesh(`vine_blossom_core_${i + 1}`, pollenGeo, matPollen);
                pol.position.set(flw.position.x, flw.position.y, flw.position.z + fDir * 0.028 * S);
                animGroup.add(flw, pol);
            }
        }
        leafClusterGeo.dispose();
        blossomGeo.dispose();
        pollenGeo.dispose();

        const lanternX = L.postHalfSpan + 0.22 * S;
        const hookY = L.topBeamY - 0.16 * S;
        const hookPts = [
            [L.postHalfSpan + L.postW * 0.35, hookY - 0.10 * S, L.postZ],
            [L.postHalfSpan + 0.12 * S, hookY + 0.04 * S, L.postZ],
            [lanternX, hookY + 0.02 * S, L.postZ],
            [lanternX, hookY - 0.05 * S, L.postZ]
        ];
        const lanternHook = markNamedPart(makeMesh('garden_lantern_bracket', makeTaperedTube(hookPts, 0.016 * S, lodSeg(12, 8), lodSeg(7, 6)), matIron));
        animGroup.add(lanternHook);

        makeStrutBetween('garden_lantern_chain', [lanternX, hookY - 0.04 * S, L.postZ], [lanternX, hookY - 0.14 * S, L.postZ], 0.008 * S, matBrass, { parent: animGroup, embed: 0.01 * S });

        const lanternCenterY = hookY - 0.25 * S;
        const lanternCap = markNamedPart(makeMesh('garden_lantern_cap', makeLatheProfile([
            [0, 0.08 * S], [0.028 * S, 0.068 * S], [0.095 * S, 0.015 * S], [0.105 * S, 0], [0, 0]
        ], lodSeg(10, 8)), matIron));
        lanternCap.position.set(lanternX, lanternCenterY + 0.065 * S, L.postZ);
        animGroup.add(lanternCap);

        const lanternBase = makeMesh('garden_lantern_base', makeRoundedBox(0.155 * S, 0.036 * S, 0.155 * S, 0.01 * S, 1, 2.4), matIron);
        lanternBase.position.set(lanternX, lanternCenterY - 0.075 * S, L.postZ);
        animGroup.add(lanternBase);

        const lanternGlass = makeMesh('garden_lantern_glass', makeRoundedBox(0.128 * S, 0.125 * S, 0.128 * S, 0.016 * S, 1, 2.3), matGlass, false);
        lanternGlass.position.set(lanternX, lanternCenterY, L.postZ);
        animGroup.add(lanternGlass);

        const lanternCore = markNamedPart(makeMesh('garden_lantern_core', makeSmoothBlob(0.038 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.9, scaleY: 1.35, scaleZ: 0.9 }), matGlow, false));
        lanternCore.position.set(lanternX, lanternCenterY - 0.008 * S, L.postZ);
        animGroup.add(lanternCore);

        for (const cx of [-0.062 * S, 0.062 * S]) {
            for (const cz of [-0.062 * S, 0.062 * S]) {
                makeStrutBetween(
                    `lantern_mullion_${cx > 0 ? 'l' : 'r'}_${cz > 0 ? 'f' : 'b'}`,
                    [lanternX + cx, lanternCenterY - 0.068 * S, L.postZ + cz],
                    [lanternX + cx, lanternCenterY + 0.072 * S, L.postZ + cz],
                    0.008 * S, matBrass, { parent: animGroup, embed: 0.012 * S }
                );
            }
        }
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.planterD * 0.5 + 0.14 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.topBeamY + L.beamH * 0.5 + 0.046 * S, L.postZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('planter_center', animGroup, [0, L.soilY + 0.03 * S, 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(planterGroup, { name: 'col_trellis_planter', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(frameGroup, { name: 'col_trellis_frame', type: 'box', parentNode: animGroup, layer: 'architecture' });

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