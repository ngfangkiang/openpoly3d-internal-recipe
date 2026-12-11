// Asset: base_perimeter_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2m modular reinforced perimeter security fence with concrete plinth, steel pickets, and configurable top deterrence.
// Strict 2.000m X-mating grid lock, shared aoYRange continuity, and 4-view industrial detail.

export const meta = {
    id: 'base_perimeter_fence',
    name: 'Base Perimeter Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'perimeter_barrier'],
    sceneTags: ['fence', 'perimeter', 'base', 'security', 'modular', 'industrial', 'barrier'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'industrial_hazard', 'arctic_outpost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.6, min: 2.2, max: 3.2, step: 0.2 },
        picketRows: { type: 'integer', group: 'structure', default: 7, min: 5, max: 9, step: 2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'angled_wire', options: ['flat_cap', 'angled_wire', 'sensor_beacon'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Tactical Razor Wire', values: { colorway: 'tactical_olive', accentColor: '', wallHeight: 2.6, picketRows: 7, topTrimStyle: 'angled_wire', nightMode: false } },
        compact_min: { label: 'Low Flat Barrier', values: { colorway: 'tactical_olive', accentColor: '', wallHeight: 2.2, picketRows: 5, topTrimStyle: 'flat_cap', nightMode: false } },
        grand_max: { label: 'High Hazard Perimeter', values: { colorway: 'industrial_hazard', accentColor: '', wallHeight: 3.2, picketRows: 9, topTrimStyle: 'angled_wire', nightMode: false } },
        night_or_state: { label: 'Night Sensor Watch', values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', wallHeight: 2.8, picketRows: 7, topTrimStyle: 'sensor_beacon', nightMode: true } },
        alt_silhouette: { label: 'Arctic Beacon Fence', values: { colorway: 'arctic_outpost', accentColor: '#00E5FF', wallHeight: 3.0, picketRows: 5, topTrimStyle: 'sensor_beacon', nightMode: false } }
    },
    relatedAssets: ['base_perimeter_gate', 'base_perimeter_corner_post', 'perimeter_guard_tower', 'concrete_jersey_barrier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'industrial_hazard', 'arctic_outpost'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.2, 3.2, 2.6);
    const picketRows = clampInt(options.picketRows, 5, 9, 7);
    const topTrimStyle = pick(options.topTrimStyle, ['flat_cap', 'angled_wire', 'sensor_beacon'], 'angled_wire');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, picketRows, topTrimStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        tactical_olive: {
            concrete: '#767D84',
            concreteTrim: '#5C636B',
            steel: '#3C463E',
            mesh: '#5E6860',
            accent: '#D4A24C',
            emissive: '#FF9E2C'
        },
        industrial_hazard: {
            concrete: '#7E838A',
            concreteTrim: '#5A5F68',
            steel: '#363C44',
            mesh: '#69727D',
            accent: '#E2A824',
            emissive: '#FF9E2C'
        },
        arctic_outpost: {
            concrete: '#B7C2CC',
            concreteTrim: '#8A96A3',
            steel: '#3A4654',
            mesh: '#7C8B99',
            accent: '#2F6FD6',
            emissive: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const emissiveHex = resolveHex(accentColor, pal.emissive);
    const accentHex = resolveHex(accentColor, pal.accent);

    const extraTopH = topTrimStyle === 'angled_wire' ? 0.42 : (topTrimStyle === 'sensor_beacon' ? 0.36 : 0.14);
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        totalAoH: wallHeight + extraTopH,
        plinthH: 0.44,
        plinthCapH: 0.06,
        plinthD: 0.36,
        postW: 0.136,
        postD: 0.144,
        postX: 0.920,
        railD: 0.068,
        railH: 0.062,
        railBotY: 0.64,
        railMidY: 0.50 + (wallHeight - 0.58) * 0.46,
        railTopY: wallHeight - 0.10,
        picketW: 0.032,
        picketD: 0.036,
        picketSpanX: 0.76,
        picketCount: picketRows,
        rWire: 0.008,
        rCoil: 0.135,
        rConduit: 0.016,
        rLens: 0.044
    });

    const matConcrete = makeMat('mat_fence_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.totalAoH]
    });
    const matConcreteTrim = makeMat('mat_fence_concrete_trim', 'stone_mineral', {
        color: pal.concreteTrim,
        roughness: 0.84,
        metalness: 0.04,
        aoYRange: [0, L.totalAoH]
    });
    const matSteel = makeMat('mat_fence_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.86,
        microKind: 'panel_lines',
        aoYRange: [0, L.totalAoH]
    });
    const matMesh = makeMat('mat_fence_mesh', 'secondary_trim', {
        color: pal.mesh,
        roughness: 0.38,
        metalness: 0.50,
        hdrMetalness: 0.80,
        aoYRange: [0, L.totalAoH]
    });
    const matAccent = makeMat('mat_fence_accent', 'primary_surface', {
        color: accentHex,
        roughness: 0.46,
        metalness: 0.08,
        aoYRange: [0, L.totalAoH]
    });
    const matEmissive = makeMat('mat_fence_emissive', 'emissive_core', {
        color: emissiveHex,
        roughness: 0.12,
        metalness: 0.06,
        emissive: emissiveHex,
        emissiveIntensity: nightMode ? 1.65 : 0.20,
        dayEmissive: emissiveHex,
        dayEmissiveIntensity: 0.20,
        nightEmissive: emissiveHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_fence_warning_decal', (ctx, w, h) => {
        ctx.fillStyle = '#24292F';
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = '#E2A824';
        ctx.fillRect(0, 0, w, 46);
        ctx.fillRect(0, h - 46, w, 46);

        ctx.fillStyle = '#1D2126';
        for (let sx = -40; sx < w + 60; sx += 44) {
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx + 22, 0);
            ctx.lineTo(sx + 4, 46);
            ctx.lineTo(sx - 18, 46);
            ctx.closePath();
            ctx.fill();

            ctx.beginPath();
            ctx.moveTo(sx, h - 46);
            ctx.lineTo(sx + 22, h - 46);
            ctx.lineTo(sx + 4, h);
            ctx.lineTo(sx - 18, h);
            ctx.closePath();
            ctx.fill();
        }

        ctx.strokeStyle = '#E2A824';
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 58, w - 28, h - 116);

        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RESTRICTED', w * 0.5, h * 0.41, w - 56);

        ctx.fillStyle = '#E2A824';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('BASE PERIMETER · SEC-04', w * 0.5, h * 0.64, w - 56);
    }, {
        width: 512,
        height: 320,
        roughness: 0.42,
        metalness: 0.06,
        alphaTest: 0.1
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const aHex = rHex(applied.accentColor, p.accent);
        const eHex = rHex(applied.accentColor, p.emissive);
        if (matByName.mat_fence_concrete) matByName.mat_fence_concrete.color.set(p.concrete);
        if (matByName.mat_fence_concrete_trim) matByName.mat_fence_concrete_trim.color.set(p.concreteTrim);
        if (matByName.mat_fence_steel) matByName.mat_fence_steel.color.set(p.steel);
        if (matByName.mat_fence_mesh) matByName.mat_fence_mesh.color.set(p.mesh);
        if (matByName.mat_fence_accent) matByName.mat_fence_accent.color.set(aHex);
        if (matByName.mat_fence_emissive) {
            matByName.mat_fence_emissive.color.set(eHex);
            setDayEmissive(matByName.mat_fence_emissive, eHex, 0.20);
            setNightEmissive(matByName.mat_fence_emissive, eHex, 1.65);
        }
    });

    // 1. Concrete Jersey Plinth Base (strict 2.000m flat X mating ends)
    const plinthMesh = markNamedPart(makeMesh(
        'fence_concrete_plinth',
        makeRoundedBox(L.wallW, L.plinthH, L.plinthD, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matConcrete
    ));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const plinthCap = markNamedPart(makeMesh(
        'fence_plinth_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, L.plinthCapH, L.plinthD - 0.06, 0.012, 1, 2.5)),
        matConcreteTrim
    ));
    plinthCap.position.set(0, L.plinthH + L.plinthCapH * 0.5, 0);
    animGroup.add(plinthCap);

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.14, 0.036, 0.010, 1, 2.5));
    const anchorPlateGeo = makeRoundedBox(0.14, 0.10, 0.022, 0.006, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bumperFront = makeMesh(`fence_bumper_front_${tag}`, bumperGeo, matAccent);
        bumperFront.position.set(sgn * 0.52, 0.19, L.plinthD * 0.5 + 0.008);
        animGroup.add(bumperFront);

        const anchorFront = makeMesh(`fence_anchor_front_${tag}`, anchorPlateGeo, matSteel);
        anchorFront.position.set(sgn * 0.52, 0.34, L.plinthD * 0.5 + 0.006);
        animGroup.add(anchorFront);

        const anchorBack = makeMesh(`fence_anchor_back_${tag}`, anchorPlateGeo, matSteel);
        anchorBack.position.set(sgn * 0.52, 0.24, -(L.plinthD * 0.5 + 0.006));
        animGroup.add(anchorBack);
    }
    bumperGeo.dispose();
    anchorPlateGeo.dispose();

    // 2. Heavy Steel Corner Posts (strictly inset within |x| <= 0.996m)
    const postBotY = L.plinthH + L.plinthCapH - 0.02;
    const postH = L.wallH - postBotY;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.012, 2, 2.5));
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.016, 0.076, L.postD + 0.040, 0.010, 1, 2.6));
    const collarGeo = makeRoundedBox(L.postW + 0.016, 0.068, L.postD + 0.024, 0.008, 1, 2.6);
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.016, 0.044, L.postD + 0.024, 0.008, 1, 2.6));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const post = markNamedPart(makeMesh(`fence_post_${tag}`, postGeo, matSteel));
        post.position.set(px, postBotY + postH * 0.5, 0);
        animGroup.add(post);

        const shoe = makeMesh(`fence_post_shoe_${tag}`, shoeGeo, matConcreteTrim);
        shoe.position.set(px, L.plinthH + L.plinthCapH + 0.028, 0);
        animGroup.add(shoe);

        const collar = makeMesh(`fence_post_collar_${tag}`, collarGeo, matAccent);
        collar.position.set(px, L.railMidY, 0);
        animGroup.add(collar);

        const cap = makeMesh(`fence_post_cap_${tag}`, capGeo, matSteel);
        cap.position.set(px, L.wallH + 0.016, 0);
        animGroup.add(cap);
    }
    postGeo.dispose();
    shoeGeo.dispose();
    collarGeo.dispose();
    capGeo.dispose();

    // 3. Seamless 2.000m Horizontal Rails (flat X ends, narrower in Z than posts)
    const railGeo = makeRoundedBox(L.wallW, L.railH, L.railD, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    for (const [rName, rY] of [['bot', L.railBotY], ['mid', L.railMidY], ['top', L.railTopY]]) {
        const rail = markNamedPart(makeMesh(`fence_rail_${rName}`, railGeo, matSteel));
        rail.position.set(0, rY, 0);
        animGroup.add(rail);
    }
    railGeo.dispose();

    // 4. Vertical Security Pickets & Rear Structural Cross-Braces
    const picketBotY = L.plinthH + L.plinthCapH - 0.016;
    const picketH = (L.railTopY + 0.012) - picketBotY;
    const picketGeo = makeRoundedBox(L.picketW, picketH, L.picketD, 0.006, 1, 2.4);
    for (let i = 0; i < L.picketCount; i++) {
        const t = L.picketCount > 1 ? (i / (L.picketCount - 1)) * 2 - 1 : 0;
        const picket = makeMesh(`fence_picket_${i + 1}`, picketGeo, matMesh);
        picket.position.set(t * L.picketSpanX, picketBotY + picketH * 0.5, 0);
        animGroup.add(picket);
    }
    picketGeo.dispose();

    const braceZ = -0.056;
    makeStrutBetween(
        'fence_diag_brace_l',
        [-L.postX + 0.03, L.railBotY + 0.02, braceZ],
        [0, L.railTopY - 0.02, braceZ],
        [0.016, 0.016],
        matSteel,
        { embed: 0.02, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
        'fence_diag_brace_r',
        [L.postX - 0.03, L.railBotY + 0.02, braceZ],
        [0, L.railTopY - 0.02, braceZ],
        [0.016, 0.016],
        matSteel,
        { embed: 0.02, radialSeg: 8, parent: animGroup }
    );

    // 5. Front Warning Sign Plate + Surface Decal & Rear Junction Box
    const signFrame = markNamedPart(makeMesh(
        'fence_sign_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.52, 0.34, 0.028, 0.008, 1, 2.5)),
        matSteel
    ));
    signFrame.position.set(0, L.railMidY, L.railD * 0.5 + 0.008);
    animGroup.add(signFrame);

    const signPlate = markNamedPart(makeMesh(
        'fence_sign_plate',
        makeRoundedBox(0.46, 0.28, 0.020, 0.004, 1, 2.5),
        matConcreteTrim
    ));
    signPlate.position.set(0, L.railMidY, L.railD * 0.5 + 0.022);
    animGroup.add(signPlate);

    mountSurfaceDecal('fence_warning_decal', signPlate, matSignDecal, [0.43, 0.25], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    const junctionBox = markNamedPart(makeMesh(
        'fence_rear_junction_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.24, 0.088, 0.010, 1, 2.5)),
        matSteel
    ));
    junctionBox.position.set(-L.postX + 0.006, L.railMidY - 0.12, -(L.postD * 0.5 + 0.032));
    animGroup.add(junctionBox);

    makeStrutBetween(
        'fence_rear_conduit',
        [-L.postX + 0.006, L.railMidY - 0.23, -(L.postD * 0.5 + 0.026)],
        [-L.postX + 0.006, L.plinthH + L.plinthCapH - 0.01, -(L.postD * 0.5 + 0.026)],
        [L.rConduit, L.rConduit],
        matMesh,
        { embed: 0.018, radialSeg: 8, parent: animGroup }
    );

    // 6. Configurable Top Deterrence Structure (topTrimStyle)
    if (topTrimStyle === 'flat_cap') {
        const lintel = markNamedPart(makeMesh(
            'fence_top_lintel',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, 0.072, 0.116, 0.010, 1, 2.5)),
            matSteel
        ));
        lintel.position.set(0, L.wallH + 0.056, 0);
        animGroup.add(lintel);

        const finGeo = makeBeveledExtrude([[-0.34, 0], [0.34, 0], [0.28, 0.075], [-0.28, 0.075]], 0.026, 0.005, { axis: 'z', cornerRadius: 0.005 });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const fin = makeMesh(`fence_anticlimb_fin_${tag}`, finGeo, matMesh);
            fin.position.set(sgn * 0.44, L.wallH + 0.086, 0);
            animGroup.add(fin);
        }
        finGeo.dispose();

        const ledStrip = makeMesh('fence_status_strip', makeRoundedBox(0.28, 0.024, 0.024, 0.005, 1, 2.4), matEmissive, false);
        ledStrip.position.set(0, L.wallH + 0.056, 0.062);
        animGroup.add(ledStrip);
    } else if (topTrimStyle === 'angled_wire') {
        const armBaseY = L.wallH + 0.01;
        const armTopY = L.wallH + 0.34;
        const armFwdZ = 0.22;
        const armXs = [-L.postX, 0, L.postX];
        const armTags = ['r', 'c', 'l'];

        for (let i = 0; i < armXs.length; i++) {
            const ax = armXs[i];
            makeStrutBetween(
                `fence_outrigger_${armTags[i]}`,
                [ax, armBaseY, 0],
                [ax, armTopY, armFwdZ],
                [0.020, 0.016],
                matSteel,
                { embed: 0.022, radialSeg: 8, parent: animGroup }
            );
        }

        const strandGeo = makeRoundedBox(L.wallW - 0.008, L.rWire * 2, L.rWire * 2, 0.002, 1, 2.2);
        for (let s = 1; s <= 3; s++) {
            const u = s / 3;
            const sy = armBaseY + (armTopY - armBaseY) * u;
            const sz = armFwdZ * u;
            const strand = makeMesh(`fence_wire_strand_${s}`, strandGeo, matMesh);
            strand.position.set(0, sy, sz);
            animGroup.add(strand);
        }
        strandGeo.dispose();

        const coilPts = [];
        const coilSteps = 44;
        const coilTurns = 5.5;
        const coilCenterY = armBaseY + 0.21;
        const coilCenterZ = 0.095;
        for (let i = 0; i <= coilSteps; i++) {
            const u = i / coilSteps;
            const x = -0.95 + u * 1.90;
            const ang = u * coilTurns * Math.PI * 2;
            const y = coilCenterY + Math.sin(ang) * L.rCoil;
            const z = coilCenterZ + Math.cos(ang) * L.rCoil;
            coilPts.push([x, y, z]);
        }
        const coilGeo = makeTaperedTube(coilPts, 0.011, 48, 6, { profile: 'round' });
        const coilMesh = markNamedPart(makeMesh('fence_razor_coil', coilGeo, matMesh));
        animGroup.add(coilMesh);
        coilGeo.dispose();

        const ledStrip = makeMesh('fence_status_strip', makeRoundedBox(0.18, 0.026, 0.026, 0.005, 1, 2.4), matEmissive, false);
        ledStrip.position.set(0, L.railTopY, L.railD * 0.5 + 0.010);
        animGroup.add(ledStrip);
    } else {
        const lintel = markNamedPart(makeMesh(
            'fence_top_lintel',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, 0.064, 0.104, 0.010, 1, 2.5)),
            matSteel
        ));
        lintel.position.set(0, L.wallH + 0.052, 0);
        animGroup.add(lintel);

        const irBar = makeMesh('fence_ir_bar', makeRoundedBox(1.52, 0.024, 0.024, 0.005, 1, 2.4), matEmissive, false);
        irBar.position.set(0, L.wallH + 0.17, 0);
        animGroup.add(irBar);

        const mastGeo = makeRoundedBox(0.088, 0.22, 0.092, 0.010, 1, 2.5);
        const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118, 0.036, 0.124, 0.008, 1, 2.5));
        const lensGeo = new THREE.CylinderGeometry(L.rLens, L.rLens, 0.082, 12);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.postX;

            const mast = markNamedPart(makeMesh(`fence_beacon_housing_${tag}`, mastGeo, matSteel));
            mast.position.set(px, L.wallH + 0.14, 0);
            animGroup.add(mast);

            const lens = makeMesh(`fence_beacon_lens_${tag}`, lensGeo, matEmissive, false);
            lens.position.set(px, L.wallH + 0.27, 0);
            animGroup.add(lens);

            const hood = makeMesh(`fence_sensor_hood_${tag}`, hoodGeo, matAccent);
            hood.position.set(px, L.wallH + 0.32, 0);
            animGroup.add(hood);
        }
        mastGeo.dispose();
        hoodGeo.dispose();
        lensGeo.dispose();
    }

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