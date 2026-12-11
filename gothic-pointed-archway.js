// Asset: gothic_pointed_archway | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | 2.000m Grid-Locked Gothic Archway

export const meta = {
    id: 'gothic_pointed_archway',
    name: 'Gothic Pointed Archway',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'pass_through_arch', 'tiling_wall'],
    sceneTags: ['gothic', 'archway', 'pointed_arch', 'dungeon', 'cathedral', 'modular', 'stone', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cathedral_slate', options: ['cathedral_slate', 'obsidian_crypt', 'weathered_limestone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.8, max: 3.6, step: 0.2 },
        archOpeningWidth: { type: 'number', group: 'proportion', default: 1.16, min: 1.04, max: 1.28, step: 0.06 },
        hasTracery: { type: 'boolean', group: 'structure', default: true },
        hasWallLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cathedral Pointed Arch',
            values: { colorway: 'cathedral_slate', accentColor: '', wallHeight: 3.2, archOpeningWidth: 1.16, hasTracery: true, hasWallLanterns: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Crypt Arch',
            values: { colorway: 'cathedral_slate', accentColor: '', wallHeight: 2.8, archOpeningWidth: 1.04, hasTracery: false, hasWallLanterns: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Limestone Nave Arch',
            values: { colorway: 'weathered_limestone', accentColor: '', wallHeight: 3.6, archOpeningWidth: 1.28, hasTracery: true, hasWallLanterns: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Obsidian Crypt Night',
            values: { colorway: 'obsidian_crypt', accentColor: '#FF9E2C', wallHeight: 3.4, archOpeningWidth: 1.16, hasTracery: true, hasWallLanterns: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Unlit Cloister Tracery Arch',
            values: { colorway: 'weathered_limestone', accentColor: '#D4A24C', wallHeight: 3.0, archOpeningWidth: 1.22, hasTracery: true, hasWallLanterns: false, nightMode: false }
        }
    },
    relatedAssets: ['gothic_buttress_wall', 'gothic_rose_window_wall', 'gothic_iron_portcullis_gate', 'gothic_stone_floor_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cathedral_slate', 'obsidian_crypt', 'weathered_limestone'], 'cathedral_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.8, 3.6, 3.2);
    const archOpeningWidth = clamp(options.archOpeningWidth, 1.04, 1.28, 1.16);
    const hasTracery = options.hasTracery !== undefined ? Boolean(options.hasTracery) : true;
    const hasWallLanterns = options.hasWallLanterns !== undefined ? Boolean(options.hasWallLanterns) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, archOpeningWidth, hasTracery, hasWallLanterns, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        cathedral_slate: {
            stone: '#6D7582',
            trim: '#4F5764',
            accentStone: '#868F9C',
            iron: '#2E343D',
            brass: '#C99A49',
            flame: '#FF9E2C'
        },
        obsidian_crypt: {
            stone: '#464C57',
            trim: '#313640',
            accentStone: '#5E6673',
            iron: '#242931',
            brass: '#B88940',
            flame: '#FF9E2C'
        },
        weathered_limestone: {
            stone: '#B9AE99',
            trim: '#8C8270',
            accentStone: '#CFC5B2',
            iron: '#343941',
            brass: '#D4A24C',
            flame: '#FFB347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cathedral_slate;
    const flameHex = resolveHex(accentColor, pal.flame);

    const halfOpen = archOpeningWidth * 0.5;
    const springY = wallHeight * 0.50;
    const archRise = halfOpen * 1.28;
    const corniceH = 0.22;
    const spandrelTopY = wallHeight - corniceH;
    const matingEdgeW = 0.08;
    const sidePierW = (2.0 - archOpeningWidth) * 0.5;
    const innerPierW = Math.max(0.12, sidePierW - matingEdgeW);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        spandrelD: 0.344,
        dadoH: 0.44,
        corniceH,
        matingEdgeW,
        sidePierW,
        innerPierW,
        archW: archOpeningWidth,
        halfOpen,
        springY,
        archRise,
        apexY: springY + archRise,
        spandrelTopY,
        spandrelH: spandrelTopY - springY,
        spandrelHalfW: 1.0 - matingEdgeW,
        rColonnette: 0.044,
        smoothness: roleProfile.smoothness || 2.45
    });

    const weatherOpt = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');
    const matStone = makeMat('mat_gothic_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.89,
        metalness: 0.02,
        microKind: 'stone',
        weathering: weatherOpt,
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_gothic_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'stone',
        weathering: weatherOpt,
        aoYRange: [0, L.wallH]
    });
    const matAccentStone = makeMat('mat_gothic_carving', 'secondary_trim', {
        color: pal.accentStone,
        roughness: 0.78,
        metalness: 0.05,
        microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_gothic_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_gothic_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.25,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_gothic_flame', 'emissive_core', {
        color: flameHex,
        roughness: 0.14,
        metalness: 0.04,
        emissive: flameHex,
        emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: flameHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: flameHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_gothic_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.trim,
            primaryColor: pal.accentStone,
            accentColor: pal.brass,
            transparentBg: true
        });
    }, { size: 256, clipCircle: true, roughness: 0.72, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cathedral_slate;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_gothic_stone) matByName.mat_gothic_stone.color.set(p.stone);
        if (matByName.mat_gothic_trim) matByName.mat_gothic_trim.color.set(p.trim);
        if (matByName.mat_gothic_carving) matByName.mat_gothic_carving.color.set(p.accentStone);
        if (matByName.mat_gothic_iron) matByName.mat_gothic_iron.color.set(p.iron);
        if (matByName.mat_gothic_brass) matByName.mat_gothic_brass.color.set(p.brass);
        if (matByName.mat_gothic_flame) {
            matByName.mat_gothic_flame.color.set(f);
            setDayEmissive(matByName.mat_gothic_flame, f, 0.28);
            setNightEmissive(matByName.mat_gothic_flame, f, 1.65);
        }
    });

    // Two-center Gothic ogive arc helper (exact tangent continuity from springline to pointed apex)
    const ogiveC = (L.archRise * L.archRise - L.halfOpen * L.halfOpen) / (2 * L.halfOpen);
    const ogiveR = L.halfOpen + ogiveC;
    const ogiveThetaStart = Math.PI;
    const ogiveThetaEnd = Math.atan2(L.archRise, -ogiveC);
    const arcSegs = lodSeg(12, 8);

    const evalOgiveLeft = (t, rOffset = 0) => {
        const th = ogiveThetaStart + (ogiveThetaEnd - ogiveThetaStart) * t;
        const rr = ogiveR + rOffset;
        const x = ogiveC + rr * Math.cos(th);
        const y = rr * Math.sin(th);
        return [Math.min(0, x), y];
    };

    const pierLGroup = makeGroup('pier_l_group');
    const pierRGroup = makeGroup('pier_r_group');
    const headerGroup = makeGroup('arch_header_group');
    animGroup.add(pierLGroup, pierRGroup, headerGroup);

    // 1. Structural Mating Edge Piers (exact x = +/-1.000m flat faces) + Stepped Inner Piers & Dados
    const edgePierGeo = makeRoundedBox(L.matingEdgeW, L.spandrelTopY, L.wallD, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const innerPierGeo = makeRoundedBox(L.innerPierW, L.springY, L.spandrelD, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const dadoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sidePierW - 0.016, L.dadoH, L.wallD + 0.064, 0.014, 2, L.smoothness));
    const dadoCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sidePierW - 0.024, 0.06, L.wallD + 0.088, 0.010, 1, L.smoothness));
    const nicheW = Math.max(0.14, L.sidePierW - 0.16);
    const nicheH = Math.max(0.46, L.springY - L.dadoH - 0.30);
    const nicheGeo = makeRecessedPanel(nicheW, nicheH, 0.044, 0.032, 0.028, 0.006);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hostGrp = sgn > 0 ? pierLGroup : pierRGroup;

        const edgePier = markNamedPart(makeMesh(`wall_mating_pier_${tag}`, edgePierGeo, matStone));
        edgePier.position.set(sgn * (1.0 - L.matingEdgeW * 0.5), L.spandrelTopY * 0.5, 0);
        hostGrp.add(edgePier);

        const innerPier = markNamedPart(makeMesh(`wall_inner_pier_${tag}`, innerPierGeo, matStone));
        innerPier.position.set(sgn * (L.halfOpen + L.innerPierW * 0.5), L.springY * 0.5, 0);
        hostGrp.add(innerPier);

        const pierCenterX = sgn * (1.0 - L.sidePierW * 0.5);
        const dado = markNamedPart(makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim));
        dado.position.set(pierCenterX, L.dadoH * 0.5, 0);
        hostGrp.add(dado);

        const dadoCap = makeMesh(`wall_dado_cap_${tag}`, dadoCapGeo, matAccentStone);
        dadoCap.position.set(pierCenterX, L.dadoH + 0.022, 0);
        hostGrp.add(dadoCap);

        // Blind lancet recessed niches on both front (+Z) and back (-Z)
        for (const zSgn of [1, -1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const niche = makeMesh(`pier_niche_${tag}_${zTag}`, nicheGeo, matTrim);
            niche.position.set(pierCenterX, L.dadoH + 0.16 + nicheH * 0.5, zSgn * (L.wallD * 0.5 + 0.012));
            if (zSgn < 0) niche.rotation.y = Math.PI;
            hostGrp.add(niche);
        }
    }
    edgePierGeo.dispose();
    innerPierGeo.dispose();
    dadoGeo.dispose();
    dadoCapGeo.dispose();
    nicheGeo.dispose();

    // 2. Gothic Pointed Arch Spandrel Wall (extruded with exact ogive cutout)
    const spandrelPts = [[-L.spandrelHalfW, 0], [-L.halfOpen, 0]];
    for (let i = 1; i <= arcSegs; i++) {
        spandrelPts.push(evalOgiveLeft(i / arcSegs, 0));
    }
    for (let i = arcSegs - 1; i >= 0; i--) {
        const pt = evalOgiveLeft(i / arcSegs, 0);
        spandrelPts.push([-pt[0], pt[1]]);
    }
    spandrelPts.push([L.spandrelHalfW, 0], [L.spandrelHalfW, L.spandrelH], [-L.spandrelHalfW, L.spandrelH]);

    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.spandrelD, 0.004, {
        axis: 'z',
        bevelSegments: 1,
        creaseDeg: 40
    });
    const spandrelMesh = markNamedPart(makeMesh('arch_spandrel_wall', spandrelGeo, matStone));
    spandrelMesh.position.set(0, L.springY, 0);
    headerGroup.add(spandrelMesh);
    spandrelGeo.dispose();

    // 3. Clustered Gothic Colonnettes (Bases, Shafts, Foliate Capitals) flanking both sides front & back
    const colH = L.springY - L.dadoH - 0.10;
    const baseProf = [
        [0, 0], [L.rColonnette * 1.48, 0], [L.rColonnette * 1.48, 0.05],
        [L.rColonnette * 1.24, 0.075], [L.rColonnette * 1.32, 0.105], [L.rColonnette * 1.02, 0.13], [0, 0.13]
    ];
    const shaftProf = [
        [0, 0], [L.rColonnette, 0], [L.rColonnette * 0.96, colH * 0.5], [L.rColonnette * 0.92, colH], [0, colH]
    ];
    const capProf = [
        [0, 0], [L.rColonnette * 1.06, 0], [L.rColonnette * 1.18, 0.04],
        [L.rColonnette * 1.44, 0.11], [L.rColonnette * 1.56, 0.14], [L.rColonnette * 1.56, 0.175], [0, 0.175]
    ];
    const colBaseGeo = makeLatheProfile(baseProf, lodSeg(12, 8));
    const colShaftGeo = makeLatheProfile(shaftProf, lodSeg(10, 8));
    const colCapGeo = bakeConvexEdgeHighlight(makeLatheProfile(capProf, lodSeg(12, 8)));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hostGrp = sgn > 0 ? pierLGroup : pierRGroup;
        const colX = sgn * (L.halfOpen + 0.046);
        for (const zSgn of [1, -1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const colZ = zSgn * (L.wallD * 0.5 - 0.015);

            const cBase = makeMesh(`colonnette_base_${tag}_${zTag}`, colBaseGeo, matTrim);
            cBase.position.set(colX, L.dadoH + 0.02, colZ);
            const cShaft = markNamedPart(makeMesh(`colonnette_shaft_${tag}_${zTag}`, colShaftGeo, matAccentStone));
            cShaft.position.set(colX, L.dadoH + 0.13, colZ);
            const cCap = makeMesh(`colonnette_capital_${tag}_${zTag}`, colCapGeo, matTrim);
            cCap.position.set(colX, L.springY - 0.16, colZ);
            hostGrp.add(cBase, cShaft, cCap);
        }
    }
    colBaseGeo.dispose();
    colShaftGeo.dispose();
    colCapGeo.dispose();

    // 4. Stepped Gothic Pointed Archivolt Moldings (Outer Hood Mold + Inner Soffit Rib) on Front & Back
    const buildHalfArchPts = (sgn, rOff, zVal) => {
        const pts = [];
        for (let i = 0; i <= arcSegs; i++) {
            const p = evalOgiveLeft(i / arcSegs, rOff);
            pts.push([sgn > 0 ? -p[0] : p[0], L.springY + p[1], zVal]);
        }
        return pts;
    };

    for (const zSgn of [1, -1]) {
        const zTag = zSgn > 0 ? 'f' : 'b';
        for (const sgn of [-1, 1]) {
            const sTag = sgn > 0 ? 'l' : 'r';
            const outerPts = buildHalfArchPts(sgn, 0.048, zSgn * (L.wallD * 0.5 + 0.012));
            const outerGeo = bakeConvexEdgeHighlight(makeTaperedTube(outerPts, 0.036, lodSeg(16, 10), lodSeg(8, 6), { profile: 'd_trim' }));
            const outerMold = markNamedPart(makeMesh(`arch_hood_mold_${sTag}_${zTag}`, outerGeo, matTrim));
            headerGroup.add(outerMold);
            outerGeo.dispose();

            const innerPts = buildHalfArchPts(sgn, 0.008, zSgn * (L.wallD * 0.5 - 0.055));
            const innerGeo = makeTaperedTube(innerPts, 0.024, lodSeg(14, 8), lodSeg(6, 6), { profile: 'round' });
            const innerMold = makeMesh(`arch_soffit_rib_${sTag}_${zTag}`, innerGeo, matAccentStone);
            headerGroup.add(innerMold);
            innerGeo.dispose();
        }
    }

    // Apex Gothic Keystone (Front & Back) + Heraldic Crest Medallion Decal
    const keystonePts = [[-0.085, 0.15], [0.085, 0.15], [0.062, -0.10], [0, -0.14], [-0.062, -0.10]];
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keystonePts, L.wallD + 0.095, 0.012, { axis: 'z', cornerRadius: 0.008 }));
    const keystoneMesh = markNamedPart(makeMesh('arch_apex_keystone', keystoneGeo, matAccentStone));
    keystoneMesh.position.set(0, L.apexY + 0.04, 0);
    headerGroup.add(keystoneMesh);
    keystoneGeo.dispose();

    mountSurfaceDecal('keystone_heraldic_crest', keystoneMesh, matCrestDecal, [0.13, 0.13], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.005,
        offsetUV: [0, 0.018],
        parent: headerGroup
    });

    // 5. Crown Tier: Top Cornice (exact 2.000m flat X mating), Corbel Frieze & Coping Ridge
    const corniceMesh = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.096, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    headerGroup.add(corniceMesh);

    const copingMesh = markNamedPart(makeMesh(
        'wall_coping_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, 0.055, L.wallD + 0.024, 0.012, 1, L.smoothness)),
        matAccentStone
    ));
    copingMesh.position.set(0, L.wallH - 0.015, 0);
    headerGroup.add(copingMesh);

    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.04, 0.06], [0.04, 0.06], [0.028, -0.06], [-0.028, -0.06]], 0.064, 0.008, { axis: 'z' }));
    const corbelXs = [-0.82, -0.42, 0.0, 0.42, 0.82];
    for (const zSgn of [1, -1]) {
        const zTag = zSgn > 0 ? 'f' : 'b';
        for (let i = 0; i < corbelXs.length; i++) {
            const corbel = makeMesh(`cornice_corbel_${zTag}_${i + 1}`, corbelGeo, matAccentStone);
            corbel.position.set(corbelXs[i], L.spandrelTopY - 0.05, zSgn * (L.wallD * 0.5 + 0.022));
            headerGroup.add(corbel);
        }
    }
    corbelGeo.dispose();

    // 6. Anti-Tiling Ashlar Stone Relief Blocks (both front & back, strictly inboard of |x| <= 0.88)
    const ashlarSpecs = [
        [-0.78, L.dadoH + 0.34, 1], [0.76, L.dadoH + 0.62, 1],
        [-0.74, L.springY + 0.34, 1], [0.74, L.springY + 0.48, -1],
        [-0.78, L.dadoH + 0.52, -1], [0.76, L.dadoH + 0.28, -1]
    ];
    const ashlarGeo = makeRoundedBox(0.20, 0.11, 0.020, 0.006, 1, 2.4);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, azSgn] = ashlarSpecs[i];
        const aMesh = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        aMesh.position.set(ax, Math.min(ay, L.spandrelTopY - 0.18), azSgn * (L.wallD * 0.5 + 0.004));
        aMesh.rotation.z = (rand() - 0.5) * 0.035;
        animGroup.add(aMesh);
    }
    ashlarGeo.dispose();

    // 7. Structure Knob 1: Gothic Spandrel Tracery, Rose Medallions & Upper Lancet Iron Fanlight
    if (hasTracery) {
        const traceryY = Math.min(L.apexY + 0.28, L.spandrelTopY - 0.20);
        const rRose = Math.min(0.11, (L.spandrelTopY - L.apexY) * 0.24);
        const roseRingGeo = new THREE.TorusGeometry(rRose, 0.018, 6, lodSeg(14, 10));
        const lobeGeo = new THREE.TorusGeometry(rRose * 0.42, 0.011, 6, 10);

        for (const zSgn of [1, -1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            for (const sgn of [-1, 1]) {
                const sTag = sgn > 0 ? 'l' : 'r';
                const spX = sgn * (L.halfOpen * 0.72);
                const spY = L.apexY - 0.04;
                const ring = markNamedPart(makeMesh(`tracery_rosette_${sTag}_${zTag}`, roseRingGeo, matAccentStone));
                ring.position.set(spX, spY, zSgn * (L.spandrelD * 0.5 + 0.012));
                headerGroup.add(ring);

                for (let k = 0; k < 3; k++) {
                    const ang = (k / 3) * Math.PI * 2 + Math.PI * 0.5;
                    const lobe = makeMesh(`tracery_trefoil_${sTag}_${zTag}_${k + 1}`, lobeGeo, matTrim);
                    lobe.position.set(
                        spX + Math.cos(ang) * rRose * 0.44,
                        spY + Math.sin(ang) * rRose * 0.44,
                        zSgn * (L.spandrelD * 0.5 + 0.016)
                    );
                    headerGroup.add(lobe);
                }
            }
        }
        roseRingGeo.dispose();
        lobeGeo.dispose();

        // Carved Apex Pinnacle Finial rising above keystone
        const finialProf = [
            [0, 0], [0.055, 0], [0.044, 0.06], [0.062, 0.11], [0.028, 0.20], [0.010, 0.28], [0, 0.30]
        ];
        const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile(finialProf, 8));
        const finialMesh = markNamedPart(makeMesh('tracery_apex_finial', finialGeo, matAccentStone));
        finialMesh.position.set(0, Math.min(L.apexY + 0.14, traceryY - 0.04), 0);
        headerGroup.add(finialMesh);
        finialGeo.dispose();

        // Wrought-iron Gothic Lancet Fanlight Grille tucked inside upper arch peak (preserves walk clearance)
        const grilleY = L.apexY - L.archRise * 0.36;
        const barHalfW = Math.max(0.18, L.halfOpen * 0.52);
        const crossBar = markNamedPart(makeMesh(
            'iron_fanlight_transom',
            makeRoundedBox(barHalfW * 2.0, 0.024, 0.024, 0.005, 1, 2.4),
            matIron
        ));
        crossBar.position.set(0, grilleY, 0);
        headerGroup.add(crossBar);

        const spearGeo = makeLatheProfile([[0, 0], [0.011, 0], [0.011, 0.22], [0.022, 0.26], [0, 0.32]], 6);
        const spearXs = [-barHalfW * 0.55, 0, barHalfW * 0.55];
        for (let i = 0; i < spearXs.length; i++) {
            const sx = spearXs[i];
            const sScale = i === 1 ? 1.0 : 0.72;
            const spear = makeMesh(`iron_fanlight_spear_${i + 1}`, spearGeo, matIron);
            spear.position.set(sx, grilleY - 0.01, 0);
            spear.scale.set(1, sScale, 1);
            headerGroup.add(spear);
        }
        spearGeo.dispose();
    }

    // 8. Structure Knob 2: Wrought-Iron Gothic Wall Lanterns (Front Piers)
    if (hasWallLanterns) {
        const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.22, 0.022, 0.008, 1, 2.5));
        const bracketPts = [[0, 0, 0], [0, 0.05, 0.08], [0, 0.09, 0.17], [0, 0.04, 0.20]];
        const bracketGeo = makeTaperedTube(bracketPts, [0.016, 0.014, 0.012, 0.011], 10, 6);
        const capGeo = makeLatheProfile([[0, 0], [0.075, 0], [0.068, 0.03], [0.026, 0.085], [0.014, 0.11], [0, 0.12]], 6);
        const baseGeo = makeLatheProfile([[0, 0], [0.018, 0], [0.054, 0.032], [0.066, 0.055], [0, 0.055]], 6);
        const coreGeo = makeFaceted(new THREE.CylinderGeometry(0.044, 0.036, 0.12, 6));
        const strutGeo = makeRoundedBox(0.010, 0.13, 0.010, 0.002, 1, 2.4);

        const lanY = Math.min(L.springY + 0.14, L.spandrelTopY - 0.42);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lanX = sgn * (1.0 - L.sidePierW * 0.5);
            const wallFaceZ = L.wallD * 0.5;

            const plate = makeMesh(`lantern_plate_${tag}`, backplateGeo, matIron);
            plate.position.set(lanX, lanY, wallFaceZ + 0.008);

            const bracket = makeMesh(`lantern_bracket_${tag}`, bracketGeo, matIron);
            bracket.position.set(lanX, lanY + 0.03, wallFaceZ + 0.01);

            const lanZ = wallFaceZ + 0.205;
            const lanCap = markNamedPart(makeMesh(`lantern_cap_${tag}`, capGeo, matIron));
            lanCap.position.set(lanX, lanY + 0.01, lanZ);

            const lanCore = markNamedPart(makeMesh(`lantern_glow_${tag}`, coreGeo, matFlame, false));
            lanCore.position.set(lanX, lanY - 0.05, lanZ);

            const lanBase = makeMesh(`lantern_base_${tag}`, baseGeo, matBrass);
            lanBase.position.set(lanX, lanY - 0.165, lanZ);

            animGroup.add(plate, bracket, lanCap, lanCore, lanBase);

            for (let c = 0; c < 3; c++) {
                const ang = (c / 3) * Math.PI * 2;
                const strut = makeMesh(`lantern_rib_${tag}_${c + 1}`, strutGeo, matIron);
                strut.position.set(lanX + Math.cos(ang) * 0.052, lanY - 0.05, lanZ + Math.sin(ang) * 0.052);
                animGroup.add(strut);
            }
        }
        backplateGeo.dispose();
        bracketGeo.dispose();
        capGeo.dispose();
        baseGeo.dispose();
        coreGeo.dispose();
        strutGeo.dispose();
    }

    // 9. Modular 2m Snap Sockets & Pass-Through Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(pierLGroup, { name: 'col_arch_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierRGroup, { name: 'col_arch_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(headerGroup, { name: 'col_arch_header', type: 'box', parentNode: animGroup, layer: 'architecture' });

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