// Asset: halloween_wrought_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked snap grid) | Rig: static_diorama
// Sculpted gothic stone plinth & piers, micro-tilted wrought-iron pickets, Jack-o'-Lantern, lantern & sign

export const meta = {
    id: 'halloween_wrought_fence',
    name: 'Halloween Wrought Iron Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'perimeter_barrier', 'tiling_fence', 'night_lantern'],
    sceneTags: ['halloween', 'fence', 'gothic', 'spooky', 'iron', 'pumpkin', 'cemetery', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'midnight_graveyard', options: ['midnight_graveyard', 'haunted_pumpkin', 'cursed_moss'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 1.85, min: 1.5, max: 2.3, step: 0.1 },
        picketCount: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'gothic_spear', options: ['gothic_spear', 'crescent_bat', 'twisted_spire'] },
        hasHalloweenDecor: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Graveyard Lantern Fence',
            values: { colorway: 'midnight_graveyard', accentColor: '', wallHeight: 1.85, picketCount: 7, topTrimStyle: 'gothic_spear', hasHalloweenDecor: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Iron Fence',
            values: { colorway: 'midnight_graveyard', accentColor: '', wallHeight: 1.5, picketCount: 5, topTrimStyle: 'gothic_spear', hasHalloweenDecor: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Spire Pumpkin Fence',
            values: { colorway: 'haunted_pumpkin', accentColor: '', wallHeight: 2.3, picketCount: 9, topTrimStyle: 'twisted_spire', hasHalloweenDecor: true, nightMode: false }
        },
        night_or_state: {
            label: 'Haunted Midnight Glow',
            values: { colorway: 'midnight_graveyard', accentColor: '#FF8C1A', wallHeight: 1.95, picketCount: 7, topTrimStyle: 'crescent_bat', hasHalloweenDecor: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Cursed Moss Bat Fence',
            values: { colorway: 'cursed_moss', accentColor: '#39E67A', wallHeight: 2.1, picketCount: 6, topTrimStyle: 'crescent_bat', hasHalloweenDecor: false, nightMode: false }
        }
    },
    relatedAssets: [
        'halloween_cemetery_gate',
        'halloween_pumpkin_lantern_post',
        'halloween_gothic_tombstone',
        'halloween_stone_corner_pillar'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['midnight_graveyard', 'haunted_pumpkin', 'cursed_moss'], 'midnight_graveyard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 1.5, 2.3, 1.85);
    const picketCount = clampInt(options.picketCount, 5, 9, 7);
    const topTrimStyle = pick(options.topTrimStyle, ['gothic_spear', 'crescent_bat', 'twisted_spire'], 'gothic_spear');
    const hasHalloweenDecor = options.hasHalloweenDecor !== undefined ? Boolean(options.hasHalloweenDecor) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, picketCount, topTrimStyle, hasHalloweenDecor, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        midnight_graveyard: {
            stone: '#666E7D',
            trim: '#4A505E',
            iron: '#2C313A',
            brass: '#C99642',
            wood: '#6B482B',
            pumpkin: '#E86A17',
            vine: '#4A5D3B',
            glow: '#FF9E2C'
        },
        haunted_pumpkin: {
            stone: '#7C726B',
            trim: '#574E49',
            iron: '#332E36',
            brass: '#D4A24C',
            wood: '#7A4F2B',
            pumpkin: '#F0751C',
            vine: '#5A6338',
            glow: '#FF8A1A'
        },
        cursed_moss: {
            stone: '#5B6A62',
            trim: '#3F4B45',
            iron: '#262E32',
            brass: '#A99C54',
            wood: '#544232',
            pumpkin: '#D9661E',
            vine: '#3D7A4F',
            glow: '#39E67A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.midnight_graveyard;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        plinthH: 0.26,
        copingH: 0.07,
        plinthTopY: 0.33,
        plinthD: 0.28,
        copingD: 0.32,
        pierW: 0.22,
        pierD: 0.24,
        pierX: 0.89,
        pierH: wallHeight * 0.82 - 0.33,
        pierTopY: wallHeight * 0.82,
        pierCapH: 0.08,
        pierCapTopY: wallHeight * 0.82 + 0.08,
        innerSpan: 2.0 - 0.44,
        railBotY: 0.48,
        railMidY: 0.33 + (wallHeight - 0.33) * 0.48,
        railTopY: wallHeight - 0.28,
        railD: 0.038,
        picketW: 0.022,
        picketD: 0.022,
        picketTopY: wallHeight - 0.14,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.65, 2.45)
    });

    const matStone = makeMat('mat_fence_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.89,
        metalness: 0.02,
        aoYRange: [0, L.wallH],
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_fence_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.85,
        metalness: 0.04,
        aoYRange: [0, L.wallH],
        weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_fence_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.32,
        metalness: 0.56,
        hdrMetalness: 0.86,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_fence_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_fence_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.02,
        microKind: 'wood'
    });
    const matPumpkin = makeMat('mat_fence_pumpkin', 'organic_skin', {
        color: pal.pumpkin,
        roughness: 0.44,
        metalness: 0.04,
        aoMode: 'warm'
    });
    const matVine = makeMat('mat_fence_vine', 'cloth_accent', {
        color: pal.vine,
        roughness: 0.76,
        metalness: 0.02,
        microKind: 'bark'
    });
    const matGlass = makeMat('mat_fence_glass', 'glass_clear', {
        color: '#DCEEF8',
        roughness: 0.12,
        metalness: 0.14,
        transparent: true,
        opacity: 0.36,
        depthWrite: false
    });
    const matGlow = makeMat('mat_fence_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const signDecalMat = makeCanvasDecal('mat_fence_sign_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(34, 21, 12, 0.85)';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(24, 24, w - 48, h - 48);

        ctx.fillStyle = '#F6E6C9';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '900 66px Georgia, serif';
        ctx.fillText('KEEP OUT', w * 0.5, h * 0.42, w - 96);

        ctx.fillStyle = '#FF9E2C';
        ctx.font = '700 30px Georgia, serif';
        ctx.fillText('ENTER IF YOU DARE', w * 0.5, h * 0.74, w - 110);
    }, {
        width: 512,
        height: 256,
        roughness: 0.72,
        metalness: 0.02,
        transparent: true
    });

    const pumpkinFaceDecal = makeCanvasDecal('mat_pumpkin_face_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFE082';
        ctx.beginPath();
        ctx.moveTo(w * 0.24, h * 0.42);
        ctx.lineTo(w * 0.38, h * 0.24);
        ctx.lineTo(w * 0.44, h * 0.44);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(w * 0.76, h * 0.42);
        ctx.lineTo(w * 0.62, h * 0.24);
        ctx.lineTo(w * 0.56, h * 0.44);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.48);
        ctx.lineTo(w * 0.45, h * 0.58);
        ctx.lineTo(w * 0.55, h * 0.58);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(w * 0.20, h * 0.64);
        ctx.lineTo(w * 0.34, h * 0.76);
        ctx.lineTo(w * 0.42, h * 0.68);
        ctx.lineTo(w * 0.50, h * 0.78);
        ctx.lineTo(w * 0.58, h * 0.68);
        ctx.lineTo(w * 0.66, h * 0.76);
        ctx.lineTo(w * 0.80, h * 0.64);
        ctx.lineTo(w * 0.72, h * 0.84);
        ctx.lineTo(w * 0.28, h * 0.84);
        ctx.closePath();
        ctx.fill();
    }, {
        width: 256,
        height: 256,
        roughness: 0.16,
        metalness: 0.04,
        transparent: true,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.midnight_graveyard;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fence_stone) matByName.mat_fence_stone.color.set(p.stone);
        if (matByName.mat_fence_trim) matByName.mat_fence_trim.color.set(p.trim);
        if (matByName.mat_fence_iron) matByName.mat_fence_iron.color.set(p.iron);
        if (matByName.mat_fence_brass) matByName.mat_fence_brass.color.set(p.brass);
        if (matByName.mat_fence_wood) matByName.mat_fence_wood.color.set(p.wood);
        if (matByName.mat_fence_pumpkin) matByName.mat_fence_pumpkin.color.set(p.pumpkin);
        if (matByName.mat_fence_vine) matByName.mat_fence_vine.color.set(p.vine);
        if (matByName.mat_fence_glow) {
            matByName.mat_fence_glow.color.set(g);
            setDayEmissive(matByName.mat_fence_glow, g, 0.28);
            setNightEmissive(matByName.mat_fence_glow, g, 1.65);
        }
        if (matByName.mat_pumpkin_face_decal) {
            setDayEmissive(matByName.mat_pumpkin_face_decal, g, 0.25);
            setNightEmissive(matByName.mat_pumpkin_face_decal, g, 1.55);
        }
    });

    // 1. Primary 2.000m Stone Plinth Base & Coping (flat mating ends at x = ±1.000m)
    const plinthBaseGeo = makeRoundedBox(L.wallW, L.plinthH, L.plinthD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const plinthBase = markNamedPart(makeMesh('fence_plinth_base', plinthBaseGeo, matStone));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);
    plinthBaseGeo.dispose();

    const copingGeo = makeRoundedBox(L.wallW, L.copingH, L.copingD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const plinthCoping = markNamedPart(makeMesh('fence_plinth_coping', copingGeo, matTrim));
    plinthCoping.position.set(0, L.plinthH + L.copingH * 0.5, 0);
    animGroup.add(plinthCoping);
    copingGeo.dispose();

    // Protruding chiseled ashlar stones on both front (+Z) and back (-Z) for anti-tiling relief
    const ashlarSpecs = [
        [-0.58, 0.13, L.plinthD * 0.5 + 0.004, 0.28, 0.12],
        [0.06, 0.11, L.plinthD * 0.5 + 0.004, 0.34, 0.13],
        [0.54, 0.15, L.plinthD * 0.5 + 0.004, 0.24, 0.10],
        [-0.44, 0.14, -(L.plinthD * 0.5 + 0.004), 0.30, 0.12],
        [0.24, 0.12, -(L.plinthD * 0.5 + 0.004), 0.32, 0.12],
        [-0.86, L.plinthTopY + L.pierH * 0.42, -(L.pierD * 0.5 + 0.004), 0.14, 0.16]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const aGeo = makeRoundedBox(aw, ah, 0.022, 0.007, 1, 2.5);
        const aMesh = makeMesh(`plinth_ashlar_${i + 1}`, aGeo, matTrim);
        aMesh.position.set(ax, ay, az);
        animGroup.add(aMesh);
        aGeo.dispose();
    }

    // 2. End Gothic Stone Piers (outer faces flush at x = ±1.000m; caps/finials strictly inset |x| <= 0.994m)
    const pierGeo = makeRoundedBox(L.pierW, L.pierH, L.pierD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const pierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.012, L.pierCapH, L.pierD + 0.05, 0.014, 2, L.smooth));
    const pierFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.058, 0],
        [0.064, 0.025],
        [0.036, 0.055],
        [0.052, 0.095],
        [0.044, 0.145],
        [0.016, 0.185],
        [0, 0.215]
    ], 10));

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`fence_pier_${tag}`, pierGeo, matStone));
        pier.position.set(sgn * L.pierX, L.plinthTopY + L.pierH * 0.5, 0);
        animGroup.add(pier);

        const collarGeo = makeRoundedBox(L.pierW - 0.014, 0.06, L.pierD + 0.028, 0.008, 1, 2.5);
        const collar = makeMesh(`pier_collar_${tag}`, collarGeo, matTrim);
        collar.position.set(sgn * (L.pierX - 0.007), L.plinthTopY + 0.035, 0);
        animGroup.add(collar);
        collarGeo.dispose();

        const cap = markNamedPart(makeMesh(`fence_pier_cap_${tag}`, pierCapGeo, matTrim));
        cap.position.set(sgn * (L.pierX - 0.006), L.pierTopY + L.pierCapH * 0.5, 0);
        animGroup.add(cap);

        const skipLeftFinial = hasHalloweenDecor && sgn < 0;
        if (!skipLeftFinial) {
            const finial = markNamedPart(makeMesh(`pier_finial_${tag}`, pierFinialGeo, matTrim));
            finial.position.set(sgn * (L.pierX - 0.012), L.pierCapTopY - 0.008, 0);
            animGroup.add(finial);
        }
    }
    pierGeo.dispose();
    pierCapGeo.dispose();
    pierFinialGeo.dispose();

    // 3. Horizontal Wrought-Iron Rails & Arched Gothic Bow
    const railSpan = L.innerSpan + 0.05;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railSpan, 0.034, L.railD, 0.006, 1, 2.6));
    const railHeights = [
        ['rail_bot', L.railBotY],
        ['rail_mid', L.railMidY],
        ['rail_top', L.railTopY]
    ];
    for (const [rName, rY] of railHeights) {
        const rail = markNamedPart(makeMesh(rName, railGeo, matIron));
        rail.position.set(0, rY, 0);
        animGroup.add(rail);
    }
    railGeo.dispose();

    // Subtle gothic arch bow spanning between the two piers above the top rail
    const archPts = [];
    const archSamples = 9;
    const archHalfX = L.innerSpan * 0.5 + 0.015;
    for (let i = 0; i <= archSamples; i++) {
        const u = i / archSamples;
        const x = -archHalfX + u * archHalfX * 2;
        const arcLift = Math.sin(u * Math.PI) * 0.14;
        archPts.push([x, L.railTopY + 0.02 + arcLift, 0]);
    }
    const archBowGeo = makeTaperedTube(archPts, 0.014, 18, 8, { profile: 'round' });
    const archBow = markNamedPart(makeMesh('fence_arch_bow', archBowGeo, matIron));
    animGroup.add(archBow);
    archBowGeo.dispose();

    // Gothic scrollwork corner brackets between top rail and piers
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const scrollPts = [
            [sgn * (L.innerSpan * 0.5 + 0.01), L.railTopY - 0.24, 0],
            [sgn * (L.innerSpan * 0.5 - 0.08), L.railTopY - 0.18, 0],
            [sgn * (L.innerSpan * 0.5 - 0.18), L.railTopY - 0.08, 0],
            [sgn * (L.innerSpan * 0.5 - 0.24), L.railTopY + 0.01, 0]
        ];
        const sGeo = makeTaperedTube(scrollPts, [0.013, 0.011, 0.010, 0.011], 12, 6);
        const sMesh = makeMesh(`iron_scroll_bracket_${tag}`, sGeo, matIron);
        animGroup.add(sMesh);
        sGeo.dispose();

        // Rear diagonal stabilizer braces for back-3/4 silhouette detail
        const bracePts = [
            [sgn * (L.pierX - 0.08), L.plinthTopY + 0.04, -(L.pierD * 0.5 - 0.01)],
            [sgn * (L.pierX - 0.18), L.railMidY - 0.12, -(L.railD * 0.5 + 0.02)],
            [sgn * (L.pierX - 0.24), L.railMidY, -0.005]
        ];
        const bGeo = makeTaperedTube(bracePts, 0.010, 10, 6);
        const bMesh = makeMesh(`fence_back_brace_${tag}`, bGeo, matIron);
        animGroup.add(bMesh);
        bGeo.dispose();
    }

    // 4. Sculpted Finial Geometry Selector (gothic_spear | crescent_bat | twisted_spire)
    let finialGeo;
    if (topTrimStyle === 'crescent_bat') {
        finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.0, 0.135],
            [0.022, 0.072],
            [0.058, 0.095],
            [0.046, 0.042],
            [0.026, 0.018],
            [0.014, 0.0],
            [-0.014, 0.0],
            [-0.026, 0.018],
            [-0.046, 0.042],
            [-0.058, 0.095],
            [-0.022, 0.072]
        ], 0.018, 0.005, { axis: 'z', cornerRadius: 0.004 }));
    } else if (topTrimStyle === 'twisted_spire') {
        finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.020, 0],
            [0.028, 0.028],
            [0.015, 0.052],
            [0.026, 0.088],
            [0.014, 0.132],
            [0.007, 0.175],
            [0, 0.210]
        ], 8));
    } else {
        finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.0, 0.165],
            [0.028, 0.095],
            [0.042, 0.055],
            [0.018, 0.036],
            [0.024, 0.014],
            [0.014, 0.0],
            [-0.014, 0.0],
            [-0.024, 0.014],
            [-0.018, 0.036],
            [-0.042, 0.055],
            [-0.028, 0.095]
        ], 0.018, 0.005, { axis: 'z', cornerRadius: 0.004 }));
    }

    // 5. Micro-Tilted Vertical Wrought-Iron Pickets + Rivet Collars
    const picketSpan = L.innerSpan - 0.24;
    const picketBaseY = L.plinthTopY - 0.018;
    const collarRingGeo = makeRoundedBox(L.picketW + 0.014, 0.024, L.picketD + 0.020, 0.005, 1, 2.5);

    for (let i = 0; i < picketCount; i++) {
        const u = picketCount === 1 ? 0.5 : i / (picketCount - 1);
        const px = -picketSpan * 0.5 + u * picketSpan;
        const archExtra = Math.sin(u * Math.PI) * 0.12;
        const pH = (L.picketTopY + archExtra) - picketBaseY;
        const tiltZ = (rand() - 0.5) * 0.052;

        const pGeo = makeRoundedBox(L.picketW, pH, L.picketD, 0.005, 1, 2.6);
        const picket = makeMesh(`fence_picket_${i + 1}`, pGeo, matIron);
        picket.position.set(px, picketBaseY + pH * 0.5, 0);
        picket.rotation.z = tiltZ;
        animGroup.add(picket);
        pGeo.dispose();

        const finialTopX = px - Math.sin(tiltZ) * (pH * 0.5);
        const finialTopY = picketBaseY + pH - 0.008;
        const finialMesh = makeMesh(`picket_finial_${i + 1}`, finialGeo, matIron);
        finialMesh.position.set(finialTopX, finialTopY, 0);
        finialMesh.rotation.z = tiltZ;
        animGroup.add(finialMesh);

        const collarMesh = makeMesh(`picket_collar_${i + 1}`, collarRingGeo, matBrass);
        collarMesh.position.set(px, L.railTopY, 0);
        animGroup.add(collarMesh);
    }
    finialGeo.dispose();
    collarRingGeo.dispose();

    // 6. Optional Halloween Focal Props (Jack-o'-Lantern, Hanging Lantern, Crooked Sign, Creeping Vine)
    if (hasHalloweenDecor) {
        // 6A. Carved Jack-o'-Lantern seated on Left Pier Cap (strictly within |x| <= 0.985m)
        const rPumpkin = 0.092;
        const pumpkinX = -(L.pierX - 0.012);
        const pumpkinY = L.pierCapTopY + rPumpkin * 0.78 - 0.012;
        const pumpkinBodyGeo = makeLatheProfile([
            [0, -0.072],
            [0.054, -0.072],
            [0.088, -0.042],
            [rPumpkin, 0.0],
            [0.086, 0.044],
            [0.050, 0.070],
            [0.022, 0.074],
            [0, 0.068]
        ], 14);
        const pumpkinBody = markNamedPart(makeMesh('halloween_pumpkin_body', pumpkinBodyGeo, matPumpkin));
        pumpkinBody.position.set(pumpkinX, pumpkinY, 0.006);
        pumpkinBody.rotation.y = 0.22;
        animGroup.add(pumpkinBody);
        pumpkinBodyGeo.dispose();

        // Sculpted vertical pumpkin ribs
        const ribGeo = makeLatheProfile([
            [0, -0.068],
            [0.026, -0.052],
            [0.034, 0.0],
            [0.025, 0.052],
            [0, 0.066]
        ], 8);
        for (let r = 0; r < 6; r++) {
            const ang = (r / 6) * Math.PI * 2 + 0.22;
            const rib = makeMesh(`pumpkin_rib_${r + 1}`, ribGeo, matPumpkin);
            rib.position.set(
                pumpkinX + Math.sin(ang) * (rPumpkin * 0.68),
                pumpkinY,
                0.006 + Math.cos(ang) * (rPumpkin * 0.68)
            );
            animGroup.add(rib);
        }
        ribGeo.dispose();

        // Curled green pumpkin stem
        const stemPts = [
            [pumpkinX, pumpkinY + 0.062, 0.006],
            [pumpkinX + 0.008, pumpkinY + 0.105, 0.002],
            [pumpkinX + 0.028, pumpkinY + 0.128, -0.012]
        ];
        const stemGeo = makeTaperedTube(stemPts, [0.018, 0.013, 0.008], 8, 6);
        const pumpkinStem = makeMesh('halloween_pumpkin_stem', stemGeo, matVine);
        animGroup.add(pumpkinStem);
        stemGeo.dispose();

        // Glowing carved Jack-o'-Lantern face decal on front (+Z)
        mountSurfaceDecal('halloween_pumpkin_face', pumpkinBody, pumpkinFaceDecal, [0.115, 0.105], {
            face: '+z',
            surfaceOffset: 0.006,
            conformToSurface: 'auto',
            parent: animGroup
        });

        // 6B. Hanging Wrought-Iron Lantern on Right Pier (+Z front face, strictly inside |x| <= 0.96m)
        const lanX = L.pierX - 0.035;
        const lanBracketY = L.pierTopY - 0.16;
        const lanZ = L.pierD * 0.5 + 0.135;

        const armPts = [
            [lanX, lanBracketY - 0.08, L.pierD * 0.5 - 0.015],
            [lanX, lanBracketY + 0.02, L.pierD * 0.5 + 0.07],
            [lanX, lanBracketY + 0.04, lanZ],
            [lanX, lanBracketY + 0.01, lanZ + 0.015]
        ];
        const armGeo = makeTaperedTube(armPts, [0.013, 0.011, 0.010, 0.008], 10, 6);
        const lanArm = markNamedPart(makeMesh('lantern_wall_bracket', armGeo, matIron));
        animGroup.add(lanArm);
        armGeo.dispose();

        const lanCenterY = lanBracketY - 0.12;
        const lanCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.068, 0],
            [0.056, 0.026],
            [0.028, 0.062],
            [0.014, 0.082],
            [0, 0.092]
        ], 8));
        const lanCap = markNamedPart(makeMesh('lantern_roof_cap', lanCapGeo, matIron));
        lanCap.position.set(lanX, lanCenterY + 0.055, lanZ);
        animGroup.add(lanCap);
        lanCapGeo.dispose();

        const lanBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.024],
            [0.032, -0.016],
            [0.058, 0.0],
            [0.052, 0.018],
            [0, 0.018]
        ], 8));
        const lanBase = makeMesh('lantern_base_cup', lanBaseGeo, matIron);
        lanBase.position.set(lanX, lanCenterY - 0.065, lanZ);
        animGroup.add(lanBase);
        lanBaseGeo.dispose();

        const lanGlassGeo = makeLatheProfile([
            [0, -0.056],
            [0.044, -0.056],
            [0.052, 0.054],
            [0, 0.054]
        ], 8);
        const lanGlass = makeMesh('lantern_glass_housing', lanGlassGeo, matGlass, false);
        lanGlass.position.set(lanX, lanCenterY, lanZ);
        animGroup.add(lanGlass);
        lanGlassGeo.dispose();

        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.026, 0));
        const lanFlame = markNamedPart(makeMesh('lantern_candle_flame', flameGeo, matGlow, false));
        lanFlame.position.set(lanX, lanCenterY - 0.005, lanZ);
        lanFlame.scale.set(0.85, 1.35, 0.85);
        animGroup.add(lanFlame);
        flameGeo.dispose();

        const strutGeo = makeRoundedBox(0.010, 0.12, 0.010, 0.002, 1, 2.4);
        for (let c = 0; c < 4; c++) {
            const cAng = (c / 4) * Math.PI * 2 + Math.PI * 0.25;
            const strut = makeMesh(`lantern_cage_rib_${c + 1}`, strutGeo, matIron);
            strut.position.set(lanX + Math.cos(cAng) * 0.048, lanCenterY, lanZ + Math.sin(cAng) * 0.048);
            animGroup.add(strut);
        }
        strutGeo.dispose();

        // 6C. Crooked Wooden Halloween Warning Sign hung on center pickets
        const signY = L.railMidY + 0.06;
        const signZ = L.railD * 0.5 + 0.026;
        const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.21, 0.028, 0.008, 2, 2.4));
        const signBoard = markNamedPart(makeMesh('halloween_warning_sign', signGeo, matWood));
        signBoard.position.set(-0.04, signY, signZ);
        signBoard.rotation.z = -0.085;
        animGroup.add(signBoard);
        signGeo.dispose();

        mountSurfaceDecal('halloween_sign_graphic', signBoard, signDecalMat, [0.42, 0.18], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: signBoard
        });

        const chainRingGeo = new THREE.TorusGeometry(0.020, 0.005, 6, 10);
        for (const [ci, cx] of [[1, -0.17], [2, 0.17]]) {
            const ring = makeMesh(`sign_hang_ring_${ci}`, chainRingGeo, matBrass);
            ring.position.set(cx, 0.105, -0.010);
            signBoard.add(ring);
        }
        chainRingGeo.dispose();

        // 6D. Creeping Dead Vine winding up Right Pier & Rear Rail (adds back-3/4 & top-down storytelling)
        const vinePts = [
            [L.pierX - 0.10, L.plinthTopY + 0.01, -L.pierD * 0.5 - 0.006],
            [L.pierX - 0.12, L.railMidY - 0.16, -L.pierD * 0.5 - 0.014],
            [L.pierX - 0.14, L.railMidY + 0.04, -0.022],
            [L.pierX - 0.28, L.railMidY + 0.12, -0.024],
            [L.pierX - 0.46, L.railTopY - 0.08, -0.018],
            [L.pierX - 0.62, L.railTopY + 0.02, 0.014]
        ];
        const vineGeo = makeTaperedTube(vinePts, [0.016, 0.014, 0.012, 0.010, 0.008, 0.005], 18, 6);
        const vineMesh = markNamedPart(makeMesh('halloween_creeping_vine', vineGeo, matVine));
        animGroup.add(vineMesh);
        vineGeo.dispose();

        const leafGeo = makeBeveledExtrude([
            [0, 0],
            [0.024, 0.022],
            [0.016, 0.054],
            [0, 0.072],
            [-0.016, 0.054],
            [-0.024, 0.022]
        ], 0.008, 0.002, { axis: 'z', cornerRadius: 0.002 });
        const leafAnchors = [
            [L.pierX - 0.15, L.railMidY - 0.06, -0.036, 0.5],
            [L.pierX - 0.34, L.railMidY + 0.14, -0.032, -0.4],
            [L.pierX - 0.50, L.railTopY - 0.05, -0.026, 0.7],
            [L.pierX - 0.60, L.railTopY + 0.02, 0.024, -0.6]
        ];
        for (let li = 0; li < leafAnchors.length; li++) {
            const [lx, ly, lz, lrz] = leafAnchors[li];
            const leaf = makeMesh(`vine_leaf_${li + 1}`, leafGeo, matVine);
            leaf.position.set(lx, ly, lz);
            leaf.rotation.set(0.35, 0.25 * (li % 2 === 0 ? 1 : -1), lrz);
            animGroup.add(leaf);
        }
        leafGeo.dispose();
    }

    // 7. Standard Modular 2m Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_fence_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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