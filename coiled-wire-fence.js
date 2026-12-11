// Asset: coiled_wire_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m security perimeter fence with concrete curb, welded steel mesh, outrigger arms, concertina coils, and warning beacon.

export const meta = {
    id: 'coiled_wire_fence',
    name: 'Coiled Wire Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'perimeter_barrier', 'tiling_fence', 'security_warning'],
    sceneTags: ['fence', 'coiled_wire', 'razor_wire', 'security', 'perimeter', 'modular', 'industrial', 'barrier'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'galvanized_steel', options: ['galvanized_steel', 'tactical_olive', 'rusted_outpost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.2, min: 1.8, max: 2.8, step: 0.2 },
        coilLoops: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 1 },
        topArmStyle: { type: 'select', group: 'structure', default: 'single_angled', options: ['single_angled', 'y_cradle', 'flat_bar'] },
        hasWarningSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Galvanized Perimeter',
            values: { colorway: 'galvanized_steel', accentColor: '', wallHeight: 2.2, coilLoops: 7, topArmStyle: 'single_angled', hasWarningSign: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Flat-Top Barrier',
            values: { colorway: 'galvanized_steel', accentColor: '', wallHeight: 1.8, coilLoops: 5, topArmStyle: 'flat_bar', hasWarningSign: false, nightMode: false }
        },
        grand_max: {
            label: 'High Y-Cradle Fortress',
            values: { colorway: 'tactical_olive', accentColor: '', wallHeight: 2.8, coilLoops: 9, topArmStyle: 'y_cradle', hasWarningSign: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Alert Perimeter',
            values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', wallHeight: 2.4, coilLoops: 7, topArmStyle: 'y_cradle', hasWarningSign: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Rusted Outpost Fence',
            values: { colorway: 'rusted_outpost', accentColor: '#FF4A3D', wallHeight: 2.0, coilLoops: 6, topArmStyle: 'single_angled', hasWarningSign: false, nightMode: false }
        }
    },
    relatedAssets: ['security_checkpoint_gate', 'concrete_jersey_barrier', 'perimeter_floodlight_tower', 'chainlink_corner_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['galvanized_steel', 'tactical_olive', 'rusted_outpost'], 'galvanized_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 1.8, 2.8, 2.2);
    const coilLoops = clampInt(options.coilLoops, 5, 9, 7);
    const topArmStyle = pick(options.topArmStyle, ['single_angled', 'y_cradle', 'flat_bar'], 'single_angled');
    const hasWarningSign = options.hasWarningSign !== undefined ? Boolean(options.hasWarningSign) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, coilLoops, topArmStyle, hasWarningSign, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        galvanized_steel: {
            concrete: '#828992',
            post: '#464F5B',
            trim: '#2F3640',
            wire: '#BCC7D4',
            hazard: '#E5B22A',
            beacon: '#FF9E2C'
        },
        tactical_olive: {
            concrete: '#777B72',
            post: '#4A5442',
            trim: '#2E342A',
            wire: '#A8B3B8',
            hazard: '#D8A227',
            beacon: '#FF8C1A'
        },
        rusted_outpost: {
            concrete: '#7E7469',
            post: '#6E4735',
            trim: '#3D2E29',
            wire: '#9E8D82',
            hazard: '#C97B2B',
            beacon: '#FF4A3D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.galvanized_steel;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        spanW: 2.0,
        wallH: wallHeight,
        curbH: 0.24,
        curbD: 0.30,
        postX: 0.88,
        postW: 0.092,
        railH: 0.052,
        railD: 0.056,
        armH: topArmStyle === 'y_cradle' ? 0.36 : 0.34,
        armOutZ: topArmStyle === 'y_cradle' ? 0.28 : 0.26,
        coilHalfSpan: 0.985,
        rCoilSingle: 0.185,
        rCoilTwin: 0.160,
        rCoilFlat: 0.172,
        rWire: 0.0085,
        rGuideWire: 0.006,
        rMeshRod: 0.0065,
        signW: 0.44,
        signH: 0.28,
        signD: 0.018,
        totalH: wallHeight + 0.54
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
    const matConcrete = makeMat('mat_fence_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.02,
        aoYRange: [0, L.totalH],
        weathering: roleProfile.weatheringPreset
    });
    const matPost = makeMat('mat_fence_post', 'primary_surface', {
        color: pal.post,
        roughness: 0.42,
        metalness: 0.46,
        hdrMetalness: 0.78,
        microKind: 'panel_lines',
        aoYRange: [0, L.totalH],
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_fence_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.34,
        metalness: 0.52,
        hdrMetalness: 0.84,
        aoYRange: [0, L.totalH]
    });
    const matWire = makeMat('mat_fence_wire', 'metal_hardware', {
        color: pal.wire,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90,
        aoYRange: [0, L.totalH]
    });
    const matHazard = makeMat('mat_fence_hazard', 'secondary_trim', {
        color: pal.hazard,
        roughness: 0.48,
        metalness: 0.08
    });
    const matGlass = makeMat('mat_fence_glass', 'glass_clear', {
        color: '#FFE0B2',
        roughness: 0.12,
        metalness: 0.12,
        transparent: true,
        opacity: 0.46,
        depthWrite: false
    });
    const matBeacon = makeMat('mat_fence_beacon', 'emissive_core', {
        color: beaconHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: beaconHex,
        emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: beaconHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: beaconHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.galvanized_steel;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_fence_concrete) matByName.mat_fence_concrete.color.set(p.concrete);
        if (matByName.mat_fence_post) matByName.mat_fence_post.color.set(p.post);
        if (matByName.mat_fence_trim) matByName.mat_fence_trim.color.set(p.trim);
        if (matByName.mat_fence_wire) matByName.mat_fence_wire.color.set(p.wire);
        if (matByName.mat_fence_hazard) matByName.mat_fence_hazard.color.set(p.hazard);
        if (matByName.mat_fence_beacon) {
            matByName.mat_fence_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_fence_beacon, bHex, 0.25);
            setNightEmissive(matByName.mat_fence_beacon, bHex, 1.65);
        }
    });

    // 1. Concrete Jersey Curb Base (exact 2.000m mating X bounds)
    const curbMesh = markNamedPart(makeMesh(
        'fence_curb_base',
        makeRoundedBox(L.spanW, L.curbH, L.curbD, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matConcrete
    ));
    curbMesh.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(curbMesh);

    const curbCap = makeMesh(
        'fence_curb_cap',
        makeRoundedBox(L.spanW - 0.03, 0.028, L.curbD - 0.06, 0.008, 1, smooth),
        matConcrete
    );
    curbCap.position.set(0, L.curbH + 0.012, 0);
    animGroup.add(curbCap);

    // Subtle concrete relief blocks on front & back faces (inboard of |x| <= 0.85)
    const curbBlockGeo = makeRoundedBox(0.32, 0.11, 0.020, 0.006, 1, smooth);
    const curbBlocks = [
        [-0.46, 0.11, L.curbD * 0.5 + 0.006],
        [0.46, 0.11, L.curbD * 0.5 + 0.006],
        [0.0, 0.11, -(L.curbD * 0.5 + 0.006)]
    ];
    for (let i = 0; i < curbBlocks.length; i++) {
        const blk = makeMesh(`curb_relief_${i + 1}`, curbBlockGeo, matConcrete);
        blk.position.set(curbBlocks[i][0], curbBlocks[i][1], curbBlocks[i][2]);
        animGroup.add(blk);
    }
    curbBlockGeo.dispose();

    // 2. Twin Heavy Perimeter Steel Posts, Baseplates, Anchor Bolts & Gussets
    const postH = L.wallH - L.curbH + 0.02;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postW, 0.012, 2, smooth));
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165, 0.026, 0.165, 0.008, 1, smooth));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022, 0.032, L.postW + 0.022, 0.008, 1, smooth));
    const boltGeo = makeFaceted(new THREE.CylinderGeometry(0.011, 0.011, 0.022, 6));
    const gussetGeo = makeRoundedBox(0.024, 0.16, 0.068, 0.006, 1, smooth);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const post = markNamedPart(makeMesh(`fence_post_${tag}`, postGeo, matPost));
        post.position.set(px, L.curbH + postH * 0.5 - 0.01, 0);
        animGroup.add(post);

        const plate = makeMesh(`post_baseplate_${tag}`, plateGeo, matTrim);
        plate.position.set(px, L.curbH + 0.028, 0);
        animGroup.add(plate);

        const cap = makeMesh(`post_cap_${tag}`, capGeo, matTrim);
        cap.position.set(px, L.wallH + 0.012, 0);
        animGroup.add(cap);

        for (const [bi, bx, bz] of [[1, -0.056, -0.056], [2, 0.056, -0.056], [3, -0.056, 0.056], [4, 0.056, 0.056]]) {
            const bolt = makeMesh(`post_bolt_${tag}_${bi}`, boltGeo, matWire);
            bolt.position.set(px + bx, L.curbH + 0.044, bz);
            animGroup.add(bolt);
        }

        for (const gz of [-1, 1]) {
            const gTag = gz > 0 ? 'f' : 'b';
            const gusset = makeMesh(`post_gusset_${tag}_${gTag}`, gussetGeo, matTrim);
            gusset.position.set(px, L.curbH + 0.11, gz * (L.postW * 0.5 + 0.022));
            gusset.rotation.x = gz * 0.32;
            animGroup.add(gusset);
        }
    }
    postGeo.dispose();
    plateGeo.dispose();
    capGeo.dispose();
    boltGeo.dispose();
    gussetGeo.dispose();

    // 3. Horizontal Structural Rails (exact 2.000m flat-X mating) + Clamp Collars + Center Stanchion
    const railTopY = L.wallH - 0.08;
    const railMidY = L.curbH + (L.wallH - L.curbH) * 0.50;
    const railBotY = L.curbH + 0.12;
    const railYs = [
        ['bot', railBotY],
        ['mid', railMidY],
        ['top', railTopY]
    ];
    const railGeo = makeRoundedBox(L.spanW, L.railH, L.railD, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.018, L.railH + 0.024, L.postW + 0.018, 0.006, 1, smooth));

    for (const [rTag, ry] of railYs) {
        const rail = markNamedPart(makeMesh(`fence_rail_${rTag}`, railGeo, matPost));
        rail.position.set(0, ry, 0);
        animGroup.add(rail);

        for (const sgn of [-1, 1]) {
            const pTag = sgn > 0 ? 'l' : 'r';
            const collar = makeMesh(`rail_collar_${rTag}_${pTag}`, collarGeo, matTrim);
            collar.position.set(sgn * L.postX, ry, 0);
            animGroup.add(collar);
        }
    }
    railGeo.dispose();
    collarGeo.dispose();

    const stanchionH = railTopY - railBotY + 0.04;
    const stanchion = markNamedPart(makeMesh(
        'fence_center_stanchion',
        makeRoundedBox(0.046, stanchionH, 0.046, 0.008, 1, smooth),
        matTrim
    ));
    stanchion.position.set(0, (railTopY + railBotY) * 0.5, 0);
    animGroup.add(stanchion);

    // 4. Welded Wire Security Grid (offset Z layers for zero coplanar overlap)
    const gridH = railTopY - railBotY;
    const gridMidY = (railTopY + railBotY) * 0.5;
    const vRodGeo = new THREE.CylinderGeometry(L.rMeshRod, L.rMeshRod, gridH + 0.02, 6, 1);
    const vCount = 8;
    for (let i = 0; i < vCount; i++) {
        const frac = (i + 0.5) / vCount;
        const rx = -0.80 + frac * 1.60;
        if (Math.abs(rx) < 0.05) continue;
        const rod = makeMesh(`mesh_wire_v_${i + 1}`, vRodGeo, matWire);
        rod.position.set(rx, gridMidY, 0);
        animGroup.add(rod);
    }
    vRodGeo.dispose();

    const hCount = 6;
    const hRodGeo = new THREE.CylinderGeometry(L.rMeshRod * 0.9, L.rMeshRod * 0.9, L.spanW - 0.16, 6, 1);
    hRodGeo.rotateZ(Math.PI * 0.5);
    for (let i = 0; i < hCount; i++) {
        const frac = (i + 1) / (hCount + 1);
        const ry = railBotY + frac * gridH;
        if (Math.abs(ry - railMidY) < 0.07) continue;
        const hRod = makeMesh(`mesh_wire_h_${i + 1}`, hRodGeo, matWire);
        hRod.position.set(0, ry, (i % 2 === 0 ? 1 : -1) * 0.014);
        animGroup.add(hRod);
    }
    hRodGeo.dispose();

    // Diagonal Cross-Tension Cables on Rear Face (-Z) with Center Turnbuckles
    for (const sgn of [-1, 1]) {
        const bTag = sgn > 0 ? 'l' : 'r';
        const xA = sgn * 0.04;
        const xB = sgn * (L.postX - 0.04);
        const pA = [xA, railBotY + 0.04, -0.024];
        const pB = [xB, railTopY - 0.04, -0.024];
        makeStrutBetween(`tension_cable_${bTag}`, pA, pB, 0.0055, matWire, { embed: 0.015, radialSeg: 6, parent: animGroup });

        const tb = makeMesh(
            `tension_turnbuckle_${bTag}`,
            makeRoundedBox(0.024, 0.09, 0.024, 0.005, 1, smooth),
            matTrim
        );
        tb.position.set((xA + xB) * 0.5, (railBotY + railTopY) * 0.5, -0.024);
        tb.rotation.z = sgn * -Math.atan2(xB - xA, railTopY - railBotY);
        animGroup.add(tb);
    }

    // 5. Top Outrigger Arms & Helical Concertina Razor Wire Coils
    const addHelicalCoil = (coilName, yCenter, zCenter, rCoil, phaseShift) => {
        const pts = [];
        const samples = coilLoops * 14;
        for (let i = 0; i <= samples; i++) {
            const t = i / samples;
            const x = -L.coilHalfSpan + t * (2 * L.coilHalfSpan);
            const ang = t * coilLoops * Math.PI * 2 + phaseShift;
            pts.push([x, yCenter + Math.sin(ang) * rCoil, zCenter + Math.cos(ang) * rCoil]);
        }
        const coilGeo = makeTaperedTube(pts, L.rWire, { tubularSeg: samples, radialSeg: 6, closed: false, capEnds: true });
        const coilMesh = markNamedPart(makeMesh(coilName, coilGeo, matWire));
        animGroup.add(coilMesh);
        coilGeo.dispose();

        // Razor-barb diamond clips distributed along outer crest
        const barbGeo = makeFaceted(new THREE.OctahedronGeometry(0.022, 0));
        barbGeo.scale(1.35, 0.62, 0.42);
        const barbCount = coilLoops * 2;
        for (let b = 0; b < barbCount; b++) {
            const u = 0.06 + (b / Math.max(1, barbCount - 1)) * 0.88;
            const bx = -L.coilHalfSpan + u * (2 * L.coilHalfSpan);
            const ang = u * coilLoops * Math.PI * 2 + phaseShift;
            const barb = makeMesh(`${coilName}_barb_${b + 1}`, barbGeo, matWire);
            barb.position.set(bx, yCenter + Math.sin(ang) * rCoil, zCenter + Math.cos(ang) * rCoil);
            barb.rotation.set(ang, 0.35, 0.2);
            animGroup.add(barb);
        }
        barbGeo.dispose();
    };

    const addGuideWire = (wName, yPos, zPos) => {
        const gGeo = new THREE.CylinderGeometry(L.rGuideWire, L.rGuideWire, L.spanW, 6, 1);
        gGeo.rotateZ(Math.PI * 0.5);
        const wire = makeMesh(wName, gGeo, matWire);
        wire.position.set(0, yPos, zPos);
        animGroup.add(wire);
        gGeo.dispose();
    };

    if (topArmStyle === 'single_angled') {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.postX;
            makeStrutBetween(
                `top_outrigger_${tag}`,
                [px, L.wallH - 0.02, 0],
                [px, L.wallH + L.armH, L.armOutZ],
                [0.026, 0.020],
                matTrim,
                { embed: 0.02, radialSeg: 6, parent: animGroup }
            );
            const tipCap = makeMesh(`outrigger_cap_${tag}`, makeRoundedBox(0.048, 0.048, 0.048, 0.008, 1, smooth), matPost);
            tipCap.position.set(px, L.wallH + L.armH, L.armOutZ);
            animGroup.add(tipCap);
        }
        addGuideWire('guide_wire_1', L.wallH + L.armH * 0.25, L.armOutZ * 0.25);
        addGuideWire('guide_wire_2', L.wallH + L.armH * 0.60, L.armOutZ * 0.60);
        addGuideWire('guide_wire_3', L.wallH + L.armH * 0.94, L.armOutZ * 0.94);
        addHelicalCoil('concertina_coil_main', L.wallH + 0.22, L.armOutZ * 0.52, L.rCoilSingle, 0);
    } else if (topArmStyle === 'y_cradle') {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.postX;
            for (const dir of [-1, 1]) {
                const dTag = dir > 0 ? 'f' : 'b';
                makeStrutBetween(
                    `top_y_arm_${tag}_${dTag}`,
                    [px, L.wallH - 0.02, 0],
                    [px, L.wallH + L.armH, dir * L.armOutZ],
                    [0.024, 0.018],
                    matTrim,
                    { embed: 0.02, radialSeg: 6, parent: animGroup }
                );
            }
            makeStrutBetween(
                `top_y_tie_${tag}`,
                [px, L.wallH + L.armH * 0.42, -L.armOutZ * 0.42],
                [px, L.wallH + L.armH * 0.42, L.armOutZ * 0.42],
                0.014,
                matPost,
                { embed: 0.015, radialSeg: 6, parent: animGroup }
            );
        }
        addGuideWire('guide_wire_front', L.wallH + L.armH * 0.92, L.armOutZ * 0.92);
        addGuideWire('guide_wire_center', L.wallH + L.armH * 0.42, 0);
        addGuideWire('guide_wire_rear', L.wallH + L.armH * 0.92, -L.armOutZ * 0.92);
        addHelicalCoil('concertina_coil_front', L.wallH + 0.25, 0.175, L.rCoilTwin, 0);
        addHelicalCoil('concertina_coil_rear', L.wallH + 0.25, -0.175, L.rCoilTwin, Math.PI * 0.65);
    } else {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.postX;
            makeStrutBetween(
                `top_riser_${tag}`,
                [px, L.wallH - 0.02, 0],
                [px, L.wallH + L.armH, 0],
                [0.026, 0.022],
                matTrim,
                { embed: 0.02, radialSeg: 6, parent: animGroup }
            );
            const cross = makeMesh(`top_saddle_${tag}`, makeRoundedBox(0.044, 0.032, 0.34, 0.008, 1, smooth), matPost);
            cross.position.set(px, L.wallH + 0.06, 0);
            animGroup.add(cross);
        }
        addGuideWire('guide_wire_front', L.wallH + 0.06, 0.15);
        addGuideWire('guide_wire_top', L.wallH + L.armH - 0.02, 0);
        addGuideWire('guide_wire_rear', L.wallH + 0.06, -0.15);
        addHelicalCoil('concertina_coil_main', L.wallH + 0.21, 0, L.rCoilFlat, 0);
    }

    // 6. Hero Asymmetry: Left-Post Perimeter Warning Beacon & Right-Post Rear Conduit Box
    const beaconMastTopY = L.wallH + L.armH + 0.14;
    const beaconZ = topArmStyle === 'single_angled' ? -0.07 : 0;
    makeStrutBetween(
        'beacon_mast_l',
        [L.postX, L.wallH - 0.02, 0],
        [L.postX, beaconMastTopY, beaconZ],
        0.018,
        matTrim,
        { embed: 0.02, radialSeg: 6, parent: animGroup }
    );
    const beaconBase = markNamedPart(makeMesh(
        'beacon_housing',
        makeRoundedBox(0.088, 0.056, 0.088, 0.012, 1, smooth),
        matTrim
    ));
    beaconBase.position.set(L.postX, beaconMastTopY + 0.01, beaconZ);
    animGroup.add(beaconBase);

    const beaconCore = makeMesh('beacon_emissive_core', new THREE.CylinderGeometry(0.024, 0.028, 0.068, 10), matBeacon, false);
    beaconCore.position.set(L.postX, beaconMastTopY + 0.064, beaconZ);
    animGroup.add(beaconCore);

    const beaconDome = makeMesh('beacon_glass_dome', new THREE.SphereGeometry(0.044, 12, 10), matGlass, false);
    beaconDome.scale.set(1, 1.18, 1);
    beaconDome.position.set(L.postX, beaconMastTopY + 0.068, beaconZ);
    animGroup.add(beaconDome);

    const beaconCap = makeMesh('beacon_top_cap', new THREE.CylinderGeometry(0.046, 0.048, 0.016, 10), matHazard);
    beaconCap.position.set(L.postX, beaconMastTopY + 0.118, beaconZ);
    animGroup.add(beaconCap);

    // Rear-face armored conduit & junction box on right post (-X) for back_34 richness
    const jBoxY = L.curbH + (L.wallH - L.curbH) * 0.44;
    const jBox = markNamedPart(makeMesh(
        'rear_junction_box',
        makeRecessedPanel(0.125, 0.175, 0.072, 0.016, 0.014, 0.006, { face: '-z' }),
        matPost
    ));
    jBox.position.set(-L.postX, jBoxY, -(L.postW * 0.5 + 0.030));
    animGroup.add(jBox);

    const jLed = makeMesh('rear_status_led', new THREE.SphereGeometry(0.011, 8, 8), matBeacon, false);
    jLed.position.set(-L.postX + 0.028, jBoxY + 0.045, -(L.postW * 0.5 + 0.064));
    animGroup.add(jLed);

    const conduitPts = [
        [-L.postX, L.curbH + 0.04, -(L.postW * 0.5 + 0.024)],
        [-L.postX, jBoxY - 0.07, -(L.postW * 0.5 + 0.024)],
        [-L.postX, jBoxY + 0.07, -(L.postW * 0.5 + 0.024)],
        [-L.postX, L.wallH - 0.12, -(L.postW * 0.5 + 0.024)]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, 0.014, { tubularSeg: 16, radialSeg: 6, capEnds: true });
    const conduitMesh = makeMesh('rear_conduit_pipe', conduitGeo, matTrim);
    animGroup.add(conduitMesh);
    conduitGeo.dispose();

    // 7. Front Bolted Security Warning Sign + Canvas Decal
    if (hasWarningSign) {
        const signY = railMidY + 0.16;
        const signZ = L.railD * 0.5 + 0.022;
        const signPlate = markNamedPart(makeMesh(
            'security_warning_sign',
            bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.008, 1, smooth)),
            matTrim
        ));
        signPlate.position.set(0, signY, signZ);
        animGroup.add(signPlate);

        for (const bx of [-0.14, 0.14]) {
            makeStrutBetween(
                `sign_bracket_${bx > 0 ? 'l' : 'r'}`,
                [bx, signY - 0.06, signZ - 0.006],
                [bx, railMidY, 0],
                0.011,
                matTrim,
                { embed: 0.012, radialSeg: 6, parent: animGroup }
            );
        }

        const signDecalMat = makeCanvasDecal('mat_sign_decal', (ctx, w, h) => {
            ctx.clearRect(0, 0, w, h);
            const pad = 16;
            ctx.fillStyle = '#F2C12E';
            ctx.beginPath();
            ctx.roundRect(pad, pad, w - pad * 2, h - pad * 2, 18);
            ctx.fill();

            ctx.lineWidth = 14;
            ctx.strokeStyle = '#1E2329';
            ctx.stroke();

            // Hazard header bar
            ctx.fillStyle = '#1E2329';
            ctx.fillRect(pad + 14, pad + 14, w - (pad + 14) * 2, 72);

            ctx.fillStyle = '#F2C12E';
            ctx.font = 'bold 46px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('WARNING', w * 0.5, pad + 52, w - 80);

            // Warning triangle icon
            const tx = w * 0.22;
            const ty = h * 0.66;
            ctx.fillStyle = '#1E2329';
            ctx.beginPath();
            ctx.moveTo(tx, ty - 48);
            ctx.lineTo(tx + 50, ty + 38);
            ctx.lineTo(tx - 50, ty + 38);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = '#F2C12E';
            ctx.font = 'bold 54px sans-serif';
            ctx.fillText('!', tx, ty + 10, 40);

            // Text block
            ctx.fillStyle = '#1E2329';
            ctx.font = 'bold 34px sans-serif';
            ctx.textAlign = 'left';
            ctx.fillText('RESTRICTED', w * 0.36, h * 0.57, w * 0.54);
            ctx.font = 'bold 28px sans-serif';
            ctx.fillText('COILED WIRE', w * 0.36, h * 0.72, w * 0.54);
            ctx.font = 'bold 20px monospace';
            ctx.fillText('SECTOR 04 // KEEP OUT', w * 0.36, h * 0.84, w * 0.54);
        }, { width: 512, height: 320, roughness: 0.44, metalness: 0.04, transparent: true });

        mountSurfaceDecal('sign_warning_decal', signPlate, signDecalMat, [L.signW * 0.92, L.signH * 0.90], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });
    }

    // 8. Modular 2.0m Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_coiled_wire_fence', type: 'box', parentNode: animGroup, layer: 'architecture' });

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