// Asset: carved_stone_archway | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked modular carved stone archway with radial voussoirs, impost capitals,
// double-sided relief plaques, configurable crown trim, and optional forged iron wall lanterns.

export const meta = {
    id: 'carved_stone_archway',
    name: 'Carved Stone Archway',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkthrough_arch', 'tiling_wall', 'carved_relief'],
    sceneTags: ['dungeon', 'archway', 'stone', 'carved', 'modular', 'ruin', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'limestone_keep', options: ['limestone_keep', 'crypt_slate', 'mossy_ruin', 'desert_sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'molded_cornice', options: ['molded_cornice', 'battlement', 'carved_pediment'] },
        hasWallLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Limestone Keep Arch',
            values: { colorway: 'limestone_keep', accentColor: '', wallHeight: 3.0, topTrimStyle: 'molded_cornice', hasWallLanterns: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Crypt Arch',
            values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 2.6, topTrimStyle: 'molded_cornice', hasWallLanterns: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Sandstone Pediment',
            values: { colorway: 'desert_sandstone', accentColor: '', wallHeight: 3.4, topTrimStyle: 'carved_pediment', hasWallLanterns: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Crypt Battlement',
            values: { colorway: 'crypt_slate', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'battlement', hasWallLanterns: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Ruin Battlement',
            values: { colorway: 'mossy_ruin', accentColor: '#3FB950', wallHeight: 3.2, topTrimStyle: 'battlement', hasWallLanterns: false, nightMode: false }
        }
    },
    relatedAssets: ['dungeon_stone_wall_2m', 'iron_portcullis_gate', 'dungeon_torch_sconce', 'carved_stone_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['limestone_keep', 'crypt_slate', 'mossy_ruin', 'desert_sandstone'], 'limestone_keep');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['molded_cornice', 'battlement', 'carved_pediment'], 'molded_cornice');
    const hasWallLanterns = options.hasWallLanterns !== undefined ? Boolean(options.hasWallLanterns) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasWallLanterns, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        limestone_keep: { stone: '#8B8F96', trim: '#6B7078', recess: '#4D525A', relief: '#3E434B', iron: '#343A44', brass: '#C89B4B', glow: '#FF9E2C' },
        crypt_slate: { stone: '#646D7A', trim: '#4A525F', recess: '#343B45', relief: '#272D36', iron: '#2C313A', brass: '#B68A44', glow: '#00E5FF' },
        mossy_ruin: { stone: '#68756A', trim: '#4D5B50', recess: '#39453B', relief: '#2C372E', iron: '#31373C', brass: '#9E8B52', glow: '#3FB950' },
        desert_sandstone: { stone: '#C4A57B', trim: '#9B7E58', recess: '#755D3F', relief: '#5A462D', iron: '#3C3632', brass: '#D4A24C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.limestone_keep;
    const glowHex = resolveHex(accentColor, pal.glow);

    const archW = 1.12;
    const rArch = archW * 0.5;
    const corniceH = 0.22;
    const archCrownY = wallHeight - corniceH - 0.26;
    const archSpringY = archCrownY - rArch;
    const sidePierW = (2.0 - archW) * 0.5;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.44,
        plinthH: 0.14,
        corniceH,
        archW,
        rArch,
        archCrownY,
        archSpringY,
        sidePierW,
        spandrelH: wallHeight - corniceH - archSpringY,
        smooth: roleProfile.smoothness || 2.5
    });

    const aoRange = [0, L.wallH];
    const matStone = makeMat('mat_arch_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: roleProfile.primaryMicroKind || 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: aoRange
    });
    const matTrim = makeMat('mat_arch_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: aoRange
    });
    const matRecess = makeMat('mat_arch_recess', 'stone_mineral', {
        color: pal.recess,
        roughness: 0.91,
        metalness: 0.01,
        microTexture: true,
        microKind: 'stone',
        aoYRange: aoRange
    });
    const matIron = makeMat('mat_arch_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_arch_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_arch_glass', 'glass_clear', {
        color: '#E8F4FA',
        roughness: 0.12,
        metalness: 0.12,
        transparent: true,
        opacity: 0.36,
        depthWrite: false
    });
    const matGlow = makeMat('mat_arch_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matReliefDecal = makeCanvasDecal('mat_arch_relief_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.relief;
        ctx.lineWidth = 10;
        ctx.strokeRect(22, 22, w - 44, h - 44);
        ctx.lineWidth = 5;
        ctx.strokeRect(42, 42, w - 84, h - 84);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.beginPath();
        ctx.moveTo(cx, 66);
        ctx.lineTo(w - 64, cy);
        ctx.lineTo(cx, h - 66);
        ctx.lineTo(64, cy);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, Math.min(w, h) * 0.14, 0, Math.PI * 2);
        ctx.stroke();
        for (const dy of [118, h - 118]) {
            ctx.beginPath();
            ctx.arc(cx, dy, 16, 0, Math.PI * 2);
            ctx.stroke();
        }
    }, {
        width: 256,
        height: 512,
        roughness: 0.86,
        metalness: 0.02,
        transparent: true,
        alphaTest: 0.25
    });

    const matKeystoneCrest = makeCanvasDecal('mat_keystone_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.trim,
            primaryColor: pal.relief,
            accentColor: glowHex,
            transparentBg: true
        });
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.82,
        metalness: 0.04,
        transparent: true,
        alphaTest: 0.25,
        dayEmissive: '#000000',
        dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.limestone_keep;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arch_stone) matByName.mat_arch_stone.color.set(p.stone);
        if (matByName.mat_arch_trim) matByName.mat_arch_trim.color.set(p.trim);
        if (matByName.mat_arch_recess) matByName.mat_arch_recess.color.set(p.recess);
        if (matByName.mat_arch_iron) matByName.mat_arch_iron.color.set(p.iron);
        if (matByName.mat_arch_brass) matByName.mat_arch_brass.color.set(p.brass);
        if (matByName.mat_arch_glow) {
            matByName.mat_arch_glow.color.set(g);
            setDayEmissive(matByName.mat_arch_glow, g, 0.35);
            setNightEmissive(matByName.mat_arch_glow, g, 1.65);
        }
        if (matByName.mat_keystone_crest) {
            setDayEmissive(matByName.mat_keystone_crest, '#000000', 0.0);
            setNightEmissive(matByName.mat_keystone_crest, g, 0.85);
        }
    });

    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sidePierW - 0.012, L.plinthH, L.wallD + 0.084, 0.012, 1, L.smooth));
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.016, L.dadoH - L.plinthH, L.wallD + 0.048, 0.012, 1, L.smooth);
    const pilasterH = L.archSpringY - L.dadoH - 0.12;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, pilasterH, L.wallD + 0.056, 0.012, 1, L.smooth));
    const impostBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165, 0.055, L.wallD + 0.082, 0.010, 1, L.smooth));
    const impostTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.195, 0.065, L.wallD + 0.106, 0.012, 1, L.smooth));

    const pierNodesL = [];
    const pierNodesR = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pilasterX = sgn * (L.rArch + 0.068);
        const bucket = sgn > 0 ? pierNodesL : pierNodesR;

        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);
        bucket.push(pier);

        const plinth = makeMesh(`wall_plinth_${tag}`, plinthGeo, matTrim);
        plinth.position.set(pierX, L.plinthH * 0.5, 0);
        animGroup.add(plinth);
        bucket.push(plinth);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX, L.plinthH + (L.dadoH - L.plinthH) * 0.5, 0);
        animGroup.add(dado);

        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(pilasterX, L.dadoH + pilasterH * 0.5, 0);
        animGroup.add(pilaster);
        bucket.push(pilaster);

        const impostBot = makeMesh(`wall_impost_bot_${tag}`, impostBotGeo, matTrim);
        impostBot.position.set(pilasterX, L.archSpringY - 0.12 + 0.0275, 0);
        animGroup.add(impostBot);

        const impostTop = markNamedPart(makeMesh(`wall_impost_top_${tag}`, impostTopGeo, matTrim));
        impostTop.position.set(pilasterX, L.archSpringY - 0.065 + 0.0325, 0);
        animGroup.add(impostTop);
    }
    pierGeo.dispose();
    plinthGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    impostBotGeo.dispose();
    impostTopGeo.dispose();

    const thresholdGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.archW + 0.016, 0.036, L.wallD + 0.036, 0.010, 1, L.smooth));
    const threshold = markNamedPart(makeMesh('arch_threshold', thresholdGeo, matTrim));
    threshold.position.set(0, 0.018, 0);
    animGroup.add(threshold);
    thresholdGeo.dispose();

    const spandrelPts = [];
    const arcSegs = 16;
    spandrelPts.push([-L.rArch - 0.008, 0]);
    for (let i = 0; i <= arcSegs; i++) {
        const ang = Math.PI - (i / arcSegs) * Math.PI;
        spandrelPts.push([Math.cos(ang) * L.rArch, Math.sin(ang) * L.rArch]);
    }
    spandrelPts.push([L.rArch + 0.008, 0]);
    spandrelPts.push([L.rArch + 0.008, L.spandrelH]);
    spandrelPts.push([-L.rArch - 0.008, L.spandrelH]);

    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.wallD - 0.028, 0.006, { axis: 'z', bevelSegments: 2 });
    const spandrel = markNamedPart(makeMesh('arch_spandrel', spandrelGeo, matStone));
    spandrel.position.set(0, L.archSpringY, 0);
    animGroup.add(spandrel);
    spandrelGeo.dispose();

    const voussoirCount = 9;
    const dAng = Math.PI / voussoirCount;
    for (let i = 0; i < voussoirCount; i++) {
        const isKeystone = i === 4;
        const a0 = i * dAng + (isKeystone ? -0.012 : 0.008);
        const a1 = (i + 1) * dAng - (isKeystone ? -0.012 : 0.008);
        const rIn = isKeystone ? L.rArch - 0.018 : L.rArch - 0.008;
        const rOut = isKeystone ? L.rArch + 0.215 : (i % 2 === 0 ? L.rArch + 0.148 : L.rArch + 0.132);
        const vDepth = isKeystone ? L.wallD + 0.084 : (i % 2 === 0 ? L.wallD + 0.048 : L.wallD + 0.038);
        const vBevel = isKeystone ? 0.012 : 0.008;

        const pts = [
            [Math.cos(a0) * rIn, Math.sin(a0) * rIn],
            [Math.cos(a0) * rOut, Math.sin(a0) * rOut],
            [Math.cos(a1) * rOut, Math.sin(a1) * rOut],
            [Math.cos(a1) * rIn, Math.sin(a1) * rIn]
        ];
        const vGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, vDepth, vBevel, { axis: 'z', cornerRadius: 0.006, bevelSegments: 2 }));
        const vName = isKeystone ? 'arch_keystone' : `arch_voussoir_${i + 1}`;
        const vMesh = markNamedPart(makeMesh(vName, vGeo, isKeystone ? matTrim : (i % 2 === 0 ? matTrim : matStone)));
        vMesh.position.set(0, L.archSpringY, 0);
        animGroup.add(vMesh);
        vGeo.dispose();

        if (isKeystone) {
            for (const fz of ['+z', '-z']) {
                mountSurfaceDecal(`keystone_crest_${fz === '+z' ? 'f' : 'b'}`, vMesh, matKeystoneCrest, [0.125, 0.125], {
                    face: fz,
                    shape: 'circle',
                    surfaceOffset: 0.0045
                });
            }
        }
    }

    const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.088, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }));
    const cornice = markNamedPart(makeMesh('wall_cornice', corniceGeo, matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);
    corniceGeo.dispose();

    const lintelNodes = [spandrel, cornice];

    if (topTrimStyle === 'molded_cornice') {
        const capGeo = makeRoundedBox(1.96, 0.044, L.wallD + 0.052, 0.010, 1, L.smooth);
        const cap = markNamedPart(makeMesh('cornice_coping_cap', capGeo, matStone));
        cap.position.set(0, L.wallH + 0.022, 0);
        animGroup.add(cap);
        lintelNodes.push(cap);
        capGeo.dispose();

        const dentilGeo = makeRoundedBox(0.11, 0.064, 0.046, 0.006, 1, L.smooth);
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            for (let di = 0; di < 6; di++) {
                const dx = -0.78 + di * 0.312;
                const dentil = makeMesh(`cornice_dentil_${zTag}_${di + 1}`, dentilGeo, matTrim);
                dentil.position.set(dx, L.wallH - L.corniceH - 0.032, zSgn * (L.wallD * 0.5 + 0.020));
                animGroup.add(dentil);
            }
        }
        dentilGeo.dispose();
    } else if (topTrimStyle === 'battlement') {
        const merlonGeo = makeRoundedBox(0.44, 0.24, L.wallD + 0.036, 0.012, 1, L.smooth);
        const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.47, 0.044, L.wallD + 0.064, 0.010, 1, L.smooth));
        for (const [mi, mx] of [-0.68, 0.0, 0.68].entries()) {
            const merlon = markNamedPart(makeMesh(`battlement_merlon_${mi + 1}`, merlonGeo, matStone));
            merlon.position.set(mx, L.wallH + 0.12, 0);
            const mCap = makeMesh(`battlement_cap_${mi + 1}`, merlonCapGeo, matTrim);
            mCap.position.set(mx, L.wallH + 0.24 + 0.022, 0);
            animGroup.add(merlon, mCap);
            lintelNodes.push(merlon);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();
    } else {
        const pedPts = [[-0.92, 0], [0.92, 0], [0, 0.38]];
        const pedGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pedPts, L.wallD + 0.028, 0.010, { axis: 'z', cornerRadius: 0.012, bevelSegments: 2 }));
        const ped = markNamedPart(makeMesh('carved_pediment_gable', pedGeo, matStone));
        ped.position.set(0, L.wallH, 0);
        animGroup.add(ped);
        lintelNodes.push(ped);
        pedGeo.dispose();

        const bossGeo = new THREE.CylinderGeometry(0.088, 0.098, L.wallD + 0.072, 12);
        bossGeo.rotateX(Math.PI * 0.5);
        const boss = markNamedPart(makeMesh('pediment_medallion', bossGeo, matTrim));
        boss.position.set(0, L.wallH + 0.15, 0);
        animGroup.add(boss);
        bossGeo.dispose();
    }

    const plaqueY = L.dadoH + (L.archSpringY - L.dadoH) * 0.54;
    const plaqueH = Math.min(0.54, (L.archSpringY - L.dadoH) * 0.52);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * 0.825;
        for (const zSgn of [-1, 1]) {
            const face = zSgn > 0 ? '+z' : '-z';
            const zTag = zSgn > 0 ? 'f' : 'b';
            const pGeo = makeRecessedPanel(0.22, plaqueH, 0.032, 0.032, 0.016, 0.006, { face });
            const plaque = makeMesh(`carved_plaque_${zTag}_${tag}`, pGeo, matRecess);
            plaque.position.set(px, plaqueY, zSgn * (L.wallD * 0.5 + 0.010));
            animGroup.add(plaque);
            pGeo.dispose();

            mountSurfaceDecal(`carved_relief_decal_${zTag}_${tag}`, plaque, matReliefDecal, [0.15, plaqueH - 0.07], {
                face,
                shape: 'rect',
                insideRecess: true,
                recessDepth: 0.016,
                surfaceOffset: 0.0045
            });
        }
    }

    const rosetteGeo = new THREE.CylinderGeometry(0.056, 0.066, 0.024, 8);
    rosetteGeo.rotateX(Math.PI * 0.5);
    const rosetteY = L.archCrownY - 0.02;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const rosette = makeMesh(`spandrel_rosette_${zTag}_${tag}`, rosetteGeo, matTrim);
            rosette.position.set(sgn * 0.44, rosetteY, zSgn * (L.wallD * 0.5 - 0.002));
            animGroup.add(rosette);
        }
    }
    rosetteGeo.dispose();

    const ashlarSpecs = [
        [-0.84, L.dadoH + 0.22, 1],
        [0.84, L.archSpringY - 0.20, 1],
        [-0.83, L.archCrownY - 0.14, 1],
        [0.84, L.dadoH + 0.26, -1],
        [-0.84, L.archSpringY - 0.16, -1],
        [0.83, L.archCrownY - 0.10, -1]
    ];
    const ashlarGeo = makeRoundedBox(0.22, 0.12, 0.022, 0.007, 1, L.smooth);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, azSgn] = ashlarSpecs[i];
        const block = makeMesh(`ashlar_relief_${i + 1}`, ashlarGeo, matTrim);
        block.position.set(ax, ay, azSgn * (L.wallD * 0.5 + 0.004));
        block.rotation.z = (rand() - 0.5) * 0.035;
        animGroup.add(block);
    }
    ashlarGeo.dispose();

    const ringPlateGeo = makeRoundedBox(0.085, 0.085, 0.026, 0.008, 1, L.smooth);
    const tieRingGeo = new THREE.TorusGeometry(0.044, 0.009, 6, 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * (L.rArch + 0.068);
        const ry = L.dadoH + 0.52;
        const plate = makeMesh(`back_ring_plate_${tag}`, ringPlateGeo, matIron);
        plate.position.set(rx, ry, -(L.wallD * 0.5 + 0.028));
        const ring = makeMesh(`back_tie_ring_${tag}`, tieRingGeo, matIron);
        ring.position.set(rx, ry - 0.036, -(L.wallD * 0.5 + 0.046));
        ring.rotation.x = 0.22;
        animGroup.add(plate, ring);
    }
    ringPlateGeo.dispose();
    tieRingGeo.dispose();

    if (hasWallLanterns) {
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.22, 0.034, 0.008, 1, L.smooth));
        const armGeo = makeTaperedTube([[0, 0.05, 0], [0, 0.08, 0.10], [0, 0.04, 0.175]], [0.015, 0.012, 0.010], 8, 6);
        const capGeo = makeLatheProfile([[0, 0.09], [0.022, 0.075], [0.078, 0.015], [0.084, 0], [0, 0]], 6);
        const baseGeo = makeLatheProfile([[0, 0], [0.062, 0], [0.050, -0.028], [0.016, -0.055], [0, -0.062]], 6);
        const glassGeo = new THREE.CylinderGeometry(0.064, 0.050, 0.135, 6);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.034, 0));

        const lanternY = L.archSpringY - 0.34;
        const baseZ = L.wallD * 0.5 + 0.024;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * (L.rArch + 0.068);

            const bracket = markNamedPart(makeMesh(`lantern_bracket_${tag}`, bracketGeo, matIron));
            bracket.position.set(lx, lanternY, baseZ);

            const arm = makeMesh(`lantern_arm_${tag}`, armGeo, matIron);
            arm.position.set(lx, lanternY, baseZ);

            const hangX = lx;
            const hangY = lanternY - 0.07;
            const hangZ = baseZ + 0.175;

            const cap = makeMesh(`lantern_cap_${tag}`, capGeo, matBrass);
            cap.position.set(hangX, hangY + 0.068, hangZ);

            const base = makeMesh(`lantern_base_${tag}`, baseGeo, matBrass);
            base.position.set(hangX, hangY - 0.068, hangZ);

            const glass = makeMesh(`lantern_glass_${tag}`, glassGeo, matGlass, false);
            glass.position.set(hangX, hangY, hangZ);

            const flame = markNamedPart(makeMesh(`lantern_flame_${tag}`, flameGeo, matGlow, false));
            flame.position.set(hangX, hangY - 0.005, hangZ);

            animGroup.add(bracket, arm, cap, base, glass, flame);
        }
        bracketGeo.dispose();
        armGeo.dispose();
        capGeo.dispose();
        baseGeo.dispose();
        glassGeo.dispose();
        flameGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(pierNodesL, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierNodesR, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(lintelNodes, { name: 'col_lintel_top', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}