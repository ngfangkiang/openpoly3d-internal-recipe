// Asset: modular_vine_arch | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.000m locked modular stone archway wrapped in climbing vines, sculpted foliage, and optional lanterns.

export const meta = {
    id: 'modular_vine_arch',
    name: 'Modular Vine Arch',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_archway', 'tiling_wall', 'night_bioluminescence'],
    sceneTags: ['dungeon', 'vine', 'arch', 'modular', 'ruin', 'garden', 'fantasy', 'moss'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_ruin', options: ['emerald_ruin', 'autumn_ivy', 'moonlit_blossom'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        vineDensity: { type: 'select', group: 'structure', default: 'lush', options: ['sparse', 'lush', 'overgrown'] },
        hasLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Lush Emerald Arch', values: { colorway: 'emerald_ruin', accentColor: '', wallHeight: 3.0, vineDensity: 'lush', hasLanterns: true, nightMode: false } },
        compact_min: { label: 'Low Sparse Arch', values: { colorway: 'emerald_ruin', accentColor: '', wallHeight: 2.6, vineDensity: 'sparse', hasLanterns: false, nightMode: false } },
        grand_max: { label: 'Tall Overgrown Autumn', values: { colorway: 'autumn_ivy', accentColor: '', wallHeight: 3.4, vineDensity: 'overgrown', hasLanterns: true, nightMode: false } },
        night_or_state: { label: 'Moonlit Blossom Night', values: { colorway: 'moonlit_blossom', accentColor: '#00E5FF', wallHeight: 3.0, vineDensity: 'overgrown', hasLanterns: true, nightMode: true } },
        alt_silhouette: { label: 'Autumn Arch Bare', values: { colorway: 'autumn_ivy', accentColor: '#FF9E2C', wallHeight: 3.2, vineDensity: 'lush', hasLanterns: false, nightMode: false } }
    },
    relatedAssets: ['modular_vine_wall', 'modular_vine_corner_pillar', 'overgrown_stone_gate', 'hanging_vine_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
        makeSmoothBlob, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_ruin', 'autumn_ivy', 'moonlit_blossom'], 'emerald_ruin');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const vineDensity = pick(options.vineDensity, ['sparse', 'lush', 'overgrown'], 'lush');
    const hasLanterns = options.hasLanterns !== undefined ? Boolean(options.hasLanterns) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, vineDensity, hasLanterns, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_ruin: {
            stone: '#737D86', trim: '#535C66', bark: '#6B482B',
            leaf: '#3B8C5A', moss: '#56A846', iron: '#363D47',
            glass: '#BCE6F8', glow: '#FF9E2C'
        },
        autumn_ivy: {
            stone: '#9C8D78', trim: '#736552', bark: '#5C3A22',
            leaf: '#C95A3B', moss: '#8A9642', iron: '#3A3A40',
            glass: '#F5DFC2', glow: '#FF9E2C'
        },
        moonlit_blossom: {
            stone: '#5E6878', trim: '#424A58', bark: '#4B3A4E',
            leaf: '#2E6F64', moss: '#3B8C78', iron: '#2F3642',
            glass: '#8FD3F4', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_ruin;
    const glowHex = resolveHex(accentColor, pal.glow);

    const archW = 1.16;
    const archRise = 0.50;
    const springY = clamp(wallHeight - 1.38, 1.24, 1.98, 1.62);
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.44,
        corniceH: 0.22,
        friezeH: 0.14,
        archW,
        rArch: archW * 0.5,
        springY,
        archRise,
        archTopY: springY + archRise,
        pierW: (2.0 - archW) * 0.5,
        rVineMain: 0.044,
        rVineSub: 0.026,
        rBlossom: 0.034
    });

    const matStone = makeMat('mat_arch_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_arch_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matBark = makeMat('mat_vine_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.76, metalness: 0.02, microKind: 'bark'
    });
    const matLeaf = makeMat('mat_vine_leaf', 'organic_skin', {
        color: pal.leaf, roughness: 0.48, metalness: 0.02
    });
    const matMoss = makeMat('mat_vine_moss', 'organic_skin', {
        color: pal.moss, roughness: 0.84, metalness: 0.02
    });
    const matIron = makeMat('mat_iron_bracket', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_blossom_glow', 'emissive_core', {
        color: glowHex, roughness: 0.24, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matKeystoneDecal = makeCanvasDecal('mat_keystone_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = Math.max(4, w * 0.032);
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.82, h * 0.36);
        ctx2d.lineTo(w * 0.70, h * 0.86);
        ctx2d.lineTo(w * 0.30, h * 0.86);
        ctx2d.lineTo(w * 0.18, h * 0.36);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = '#56A846';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.24);
        ctx2d.quadraticCurveTo(w * 0.72, h * 0.46, w * 0.5, h * 0.76);
        ctx2d.quadraticCurveTo(w * 0.28, h * 0.46, w * 0.5, h * 0.24);
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = Math.max(2, w * 0.018);
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.30);
        ctx2d.lineTo(w * 0.5, h * 0.72);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.52, metalness: 0.15, alphaTest: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_ruin;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arch_stone) matByName.mat_arch_stone.color.set(p.stone);
        if (matByName.mat_arch_trim) matByName.mat_arch_trim.color.set(p.trim);
        if (matByName.mat_vine_bark) matByName.mat_vine_bark.color.set(p.bark);
        if (matByName.mat_vine_leaf) matByName.mat_vine_leaf.color.set(p.leaf);
        if (matByName.mat_vine_moss) matByName.mat_vine_moss.color.set(p.moss);
        if (matByName.mat_iron_bracket) matByName.mat_iron_bracket.color.set(p.iron);
        if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
        if (matByName.mat_blossom_glow) {
            matByName.mat_blossom_glow.color.set(g);
            setDayEmissive(matByName.mat_blossom_glow, g, 0.25);
            setNightEmissive(matByName.mat_blossom_glow, g, 1.45);
        }
    });

    const smooth = roleProfile.smoothness || 2.5;
    const pierMeshesL = [];
    const pierMeshesR = [];
    const headerMeshes = [];

    // ---- 1. Primary 2.000m Locked Stone Masonry ----
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.pierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.pierW - 0.012, L.dadoH, L.wallD + 0.052, 0.014, 1, smooth);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, L.springY, L.wallD + 0.044, 0.014, 1, smooth));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.095, L.wallD + 0.088, 0.012, 1, smooth));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cx = sgn * (L.wallW * 0.5 - L.pierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(cx, pierH * 0.5, 0);
        animGroup.add(pier);

        const dado = markNamedPart(makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim));
        dado.position.set(sgn * (L.wallW * 0.5 - (L.pierW - 0.012) * 0.5 - 0.006), L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilasterX = sgn * (L.rArch + 0.065);
        const pilaster = markNamedPart(makeMesh(`arch_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(pilasterX, L.springY * 0.5, 0);
        animGroup.add(pilaster);

        const cap = markNamedPart(makeMesh(`arch_capital_${tag}`, capGeo, matTrim));
        cap.position.set(pilasterX, L.springY + 0.035, 0);
        animGroup.add(cap);

        if (sgn > 0) pierMeshesL.push(pier, dado, pilaster);
        else pierMeshesR.push(pier, dado, pilaster);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    capGeo.dispose();

    // Curved stone arch spandrel (slightly inset in Z vs piers so zero coplanar Z-fighting)
    const spandrelTopY = pierH;
    const spandrelPts = [[-L.rArch - 0.02, spandrelTopY], [L.rArch + 0.02, spandrelTopY], [L.rArch + 0.02, L.springY]];
    const archSteps = lodSeg(14, 10);
    for (let i = 0; i <= archSteps; i++) {
        const a = (i / archSteps) * Math.PI;
        spandrelPts.push([Math.cos(a) * L.rArch, L.springY + Math.sin(a) * L.archRise]);
    }
    spandrelPts.push([-L.rArch - 0.02, L.springY]);
    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.wallD - 0.018, 0.008, { axis: 'z', bevelSegments: 1 });
    const spandrelMesh = markNamedPart(makeMesh('arch_spandrel', spandrelGeo, matStone));
    animGroup.add(spandrelMesh);
    headerMeshes.push(spandrelMesh);
    spandrelGeo.dispose();

    // Radially arrayed stone arch voussoirs + hero keystone
    const voussoirGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.14, L.wallD + 0.062, 0.012, 1, smooth));
    const voussoirAngles = [0.14, 0.26, 0.38, 0.62, 0.74, 0.86];
    for (let i = 0; i < voussoirAngles.length; i++) {
        const a = voussoirAngles[i] * Math.PI;
        const vx = Math.cos(a) * (L.rArch + 0.045);
        const vy = L.springY + Math.sin(a) * (L.archRise + 0.045);
        const vMesh = makeMesh(`arch_voussoir_${i + 1}`, voussoirGeo, matTrim);
        vMesh.position.set(vx, vy, 0);
        vMesh.rotation.z = a - Math.PI * 0.5;
        animGroup.add(vMesh);
        headerMeshes.push(vMesh);
    }
    voussoirGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.13, 0.14], [0.13, 0.14], [0.085, -0.13], [-0.085, -0.13]],
        L.wallD + 0.095, 0.014, { axis: 'z', cornerRadius: 0.012 }
    ));
    const keystoneMesh = markNamedPart(makeMesh('arch_keystone', keystoneGeo, matTrim));
    keystoneMesh.position.set(0, L.archTopY + 0.055, 0);
    animGroup.add(keystoneMesh);
    headerMeshes.push(keystoneMesh);
    keystoneGeo.dispose();

    mountSurfaceDecal('keystone_crest_front', keystoneMesh, matKeystoneDecal, [0.17, 0.19], { face: '+z', surfaceOffset: 0.005 });
    mountSurfaceDecal('keystone_crest_back', keystoneMesh, matKeystoneDecal, [0.17, 0.19], { face: '-z', surfaceOffset: 0.005 });

    // Full-width 2.000m flat-mating cornice + inset frieze
    const corniceMesh = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.09, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceMesh);
    headerMeshes.push(corniceMesh);

    const friezeMesh = markNamedPart(makeMesh(
        'wall_frieze',
        makeRoundedBox(L.wallW - 0.016, L.friezeH, L.wallD + 0.048, 0.010, 1, smooth),
        matTrim
    ));
    friezeMesh.position.set(0, L.wallH - L.corniceH - L.friezeH * 0.5, 0);
    animGroup.add(friezeMesh);

    // Protruding ashlar relief stones on front (+Z) and back (-Z) inboard of |x| <= 0.86
    const ashlarSpecs = [
        [-0.80, 0.84, 1], [0.79, 1.18, 1], [-0.78, 1.54, 1],
        [0.80, 0.72, -1], [-0.79, 1.32, -1], [0.78, 1.88, -1]
    ];
    const ashlarGeo = makeRoundedBox(0.22, 0.13, 0.026, 0.008, 1, smooth);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, azSgn] = ashlarSpecs[i];
        const block = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        block.position.set(ax, Math.min(ay, L.wallH - 0.48), azSgn * (L.wallD * 0.5 + 0.009));
        animGroup.add(block);
    }
    ashlarGeo.dispose();

    // ---- 2. Sculpted Climbing Vines (Strictly within |x| <= 0.93m) ----
    const vineAnchorPts = [];
    const buildVineTrunk = (name, pts, radii) => {
        const geo = makeTaperedTube(pts, radii, lodSeg(18, 12), lodSeg(7, 6), { profile: 'round' });
        const mesh = markNamedPart(makeMesh(name, geo, matBark));
        animGroup.add(mesh);
        geo.dispose();
        for (let i = 1; i < pts.length - 1; i++) vineAnchorPts.push(pts[i]);
    };

    // Primary hero vine spiraling up left pier (+X) across arch crown to right shoulder
    buildVineTrunk('vine_trunk_main_l', [
        [0.86, 0.02, 0.21],
        [0.88, 0.52, 0.22],
        [0.72, 1.04, 0.23],
        [0.64, L.springY - 0.08, 0.22],
        [0.44, L.archTopY - 0.06, 0.23],
        [0.06, L.archTopY + 0.14, 0.24],
        [-0.36, L.archTopY + 0.02, 0.22],
        [-0.64, L.springY + 0.24, 0.21]
    ], [L.rVineMain * 1.25, L.rVineMain * 1.1, L.rVineMain, L.rVineMain * 0.95, L.rVineMain * 0.85, L.rVineMain * 0.78, L.rVineMain * 0.65, L.rVineMain * 0.42]);

    // Primary counter-vine climbing back-right pier (-X) and wrapping over top cornice
    buildVineTrunk('vine_trunk_main_r', [
        [-0.84, 0.02, -0.20],
        [-0.86, 0.60, -0.22],
        [-0.70, 1.22, -0.23],
        [-0.62, L.springY + 0.10, -0.22],
        [-0.42, L.archTopY + 0.04, -0.22],
        [-0.08, L.wallH - 0.16, -0.21],
        [0.34, L.wallH + 0.03, -0.02],
        [0.74, L.wallH + 0.02, 0.14]
    ], [L.rVineMain * 1.2, L.rVineMain * 1.05, L.rVineMain * 0.95, L.rVineMain * 0.88, L.rVineMain * 0.80, L.rVineMain * 0.72, L.rVineMain * 0.58, L.rVineMain * 0.36]);

    // Secondary vines added for lush & overgrown densities
    if (vineDensity === 'lush' || vineDensity === 'overgrown') {
        buildVineTrunk('vine_branch_front_r', [
            [-0.82, 0.04, 0.21],
            [-0.72, 0.68, 0.22],
            [-0.84, 1.34, 0.21],
            [-0.66, L.springY + 0.18, 0.22],
            [-0.48, L.archTopY - 0.10, 0.20]
        ], [L.rVineSub * 1.3, L.rVineSub * 1.15, L.rVineSub, L.rVineSub * 0.85, L.rVineSub * 0.5]);

        buildVineTrunk('vine_branch_back_l', [
            [0.82, 0.04, -0.20],
            [0.72, 0.74, -0.22],
            [0.84, 1.44, -0.21],
            [0.62, L.springY + 0.22, -0.21],
            [0.32, L.archTopY + 0.06, -0.20]
        ], [L.rVineSub * 1.25, L.rVineSub * 1.1, L.rVineSub, L.rVineSub * 0.8, L.rVineSub * 0.48]);

        // Asymmetric hanging tendril curtain on upper-left arch shoulder
        const tendrilSpecs = [
            [0.42, L.archTopY - 0.04, 0.16, 0.44],
            [0.24, L.archTopY + 0.04, 0.14, 0.32],
            [-0.36, L.archTopY - 0.02, -0.14, 0.34]
        ];
        for (let i = 0; i < tendrilSpecs.length; i++) {
            const [tx, ty, tz, tLen] = tendrilSpecs[i];
            const tGeo = makeTaperedTube([
                [tx, ty + 0.04, tz],
                [tx + (i % 2 === 0 ? 0.03 : -0.03), ty - tLen * 0.5, tz + 0.02],
                [tx, ty - tLen, tz]
            ], [0.016, 0.012, 0.006], 8, 6, { profile: 'round' });
            animGroup.add(makeMesh(`vine_tendril_${i + 1}`, tGeo, matBark));
            tGeo.dispose();
            vineAnchorPts.push([tx, ty - tLen * 0.55, tz]);
        }
    }

    if (vineDensity === 'overgrown') {
        buildVineTrunk('vine_crown_drape', [
            [-0.78, L.wallH + 0.02, 0.12],
            [-0.44, L.wallH + 0.04, 0.18],
            [0.02, L.wallH + 0.03, 0.10],
            [0.48, L.wallH + 0.04, -0.10],
            [0.82, L.wallH + 0.02, -0.14]
        ], [L.rVineSub * 0.9, L.rVineSub * 1.1, L.rVineSub * 1.05, L.rVineSub * 0.95, L.rVineSub * 0.65]);

        const extraTendrils = [
            [0.52, L.springY + 0.28, 0.15, 0.48],
            [-0.48, L.springY + 0.24, 0.16, 0.40],
            [0.12, L.archTopY + 0.08, -0.15, 0.30]
        ];
        for (let i = 0; i < extraTendrils.length; i++) {
            const [tx, ty, tz, tLen] = extraTendrils[i];
            const tGeo = makeTaperedTube([
                [tx, ty + 0.03, tz],
                [tx - 0.025, ty - tLen * 0.5, tz + 0.02],
                [tx + 0.015, ty - tLen, tz]
            ], [0.015, 0.011, 0.005], 8, 6, { profile: 'round' });
            animGroup.add(makeMesh(`vine_overgrown_tendril_${i + 1}`, tGeo, matBark));
            tGeo.dispose();
            vineAnchorPts.push([tx, ty - tLen * 0.5, tz]);
        }
    }

    // ---- 3. Sculpted Foliage Clusters, Moss Cushions & Bioluminescent Blossoms ----
    const leafBladeGeo = makeBeveledExtrude(
        [[0, 0], [0.055, 0.045], [0.042, 0.125], [0, 0.175], [-0.042, 0.125], [-0.055, 0.045]],
        0.016, 0.005, { axis: 'z', cornerRadius: 0.012 }
    );
    const blossomGeo = makeFaceted(new THREE.OctahedronGeometry(L.rBlossom, 1));
    const leafStep = vineDensity === 'sparse' ? 2 : 1;
    let leafIdx = 0;
    let blossomIdx = 0;

    for (let i = 0; i < vineAnchorPts.length; i += leafStep) {
        const [px, py, pz] = vineAnchorPts[i];
        const clampedX = clamp(px, -0.88, 0.88, px);
        const leafCount = vineDensity === 'overgrown' ? 3 : 2;
        for (let k = 0; k < leafCount; k++) {
            leafIdx++;
            const lf = makeMesh(`vine_leaf_${leafIdx}`, leafBladeGeo, matLeaf);
            const jitterX = (rand() - 0.5) * 0.07;
            const jitterY = (rand() - 0.5) * 0.06;
            const outZ = pz >= 0 ? 0.025 : -0.025;
            lf.position.set(clamp(clampedX + jitterX, -0.90, 0.90, clampedX), py + jitterY, pz + outZ);
            lf.rotation.set(
                (pz >= 0 ? 0.35 : -0.35) + (rand() - 0.5) * 0.4,
                (rand() - 0.5) * 0.8,
                (k - 0.5) * 0.85 + (rand() - 0.5) * 0.35
            );
            const ls = 0.82 + rand() * 0.38;
            lf.scale.set(ls, ls, ls);
            animGroup.add(lf);
        }

        if (i % 3 === 0 || (vineDensity === 'overgrown' && i % 2 === 0)) {
            blossomIdx++;
            const bl = makeMesh(`vine_blossom_${blossomIdx}`, blossomGeo, matGlow, false);
            bl.position.set(clampedX, py + 0.03, pz + (pz >= 0 ? 0.042 : -0.042));
            animGroup.add(bl);
        }
    }
    leafBladeGeo.dispose();
    blossomGeo.dispose();

    // Moss cushions on cornice top, arch capitals, and right base plinth (4-view & top-down polish)
    const mossSpecs = [
        [0.64, L.wallH + 0.02, 0.06, 0.24, 0.07, 0.18],
        [-0.58, L.wallH + 0.02, -0.05, 0.22, 0.065, 0.16],
        [0.08, L.wallH + 0.02, 0.04, 0.20, 0.06, 0.15],
        [L.rArch + 0.07, L.springY + 0.09, 0.16, 0.11, 0.05, 0.10],
        [-0.78, L.dadoH + 0.02, 0.16, 0.15, 0.06, 0.10]
    ];
    for (let i = 0; i < mossSpecs.length; i++) {
        const [mx, my, mz, sx, sy, sz] = mossSpecs[i];
        const mGeo = makeSmoothBlob(1.0, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 300 + i });
        const moss = makeMesh(`arch_moss_pad_${i + 1}`, mGeo, matMoss);
        moss.position.set(mx, my, mz);
        animGroup.add(moss);
        mGeo.dispose();
    }

    // ---- 4. Optional Wrought-Iron Vine Lanterns ----
    if (hasLanterns) {
        const lanternCapGeo = makeLatheProfile([[0, 0], [0.075, 0.01], [0.062, 0.055], [0.024, 0.095], [0, 0.105]], lodSeg(10, 8));
        const lanternBaseGeo = makeLatheProfile([[0, 0], [0.052, 0.015], [0.065, 0.04], [0, 0.045]], lodSeg(10, 8));
        const glassGeo = makeLatheProfile([[0, 0], [0.056, 0.005], [0.064, 0.07], [0.054, 0.135], [0, 0.14]], lodSeg(10, 8));
        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.036, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * 0.78;
            const ly = Math.min(L.springY + 0.18, L.wallH - 0.72);
            const lz = L.wallD * 0.5;

            const plate = markNamedPart(makeMesh(`lantern_plate_${tag}`, makeRoundedBox(0.075, 0.18, 0.028, 0.008, 1, smooth), matIron));
            plate.position.set(lx, ly, lz + 0.012);
            animGroup.add(plate);

            const armGeo = makeTaperedTube([
                [lx, ly + 0.04, lz + 0.01],
                [lx, ly + 0.07, lz + 0.11],
                [lx, ly + 0.04, lz + 0.18]
            ], [0.016, 0.014, 0.012], 8, 6, { profile: 'round' });
            animGroup.add(makeMesh(`lantern_arm_${tag}`, armGeo, matIron));
            armGeo.dispose();

            const hangZ = lz + 0.175;
            const lCap = makeMesh(`lantern_cap_${tag}`, lanternCapGeo, matIron);
            lCap.position.set(lx, ly - 0.07, hangZ);
            const lGlass = makeMesh(`lantern_glass_${tag}`, glassGeo, matGlass, false);
            lGlass.position.set(lx, ly - 0.205, hangZ);
            const lCore = makeMesh(`lantern_core_${tag}`, coreGeo, matGlow, false);
            lCore.position.set(lx, ly - 0.135, hangZ);
            const lBase = makeMesh(`lantern_base_${tag}`, lanternBaseGeo, matIron);
            lBase.position.set(lx, ly - 0.245, hangZ);
            animGroup.add(lCap, lGlass, lCore, lBase);
        }
        lanternCapGeo.dispose();
        lanternBaseGeo.dispose();
        glassGeo.dispose();
        coreGeo.dispose();
    }

    // ---- 5. Standard 2m Modular Snap Sockets & Walkable Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(pierMeshesL, { name: 'col_arch_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshesR, { name: 'col_arch_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(headerMeshes, { name: 'col_arch_header', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}