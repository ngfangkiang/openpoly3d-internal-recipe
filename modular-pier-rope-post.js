// Asset: modular_pier_rope_post | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2m grid-locked nautical pier bollard & sagging hemp rope barrier with optional harbor lantern and dock gear.

export const meta = {
    id: 'modular_pier_rope_post',
    name: 'Modular Pier Rope Post',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'pier_barrier', 'mooring_post'],
    sceneTags: ['pier', 'harbor', 'dock', 'rope', 'bollard', 'fence', 'modular', 'nautical'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_harbor', options: ['weathered_harbor', 'coastal_cedar', 'tarred_wharf'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        postHeight: { type: 'number', group: 'proportion', default: 1.15, min: 0.95, max: 1.45, step: 0.1 },
        ropeTiers: { type: 'select', group: 'structure', default: 'double', options: ['single', 'double'] },
        capStyle: { type: 'select', group: 'structure', default: 'harbor_lantern', options: ['harbor_lantern', 'brass_dome', 'chamfer_wood'] },
        hasDockGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Harbor Lantern Pier',
            values: { colorway: 'weathered_harbor', accentColor: '', postHeight: 1.15, ropeTiers: 'double', capStyle: 'harbor_lantern', hasDockGear: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Rope Post',
            values: { colorway: 'weathered_harbor', accentColor: '', postHeight: 0.95, ropeTiers: 'single', capStyle: 'chamfer_wood', hasDockGear: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Wharf Bollard Bay',
            values: { colorway: 'coastal_cedar', accentColor: '', postHeight: 1.45, ropeTiers: 'double', capStyle: 'harbor_lantern', hasDockGear: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Harbor Beacon',
            values: { colorway: 'tarred_wharf', accentColor: '#FF9E2C', postHeight: 1.25, ropeTiers: 'double', capStyle: 'harbor_lantern', hasDockGear: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Brass Dome Mooring',
            values: { colorway: 'coastal_cedar', accentColor: '#D4A24C', postHeight: 1.05, ropeTiers: 'single', capStyle: 'brass_dome', hasDockGear: true, nightMode: false }
        }
    },
    relatedAssets: ['modular_pier_plank_deck', 'modular_pier_mooring_cleat', 'harbor_wood_lantern_post', 'coastal_dock_crate_stack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, wrapRibbonOnSurface,
        makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_harbor', 'coastal_cedar', 'tarred_wharf'], 'weathered_harbor');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const postHeight = clamp(options.postHeight, 0.95, 1.45, 1.15);
    const ropeTiers = pick(options.ropeTiers, ['single', 'double'], 'double');
    const capStyle = pick(options.capStyle, ['harbor_lantern', 'brass_dome', 'chamfer_wood'], 'harbor_lantern');
    const hasDockGear = options.hasDockGear !== undefined ? Boolean(options.hasDockGear) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, postHeight, ropeTiers, capStyle, hasDockGear, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        weathered_harbor: { wood: '#8E6D4B', darkWood: '#5F452D', rope: '#D4BE92', iron: '#38404A', brass: '#D4A24C', glass: '#9EDAF4', flame: '#FF9E2C' },
        coastal_cedar: { wood: '#A86E42', darkWood: '#6E4224', rope: '#DFC99B', iron: '#3E444E', brass: '#DCA950', glass: '#A7E1F7', flame: '#FFB347' },
        tarred_wharf: { wood: '#5A4A3D', darkWood: '#3A2F27', rope: '#C2AD84', iron: '#2C323B', brass: '#C69542', glass: '#8CCBE8', flame: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_harbor;
    const flameHex = resolveHex(accentColor, pal.flame);
    const smoothVal = roleProfile.smoothness || 2.4;

    const L = strictLayout({
        bayW: 2.0,
        subH: 0.095,
        subD: 0.44,
        plankH: 0.052,
        plankD: 0.405,
        deckTopY: 0.147,
        kickH: 0.088,
        kickD: 0.082,
        kickY: 0.245,
        postX: 0.78,
        postH: postHeight,
        rPost: 0.105,
        rPlinth: 0.142,
        plinthH: 0.10,
        rBand: 0.114,
        bandH: 0.058,
        rRope: 0.032,
        rEye: 0.034,
        lanternH: 0.30,
        totalH: postHeight + (capStyle === 'harbor_lantern' ? 0.34 : 0.12)
    });

    const matWood = makeMat('mat_pier_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.totalH]
    });
    const matDarkWood = makeMat('mat_pier_timber_dark', 'wood_natural', {
        color: pal.darkWood, roughness: 0.72, metalness: 0.03,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.totalH]
    });
    const matRope = makeMat('mat_pier_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.88, metalness: 0.0,
        microTexture: true, microKind: 'woven_basket', aoYRange: [0, L.totalH]
    });
    const matIron = makeMat('mat_pier_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.86,
        microTexture: true, microKind: 'metal', aoYRange: [0, L.totalH]
    });
    const matBrass = makeMat('mat_pier_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90,
        aoYRange: [0, L.totalH]
    });
    const matGlass = makeMat('mat_pier_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.15,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matFlame = makeMat('mat_pier_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.25,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matBerthDecal = makeCanvasDecal('mat_berth_plaque_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#242A32';
        ctx2d.fillRect(10, 10, w - 20, h - 20);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#F5E7C8';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PIER 04', w * 0.5, h * 0.42, w - 56);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('MOORING BAY', w * 0.5, h * 0.72, w - 64);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_harbor;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_pier_wood) matByName.mat_pier_wood.color.set(p.wood);
        if (matByName.mat_pier_timber_dark) matByName.mat_pier_timber_dark.color.set(p.darkWood);
        if (matByName.mat_pier_rope) matByName.mat_pier_rope.color.set(p.rope);
        if (matByName.mat_pier_iron) matByName.mat_pier_iron.color.set(p.iron);
        if (matByName.mat_pier_brass) matByName.mat_pier_brass.color.set(p.brass);
        if (matByName.mat_pier_glass) matByName.mat_pier_glass.color.set(p.glass);
        if (matByName.mat_pier_flame) {
            matByName.mat_pier_flame.color.set(f);
            setDayEmissive(matByName.mat_pier_flame, f, 0.25);
            setNightEmissive(matByName.mat_pier_flame, f, 1.65);
        }
    });

    // 1. Primary 2.000m Grid-Locked Sub-Beam & Continuous Kick Rail (flatAxes: ['x'])
    const subBeam = markNamedPart(makeMesh(
        'pier_sub_beam',
        makeRoundedBox(L.bayW, L.subH, L.subD, 0.014, { segments: 2, smoothness: smoothVal, flatAxes: ['x'] }),
        matDarkWood
    ));
    subBeam.position.set(0, L.subH * 0.5, 0);
    animGroup.add(subBeam);

    const kickRail = markNamedPart(makeMesh(
        'pier_kick_rail',
        makeRoundedBox(L.bayW, L.kickH, L.kickD, 0.012, { segments: 2, smoothness: smoothVal, flatAxes: ['x'] }),
        matDarkWood
    ));
    kickRail.position.set(0, L.kickY, 0);
    animGroup.add(kickRail);

    // 2. Five Weathered Timber Deck Planks (strictly inset within x in [-0.992, +0.992])
    const plankCount = 5;
    const plankW = 0.376;
    const plankSpan = 1.96;
    for (let i = 0; i < plankCount; i++) {
        const px = -plankSpan * 0.5 + (i + 0.5) * (plankSpan / plankCount);
        const hJitter = (rand() - 0.5) * 0.004;
        const plank = makeMesh(
            `pier_deck_plank_${i + 1}`,
            makeRoundedBox(plankW, L.plankH + hJitter, L.plankD, 0.010, { segments: 2, smoothness: smoothVal }),
            i % 2 === 0 ? matWood : matDarkWood
        );
        plank.position.set(px, L.subH + (L.plankH + hJitter) * 0.5 - 0.004, 0);
        plank.rotation.z = (rand() - 0.5) * 0.018;
        animGroup.add(plank);
    }

    // Carriage bolts anchoring deck planks
    const boltGeo = makeFaceted(new THREE.CylinderGeometry(0.016, 0.018, 0.016, 6));
    const boltXs = [-0.54, -0.18, 0.18, 0.54];
    for (let i = 0; i < boltXs.length; i++) {
        for (const [zi, zs] of [[1, 0.145], [2, -0.145]]) {
            const bolt = makeMesh(`deck_bolt_${i + 1}_${zi}`, boltGeo, matIron);
            bolt.position.set(boltXs[i], L.deckTopY + 0.004, zs);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 3. Twin Harbor Bollard Timber Posts, Iron Plinth Collars, Bands & Rivets
    const postBodyH = L.postH - L.deckTopY + 0.025;
    const postProfile = [
        [0, 0],
        [L.rPost * 1.08, 0],
        [L.rPost * 1.06, postBodyH * 0.14],
        [L.rPost * 0.99, postBodyH * 0.52],
        [L.rPost * 0.95, postBodyH * 0.88],
        [L.rPost * 0.88, postBodyH],
        [0, postBodyH]
    ];
    const postGeo = makeLatheProfile(postProfile, lodSeg(14, 10));

    const plinthProfile = [
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth * 0.96, L.plinthH * 0.45],
        [L.rPost * 1.14, L.plinthH * 0.88],
        [L.rPost * 1.02, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile(plinthProfile, lodSeg(12, 8)));

    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBand, 0],
        [L.rBand * 1.03, L.bandH * 0.5],
        [L.rBand, L.bandH],
        [0, L.bandH]
    ], lodSeg(14, 10)));

    const rivetGeo = new THREE.SphereGeometry(0.012, 6, 5);
    const woodCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPost * 1.02, 0],
        [L.rPost * 1.04, 0.024],
        [L.rPost * 0.72, 0.072],
        [0, 0.088]
    ], lodSeg(12, 8)));

    const brassDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPost * 1.06, 0],
        [L.rPost * 1.10, 0.022],
        [L.rPost * 0.96, 0.056],
        [L.rPost * 0.64, 0.095],
        [L.rPost * 0.24, 0.118],
        [0, 0.124]
    ], lodSeg(16, 10)));

    const topBandY = L.postH - 0.14;
    const botBandY = L.deckTopY + L.plinthH + 0.18;
    const postMeshes = {};

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const postMesh = markNamedPart(makeMesh(`pier_post_${tag}`, postGeo, matWood));
        postMesh.position.set(px, L.deckTopY - 0.025, 0);
        postMesh.rotation.y = rand() * Math.PI * 0.5;
        animGroup.add(postMesh);
        postMeshes[tag] = postMesh;

        const plinth = makeMesh(`post_plinth_${tag}`, plinthGeo, matIron);
        plinth.position.set(px, L.deckTopY - 0.012, 0);
        animGroup.add(plinth);

        for (const [bi, by] of [[1, topBandY], [2, botBandY]]) {
            const band = makeMesh(`post_band_${tag}_${bi}`, bandGeo, matIron);
            band.position.set(px, by, 0);
            animGroup.add(band);

            for (const [ri, rz] of [[1, L.rBand + 0.002], [2, -(L.rBand + 0.002)]]) {
                const rivet = makeMesh(`post_rivet_${tag}_${bi}_${ri}`, rivetGeo, matBrass);
                rivet.position.set(px, by + L.bandH * 0.5, rz);
                animGroup.add(rivet);
            }
        }

        // Post Caps: hero left post gets Harbor Lantern when capStyle === 'harbor_lantern'
        if (capStyle === 'harbor_lantern' && sgn < 0) {
            const lBase = makeMesh('lantern_base_collar', makeLatheProfile([
                [0, 0], [0.116, 0], [0.120, 0.024], [0.095, 0.048], [0, 0.048]
            ], lodSeg(12, 8)), matBrass);
            lBase.position.set(px, L.postH - 0.008, 0);
            animGroup.add(lBase);

            const glassH = 0.145;
            const glassY = L.postH + 0.036;
            const lGlass = markNamedPart(makeMesh('lantern_glass_globe', makeLatheProfile([
                [0, 0], [0.068, 0], [0.082, glassH * 0.45], [0.074, glassH * 0.85], [0.064, glassH], [0, glassH]
            ], lodSeg(14, 10)), matGlass, false));
            lGlass.position.set(px, glassY, 0);
            animGroup.add(lGlass);

            const wick = markNamedPart(makeMesh('lantern_flame_core', makeFaceted(new THREE.OctahedronGeometry(0.034, 0)), matFlame, false));
            wick.position.set(px, glassY + glassH * 0.48, 0);
            wick.scale.set(0.85, 1.35, 0.85);
            animGroup.add(wick);

            for (let ci = 0; ci < 4; ci++) {
                const ang = ci * Math.PI * 0.5 + Math.PI * 0.25;
                const pA = [px + Math.cos(ang) * 0.086, glassY - 0.008, Math.sin(ang) * 0.086];
                const pB = [px + Math.cos(ang) * 0.082, glassY + glassH + 0.012, Math.sin(ang) * 0.082];
                makeStrutBetween(`lantern_cage_strut_${ci + 1}`, pA, pB, 0.008, matIron, { embed: 0.008, radialSeg: 6, parent: animGroup });
            }

            const lHood = markNamedPart(makeMesh('lantern_brass_hood', bakeConvexEdgeHighlight(makeLatheProfile([
                [0, 0], [0.128, 0], [0.132, 0.018], [0.088, 0.056], [0.038, 0.088], [0.022, 0.112], [0, 0.118]
            ], lodSeg(14, 10))), matBrass));
            lHood.position.set(px, glassY + glassH - 0.004, 0);
            animGroup.add(lHood);

            const bailGeo = new THREE.TorusGeometry(0.026, 0.006, 6, 12);
            const bail = makeMesh('lantern_top_ring', bailGeo, matIron);
            bail.position.set(px, glassY + glassH + 0.125, 0);
            animGroup.add(bail);
            bailGeo.dispose();
        } else if (capStyle === 'brass_dome' || (capStyle === 'harbor_lantern' && sgn > 0)) {
            const dome = markNamedPart(makeMesh(`post_cap_${tag}`, brassDomeGeo, matBrass));
            dome.position.set(px, L.postH - 0.008, 0);
            animGroup.add(dome);
        } else {
            const wCap = markNamedPart(makeMesh(`post_cap_${tag}`, woodCapGeo, matDarkWood));
            wCap.position.set(px, L.postH - 0.008, 0);
            animGroup.add(wCap);
        }
    }

    postGeo.dispose();
    plinthGeo.dispose();
    bandGeo.dispose();
    rivetGeo.dispose();
    woodCapGeo.dispose();
    brassDomeGeo.dispose();

    // 4. Sagging Catenary Hemp Rope(s), Iron Eye-Bolts & Spiral Post Lashings
    const tierConfigs = ropeTiers === 'double'
        ? [{ idx: 1, y: topBandY + L.bandH * 0.5, sag: 0.24 }, { idx: 2, y: botBandY + L.bandH * 0.5, sag: 0.16 }]
        : [{ idx: 1, y: topBandY + L.bandH * 0.5, sag: 0.26 }];

    const eyeRingGeo = new THREE.TorusGeometry(L.rEye, 0.010, 6, 12);
    const wrapGeo = wrapRibbonOnSurface(L.rPost + 0.004, -0.042, 0.042, {
        turns: 2.2, samples: 28, thickness: 0.016, width: 0.020, embed: 0.003, profile: 'round'
    });

    for (const tier of tierConfigs) {
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const innerX = sgn * (L.postX - L.rBand - 0.012);
            const eye = makeMesh(`rope_eye_${tag}_${tier.idx}`, eyeRingGeo, matIron);
            eye.position.set(innerX, tier.y, 0);
            eye.rotation.y = Math.PI * 0.5;
            animGroup.add(eye);

            const wrap = makeMesh(`rope_wrap_${tag}_${tier.idx}`, wrapGeo, matRope);
            wrap.position.set(sgn * L.postX, tier.y - 0.072, 0);
            animGroup.add(wrap);
        }

        const xSpan = L.postX - L.rBand - 0.010;
        const pts = [];
        const samples = 11;
        for (let i = 0; i <= samples; i++) {
            const u = i / samples;
            const t = u * 2 - 1;
            const rx = t * xSpan;
            const ry = tier.y - tier.sag * (1 - t * t);
            const rz = Math.sin(u * Math.PI) * 0.014;
            pts.push([rx, ry, rz]);
        }
        const ropeGeo = makeTaperedTube(pts, L.rRope, lodSeg(22, 14), lodSeg(10, 7), { profile: 'round', capEnds: true });
        const ropeMesh = markNamedPart(makeMesh(`pier_rope_catenary_${tier.idx}`, ropeGeo, matRope));
        animGroup.add(ropeMesh);
        ropeGeo.dispose();
    }
    eyeRingGeo.dispose();
    wrapGeo.dispose();

    // 5. Optional Nautical Dock Gear (Coiled Mooring Rope, Cast-Iron Horn Cleat & Berth Plaque Decal)
    if (hasDockGear) {
        // Coiled rope resting on deck planks (right-of-center)
        const coilX = 0.34;
        const coilZ = -0.02;
        for (let ci = 0; ci < 3; ci++) {
            const rLoop = 0.115 - ci * 0.016;
            const loopGeo = new THREE.TorusGeometry(rLoop, 0.022, 7, lodSeg(18, 12));
            const loop = makeMesh(`dock_rope_coil_${ci + 1}`, loopGeo, matRope);
            loop.rotation.x = Math.PI * 0.5;
            loop.position.set(coilX + (ci === 2 ? 0.008 : 0), L.deckTopY + 0.018 + ci * 0.032, coilZ);
            animGroup.add(loop);
            loopGeo.dispose();
        }
        const tailGeo = makeTaperedTube(
            [[coilX - 0.08, L.deckTopY + 0.020, coilZ + 0.07], [coilX - 0.16, L.deckTopY + 0.018, coilZ + 0.12], [coilX - 0.24, L.deckTopY + 0.016, coilZ + 0.10]],
            [0.021, 0.019, 0.015], 10, 7, { capEnds: true }
        );
        animGroup.add(makeMesh('dock_rope_tail', tailGeo, matRope));
        tailGeo.dispose();

        // Cast-iron mooring horn cleat (left-of-center on front deck)
        const cleatX = -0.34;
        const cleatZ = 0.08;
        const cleatBase = markNamedPart(makeMesh('dock_cleat_base', bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.028, 0.068, 0.008, 1, 2.5)), matIron));
        cleatBase.position.set(cleatX, L.deckTopY + 0.010, cleatZ);
        animGroup.add(cleatBase);

        const cleatNeck = makeMesh('dock_cleat_neck', makeRoundedBox(0.088, 0.044, 0.038, 0.008, 1, 2.5), matIron);
        cleatNeck.position.set(cleatX, L.deckTopY + 0.040, cleatZ);
        animGroup.add(cleatNeck);

        const hornGeo = makeTaperedTube(
            [[cleatX - 0.135, L.deckTopY + 0.076, cleatZ], [cleatX - 0.055, L.deckTopY + 0.064, cleatZ], [cleatX + 0.055, L.deckTopY + 0.064, cleatZ], [cleatX + 0.135, L.deckTopY + 0.076, cleatZ]],
            [0.012, 0.022, 0.022, 0.012], 14, 8, { capEnds: true }
        );
        animGroup.add(makeMesh('dock_cleat_horns', hornGeo, matIron));
        hornGeo.dispose();

        // Harbor Berth Number Plaque + 512px Canvas Decal on right post front face
        const plaque = markNamedPart(makeMesh('dock_berth_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.17, 0.095, 0.022, 0.006, 1, 2.5)), matBrass));
        plaque.position.set(L.postX, L.postH - 0.34, L.rPost + 0.008);
        animGroup.add(plaque);
        mountSurfaceDecal('decal_berth_plate', plaque, matBerthDecal, [0.152, 0.078], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // 6. Standard 2m Modular Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [L.postX, L.postH + 0.11, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_pier_fence_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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