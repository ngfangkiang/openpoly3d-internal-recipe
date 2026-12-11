// Asset: barbed_wire_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m high-security barbed wire fence with concrete curb, welded steel mesh, outrigger razor coils, warning signage, and perimeter beacon.
// Archetype: modular_2m_kit | RigClass: static_diorama | GridSnap: 2.0m (locked)

export const meta = {
    id: 'barbed_wire_fence',
    name: 'Barbed Wire Security Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'perimeter_barrier', 'tiling_fence'],
    sceneTags: ['fence', 'barbed_wire', 'security', 'perimeter', 'modular', 'industrial', 'boundary'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_galvanized', options: ['industrial_galvanized', 'military_olive', 'rusted_outpost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fenceHeight: { type: 'number', group: 'proportion', default: 2.4, min: 2.0, max: 3.0, step: 0.2 },
        wireRows: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'concertina_coil', options: ['concertina_coil', 'v_outrigger', 'angled_single'] },
        hasWarningSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Concertina Security Bay', values: { colorway: 'industrial_galvanized', accentColor: '', fenceHeight: 2.4, wireRows: 4, topTrimStyle: 'concertina_coil', hasWarningSign: true, nightMode: false } },
        compact_min: { label: 'Low Outrigger Fence', values: { colorway: 'industrial_galvanized', accentColor: '', fenceHeight: 2.0, wireRows: 3, topTrimStyle: 'angled_single', hasWarningSign: false, nightMode: false } },
        grand_max: { label: 'High Max-Security Barrier', values: { colorway: 'military_olive', accentColor: '', fenceHeight: 3.0, wireRows: 6, topTrimStyle: 'concertina_coil', hasWarningSign: true, nightMode: false } },
        night_or_state: { label: 'Night Perimeter Alert', values: { colorway: 'industrial_galvanized', accentColor: '#FF3B30', fenceHeight: 2.4, wireRows: 5, topTrimStyle: 'v_outrigger', hasWarningSign: true, nightMode: true } },
        alt_silhouette: { label: 'Rusted Outpost V-Wire', values: { colorway: 'rusted_outpost', accentColor: '#FF9E2C', fenceHeight: 2.6, wireRows: 4, topTrimStyle: 'v_outrigger', hasWarningSign: false, nightMode: false } }
    },
    relatedAssets: ['security_checkpoint_gate', 'razor_wire_corner_post', 'concrete_jersey_barrier', 'perimeter_watchtower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_galvanized', 'military_olive', 'rusted_outpost'], 'industrial_galvanized');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fenceHeight = clamp(options.fenceHeight, 2.0, 3.0, 2.4);
    const wireRows = clampInt(options.wireRows, 3, 6, 4);
    const topTrimStyle = pick(options.topTrimStyle, ['concertina_coil', 'v_outrigger', 'angled_single'], 'concertina_coil');
    const hasWarningSign = options.hasWarningSign !== undefined ? Boolean(options.hasWarningSign) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, fenceHeight, wireRows, topTrimStyle, hasWarningSign, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_galvanized: {
            concrete: '#828890', concreteTrim: '#636972', steel: '#6C7580',
            darkIron: '#3A414A', wire: '#B8C4D0', hazard: '#E5A823', beacon: '#FF453A'
        },
        military_olive: {
            concrete: '#767972', concreteTrim: '#575B53', steel: '#4B5747',
            darkIron: '#2F362E', wire: '#AEB8B2', hazard: '#D99B26', beacon: '#FF9E2C'
        },
        rusted_outpost: {
            concrete: '#7B746C', concreteTrim: '#5C544D', steel: '#725242',
            darkIron: '#42322B', wire: '#9E8D82', hazard: '#C86D2D', beacon: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_galvanized;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const outriggerH = topTrimStyle === 'concertina_coil' ? 0.44 : 0.36;
    const L = strictLayout({
        spanW: 2.0,
        curbH: 0.24,
        curbD: 0.26,
        fenceH: fenceHeight,
        outriggerH,
        totalH: fenceHeight + outriggerH + (topTrimStyle === 'concertina_coil' ? 0.14 : 0.04),
        postX: 0.90,
        postW: 0.088,
        postD: 0.088,
        railD: 0.052,
        railH: 0.044,
        rWire: 0.0085,
        rStrand: 0.0095,
        rCoil: 0.165,
        rCoilWire: 0.011,
        rBolt: 0.011,
        rBeacon: 0.048,
        picketCount: 11,
        wireRows,
        hasWarningSign
    });

    const matConcrete = makeMat('mat_fence_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle', aoYRange: [0, L.totalH]
    });
    const matConcreteTrim = makeMat('mat_fence_concrete_trim', 'stone_mineral', {
        color: pal.concreteTrim, roughness: 0.85, metalness: 0.03,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.totalH]
    });
    const matSteel = makeMat('mat_fence_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle', aoYRange: [0, L.totalH]
    });
    const matDarkIron = makeMat('mat_fence_iron', 'metal_hardware', {
        color: pal.darkIron, roughness: 0.38, metalness: 0.54, hdrMetalness: 0.84,
        aoYRange: [0, L.totalH]
    });
    const matWire = makeMat('mat_fence_wire', 'metal_hardware', {
        color: pal.wire, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
        aoYRange: [0, L.totalH]
    });
    const matHazard = makeMat('mat_fence_hazard', 'primary_surface', {
        color: pal.hazard, roughness: 0.46, metalness: 0.08, aoYRange: [0, L.totalH]
    });
    const matBeacon = makeMat('mat_fence_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.25,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_galvanized;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_fence_concrete) matByName.mat_fence_concrete.color.set(p.concrete);
        if (matByName.mat_fence_concrete_trim) matByName.mat_fence_concrete_trim.color.set(p.concreteTrim);
        if (matByName.mat_fence_steel) matByName.mat_fence_steel.color.set(p.steel);
        if (matByName.mat_fence_iron) matByName.mat_fence_iron.color.set(p.darkIron);
        if (matByName.mat_fence_wire) matByName.mat_fence_wire.color.set(p.wire);
        if (matByName.mat_fence_hazard) matByName.mat_fence_hazard.color.set(p.hazard);
        if (matByName.mat_fence_beacon) {
            matByName.mat_fence_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_fence_beacon, bHex, 0.25);
            setNightEmissive(matByName.mat_fence_beacon, bHex, 1.65);
        }
    });

    // 1. Continuous 2.000m Concrete Curb & Recessed Anchor Plinths
    const curbGeo = makeRoundedBox(L.spanW, L.curbH, L.curbD, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const curb = markNamedPart(makeMesh('fence_concrete_curb', curbGeo, matConcrete));
    curb.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(curb);
    curbGeo.dispose();

    const curbCapGeo = makeRoundedBox(L.spanW, 0.036, L.curbD - 0.032, 0.008, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
    const curbCap = makeMesh('fence_curb_cap', curbCapGeo, matConcreteTrim);
    curbCap.position.set(0, L.curbH + 0.012, 0);
    animGroup.add(curbCap);
    curbCapGeo.dispose();

    const hazardBumpGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.068, 0.022, 0.006, 1, 2.5));
    for (const [bi, bx] of [[-0.45], [0.45]].map((v, idx) => [idx, v[0]])) {
        for (const sz of [-1, 1]) {
            const bump = makeMesh(`curb_hazard_plate_${bi}_${sz > 0 ? 'f' : 'b'}`, hazardBumpGeo, matHazard);
            bump.position.set(bx, L.curbH * 0.54, sz * (L.curbD * 0.5 + 0.008));
            animGroup.add(bump);
        }
    }
    hazardBumpGeo.dispose();

    // 2. Main Vertical Steel Posts (Left, Center, Right) + Baseplates + Anchor Bolts
    const postPositions = [-L.postX, 0, L.postX];
    const postTags = ['r', 'c', 'l'];
    const postBaseY = L.curbH + 0.018;
    const postStemH = L.fenceH - postBaseY;

    const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.024, 0.16, 0.006, 1, 2.6));
    const plinthGeo = makeRoundedBox(0.175, 0.042, 0.21, 0.008, 1, 2.5);
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postStemH, L.postD, 0.012, 2, 2.6));
    const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022, 0.034, L.postD + 0.022, 0.008, 1, 2.6));
    const boltGeo = makeFaceted(new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.022, 6));
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[0, 0], [0.062, 0], [0, 0.095]], 0.016, 0.003, { axis: 'z', cornerRadius: 0.003 }));

    for (let i = 0; i < postPositions.length; i++) {
        const px = postPositions[i];
        const tag = postTags[i];

        const plinth = makeMesh(`post_plinth_${tag}`, plinthGeo, matConcreteTrim);
        plinth.position.set(px, L.curbH + 0.006, 0);
        animGroup.add(plinth);

        const plate = makeMesh(`post_baseplate_${tag}`, basePlateGeo, matDarkIron);
        plate.position.set(px, postBaseY + 0.012, 0);
        animGroup.add(plate);

        for (const bx of [-0.052, 0.052]) {
            for (const bz of [-0.052, 0.052]) {
                const bolt = makeMesh(`post_bolt_${tag}_${bx > 0 ? 'p' : 'n'}${bz > 0 ? 'f' : 'b'}`, boltGeo, matWire);
                bolt.position.set(px + bx, postBaseY + 0.026, bz);
                animGroup.add(bolt);
            }
        }

        const post = markNamedPart(makeMesh(`fence_post_${tag}`, postGeo, matSteel));
        post.position.set(px, postBaseY + postStemH * 0.5, 0);
        animGroup.add(post);

        const cap = makeMesh(`fence_post_cap_${tag}`, postCapGeo, matDarkIron);
        cap.position.set(px, L.fenceH + 0.010, 0);
        animGroup.add(cap);

        const gF = makeMesh(`post_gusset_${tag}_f`, gussetGeo, matDarkIron);
        gF.position.set(px + L.postW * 0.5 - 0.004, postBaseY + 0.020, 0);
        const gB = makeMesh(`post_gusset_${tag}_b`, gussetGeo, matDarkIron);
        gB.rotation.y = Math.PI;
        gB.position.set(px - L.postW * 0.5 + 0.004, postBaseY + 0.020, 0);
        animGroup.add(gF, gB);
    }
    basePlateGeo.dispose();
    plinthGeo.dispose();
    postGeo.dispose();
    postCapGeo.dispose();
    boltGeo.dispose();
    gussetGeo.dispose();

    // 3. Seamless 2.000m Horizontal Structural Rails + Clamps
    const railBotY = postBaseY + 0.14;
    const railMidY = postBaseY + postStemH * 0.50;
    const railTopY = L.fenceH - 0.08;
    const railYs = [railBotY, railMidY, railTopY];
    const railGeo = makeRoundedBox(L.spanW, L.railH, L.railD, 0.008, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024, L.railH + 0.024, L.postD + 0.024, 0.006, 1, 2.6));

    for (let r = 0; r < railYs.length; r++) {
        const ry = railYs[r];
        const rail = markNamedPart(makeMesh(`fence_rail_${r + 1}`, railGeo, matSteel));
        rail.position.set(0, ry, 0);
        animGroup.add(rail);

        for (let i = 0; i < postPositions.length; i++) {
            const cl = makeMesh(`rail_clamp_${r + 1}_${postTags[i]}`, clampGeo, matDarkIron);
            cl.position.set(postPositions[i], ry, 0);
            animGroup.add(cl);
        }
    }
    railGeo.dispose();
    clampGeo.dispose();

    // 4. Vertical Welded Security Mesh Bars & Horizontal Tension Wires (Z-separated for zero Z-fighting)
    const meshBotY = railBotY;
    const meshTopY = railTopY;
    const meshH = meshTopY - meshBotY;
    const picketGeo = new THREE.CylinderGeometry(L.rWire, L.rWire, meshH, 6);
    for (let k = 0; k < L.picketCount; k++) {
        const px = -0.82 + (1.64 * k) / (L.picketCount - 1);
        if (Math.abs(px) < 0.07) continue;
        const picket = makeMesh(`mesh_vertical_${k + 1}`, picketGeo, matWire);
        picket.position.set(px, meshBotY + meshH * 0.5, 0);
        animGroup.add(picket);
    }
    picketGeo.dispose();

    const horizWireGeo = new THREE.CylinderGeometry(L.rWire * 0.85, L.rWire * 0.85, L.spanW - 0.006, 6);
    horizWireGeo.rotateZ(Math.PI * 0.5);
    for (let row = 0; row < L.wireRows; row++) {
        const frac = (row + 1) / (L.wireRows + 1);
        const wy = meshBotY + meshH * frac;
        if (Math.abs(wy - railMidY) < 0.05) continue;
        const zOff = (row % 2 === 0 ? 1 : -1) * 0.012;
        const hw = makeMesh(`mesh_horiz_wire_${row + 1}`, horizWireGeo, matWire);
        hw.position.set(0, wy, zOff);
        animGroup.add(hw);
    }
    horizWireGeo.dispose();

    // Diagonal tension cross-braces in both bays (offset in Z behind/in front of mesh)
    for (const [bi, xA, xB] of [[1, -L.postX + 0.04, -0.04], [2, 0.04, L.postX - 0.04]]) {
        makeStrutBetween(`bay_brace_${bi}_a`, [xA, railBotY + 0.02, -0.022], [xB, railMidY - 0.02, -0.022], 0.011, matDarkIron, { embed: 0.018, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`bay_brace_${bi}_b`, [xA, railMidY + 0.02, 0.022], [xB, railTopY - 0.02, 0.022], 0.011, matDarkIron, { embed: 0.018, radialSeg: 6, parent: animGroup });
    }

    // 5. Outrigger Arms, Barbed Wire Strands & Razor Concertina Coils (strictly within |x| <= 0.992m)
    const armDirs = topTrimStyle === 'angled_single' ? [1] : [-1, 1];
    const armOutZ = topTrimStyle === 'concertina_coil' ? 0.24 : 0.26;
    const armTopY = L.fenceH + L.outriggerH;

    for (let i = 0; i < postPositions.length; i++) {
        const px = postPositions[i];
        const tag = postTags[i];
        for (const zDir of armDirs) {
            const zTag = zDir > 0 ? 'f' : 'b';
            makeStrutBetween(
                `outrigger_arm_${tag}_${zTag}`,
                [px, L.fenceH - 0.04, 0],
                [px, armTopY, zDir * armOutZ],
                [0.020, 0.015],
                matSteel,
                { embedA: 0.025, embedB: 0.008, radialSeg: 6, parent: animGroup }
            );
        }
    }

    const barbGeo = makeFaceted(new THREE.OctahedronGeometry(0.022, 0));
    const strandSpanX = 0.992;
    const strandCountPerSide = 3;
    for (const zDir of armDirs) {
        const zTag = zDir > 0 ? 'f' : 'b';
        for (let s = 0; s < strandCountPerSide; s++) {
            const frac = (s + 1) / strandCountPerSide;
            const sy = L.fenceH + L.outriggerH * frac;
            const sz = zDir * armOutZ * frac;
            const pts = [
                [-strandSpanX, sy, sz],
                [-0.50, sy - 0.012, sz],
                [0.0, sy, sz],
                [0.50, sy - 0.012, sz],
                [strandSpanX, sy, sz]
            ];
            const strandGeo = makeTaperedTube(pts, L.rStrand, { tubularSeg: 18, radialSeg: 5 });
            const strandMesh = markNamedPart(makeMesh(`barbed_strand_${zTag}_${s + 1}`, strandGeo, matWire));
            animGroup.add(strandMesh);
            strandGeo.dispose();

            const barbSlots = 7;
            for (let b = 0; b < barbSlots; b++) {
                const bx = -0.86 + (1.72 * b) / (barbSlots - 1) + (rand() - 0.5) * 0.04;
                const sag = Math.sin(((bx + 1.0) * 0.5) * Math.PI * 2) * 0.005;
                const barb = makeMesh(`wire_barb_${zTag}_${s + 1}_${b + 1}`, barbGeo, matWire, false);
                barb.position.set(bx, sy - 0.006 + sag, sz);
                barb.rotation.set(rand() * Math.PI, rand() * Math.PI, rand() * Math.PI);
                barb.scale.set(1.35, 0.55, 0.55);
                animGroup.add(barb);
            }
        }
    }

    if (topTrimStyle === 'concertina_coil') {
        const coilPts = [];
        const coilTurns = 8;
        const totalSamples = 88;
        const coilCenterY = L.fenceH + L.outriggerH * 0.68;
        for (let k = 0; k <= totalSamples; k++) {
            const u = k / totalSamples;
            const ang = u * coilTurns * Math.PI * 2;
            const cx = -0.975 + 1.95 * u;
            const cy = coilCenterY + Math.sin(ang) * L.rCoil;
            const cz = Math.cos(ang) * (L.rCoil * 0.92);
            coilPts.push([cx, cy, cz]);
        }
        const coilGeo = makeTaperedTube(coilPts, L.rCoilWire, { tubularSeg: 96, radialSeg: 5 });
        const coilMesh = markNamedPart(makeMesh('concertina_razor_coil', coilGeo, matWire));
        animGroup.add(coilMesh);
        coilGeo.dispose();

        for (let k = 0; k < 18; k++) {
            const u = (k + 0.5) / 18;
            const ang = u * coilTurns * Math.PI * 2;
            const cx = -0.94 + 1.88 * u;
            const cy = coilCenterY + Math.sin(ang) * L.rCoil;
            const cz = Math.cos(ang) * (L.rCoil * 0.92);
            const razor = makeMesh(`coil_razor_${k + 1}`, barbGeo, matWire, false);
            razor.position.set(cx, cy, cz);
            razor.rotation.set(ang, rand() * Math.PI, 0.4);
            razor.scale.set(1.5, 0.45, 0.75);
            animGroup.add(razor);
        }
    }
    barbGeo.dispose();

    // 6. Asymmetric Security Warning Sign + Rear Sector Stencil (Structure Knob)
    if (L.hasWarningSign) {
        const signW = 0.48;
        const signH = 0.34;
        const signX = -0.34;
        const signY = railMidY + 0.24;
        const signZ = 0.044;

        const signBackingGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.022, 0.008, 1, 2.6));
        const signPlate = markNamedPart(makeMesh('warning_sign_plate', signBackingGeo, matDarkIron));
        signPlate.position.set(signX, signY, signZ);
        animGroup.add(signPlate);
        signBackingGeo.dispose();

        const signBracketGeo = makeRoundedBox(0.036, 0.06, 0.056, 0.005, 1, 2.5);
        for (const [si, sxOff] of [[1, -0.16], [2, 0.16]]) {
            const br = makeMesh(`sign_mount_bracket_${si}`, signBracketGeo, matSteel);
            br.position.set(signX + sxOff, signY - signH * 0.35, signZ - 0.024);
            animGroup.add(br);
        }
        signBracketGeo.dispose();

        const frontSignMat = makeCanvasDecal('mat_sign_front_decal', (ctx, w, h) => {
            ctx.fillStyle = '#E8AE24';
            ctx.fillRect(0, 0, w, h);
            ctx.fillStyle = '#1D2126';
            ctx.fillRect(14, 14, w - 28, h - 28);
            ctx.fillStyle = '#E8AE24';
            ctx.fillRect(24, 24, w - 48, h - 48);

            ctx.fillStyle = '#1D2126';
            ctx.fillRect(24, 24, w - 48, 86);
            ctx.fillStyle = '#F5C438';
            ctx.font = 'bold 54px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('WARNING', w * 0.5, 69, w - 72);

            ctx.fillStyle = '#1D2126';
            ctx.beginPath();
            ctx.moveTo(w * 0.5, 128);
            ctx.lineTo(w * 0.5 + 56, 224);
            ctx.lineTo(w * 0.5 - 56, 224);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#E8AE24';
            ctx.font = 'bold 56px sans-serif';
            ctx.fillText('!', w * 0.5, 194, 40);

            ctx.fillStyle = '#1D2126';
            ctx.font = 'bold 34px sans-serif';
            ctx.fillText('RESTRICTED AREA', w * 0.5, 266, w - 76);
            ctx.font = 'bold 24px sans-serif';
            ctx.fillText('HIGH SECURITY BARRIER', w * 0.5, 306, w - 76);
        }, { width: 512, height: 360, roughness: 0.42, metalness: 0.05 });

        mountSurfaceDecal('warning_sign_front_decal', signPlate, frontSignMat, [signW * 0.90, signH * 0.88], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        const rearSignMat = makeCanvasDecal('mat_sign_rear_decal', (ctx, w, h) => {
            ctx.fillStyle = '#2C323B';
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = '#9AA4B0';
            ctx.lineWidth = 8;
            ctx.strokeRect(18, 18, w - 36, h - 36);
            ctx.fillStyle = '#D0D7DF';
            ctx.font = 'bold 48px monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('SEC-04B', w * 0.5, h * 0.40, w - 64);
            ctx.font = 'bold 26px monospace';
            ctx.fillStyle = '#E5A823';
            ctx.fillText('PERIMETER BAY 2M', w * 0.5, h * 0.68, w - 64);
        }, { width: 384, height: 256, roughness: 0.52, metalness: 0.08 });

        mountSurfaceDecal('warning_sign_rear_decal', signPlate, rearSignMat, [signW * 0.84, signH * 0.80], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    // 7. Asymmetric Right-Post Conduit, Junction Box & Night Perimeter Beacon
    const jBox = markNamedPart(makeMesh('perimeter_junction_box', bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.16, 0.08, 0.010, 1, 2.5)), matDarkIron));
    jBox.position.set(L.postX - 0.06, railMidY - 0.10, -L.postD * 0.5 - 0.036);
    animGroup.add(jBox);

    const conduitPts = [
        [L.postX - 0.06, railMidY - 0.02, -L.postD * 0.5 - 0.028],
        [L.postX - 0.06, L.fenceH - 0.06, -L.postD * 0.5 - 0.028],
        [L.postX, L.fenceH + 0.01, -0.01]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, 0.011, { tubularSeg: 14, radialSeg: 6 });
    animGroup.add(makeMesh('beacon_conduit_pipe', conduitGeo, matDarkIron));
    conduitGeo.dispose();

    const beaconBaseGeo = makeLatheProfile([
        [0, 0], [0.056, 0], [0.056, 0.026], [0.046, 0.038], [0, 0.038]
    ], 12);
    const beaconBase = markNamedPart(makeMesh('perimeter_beacon_base', beaconBaseGeo, matDarkIron));
    beaconBase.position.set(L.postX, L.fenceH + 0.022, 0);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconDomeGeo = makeLatheProfile([
        [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.052], [L.rBeacon * 0.84, 0.088], [L.rBeacon * 0.45, 0.108], [0, 0.114]
    ], 14);
    const beaconDome = markNamedPart(makeMesh('perimeter_beacon_lens', beaconDomeGeo, matBeacon, false));
    beaconDome.position.set(L.postX, L.fenceH + 0.054, 0);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(L.rBeacon + 0.008, 0.0055, 6, 12);
    cageRingGeo.rotateX(Math.PI * 0.5);
    const cageRing = makeMesh('perimeter_beacon_cage', cageRingGeo, matDarkIron);
    cageRing.position.set(L.postX, L.fenceH + 0.102, 0);
    animGroup.add(cageRing);
    cageRingGeo.dispose();

    // 8. Modular 2.0m Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });

    addCollider({
        name: 'col_fence_curb', type: 'box', parentNode: animGroup,
        center: [0, L.curbH * 0.5, 0], halfExtents: [1.0, L.curbH * 0.5, L.curbD * 0.5], layer: 'architecture'
    });
    addCollider({
        name: 'col_fence_barrier', type: 'box', parentNode: animGroup,
        center: [0, L.curbH + (L.totalH - L.curbH) * 0.5, 0],
        halfExtents: [1.0, (L.totalH - L.curbH) * 0.5, Math.max(L.postD * 0.5, armOutZ * 0.65)],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}