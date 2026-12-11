// Asset: modular_sunken_ruin_arch | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'modular_sunken_ruin_arch',
    name: 'Modular Sunken Ruin Arch',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'sunken_passage'],
    sceneTags: ['dungeon', 'sunken', 'ruin', 'arch', 'modular', 'underwater', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_limestone', options: ['abyssal_limestone', 'verdigris_temple', 'basalt_trench'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        archSpan: { type: 'number', group: 'proportion', default: 1.12, min: 0.96, max: 1.24, step: 0.04 },
        hasCoralGrowth: { type: 'boolean', group: 'structure', default: true },
        hasRuneLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Sunken Limestone Arch',
            values: { colorway: 'abyssal_limestone', accentColor: '', wallHeight: 3.0, archSpan: 1.12, hasCoralGrowth: true, hasRuneLanterns: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Ruin Arch',
            values: { colorway: 'abyssal_limestone', accentColor: '', wallHeight: 2.6, archSpan: 0.96, hasCoralGrowth: false, hasRuneLanterns: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Verdigris Portal',
            values: { colorway: 'verdigris_temple', accentColor: '', wallHeight: 3.4, archSpan: 1.24, hasCoralGrowth: true, hasRuneLanterns: true, nightMode: false }
        },
        night_or_state: {
            label: 'Bioluminescent Trench',
            values: { colorway: 'basalt_trench', accentColor: '#00E5FF', wallHeight: 3.0, archSpan: 1.08, hasCoralGrowth: true, hasRuneLanterns: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Overgrown Coral Arch',
            values: { colorway: 'verdigris_temple', accentColor: '#3FB950', wallHeight: 3.2, archSpan: 1.16, hasCoralGrowth: true, hasRuneLanterns: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_sunken_ruin_wall', 'modular_sunken_ruin_pillar', 'sunken_temple_brazier', 'abyssal_tide_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeTaperedTube, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        makeVfxAlphaGradient, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_limestone', 'verdigris_temple', 'basalt_trench'], 'abyssal_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const archSpan = clamp(options.archSpan, 0.96, 1.24, 1.12);
    const hasCoralGrowth = options.hasCoralGrowth !== undefined ? Boolean(options.hasCoralGrowth) : true;
    const hasRuneLanterns = options.hasRuneLanterns !== undefined ? Boolean(options.hasRuneLanterns) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, archSpan, hasCoralGrowth, hasRuneLanterns, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        abyssal_limestone: {
            stone: '#728086', trim: '#53626A', moss: '#3E6B5C',
            coral: '#E06D58', bronze: '#5A857C', water: '#2A9BB8', glow: '#00E5FF'
        },
        verdigris_temple: {
            stone: '#6B7E78', trim: '#475954', moss: '#2E6F52',
            coral: '#D97B48', bronze: '#4E8E7E', water: '#27A6A0', glow: '#3FB950'
        },
        basalt_trench: {
            stone: '#4B535E', trim: '#353C45', moss: '#2F5753',
            coral: '#C95A7A', bronze: '#7E6E52', water: '#1F6D8C', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_limestone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rArch = archSpan * 0.5;
    const corniceH = 0.24;
    const archCrownY = Math.min(wallHeight - corniceH - 0.34, 1.48 + rArch);
    const archSpringY = archCrownY - rArch;
    const sidePierW = (2.0 - archSpan) * 0.5;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.38,
        dadoH: 0.44,
        corniceH,
        corniceBaseH: 0.14,
        corniceCapH: 0.10,
        archSpan,
        rArch,
        archSpringY,
        archCrownY,
        sidePierW,
        pierH: wallHeight - corniceH,
        spandrelTopY: wallHeight - corniceH,
        pilasterW: 0.13,
        thresholdH: 0.056,
        waterY: 0.044,
        hasCoralGrowth,
        hasRuneLanterns
    });

    const matStone = makeMat('mat_ruin_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_ruin_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.82, metalness: 0.04,
        aoYRange: [0, L.wallH], weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matMoss = makeMat('mat_ruin_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'bark', aoYRange: [0, L.wallH]
    });
    const matCoral = makeMat('mat_ruin_coral', 'organic_skin', {
        color: pal.coral, roughness: 0.48, metalness: 0.02,
        microTexture: true, microKind: 'scales'
    });
    const matBronze = makeMat('mat_ruin_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86
    });

    const waterTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 256, wrap: 'repeat', seed: K.seed + 19,
        colorRamp: ['#134B63', pal.water, '#7CE8FF', '#E2FBFF']
    });
    const matWater = makeMat('mat_sunken_water', 'glass_clear', {
        color: pal.water, map: waterTex, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.74, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.28 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.28, nightUseAccent: true
    });
    registerMaterialEffect(matWater, { scrollUV: [0.055, 0.035] });

    const matGlow = makeMat('mat_rune_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const runeDecalMat = makeCanvasDecal('mat_keystone_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.42;
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#DCE8EC';
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.74, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.038;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.58);
        ctx.lineTo(cx, cy + rOuter * 0.58);
        ctx.moveTo(cx - rOuter * 0.38, cy - rOuter * 0.18);
        ctx.lineTo(cx, cy - rOuter * 0.52);
        ctx.lineTo(cx + rOuter * 0.38, cy - rOuter * 0.18);
        ctx.moveTo(cx - rOuter * 0.34, cy + rOuter * 0.22);
        ctx.quadraticCurveTo(cx, cy + rOuter * 0.42, cx + rOuter * 0.34, cy + rOuter * 0.22);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.35, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_limestone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ruin_stone) matByName.mat_ruin_stone.color.set(p.stone);
        if (matByName.mat_ruin_trim) matByName.mat_ruin_trim.color.set(p.trim);
        if (matByName.mat_ruin_moss) matByName.mat_ruin_moss.color.set(p.moss);
        if (matByName.mat_ruin_coral) matByName.mat_ruin_coral.color.set(p.coral);
        if (matByName.mat_ruin_bronze) matByName.mat_ruin_bronze.color.set(p.bronze);
        if (matByName.mat_sunken_water) {
            matByName.mat_sunken_water.color.set(p.water);
            setDayEmissive(matByName.mat_sunken_water, g, 0.08);
            setNightEmissive(matByName.mat_sunken_water, g, 0.28);
        }
        if (matByName.mat_rune_glow) {
            matByName.mat_rune_glow.color.set(g);
            setDayEmissive(matByName.mat_rune_glow, g, 0.32);
            setNightEmissive(matByName.mat_rune_glow, g, 1.50);
        }
        if (matByName.mat_keystone_rune_decal) {
            setDayEmissive(matByName.mat_keystone_rune_decal, g, 0.22);
            setNightEmissive(matByName.mat_keystone_rune_decal, g, 1.15);
        }
    });

    // 1. Primary Structural Piers (flush x = ±1.000 m mating faces via flatAxes: ['x'])
    const pierGeo = makeRoundedBox(L.sidePierW, L.pierH, L.wallD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.016, L.dadoH, L.wallD + 0.06, 0.014, 1, 2.5);
    const dadoCapGeo = makeRoundedBox(L.sidePierW - 0.012, 0.068, L.wallD + 0.088, 0.010, 1, 2.6);
    const pilasterH = L.archSpringY - L.dadoH;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, pilasterH, L.wallD + 0.056, 0.014, 1, 2.5));
    const impostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.06, 0.11, L.wallD + 0.095, 0.012, 1, 2.6));
    const nicheW = Math.max(0.14, L.sidePierW - L.pilasterW - 0.10);
    const nicheGeo = makeRecessedPanel(nicheW, 0.56, 0.075, 0.036, 0.052, 0.008);
    const ringGeo = new THREE.TorusGeometry(0.058, 0.013, 6, 14);
    const ringPlateGeo = makeRoundedBox(0.085, 0.085, 0.026, 0.010, 1, 2.5);

    const leftPierNodes = [];
    const rightPierNodes = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, L.pierH * 0.5, 0);
        animGroup.add(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(sgn * (L.wallW * 0.5 - (L.sidePierW - 0.016) * 0.5 - 0.008), L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const dadoCap = makeMesh(`wall_dado_cap_${tag}`, dadoCapGeo, matTrim);
        dadoCap.position.set(sgn * (L.wallW * 0.5 - (L.sidePierW - 0.012) * 0.5 - 0.006), L.dadoH + 0.024, 0);
        animGroup.add(dadoCap);

        const pilasterX = sgn * (L.rArch + L.pilasterW * 0.5);
        const pilaster = markNamedPart(makeMesh(`arch_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(pilasterX, L.dadoH + pilasterH * 0.5, 0);
        animGroup.add(pilaster);

        const impost = markNamedPart(makeMesh(`arch_impost_cap_${tag}`, impostGeo, matTrim));
        impost.position.set(pilasterX, L.archSpringY + 0.01, 0);
        animGroup.add(impost);

        const nicheX = sgn * (L.wallW * 0.5 - nicheW * 0.5 - 0.06);
        const nicheFront = makeMesh(`pier_niche_front_${tag}`, nicheGeo, matTrim);
        nicheFront.position.set(nicheX, L.dadoH + pilasterH * 0.56, L.wallD * 0.5 + 0.032);
        animGroup.add(nicheFront);

        const ringPlate = makeMesh(`back_mooring_plate_${tag}`, ringPlateGeo, matBronze);
        ringPlate.position.set(pilasterX, L.dadoH + pilasterH * 0.45, -(L.wallD * 0.5 + 0.032));
        const ring = makeMesh(`back_mooring_ring_${tag}`, ringGeo, matBronze);
        ring.position.set(pilasterX, L.dadoH + pilasterH * 0.45 - 0.035, -(L.wallD * 0.5 + 0.052));
        ring.rotation.x = 0.18;
        animGroup.add(ringPlate, ring);

        if (sgn > 0) {
            leftPierNodes.push(pier, dado, pilaster);
        } else {
            rightPierNodes.push(pier, dado, pilaster);
        }
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    dadoCapGeo.dispose();
    pilasterGeo.dispose();
    impostGeo.dispose();
    nicheGeo.dispose();
    ringGeo.dispose();
    ringPlateGeo.dispose();

    // 2. Curved Arch Spandrel + Radiating Voussoirs + Hero Keystone
    const spandrelPts = [];
    const archSegs = 14;
    spandrelPts.push([-L.rArch, L.spandrelTopY]);
    spandrelPts.push([L.rArch, L.spandrelTopY]);
    for (let i = 0; i <= archSegs; i++) {
        const theta = (i / archSegs) * Math.PI;
        const ax = Math.cos(theta) * L.rArch;
        const ay = L.archSpringY + Math.sin(theta) * L.rArch;
        spandrelPts.push([ax, ay]);
    }
    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.wallD - 0.018, 0.008, { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 });
    const archSpandrel = markNamedPart(makeMesh('wall_arch_spandrel', spandrelGeo, matStone));
    archSpandrel.position.set(0, 0, 0);
    animGroup.add(archSpandrel);
    spandrelGeo.dispose();

    const voussoirCount = 6;
    const vThick = 0.14;
    const vInnerR = L.rArch - 0.012;
    const vOuterR = L.rArch + vThick;
    for (let i = 0; i < voussoirCount; i++) {
        const slotIdx = i < 3 ? i : i + 1;
        const a0 = 0.05 + (slotIdx / (voussoirCount + 1)) * (Math.PI - 0.10);
        const a1 = 0.05 + ((slotIdx + 1) / (voussoirCount + 1)) * (Math.PI - 0.10);
        const pad = 0.018;
        const vPts = [
            [Math.cos(a0 + pad) * vInnerR, Math.sin(a0 + pad) * vInnerR],
            [Math.cos(a0 + pad) * vOuterR, Math.sin(a0 + pad) * vOuterR],
            [Math.cos(a1 - pad) * vOuterR, Math.sin(a1 - pad) * vOuterR],
            [Math.cos(a1 - pad) * vInnerR, Math.sin(a1 - pad) * vInnerR]
        ];
        const depthStep = (i % 2 === 0) ? L.wallD + 0.044 : L.wallD + 0.056;
        const vGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(vPts, depthStep, 0.010, { axis: 'z', cornerRadius: 0.008 }));
        const voussoir = makeMesh(`arch_voussoir_${i + 1}`, vGeo, matTrim);
        voussoir.position.set(0, L.archSpringY, 0);
        animGroup.add(voussoir);
        vGeo.dispose();
    }

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.135, 0.165], [0.135, 0.165], [0.095, -0.145], [-0.095, -0.145]
    ], L.wallD + 0.096, 0.014, { axis: 'z', cornerRadius: 0.012 }));
    const keystone = markNamedPart(makeMesh('wall_arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.archCrownY + 0.075, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    mountSurfaceDecal('keystone_rune_emblem', keystone, runeDecalMat, [0.17, 0.17], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, 0.01]
    });

    // 3. Cornice Frieze, Weathered Cap & Top-Down Ruin Stones (strictly clamped <= 2.000m)
    const corniceBase = markNamedPart(makeMesh(
        'wall_cornice_frieze',
        makeRoundedBox(L.wallW, L.corniceBaseH, L.wallD + 0.022, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    corniceBase.position.set(0, L.wallH - L.corniceH + L.corniceBaseH * 0.5, 0);
    animGroup.add(corniceBase);

    const corniceCap = markNamedPart(makeMesh(
        'wall_cornice_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, L.corniceCapH, L.wallD + 0.092, 0.014, 1, 2.5)),
        matStone
    ));
    corniceCap.position.set(0, L.wallH - L.corniceCapH * 0.5, 0);
    animGroup.add(corniceCap);

    const capStoneSpecs = [
        [-0.72, 0.34, 0.055, 0.30, 0.03],
        [-0.22, 0.28, 0.048, 0.28, -0.02],
        [0.34, 0.32, 0.060, 0.30, 0.025],
        [0.74, 0.26, 0.046, 0.26, -0.03]
    ];
    for (let i = 0; i < capStoneSpecs.length; i++) {
        const [cx, cw, ch, cd, rz] = capStoneSpecs[i];
        const capBlock = makeMesh(`top_ruin_cap_${i + 1}`, makeRoundedBox(cw, ch, cd, 0.010, 1, 2.5), i % 2 === 0 ? matTrim : matMoss);
        capBlock.position.set(cx, L.wallH + ch * 0.35 - 0.012, (rand() - 0.5) * 0.03);
        capBlock.rotation.set((rand() - 0.5) * 0.03, (rand() - 0.5) * 0.05, rz);
        animGroup.add(capBlock);
    }

    // 4. Deterministic Ashlar Stone Relief & Moss Patches (Front & Back, inboard of |x| <= 0.88)
    const ashlarSpecs = [
        [-0.82, 0.88, L.wallD * 0.5 + 0.008, 0.22, 0.13, matTrim],
        [0.80, 1.34, L.wallD * 0.5 + 0.008, 0.24, 0.14, matTrim],
        [-0.76, 1.98, L.wallD * 0.5 + 0.008, 0.20, 0.12, matMoss],
        [0.78, 0.92, -(L.wallD * 0.5 + 0.008), 0.22, 0.14, matTrim],
        [-0.80, 1.56, -(L.wallD * 0.5 + 0.008), 0.24, 0.13, matMoss],
        [0.74, 2.08, -(L.wallD * 0.5 + 0.008), 0.20, 0.12, matTrim]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah, aMat] = ashlarSpecs[i];
        const safeY = Math.min(ay, L.pierH - 0.18);
        const ashlar = makeMesh(`wall_ashlar_${i + 1}`, makeRoundedBox(aw, ah, 0.024, 0.008, 1, 2.4), aMat);
        ashlar.position.set(ax, safeY, az);
        ashlar.rotation.z = (rand() - 0.5) * 0.05;
        animGroup.add(ashlar);
    }

    // 5. Sunken Threshold Stone Curbs & Scrolling Caustics Water Channel
    const curbGeo = makeRoundedBox(L.archSpan + 0.02, L.thresholdH, 0.09, 0.010, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'front' : 'back';
        const curb = makeMesh(`sunken_threshold_curb_${tag}`, curbGeo, matTrim);
        curb.position.set(0, L.thresholdH * 0.5, sgn * (L.wallD * 0.5 + 0.01));
        animGroup.add(curb);
    }
    curbGeo.dispose();

    const poolBed = makeMesh('sunken_pool_bed', makeRoundedBox(L.archSpan + 0.02, 0.024, L.wallD - 0.02, 0.006, 1, 2.4), matMoss);
    poolBed.position.set(0, 0.012, 0);
    animGroup.add(poolBed);

    const waterGeo = new THREE.PlaneGeometry(L.archSpan - 0.02, L.wallD - 0.06, 2, 2);
    waterGeo.rotateX(-Math.PI * 0.5);
    const waterMesh = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
    waterMesh.position.set(0, L.waterY, 0);
    animGroup.add(waterMesh);
    waterGeo.dispose();

    // 6. Optional Coral Clusters & Draped Kelp Fronds (Asymmetric Hero Detailing)
    if (L.hasCoralGrowth) {
        const coralBasePos = [
            [-L.rArch - 0.14, L.dadoH + 0.08, L.wallD * 0.5 + 0.035, 0.085, 1.1],
            [-L.rArch - 0.24, L.dadoH + 0.05, L.wallD * 0.5 + 0.028, 0.062, 0.85],
            [L.rArch + 0.18, L.wallH - L.corniceH - 0.06, L.wallD * 0.5 + 0.026, 0.078, 1.0],
            [L.rArch + 0.22, L.dadoH + 0.06, -(L.wallD * 0.5 + 0.032), 0.072, 0.95]
        ];
        for (let i = 0; i < coralBasePos.length; i++) {
            const [cx, cy, cz, rCoral, sy] = coralBasePos[i];
            const blobGeo = makeSmoothBlob(rCoral, { wSeg: 10, hSeg: 8, amp: 0.22, freq: 2.6, scaleX: 1.15, scaleY: sy, scaleZ: 0.85, seed: K.seed + i * 13 });
            const coral = markNamedPart(makeMesh(`coral_cluster_${i + 1}`, blobGeo, matCoral));
            coral.position.set(cx, cy, cz);
            animGroup.add(coral);
            blobGeo.dispose();
        }

        const kelpAnchorX = L.rArch + 0.06;
        const kelpStartY = L.archSpringY + 0.36;
        const kelpCurves = [
            [[kelpAnchorX, kelpStartY, L.wallD * 0.5 + 0.02], [kelpAnchorX - 0.05, kelpStartY - 0.28, L.wallD * 0.5 + 0.05], [kelpAnchorX + 0.02, kelpStartY - 0.58, L.wallD * 0.5 + 0.03], [kelpAnchorX - 0.04, kelpStartY - 0.84, L.wallD * 0.5 + 0.06]],
            [[kelpAnchorX + 0.09, kelpStartY - 0.05, L.wallD * 0.5 + 0.015], [kelpAnchorX + 0.13, kelpStartY - 0.26, L.wallD * 0.5 + 0.045], [kelpAnchorX + 0.07, kelpStartY - 0.50, L.wallD * 0.5 + 0.03]]
        ];
        for (let i = 0; i < kelpCurves.length; i++) {
            const kelpGeo = makeTaperedTube(kelpCurves[i], [0.026, 0.022, 0.014, 0.005], 12, 6, { profile: 'ribbon', aspect: 2.2, normalHint: [0, 0, 1] });
            const kelp = makeMesh(`kelp_frond_${i + 1}`, kelpGeo, matMoss);
            animGroup.add(kelp);
            kelpGeo.dispose();
        }
    }

    // 7. Optional Bioluminescent Bronze Rune Lanterns & Crystal Inlays
    if (L.hasRuneLanterns) {
        const bracketGeo = makeRoundedBox(0.064, 0.16, 0.13, 0.010, 1, 2.5);
        const cageRingGeo = new THREE.TorusGeometry(0.062, 0.010, 6, 12);
        const crystalGeo = makeFaceted(new THREE.OctahedronGeometry(0.054, 0));
        const capGeo = makeRoundedBox(0.095, 0.036, 0.095, 0.008, 1, 2.5);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * (L.rArch + L.pilasterW * 0.5);
            const ly = Math.min(L.archSpringY - 0.22, 1.56);
            const lz = L.wallD * 0.5 + 0.065;

            const bracket = markNamedPart(makeMesh(`lantern_bracket_${tag}`, bracketGeo, matBronze));
            bracket.position.set(lx, ly, lz);
            const cage = makeMesh(`lantern_cage_${tag}`, cageRingGeo, matBronze);
            cage.position.set(lx, ly + 0.11, lz + 0.03);
            const cap = makeMesh(`lantern_cap_${tag}`, capGeo, matBronze);
            cap.position.set(lx, ly + 0.18, lz + 0.03);
            const crystal = markNamedPart(makeMesh(`lantern_crystal_${tag}`, crystalGeo, matGlow, false));
            crystal.position.set(lx, ly + 0.11, lz + 0.03);
            crystal.scale.set(0.85, 1.25, 0.85);
            animGroup.add(bracket, cage, cap, crystal);
        }
        bracketGeo.dispose();
        cageRingGeo.dispose();
        crystalGeo.dispose();
        capGeo.dispose();
    }

    // 8. Standard Modular Sockets & Walk-Through Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5 + 0.04], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(leftPierNodes, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(rightPierNodes, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([archSpandrel, corniceBase, corniceCap], { name: 'col_arch_lintel', type: 'box', parentNode: animGroup, layer: 'architecture' });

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