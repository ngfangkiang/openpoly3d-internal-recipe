// Asset: prison_razor_fence | Pack: prison_escape | OpenPoly3D V1.0 Recipe
// Modular 2.0m perimeter security fence with concrete footing, steel mesh, concertina razor wire, hazard sign, and perimeter beacon.
// Rig: static_diorama | Grid Lock: 2.000m (alignMode: 'locked')

export const meta = {
    id: 'prison_razor_fence',
    name: 'Prison Razor Fence',
    pack: 'prison_escape',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'perimeter_barrier', 'tiling_wall'],
    sceneTags: ['prison', 'fence', 'razor_wire', 'security', 'modular', 'industrial', 'barrier'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'max_security', options: ['max_security', 'rusted_yard', 'night_lockdown'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.4, max: 3.4, step: 0.2 },
        razorStyle: { type: 'select', group: 'structure', default: 'concertina_coil', options: ['concertina_coil', 'y_arm_barbed', 'double_coil'] },
        hasWarningSign: { type: 'boolean', group: 'structure', default: true },
        hasPerimeterLight: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Max Security Coil',
            values: { colorway: 'max_security', accentColor: '', wallHeight: 2.8, razorStyle: 'concertina_coil', hasWarningSign: true, hasPerimeterLight: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Barbed Yard',
            values: { colorway: 'max_security', accentColor: '', wallHeight: 2.4, razorStyle: 'y_arm_barbed', hasWarningSign: false, hasPerimeterLight: false, nightMode: false }
        },
        grand_max: {
            label: 'High Double Concertina',
            values: { colorway: 'max_security', accentColor: '', wallHeight: 3.4, razorStyle: 'double_coil', hasWarningSign: true, hasPerimeterLight: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Lockdown Alert',
            values: { colorway: 'night_lockdown', accentColor: '#FF3B30', wallHeight: 3.0, razorStyle: 'concertina_coil', hasWarningSign: true, hasPerimeterLight: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Rusted Y-Arm Perimeter',
            values: { colorway: 'rusted_yard', accentColor: '#FF9E2C', wallHeight: 2.8, razorStyle: 'y_arm_barbed', hasWarningSign: true, hasPerimeterLight: false, nightMode: false }
        }
    },
    relatedAssets: ['prison_security_gate', 'prison_watchtower_post', 'prison_concrete_wall', 'prison_searchlight_pole'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['max_security', 'rusted_yard', 'night_lockdown'], 'max_security');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.4, 3.4, 2.8);
    const razorStyle = pick(options.razorStyle, ['concertina_coil', 'y_arm_barbed', 'double_coil'], 'concertina_coil');
    const hasWarningSign = options.hasWarningSign !== undefined ? Boolean(options.hasWarningSign) : true;
    const hasPerimeterLight = options.hasPerimeterLight !== undefined ? Boolean(options.hasPerimeterLight) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, razorStyle, hasWarningSign, hasPerimeterLight, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        max_security: {
            concrete: '#7D848E', concreteTrim: '#5E6570', steel: '#4D5662',
            iron: '#2F353E', razor: '#C4CDD6', rubber: '#262A30',
            hazard: '#EAB308', beacon: '#FF9E2C'
        },
        rusted_yard: {
            concrete: '#827B72', concreteTrim: '#635C54', steel: '#5B4940',
            iron: '#3A312C', razor: '#A89F96', rubber: '#2A2624',
            hazard: '#D97706', beacon: '#FF9E2C'
        },
        night_lockdown: {
            concrete: '#555E6B', concreteTrim: '#3E4550', steel: '#363E4A',
            iron: '#232830', razor: '#B8C4D0', rubber: '#1D2127',
            hazard: '#EAB308', beacon: '#FF3B30'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.max_security;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        totalH: wallHeight + 0.56,
        baseH: 0.36,
        baseD: 0.30,
        capH: 0.08,
        capD: 0.34,
        postX: 0.88,
        postW: 0.10,
        postD: 0.10,
        railH: 0.052,
        railD: 0.048,
        botRailY: 0.60,
        midRailY: 0.44 + (wallHeight - 0.44) * 0.50,
        topRailY: wallHeight - 0.08,
        rBar: 0.011,
        rBrace: 0.0085,
        rWire: 0.0055,
        rCoil: 0.20,
        rCoilTube: 0.009,
        armLen: 0.46,
        armOutZ: 0.28,
        armRiseY: 0.36
    });

    const matConcrete = makeMat('mat_fence_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.totalH], microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matConcreteTrim = makeMat('mat_fence_concrete_trim', 'stone_mineral', {
        color: pal.concreteTrim, roughness: 0.84, metalness: 0.03,
        aoYRange: [0, L.totalH], microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_fence_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82,
        aoYRange: [0, L.totalH], microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_fence_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matRazor = makeMat('mat_fence_razor', 'secondary_trim', {
        color: pal.razor, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matRubber = makeMat('mat_fence_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.64, metalness: 0.04, microKind: 'rubber'
    });
    const matHazard = makeMat('mat_fence_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.46, metalness: 0.08
    });
    const matBeacon = makeMat('mat_fence_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.10,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.30,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_fence_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#EAB308';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#18181B';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#EAB308';
        ctx.fillRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#18181B';
        for (let i = -h; i < w + h; i += 36) {
            ctx.beginPath();
            ctx.moveTo(i, 18);
            ctx.lineTo(i + 18, 18);
            ctx.lineTo(i - 4, 52);
            ctx.lineTo(i - 22, 52);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#18181B';
        ctx.fillRect(18, 52, w - 36, 4);
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RESTRICTED', w * 0.5, 96, w - 48);
        ctx.fillStyle = '#B91C1C';
        ctx.fillRect(36, 124, w - 72, 46);
        ctx.fillStyle = '#FFFDF5';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('HIGH SECURITY', w * 0.5, 148, w - 84);
        ctx.fillStyle = '#18181B';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('DO NOT CLIMB', w * 0.5, 206, w - 56);
    }, { width: 256, height: 256, roughness: 0.44, metalness: 0.06, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.max_security;
        const b = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_fence_concrete) matByName.mat_fence_concrete.color.set(p.concrete);
        if (matByName.mat_fence_concrete_trim) matByName.mat_fence_concrete_trim.color.set(p.concreteTrim);
        if (matByName.mat_fence_steel) matByName.mat_fence_steel.color.set(p.steel);
        if (matByName.mat_fence_iron) matByName.mat_fence_iron.color.set(p.iron);
        if (matByName.mat_fence_razor) matByName.mat_fence_razor.color.set(p.razor);
        if (matByName.mat_fence_rubber) matByName.mat_fence_rubber.color.set(p.rubber);
        if (matByName.mat_fence_hazard) matByName.mat_fence_hazard.color.set(p.hazard);
        if (matByName.mat_fence_beacon) {
            matByName.mat_fence_beacon.color.set(b);
            setDayEmissive(matByName.mat_fence_beacon, b, 0.30);
            setNightEmissive(matByName.mat_fence_beacon, b, 1.65);
        }
    });

    // 1. Concrete Footing Plinth & Coping Cap (exact 2.000m flat X mating faces)
    const baseGeo = makeRoundedBox(L.wallW, L.baseH, L.baseD, 0.014, { segments: 2, smoothness: 2.4, flatAxes: ['x'] });
    const concreteBase = markNamedPart(makeMesh('fence_concrete_base', baseGeo, matConcrete));
    concreteBase.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(concreteBase);

    const capGeo = makeRoundedBox(L.wallW, L.capH, L.capD, 0.012, { segments: 2, smoothness: 2.5, flatAxes: ['x'] });
    const concreteCap = markNamedPart(makeMesh('fence_concrete_cap', capGeo, matConcreteTrim));
    concreteCap.position.set(0, L.baseH + L.capH * 0.5, 0);
    animGroup.add(concreteCap);

    // Concrete form-tie relief blocks (front + back detail, strictly inset from x = ±1.0)
    const tieGeo = makeRoundedBox(0.24, 0.12, 0.024, 0.008, 1, 2.4);
    const tiePositions = [
        [-0.46, 0.18, L.baseD * 0.5 + 0.006],
        [0.46, 0.18, L.baseD * 0.5 + 0.006],
        [-0.46, 0.18, -(L.baseD * 0.5 + 0.006)],
        [0.46, 0.18, -(L.baseD * 0.5 + 0.006)]
    ];
    for (let i = 0; i < tiePositions.length; i++) {
        const tie = makeMesh(`concrete_relief_${i + 1}`, tieGeo, matConcreteTrim);
        tie.position.set(tiePositions[i][0], tiePositions[i][1], tiePositions[i][2]);
        animGroup.add(tie);
    }
    tieGeo.dispose();

    // 2. Heavy Steel Perimeter Posts, Anchor Plates, Bolts & Gussets (inset at x = ±0.88)
    const postH = L.wallH - (L.baseH + L.capH) + 0.02;
    const postCenterY = L.baseH + L.capH - 0.02 + postH * 0.5;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.014, 2, 2.5));
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.028, 0.18, 0.008, 1, 2.6));
    const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.132, 0.042, 0.132, 0.010, 1, 2.5));
    const boltGeo = makeFaceted(new THREE.CylinderGeometry(0.014, 0.014, 0.022, 6));
    const gussetGeo = makeRoundedBox(0.032, 0.11, 0.15, 0.008, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const post = markNamedPart(makeMesh(`fence_post_${tag}`, postGeo, matSteel));
        post.position.set(px, postCenterY, 0);
        animGroup.add(post);

        const plate = markNamedPart(makeMesh(`post_base_plate_${tag}`, plateGeo, matIron));
        plate.position.set(px, L.baseH + L.capH + 0.008, 0);
        animGroup.add(plate);

        const pCap = makeMesh(`post_cap_${tag}`, postCapGeo, matIron);
        pCap.position.set(px, L.wallH + 0.012, 0);
        animGroup.add(pCap);

        const gusset = makeMesh(`post_gusset_${tag}`, gussetGeo, matIron);
        gusset.position.set(px, L.baseH + L.capH + 0.068, 0);
        animGroup.add(gusset);

        for (const [bi, bx, bz] of [[1, -0.062, 0.062], [2, 0.062, -0.062]]) {
            const bolt = makeMesh(`anchor_bolt_${tag}_${bi}`, boltGeo, matRazor);
            bolt.position.set(px + bx, L.baseH + L.capH + 0.024, bz);
            animGroup.add(bolt);
        }
    }
    postGeo.dispose();
    plateGeo.dispose();
    postCapGeo.dispose();
    boltGeo.dispose();
    gussetGeo.dispose();

    // 3. Horizontal Tension Rails (exact 2.000m flat X mating faces, narrower Z than posts)
    const railGeo = makeRoundedBox(L.wallW, L.railH, L.railD, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
    const railDefs = [
        ['rail_bottom', L.botRailY],
        ['rail_mid', L.midRailY],
        ['rail_top', L.topRailY]
    ];
    for (const [rName, rY] of railDefs) {
        const rail = markNamedPart(makeMesh(rName, railGeo, matSteel));
        rail.position.set(0, rY, 0);
        animGroup.add(rail);
    }
    railGeo.dispose();

    // 4. Vertical Security Bars & Diagonal Cross-Bracing
    const barCount = 7;
    const barSpanY = L.topRailY - L.botRailY + 0.04;
    const barCenterY = (L.topRailY + L.botRailY) * 0.5;
    const barGeo = makeLatheProfile([
        [0, -barSpanY * 0.5],
        [L.rBar, -barSpanY * 0.5],
        [L.rBar, barSpanY * 0.5],
        [0, barSpanY * 0.5]
    ], 8);
    for (let i = 0; i < barCount; i++) {
        const frac = i / (barCount - 1);
        const bx = -0.68 + frac * 1.36;
        const bar = makeMesh(`fence_bar_${i + 1}`, barGeo, matIron);
        bar.position.set(bx, barCenterY, 0);
        animGroup.add(bar);
    }
    barGeo.dispose();

    // Diagonal tension cross-braces offset cleanly to z = -0.028 (clear of vertical bars, embedded into posts)
    const braceZ = -0.028;
    const brace1 = markNamedPart(makeStrutBetween('fence_brace_1',
        [-L.postX, L.botRailY + 0.04, braceZ],
        [L.postX, L.topRailY - 0.04, braceZ],
        L.rBrace, matIron, { embed: 0.025, radialSeg: 8, parent: animGroup }
    ));
    const brace2 = markNamedPart(makeStrutBetween('fence_brace_2',
        [L.postX, L.botRailY + 0.04, braceZ - 0.016],
        [-L.postX, L.topRailY - 0.04, braceZ - 0.016],
        L.rBrace, matIron, { embed: 0.025, radialSeg: 8, parent: animGroup }
    ));
    void brace1;
    void brace2;

    // Horizontal welded mesh wire strands in upper and lower bays
    const wireGeo = makeRoundedBox(L.postX * 2 - 0.04, 0.012, 0.012, 0.004, 1, 2.4);
    const wireYs = [
        L.botRailY + (L.midRailY - L.botRailY) * 0.34,
        L.botRailY + (L.midRailY - L.botRailY) * 0.67,
        L.midRailY + (L.topRailY - L.midRailY) * 0.34,
        L.midRailY + (L.topRailY - L.midRailY) * 0.67
    ];
    for (let i = 0; i < wireYs.length; i++) {
        const wire = makeMesh(`mesh_wire_strand_${i + 1}`, wireGeo, matIron);
        wire.position.set(0, wireYs[i], 0.018);
        animGroup.add(wire);
    }
    wireGeo.dispose();

    // 5. Top Razor Wire / Barbed Outrigger Assembly (Structure Knob: razorStyle)
    const buildConcertinaCoil = (prefix, centerY, centerZ, coilRadius, turns) => {
        const pts = [];
        const samples = 56;
        for (let i = 0; i <= samples; i++) {
            const u = i / samples;
            const ang = u * Math.PI * 2 * turns;
            const x = -0.92 + u * 1.84;
            const y = centerY + Math.sin(ang) * coilRadius;
            const z = centerZ + Math.cos(ang) * coilRadius;
            pts.push([x, y, z]);
        }
        const coilGeo = makeTaperedTube(pts, L.rCoilTube, 56, 5, { profile: 'round', capEnds: true });
        const coilMesh = markNamedPart(makeMesh(`${prefix}_coil`, coilGeo, matRazor));
        animGroup.add(coilMesh);

        const barbGeo = makeFaceted(new THREE.OctahedronGeometry(0.026, 0));
        barbGeo.scale(1.6, 0.45, 0.85);
        for (let b = 0; b < 8; b++) {
            const idx = Math.floor(((b + 0.5) / 8) * samples);
            const p = pts[idx];
            const barb = makeMesh(`${prefix}_blade_${b + 1}`, barbGeo, matRazor);
            barb.position.set(p[0], p[1], p[2]);
            barb.rotation.set(b * 0.7, b * 0.5, 0.3);
            animGroup.add(barb);
        }
        barbGeo.dispose();
    };

    const armBaseY = L.wallH - 0.02;
    if (razorStyle === 'concertina_coil') {
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            makeStrutBetween(`outrigger_arm_${tag}`,
                [sgn * L.postX, armBaseY, 0],
                [sgn * L.postX, armBaseY + L.armRiseY, L.armOutZ],
                [0.026, 0.020], matSteel, { embed: 0.025, radialSeg: 8, parent: animGroup }
            );
        }
        makeStrutBetween('razor_spine_top',
            [-L.postX, armBaseY + L.armRiseY - 0.02, L.armOutZ - 0.015],
            [L.postX, armBaseY + L.armRiseY - 0.02, L.armOutZ - 0.015],
            L.rWire, matIron, { embed: 0.015, radialSeg: 6, parent: animGroup }
        );
        makeStrutBetween('razor_spine_mid',
            [-L.postX, armBaseY + L.armRiseY * 0.52, L.armOutZ * 0.52],
            [L.postX, armBaseY + L.armRiseY * 0.52, L.armOutZ * 0.52],
            L.rWire, matIron, { embed: 0.015, radialSeg: 6, parent: animGroup }
        );
        buildConcertinaCoil('razor_front', armBaseY + L.armRiseY * 0.62, L.armOutZ * 0.56, L.rCoil, 5.5);
    } else if (razorStyle === 'y_arm_barbed') {
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            makeStrutBetween(`y_arm_fwd_${tag}`,
                [sgn * L.postX, armBaseY, 0],
                [sgn * L.postX, armBaseY + L.armRiseY, L.armOutZ * 0.92],
                [0.024, 0.018], matSteel, { embed: 0.025, radialSeg: 8, parent: animGroup }
            );
            makeStrutBetween(`y_arm_aft_${tag}`,
                [sgn * L.postX, armBaseY, 0],
                [sgn * L.postX, armBaseY + L.armRiseY, -L.armOutZ * 0.92],
                [0.024, 0.018], matSteel, { embed: 0.025, radialSeg: 8, parent: animGroup }
            );
        }
        const strandSpecs = [
            [1, 0.52, 1], [2, 0.92, 1], [3, 0.52, -1], [4, 0.92, -1]
        ];
        const barbGeo = makeFaceted(new THREE.OctahedronGeometry(0.024, 0));
        barbGeo.scale(1.4, 0.55, 0.55);
        for (const [si, frac, zDir] of strandSpecs) {
            const sy = armBaseY + L.armRiseY * frac;
            const sz = zDir * L.armOutZ * 0.92 * frac;
            makeStrutBetween(`barbed_strand_${si}`,
                [-L.postX, sy, sz],
                [L.postX, sy, sz],
                L.rWire, matRazor, { embed: 0.015, radialSeg: 6, parent: animGroup }
            );
            for (const [bi, bx] of [[1, -0.42], [2, 0.42]]) {
                const barb = makeMesh(`barbed_knot_${si}_${bi}`, barbGeo, matRazor);
                barb.position.set(bx, sy, sz);
                barb.rotation.set(0.5 * si, 0.4 * bi, 0.7);
                animGroup.add(barb);
            }
        }
        barbGeo.dispose();
    } else {
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            makeStrutBetween(`dbl_arm_fwd_${tag}`,
                [sgn * L.postX, armBaseY, 0],
                [sgn * L.postX, armBaseY + L.armRiseY, L.armOutZ],
                [0.026, 0.020], matSteel, { embed: 0.025, radialSeg: 8, parent: animGroup }
            );
            makeStrutBetween(`dbl_arm_aft_${tag}`,
                [sgn * L.postX, armBaseY, 0],
                [sgn * L.postX, armBaseY + L.armRiseY, -L.armOutZ],
                [0.026, 0.020], matSteel, { embed: 0.025, radialSeg: 8, parent: animGroup }
            );
        }
        makeStrutBetween('razor_spine_fwd',
            [-L.postX, armBaseY + L.armRiseY - 0.02, L.armOutZ - 0.015],
            [L.postX, armBaseY + L.armRiseY - 0.02, L.armOutZ - 0.015],
            L.rWire, matIron, { embed: 0.015, radialSeg: 6, parent: animGroup }
        );
        makeStrutBetween('razor_spine_aft',
            [-L.postX, armBaseY + L.armRiseY - 0.02, -(L.armOutZ - 0.015)],
            [L.postX, armBaseY + L.armRiseY - 0.02, -(L.armOutZ - 0.015)],
            L.rWire, matIron, { embed: 0.015, radialSeg: 6, parent: animGroup }
        );
        buildConcertinaCoil('razor_front', armBaseY + L.armRiseY * 0.60, L.armOutZ * 0.56, L.rCoil * 0.90, 5.0);
        buildConcertinaCoil('razor_rear', armBaseY + L.armRiseY * 0.60, -L.armOutZ * 0.56, L.rCoil * 0.90, 5.0);
    }

    // 6. Warning Sign Plate + Surface Decal + Conduit Junction Box (Structure Knob: hasWarningSign)
    if (hasWarningSign) {
        const signPlate = markNamedPart(makeMesh('warning_sign_plate', makeRoundedBox(0.58, 0.38, 0.016, 0.006, 1, 2.4), matHazard));
        signPlate.position.set(0.06, L.midRailY, 0.044);
        animGroup.add(signPlate);

        mountSurfaceDecal('warning_sign_decal', signPlate, matSignDecal, [0.54, 0.34], {
            face: '+z', surfaceOffset: 0.0045
        });

        for (const [ci, cx] of [[1, -0.14], [2, 0.26]]) {
            makeStrutBetween(`sign_clamp_${ci}`,
                [cx, L.midRailY, 0.012],
                [cx, L.midRailY, 0.042],
                0.014, matIron, { embed: 0.010, radialSeg: 6, parent: animGroup }
            );
        }

        const jBox = markNamedPart(makeMesh('conduit_junction_box', makeRecessedPanel(0.14, 0.19, 0.08, 0.018, 0.024, 0.008), matIron));
        jBox.position.set(L.postX, L.midRailY - 0.16, 0.072);
        animGroup.add(jBox);

        makeStrutBetween('conduit_pipe_lower',
            [L.postX, L.baseH + L.capH, 0.062],
            [L.postX, L.midRailY - 0.24, 0.062],
            0.014, matRubber, { embed: 0.015, radialSeg: 8, parent: animGroup }
        );
    }

    // 7. Asymmetric Perimeter Security Beacon Lamp (Structure Knob: hasPerimeterLight)
    if (hasPerimeterLight) {
        const lampX = -L.postX;
        const lampBaseY = L.topRailY - 0.12;
        const lampHeadY = L.wallH + 0.14;
        const lampHeadZ = 0.22;

        makeStrutBetween('beacon_arm_lower',
            [lampX, lampBaseY, 0.04],
            [lampX, lampHeadY, lampHeadZ * 0.55],
            0.018, matIron, { embed: 0.020, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween('beacon_arm_upper',
            [lampX, lampHeadY, lampHeadZ * 0.50],
            [lampX, lampHeadY - 0.02, lampHeadZ],
            0.016, matIron, { embed: 0.018, radialSeg: 8, parent: animGroup }
        );

        const housingGeo = makeLatheProfile([
            [0, 0.075],
            [0.048, 0.075],
            [0.072, 0.030],
            [0.078, -0.020],
            [0.064, -0.025],
            [0, -0.025]
        ], 12);
        const lampHousing = markNamedPart(makeMesh('perimeter_lamp_housing', housingGeo, matIron));
        lampHousing.position.set(lampX, lampHeadY - 0.03, lampHeadZ);
        animGroup.add(lampHousing);

        const lensGeo = makeLatheProfile([
            [0, 0.0],
            [0.056, 0.0],
            [0.052, -0.055],
            [0.032, -0.088],
            [0, -0.096]
        ], 12);
        const lampLens = markNamedPart(makeMesh('perimeter_lamp_lens', lensGeo, matBeacon, false));
        lampLens.position.set(lampX, lampHeadY - 0.05, lampHeadZ);
        animGroup.add(lampLens);

        const cageRingGeo = new THREE.TorusGeometry(0.062, 0.007, 6, 12);
        cageRingGeo.rotateX(Math.PI * 0.5);
        const cageRing = makeMesh('perimeter_lamp_guard', cageRingGeo, matRazor);
        cageRing.position.set(lampX, lampHeadY - 0.105, lampHeadZ);
        animGroup.add(cageRing);
        cageRingGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.midRailY, 0.08], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_fence_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}