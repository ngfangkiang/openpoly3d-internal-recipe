// Asset: modular_gothic_cathedral_arch | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m seamless grid, alignMode: locked, static_diorama)
// Pointed ogive gothic arch, engaged colonnettes, optional stained-glass rose tracery & brass wall lanterns.

export const meta = {
    id: 'modular_gothic_cathedral_arch',
    name: 'Modular Gothic Cathedral Arch',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkthrough_arch', 'tiling_wall'],
    sceneTags: ['gothic', 'cathedral', 'arch', 'modular', 'medieval', 'stained_glass', 'stone'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cathedral_limestone', options: ['cathedral_limestone', 'obsidian_abbey', 'sandstone_cloister'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.8, max: 3.6, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'trefoil_parapet', options: ['cornice_molded', 'trefoil_parapet', 'corbel_arcade'] },
        hasTraceryTransom: { type: 'boolean', group: 'structure', default: true },
        hasWallSconces: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cathedral Rose Arch',
            values: { colorway: 'cathedral_limestone', accentColor: '', wallHeight: 3.2, topTrimStyle: 'trefoil_parapet', hasTraceryTransom: true, hasWallSconces: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Nave Arch',
            values: { colorway: 'cathedral_limestone', accentColor: '', wallHeight: 2.8, topTrimStyle: 'cornice_molded', hasTraceryTransom: false, hasWallSconces: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Cloister Arch',
            values: { colorway: 'sandstone_cloister', accentColor: '', wallHeight: 3.6, topTrimStyle: 'trefoil_parapet', hasTraceryTransom: true, hasWallSconces: true, nightMode: false }
        },
        night_or_state: {
            label: 'Obsidian Abbey Vigil',
            values: { colorway: 'obsidian_abbey', accentColor: '#FF9E2C', wallHeight: 3.2, topTrimStyle: 'corbel_arcade', hasTraceryTransom: true, hasWallSconces: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Sandstone Arcade',
            values: { colorway: 'sandstone_cloister', accentColor: '#4ECDC4', wallHeight: 3.0, topTrimStyle: 'corbel_arcade', hasTraceryTransom: false, hasWallSconces: true, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_gothic_lancet_wall',
        'modular_gothic_buttress_pillar',
        'modular_gothic_sanctuary_gate',
        'modular_gothic_cloister_floor'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, makeStrutBetween,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cathedral_limestone', 'obsidian_abbey', 'sandstone_cloister'], 'cathedral_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.8, 3.6, 3.2);
    const topTrimStyle = pick(options.topTrimStyle, ['cornice_molded', 'trefoil_parapet', 'corbel_arcade'], 'trefoil_parapet');
    const hasTraceryTransom = options.hasTraceryTransom !== undefined ? Boolean(options.hasTraceryTransom) : true;
    const hasWallSconces = options.hasWallSconces !== undefined ? Boolean(options.hasWallSconces) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasTraceryTransom, hasWallSconces, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cathedral_limestone: {
            stone: '#9A968D', trim: '#7A766E', carved: '#B3AFA5',
            iron: '#343942', brass: '#D4A24C', glass: '#4B82C4', flame: '#FF9E2C', crest: '#8C2F39'
        },
        obsidian_abbey: {
            stone: '#4E545F', trim: '#383D47', carved: '#69707D',
            iron: '#282C33', brass: '#C99848', glass: '#7A4BC4', flame: '#FF9E2C', crest: '#5A2B7A'
        },
        sandstone_cloister: {
            stone: '#C6AC84', trim: '#9A805A', carved: '#D8C29F',
            iron: '#3A3E46', brass: '#D6A850', glass: '#3E9C8E', flame: '#FFAD42', crest: '#2F6F5E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cathedral_limestone;
    const flameHex = resolveHex(accentColor, pal.flame);
    const glassHex = resolveHex(accentColor, pal.glass);

    const springYVal = wallHeight * 0.52;
    const archRiseVal = 0.68;
    const corniceHVal = 0.22;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.44,
        corniceH: corniceHVal,
        archW: 1.16,
        halfArch: 0.58,
        sidePierW: 0.42,
        springY: springYVal,
        archRise: archRiseVal,
        apexY: springYVal + archRiseVal,
        spandrelH: wallHeight - corniceHVal - springYVal,
        rCol: 0.056,
        rRose: 0.165,
        rBoss: 0.088
    });

    const aoRange = [0, L.wallH + (topTrimStyle === 'trefoil_parapet' ? 0.38 : 0.08)];

    const matStone = makeMat('mat_cath_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: aoRange
    });
    const matTrim = makeMat('mat_cath_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.03,
        microTexture: true, microKind: 'stone', aoYRange: aoRange
    });
    const matCarved = makeMat('mat_cath_carved', 'stone_mineral', {
        color: pal.carved, roughness: 0.80, metalness: 0.04,
        microTexture: true, microKind: 'stone', aoYRange: aoRange
    });
    const matIron = makeMat('mat_cath_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_cath_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_cath_glass', 'glass_clear', {
        color: glassHex, roughness: 0.12, metalness: 0.16,
        transparent: true, opacity: 0.72, depthWrite: false,
        dayEmissive: glassHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glassHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });
    const matFlame = makeMat('mat_cath_flame', 'emissive_core', {
        color: flameHex, roughness: 0.10, metalness: 0.04,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.6 : 0.3,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.3,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    const decalBoss = makeCanvasDecal('mat_cath_boss_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.45;
        ctx.fillStyle = pal.trim;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.crest;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.74, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F2E5C6';
        ctx.lineWidth = w * 0.042;
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            const px = cx + Math.cos(ang) * r * 0.32;
            const py = cy + Math.sin(ang) * r * 0.32;
            ctx.beginPath();
            ctx.arc(px, py, r * 0.24, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.55, metalness: 0.18 });

    const decalRose = makeCanvasDecal('mat_cath_rose_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        const grad = ctx.createRadialGradient(cx, cy, r * 0.08, cx, cy, r);
        grad.addColorStop(0, '#FFD26A');
        grad.addColorStop(0.45, glassHex);
        grad.addColorStop(0.82, pal.crest);
        grad.addColorStop(1, '#222630');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#232730';
        ctx.lineWidth = w * 0.036;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.48, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + Math.cos(a) * r * 0.92, cy + Math.sin(a) * r * 0.92);
            ctx.stroke();
            const px = cx + Math.cos(a + Math.PI / 6) * r * 0.68;
            const py = cy + Math.sin(a + Math.PI / 6) * r * 0.68;
            ctx.fillStyle = i % 2 === 0 ? '#FFD26A' : '#FF7B54';
            ctx.beginPath();
            ctx.arc(px, py, r * 0.12, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
        }
    }, {
        size: 256, clipCircle: true, roughness: 0.14, metalness: 0.12,
        dayEmissive: glassHex, dayEmissiveIntensity: 0.14,
        nightEmissive: flameHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cathedral_limestone;
        const fHex = rHex(applied.accentColor, p.flame);
        const gHex = rHex(applied.accentColor, p.glass);
        if (matByName.mat_cath_stone) matByName.mat_cath_stone.color.set(p.stone);
        if (matByName.mat_cath_trim) matByName.mat_cath_trim.color.set(p.trim);
        if (matByName.mat_cath_carved) matByName.mat_cath_carved.color.set(p.carved);
        if (matByName.mat_cath_brass) matByName.mat_cath_brass.color.set(p.brass);
        if (matByName.mat_cath_glass) {
            matByName.mat_cath_glass.color.set(gHex);
            setDayEmissive(matByName.mat_cath_glass, gHex, 0.08);
            setNightEmissive(matByName.mat_cath_glass, gHex, 0.75);
        }
        if (matByName.mat_cath_flame) {
            matByName.mat_cath_flame.color.set(fHex);
            setDayEmissive(matByName.mat_cath_flame, fHex, 0.3);
            setNightEmissive(matByName.mat_cath_flame, fHex, 1.6);
        }
        if (matByName.mat_cath_rose_decal) {
            setDayEmissive(matByName.mat_cath_rose_decal, gHex, 0.14);
            setNightEmissive(matByName.mat_cath_rose_decal, fHex, 0.95);
        }
    });

    const smoothVal = roleProfile.smoothness || 2.4;
    const pierH = L.wallH - L.corniceH;

    // 1. Main Full-Height Side Piers (strictly flush at x = +-1.000 via flatAxes: ['x'])
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const dadoLowerGeo = makeRoundedBox(L.sidePierW - 0.012, L.dadoH * 0.62, L.wallD + 0.064, 0.012, 1, smoothVal);
    const dadoCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sidePierW - 0.018, L.dadoH * 0.38, L.wallD + 0.042, 0.010, 1, smoothVal));
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, pierH - L.dadoH - 0.04, L.wallD + 0.046, 0.012, 1, smoothVal));
    const impostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sidePierW - 0.016, 0.095, L.wallD + 0.072, 0.012, 1, smoothVal));

    // Engaged Gothic Colonnette Lathe Profile (watertight [0, y0] .. [0, y1])
    const colH = L.springY - L.dadoH + 0.05;
    const rC = L.rCol;
    const colGeo = makeLatheProfile([
        [0, 0],
        [rC * 1.48, 0],
        [rC * 1.48, 0.06],
        [rC * 1.28, 0.10],
        [rC * 1.02, 0.15],
        [rC * 0.94, colH * 0.46],
        [rC * 1.16, colH * 0.49],
        [rC * 1.16, colH * 0.52],
        [rC * 0.92, colH * 0.55],
        [rC * 0.90, colH - 0.15],
        [rC * 1.12, colH - 0.12],
        [rC * 1.32, colH - 0.06],
        [rC * 1.54, colH - 0.02],
        [rC * 1.54, colH],
        [0, colH]
    ], 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);

        const pier = markNamedPart(makeMesh(`arch_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);

        const dadoLow = makeMesh(`arch_dado_base_${tag}`, dadoLowerGeo, matTrim);
        dadoLow.position.set(pierX, L.dadoH * 0.31, 0);
        animGroup.add(dadoLow);

        const dadoCap = makeMesh(`arch_dado_cap_${tag}`, dadoCapGeo, matCarved);
        dadoCap.position.set(pierX, L.dadoH * 0.81, 0);
        animGroup.add(dadoCap);

        const buttress = markNamedPart(makeMesh(`arch_buttress_${tag}`, buttressGeo, matTrim));
        buttress.position.set(sgn * 0.88, L.dadoH + (pierH - L.dadoH - 0.04) * 0.5, 0);
        animGroup.add(buttress);

        const impost = makeMesh(`arch_impost_${tag}`, impostGeo, matCarved);
        impost.position.set(pierX, L.springY, 0);
        animGroup.add(impost);

        for (const zSgn of [1, -1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const col = markNamedPart(makeMesh(`arch_colonnette_${tag}_${zTag}`, colGeo, matCarved));
            col.position.set(sgn * (L.halfArch + 0.06), L.dadoH - 0.02, zSgn * (L.wallD * 0.5 + 0.008));
            animGroup.add(col);
        }
    }
    pierGeo.dispose();
    dadoLowerGeo.dispose();
    dadoCapGeo.dispose();
    buttressGeo.dispose();
    impostGeo.dispose();
    colGeo.dispose();

    // 2. Gothic Pointed Ogive Arch Curve Helper (exact circular ogive)
    const ogiveCx = (L.archRise * L.archRise - L.halfArch * L.halfArch) / (2 * L.halfArch);
    const ogiveR = L.halfArch + ogiveCx;
    const ogiveThetaMax = Math.atan2(L.archRise, ogiveCx);
    const arcSteps = 10;

    // Upper Spandrel Wall (recessed 16mm relative to piers to avoid any coplanar Z-fighting)
    const spandrelPts = [
        [-L.halfArch, L.spandrelH],
        [L.halfArch, L.spandrelH],
        [L.halfArch, 0]
    ];
    for (let i = 1; i <= arcSteps; i++) {
        const th = (i / arcSteps) * ogiveThetaMax;
        spandrelPts.push([-ogiveCx + ogiveR * Math.cos(th), ogiveR * Math.sin(th)]);
    }
    for (let i = arcSteps - 1; i >= 0; i--) {
        const th = (i / arcSteps) * ogiveThetaMax;
        spandrelPts.push([ogiveCx - ogiveR * Math.cos(th), ogiveR * Math.sin(th)]);
    }
    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.wallD - 0.016, 0.004, {
        axis: 'z', bevelDepth: 0.004, bevelSegments: 1, smoothBevel: true
    });
    const spandrel = markNamedPart(makeMesh('arch_spandrel_wall', spandrelGeo, matStone));
    spandrel.position.set(0, L.springY, 0);
    animGroup.add(spandrel);
    spandrelGeo.dispose();

    // 3. Proud Molded Gothic Archivolt Rib (spans both +Z and -Z cleanly)
    const ribOuterR = ogiveR + 0.088;
    const ribInnerR = ogiveR - 0.012;
    const ribOuterThetaMax = Math.acos(ogiveCx / ribOuterR);
    const ribInnerThetaMax = Math.acos(ogiveCx / ribInnerR);
    const ribPts = [];
    for (let i = 0; i <= arcSteps; i++) {
        const th = (i / arcSteps) * ribOuterThetaMax;
        ribPts.push([-ogiveCx + ribOuterR * Math.cos(th), ribOuterR * Math.sin(th)]);
    }
    for (let i = arcSteps - 1; i >= 0; i--) {
        const th = (i / arcSteps) * ribOuterThetaMax;
        ribPts.push([ogiveCx - ribOuterR * Math.cos(th), ribOuterR * Math.sin(th)]);
    }
    for (let i = 0; i <= arcSteps; i++) {
        const th = (i / arcSteps) * ribInnerThetaMax;
        ribPts.push([ogiveCx - ribInnerR * Math.cos(th), ribInnerR * Math.sin(th)]);
    }
    for (let i = arcSteps - 1; i >= 0; i--) {
        const th = (i / arcSteps) * ribInnerThetaMax;
        ribPts.push([-ogiveCx + ribInnerR * Math.cos(th), ribInnerR * Math.sin(th)]);
    }
    const archivoltGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, L.wallD + 0.056, 0.010, {
        axis: 'z', bevelDepth: 0.008, bevelSegments: 2, smoothBevel: true
    }));
    const archivolt = markNamedPart(makeMesh('arch_pointed_archivolt', archivoltGeo, matCarved));
    archivolt.position.set(0, L.springY, 0);
    animGroup.add(archivolt);
    archivoltGeo.dispose();

    // Sculpted Gothic Keystone Boss + Circular Medallion Decal
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.105, 0.13], [0.105, 0.13], [0.072, -0.11], [-0.072, -0.11]
    ], L.wallD + 0.096, 0.012, { axis: 'z', cornerRadius: 0.014, bevelSegments: 2 }));
    const keystone = markNamedPart(makeMesh('arch_keystone_boss', keystoneGeo, matTrim));
    keystone.position.set(0, L.apexY + 0.045, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    mountSurfaceDecal('arch_keystone_crest_f', keystone, decalBoss, [L.rBoss * 1.65, L.rBoss * 1.65], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });
    mountSurfaceDecal('arch_keystone_crest_b', keystone, decalBoss, [L.rBoss * 1.65, L.rBoss * 1.65], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });

    // 4. Optional Stained-Glass Gothic Tracery Transom
    if (hasTraceryTransom) {
        const transomBar = markNamedPart(makeMesh(
            'tracery_transom_bar',
            bakeConvexEdgeHighlight(makeRoundedBox(L.archW + 0.02, 0.072, 0.13, 0.010, 1, smoothVal)),
            matCarved
        ));
        transomBar.position.set(0, L.springY + 0.02, 0);
        animGroup.add(transomBar);

        const roseCenterY = L.springY + L.archRise * 0.54;
        const roseRingGeo = new THREE.TorusGeometry(L.rRose, 0.022, 8, 24);
        const roseRing = markNamedPart(makeMesh('tracery_rose_ring', roseRingGeo, matCarved));
        roseRing.position.set(0, roseCenterY, 0);
        animGroup.add(roseRing);
        roseRingGeo.dispose();

        const mullionH = roseCenterY - L.rRose - (L.springY + 0.02);
        const centerMullion = makeMesh(
            'tracery_center_mullion',
            makeRoundedBox(0.044, mullionH + 0.04, 0.076, 0.008, 1, smoothVal),
            matCarved
        );
        centerMullion.position.set(0, L.springY + 0.02 + mullionH * 0.5, 0);
        animGroup.add(centerMullion);

        for (const sgn of [-1, 1]) {
            const sideMullion = makeMesh(
                `tracery_side_mullion_${sgn > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.036, L.archRise * 0.44, 0.068, 0.006, 1, smoothVal),
                matCarved
            );
            sideMullion.position.set(sgn * 0.28, L.springY + L.archRise * 0.24, 0);
            animGroup.add(sideMullion);
        }

        // 6 Radial Stone Spokes inside the Rose Ocular Ring
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3;
            const pA = [0, roseCenterY, 0];
            const pB = [Math.cos(ang) * L.rRose, roseCenterY + Math.sin(ang) * L.rRose, 0];
            makeStrutBetween(`tracery_rose_spoke_${i + 1}`, pA, pB, 0.011, matCarved, {
                embed: 0.006, radialSeg: 6, parent: animGroup
            });
        }

        // Pointed Lunette Stained Glass Pane (inset cleanly inside the ogive arch)
        const glassR = ogiveR - 0.015;
        const glassThMax = Math.acos(ogiveCx / glassR);
        const glassPts = [];
        for (let i = 0; i <= 8; i++) {
            const th = (i / 8) * glassThMax;
            glassPts.push([-ogiveCx + glassR * Math.cos(th), glassR * Math.sin(th)]);
        }
        for (let i = 7; i >= 0; i--) {
            const th = (i / 8) * glassThMax;
            glassPts.push([ogiveCx - glassR * Math.cos(th), glassR * Math.sin(th)]);
        }
        const glassGeo = makeBeveledExtrude(glassPts, 0.018, 0.002, { axis: 'z', bevelDepth: 0.001, bevelSegments: 1 });
        const glassPane = markNamedPart(makeMesh('tracery_stained_glass', glassGeo, matGlass, false));
        glassPane.position.set(0, L.springY + 0.02, 0);
        animGroup.add(glassPane);
        glassGeo.dispose();

        // Circular Stained Glass Rose Medallion Disk (front & back glow decals)
        const roseCoreGeo = new THREE.CylinderGeometry(L.rRose * 0.90, L.rRose * 0.90, 0.024, 18);
        roseCoreGeo.rotateX(Math.PI * 0.5);
        const roseCore = makeMesh('tracery_rose_core', roseCoreGeo, matGlass, false);
        roseCore.position.set(0, roseCenterY, 0);
        animGroup.add(roseCore);
        roseCoreGeo.dispose();

        mountSurfaceDecal('tracery_rose_art_f', roseCore, decalRose, [L.rRose * 1.72, L.rRose * 1.72], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });
        mountSurfaceDecal('tracery_rose_art_b', roseCore, decalRose, [L.rRose * 1.72, L.rRose * 1.72], {
            face: '-z', shape: 'circle', surfaceOffset: 0.0045
        });
    }

    // 5. Cornice & Modular Top Trim Variations (strictly locked to x in [-1.000, +1.000])
    const cornice = markNamedPart(makeMesh(
        'arch_cornice_main',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.084, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const copingCap = makeMesh(
        'arch_cornice_coping',
        makeRoundedBox(L.wallW, 0.068, L.wallD + 0.124, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matCarved
    );
    copingCap.position.set(0, L.wallH + 0.034, 0);
    animGroup.add(copingCap);

    if (topTrimStyle === 'cornice_molded') {
        const dentilGeo = makeRoundedBox(0.11, 0.085, 0.048, 0.008, 1, smoothVal);
        for (const zSgn of [1, -1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            for (let i = 0; i < 6; i++) {
                const dx = -0.75 + i * 0.30;
                const dentil = makeMesh(`cornice_dentil_${zTag}_${i + 1}`, dentilGeo, matCarved);
                dentil.position.set(dx, L.wallH - L.corniceH - 0.04, zSgn * (L.wallD * 0.5 + 0.018));
                animGroup.add(dentil);
            }
        }
        dentilGeo.dispose();
    } else if (topTrimStyle === 'corbel_arcade') {
        const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.065, 0.09], [0.065, 0.09], [0.045, -0.09], [-0.045, -0.09]
        ], 0.068, 0.008, { axis: 'z', cornerRadius: 0.008 }));
        for (const zSgn of [1, -1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            for (let i = 0; i < 7; i++) {
                const cx = -0.84 + i * 0.28;
                const corbel = makeMesh(`corbel_bracket_${zTag}_${i + 1}`, corbelGeo, matCarved);
                corbel.position.set(cx, L.wallH - L.corniceH - 0.075, zSgn * (L.wallD * 0.5 + 0.026));
                animGroup.add(corbel);
            }
        }
        corbelGeo.dispose();
    } else if (topTrimStyle === 'trefoil_parapet') {
        const parapetH = 0.24;
        const parapetBaseY = L.wallH + 0.068;
        const parapetRail = markNamedPart(makeMesh(
            'parapet_top_rail',
            makeRoundedBox(L.wallW, 0.056, 0.19, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
            matCarved
        ));
        parapetRail.position.set(0, parapetBaseY + parapetH - 0.028, 0);
        animGroup.add(parapetRail);

        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, parapetH - 0.04, 0.15, 0.010, 1, smoothVal));
        for (let i = 0; i < 4; i++) {
            const mx = -0.60 + i * 0.40;
            const merlon = makeMesh(`parapet_merlon_${i + 1}`, merlonGeo, matStone);
            merlon.position.set(mx, parapetBaseY + (parapetH - 0.04) * 0.5, 0);
            animGroup.add(merlon);
        }
        merlonGeo.dispose();

        // Twin Crocketed Gothic Pinnacles (strictly inboard at x = +-0.80)
        const rSp = 0.072;
        const spireGeo = makeLatheProfile([
            [0, 0],
            [rSp * 1.18, 0],
            [rSp * 1.18, 0.09],
            [rSp * 0.96, 0.14],
            [rSp * 0.88, 0.22],
            [rSp * 0.56, 0.34],
            [rSp * 0.22, 0.46],
            [rSp * 0.32, 0.50],
            [rSp * 0.08, 0.56],
            [0, 0.57]
        ], 8);
        for (const sgn of [-1, 1]) {
            const spire = markNamedPart(makeMesh(`parapet_pinnacle_${sgn > 0 ? 'l' : 'r'}`, spireGeo, matCarved));
            spire.position.set(sgn * 0.80, parapetBaseY - 0.01, 0);
            animGroup.add(spire);
        }
        spireGeo.dispose();
    }

    // 6. Anti-Tiling Ashlar Stone Relief Blocks (both front & back, strictly inboard of |x| <= 0.85)
    const ashlarSpecs = [
        [-0.78, L.dadoH + 0.34, L.wallD * 0.5 + 0.008],
        [0.77, L.dadoH + 0.68, L.wallD * 0.5 + 0.008],
        [-0.76, L.springY + 0.38, L.wallD * 0.5 + 0.008],
        [0.78, L.dadoH + 0.30, -(L.wallD * 0.5 + 0.008)],
        [-0.77, L.dadoH + 0.74, -(L.wallD * 0.5 + 0.008)],
        [0.76, L.springY + 0.34, -(L.wallD * 0.5 + 0.008)]
    ];
    const ashlarGeo = makeRoundedBox(0.18, 0.11, 0.022, 0.006, 1, smoothVal);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const block = makeMesh(`arch_ashlar_${i + 1}`, ashlarGeo, matCarved);
        block.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
        animGroup.add(block);
    }
    ashlarGeo.dispose();

    // 7. Optional Gothic Brass & Iron Wall Lantern Sconces
    if (hasWallSconces) {
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082, 0.22, 0.028, 0.008, 1, smoothVal));
        const armGeo = makeTaperedTube([
            [0, -0.04, 0],
            [0, -0.02, 0.07],
            [0, 0.03, 0.12],
            [0, 0.08, 0.13]
        ], [0.014, 0.012, 0.010, 0.012], 10, 6);
        const lanternBaseGeo = makeLatheProfile([
            [0, 0],
            [0.018, 0.02],
            [0.056, 0.05],
            [0.062, 0.07],
            [0, 0.07]
        ], 6);
        const lanternCapGeo = makeLatheProfile([
            [0, 0],
            [0.072, 0.01],
            [0.056, 0.04],
            [0.024, 0.09],
            [0.014, 0.12],
            [0, 0.13]
        ], 6);
        const lanternGlassGeo = new THREE.CylinderGeometry(0.052, 0.044, 0.12, 6);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.034, 0));

        const sconceY = L.springY * 0.86;
        const sconceZ = L.wallD * 0.5;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * 0.78;

            const plate = makeMesh(`sconce_plate_${tag}`, plateGeo, matIron);
            plate.position.set(sx, sconceY, sconceZ + 0.004);
            animGroup.add(plate);

            const arm = makeMesh(`sconce_arm_${tag}`, armGeo, matIron);
            arm.position.set(sx, sconceY, sconceZ + 0.008);
            animGroup.add(arm);

            const lBase = makeMesh(`sconce_lantern_base_${tag}`, lanternBaseGeo, matBrass);
            lBase.position.set(sx, sconceY + 0.06, sconceZ + 0.138);
            animGroup.add(lBase);

            const lGlass = makeMesh(`sconce_lantern_glass_${tag}`, lanternGlassGeo, matGlass, false);
            lGlass.position.set(sx, sconceY + 0.185, sconceZ + 0.138);
            animGroup.add(lGlass);

            const lCap = markNamedPart(makeMesh(`sconce_lantern_cap_${tag}`, lanternCapGeo, matBrass));
            lCap.position.set(sx, sconceY + 0.242, sconceZ + 0.138);
            animGroup.add(lCap);

            const flame = makeMesh(`sconce_flame_${tag}`, flameGeo, matFlame, false);
            flame.position.set(sx, sconceY + 0.175, sconceZ + 0.138);
            animGroup.add(flame);
        }
        plateGeo.dispose();
        armGeo.dispose();
        lanternBaseGeo.dispose();
        lanternCapGeo.dispose();
        lanternGlassGeo.dispose();
        flameGeo.dispose();
    }

    // 8. Modular 2.0m Snap Sockets & Walkthrough Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5], [0, 0, 0], { accepts: ['prop_small'] });

    const pierCenterX = L.wallW * 0.5 - L.sidePierW * 0.5;
    addCollider({
        name: 'col_pier_l', type: 'box', parentNode: animGroup,
        center: [pierCenterX, L.wallH * 0.5, 0],
        halfExtents: [L.sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pier_r', type: 'box', parentNode: animGroup,
        center: [-pierCenterX, L.wallH * 0.5, 0],
        halfExtents: [L.sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.5],
        layer: 'architecture'
    });
    const headerBotY = hasTraceryTransom ? L.springY : L.apexY;
    const headerColH = L.wallH - headerBotY;
    addCollider({
        name: 'col_arch_header', type: 'box', parentNode: animGroup,
        center: [0, headerBotY + headerColH * 0.5, 0],
        halfExtents: [L.halfArch, headerColH * 0.5, L.wallD * 0.5],
        layer: 'architecture'
    });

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