// Asset: rose_window_tracery | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Gothic cathedral 2.0m modular wall featuring perforated stone rose window tracery,
// radial mullions, quatrefoil/lancet cusps, jewel stained glass, and optional crocket arch.

export const meta = {
    id: 'rose_window_tracery',
    name: 'Gothic Rose Window Tracery',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'stained_glass_window', 'tiling_wall'],
    sceneTags: ['gothic', 'cathedral', 'rose_window', 'tracery', 'stained_glass', 'modular', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cathedral_limestone', options: ['cathedral_limestone', 'obsidian_abbey', 'sandstone_cloister'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        spokeCount: { type: 'integer', group: 'structure', default: 8, min: 6, max: 12, step: 2 },
        hasOuterCrocketArch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cathedral Rose Hero', values: { colorway: 'cathedral_limestone', accentColor: '', wallHeight: 3.0, spokeCount: 8, hasOuterCrocketArch: true, nightMode: false } },
        compact_min: { label: 'Compact Cloister Rose', values: { colorway: 'cathedral_limestone', accentColor: '', wallHeight: 2.6, spokeCount: 6, hasOuterCrocketArch: false, nightMode: false } },
        grand_max: { label: 'Grand 12-Spoke Nave', values: { colorway: 'sandstone_cloister', accentColor: '', wallHeight: 3.4, spokeCount: 12, hasOuterCrocketArch: true, nightMode: false } },
        night_or_state: { label: 'Vesper Lit Abbey', values: { colorway: 'obsidian_abbey', accentColor: '#FF9E2C', wallHeight: 3.0, spokeCount: 10, hasOuterCrocketArch: true, nightMode: true } },
        alt_silhouette: { label: 'Obsidian 6-Petal Arch', values: { colorway: 'obsidian_abbey', accentColor: '#00E5FF', wallHeight: 3.2, spokeCount: 6, hasOuterCrocketArch: true, nightMode: false } }
    },
    relatedAssets: ['gothic_flying_buttress_wall', 'cathedral_rib_vault_arch', 'stone_lancet_window_wall', 'wrought_iron_sanctuary_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cathedral_limestone', 'obsidian_abbey', 'sandstone_cloister'], 'cathedral_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const spokeCount = clampInt(options.spokeCount, 6, 12, 8);
    const hasOuterCrocketArch = options.hasOuterCrocketArch !== undefined ? Boolean(options.hasOuterCrocketArch) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, spokeCount, hasOuterCrocketArch, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cathedral_limestone: {
            stone: '#C6C0B4', trim: '#9B9488', tracery: '#DED8CC',
            iron: '#343A44', brass: '#D4A24C',
            glassRuby: '#B82D42', glassSapphire: '#2558B8', glassGold: '#E8A838', leadGlass: '#263448'
        },
        obsidian_abbey: {
            stone: '#525864', trim: '#3B404B', tracery: '#707786',
            iron: '#242930', brass: '#C79B46',
            glassRuby: '#C93B6B', glassSapphire: '#2878C8', glassGold: '#FF9E2C', leadGlass: '#1D2430'
        },
        sandstone_cloister: {
            stone: '#C8A87E', trim: '#967956', tracery: '#DFC6A2',
            iron: '#383B40', brass: '#D8A84E',
            glassRuby: '#C23838', glassSapphire: '#246B8E', glassGold: '#F0B642', leadGlass: '#2B3642'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cathedral_limestone;
    const coreGlowHex = resolveHex(accentColor, pal.glassGold);

    const dadoH = 0.68;
    const corniceH = 0.22;
    const shaftH = wallHeight - dadoH - corniceH;
    const rWindow = Math.min(0.72, shaftH * 0.5 - 0.16);
    const winCenterY = dadoH + shaftH * 0.5;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH,
        corniceH,
        shaftH,
        winCenterY,
        rWindow,
        rOuterRing: rWindow * 0.93,
        rMidRing: rWindow * 0.58,
        rOculus: rWindow * 0.23,
        pilasterW: 0.14,
        spokeCount,
        hasOuterCrocketArch: hasOuterCrocketArch ? 1 : 0
    });

    const matStone = makeMat('mat_rose_stone', 'stone_mineral', {
        color: pal.stone, roughness: roleProfile.roughnessLadder.primary || 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_rose_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.83, metalness: 0.04,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matTracery = makeMat('mat_rose_tracery', 'stone_mineral', {
        color: pal.tracery, roughness: 0.78, metalness: 0.04,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_rose_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_rose_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matLeadGlass = makeMat('mat_rose_lead_glass', 'glass_clear', {
        color: pal.leadGlass, roughness: 0.14, metalness: 0.22
    });
    const matGlassRuby = makeMat('mat_rose_glass_ruby', 'glass_clear', {
        color: pal.glassRuby, roughness: 0.12, metalness: 0.16,
        emissive: pal.glassRuby, emissiveIntensity: nightMode ? 0.65 : 0.06,
        dayEmissive: pal.glassRuby, dayEmissiveIntensity: 0.06,
        nightEmissive: pal.glassRuby, nightEmissiveIntensity: 0.65
    });
    const matGlassSapphire = makeMat('mat_rose_glass_sapphire', 'glass_clear', {
        color: pal.glassSapphire, roughness: 0.12, metalness: 0.16,
        emissive: pal.glassSapphire, emissiveIntensity: nightMode ? 0.60 : 0.06,
        dayEmissive: pal.glassSapphire, dayEmissiveIntensity: 0.06,
        nightEmissive: pal.glassSapphire, nightEmissiveIntensity: 0.60
    });
    const matGlassCore = makeMat('mat_rose_glass_core', 'emissive_core', {
        color: coreGlowHex, roughness: 0.10, metalness: 0.14,
        emissive: coreGlowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: coreGlowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: coreGlowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_rose_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B3630';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        const cx = w * 0.5;
        const cy = h * 0.48;
        ctx.strokeStyle = '#E8D5A8';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.24, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * w * 0.07, cy + Math.sin(a) * w * 0.07);
            ctx.lineTo(cx + Math.cos(a) * w * 0.24, cy + Math.sin(a) * w * 0.24);
            ctx.stroke();
        }
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.06, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#E8D5A8';
        ctx.font = 'bold 24px serif';
        ctx.textAlign = 'center';
        ctx.fillText('ANNO MCCXL', cx, h * 0.85, w - 56);
    }, { width: 256, height: 256, roughness: 0.62, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cathedral_limestone;
        const gHex = rHex(applied.accentColor, p.glassGold);
        if (matByName.mat_rose_stone) matByName.mat_rose_stone.color.set(p.stone);
        if (matByName.mat_rose_trim) matByName.mat_rose_trim.color.set(p.trim);
        if (matByName.mat_rose_tracery) matByName.mat_rose_tracery.color.set(p.tracery);
        if (matByName.mat_rose_iron) matByName.mat_rose_iron.color.set(p.iron);
        if (matByName.mat_rose_brass) matByName.mat_rose_brass.color.set(p.brass);
        if (matByName.mat_rose_lead_glass) matByName.mat_rose_lead_glass.color.set(p.leadGlass);
        if (matByName.mat_rose_glass_ruby) {
            matByName.mat_rose_glass_ruby.color.set(p.glassRuby);
            setDayEmissive(matByName.mat_rose_glass_ruby, p.glassRuby, 0.06);
            setNightEmissive(matByName.mat_rose_glass_ruby, p.glassRuby, 0.65);
        }
        if (matByName.mat_rose_glass_sapphire) {
            matByName.mat_rose_glass_sapphire.color.set(p.glassSapphire);
            setDayEmissive(matByName.mat_rose_glass_sapphire, p.glassSapphire, 0.06);
            setNightEmissive(matByName.mat_rose_glass_sapphire, p.glassSapphire, 0.60);
        }
        if (matByName.mat_rose_glass_core) {
            matByName.mat_rose_glass_core.color.set(gHex);
            setDayEmissive(matByName.mat_rose_glass_core, gHex, 0.18);
            setNightEmissive(matByName.mat_rose_glass_core, gHex, 1.45);
        }
    });

    const makeCirclePts = (radius, segs, cy, ccw) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2 * (ccw ? 1 : -1);
            pts.push([Math.cos(a) * radius, cy + Math.sin(a) * radius]);
        }
        return pts;
    };

    const wallOuterPts = [
        [-L.wallW * 0.5, L.dadoH],
        [L.wallW * 0.5, L.dadoH],
        [L.wallW * 0.5, L.wallH - L.corniceH],
        [-L.wallW * 0.5, L.wallH - L.corniceH]
    ];
    const windowHolePts = makeCirclePts(L.rWindow, 32, L.winCenterY, false);
    const mainWallGeo = makeBeveledExtrude(wallOuterPts, L.wallD, 0, { axis: 'z', holes: [windowHolePts] });
    const mainWall = markNamedPart(makeMesh('wall_main_slab', mainWallGeo, matStone));
    animGroup.add(mainWall);
    mainWallGeo.dispose();

    const dadoBase = markNamedPart(makeMesh(
        'wall_dado_base',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.044, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);

    const dadoCap = markNamedPart(makeMesh(
        'wall_dado_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, 0.064, L.wallD + 0.084, 0.012, 2, 2.5)),
        matTracery
    ));
    dadoCap.position.set(0, L.dadoH + 0.012, 0);
    animGroup.add(dadoCap);

    const dadoPanelGeo = makeRecessedPanel(0.64, L.dadoH - 0.18, 0.044, 0.048, 0.026, 0.008);
    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'f' : 'b';
        for (const xSgn of [-1, 1]) {
            const xTag = xSgn > 0 ? 'l' : 'r';
            const panel = makeMesh(`dado_arcade_${zTag}_${xTag}`, dadoPanelGeo, matStone);
            panel.position.set(xSgn * 0.52, L.dadoH * 0.48, zSgn * (L.wallD * 0.5 + 0.028));
            if (zSgn < 0) panel.rotation.y = Math.PI;
            animGroup.add(panel);
        }
    }
    dadoPanelGeo.dispose();

    const plaqueHost = markNamedPart(makeMesh(
        'dado_plaque_tablet',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.32, 0.036, 0.008, 1, 2.6)),
        matTracery
    ));
    plaqueHost.position.set(0, L.dadoH * 0.48, L.wallD * 0.5 + 0.032);
    animGroup.add(plaqueHost);
    mountSurfaceDecal('dado_crest_decal', plaqueHost, matPlaqueDecal, [0.26, 0.26], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.088, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const corniceLip = makeMesh(
        'wall_cornice_lip',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, 0.056, L.wallD + 0.132, 0.010, 1, 2.6)),
        matTracery
    );
    corniceLip.position.set(0, L.wallH - 0.036, 0);
    animGroup.add(corniceLip);

    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.045, 0.06], [0.045, 0.06], [0.032, -0.06], [-0.032, -0.06]],
        0.075, 0.008, { axis: 'z', cornerRadius: 0.008 }
    ));
    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'f' : 'b';
        for (let ci = 0; ci < 7; ci++) {
            const cx = -0.84 + ci * 0.28;
            const corbel = makeMesh(`cornice_corbel_${zTag}_${ci + 1}`, corbelGeo, matTracery);
            corbel.position.set(cx, L.wallH - L.corniceH - 0.042, zSgn * (L.wallD * 0.5 + 0.036));
            animGroup.add(corbel);
        }
    }
    corbelGeo.dispose();

    const pilasterH = L.shaftH - 0.04;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, pilasterH, L.wallD + 0.064, 0.014, 2, 2.5));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.04, 0.095, L.wallD + 0.104, 0.012, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.wallW * 0.5 - L.pilasterW * 0.5 - 0.022);
        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(px, L.dadoH + L.shaftH * 0.5, 0);
        animGroup.add(pilaster);

        const pCap = makeMesh(`wall_pilaster_cap_${tag}`, capGeo, matTracery);
        pCap.position.set(px, L.wallH - L.corniceH - 0.055, 0);
        animGroup.add(pCap);
    }
    pilasterGeo.dispose();
    capGeo.dispose();

    const ashlarGeo = makeRoundedBox(0.18, 0.11, 0.022, 0.006, 1, 2.4);
    const ashlarCoords = [
        [-0.74, L.dadoH + 0.24, L.wallD * 0.5 + 0.008],
        [0.72, L.wallH - L.corniceH - 0.26, L.wallD * 0.5 + 0.008],
        [-0.72, L.wallH - L.corniceH - 0.28, -(L.wallD * 0.5 + 0.008)],
        [0.74, L.dadoH + 0.26, -(L.wallD * 0.5 + 0.008)]
    ];
    for (let i = 0; i < ashlarCoords.length; i++) {
        const block = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        block.position.set(ashlarCoords[i][0], ashlarCoords[i][1], ashlarCoords[i][2]);
        block.rotation.z = (rand() - 0.5) * 0.03;
        animGroup.add(block);
    }
    ashlarGeo.dispose();

    const makeRingExtrude = (rOut, rIn, depth, bevel, segs = 32) => makeBeveledExtrude(
        makeCirclePts(rOut, segs, 0, true),
        depth, bevel,
        { axis: 'z', holes: [makeCirclePts(rIn, segs, 0, false)], bevelSegments: 2 }
    );

    const outerSurroundGeo = bakeConvexEdgeHighlight(makeRingExtrude(L.rWindow + 0.088, L.rWindow - 0.012, L.wallD + 0.072, 0.016, 32));
    const outerSurround = markNamedPart(makeMesh('rose_surround_outer', outerSurroundGeo, matTracery));
    outerSurround.position.set(0, L.winCenterY, 0);
    animGroup.add(outerSurround);
    outerSurroundGeo.dispose();

    const innerRevealGeo = bakeConvexEdgeHighlight(makeRingExtrude(L.rWindow + 0.008, L.rOuterRing, L.wallD - 0.04, 0.012, 32));
    const innerReveal = markNamedPart(makeMesh('rose_surround_inner', innerRevealGeo, matTrim));
    innerReveal.position.set(0, L.winCenterY, 0);
    animGroup.add(innerReveal);
    innerRevealGeo.dispose();

    const midRingGeo = bakeConvexEdgeHighlight(makeRingExtrude(L.rMidRing + 0.032, L.rMidRing - 0.032, 0.165, 0.010, 32));
    const midRing = markNamedPart(makeMesh('rose_mid_ring', midRingGeo, matTracery));
    midRing.position.set(0, L.winCenterY, 0);
    animGroup.add(midRing);
    midRingGeo.dispose();

    const oculusRingGeo = bakeConvexEdgeHighlight(makeRingExtrude(L.rOculus + 0.030, L.rOculus - 0.026, 0.185, 0.010, 24));
    const oculusRing = markNamedPart(makeMesh('rose_oculus_ring', oculusRingGeo, matTracery));
    oculusRing.position.set(0, L.winCenterY, 0);
    animGroup.add(oculusRing);
    oculusRingGeo.dispose();

    const ironRingGeo = new THREE.TorusGeometry(L.rMidRing, 0.012, 6, 32);
    for (const zSgn of [-1, 1]) {
        const ironRing = makeMesh(`rose_iron_ring_${zSgn > 0 ? 'f' : 'b'}`, ironRingGeo, matIron);
        ironRing.position.set(0, L.winCenterY, zSgn * 0.036);
        animGroup.add(ironRing);
    }
    ironRingGeo.dispose();

    const glassBackGeo = makeBeveledExtrude(makeCirclePts(L.rOuterRing + 0.01, 32, 0, true), 0.014, 0, { axis: 'z' });
    const glassBack = markNamedPart(makeMesh('rose_glass_backing', glassBackGeo, matLeadGlass, false));
    glassBack.position.set(0, L.winCenterY, 0);
    animGroup.add(glassBack);
    glassBackGeo.dispose();

    const oculusGlassGeo = makeBeveledExtrude(makeCirclePts(L.rOculus - 0.012, 24, 0, true), 0.032, 0.004, { axis: 'z' });
    const oculusGlass = markNamedPart(makeMesh('rose_oculus_jewel', oculusGlassGeo, matGlassCore, false));
    oculusGlass.position.set(0, L.winCenterY, 0);
    animGroup.add(oculusGlass);
    oculusGlassGeo.dispose();

    const bossProfile = [
        [0, -0.038], [0.022, -0.038], [0.056, -0.022], [0.068, 0],
        [0.056, 0.022], [0.022, 0.038], [0, 0.038]
    ];
    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile(bossProfile, 16));
    const oculusBoss = markNamedPart(makeMesh('rose_oculus_boss', bossGeo, matBrass));
    oculusBoss.position.set(0, L.winCenterY, 0);
    oculusBoss.rotation.x = Math.PI * 0.5;
    animGroup.add(oculusBoss);
    bossGeo.dispose();

    const rOuterBand = (L.rMidRing + L.rOuterRing) * 0.5;
    const rInnerBand = (L.rOculus + L.rMidRing) * 0.52;
    const chordOuter = 2 * rOuterBand * Math.sin(Math.PI / L.spokeCount);
    const rFoil = Math.min((L.rOuterRing - L.rMidRing) * 0.46, chordOuter * 0.42);
    const rCusp = Math.min((L.rMidRing - L.rOculus) * 0.38, 2 * rInnerBand * Math.sin(Math.PI / L.spokeCount) * 0.36);

    const foilGeo = new THREE.TorusGeometry(rFoil, 0.020, 8, 16);
    const cuspGeo = new THREE.TorusGeometry(rCusp, 0.015, 6, 12);
    const foilPaneGeo = makeBeveledExtrude(makeCirclePts(Math.max(0.03, rFoil - 0.014), 14, 0, true), 0.026, 0.002, { axis: 'z' });
    const innerPaneGeo = makeBeveledExtrude(makeCirclePts(Math.max(0.024, rCusp - 0.010), 12, 0, true), 0.026, 0.002, { axis: 'z' });
    const spokeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054, 0.042, 0.148, 0.008, 1, 2.5));

    for (let i = 0; i < L.spokeCount; i++) {
        const ang = (i / L.spokeCount) * Math.PI * 2;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);

        const pStart = [cosA * (L.rOculus - 0.01), L.winCenterY + sinA * (L.rOculus - 0.01), 0];
        const pEnd = [cosA * (L.rOuterRing + 0.015), L.winCenterY + sinA * (L.rOuterRing + 0.015), 0];
        makeStrutBetween(`rose_spoke_${i + 1}`, pStart, pEnd, [0.024, 0.028], matTracery, {
            embed: 0.012, radialSeg: 8, parent: animGroup
        });

        const sCap = makeMesh(`rose_spoke_cap_${i + 1}`, spokeCapGeo, matTrim);
        sCap.position.set(cosA * L.rMidRing, L.winCenterY + sinA * L.rMidRing, 0);
        sCap.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(sCap);

        const midAng = ((i + 0.5) / L.spokeCount) * Math.PI * 2;
        const cosM = Math.cos(midAng);
        const sinM = Math.sin(midAng);

        const foil = makeMesh(`rose_outer_foil_${i + 1}`, foilGeo, matTracery);
        foil.position.set(cosM * rOuterBand, L.winCenterY + sinM * rOuterBand, 0);
        foil.scale.set(1, 1, 2.8);
        animGroup.add(foil);

        const outerPaneMat = i % 3 === 0 ? matGlassCore : (i % 2 === 0 ? matGlassRuby : matGlassSapphire);
        const outerPane = makeMesh(`rose_outer_pane_${i + 1}`, foilPaneGeo, outerPaneMat, false);
        outerPane.position.set(cosM * rOuterBand, L.winCenterY + sinM * rOuterBand, 0);
        animGroup.add(outerPane);

        const cusp = makeMesh(`rose_inner_cusp_${i + 1}`, cuspGeo, matTracery);
        cusp.position.set(cosM * rInnerBand, L.winCenterY + sinM * rInnerBand, 0);
        cusp.scale.set(1, 1, 2.4);
        animGroup.add(cusp);

        const innerPaneMat = i % 2 === 0 ? matGlassSapphire : matGlassRuby;
        const innerPane = makeMesh(`rose_inner_pane_${i + 1}`, innerPaneGeo, innerPaneMat, false);
        innerPane.position.set(cosM * rInnerBand, L.winCenterY + sinM * rInnerBand, 0);
        animGroup.add(innerPane);
    }
    foilGeo.dispose();
    cuspGeo.dispose();
    foilPaneGeo.dispose();
    innerPaneGeo.dispose();
    spokeCapGeo.dispose();

    const bannerBracket = markNamedPart(makeMesh(
        'mason_iron_hook_l',
        bakeConvexEdgeHighlight(makeRoundedBox(0.048, 0.14, 0.082, 0.008, 1, 2.5)),
        matIron
    ));
    bannerBracket.position.set(0.84, L.dadoH + 0.42, L.wallD * 0.5 + 0.052);
    animGroup.add(bannerBracket);

    const hookRing = makeMesh('mason_iron_ring_l', new THREE.TorusGeometry(0.042, 0.010, 6, 12), matBrass);
    hookRing.position.set(0.84, L.dadoH + 0.34, L.wallD * 0.5 + 0.086);
    animGroup.add(hookRing);

    if (hasOuterCrocketArch) {
        const rArch = L.rWindow + 0.145;
        const archHalfSpan = Math.min(0.80, rArch);
        const archPtsL = [];
        const archPtsR = [];
        for (let k = 0; k <= 8; k++) {
            const t = k / 8;
            const ang = t * Math.PI * 0.5;
            const ax = Math.cos(ang) * archHalfSpan;
            const ay = L.winCenterY + Math.sin(ang) * rArch + Math.pow(t, 2.2) * 0.08;
            archPtsL.push([ax, ay, 0]);
            archPtsR.push([-ax, ay, 0]);
        }
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const zOff = zSgn * (L.wallD * 0.5 + 0.036);
            const ptsL = archPtsL.map(([x, y]) => [x, y, zOff]);
            const ptsR = archPtsR.map(([x, y]) => [x, y, zOff]);
            const archL = markNamedPart(makeMesh(`rose_hood_arch_${zTag}_l`, makeTaperedTube(ptsL, 0.034, 16, 8), matTracery));
            const archR = markNamedPart(makeMesh(`rose_hood_arch_${zTag}_r`, makeTaperedTube(ptsR, 0.034, 16, 8), matTracery));
            animGroup.add(archL, archR);
        }

        const apexY = Math.min(L.wallH - L.corniceH - 0.08, L.winCenterY + rArch + 0.08);
        const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.085, 0.11], [0.085, 0.11], [0.056, -0.10], [-0.056, -0.10]],
            L.wallD + 0.112, 0.012, { axis: 'z', cornerRadius: 0.010 }
        ));
        const keystone = markNamedPart(makeMesh('rose_arch_keystone', keystoneGeo, matTracery));
        keystone.position.set(0, apexY, 0);
        animGroup.add(keystone);
        keystoneGeo.dispose();

        const fleuronGeo = makeFaceted(new THREE.OctahedronGeometry(0.048, 0));
        const fleuron = makeMesh('rose_arch_fleuron', fleuronGeo, matBrass);
        fleuron.position.set(0, apexY + 0.02, L.wallD * 0.5 + 0.068);
        animGroup.add(fleuron);
        fleuronGeo.dispose();

        const lanternFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, 0.18, 0.095, 0.010, 1, 2.6));
        const lanternCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.038, 0));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * (L.wallW * 0.5 - L.pilasterW * 0.5 - 0.022);
            const ly = L.winCenterY - 0.06;
            const lz = L.wallD * 0.5 + 0.088;

            const arm = makeMesh(`lantern_arm_${tag}`, makeRoundedBox(0.036, 0.044, 0.11, 0.006, 1, 2.5), matIron);
            arm.position.set(lx, ly + 0.10, L.wallD * 0.5 + 0.052);
            const cage = makeMesh(`lantern_cage_${tag}`, lanternFrameGeo, matIron);
            cage.position.set(lx, ly, lz);
            const glow = makeMesh(`lantern_glow_${tag}`, lanternCoreGeo, matGlassCore, false);
            glow.position.set(lx, ly, lz);
            animGroup.add(arm, cage, glow);
        }
        lanternFrameGeo.dispose();
        lanternCoreGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_rose_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}