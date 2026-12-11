// Asset: farm_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.000m rustic wooden farm fence with hinged pasture gate, stone post plinths, wrought-iron hardware & optional lantern.

export const meta = {
    id: 'farm_fence',
    name: 'Rustic Wooden Farm Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'boundary_barrier'],
    sceneTags: ['farm', 'fence', 'wooden', 'pasture', 'gate', 'modular', 'rustic', 'ranch'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_cedar', options: ['warm_cedar', 'whitewash_picket', 'weathered_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fenceHeight: { type: 'number', group: 'proportion', default: 1.25, min: 1.0, max: 1.5, step: 0.125 },
        railRows: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        hasPostLantern: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cedar Pasture Gate', values: { colorway: 'warm_cedar', accentColor: '', fenceHeight: 1.25, railRows: 3, hasPostLantern: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Two-Rail Oak', values: { colorway: 'weathered_oak', accentColor: '', fenceHeight: 1.0, railRows: 2, hasPostLantern: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Open Ranch Gate', values: { colorway: 'warm_cedar', accentColor: '', fenceHeight: 1.5, railRows: 3, hasPostLantern: true, openAmount: 0.7, nightMode: false } },
        night_or_state: { label: 'Lantern Dusk Gate', values: { colorway: 'weathered_oak', accentColor: '#FF9E2C', fenceHeight: 1.25, railRows: 2, hasPostLantern: true, openAmount: 0.3, nightMode: true } },
        alt_silhouette: { label: 'Whitewash Picket Gate', values: { colorway: 'whitewash_picket', accentColor: '#3B8C5A', fenceHeight: 1.375, railRows: 3, hasPostLantern: false, openAmount: 0.5, nightMode: false } }
    },
    relatedAssets: ['farm_fence_corner', 'wooden_water_trough', 'hay_bale_stack', 'rustic_barn_signpost'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeGroundFoliageClump,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_cedar', 'whitewash_picket', 'weathered_oak'], 'warm_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fenceHeight = clamp(options.fenceHeight, 1.0, 1.5, 1.25);
    const railRows = clampInt(options.railRows, 2, 3, 3);
    const hasPostLantern = options.hasPostLantern !== undefined ? Boolean(options.hasPostLantern) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, fenceHeight, railRows, hasPostLantern, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_cedar: { wood: '#9C6B3F', trim: '#6E4726', stone: '#7A828E', iron: '#3A414A', brass: '#D4A24C', grass: '#56A846', glow: '#FF9E2C', plaqueBg: '#5C3A1E' },
        whitewash_picket: { wood: '#EDE6D8', trim: '#C8BDA8', stone: '#8B9096', iron: '#353C45', brass: '#C99B48', grass: '#59AD4A', glow: '#FFAE42', plaqueBg: '#4E3929' },
        weathered_oak: { wood: '#7D6652', trim: '#534336', stone: '#6C727A', iron: '#2F353D', brass: '#BA8F45', grass: '#4C8F3F', glow: '#FF9E2C', plaqueBg: '#423328' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        fenceH: fenceHeight,
        postX: 0.62,
        postW: 0.14,
        postD: 0.14,
        plinthW: 0.22,
        plinthH: 0.16,
        plinthD: 0.22,
        railH: 0.088,
        railD: 0.048,
        sideSpan: 0.325,
        sideCenterX: 0.8375,
        gateHalfW: 0.55,
        gateClearY: 0.08,
        gateH: fenceHeight - 0.12,
        stileW: 0.076,
        stileD: 0.062,
        picketW: 0.084,
        picketD: 0.022,
        railRows,
        hasPostLantern: hasPostLantern ? 1 : 0
    });

    const aoRange = [0, L.fenceH + 0.16];
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

    const matWood = makeMat('mat_fence_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, aoYRange: aoRange, microTexture: true, microKind: 'wood'
    });
    const matWoodTrim = makeMat('mat_fence_wood_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.70, metalness: 0.03, aoYRange: aoRange, microTexture: true, microKind: 'wood'
    });
    const matStone = makeMat('mat_fence_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02, aoYRange: aoRange, microTexture: true, microKind: 'stone'
    });
    const matIron = makeMat('mat_fence_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_fence_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matFoliage = makeMat('mat_fence_foliage', 'cloth_accent', {
        color: pal.grass, roughness: 0.84, metalness: 0.01, side: THREE.DoubleSide
    });
    const matGlass = makeMat('mat_fence_glass', 'glass_clear', {
        color: '#D8EEF8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matLanternCore = makeMat('mat_fence_lantern_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_fence_sign_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(6, 6, w - 12, h - 12);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 5;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF4DC';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PASTURE', w * 0.5, h * 0.48, w - 44);
        ctx.strokeStyle = '#E8C478';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(32, h * 0.76);
        ctx.lineTo(w - 32, h * 0.76);
        ctx.stroke();
    }, { width: 256, height: 128, roughness: 0.72, metalness: 0.04, alphaTest: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fence_wood) matByName.mat_fence_wood.color.set(p.wood);
        if (matByName.mat_fence_wood_trim) matByName.mat_fence_wood_trim.color.set(p.trim);
        if (matByName.mat_fence_stone) matByName.mat_fence_stone.color.set(p.stone);
        if (matByName.mat_fence_iron) matByName.mat_fence_iron.color.set(p.iron);
        if (matByName.mat_fence_brass) matByName.mat_fence_brass.color.set(p.brass);
        if (matByName.mat_fence_foliage) matByName.mat_fence_foliage.color.set(p.grass);
        if (matByName.mat_fence_lantern_core) {
            matByName.mat_fence_lantern_core.color.set(g);
            setDayEmissive(matByName.mat_fence_lantern_core, g, 0.25);
            setNightEmissive(matByName.mat_fence_lantern_core, g, 1.65);
        }
    });

    const railYs = L.railRows === 2
        ? [L.fenceH * 0.30, L.fenceH * 0.76]
        : [L.fenceH * 0.24, L.fenceH * 0.52, L.fenceH * 0.80];

    const postGeo = makeRoundedBox(L.postW, L.fenceH, L.postD, 0.014, 2, smoothVal);
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016, 1, 2.5, 0.86));
    const capCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.034, 0.036, L.postD + 0.034, 0.010, 1, 2.5));
    const capFinialGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.012, 0.056, L.postD + 0.012, 0.012, 1, 2.4, 0.28));
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.018, 0.044, L.postD + 0.018, 0.008, 1, 2.6));
    const rivetGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.010, 6);
    const sideRailGeo = makeRoundedBox(L.sideSpan, L.railH, L.railD, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });

    const sidePicketH = L.fenceH - 0.14;
    const sidePicketPts = [
        [-L.picketW * 0.5, 0], [L.picketW * 0.5, 0], [L.picketW * 0.5, sidePicketH - 0.065],
        [0, sidePicketH], [-L.picketW * 0.5, sidePicketH - 0.065]
    ];
    const sidePicketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sidePicketPts, L.picketD, 0.005, { axis: 'z', cornerRadius: 0.006, bevelSegments: 2 }));
    const sideCleatGeo = makeRoundedBox(0.058, sidePicketH * 0.72, 0.020, 0.005, 1, 2.4);

    const leftBayNodes = [];
    const rightBayNodes = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bayList = sgn > 0 ? leftBayNodes : rightBayNodes;

        const post = markNamedPart(makeMesh(`fence_post_${tag}`, postGeo, matWood));
        post.position.set(sgn * L.postX, L.fenceH * 0.5, 0);
        animGroup.add(post);
        bayList.push(post);

        const plinth = markNamedPart(makeMesh(`post_plinth_${tag}`, plinthGeo, matStone));
        plinth.position.set(sgn * L.postX, L.plinthH * 0.5, 0);
        animGroup.add(plinth);
        bayList.push(plinth);

        const collar = makeMesh(`post_cap_collar_${tag}`, capCollarGeo, matWoodTrim);
        collar.position.set(sgn * L.postX, L.fenceH + 0.018, 0);
        animGroup.add(collar);

        const finial = markNamedPart(makeMesh(`post_cap_finial_${tag}`, capFinialGeo, matWoodTrim));
        finial.position.set(sgn * L.postX, L.fenceH + 0.036 + 0.028, 0);
        animGroup.add(finial);

        const band = makeMesh(`post_iron_band_${tag}`, bandGeo, matIron);
        band.position.set(sgn * L.postX, L.fenceH - 0.11, 0);
        animGroup.add(band);

        for (const zSgn of [-1, 1]) {
            const rivet = makeMesh(`post_rivet_${tag}_${zSgn > 0 ? 'f' : 'b'}`, rivetGeo, matBrass, false);
            rivet.rotation.x = Math.PI * 0.5;
            rivet.position.set(sgn * L.postX, L.fenceH - 0.11, zSgn * (L.postD * 0.5 + 0.012));
            animGroup.add(rivet);
        }

        for (let i = 0; i < railYs.length; i++) {
            const rail = makeMesh(`side_rail_${tag}_${i + 1}`, sideRailGeo, matWoodTrim);
            rail.position.set(sgn * L.sideCenterX, railYs[i], 0);
            animGroup.add(rail);
            bayList.push(rail);
        }

        const picket = makeMesh(`side_picket_${tag}`, sidePicketGeo, matWood);
        picket.position.set(sgn * 0.855, 0.09, L.railD * 0.5 + L.picketD * 0.5 + 0.002);
        picket.rotation.z = (rand() - 0.5) * 0.045;
        animGroup.add(picket);

        const cleat = makeMesh(`side_cleat_${tag}`, sideCleatGeo, matWoodTrim);
        cleat.position.set(sgn * 0.855, 0.14 + sidePicketH * 0.36, -(L.railD * 0.5 + 0.012));
        animGroup.add(cleat);

        const cobble = makeMesh(`ground_cobble_${tag}`, makeSmoothBlob(0.068, { scaleX: 1.25, scaleY: 0.55, scaleZ: 0.95, amp: 0.14, seed: sgn > 0 ? 17 : 31 }), matStone);
        cobble.position.set(sgn * 0.74, 0.028, sgn > 0 ? 0.095 : -0.092);
        animGroup.add(cobble);

        const grass = makeGroundFoliageClump(`ground_grass_${tag}`, matFoliage, { blades: 7, width: 0.042, height: 0.135, tiltDeg: 22 });
        grass.position.set(sgn * 0.77, 0.0, sgn > 0 ? -0.088 : 0.085);
        animGroup.add(grass);
    }

    postGeo.dispose();
    plinthGeo.dispose();
    capCollarGeo.dispose();
    capFinialGeo.dispose();
    bandGeo.dispose();
    rivetGeo.dispose();
    sideRailGeo.dispose();
    sidePicketGeo.dispose();
    sideCleatGeo.dispose();

    const gatePivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.gateHalfW + 0.02, 0, 0.012], {
        role: 'gate_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const gateOff = makeOffsetGroup(gatePivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

    const gateSpanW = (L.gateHalfW - 0.02) * 2.0 - 0.025;
    const gateBottomY = L.gateClearY;
    const gateStileGeo = makeRoundedBox(L.stileW, L.gateH, L.stileD, 0.010, 2, smoothVal);

    const stileHinge = markNamedPart(makeMesh('gate_stile_hinge', gateStileGeo, matWood));
    stileHinge.position.set(L.stileW * 0.5, gateBottomY + L.gateH * 0.5, 0);
    gateOff.add(stileHinge);

    const stileLatch = markNamedPart(makeMesh('gate_stile_latch', gateStileGeo, matWood));
    stileLatch.position.set(gateSpanW - L.stileW * 0.5, gateBottomY + L.gateH * 0.5, 0);
    gateOff.add(stileLatch);
    gateStileGeo.dispose();

    const gateRailLen = gateSpanW - L.stileW * 1.65;
    const gateRailGeo = makeRoundedBox(gateRailLen, L.railH * 0.94, L.railD * 0.92, 0.008, 1, smoothVal);
    const gateRailMeshes = [];
    for (let i = 0; i < railYs.length; i++) {
        const ry = clamp(railYs[i], gateBottomY + 0.14, gateBottomY + L.gateH - 0.12, railYs[i]);
        const gRail = makeMesh(`gate_rail_${i + 1}`, gateRailGeo, matWoodTrim);
        gRail.position.set(gateSpanW * 0.5, ry, 0);
        gateOff.add(gRail);
        gateRailMeshes.push(gRail);
    }
    gateRailGeo.dispose();

    const braceStartY = clamp(railYs[0], gateBottomY + 0.14, gateBottomY + L.gateH - 0.12, railYs[0]);
    const braceEndY = clamp(railYs[railYs.length - 1], gateBottomY + 0.14, gateBottomY + L.gateH - 0.12, railYs[railYs.length - 1]);
    const diagBrace = markNamedPart(makeStrutBetween(
        'gate_diag_brace',
        [L.stileW * 0.65, braceStartY, -(L.railD * 0.5 + 0.016)],
        [gateSpanW - L.stileW * 0.65, braceEndY, -(L.railD * 0.5 + 0.016)],
        0.026, matWoodTrim, { embed: 0.018, radialSeg: 8, parent: gateOff }
    ));

    const gatePicketH = L.gateH - 0.04;
    const gatePicketPts = [
        [-L.picketW * 0.46, 0], [L.picketW * 0.46, 0], [L.picketW * 0.46, gatePicketH - 0.058],
        [0, gatePicketH], [-L.picketW * 0.46, gatePicketH - 0.058]
    ];
    const gatePicketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gatePicketPts, L.picketD, 0.005, { axis: 'z', cornerRadius: 0.006, bevelSegments: 2 }));
    const picketFracs = [0.28, 0.50, 0.72];
    for (let i = 0; i < picketFracs.length; i++) {
        const gp = makeMesh(`gate_picket_${i + 1}`, gatePicketGeo, matWood);
        gp.position.set(gateSpanW * picketFracs[i], gateBottomY + 0.02, L.railD * 0.5 + L.picketD * 0.5 + 0.002);
        gp.rotation.z = (rand() - 0.5) * 0.036;
        gateOff.add(gp);
    }
    gatePicketGeo.dispose();

    const hingeYs = [braceStartY, braceEndY];
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.050, L.stileD + 0.018, 0.006, 1, 2.7));
    const knuckleGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.072, 8);
    const pintleGeo = makeRoundedBox(0.055, 0.036, 0.036, 0.006, 1, 2.6);

    for (let i = 0; i < hingeYs.length; i++) {
        const hy = hingeYs[i];
        const strap = makeMesh(`gate_hinge_strap_${i + 1}`, strapGeo, matIron);
        strap.position.set(0.145, hy, 0);
        gateOff.add(strap);

        const knuckle = makeMesh(`gate_hinge_knuckle_${i + 1}`, knuckleGeo, matIron);
        knuckle.position.set(0, hy, 0);
        gateOff.add(knuckle);

        const pintle = makeMesh(`post_hinge_pintle_${i + 1}`, pintleGeo, matIron);
        pintle.position.set(-L.gateHalfW - 0.008, hy, 0.012);
        animGroup.add(pintle);
    }
    strapGeo.dispose();
    knuckleGeo.dispose();
    pintleGeo.dispose();

    const latchY = clamp(L.fenceH * 0.58, gateBottomY + 0.25, gateBottomY + L.gateH - 0.16, L.fenceH * 0.58);
    const latchPlate = makeMesh('gate_latch_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.092, 0.11, L.stileD + 0.016, 0.006, 1, 2.7)), matIron);
    latchPlate.position.set(gateSpanW - L.stileW * 0.5, latchY, 0);
    gateOff.add(latchPlate);

    const latchBar = makeMesh('gate_latch_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.135, 0.026, 0.022, 0.005, 1, 2.6)), matBrass);
    latchBar.position.set(gateSpanW - 0.015, latchY + 0.012, L.stileD * 0.5 + 0.018);
    gateOff.add(latchBar);

    const rRing = 0.036;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.008, 6, 12);
    const latchRing = markNamedPart(makeMesh('gate_latch_ring', ringGeo, matBrass));
    latchRing.position.set(gateSpanW - L.stileW * 0.5, latchY - 0.032, L.stileD * 0.5 + 0.018);
    gateOff.add(latchRing);
    ringGeo.dispose();

    const postCatch = makeMesh('post_latch_catch', bakeConvexEdgeHighlight(makeRoundedBox(0.048, 0.072, 0.046, 0.006, 1, 2.6)), matIron);
    postCatch.position.set(L.gateHalfW + 0.004, latchY + 0.012, 0.026);
    animGroup.add(postCatch);

    const plaqueW = 0.36;
    const plaqueH = 0.145;
    const plaqueBoard = markNamedPart(makeMesh('gate_sign_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.026, 0.006, 1, 2.5)), matWoodTrim));
    plaqueBoard.position.set(gateSpanW * 0.5, braceEndY, L.railD * 0.5 + L.picketD + 0.018);
    gateOff.add(plaqueBoard);

    mountSurfaceDecal('gate_sign_decal', plaqueBoard, plaqueDecalMat, [plaqueW * 0.90, plaqueH * 0.86], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: gateOff
    });

    if (hasPostLantern) {
        const lanX = -L.postX;
        const armTopY = L.fenceH + 0.34;
        const lanZ = 0.15;
        const armPts = [
            [lanX, L.fenceH + 0.04, 0],
            [lanX, L.fenceH + 0.24, 0.015],
            [lanX, armTopY + 0.03, 0.08],
            [lanX, armTopY, lanZ],
            [lanX, armTopY - 0.045, lanZ]
        ];
        const armGeo = makeTaperedTube(armPts, [0.016, 0.014, 0.012, 0.011, 0.009], 14, 8, { capEnds: true });
        const lanternArm = markNamedPart(makeMesh('lantern_shepherd_arm', armGeo, matIron));
        animGroup.add(lanternArm);
        armGeo.dispose();

        const lanBaseY = armTopY - 0.255;
        const capProfile = [[0, 0.088], [0.020, 0.082], [0.036, 0.062], [0.084, 0.016], [0.088, 0.0], [0, 0.0]];
        const capGeo = makeLatheProfile(capProfile, 10);
        const lanternCap = markNamedPart(makeMesh('lantern_cap', capGeo, matIron));
        lanternCap.position.set(lanX, lanBaseY + 0.145, lanZ);
        animGroup.add(lanternCap);
        capGeo.dispose();

        const baseProfile = [[0, 0.026], [0.068, 0.026], [0.074, 0.010], [0.052, 0.0], [0, 0.0]];
        const baseGeo = makeLatheProfile(baseProfile, 10);
        const lanternBase = makeMesh('lantern_base', baseGeo, matIron);
        lanternBase.position.set(lanX, lanBaseY, lanZ);
        animGroup.add(lanternBase);
        baseGeo.dispose();

        const glassProfile = [[0, 0.132], [0.048, 0.128], [0.058, 0.068], [0.046, 0.004], [0, 0.0]];
        const glassGeo = makeLatheProfile(glassProfile, 10);
        const lanternGlass = makeMesh('lantern_glass', glassGeo, matGlass, false);
        lanternGlass.position.set(lanX, lanBaseY + 0.018, lanZ);
        animGroup.add(lanternGlass);
        glassGeo.dispose();

        const coreProfile = [[0, 0.082], [0.016, 0.064], [0.022, 0.034], [0.018, 0.0], [0, 0.0]];
        const coreGeo = makeLatheProfile(coreProfile, 8);
        const lanternCore = markNamedPart(makeMesh('lantern_candle_core', coreGeo, matLanternCore, false));
        lanternCore.position.set(lanX, lanBaseY + 0.026, lanZ);
        animGroup.add(lanternCore);
        coreGeo.dispose();

        for (let ci = 0; ci < 4; ci++) {
            const ang = (ci + 0.5) * Math.PI * 0.5;
            const rCage = 0.064;
            const cx = lanX + Math.cos(ang) * rCage;
            const cz = lanZ + Math.sin(ang) * rCage;
            makeStrutBetween(
                `lantern_cage_bar_${ci + 1}`,
                [cx, lanBaseY + 0.018, cz],
                [cx, lanBaseY + 0.155, cz],
                0.0055, matIron, { embed: 0.006, radialSeg: 6, parent: animGroup }
            );
        }
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });

    addAutoCollider(rightBayNodes, { name: 'col_fence_bay_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(leftBayNodes, { name: 'col_fence_bay_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([stileHinge, stileLatch, diagBrace, ...gateRailMeshes], { name: 'col_fence_gate', type: 'box', parentNode: gateOff, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}