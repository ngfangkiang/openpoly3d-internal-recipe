// Asset: urban_wood_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2.0m modular urban cedar/timber privacy fence with concrete curb, steel shoes, lattice/batten top trim & solar post lanterns.
// Strict 2.000m flat-X mating faces, inset caps (|x| <= 0.996m), zero coplanar Z-fighting, 4-view urban detail.

export const meta = {
    id: 'urban_wood_fence',
    name: 'Urban Wood Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'urban_boundary', 'night_lantern'],
    sceneTags: ['urban', 'city', 'wood', 'fence', 'modular', 'boundary', 'cedar', 'privacy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cedar_urban', options: ['cedar_urban', 'charcoal_modern', 'weathered_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 1.9, min: 1.5, max: 2.3, step: 0.2 },
        picketCount: { type: 'number', group: 'structure', default: 11, min: 8, max: 14, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'lattice_cap', options: ['flat_cap', 'lattice_cap', 'privacy_batten'] },
        hasPostLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cedar Lattice Hero',
            values: { colorway: 'cedar_urban', accentColor: '', wallHeight: 1.9, picketCount: 11, topTrimStyle: 'lattice_cap', hasPostLanterns: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Weathered Bare',
            values: { colorway: 'weathered_pine', accentColor: '', wallHeight: 1.5, picketCount: 8, topTrimStyle: 'flat_cap', hasPostLanterns: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Privacy Cedar',
            values: { colorway: 'cedar_urban', accentColor: '', wallHeight: 2.3, picketCount: 14, topTrimStyle: 'lattice_cap', hasPostLanterns: true, nightMode: false }
        },
        night_or_state: {
            label: 'Charcoal Lantern Night',
            values: { colorway: 'charcoal_modern', accentColor: '#FF9E2C', wallHeight: 1.9, picketCount: 11, topTrimStyle: 'privacy_batten', hasPostLanterns: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Modern Batten Slate',
            values: { colorway: 'charcoal_modern', accentColor: '#00E5FF', wallHeight: 2.1, picketCount: 10, topTrimStyle: 'privacy_batten', hasPostLanterns: false, nightMode: false }
        }
    },
    relatedAssets: ['urban_wood_fence_gate', 'urban_wood_fence_corner', 'urban_metal_bollard', 'urban_street_planter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_urban', 'charcoal_modern', 'weathered_pine'], 'cedar_urban');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 1.5, 2.3, 1.9);
    const picketCount = clampInt(options.picketCount, 8, 14, 11);
    const topTrimStyle = pick(options.topTrimStyle, ['flat_cap', 'lattice_cap', 'privacy_batten'], 'lattice_cap');
    const hasPostLanterns = options.hasPostLanterns !== undefined ? Boolean(options.hasPostLanterns) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, picketCount, topTrimStyle, hasPostLanterns, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        cedar_urban: {
            woodMain: '#9C6B3F',
            woodDark: '#6E4726',
            curb: '#7A828E',
            iron: '#3A414A',
            brass: '#D4A24C',
            glass: '#D4EEFC',
            lantern: '#FF9E2C',
            signBg: '#2C343E',
            signInk: '#F4EDE1'
        },
        charcoal_modern: {
            woodMain: '#4A5059',
            woodDark: '#333840',
            curb: '#868E99',
            iron: '#262B32',
            brass: '#C99B4E',
            glass: '#D6F0FF',
            lantern: '#FF9E2C',
            signBg: '#1F242B',
            signInk: '#E8EEF5'
        },
        weathered_pine: {
            woodMain: '#A69072',
            woodDark: '#75634C',
            curb: '#7E858E',
            iron: '#454C54',
            brass: '#BFA05E',
            glass: '#DCEAF2',
            lantern: '#FFB347',
            signBg: '#3D3933',
            signInk: '#F5EFE4'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_urban;
    const lanternHex = resolveHex(accentColor, pal.lantern);

    const hasLattice = topTrimStyle === 'lattice_cap';
    const hasBattens = topTrimStyle === 'privacy_batten';
    const friezeH = hasLattice ? 0.28 : 0.0;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        curbH: 0.18,
        curbD: 0.22,
        postW: 0.13,
        postD: 0.14,
        postX: 1.0 - 0.13 * 0.5,
        innerSpan: 2.0 - 0.13 * 2,
        railD: 0.054,
        railH: 0.072,
        railZ: -0.024,
        picketD: 0.028,
        picketZ: 0.014,
        picketFrontZ: 0.028,
        capH: 0.044,
        capD: 0.112,
        friezeH,
        picketBotY: 0.18 + 0.028,
        picketTopY: wallHeight - 0.044 - friezeH,
        postTopY: wallHeight,
        lanternH: 0.145,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matWoodMain = makeMat('mat_fence_wood_main', 'wood_natural', {
        color: pal.woodMain,
        roughness: 0.74,
        metalness: 0.02,
        microTexture: true,
        microKind: 'wood',
        weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matWoodDark = makeMat('mat_fence_wood_dark', 'wood_natural', {
        color: pal.woodDark,
        roughness: 0.78,
        metalness: 0.02,
        microTexture: true,
        microKind: 'wood',
        weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matCurb = makeMat('mat_fence_curb', 'stone_mineral', {
        color: pal.curb,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_fence_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.86,
        microTexture: true,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_fence_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.25,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_fence_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.12,
        metalness: 0.15,
        transparent: true,
        opacity: 0.44,
        depthWrite: false
    });
    const matLantern = makeMat('mat_fence_lantern', 'emissive_core', {
        color: lanternHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: lanternHex,
        emissiveIntensity: nightMode ? 1.65 : 0.18,
        dayEmissive: lanternHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: lanternHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_fence_sign_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.signInk;
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LOT 04B', w * 0.5, h * 0.40, w - 64);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('CEDAR WALK · DIST. 2', w * 0.5, h * 0.74, w - 64);
    }, {
        width: 512,
        height: 256,
        transparent: false,
        roughness: 0.42,
        metalness: 0.12
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_urban;
        const lHex = rHex(applied.accentColor, p.lantern);
        if (matByName.mat_fence_wood_main) matByName.mat_fence_wood_main.color.set(p.woodMain);
        if (matByName.mat_fence_wood_dark) matByName.mat_fence_wood_dark.color.set(p.woodDark);
        if (matByName.mat_fence_curb) matByName.mat_fence_curb.color.set(p.curb);
        if (matByName.mat_fence_iron) matByName.mat_fence_iron.color.set(p.iron);
        if (matByName.mat_fence_brass) matByName.mat_fence_brass.color.set(p.brass);
        if (matByName.mat_fence_lantern) {
            matByName.mat_fence_lantern.color.set(lHex);
            setDayEmissive(matByName.mat_fence_lantern, lHex, 0.18);
            setNightEmissive(matByName.mat_fence_lantern, lHex, 1.65);
        }
    });

    // 1. Concrete Base Curb (flush 2.000m flat-X mating faces) + Urban Drainage Lip
    const curbGeo = makeRoundedBox(L.wallW, L.curbH, L.curbD, 0.012, { segments: 2, smoothness: 2.5, flatAxes: ['x'] });
    const curbMesh = markNamedPart(makeMesh('fence_concrete_curb', curbGeo, matCurb));
    curbMesh.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(curbMesh);
    curbGeo.dispose();

    const curbStepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpan - 0.04, 0.036, L.curbD + 0.022, 0.008, 1, 2.5));
    const curbStep = makeMesh('fence_curb_plinth_ledge', curbStepGeo, matCurb);
    curbStep.position.set(0, 0.022, 0);
    animGroup.add(curbStep);
    curbStepGeo.dispose();

    const drainSlotGeo = makeRoundedBox(0.14, 0.032, L.curbD + 0.016, 0.006, 1, 2.4);
    for (const dx of [-0.46, 0.46]) {
        const drain = makeMesh(`fence_curb_scupper_${dx < 0 ? 'r' : 'l'}`, drainSlotGeo, matIron);
        drain.position.set(dx, L.curbH - 0.036, 0);
        animGroup.add(drain);
    }
    drainSlotGeo.dispose();

    // 2. End Timber Posts (flush at x = ±1.000m above curbH, zero Y-overlap with curb on x = ±1.000m) + Inset Caps & Steel Base Shoes
    const postH = L.postTopY - L.curbH;
    const postGeo = makeRoundedBox(L.postW, postH, L.postD, 0.010, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] });
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW - 0.008, 0.095, L.postD + 0.026, 0.008, 1, 2.6));
    const capBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW - 0.008, 0.032, L.postD + 0.018, 0.008, 1, 2.5));
    const capPyrGeo = makeBeveledExtrude(
        [[-0.046, -0.046], [0.046, -0.046], [0.046, 0.046], [-0.046, 0.046]],
        0.024, 0.008, { axis: 'y', cornerRadius: 0.008 }
    );
    const boltGeo = new THREE.CylinderGeometry(0.009, 0.009, L.postD + 0.040, 6);
    boltGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const post = markNamedPart(makeMesh(`fence_post_${tag}`, postGeo, matWoodDark));
        post.position.set(px, L.curbH + postH * 0.5, 0);
        animGroup.add(post);

        const shoe = markNamedPart(makeMesh(`fence_post_shoe_${tag}`, shoeGeo, matIron));
        shoe.position.set(px, L.curbH + 0.028, 0);
        animGroup.add(shoe);

        for (const by of [L.curbH + 0.020, L.curbH + 0.056]) {
            const bolt = makeMesh(`fence_shoe_bolt_${tag}_${by > L.curbH + 0.04 ? 'top' : 'bot'}`, boltGeo, matBrass);
            bolt.position.set(px, by, 0);
            animGroup.add(bolt);
        }

        const capBase = markNamedPart(makeMesh(`fence_post_cap_${tag}`, capBaseGeo, matIron));
        capBase.position.set(px, L.postTopY + 0.010, 0);
        animGroup.add(capBase);

        if (hasPostLanterns) {
            const lanternY = L.postTopY + 0.024;
            const lBase = makeMesh(`fence_lantern_collar_${tag}`, makeRoundedBox(0.098, 0.022, 0.098, 0.006, 1, 2.5), matIron);
            lBase.position.set(px, lanternY + 0.010, 0);
            animGroup.add(lBase);

            const lGlass = makeMesh(`fence_lantern_glass_${tag}`, makeRoundedBox(0.078, 0.074, 0.078, 0.008, 1, 2.5), matGlass, false);
            lGlass.position.set(px, lanternY + 0.056, 0);
            animGroup.add(lGlass);

            const lCore = markNamedPart(makeMesh(`fence_lantern_core_${tag}`, makeRoundedBox(0.042, 0.048, 0.042, 0.010, 1, 2.4), matLantern, false));
            lCore.position.set(px, lanternY + 0.056, 0);
            animGroup.add(lCore);

            const lRoof = makeMesh(`fence_lantern_roof_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.112, 0.026, 0.112, 0.008, 1, 2.5)), matIron);
            lRoof.position.set(px, lanternY + 0.102, 0);
            animGroup.add(lRoof);

            const lFinial = makeMesh(`fence_lantern_solar_${tag}`, makeRoundedBox(0.068, 0.012, 0.068, 0.004, 1, 2.4), matBrass);
            lFinial.position.set(px, lanternY + 0.118, 0);
            animGroup.add(lFinial);
        } else {
            const capPyr = makeMesh(`fence_post_finial_${tag}`, capPyrGeo, matWoodDark);
            capPyr.position.set(px, L.postTopY + 0.026, 0);
            animGroup.add(capPyr);
        }
    }
    postGeo.dispose();
    shoeGeo.dispose();
    capBaseGeo.dispose();
    capPyrGeo.dispose();
    boltGeo.dispose();

    // 3. Horizontal Structural Rails (strictly spanning between posts, embedded 0.02m into inner post faces)
    const railSpanW = L.innerSpan + 0.04;
    const railBotY = L.picketBotY + 0.14;
    const railTopY = L.picketTopY - 0.14;
    const railMidY = (railBotY + railTopY) * 0.5;
    const railYs = [railBotY, railMidY, railTopY];
    const railGeo = makeRoundedBox(railSpanW, L.railH, L.railD, 0.008, 1, 2.5);
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, L.railH + 0.022, L.railD + 0.018, 0.006, 1, 2.6));

    for (let i = 0; i < railYs.length; i++) {
        const ry = railYs[i];
        const rName = i === 0 ? 'bot' : (i === 1 ? 'mid' : 'top');
        const rail = markNamedPart(makeMesh(`fence_rail_${rName}`, railGeo, matWoodDark));
        rail.position.set(0, ry, L.railZ);
        animGroup.add(rail);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const brk = makeMesh(`fence_rail_bracket_${rName}_${tag}`, bracketGeo, matIron);
            brk.position.set(sgn * (L.innerSpan * 0.5 - 0.016), ry, L.railZ);
            animGroup.add(brk);
        }
    }
    railGeo.dispose();
    bracketGeo.dispose();

    // Rear Diagonal Structural Brace (back_34 architectural polish)
    const braceRearZ = L.railZ - L.railD * 0.5 - 0.016;
    const rearBrace = markNamedPart(makeStrutBetween(
        'fence_rear_brace',
        [-L.innerSpan * 0.44, railBotY + 0.02, braceRearZ],
        [L.innerSpan * 0.44, railTopY - 0.02, braceRearZ],
        [0.022, 0.022],
        matWoodDark,
        { embed: 0.02, radialSeg: 6, parent: animGroup }
    ));
    rearBrace.userData.aoOccluder = false;

    // 4. Vertical Wooden Pickets / Privacy Slats (with subtle deterministic micro-tilt & depth rhythm)
    const picketGap = 0.012;
    const usableW = L.innerSpan - 0.036;
    const picketW = (usableW - picketGap * (picketCount - 1)) / picketCount;
    const picketH = L.picketTopY - L.picketBotY;
    const basePicketGeo = makeRoundedBox(picketW, picketH, L.picketD, 0.006, 1, 2.4);
    const nailGeo = new THREE.CylinderGeometry(0.0055, 0.0055, 0.012, 6);
    nailGeo.rotateX(Math.PI * 0.5);

    for (let i = 0; i < picketCount; i++) {
        const frac = picketCount === 1 ? 0.5 : i / (picketCount - 1);
        const px = -usableW * 0.5 + picketW * 0.5 + frac * (usableW - picketW);
        const depthJitter = (rand() - 0.5) * 0.004;
        const heightJitter = (rand() - 0.5) * 0.008;
        const tiltZ = (rand() - 0.5) * 0.016;
        const matBoard = (i % 3 === 1) ? matWoodDark : matWoodMain;

        const board = makeMesh(`fence_picket_${i + 1}`, basePicketGeo, matBoard);
        board.position.set(px, L.picketBotY + picketH * 0.5 + heightJitter, L.picketZ + depthJitter);
        board.rotation.z = tiltZ;
        if (i === Math.floor(picketCount * 0.5)) markNamedPart(board);
        animGroup.add(board);

        if (i % 2 === 0) {
            for (const ny of [railBotY, railTopY]) {
                const nail = makeMesh(`fence_nail_${i + 1}_${ny > railMidY ? 'top' : 'bot'}`, nailGeo, matIron, false);
                nail.position.set(px, ny, L.picketZ + L.picketD * 0.5 + depthJitter + 0.002);
                animGroup.add(nail);
            }
        }
    }
    basePicketGeo.dispose();
    nailGeo.dispose();

    // 5. Top Cap Rail & Style-Specific Architectural Frieze (lattice_cap / privacy_batten / flat_cap)
    const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpan + 0.036, L.capH, L.capD, 0.010, 2, 2.5));
    const topCap = markNamedPart(makeMesh('fence_top_cap_rail', topCapGeo, matWoodDark));
    topCap.position.set(0, L.wallH - L.capH * 0.5, 0);
    animGroup.add(topCap);
    topCapGeo.dispose();

    if (hasLattice) {
        const subCapGeo = makeRoundedBox(L.innerSpan + 0.036, 0.038, 0.088, 0.008, 1, 2.5);
        const subCap = markNamedPart(makeMesh('fence_lattice_sill', subCapGeo, matWoodDark));
        subCap.position.set(0, L.picketTopY + 0.016, 0);
        animGroup.add(subCap);
        subCapGeo.dispose();

        const latticeBotY = L.picketTopY + 0.028;
        const latticeTopY = L.wallH - L.capH - 0.006;
        const slatCount = 6;
        for (let i = 0; i < slatCount; i++) {
            const u0 = -L.innerSpan * 0.44 + (i / (slatCount - 1)) * (L.innerSpan * 0.72);
            const u1 = u0 + 0.24;
            makeStrutBetween(
                `fence_lattice_diag_a_${i + 1}`,
                [u0, latticeBotY, 0.009],
                [u1, latticeTopY, 0.009],
                [0.011, 0.011],
                matWoodMain,
                { embed: 0.012, radialSeg: 4, parent: animGroup }
            );
            makeStrutBetween(
                `fence_lattice_diag_b_${i + 1}`,
                [u1, latticeBotY, -0.009],
                [u0, latticeTopY, -0.009],
                [0.011, 0.011],
                matWoodDark,
                { embed: 0.012, radialSeg: 4, parent: animGroup }
            );
        }
    } else if (hasBattens) {
        const battenH = picketH - 0.04;
        const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, battenH, 0.018, 0.005, 1, 2.4));
        const battenXs = [-0.62, -0.31, 0.0, 0.31, 0.62];
        for (let i = 0; i < battenXs.length; i++) {
            const batten = makeMesh(`fence_privacy_batten_${i + 1}`, battenGeo, matIron);
            batten.position.set(battenXs[i], L.picketBotY + picketH * 0.5, L.picketFrontZ + 0.007);
            animGroup.add(batten);
        }
        battenGeo.dispose();

        const midStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpan + 0.02, 0.032, 0.022, 0.006, 1, 2.5));
        const midStrip = markNamedPart(makeMesh('fence_modern_reveal_strip', midStripGeo, matBrass));
        midStrip.position.set(0, L.picketTopY - 0.10, L.picketFrontZ + 0.010);
        animGroup.add(midStrip);
        midStripGeo.dispose();
    }

    // 6. Asymmetric Urban Address Plaque (Hero Storytelling Focal Point on Front-Left)
    const plaqueW = 0.34;
    const plaqueH = 0.17;
    const plaqueD = 0.024;
    const plaquePlate = markNamedPart(makeMesh(
        'fence_address_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.006, 1, 2.5)),
        matIron
    ));
    plaquePlate.position.set(-0.46, L.picketBotY + picketH * 0.66, L.picketFrontZ + plaqueD * 0.5 + 0.006);
    animGroup.add(plaquePlate);

    mountSurfaceDecal('fence_address_decal', plaquePlate, matSignDecal, [plaqueW * 0.90, plaqueH * 0.88], {
        face: '+z',
        shape: 'rect',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // 7. Modular Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0.42, L.picketBotY + picketH * 0.62, L.picketFrontZ + 0.008], [0, 0, 0], { accepts: ['prop_small'] });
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