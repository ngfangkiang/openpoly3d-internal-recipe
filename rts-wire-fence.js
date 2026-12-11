// Asset: rts_wire_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m RTS tactical perimeter wire fence with concrete curb, diamond mesh, razor coil, and warning beacon.
// Rig: static_diorama | Grid: 2.000m locked | Zero-Z-fighting 4-view detail.

export const meta = {
    id: 'rts_wire_fence',
    name: 'RTS Tactical Wire Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'perimeter_barrier', 'tactical_cover'],
    sceneTags: ['rts', 'military', 'fence', 'wire', 'barbed', 'perimeter', 'industrial', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'desert_sand', 'urban_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.2, min: 1.8, max: 2.8, step: 0.2 },
        wireRows: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'razor_coil', options: ['razor_coil', 'angled_barb', 'flat_cap'] },
        hasWarningModule: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Tactical Razor Perimeter',
            values: { colorway: 'tactical_olive', accentColor: '', wallHeight: 2.2, wireRows: 4, topTrimStyle: 'razor_coil', hasWarningModule: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Barrier',
            values: { colorway: 'tactical_olive', accentColor: '', wallHeight: 1.8, wireRows: 3, topTrimStyle: 'flat_cap', hasWarningModule: false, nightMode: false }
        },
        grand_max: {
            label: 'High-Security Perimeter',
            values: { colorway: 'urban_slate', accentColor: '', wallHeight: 2.8, wireRows: 6, topTrimStyle: 'razor_coil', hasWarningModule: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Alert Sector',
            values: { colorway: 'urban_slate', accentColor: '#FF9E2C', wallHeight: 2.4, wireRows: 5, topTrimStyle: 'razor_coil', hasWarningModule: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Desert Angled Barb',
            values: { colorway: 'desert_sand', accentColor: '#00E5FF', wallHeight: 2.2, wireRows: 4, topTrimStyle: 'angled_barb', hasWarningModule: true, nightMode: false }
        }
    },
    relatedAssets: ['rts_guard_tower', 'rts_security_gate', 'rts_concrete_bunker', 'rts_radar_relay'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'desert_sand', 'urban_slate'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 1.8, 2.8, 2.2);
    const wireRows = clampInt(options.wireRows, 3, 6, 4);
    const topTrimStyle = pick(options.topTrimStyle, ['razor_coil', 'angled_barb', 'flat_cap'], 'razor_coil');
    const hasWarningModule = options.hasWarningModule !== undefined ? Boolean(options.hasWarningModule) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, wireRows, topTrimStyle, hasWarningModule, nightMode });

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
            concrete: '#7C828A',
            post: '#4F5D46',
            iron: '#363C44',
            wire: '#B8C4D0',
            hazard: '#E0A82E',
            beacon: '#FF9E2C'
        },
        desert_sand: {
            concrete: '#B7A78E',
            post: '#8A785D',
            iron: '#423D36',
            wire: '#C2C8CE',
            hazard: '#D98A2B',
            beacon: '#00E5FF'
        },
        urban_slate: {
            concrete: '#6B727D',
            post: '#46505E',
            iron: '#2E343D',
            wire: '#BCC7D4',
            hazard: '#E5A932',
            beacon: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        curbH: 0.34,
        curbD: 0.30,
        curbCapH: 0.055,
        postX: 0.86,
        postW: 0.092,
        postD: 0.096,
        centerPostW: 0.064,
        centerPostD: 0.070,
        railBotY: 0.45,
        railTopY: wallHeight - 0.09,
        railH: 0.054,
        railD: 0.056,
        rWire: 0.011,
        rDiagWire: 0.0085,
        rCoil: 0.135,
        rCoilWire: 0.013,
        rBolt: 0.016,
        rBeacon: 0.048,
        outriggerH: 0.34,
        outriggerSpreadZ: 0.20,
        smoothness: roleProfile.smoothness || 2.35
    });

    const aoMaxY = L.wallH + (topTrimStyle === 'flat_cap' ? 0.08 : L.outriggerH + 0.08);

    const matConcrete = makeMat('mat_fence_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, aoMaxY]
    });
    const matPost = makeMat('mat_fence_post', 'primary_surface', {
        color: pal.post,
        roughness: 0.56,
        metalness: 0.24,
        hdrMetalness: 0.46,
        microTexture: true,
        microKind: 'metal',
        aoYRange: [0, aoMaxY]
    });
    const matIron = makeMat('mat_fence_iron', 'secondary_trim', {
        color: pal.iron,
        roughness: 0.36,
        metalness: 0.52,
        hdrMetalness: 0.82,
        aoYRange: [0, aoMaxY]
    });
    const matWire = makeMat('mat_fence_wire', 'metal_hardware', {
        color: pal.wire,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matHazard = makeMat('mat_fence_hazard', 'cloth_accent', {
        color: pal.hazard,
        roughness: 0.48,
        metalness: 0.08
    });
    const matBeaconGlass = makeMat('mat_beacon_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.12,
        metalness: 0.14,
        transparent: true,
        opacity: 0.42,
        depthWrite: false
    });
    const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
        color: beaconHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: beaconHex,
        emissiveIntensity: nightMode ? 1.85 : 0.42,
        dayEmissive: beaconHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: beaconHex,
        nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_fence_warning_decal', (ctx, w, h) => {
        ctx.fillStyle = '#E5B02B';
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = '#1E2228';
        const stripeH = Math.round(h * 0.16);
        for (let x = -h; x < w + h; x += 28) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x + 14, 0);
            ctx.lineTo(x + 2, stripeH);
            ctx.lineTo(x - 12, stripeH);
            ctx.closePath();
            ctx.fill();

            ctx.beginPath();
            ctx.moveTo(x, h - stripeH);
            ctx.lineTo(x + 14, h - stripeH);
            ctx.lineTo(x + 2, h);
            ctx.lineTo(x - 12, h);
            ctx.closePath();
            ctx.fill();
        }

        ctx.strokeStyle = '#1E2228';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, stripeH + 6, w - 20, h - stripeH * 2 - 12);

        ctx.fillStyle = '#1E2228';
        ctx.beginPath();
        ctx.moveTo(w * 0.50, stripeH + 18);
        ctx.lineTo(w * 0.65, h * 0.56);
        ctx.lineTo(w * 0.35, h * 0.56);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#E5B02B';
        ctx.beginPath();
        ctx.moveTo(w * 0.52, stripeH + 34);
        ctx.lineTo(w * 0.46, h * 0.44);
        ctx.lineTo(w * 0.51, h * 0.44);
        ctx.lineTo(w * 0.48, h * 0.53);
        ctx.lineTo(w * 0.56, h * 0.42);
        ctx.lineTo(w * 0.50, h * 0.42);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#1E2228';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RESTRICTED', w * 0.5, h * 0.69, w - 36);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.06, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_fence_concrete) matByName.mat_fence_concrete.color.set(p.concrete);
        if (matByName.mat_fence_post) matByName.mat_fence_post.color.set(p.post);
        if (matByName.mat_fence_iron) matByName.mat_fence_iron.color.set(p.iron);
        if (matByName.mat_fence_wire) matByName.mat_fence_wire.color.set(p.wire);
        if (matByName.mat_fence_hazard) matByName.mat_fence_hazard.color.set(p.hazard);
        if (matByName.mat_beacon_core) {
            matByName.mat_beacon_core.color.set(bHex);
            setDayEmissive(matByName.mat_beacon_core, bHex, 0.42);
            setNightEmissive(matByName.mat_beacon_core, bHex, 1.85);
        }
    });

    // 1. Concrete Jersey Curb Base (exact 2.000m flush mating on X)
    const curbMain = markNamedPart(makeMesh(
        'fence_curb_base',
        makeRoundedBox(L.wallW, L.curbH, L.curbD, 0.016, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matConcrete
    ));
    curbMain.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(curbMain);

    const curbCap = markNamedPart(makeMesh(
        'fence_curb_cap',
        makeRoundedBox(L.wallW - 0.016, L.curbCapH, L.curbD - 0.064, 0.012, { segments: 1, smoothness: L.smoothness }),
        matConcrete
    ));
    curbCap.position.set(0, L.curbH + L.curbCapH * 0.5 - 0.008, 0);
    animGroup.add(curbCap);

    const curbTopY = L.curbH + L.curbCapH - 0.008;

    // Front & back recessed concrete relief panels (protruding frame, zero Z-fighting)
    const pocketGeoFront = makeRecessedPanel(0.56, 0.16, 0.032, 0.028, 0.014, 0.006, { upAxis: '+z' });
    const pocketGeoBack = makeRecessedPanel(0.56, 0.16, 0.032, 0.028, 0.014, 0.006, { upAxis: '-z' });
    for (const [idx, px] of [[-0.43], [0.43]].map((v, i) => [i + 1, v[0]])) {
        const pf = makeMesh(`curb_relief_front_${idx}`, pocketGeoFront, matConcrete);
        pf.position.set(px, L.curbH * 0.52, L.curbD * 0.5 + 0.008);
        animGroup.add(pf);

        const pb = makeMesh(`curb_relief_back_${idx}`, pocketGeoBack, matConcrete);
        pb.position.set(px, L.curbH * 0.52, -(L.curbD * 0.5 + 0.008));
        animGroup.add(pb);
    }
    pocketGeoFront.dispose();
    pocketGeoBack.dispose();

    // 2. Primary Steel H-Posts, Baseplates, Anchor Bolts & Center Stiffener
    const postBodyH = L.wallH - curbTopY + 0.02;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postBodyH, L.postD, 0.012, 1, 2.5));
    const flangeGeo = makeRoundedBox(L.postW + 0.022, postBodyH - 0.06, 0.020, 0.005, 1, 2.5);
    const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.034, 0.21, 0.008, 1, 2.6));
    const boltGeo = makeFaceted(new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.028, 6));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const post = markNamedPart(makeMesh(`fence_post_${tag}`, postGeo, matPost));
        post.position.set(px, curbTopY + postBodyH * 0.5 - 0.02, 0);
        animGroup.add(post);

        for (const fz of [-1, 1]) {
            const ftag = fz > 0 ? 'f' : 'b';
            const flange = makeMesh(`post_flange_${tag}_${ftag}`, flangeGeo, matPost);
            flange.position.set(px, curbTopY + postBodyH * 0.5 - 0.02, fz * (L.postD * 0.5 + 0.004));
            animGroup.add(flange);
        }

        const plate = markNamedPart(makeMesh(`post_baseplate_${tag}`, basePlateGeo, matIron));
        plate.position.set(px, curbTopY + 0.009, 0);
        animGroup.add(plate);

        for (const [bi, bx, bz] of [[1, -0.062, 0.072], [2, 0.062, 0.072], [3, -0.062, -0.072], [4, 0.062, -0.072]]) {
            const bolt = makeMesh(`post_bolt_${tag}_${bi}`, boltGeo, matWire);
            bolt.position.set(px + bx, curbTopY + 0.028, bz);
            animGroup.add(bolt);
        }

        // Rear defensive gusset strut (-Z side for strong back_34 & top_down military silhouette)
        const gusset = makeStrutBetween(
            `post_rear_gusset_${tag}`,
            [px, curbTopY + 0.42, -L.postD * 0.4],
            [px, curbTopY - 0.01, -(L.curbD * 0.5 - 0.03)],
            [0.020, 0.024],
            matIron,
            { embed: 0.016, radialSeg: 8, parent: animGroup }
        );
        markNamedPart(gusset);
    }
    postGeo.dispose();
    flangeGeo.dispose();
    basePlateGeo.dispose();
    boltGeo.dispose();

    const centerPost = markNamedPart(makeMesh(
        'fence_post_center',
        bakeConvexEdgeHighlight(makeRoundedBox(L.centerPostW, postBodyH, L.centerPostD, 0.010, 1, 2.5)),
        matPost
    ));
    centerPost.position.set(0, curbTopY + postBodyH * 0.5 - 0.02, 0);
    animGroup.add(centerPost);

    // 3. Continuous Horizontal Frame Rails (flush 1.996m seamless span)
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.004, L.railH, L.railD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }));
    const botRail = markNamedPart(makeMesh('fence_rail_bottom', railGeo, matPost));
    botRail.position.set(0, L.railBotY, 0);
    animGroup.add(botRail);

    const topRail = markNamedPart(makeMesh('fence_rail_top', railGeo, matPost));
    topRail.position.set(0, L.railTopY, 0);
    animGroup.add(topRail);
    railGeo.dispose();

    // 4. Tensioned Horizontal Wire Strands, Clamps & Diamond Cross-Mesh Lattice
    const meshBotY = L.railBotY + L.railH * 0.4;
    const meshTopY = L.railTopY - L.railH * 0.4;
    const meshSpanH = meshTopY - meshBotY;
    const wireGeo = new THREE.CylinderGeometry(L.rWire, L.rWire, L.wallW - 0.04, 8);
    wireGeo.rotateZ(Math.PI * 0.5);
    const clampGeo = makeRoundedBox(0.034, 0.038, L.postD + 0.026, 0.006, 1, 2.5);

    for (let i = 0; i < wireRows; i++) {
        const t = (i + 1) / (wireRows + 1);
        const wy = meshBotY + t * meshSpanH;
        const wMesh = makeMesh(`fence_wire_row_${i + 1}`, wireGeo, matWire);
        wMesh.position.set(0, wy, 0.008);
        animGroup.add(wMesh);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cMesh = makeMesh(`wire_clamp_${tag}_${i + 1}`, clampGeo, matIron);
            cMesh.position.set(sgn * L.postX, wy, 0);
            animGroup.add(cMesh);
        }
    }
    wireGeo.dispose();
    clampGeo.dispose();

    // Crisscrossing diagonal wire mesh across left & right bays (staggered in Z to prevent coplanar overlap)
    const baySpecs = [
        { tag: 'l', x0: -L.postX + 0.03, x1: -0.02 },
        { tag: 'r', x0: 0.02, x1: L.postX - 0.03 }
    ];
    for (const bay of baySpecs) {
        const midX = (bay.x0 + bay.x1) * 0.5;
        const diagPairs = [
            [[bay.x0, meshBotY], [bay.x1, meshTopY], -0.007],
            [[bay.x0, meshTopY], [bay.x1, meshBotY], -0.018],
            [[midX, meshBotY], [bay.x1, meshBotY + meshSpanH * 0.52], -0.007],
            [[bay.x0, meshBotY + meshSpanH * 0.48], [midX, meshTopY], -0.007],
            [[bay.x0, meshBotY + meshSpanH * 0.52], [midX, meshBotY], -0.018],
            [[midX, meshTopY], [bay.x1, meshBotY + meshSpanH * 0.48], -0.018]
        ];
        for (let di = 0; di < diagPairs.length; di++) {
            const [p0, p1, dz] = diagPairs[di];
            makeStrutBetween(
                `fence_mesh_diag_${bay.tag}_${di + 1}`,
                [p0[0], p0[1], dz],
                [p1[0], p1[1], dz],
                L.rDiagWire,
                matWire,
                { embed: 0.012, radialSeg: 6, parent: animGroup }
            );
        }
    }

    // 5. Top Trim Structure Knob ('razor_coil' | 'angled_barb' | 'flat_cap')
    const postXs = [-L.postX, 0, L.postX];
    const topBaseY = L.wallH - 0.02;

    if (topTrimStyle === 'razor_coil') {
        const armTopY = topBaseY + L.outriggerH;
        for (let pi = 0; pi < postXs.length; pi++) {
            const px = postXs[pi];
            makeStrutBetween(`outrigger_f_${pi + 1}`, [px, topBaseY - 0.04, 0], [px, armTopY, L.outriggerSpreadZ], [0.022, 0.016], matIron, { embed: 0.016, radialSeg: 8, parent: animGroup });
            makeStrutBetween(`outrigger_b_${pi + 1}`, [px, topBaseY - 0.04, 0], [px, armTopY, -L.outriggerSpreadZ], [0.022, 0.016], matIron, { embed: 0.016, radialSeg: 8, parent: animGroup });
        }

        const upperWireGeo = new THREE.CylinderGeometry(0.009, 0.009, L.wallW - 0.06, 8);
        upperWireGeo.rotateZ(Math.PI * 0.5);
        for (const [ui, uy, uz] of [[1, armTopY - 0.02, L.outriggerSpreadZ], [2, armTopY - 0.02, -L.outriggerSpreadZ], [3, topBaseY + L.outriggerH * 0.48, L.outriggerSpreadZ * 0.5]]) {
            const uw = makeMesh(`outrigger_support_wire_${ui}`, upperWireGeo, matWire);
            uw.position.set(0, uy, uz);
            animGroup.add(uw);
        }
        upperWireGeo.dispose();

        // Helical concertina razor wire coil strictly inside x in [-0.93, +0.93]
        const coilPts = [];
        const coilSteps = 68;
        const turns = 6.5;
        const coilCenterY = topBaseY + L.outriggerH * 0.58;
        for (let s = 0; s <= coilSteps; s++) {
            const u = s / coilSteps;
            const cx = -0.92 + u * 1.84;
            const ang = u * turns * Math.PI * 2;
            const cy = coilCenterY + Math.sin(ang) * L.rCoil;
            const cz = Math.cos(ang) * L.rCoil;
            coilPts.push([cx, cy, cz]);
        }
        const coilGeo = makeTaperedTube(coilPts, L.rCoilWire, { tubularSeg: 72, radialSeg: 6, capEnds: true });
        const coilMesh = markNamedPart(makeMesh('fence_razor_coil', coilGeo, matWire));
        animGroup.add(coilMesh);

        // Chunky stylized razor barbs along the coil
        const barbGeo = makeFaceted(new THREE.OctahedronGeometry(0.024, 0));
        barbGeo.scale(1.6, 0.42, 0.72);
        for (let bi = 0; bi < 12; bi++) {
            const idx = Math.floor(((bi + 0.5) / 12) * coilSteps);
            const pt = coilPts[idx];
            const barb = makeMesh(`razor_barb_${bi + 1}`, barbGeo, matWire);
            barb.position.set(pt[0], pt[1], pt[2]);
            barb.rotation.set(0.4 * (bi % 3), 0.5 * bi, 0.35);
            animGroup.add(barb);
        }
        barbGeo.dispose();
    } else if (topTrimStyle === 'angled_barb') {
        const armTopY = topBaseY + L.outriggerH * 0.92;
        const armTipZ = L.outriggerSpreadZ * 1.35;
        for (let pi = 0; pi < postXs.length; pi++) {
            const px = postXs[pi];
            makeStrutBetween(`angled_arm_${pi + 1}`, [px, topBaseY - 0.04, 0], [px, armTopY, armTipZ], [0.024, 0.017], matIron, { embed: 0.016, radialSeg: 8, parent: animGroup });
        }

        const strandGeo = new THREE.CylinderGeometry(0.011, 0.011, L.wallW - 0.05, 8);
        strandGeo.rotateZ(Math.PI * 0.5);
        const barbClusterGeo = makeFaceted(new THREE.OctahedronGeometry(0.022, 0));
        for (let si = 0; si < 3; si++) {
            const t = (si + 1) / 3;
            const sy = topBaseY + t * (armTopY - topBaseY);
            const sz = t * armTipZ;
            const strand = makeMesh(`barb_strand_${si + 1}`, strandGeo, matWire);
            strand.position.set(0, sy, sz);
            animGroup.add(strand);

            for (let ki = 0; ki < 5; ki++) {
                const kx = -0.76 + ki * 0.38 + (si % 2) * 0.08;
                const barb = makeMesh(`barb_node_${si + 1}_${ki + 1}`, barbClusterGeo, matWire);
                barb.position.set(kx, sy, sz);
                barb.rotation.set(0.4, ki * 0.7, 0.6);
                animGroup.add(barb);
            }
        }
        strandGeo.dispose();
        barbClusterGeo.dispose();
    } else {
        const capBeam = markNamedPart(makeMesh(
            'fence_top_cap_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.02, 0.068, L.postD + 0.036, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] })),
            matIron
        ));
        capBeam.position.set(0, topBaseY + 0.034, 0);
        animGroup.add(capBeam);

        const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.052, 0.14, 0.012, 1, 2.5));
        for (let pi = 0; pi < postXs.length; pi++) {
            const fin = makeMesh(`post_cap_finial_${pi + 1}`, finialGeo, matHazard);
            fin.position.set(postXs[pi], topBaseY + 0.084, 0);
            animGroup.add(fin);
        }
        finialGeo.dispose();
    }

    // 6. Optional Asymmetric Warning Sign, Sensor Junction Box & Strobe Beacon
    if (hasWarningModule) {
        // Right-bay tactical warning placard + 256px canvas decal
        const signX = 0.42;
        const signY = meshBotY + meshSpanH * 0.58;
        const signZ = 0.038;
        const signFrame = markNamedPart(makeMesh(
            'fence_warning_sign',
            bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.40, 0.028, 0.008, 1, 2.5)),
            matIron
        ));
        signFrame.position.set(signX, signY, signZ);
        animGroup.add(signFrame);

        mountSurfaceDecal('warning_sign_decal', signFrame, matSignDecal, [0.36, 0.34], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: false
        });

        for (const by of [-0.14, 0.14]) {
            const br = makeMesh(`sign_bracket_${by > 0 ? 'top' : 'bot'}`, makeRoundedBox(0.06, 0.036, 0.042, 0.005, 1, 2.5), matIron);
            br.position.set(signX, signY + by, signZ - 0.022);
            animGroup.add(br);
        }

        // Left-post field sensor junction box, steel conduit & glowing perimeter beacon
        const boxX = -L.postX + 0.072;
        const boxY = curbTopY + 0.56;
        const jBox = markNamedPart(makeMesh(
            'sensor_junction_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.22, 0.12, 0.014, 1, 2.4)),
            matHazard
        ));
        jBox.position.set(boxX, boxY, 0.036);
        animGroup.add(jBox);

        const conduitTopY = topBaseY + 0.06;
        const conduitGeo = makeTaperedTube(
            [
                [boxX, boxY + 0.09, 0.036],
                [boxX, boxY + 0.22, 0.056],
                [-L.postX, boxY + 0.34, 0.064],
                [-L.postX, conduitTopY, 0.064]
            ],
            0.013,
            { tubularSeg: 16, radialSeg: 8, capEnds: true }
        );
        const conduit = makeMesh('sensor_conduit_pipe', conduitGeo, matIron);
        animGroup.add(conduit);

        const beaconBase = markNamedPart(makeMesh(
            'beacon_mount_collar',
            new THREE.CylinderGeometry(L.rBeacon * 1.18, L.rBeacon * 1.32, 0.052, 12),
            matIron
        ));
        beaconBase.position.set(-L.postX, conduitTopY + 0.026, 0.064);
        animGroup.add(beaconBase);

        const beaconCore = markNamedPart(makeMesh(
            'beacon_emissive_core',
            new THREE.CylinderGeometry(L.rBeacon * 0.62, L.rBeacon * 0.68, 0.068, 12),
            matBeaconCore,
            false
        ));
        beaconCore.position.set(-L.postX, conduitTopY + 0.082, 0.064);
        animGroup.add(beaconCore);

        const beaconDome = markNamedPart(makeMesh(
            'beacon_glass_dome',
            new THREE.SphereGeometry(L.rBeacon, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62),
            matBeaconGlass,
            false
        ));
        beaconDome.position.set(-L.postX, conduitTopY + 0.078, 0.064);
        animGroup.add(beaconDome);

        const beaconCap = makeMesh(
            'beacon_top_cap',
            new THREE.CylinderGeometry(L.rBeacon * 0.56, L.rBeacon * 0.72, 0.020, 12),
            matIron
        );
        beaconCap.position.set(-L.postX, conduitTopY + 0.128, 0.064);
        animGroup.add(beaconCap);
    }

    // 7. Standard 2m Modular Snap Sockets & Analytical Collider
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