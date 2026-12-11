// Asset: mine_shaft_timber_frame | Pack: cave_mining | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m grid-locked passable mine shaft timber shoring portal with stone plinths, iron gussets, roof lagging, hazard plaque, and caged miner lantern.

export const meta = {
    id: 'mine_shaft_timber_frame',
    name: 'Mine Shaft Timber Frame',
    pack: 'cave_mining',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tunnel_arch_passable', 'lantern_hook', 'tiling_wall'],
    sceneTags: ['mine', 'cave', 'timber', 'frame', 'tunnel', 'modular', 'mining', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_pine', options: ['weathered_pine', 'charred_coal', 'deep_cedar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        frameHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        beamThickness: { type: 'number', group: 'proportion', default: 0.24, min: 0.20, max: 0.30, step: 0.02 },
        braceStyle: { type: 'select', group: 'structure', default: 'knee_braced', options: ['simple_post', 'knee_braced', 'reinforced_lagging'] },
        hasMineLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Braced Mine Portal',
            values: { colorway: 'weathered_pine', accentColor: '', frameHeight: 3.0, beamThickness: 0.24, braceStyle: 'knee_braced', hasMineLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Timber Set',
            values: { colorway: 'weathered_pine', accentColor: '', frameHeight: 2.6, beamThickness: 0.20, braceStyle: 'simple_post', hasMineLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Lagged Shaft',
            values: { colorway: 'deep_cedar', accentColor: '', frameHeight: 3.4, beamThickness: 0.30, braceStyle: 'reinforced_lagging', hasMineLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Coal Shaft Night Shift',
            values: { colorway: 'charred_coal', accentColor: '#FF9E2C', frameHeight: 3.0, beamThickness: 0.24, braceStyle: 'reinforced_lagging', hasMineLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Tall Cedar Drift Frame',
            values: { colorway: 'deep_cedar', accentColor: '#00E5FF', frameHeight: 3.2, beamThickness: 0.26, braceStyle: 'knee_braced', hasMineLantern: false, nightMode: false }
        }
    },
    relatedAssets: ['mine_cart_ore_wagon', 'mine_rail_straight_6m', 'mining_lantern_post', 'cave_ore_vein_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_pine', 'charred_coal', 'deep_cedar'], 'weathered_pine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const frameHeight = clamp(options.frameHeight, 2.6, 3.4, 3.0);
    const beamThickness = clamp(options.beamThickness, 0.20, 0.30, 0.24);
    const braceStyle = pick(options.braceStyle, ['simple_post', 'knee_braced', 'reinforced_lagging'], 'knee_braced');
    const hasMineLantern = options.hasMineLantern !== undefined ? Boolean(options.hasMineLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, frameHeight, beamThickness, braceStyle, hasMineLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        weathered_pine: { wood: '#9C6B3F', darkWood: '#6E4726', stone: '#757D89', iron: '#3A414A', brass: '#D4A24C', flame: '#FF9E2C' },
        charred_coal: { wood: '#5E493A', darkWood: '#3D3028', stone: '#525964', iron: '#2B3038', brass: '#C4903D', flame: '#FF9E2C' },
        deep_cedar: { wood: '#874D32', darkWood: '#593120', stone: '#6D737C', iron: '#363C44', brass: '#DCAA52', flame: '#FFAE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_pine;
    const flameHex = resolveHex(accentColor, pal.flame);

    const hasBraces = braceStyle === 'knee_braced' || braceStyle === 'reinforced_lagging';
    const hasLagging = braceStyle === 'reinforced_lagging';

    const L = strictLayout({
        frameW: 2.0,
        frameH: frameHeight,
        beamT: beamThickness,
        plinthH: 0.28,
        plinthW: Math.min(beamThickness + 0.08, 0.38),
        plinthD: beamThickness + 0.09,
        capH: beamThickness + 0.03,
        capD: beamThickness + 0.05,
        laggingH: 0.065,
        postCenterX: 1.0 - beamThickness * 0.5,
        innerHalfW: 1.0 - beamThickness,
        postBotY: 0.28,
        postTopY: frameHeight - (beamThickness + 0.03) - 0.065,
        capCenterY: frameHeight - (beamThickness + 0.03) * 0.5 - 0.065,
        sleeperH: 0.055,
        sleeperD: 0.16,
        lanternY: Math.min(frameHeight - 0.92, 2.12),
        signY: Math.min(frameHeight * 0.56, 1.68),
        rBolt: 0.018,
        rLantern: 0.072,
        rPeg: 0.016
    });

    const matTimber = makeMat('mat_timber_main', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02,
        microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.frameH]
    });
    const matDarkWood = makeMat('mat_timber_trim', 'wood_natural', {
        color: pal.darkWood, roughness: 0.80, metalness: 0.02,
        microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.frameH]
    });
    const matStone = makeMat('mat_stone_plinth', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.frameH]
    });
    const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#D8F2FF', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.38, depthWrite: false
    });
    const matFlame = makeMat('mat_lantern_core', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.04,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.85 : 0.42,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.42,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_shaft_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#E5B22A';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#26292E';
        const stripeW = 24;
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx + stripeW, 0);
            ctx.lineTo(sx + stripeW - 22, 28);
            ctx.lineTo(sx - 22, 28);
            ctx.closePath();
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(sx, h - 28);
            ctx.lineTo(sx + stripeW, h - 28);
            ctx.lineTo(sx + stripeW - 22, h);
            ctx.lineTo(sx - 22, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#20242A';
        ctx.fillRect(12, 34, w - 24, h - 68);
        ctx.strokeStyle = '#E5B22A';
        ctx.lineWidth = 4;
        ctx.strokeRect(18, 40, w - 36, h - 80);
        ctx.fillStyle = '#FFF3D1';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SHAFT 04', w * 0.5, h * 0.44, w - 48);
        ctx.fillStyle = '#E5B22A';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('CAUTION · LOW CLEAR', w * 0.5, h * 0.66, w - 48);
    }, { width: 256, height: 192, roughness: 0.46, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_pine;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_timber_main) matByName.mat_timber_main.color.set(p.wood);
        if (matByName.mat_timber_trim) matByName.mat_timber_trim.color.set(p.darkWood);
        if (matByName.mat_stone_plinth) matByName.mat_stone_plinth.color.set(p.stone);
        if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
        if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(f);
            setDayEmissive(matByName.mat_lantern_core, f, 0.42);
            setNightEmissive(matByName.mat_lantern_core, f, 1.85);
        }
    });

    const postH = L.postTopY - L.postBotY;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamT, postH, L.beamT, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }));
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018, 2, 2.4));
    const shoeW = Math.min(L.beamT + 0.032, 0.34);
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(shoeW, 0.15, L.beamT + 0.036, 0.012, 1, 2.6));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.022, 6);
    boltGeo.rotateX(Math.PI * 0.5);

    const postMeshes = {};
    const plinthMeshes = {};

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const post = markNamedPart(makeMesh(`timber_post_${tag}`, postGeo, matTimber));
        post.position.set(sgn * L.postCenterX, L.postBotY + postH * 0.5, 0);
        animGroup.add(post);
        postMeshes[tag] = post;

        const plinthX = sgn * (0.996 - L.plinthW * 0.5);
        const plinth = markNamedPart(makeMesh(`stone_plinth_${tag}`, plinthGeo, matStone));
        plinth.position.set(plinthX, L.plinthH * 0.5, 0);
        animGroup.add(plinth);
        plinthMeshes[tag] = plinth;

        const shoeX = sgn * (0.995 - shoeW * 0.5);
        const shoe = markNamedPart(makeMesh(`iron_base_shoe_${tag}`, shoeGeo, matIron));
        shoe.position.set(shoeX, L.postBotY + 0.068, 0);
        animGroup.add(shoe);

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const bolt = makeMesh(`base_bolt_${tag}_${zTag}`, boltGeo, matIron);
            bolt.position.set(shoeX, L.postBotY + 0.075, zSgn * (L.beamT * 0.5 + 0.020));
            animGroup.add(bolt);
        }
    }
    postGeo.dispose();
    plinthGeo.dispose();
    shoeGeo.dispose();

    const capBeam = markNamedPart(makeMesh(
        'timber_cap_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.frameW, L.capH, L.capD, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['x'] })),
        matTimber
    ));
    capBeam.position.set(0, L.capCenterY, 0);
    animGroup.add(capBeam);

    const stringerW = 1.988;
    const stringerGeo = makeRoundedBox(stringerW, 0.042, 0.072, 0.008, 1, 2.5);
    for (const [si, sz] of [[1, -(L.capD * 0.5 - 0.055)], [2, L.capD * 0.5 - 0.055]]) {
        const str = makeMesh(`crown_stringer_${si}`, stringerGeo, matDarkWood);
        str.position.set(0, L.capCenterY + L.capH * 0.5 + 0.014, sz);
        animGroup.add(str);
    }
    stringerGeo.dispose();

    const roofPlankCount = hasLagging ? 5 : 3;
    const roofPlankW = 0.24;
    const roofPlankD = L.capD + 0.16;
    const roofPlankGeo = makeRoundedBox(roofPlankW, L.laggingH, roofPlankD, 0.010, 1, 2.4);
    for (let i = 0; i < roofPlankCount; i++) {
        const u = roofPlankCount === 1 ? 0 : (i / (roofPlankCount - 1)) * 2 - 1;
        const px = u * 0.78;
        const plank = makeMesh(`roof_lagging_plank_${i + 1}`, roofPlankGeo, matDarkWood);
        plank.position.set(px, L.frameH - L.laggingH * 0.5, (i % 2 === 0 ? 0.012 : -0.012));
        plank.rotation.y = (i % 2 === 0 ? 1 : -1) * 0.025;
        animGroup.add(plank);
    }
    roofPlankGeo.dispose();

    const sleeperW = (L.innerHalfW + 0.06) * 2;
    const floorSleeper = markNamedPart(makeMesh(
        'floor_timber_sleeper',
        makeRoundedBox(sleeperW, L.sleeperH, L.sleeperD, 0.010, 1, 2.5),
        matDarkWood
    ));
    floorSleeper.position.set(0, L.sleeperH * 0.5, 0);
    animGroup.add(floorSleeper);

    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.028, L.sleeperD + 0.04, 0.006, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cleat = makeMesh(`rail_gauge_cleat_${tag}`, cleatGeo, matIron);
        cleat.position.set(sgn * 0.42, L.sleeperH + 0.008, 0);
        animGroup.add(cleat);
    }
    cleatGeo.dispose();

    const cornerBracketPts = [
        [0, 0], [0.24, 0], [0.24, -0.08], [0.09, -0.08], [0.09, -0.26], [0, -0.26]
    ];
    const cornerBracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cornerBracketPts, 0.024, 0.005, { axis: 'z', cornerRadius: 0.008 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const bracket = makeMesh(`corner_gusset_${tag}_${zTag}`, cornerBracketGeo, matIron);
            bracket.position.set(sgn * (L.innerHalfW + 0.02), L.postTopY + 0.05, zSgn * (L.capD * 0.5 + 0.012));
            if (sgn > 0) bracket.rotation.y = Math.PI;
            animGroup.add(bracket);
        }
    }
    cornerBracketGeo.dispose();

    if (hasBraces) {
        const braceSpanX = 0.46;
        const braceDropY = 0.48;
        const braceLen = Math.hypot(braceSpanX, braceDropY) + 0.10;
        const braceT = L.beamT * 0.66;
        const braceD = L.beamT * 0.72;
        const braceAngle = Math.atan2(braceDropY, braceSpanX);
        const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(braceLen, braceT, braceD, 0.012, 1, 2.5));
        const strapW = Math.min(L.beamT + 0.028, 0.34);
        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(strapW, 0.068, L.beamT + 0.030, 0.008, 1, 2.6));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const postAnchorX = sgn * L.innerHalfW;
            const postAnchorY = L.postTopY - braceDropY;
            const capAnchorX = sgn * (L.innerHalfW - braceSpanX);
            const capAnchorY = L.postTopY;

            const brace = markNamedPart(makeMesh(`knee_brace_${tag}`, braceGeo, matTimber));
            brace.position.set((postAnchorX + capAnchorX) * 0.5, (postAnchorY + capAnchorY) * 0.5, 0);
            brace.rotation.z = sgn > 0 ? -braceAngle : braceAngle;
            animGroup.add(brace);

            const strapX = sgn * (0.995 - strapW * 0.5);
            const midStrap = markNamedPart(makeMesh(`post_iron_strap_${tag}`, strapGeo, matIron));
            midStrap.position.set(strapX, L.postTopY - braceDropY - 0.12, 0);
            animGroup.add(midStrap);

            for (const zSgn of [-1, 1]) {
                const zTag = zSgn > 0 ? 'f' : 'b';
                const bolt = makeMesh(`strap_bolt_${tag}_${zTag}`, boltGeo, matIron);
                bolt.position.set(strapX, L.postTopY - braceDropY - 0.12, zSgn * (L.beamT * 0.5 + 0.018));
                animGroup.add(bolt);
            }
        }
        braceGeo.dispose();
        strapGeo.dispose();
    }

    if (hasLagging) {
        const cribW = Math.min(L.beamT + 0.04, 0.34);
        const cribGeo = makeRoundedBox(cribW, 0.22, 0.048, 0.008, 1, 2.4);
        const cribYs = [0.76, 1.38, 2.02];
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cx = sgn * (0.995 - cribW * 0.5);
            for (let i = 0; i < cribYs.length; i++) {
                if (cribYs[i] > L.postTopY - 0.25) continue;
                const crib = makeMesh(`side_cribbing_${tag}_${i + 1}`, cribGeo, matDarkWood);
                crib.position.set(cx, cribYs[i], -(L.beamT * 0.5 + 0.020));
                animGroup.add(crib);
            }
        }
        cribGeo.dispose();

        const wedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.044, 0.12, 0.006, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const wedge = makeMesh(`crown_wedge_${tag}`, wedgeGeo, matTimber);
            wedge.position.set(sgn * 0.56, L.capCenterY + L.capH * 0.5 + 0.022, 0);
            wedge.rotation.z = sgn * 0.06;
            animGroup.add(wedge);
        }
        wedgeGeo.dispose();
    }

    const signPlateW = Math.min(L.beamT - 0.01, 0.24);
    const signPlate = markNamedPart(makeMesh(
        'shaft_sign_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(signPlateW, 0.18, 0.018, 0.005, 1, 2.6)),
        matIron
    ));
    signPlate.position.set(-L.postCenterX, L.signY, L.beamT * 0.5 + 0.009);
    animGroup.add(signPlate);
    mountSurfaceDecal('shaft_sign_decal', signPlate, matSignDecal, [signPlateW * 0.88, 0.155], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const rearPeg = makeMesh('rear_utility_peg', new THREE.CylinderGeometry(L.rPeg, L.rPeg * 1.15, 0.12, 8), matIron);
    rearPeg.rotation.x = Math.PI * 0.5;
    rearPeg.position.set(-L.postCenterX, L.signY - 0.18, -(L.beamT * 0.5 + 0.05));
    animGroup.add(rearPeg);

    if (hasMineLantern) {
        const hookBaseX = L.innerHalfW;
        const lanternX = L.innerHalfW - 0.16;
        const hookY = L.lanternY + 0.19;

        const hookPlate = makeMesh('lantern_hook_plate', makeRoundedBox(0.024, 0.15, 0.085, 0.005, 1, 2.6), matIron);
        hookPlate.position.set(hookBaseX - 0.006, hookY, 0.02);
        animGroup.add(hookPlate);

        const hookArm = markNamedPart(makeMesh('lantern_hook_arm', makeRoundedBox(0.20, 0.024, 0.024, 0.005, 1, 2.6), matIron));
        hookArm.position.set(hookBaseX - 0.09, hookY + 0.03, 0.02);
        animGroup.add(hookArm);

        const hookRingGeo = new THREE.TorusGeometry(0.024, 0.006, 6, 12);
        const hookRing = makeMesh('lantern_hang_ring', hookRingGeo, matIron);
        hookRing.position.set(lanternX, hookY - 0.004, 0.02);
        animGroup.add(hookRing);
        hookRingGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, 0.072], [0.026, 0.068], [0.042, 0.046], [L.rLantern * 1.08, 0.012], [L.rLantern * 1.04, 0], [0, 0]
        ], 14);
        const lanternCap = markNamedPart(makeMesh('mine_lantern_cap', capGeo, matBrass));
        lanternCap.position.set(lanternX, L.lanternY + 0.082, 0.02);
        animGroup.add(lanternCap);
        capGeo.dispose();

        const globeGeo = makeLatheProfile([
            [0, -0.074], [L.rLantern * 0.82, -0.072], [L.rLantern * 0.94, 0], [L.rLantern * 0.80, 0.074], [0, 0.076]
        ], 14);
        const lanternGlobe = markNamedPart(makeMesh('mine_lantern_globe', globeGeo, matGlass, false));
        lanternGlobe.position.set(lanternX, L.lanternY + 0.008, 0.02);
        animGroup.add(lanternGlobe);
        globeGeo.dispose();

        const coreGeo = makeLatheProfile([
            [0, -0.036], [0.024, -0.022], [0.028, 0.008], [0.012, 0.042], [0, 0.052]
        ], 10);
        const lanternCore = markNamedPart(makeMesh('mine_lantern_core', coreGeo, matFlame, false));
        lanternCore.position.set(lanternX, L.lanternY + 0.004, 0.02);
        animGroup.add(lanternCore);
        coreGeo.dispose();

        const baseGeo = makeLatheProfile([
            [0, -0.052], [L.rLantern * 1.12, -0.052], [L.rLantern * 1.04, -0.012], [L.rLantern * 0.96, 0], [0, 0]
        ], 14);
        const lanternBase = markNamedPart(makeMesh('mine_lantern_base', baseGeo, matBrass));
        lanternBase.position.set(lanternX, L.lanternY - 0.064, 0.02);
        animGroup.add(lanternBase);
        baseGeo.dispose();

        const cageBarGeo = new THREE.CylinderGeometry(0.006, 0.006, 0.16, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const bar = makeMesh(`lantern_cage_bar_${i + 1}`, cageBarGeo, matIron);
            bar.position.set(lanternX + Math.cos(ang) * (L.rLantern * 0.98), L.lanternY + 0.008, 0.02 + Math.sin(ang) * (L.rLantern * 0.98));
            animGroup.add(bar);
        }
        cageBarGeo.dispose();
    }

    boltGeo.dispose();

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.capD * 0.5 + 0.08], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('lantern_mount', animGroup, [L.innerHalfW - 0.16, L.lanternY, 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([postMeshes.l, plinthMeshes.l], { name: 'col_post_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([postMeshes.r, plinthMeshes.r], { name: 'col_post_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([capBeam], { name: 'col_cap_beam', type: 'box', parentNode: animGroup, layer: 'architecture' });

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