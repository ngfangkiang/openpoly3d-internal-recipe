// Asset: urban_wire_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m grid-locked urban chain-link security fence with concrete curb, barbed-wire top, warning sign & night beacon.

export const meta = {
    id: 'urban_wire_fence',
    name: 'Urban Wire Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'perimeter_barrier', 'tiling_fence'],
    sceneTags: ['urban', 'city', 'wire', 'fence', 'chainlink', 'security', 'industrial', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'urban_galvanized', options: ['urban_galvanized', 'construction_hazard', 'industrial_rust'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fenceHeight: { type: 'number', group: 'proportion', default: 2.4, min: 1.8, max: 3.0, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'barbed_v_arm', options: ['barbed_v_arm', 'barbed_angled', 'flat_rail'] },
        hasWarningSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Urban Security Fence', values: { colorway: 'urban_galvanized', accentColor: '', fenceHeight: 2.4, topTrimStyle: 'barbed_v_arm', hasWarningSign: true, nightMode: false } },
        compact_min: { label: 'Low Park Wire Fence', values: { colorway: 'urban_galvanized', accentColor: '', fenceHeight: 1.8, topTrimStyle: 'flat_rail', hasWarningSign: false, nightMode: false } },
        grand_max: { label: 'Tall Hazard Perimeter', values: { colorway: 'construction_hazard', accentColor: '', fenceHeight: 3.0, topTrimStyle: 'barbed_v_arm', hasWarningSign: true, nightMode: false } },
        night_or_state: { label: 'Night Patrol Beacon', values: { colorway: 'urban_galvanized', accentColor: '#FF9E2C', fenceHeight: 2.4, topTrimStyle: 'barbed_angled', hasWarningSign: true, nightMode: true } },
        alt_silhouette: { label: 'Weathered Alley Fence', values: { colorway: 'industrial_rust', accentColor: '#00E5FF', fenceHeight: 2.6, topTrimStyle: 'barbed_angled', hasWarningSign: false, nightMode: false } }
    },
    relatedAssets: ['urban_security_gate', 'concrete_jersey_barrier', 'industrial_guard_booth', 'street_utility_pole'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['urban_galvanized', 'construction_hazard', 'industrial_rust'], 'urban_galvanized');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fenceHeight = clamp(options.fenceHeight, 1.8, 3.0, 2.4);
    const topTrimStyle = pick(options.topTrimStyle, ['barbed_v_arm', 'barbed_angled', 'flat_rail'], 'barbed_v_arm');
    const hasWarningSign = options.hasWarningSign !== undefined ? Boolean(options.hasWarningSign) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, fenceHeight, topTrimStyle, hasWarningSign, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        urban_galvanized: { concrete: '#808790', curbCap: '#646B74', post: '#58626E', wire: '#A9B4C0', trim: '#3A414A', beacon: '#FF9E2C' },
        construction_hazard: { concrete: '#8B8E92', curbCap: '#D4A24C', post: '#3E454E', wire: '#B4BEC8', trim: '#2E333B', beacon: '#FF9E2C' },
        industrial_rust: { concrete: '#72757A', curbCap: '#595C61', post: '#6C5244', wire: '#8E847C', trim: '#3B3430', beacon: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.urban_galvanized;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        fenceW: 2.0,
        fenceH: fenceHeight,
        curbH: 0.24,
        curbD: 0.26,
        curbCapH: 0.05,
        postX: 0.91,
        rPost: 0.042,
        rRail: 0.022,
        rWire: 0.0055,
        rBarbed: 0.0045,
        rConduit: 0.012,
        rBeacon: 0.048,
        railBotY: 0.34,
        railMidY: 0.34 + (fenceHeight - 0.44) * 0.5,
        railTopY: fenceHeight - 0.08,
        wirePitch: 0.30,
        armLen: 0.34,
        signW: 0.46,
        signH: 0.32,
        signX: -0.26,
        signY: Math.min(fenceHeight - 0.46, 1.48)
    });

    const matConcrete = makeMat('mat_fence_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.89, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.fenceH]
    });
    const matCurbCap = makeMat('mat_fence_curb_cap', 'secondary_trim', {
        color: pal.curbCap, roughness: 0.82, metalness: 0.04,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.fenceH]
    });
    const matPost = makeMat('mat_fence_post', 'primary_surface', {
        color: pal.post, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
        weathering: roleProfile.weatheringPreset || 'subtle', aoYRange: [0, L.fenceH]
    });
    const matWire = makeMat('mat_fence_wire', 'metal_hardware', {
        color: pal.wire, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matTrim = makeMat('mat_fence_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matBeacon = makeMat('mat_fence_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.10,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.60 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.urban_galvanized;
        const b = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_fence_concrete) matByName.mat_fence_concrete.color.set(p.concrete);
        if (matByName.mat_fence_curb_cap) matByName.mat_fence_curb_cap.color.set(p.curbCap);
        if (matByName.mat_fence_post) matByName.mat_fence_post.color.set(p.post);
        if (matByName.mat_fence_wire) matByName.mat_fence_wire.color.set(p.wire);
        if (matByName.mat_fence_trim) matByName.mat_fence_trim.color.set(p.trim);
        if (matByName.mat_fence_beacon) {
            matByName.mat_fence_beacon.color.set(b);
            setDayEmissive(matByName.mat_fence_beacon, b, 0.35);
            setNightEmissive(matByName.mat_fence_beacon, b, 1.60);
        }
    });

    // Primary: Flush 2.000m concrete curb base + stepped chamfered cap
    const curbBase = markNamedPart(makeMesh(
        'fence_curb_base',
        makeRoundedBox(L.fenceW, L.curbH, L.curbD, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matConcrete
    ));
    curbBase.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(curbBase);

    const curbCap = markNamedPart(makeMesh(
        'fence_curb_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.fenceW - 0.008, L.curbCapH, L.curbD - 0.036, 0.010, { segments: 2, smoothness: 2.4 })),
        matCurbCap
    ));
    curbCap.position.set(0, L.curbH + L.curbCapH * 0.5 - 0.006, 0);
    animGroup.add(curbCap);

    // Primary: Left & right tubular steel posts, bolted baseplates & domed post caps
    const postGeo = new THREE.CylinderGeometry(L.rPost, L.rPost * 1.04, L.fenceH - L.curbH + 0.02, 12);
    const baseplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.026, 0.16, 0.008, 2, 2.5));
    const boltGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.022, 6);
    const capGeo = makeLatheProfile([
        [0, 0], [L.rPost * 1.18, 0], [L.rPost * 1.22, 0.024],
        [L.rPost * 0.96, 0.044], [L.rPost * 0.55, 0.062], [0, 0.072]
    ], 12);
    const bandGeo = new THREE.CylinderGeometry(L.rPost + 0.009, L.rPost + 0.009, 0.032, 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const post = markNamedPart(makeMesh(`fence_post_${tag}`, postGeo, matPost));
        post.position.set(px, L.curbH + (L.fenceH - L.curbH) * 0.5 - 0.01, 0);
        animGroup.add(post);

        const baseplate = makeMesh(`fence_baseplate_${tag}`, baseplateGeo, matTrim);
        baseplate.position.set(px, L.curbH + L.curbCapH + 0.005, 0);
        animGroup.add(baseplate);

        for (const [bi, bx, bz] of [[1, -0.052, 0.052], [2, 0.052, 0.052], [3, -0.052, -0.052], [4, 0.052, -0.052]]) {
            const bolt = makeMesh(`fence_bolt_${tag}_${bi}`, boltGeo, matWire);
            bolt.position.set(px + bx, L.curbH + L.curbCapH + 0.020, bz);
            animGroup.add(bolt);
        }

        const cap = makeMesh(`fence_post_cap_${tag}`, capGeo, matTrim);
        cap.position.set(px, L.fenceH - 0.008, 0);
        animGroup.add(cap);

        for (const [ti, ty] of [[1, L.railBotY], [2, L.railMidY], [3, L.railTopY]]) {
            const band = makeMesh(`fence_tension_band_${tag}_${ti}`, bandGeo, matTrim);
            band.position.set(px, ty, 0);
            animGroup.add(band);
        }
    }
    postGeo.dispose();
    baseplateGeo.dispose();
    boltGeo.dispose();
    capGeo.dispose();
    bandGeo.dispose();

    // Primary: Seamless 2.000m horizontal rails (flatAxes: ['x'] for clean modular snapping)
    const railDefs = [
        ['fence_rail_top', L.railTopY, 0.044, 0.044],
        ['fence_rail_mid', L.railMidY, 0.032, 0.034],
        ['fence_rail_bot', L.railBotY, 0.038, 0.038]
    ];
    for (const [rName, rY, rH, rD] of railDefs) {
        const rail = markNamedPart(makeMesh(
            rName,
            makeRoundedBox(L.fenceW, rH, rD, 0.008, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
            matPost
        ));
        rail.position.set(0, rY, 0);
        animGroup.add(rail);
    }

    // Secondary: Center vertical stiffener bar & rear diagonal brace
    const centerBar = markNamedPart(makeMesh(
        'fence_center_stiffener',
        makeRoundedBox(0.030, L.railTopY - L.curbH + 0.02, 0.026, 0.006, 1, 2.4),
        matPost
    ));
    centerBar.position.set(0, L.curbH + (L.railTopY - L.curbH) * 0.5, 0);
    animGroup.add(centerBar);

    makeStrutBetween(
        'fence_rear_brace',
        [-L.postX + 0.02, L.railBotY + 0.04, -0.026],
        [0, L.railMidY, -0.026],
        0.011, matTrim, { embed: 0.012, radialSeg: 6, parent: animGroup }
    );

    // Secondary: True 3D diamond wire mesh lattice (offset +-5mm in Z to prevent coplanar crossing)
    const xSpan = L.postX - L.rPost + 0.012;
    const yBot = L.railBotY;
    const yTop = L.railTopY;
    const cMin = yBot - xSpan;
    const cMax = yTop + xSpan;
    let wireIdx = 0;

    for (let c = cMin + L.wirePitch * 0.5; c < cMax; c += L.wirePitch) {
        const xMinPos = Math.max(-xSpan, yBot - c);
        const xMaxPos = Math.min(xSpan, yTop - c);
        if (xMaxPos - xMinPos > 0.14) {
            wireIdx++;
            makeStrutBetween(
                `fence_wire_a_${wireIdx}`,
                [xMinPos, xMinPos + c, 0.005],
                [xMaxPos, xMaxPos + c, 0.005],
                L.rWire, matWire, { embed: 0.006, radialSeg: 6, parent: animGroup }
            );
        }

        const xMinNeg = Math.max(-xSpan, c - yTop);
        const xMaxNeg = Math.min(xSpan, c - yBot);
        if (xMaxNeg - xMinNeg > 0.14) {
            wireIdx++;
            makeStrutBetween(
                `fence_wire_b_${wireIdx}`,
                [xMinNeg, -xMinNeg + c, -0.005],
                [xMaxNeg, -xMaxNeg + c, -0.005],
                L.rWire, matWire, { embed: 0.006, radialSeg: 6, parent: animGroup }
            );
        }
    }

    // Secondary: Top security barbed-wire extension arms & taut wire strands
    if (topTrimStyle === 'barbed_v_arm' || topTrimStyle === 'barbed_angled') {
        const armAngles = topTrimStyle === 'barbed_v_arm' ? [-0.62, 0.62] : [0.68];
        const barbGeo = new THREE.OctahedronGeometry(0.016, 0);

        for (const [ai, angZ] of armAngles.entries()) {
            const zTip = Math.sin(angZ) * L.armLen;
            const yTip = L.fenceH + Math.cos(angZ) * L.armLen;

            for (const sgn of [-1, 1]) {
                const tag = sgn > 0 ? 'l' : 'r';
                makeStrutBetween(
                    `fence_sec_arm_${tag}_${ai + 1}`,
                    [sgn * L.postX, L.fenceH - 0.02, 0],
                    [sgn * L.postX, yTip, zTip],
                    0.016, matTrim, { embed: 0.014, radialSeg: 8, parent: animGroup }
                );
            }

            for (const [si, frac] of [[1, 0.36], [2, 0.68], [3, 0.96]]) {
                const sy = L.fenceH + Math.cos(angZ) * L.armLen * frac;
                const sz = Math.sin(angZ) * L.armLen * frac;
                makeStrutBetween(
                    `fence_barbed_strand_${ai + 1}_${si}`,
                    [-0.992, sy, sz],
                    [0.992, sy, sz],
                    L.rBarbed, matWire, { embed: 0.002, radialSeg: 6, parent: animGroup }
                );

                for (const [bi, bx] of [[1, -0.58], [2, 0.0], [3, 0.58]]) {
                    const barb = makeMesh(`fence_barb_${ai + 1}_${si}_${bi}`, barbGeo, matWire, false);
                    barb.position.set(bx + (si % 2 === 0 ? 0.14 : -0.14), sy, sz);
                    barb.rotation.set(0.4 * bi, 0.7 * si, 0.3);
                    animGroup.add(barb);
                }
            }
        }
        barbGeo.dispose();
    }

    // Tertiary (Asymmetric Focal): Perimeter security beacon, conduit & junction box on right post
    const beaconX = L.postX;
    const beaconY = topTrimStyle === 'flat_rail' ? L.fenceH + 0.075 : L.railTopY - 0.18;
    const beaconZ = topTrimStyle === 'flat_rail' ? 0 : 0.078;

    if (topTrimStyle !== 'flat_rail') {
        const beaconArm = makeMesh('beacon_mount_arm', makeRoundedBox(0.048, 0.048, 0.09, 0.008, 1, 2.4), matTrim);
        beaconArm.position.set(beaconX, beaconY - 0.03, beaconZ * 0.5);
        animGroup.add(beaconArm);
    }

    const beaconBase = markNamedPart(makeMesh(
        'security_beacon_base',
        makeLatheProfile([[0, 0], [L.rBeacon * 1.15, 0], [L.rBeacon * 1.10, 0.036], [L.rBeacon * 0.88, 0.046], [0, 0.046]], 12),
        matTrim
    ));
    beaconBase.position.set(beaconX, beaconY, beaconZ);
    animGroup.add(beaconBase);

    const beaconLens = markNamedPart(makeMesh(
        'security_beacon_lens',
        makeLatheProfile([[0, 0], [L.rBeacon * 0.82, 0], [L.rBeacon * 0.82, 0.058], [L.rBeacon * 0.62, 0.088], [0, 0.098]], 12),
        matBeacon, false
    ));
    beaconLens.position.set(beaconX, beaconY + 0.042, beaconZ);
    animGroup.add(beaconLens);

    const conduit = makeMesh(
        'beacon_conduit_pipe',
        new THREE.CylinderGeometry(L.rConduit, L.rConduit, beaconY - L.curbH + 0.02, 8),
        matTrim
    );
    conduit.position.set(beaconX - 0.042, L.curbH + (beaconY - L.curbH) * 0.5, -0.028);
    animGroup.add(conduit);

    const jBox = markNamedPart(makeMesh(
        'beacon_junction_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.14, 0.072, 0.010, 2, 2.4)),
        matTrim
    ));
    jBox.position.set(beaconX - 0.042, L.railMidY - 0.16, -0.044);
    animGroup.add(jBox);

    // Tertiary (Structure Knob): Urban restricted-area metal warning signboard + back clamps + decal
    if (hasWarningSign) {
        const signPlate = markNamedPart(makeMesh(
            'fence_warning_sign',
            bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, 0.016, 0.006, 1, 2.5)),
            matWire
        ));
        signPlate.position.set(L.signX, L.signY, 0.026);
        animGroup.add(signPlate);

        for (const [ci, cyOff] of [[1, 0.095], [2, -0.095]]) {
            const backBar = makeMesh(
                `fence_sign_bracket_${ci}`,
                makeRoundedBox(L.signW * 0.86, 0.026, 0.024, 0.005, 1, 2.4),
                matTrim
            );
            backBar.position.set(L.signX, L.signY + cyOff, 0.006);
            animGroup.add(backBar);
        }

        const matSignDecal = makeCanvasDecal('decal_warning_sign', (ctx, w, h) => {
            ctx.fillStyle = '#E8B931';
            ctx.fillRect(0, 0, w, h);

            ctx.fillStyle = '#1E2228';
            ctx.fillRect(10, 10, w - 20, h - 20);
            ctx.fillStyle = '#F2C94C';
            ctx.fillRect(18, 18, w - 36, h - 36);

            // Top dark header band
            ctx.fillStyle = '#1E2228';
            ctx.fillRect(18, 18, w - 36, h * 0.30);

            // Hazard warning text
            ctx.fillStyle = '#F2C94C';
            ctx.font = 'bold 42px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('CAUTION', w * 0.5, 18 + h * 0.15, w * 0.80);

            // Warning triangle
            ctx.fillStyle = '#1E2228';
            ctx.beginPath();
            ctx.moveTo(w * 0.5, h * 0.42);
            ctx.lineTo(w * 0.62, h * 0.68);
            ctx.lineTo(w * 0.38, h * 0.68);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = '#F2C94C';
            ctx.font = 'bold 34px sans-serif';
            ctx.fillText('!', w * 0.5, h * 0.59, w * 0.20);

            ctx.fillStyle = '#1E2228';
            ctx.font = 'bold 26px sans-serif';
            ctx.fillText('RESTRICTED AREA', w * 0.5, h * 0.82, w * 0.82);
        }, { width: 320, height: 224, roughness: 0.44, metalness: 0.12, transparent: false });

        mountSurfaceDecal('fence_warning_decal', signPlate, matSignDecal, [L.signW * 0.92, L.signH * 0.90], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_fence_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}