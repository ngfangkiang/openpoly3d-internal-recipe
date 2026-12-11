// Asset: modular_concrete_wall_straight | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked brutalist precast concrete straight wall module (static_diorama).
// Features 3-tier dado-shaft-coping massing, dual-sided recessed coffers, tie-rod cones, top trim variants, and optional conduit/bulkhead lamp.

export const meta = {
    id: 'modular_concrete_wall_straight',
    name: 'Modular Concrete Wall Straight',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'industrial_cover'],
    sceneTags: ['concrete', 'wall', 'modular', 'straight', 'industrial', 'architecture', 'brutalist'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'raw_concrete', options: ['raw_concrete', 'weathered_bunker', 'urban_industrial'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'parapet_ribs', options: ['flat_coping', 'parapet_ribs', 'security_rail'] },
        hasConduitAndLamp: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Precast Ribbed Wall',
            values: { colorway: 'raw_concrete', accentColor: '', wallHeight: 3.0, topTrimStyle: 'parapet_ribs', hasConduitAndLamp: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Concrete',
            values: { colorway: 'raw_concrete', accentColor: '', wallHeight: 2.6, topTrimStyle: 'flat_coping', hasConduitAndLamp: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Security Perimeter',
            values: { colorway: 'urban_industrial', accentColor: '', wallHeight: 3.4, topTrimStyle: 'security_rail', hasConduitAndLamp: true, nightMode: false }
        },
        night_or_state: {
            label: 'Bunker Night Patrol',
            values: { colorway: 'weathered_bunker', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'flat_coping', hasConduitAndLamp: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'High Guard Rail Wall',
            values: { colorway: 'weathered_bunker', accentColor: '#00E5FF', wallHeight: 3.2, topTrimStyle: 'security_rail', hasConduitAndLamp: false, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_concrete_wall_corner',
        'modular_concrete_wall_doorway',
        'modular_concrete_wall_window',
        'modular_concrete_pillar_endcap'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['raw_concrete', 'weathered_bunker', 'urban_industrial'], 'raw_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['flat_coping', 'parapet_ribs', 'security_rail'], 'parapet_ribs');
    const hasConduitAndLamp = options.hasConduitAndLamp !== undefined ? Boolean(options.hasConduitAndLamp) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasConduitAndLamp, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        raw_concrete: {
            concrete: '#8D939B',
            trim: '#697079',
            steel: '#B4BFC9',
            iron: '#3B424B',
            stripe: '#D4A24C',
            lamp: '#FF9E2C'
        },
        weathered_bunker: {
            concrete: '#777D7A',
            trim: '#555C59',
            steel: '#9DA7AE',
            iron: '#32383D',
            stripe: '#C96A2B',
            lamp: '#FF9E2C'
        },
        urban_industrial: {
            concrete: '#969CA4',
            trim: '#5E6672',
            steel: '#C0CAD4',
            iron: '#2F3640',
            stripe: '#E0A82E',
            lamp: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.raw_concrete;
    const lampHex = resolveHex(accentColor, pal.lamp);
    const stripeHex = resolveHex(accentColor, pal.stripe);

    const dadoH = 0.44;
    const copingH = 0.16;
    const shaftH = wallHeight - dadoH - copingH;
    const wallD = 0.32;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD,
        dadoH,
        dadoD: wallD + 0.05,
        copingH,
        copingD: wallD + 0.06,
        shaftH,
        shaftCenterY: dadoH + shaftH * 0.5,
        pilasterW: 0.15,
        pilasterX: 0.85,
        pilasterD: wallD + 0.044,
        cofferW: 0.64,
        cofferH: Math.max(1.22, shaftH - 0.42),
        cofferD: 0.056,
        cofferRecess: 0.032,
        cofferX: 0.41,
        cofferZ: wallD * 0.5 + 0.014,
        kickH: 0.14,
        kickW: 1.84,
        smooth: roleProfile.smoothness || 2.45
    });

    const matConcrete = makeMat('mat_concrete_main', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.02,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matConcreteTrim = makeMat('mat_concrete_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matSteel = makeMat('mat_steel_hardware', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal'
    });
    const matIron = makeMat('mat_dark_iron', 'secondary_trim', {
        color: pal.iron,
        roughness: 0.36,
        metalness: 0.52,
        hdrMetalness: 0.82
    });
    const matStripe = makeMat('mat_hazard_accent', 'cloth_accent', {
        color: stripeHex,
        roughness: 0.46,
        metalness: 0.08
    });
    const matLamp = makeMat('mat_lamp_emissive', 'emissive_core', {
        color: lampHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: lampHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lampHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: lampHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_wall_stencil_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#262B32';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(24, 24, w - 48, 38);
        ctx.fillStyle = '#1E2228';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PRECAST UNIT W-02', w * 0.5, 44, w - 64);
        ctx.fillStyle = '#E6ECF2';
        ctx.font = 'bold 46px monospace';
        ctx.fillText('SEC-04', w * 0.5, 118, w - 64);
        ctx.fillStyle = '#9AA4B0';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('2.0M MODULAR BAY', w * 0.5, 174, w - 64);
        for (let i = 0; i < 6; i++) {
            ctx.fillStyle = i % 2 === 0 ? '#D4A24C' : '#3A414A';
            ctx.fillRect(28 + i * 76, h - 42, 68, 18);
        }
    }, {
        width: 512,
        height: 256,
        roughness: 0.52,
        metalness: 0.12,
        transparent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.raw_concrete;
        const lHex = rHex(applied.accentColor, p.lamp);
        const sHex = rHex(applied.accentColor, p.stripe);
        if (matByName.mat_concrete_main) matByName.mat_concrete_main.color.set(p.concrete);
        if (matByName.mat_concrete_trim) matByName.mat_concrete_trim.color.set(p.trim);
        if (matByName.mat_steel_hardware) matByName.mat_steel_hardware.color.set(p.steel);
        if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
        if (matByName.mat_hazard_accent) matByName.mat_hazard_accent.color.set(sHex);
        if (matByName.mat_lamp_emissive) {
            matByName.mat_lamp_emissive.color.set(lHex);
            setDayEmissive(matByName.mat_lamp_emissive, lHex, 0.28);
            setNightEmissive(matByName.mat_lamp_emissive, lHex, 1.55);
        }
    });

    // Primary 3-Tier Concrete Massing (2.000m flat X mating faces, zero Y overlap)
    const dadoGeo = makeRoundedBox(L.wallW, L.dadoH, L.dadoD, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoMesh = markNamedPart(makeMesh('wall_dado_plinth', dadoGeo, matConcreteTrim));
    dadoMesh.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);
    dadoGeo.dispose();

    const shaftGeo = makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const shaftMesh = markNamedPart(makeMesh('wall_core_shaft', shaftGeo, matConcrete));
    shaftMesh.position.set(0, L.shaftCenterY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const copingGeo = makeRoundedBox(L.wallW, L.copingH, L.copingD, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const copingMesh = markNamedPart(makeMesh('wall_coping_cap', copingGeo, matConcreteTrim));
    copingMesh.position.set(0, L.wallH - L.copingH * 0.5, 0);
    animGroup.add(copingMesh);
    copingGeo.dispose();

    // Secondary Structural Pilasters, Corbels & Central Divider Rib (strictly inboard of |x| <= 0.96)
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, L.shaftH, L.pilasterD, 0.014, 1, L.smooth));
    const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.024, 0.09, L.pilasterD + 0.024, 0.012, 1, L.smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matConcreteTrim));
        pilaster.position.set(sgn * L.pilasterX, L.shaftCenterY, 0);
        animGroup.add(pilaster);

        const corbel = makeMesh(`wall_pilaster_cap_${tag}`, corbelGeo, matIron);
        corbel.position.set(sgn * L.pilasterX, L.wallH - L.copingH - 0.045, 0);
        animGroup.add(corbel);
    }
    pilasterGeo.dispose();
    corbelGeo.dispose();

    const centerRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, L.shaftH - 0.08, L.wallD + 0.036, 0.010, 1, L.smooth));
    const centerRib = markNamedPart(makeMesh('wall_center_rib', centerRibGeo, matConcreteTrim));
    centerRib.position.set(0, L.shaftCenterY, 0);
    animGroup.add(centerRib);
    centerRibGeo.dispose();

    // Dual-Sided Precast Recessed Coffer Bays (Front +Z and Back -Z)
    const cofferFrontGeo = makeRecessedPanel(L.cofferW, L.cofferH, L.cofferD, 0.055, L.cofferRecess, 0.010, { face: '+z' });
    const cofferBackGeo = makeRecessedPanel(L.cofferW, L.cofferH, L.cofferD, 0.055, L.cofferRecess, 0.010, { face: '-z' });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cf = markNamedPart(makeMesh(`wall_coffer_front_${tag}`, cofferFrontGeo, matConcrete));
        cf.position.set(sgn * L.cofferX, L.shaftCenterY - 0.05, L.cofferZ);
        animGroup.add(cf);

        const cb = markNamedPart(makeMesh(`wall_coffer_back_${tag}`, cofferBackGeo, matConcrete));
        cb.position.set(sgn * L.cofferX, L.shaftCenterY - 0.05, -L.cofferZ);
        animGroup.add(cb);
    }
    cofferFrontGeo.dispose();
    cofferBackGeo.dispose();

    // Tertiary Formwork Tie-Rod Anchor Cones (4 Front + 4 Back)
    const tieConeGeo = new THREE.CylinderGeometry(0.022, 0.030, 0.024, 8);
    tieConeGeo.rotateX(Math.PI * 0.5);
    const tieYBot = L.shaftCenterY - L.cofferH * 0.34;
    const tieYTop = L.shaftCenterY + L.cofferH * 0.24;
    const tieCoords = [
        [-0.41, tieYBot, 1], [0.41, tieYBot, 1], [-0.41, tieYTop, 1], [0.41, tieYTop, 1],
        [-0.41, tieYBot, -1], [0.41, tieYBot, -1], [-0.41, tieYTop, -1], [0.41, tieYTop, -1]
    ];
    for (let i = 0; i < tieCoords.length; i++) {
        const [tx, ty, tzSgn] = tieCoords[i];
        const cone = makeMesh(`wall_tie_cone_${i + 1}`, tieConeGeo, matSteel);
        cone.position.set(tx, ty, tzSgn * (L.wallD * 0.5 + 0.016));
        animGroup.add(cone);
    }
    tieConeGeo.dispose();

    // Base Steel Kickplates & Dado Drainage Louver Vents (Front & Back)
    const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.kickW, L.kickH, 0.028, 0.006, 1, L.smooth));
    const kickF = markNamedPart(makeMesh('wall_kickplate_f', kickGeo, matIron));
    kickF.position.set(0, L.kickH * 0.5 + 0.02, L.dadoD * 0.5 + 0.004);
    const kickB = markNamedPart(makeMesh('wall_kickplate_b', kickGeo, matIron));
    kickB.position.set(0, L.kickH * 0.5 + 0.02, -(L.dadoD * 0.5 + 0.004));
    animGroup.add(kickF, kickB);
    kickGeo.dispose();

    const ventGeo = makeRecessedPanel(0.24, 0.11, 0.026, 0.022, 0.014, 0.005, { face: '+z' });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const vent = makeMesh(`wall_weep_vent_${tag}`, ventGeo, matIron);
        vent.position.set(sgn * 0.46, L.dadoH * 0.72, L.dadoD * 0.5 + 0.005);
        animGroup.add(vent);
    }
    ventGeo.dispose();

    // Front Specification Nameplate + Stencil Decal
    const specPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.18, 0.022, 0.005, 1, L.smooth));
    const specPlate = markNamedPart(makeMesh('wall_spec_plate', specPlateGeo, matIron));
    specPlate.position.set(-0.41, L.wallH - L.copingH - 0.125, L.wallD * 0.5 + 0.006);
    animGroup.add(specPlate);
    specPlateGeo.dispose();

    const stencilDecal = mountSurfaceDecal('wall_decal_stencil', specPlate, matStencilDecal, [0.33, 0.16], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });
    if (stencilDecal) markNamedPart(stencilDecal);

    // Top-Down Precast Crane Lifting Lugs (Always present for top_down detail)
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.06, 0.12, 0.010, 1, L.smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lug = makeMesh(`wall_top_lift_lug_${tag}`, lugGeo, matSteel);
        lug.position.set(sgn * 0.58, L.wallH + 0.018, 0);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // Structural Top Trim Variants
    if (topTrimStyle === 'parapet_ribs') {
        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.14, L.copingD - 0.04, 0.014, 1, L.smooth));
        const xs = [-0.80, -0.40, 0, 0.40, 0.80];
        for (let i = 0; i < xs.length; i++) {
            const rib = makeMesh(`wall_parapet_rib_${i + 1}`, ribGeo, matConcrete);
            rib.position.set(xs[i], L.wallH + 0.058, 0);
            animGroup.add(rib);
        }
        ribGeo.dispose();

        const capPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.86, 0.032, 0.14, 0.008, 1, L.smooth));
        const capPlate = markNamedPart(makeMesh('wall_parapet_tie_bar', capPlateGeo, matSteel));
        capPlate.position.set(0, L.wallH + 0.132, 0);
        animGroup.add(capPlate);
        capPlateGeo.dispose();
    } else if (topTrimStyle === 'security_rail') {
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055, 0.44, 0.055, 0.008, 1, L.smooth));
        const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.028, 0.11, 0.006, 1, L.smooth));
        const postXs = [-0.78, 0, 0.78];
        for (let i = 0; i < postXs.length; i++) {
            const post = makeMesh(`wall_rail_post_${i + 1}`, postGeo, matIron);
            post.position.set(postXs[i], L.wallH + 0.21, 0);
            const pBase = makeMesh(`wall_rail_base_${i + 1}`, baseGeo, matSteel);
            pBase.position.set(postXs[i], L.wallH + 0.010, 0);
            animGroup.add(post, pBase);
        }
        postGeo.dispose();
        baseGeo.dispose();

        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.88, 0.036, 0.036, 0.008, 1, L.smooth));
        const railMid = markNamedPart(makeMesh('wall_security_rail_mid', railGeo, matSteel));
        railMid.position.set(0, L.wallH + 0.22, 0);
        const railTop = markNamedPart(makeMesh('wall_security_rail_top', railGeo, matStripe));
        railTop.position.set(0, L.wallH + 0.40, 0);
        animGroup.add(railMid, railTop);
        railGeo.dispose();
    }

    // Optional Industrial Conduit Run, Bulkhead Lamp & Rear Service Hatch
    if (hasConduitAndLamp) {
        const conduitZ = L.wallD * 0.5 + 0.026;
        const conduitY = L.wallH - L.copingH - 0.13;
        const pipePts = [
            [0.82, L.dadoH + 0.16, conduitZ],
            [0.82, conduitY, conduitZ],
            [0.36, conduitY, conduitZ]
        ];
        const conduitGeo = makeTaperedTube(pipePts, 0.022, 16, 8, { profile: 'round', capEnds: true });
        const conduitMesh = markNamedPart(makeMesh('wall_conduit_pipe', conduitGeo, matSteel));
        animGroup.add(conduitMesh);
        conduitGeo.dispose();

        const clampGeo = makeRoundedBox(0.068, 0.038, 0.042, 0.006, 1, L.smooth);
        const clampPositions = [
            [0.82, L.dadoH + 0.52, conduitZ - 0.006],
            [0.82, L.shaftCenterY + 0.24, conduitZ - 0.006],
            [0.62, conduitY, conduitZ - 0.006]
        ];
        for (let i = 0; i < clampPositions.length; i++) {
            const cMesh = makeMesh(`wall_conduit_clamp_${i + 1}`, clampGeo, matIron);
            cMesh.position.set(clampPositions[i][0], clampPositions[i][1], clampPositions[i][2]);
            animGroup.add(cMesh);
        }
        clampGeo.dispose();

        const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.18, 0.075, 0.010, 1, L.smooth));
        const jBox = markNamedPart(makeMesh('wall_junction_box', jBoxGeo, matIron));
        jBox.position.set(0.82, L.dadoH + 0.24, L.wallD * 0.5 + 0.024);
        animGroup.add(jBox);
        jBoxGeo.dispose();

        const lampHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.13, 0.068, 0.014, 1, L.smooth));
        const lampHousing = markNamedPart(makeMesh('wall_bulkhead_lamp_housing', lampHousingGeo, matIron));
        lampHousing.position.set(0.36, conduitY, L.wallD * 0.5 + 0.022);
        animGroup.add(lampHousing);
        lampHousingGeo.dispose();

        const lampLensGeo = makeRoundedBox(0.18, 0.078, 0.044, 0.012, 1, 2.5);
        const lampLens = markNamedPart(makeMesh('wall_bulkhead_lamp_lens', lampLensGeo, matLamp, false));
        lampLens.position.set(0.36, conduitY, L.wallD * 0.5 + 0.048);
        animGroup.add(lampLens);
        lampLensGeo.dispose();

        const cageBarGeo = makeRoundedBox(0.016, 0.11, 0.056, 0.004, 1, L.smooth);
        for (const [ci, cx] of [[1, 0.30], [2, 0.42]]) {
            const bar = makeMesh(`wall_lamp_cage_${ci}`, cageBarGeo, matSteel);
            bar.position.set(cx, conduitY, L.wallD * 0.5 + 0.052);
            animGroup.add(bar);
        }
        cageBarGeo.dispose();

        const rearHatchGeo = makeRecessedPanel(0.34, 0.26, 0.044, 0.032, 0.020, 0.008, { face: '-z' });
        const rearHatch = markNamedPart(makeMesh('wall_rear_service_hatch', rearHatchGeo, matIron));
        rearHatch.position.set(0, L.dadoH + 0.32, -(L.wallD * 0.5 + 0.010));
        animGroup.add(rearHatch);
        rearHatchGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.wallH * 0.62, L.wallD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small', 'modular_wall'] });

    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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