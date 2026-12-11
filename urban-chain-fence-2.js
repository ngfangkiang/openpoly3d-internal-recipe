// Asset: urban_chain_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m urban chain-link perimeter fence with precast curb, 3D woven diamond mesh,
// configurable security topping (barbed outrigger / concertina coil / flat rail), and warning sign.

export const meta = {
    id: 'urban_chain_fence',
    name: 'Urban Chain-Link Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'perimeter_barrier', 'tiling_fence'],
    sceneTags: ['urban', 'city', 'fence', 'chainlink', 'barrier', 'modular', 'industrial', 'security'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'galvanized_urban', options: ['galvanized_urban', 'hazard_construction', 'matte_black_park'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.2, min: 1.8, max: 2.6, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'barbed_outtrigger', options: ['barbed_outtrigger', 'flat_rail', 'concertina_coil'] },
        hasWarningSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Urban Barbed Fence', values: { colorway: 'galvanized_urban', accentColor: '', wallHeight: 2.2, topTrimStyle: 'barbed_outtrigger', hasWarningSign: true, nightMode: false } },
        compact_min: { label: 'Low Park Fence', values: { colorway: 'matte_black_park', accentColor: '', wallHeight: 1.8, topTrimStyle: 'flat_rail', hasWarningSign: false, nightMode: false } },
        grand_max: { label: 'High Security Coil', values: { colorway: 'hazard_construction', accentColor: '', wallHeight: 2.6, topTrimStyle: 'concertina_coil', hasWarningSign: true, nightMode: false } },
        night_or_state: { label: 'Night Perimeter Beacon', values: { colorway: 'galvanized_urban', accentColor: '#FF9E2C', wallHeight: 2.4, topTrimStyle: 'barbed_outtrigger', hasWarningSign: true, nightMode: true } },
        alt_silhouette: { label: 'Hazard Coil Barrier', values: { colorway: 'hazard_construction', accentColor: '#FF9E2C', wallHeight: 2.0, topTrimStyle: 'concertina_coil', hasWarningSign: false, nightMode: false } }
    },
    relatedAssets: ['urban_chain_gate', 'concrete_jersey_barrier', 'urban_street_bollard', 'industrial_security_booth'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['galvanized_urban', 'hazard_construction', 'matte_black_park'], 'galvanized_urban');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 1.8, 2.6, 2.2);
    const topTrimStyle = pick(options.topTrimStyle, ['barbed_outtrigger', 'flat_rail', 'concertina_coil'], 'barbed_outtrigger');
    const hasWarningSign = options.hasWarningSign !== undefined ? Boolean(options.hasWarningSign) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasWarningSign, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        galvanized_urban: {
            steel: '#A6B2BE',
            wire: '#BCC7D2',
            hardware: '#3E4650',
            concrete: '#7D848D',
            curbTrim: '#636A73',
            signBg: '#E6B422',
            accent: '#FF9E2C'
        },
        hazard_construction: {
            steel: '#D99B26',
            wire: '#9EA8B2',
            hardware: '#2E343B',
            concrete: '#737982',
            curbTrim: '#595F68',
            signBg: '#E07A22',
            accent: '#FF6B2C'
        },
        matte_black_park: {
            steel: '#3A414B',
            wire: '#58626E',
            hardware: '#252A30',
            concrete: '#828890',
            curbTrim: '#686F78',
            signBg: '#D8B23A',
            accent: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.galvanized_urban;
    const beaconHex = resolveHex(accentColor, pal.accent);

    const isTallTop = topTrimStyle !== 'flat_rail';
    const topExtensionH = topTrimStyle === 'concertina_coil' ? 0.34 : (topTrimStyle === 'barbed_outtrigger' ? 0.30 : 0.0);
    const fenceBodyTopY = wallHeight - topExtensionH;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        curbH: 0.22,
        curbCapH: 0.04,
        curbTopY: 0.26,
        curbD: 0.24,
        curbCapD: 0.196,
        postX: 0.935,
        rPost: 0.042,
        rMidPost: 0.030,
        rRail: 0.022,
        rWire: 0.0055,
        rBolt: 0.009,
        railBotY: 0.34,
        railTopY: fenceBodyTopY - 0.04,
        railMidY: 0.34 + (fenceBodyTopY - 0.38) * 0.5,
        postTopY: fenceBodyTopY,
        meshXMin: -0.90,
        meshXMax: 0.90,
        wirePitch: 0.24,
        topExtH: topExtensionH,
        isTallTop
    });

    const matConcrete = makeMat('mat_fence_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.02,
        aoYRange: [0, L.wallH],
        weathering: roleProfile.weatheringPreset
    });
    const matCurbTrim = makeMat('mat_fence_curb_trim', 'stone_mineral', {
        color: pal.curbTrim,
        roughness: 0.86,
        metalness: 0.03,
        aoYRange: [0, L.wallH]
    });
    const matSteel = makeMat('mat_fence_steel', 'primary_surface', {
        color: pal.steel,
        roughness: colorway === 'matte_black_park' ? 0.48 : 0.30,
        metalness: colorway === 'matte_black_park' ? 0.42 : 0.56,
        hdrMetalness: colorway === 'matte_black_park' ? 0.68 : 0.88,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'metal'
    });
    const matWire = makeMat('mat_fence_wire', 'secondary_trim', {
        color: pal.wire,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.86
    });
    const matHardware = makeMat('mat_fence_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.32,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matBeacon = makeMat('mat_fence_beacon', 'emissive_core', {
        color: beaconHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: beaconHex,
        emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: beaconHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: beaconHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_fence_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = '#1E232A';
        const stripeW = 36;
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx + stripeW, 0);
            ctx.lineTo(sx + stripeW - 44, 44);
            ctx.lineTo(sx - 44, 44);
            ctx.closePath();
            ctx.fill();

            ctx.beginPath();
            ctx.moveTo(sx, h - 44);
            ctx.lineTo(sx + stripeW, h - 44);
            ctx.lineTo(sx + stripeW - 44, h);
            ctx.lineTo(sx - 44, h);
            ctx.closePath();
            ctx.fill();
        }

        ctx.strokeStyle = '#1E232A';
        ctx.lineWidth = 14;
        ctx.strokeRect(18, 52, w - 36, h - 104);

        ctx.fillStyle = '#1E232A';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 76);
        ctx.lineTo(w * 0.5 + 56, 172);
        ctx.lineTo(w * 0.5 - 56, 172);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = pal.signBg;
        ctx.fillRect(w * 0.5 - 7, 106, 14, 34);
        ctx.beginPath();
        ctx.arc(w * 0.5, 154, 8, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#1E232A';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 54px sans-serif';
        ctx.fillText('CAUTION', w * 0.5, 214, w - 72);
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('RESTRICTED AREA', w * 0.5, 256, w - 72);
    }, { width: 512, height: 340, roughness: 0.44, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.galvanized_urban;
        const b = rHex(applied.accentColor, p.accent);
        const isMatte = applied.colorway === 'matte_black_park';
        if (matByName.mat_fence_concrete) matByName.mat_fence_concrete.color.set(p.concrete);
        if (matByName.mat_fence_curb_trim) matByName.mat_fence_curb_trim.color.set(p.curbTrim);
        if (matByName.mat_fence_steel) {
            matByName.mat_fence_steel.color.set(p.steel);
            setBasePbr(matByName.mat_fence_steel, {
                roughness: isMatte ? 0.48 : 0.30,
                metalness: isMatte ? 0.42 : 0.56,
                hdrMetalness: isMatte ? 0.68 : 0.88
            });
        }
        if (matByName.mat_fence_wire) matByName.mat_fence_wire.color.set(p.wire);
        if (matByName.mat_fence_hardware) matByName.mat_fence_hardware.color.set(p.hardware);
        if (matByName.mat_fence_beacon) {
            matByName.mat_fence_beacon.color.set(b);
            setDayEmissive(matByName.mat_fence_beacon, b, 0.22);
            setNightEmissive(matByName.mat_fence_beacon, b, 1.65);
        }
    });

    // 1. Precast concrete curb plinth (exact 2.000m flat X mating faces)
    const curbBase = markNamedPart(makeMesh(
        'fence_curb_base',
        makeRoundedBox(L.wallW, L.curbH, L.curbD, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matConcrete
    ));
    curbBase.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(curbBase);

    const curbCap = markNamedPart(makeMesh(
        'fence_curb_cap',
        makeRoundedBox(L.wallW, L.curbCapH, L.curbCapD, 0.010, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
        matCurbTrim
    ));
    curbCap.position.set(0, L.curbH + L.curbCapH * 0.5, 0);
    animGroup.add(curbCap);

    // Anti-tiling concrete expansion ribs on front & back
    const ribGeo = makeRoundedBox(0.055, L.curbH - 0.036, 0.022, 0.006, 1, 2.4);
    for (const [idx, rx] of [-0.52, 0.48].entries()) {
        for (const [sIdx, sz] of [1, -1].entries()) {
            const rib = makeMesh(`curb_rib_${idx + 1}_${sIdx === 0 ? 'f' : 'b'}`, ribGeo, matCurbTrim);
            rib.position.set(rx, L.curbH * 0.5, sz * (L.curbD * 0.5 + 0.004));
            animGroup.add(rib);
        }
    }
    ribGeo.dispose();

    // 2. Tubular steel end posts & center mullion post + bolted baseplates
    const postH = L.postTopY - L.curbTopY;
    const endPostProfile = [
        [0, 0],
        [L.rPost + 0.012, 0],
        [L.rPost + 0.012, 0.05],
        [L.rPost, 0.065],
        [L.rPost, postH],
        [0, postH]
    ];
    const endPostGeo = bakeConvexEdgeHighlight(makeLatheProfile(endPostProfile, 12));

    const capDomeGeo = makeLatheProfile([
        [0, 0],
        [L.rPost + 0.007, 0],
        [L.rPost + 0.007, 0.022],
        [L.rPost * 0.78, 0.044],
        [0, 0.054]
    ], 12);

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.114, 0.022, 0.144, 0.006, 1, 2.5));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018, 6);
    const bandGeo = new THREE.TorusGeometry(L.rPost + 0.006, 0.009, 6, 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        const px = sgn * L.postX;

        const post = markNamedPart(makeMesh(`fence_post_${tag}`, endPostGeo, matSteel));
        post.position.set(px, L.curbTopY, 0);
        animGroup.add(post);

        const cap = makeMesh(`fence_post_cap_${tag}`, capDomeGeo, matHardware);
        cap.position.set(px, L.postTopY - 0.006, 0);
        animGroup.add(cap);

        const plate = makeMesh(`fence_baseplate_${tag}`, plateGeo, matHardware);
        plate.position.set(px, L.curbTopY + 0.011, 0);
        animGroup.add(plate);

        for (const [bi, [bx, bz]] of [[-0.038, 0.048], [0.038, 0.048], [-0.038, -0.048], [0.038, -0.048]].entries()) {
            const bolt = makeMesh(`fence_bolt_${tag}_${bi + 1}`, boltGeo, matSteel);
            bolt.position.set(px + bx, L.curbTopY + 0.026, bz);
            animGroup.add(bolt);
        }

        for (const [ci, cy] of [L.railBotY, L.railMidY, L.railTopY].entries()) {
            const band = makeMesh(`fence_collar_${tag}_${ci + 1}`, bandGeo, matHardware);
            band.rotation.x = Math.PI * 0.5;
            band.position.set(px, cy, 0);
            animGroup.add(band);
        }
    }
    endPostGeo.dispose();
    capDomeGeo.dispose();
    plateGeo.dispose();
    bandGeo.dispose();

    // Center stabilizer mullion post
    const midPostGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rMidPost + 0.008, 0],
        [L.rMidPost + 0.008, 0.04],
        [L.rMidPost, 0.055],
        [L.rMidPost, postH],
        [0, postH]
    ], 10));
    const midPost = markNamedPart(makeMesh('fence_post_mid', midPostGeo, matSteel));
    midPost.position.set(0, L.curbTopY, 0);
    animGroup.add(midPost);
    midPostGeo.dispose();

    const midPlate = makeMesh('fence_baseplate_mid', makeRoundedBox(0.092, 0.020, 0.116, 0.006, 1, 2.5), matHardware);
    midPlate.position.set(0, L.curbTopY + 0.010, 0);
    animGroup.add(midPlate);
    for (const [bi, bz] of [-0.036, 0.036].entries()) {
        const mb = makeMesh(`fence_bolt_mid_${bi + 1}`, boltGeo, matSteel);
        mb.position.set(0, L.curbTopY + 0.024, bz);
        animGroup.add(mb);
    }
    boltGeo.dispose();

    // 3. Horizontal rails spanning exact 2.000m (flat X mating faces) + upper corner gusset braces
    const topRail = markNamedPart(makeMesh(
        'fence_rail_top',
        makeRoundedBox(L.wallW, L.rRail * 2.1, L.rRail * 2.1, L.rRail * 0.85, { segments: 2, smoothness: 2.4, flatAxes: ['x'] }),
        matSteel
    ));
    topRail.position.set(0, L.railTopY, 0);
    animGroup.add(topRail);

    const midRail = markNamedPart(makeMesh(
        'fence_rail_mid',
        makeRoundedBox(L.wallW, L.rRail * 1.45, L.rRail * 1.45, L.rRail * 0.6, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
        matSteel
    ));
    midRail.position.set(0, L.railMidY, 0);
    animGroup.add(midRail);

    const botRail = markNamedPart(makeMesh(
        'fence_rail_bot',
        makeRoundedBox(L.wallW, L.rRail * 1.65, L.rRail * 1.65, L.rRail * 0.65, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
        matSteel
    ));
    botRail.position.set(0, L.railBotY, 0);
    animGroup.add(botRail);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        makeStrutBetween(
            `fence_brace_${tag}`,
            [sgn * L.postX, L.railTopY - 0.30, 0],
            [sgn * (L.postX - 0.28), L.railTopY, 0],
            0.015,
            matHardware,
            { embed: 0.016, radialSeg: 6, parent: animGroup }
        );
    }

    // 4. Sculpted 3D woven diamond chain-link wire lattice (Z-offset ±0.006m for zero coplanar Z-fighting)
    const yMin = L.railBotY + 0.012;
    const yMax = L.railTopY - 0.012;
    const cStartPos = Math.floor((yMin - L.meshXMax) / L.wirePitch) * L.wirePitch;
    const cEndPos = Math.ceil((yMax - L.meshXMin) / L.wirePitch) * L.wirePitch;
    let wireIdx = 0;

    for (let c = cStartPos; c <= cEndPos + 0.001; c += L.wirePitch) {
        const x0 = Math.max(L.meshXMin, yMin - c);
        const x1 = Math.min(L.meshXMax, yMax - c);
        if (x1 - x0 > 0.08) {
            wireIdx++;
            makeStrutBetween(
                `chain_wire_p_${wireIdx}`,
                [x0, x0 + c, 0.006],
                [x1, x1 + c, 0.006],
                L.rWire,
                matWire,
                { embed: 0.014, radialSeg: 6, parent: animGroup }
            );
        }
    }

    const cStartNeg = Math.floor((yMin + L.meshXMin) / L.wirePitch) * L.wirePitch;
    const cEndNeg = Math.ceil((yMax + L.meshXMax) / L.wirePitch) * L.wirePitch;
    let wireNegIdx = 0;

    for (let c = cStartNeg; c <= cEndNeg + 0.001; c += L.wirePitch) {
        const x0 = Math.max(L.meshXMin, c - yMax);
        const x1 = Math.min(L.meshXMax, c - yMin);
        if (x1 - x0 > 0.08) {
            wireNegIdx++;
            makeStrutBetween(
                `chain_wire_n_${wireNegIdx}`,
                [x0, c - x0, -0.006],
                [x1, c - x1, -0.006],
                L.rWire,
                matWire,
                { embed: 0.014, radialSeg: 6, parent: animGroup }
            );
        }
    }

    // 5. Security top trim structure (barbed_outtrigger | concertina_coil | flat_rail)
    const postXs = [-L.postX, 0, L.postX];
    if (topTrimStyle === 'barbed_outtrigger') {
        const armDz = 0.22;
        const armDy = L.topExtH;
        for (const [ai, px] of postXs.entries()) {
            makeStrutBetween(
                `outrigger_arm_${ai + 1}`,
                [px, L.postTopY - 0.02, 0],
                [px, L.postTopY + armDy, armDz],
                0.017,
                matHardware,
                { embed: 0.018, radialSeg: 6, parent: animGroup }
            );
        }
        const barbGeo = makeFaceted(new THREE.OctahedronGeometry(0.018, 0));
        const strandFracs = [0.35, 0.68, 0.96];
        for (const [si, frac] of strandFracs.entries()) {
            const sy = L.postTopY + armDy * frac;
            const sz = armDz * frac;
            const strand = markNamedPart(makeMesh(
                `barbed_strand_${si + 1}`,
                makeRoundedBox(1.992, 0.010, 0.010, 0.004, { segments: 1, smoothness: 2.2, flatAxes: ['x'] }),
                matWire
            ));
            strand.position.set(0, sy, sz);
            animGroup.add(strand);

            for (let bx = -0.78 + si * 0.09; bx <= 0.80; bx += 0.34) {
                const barb = makeMesh(`barb_cluster_${si + 1}_${Math.round((bx + 1) * 100)}`, barbGeo, matHardware);
                barb.position.set(bx, sy, sz);
                barb.rotation.set(0.5, si * 0.7, 0.6);
                animGroup.add(barb);
            }
        }
        barbGeo.dispose();
    } else if (topTrimStyle === 'concertina_coil') {
        const ySpanZ = 0.16;
        const yTopH = L.topExtH * 0.78;
        for (const [ai, px] of postXs.entries()) {
            makeStrutBetween(`y_arm_f_${ai + 1}`, [px, L.postTopY - 0.02, 0], [px, L.postTopY + yTopH, ySpanZ], 0.015, matHardware, { embed: 0.016, radialSeg: 6, parent: animGroup });
            makeStrutBetween(`y_arm_b_${ai + 1}`, [px, L.postTopY - 0.02, 0], [px, L.postTopY + yTopH, -ySpanZ], 0.015, matHardware, { embed: 0.016, radialSeg: 6, parent: animGroup });
        }
        const coilPts = [];
        const turns = 7;
        const steps = 68;
        const rCoil = 0.135;
        const coilCenterY = L.postTopY + L.topExtH * 0.56;
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const ang = t * Math.PI * 2 * turns;
            coilPts.push([
                -0.96 + t * 1.92,
                coilCenterY + Math.sin(ang) * rCoil,
                Math.cos(ang) * rCoil
            ]);
        }
        const coilGeo = makeTaperedTube(coilPts, 0.010, 64, 6, { profile: 'round' });
        const coilMesh = markNamedPart(makeMesh('fence_concertina_coil', coilGeo, matWire));
        animGroup.add(coilMesh);
        coilGeo.dispose();

        for (const [gi, gz] of [-ySpanZ, ySpanZ].entries()) {
            const guide = makeMesh(
                `coil_guide_wire_${gi + 1}`,
                makeRoundedBox(1.992, 0.009, 0.009, 0.003, { segments: 1, smoothness: 2.2, flatAxes: ['x'] }),
                matHardware
            );
            guide.position.set(0, L.postTopY + yTopH, gz);
            animGroup.add(guide);
        }
    } else {
        const finialGeo = makeLatheProfile([
            [0, 0],
            [0.036, 0.012],
            [0.044, 0.036],
            [0.032, 0.062],
            [0, 0.074]
        ], 10);
        for (const [fi, px] of postXs.entries()) {
            const fin = makeMesh(`fence_finial_${fi + 1}`, finialGeo, matHardware);
            fin.position.set(px, L.postTopY + 0.036, 0);
            animGroup.add(fin);
        }
        finialGeo.dispose();
    }

    // 6. Asymmetric urban caution sign plaque + rear mounting clamps + security conduit beacon
    if (hasWarningSign) {
        const signX = -0.34;
        const signY = L.railMidY + 0.24;
        const signW = 0.52;
        const signH = 0.35;

        const signPlate = markNamedPart(makeMesh(
            'fence_warning_sign',
            bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.016, 0.006, 1, 2.5)),
            matHardware
        ));
        signPlate.position.set(signX, signY, 0.038);
        animGroup.add(signPlate);

        mountSurfaceDecal('fence_sign_decal', signPlate, matSignDecal, [signW - 0.04, signH - 0.04], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });

        const backClamp = makeMesh('sign_back_clamp', makeRoundedBox(signW * 0.72, 0.056, 0.018, 0.005, 1, 2.4), matHardware);
        backClamp.position.set(signX, signY, -0.028);
        animGroup.add(backClamp);

        for (const [bi, bx] of [signX - 0.14, signX + 0.14].entries()) {
            makeStrutBetween(`sign_standoff_${bi + 1}`, [bx, signY, -0.026], [bx, signY, 0.034], 0.010, matSteel, { embed: 0.008, radialSeg: 6, parent: animGroup });
        }

        // Security conduit junction box + compact beacon light on right end post (localized night accent)
        const boxY = L.railTopY - 0.18;
        const jBox = markNamedPart(makeMesh(
            'security_junction_box',
            makeRoundedBox(0.088, 0.125, 0.072, 0.010, 1, 2.5),
            matHardware
        ));
        jBox.position.set(L.postX - 0.068, boxY, -0.046);
        animGroup.add(jBox);

        const beaconLens = markNamedPart(makeMesh(
            'security_beacon_lens',
            makeLatheProfile([[0, 0], [0.024, 0], [0.024, 0.024], [0.018, 0.042], [0, 0.048]], 10),
            matBeacon,
            false
        ));
        beaconLens.position.set(L.postX - 0.068, boxY + 0.060, -0.046);
        animGroup.add(beaconLens);

        makeStrutBetween(
            'security_conduit_pipe',
            [L.postX - 0.068, boxY - 0.058, -0.046],
            [L.postX - 0.068, L.curbTopY - 0.01, -0.046],
            0.011,
            matSteel,
            { embed: 0.014, radialSeg: 6, parent: animGroup }
        );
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