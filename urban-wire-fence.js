// Asset: urban_wire_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m urban chain-link security fence with concrete curb, 3D diamond wire lattice,
// optional angled barbed arms / concertina razor coil, warning sign decal, and status beacon.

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
    sceneTags: ['urban', 'wire', 'fence', 'chainlink', 'security', 'city', 'boundary', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'galvanized_steel', options: ['galvanized_steel', 'industrial_hazard', 'matte_tactical'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fenceHeight: { type: 'number', group: 'proportion', default: 2.2, min: 1.8, max: 2.6, step: 0.2 },
        topSecurityStyle: { type: 'select', group: 'structure', default: 'barbed_arms', options: ['none', 'barbed_arms', 'razor_coil'] },
        hasWarningSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Galvanized Barbed Fence', values: { colorway: 'galvanized_steel', accentColor: '', fenceHeight: 2.2, topSecurityStyle: 'barbed_arms', hasWarningSign: true, nightMode: false } },
        compact_min: { label: 'Low Civic Mesh Fence', values: { colorway: 'galvanized_steel', accentColor: '', fenceHeight: 1.8, topSecurityStyle: 'none', hasWarningSign: false, nightMode: false } },
        grand_max: { label: 'High-Security Razor Fence', values: { colorway: 'industrial_hazard', accentColor: '', fenceHeight: 2.6, topSecurityStyle: 'razor_coil', hasWarningSign: true, nightMode: false } },
        night_or_state: { label: 'Tactical Night Perimeter', values: { colorway: 'matte_tactical', accentColor: '#FF9E2C', fenceHeight: 2.2, topSecurityStyle: 'barbed_arms', hasWarningSign: false, nightMode: true } },
        alt_silhouette: { label: 'Hazard Razor Barrier', values: { colorway: 'industrial_hazard', accentColor: '#FF3B30', fenceHeight: 2.4, topSecurityStyle: 'razor_coil', hasWarningSign: false, nightMode: false } }
    },
    relatedAssets: ['urban_security_gate', 'concrete_jersey_barrier', 'industrial_watch_lamp', 'construction_warning_cone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeLatheProfile,
        makeBeveledExtrude, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['galvanized_steel', 'industrial_hazard', 'matte_tactical'], 'galvanized_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fenceHeight = clamp(options.fenceHeight, 1.8, 2.6, 2.2);
    const topSecurityStyle = pick(options.topSecurityStyle, ['none', 'barbed_arms', 'razor_coil'], 'barbed_arms');
    const hasWarningSign = options.hasWarningSign !== undefined ? Boolean(options.hasWarningSign) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, fenceHeight, topSecurityStyle, hasWarningSign, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        galvanized_steel: { concrete: '#8B919A', coping: '#737982', post: '#A8B3BE', wire: '#C4CDD6', iron: '#3A414A', hazard: '#E5B22A', beacon: '#FF9E2C' },
        industrial_hazard: { concrete: '#7D828A', coping: '#5F656E', post: '#505862', wire: '#AEB8C2', iron: '#2B3038', hazard: '#F2B705', beacon: '#FF4D3B' },
        matte_tactical: { concrete: '#646A73', coping: '#4B5058', post: '#3E464E', wire: '#7E8892', iron: '#23282E', hazard: '#D9822B', beacon: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.galvanized_steel;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        wallW: 2.0,
        fenceH: fenceHeight,
        curbH: 0.16,
        copingH: 0.04,
        curbTopY: 0.20,
        curbD: 0.22,
        copingD: 0.24,
        postX: 0.92,
        rPost: 0.040,
        rMidPost: 0.026,
        railTopY: fenceHeight - 0.08,
        railMidY: 0.20 + (fenceHeight - 0.28) * 0.50,
        railBotY: 0.28,
        railSize: 0.036,
        rWire: 0.0065,
        wireStep: 0.23,
        wireMinX: -0.89,
        wireMaxX: 0.89,
        armLen: 0.34,
        armAngle: 0.72,
        rCoil: 0.145
    });

    const matConcrete = makeMat('mat_fence_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset, aoYRange: [0, L.fenceH]
    });
    const matCoping = makeMat('mat_fence_coping', 'stone_mineral', {
        color: pal.coping, roughness: 0.84, metalness: 0.03,
        microKind: 'stone', weathering: roleProfile.weatheringPreset, aoYRange: [0, L.fenceH]
    });
    const matPost = makeMat('mat_fence_post', 'metal_hardware', {
        color: pal.post, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86,
        microKind: 'metal', aoYRange: [0, L.fenceH]
    });
    const matWire = makeMat('mat_fence_wire', 'metal_hardware', {
        color: pal.wire, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_fence_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.82
    });
    const matHazard = makeMat('mat_fence_hazard', 'primary_surface', {
        color: pal.hazard, roughness: 0.46, metalness: 0.08
    });
    const matBeacon = makeMat('mat_fence_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.10,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.25,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_fence_sign_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const pad = 8;
        ctx.fillStyle = '#F2B705';
        ctx.beginPath();
        ctx.roundRect(pad, pad, w - pad * 2, h - pad * 2, 12);
        ctx.fill();
        ctx.lineWidth = 6;
        ctx.strokeStyle = '#1D2126';
        ctx.stroke();

        ctx.fillStyle = '#1D2126';
        ctx.fillRect(pad + 6, pad + 6, w - (pad + 6) * 2, 34);
        ctx.fillStyle = '#F2B705';
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAUTION', w * 0.5, pad + 24, w - 36);

        ctx.beginPath();
        ctx.moveTo(w * 0.5, 62);
        ctx.lineTo(w * 0.5 + 34, 122);
        ctx.lineTo(w * 0.5 - 34, 122);
        ctx.closePath();
        ctx.fillStyle = '#1D2126';
        ctx.fill();
        ctx.fillStyle = '#F2B705';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('!', w * 0.5, 104, 24);

        ctx.fillStyle = '#1D2126';
        ctx.font = 'bold 17px sans-serif';
        ctx.fillText('RESTRICTED AREA', w * 0.5, h - 30, w - 36);
    }, { width: 256, height: 192, roughness: 0.42, metalness: 0.06, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.galvanized_steel;
        const b = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_fence_concrete) matByName.mat_fence_concrete.color.set(p.concrete);
        if (matByName.mat_fence_coping) matByName.mat_fence_coping.color.set(p.coping);
        if (matByName.mat_fence_post) matByName.mat_fence_post.color.set(p.post);
        if (matByName.mat_fence_wire) matByName.mat_fence_wire.color.set(p.wire);
        if (matByName.mat_fence_iron) matByName.mat_fence_iron.color.set(p.iron);
        if (matByName.mat_fence_hazard) matByName.mat_fence_hazard.color.set(p.hazard);
        if (matByName.mat_fence_beacon) {
            matByName.mat_fence_beacon.color.set(b);
            setDayEmissive(matByName.mat_fence_beacon, b, 0.25);
            setNightEmissive(matByName.mat_fence_beacon, b, 1.65);
        }
    });

    // 1. Seamless 2.000m Concrete Curb & Coping Base
    const curbBase = markNamedPart(makeMesh(
        'fence_curb_base',
        makeRoundedBox(L.wallW, L.curbH, L.curbD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matConcrete
    ));
    curbBase.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(curbBase);

    const curbCoping = markNamedPart(makeMesh(
        'fence_curb_coping',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.copingH, L.copingD, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] })),
        matCoping
    ));
    curbCoping.position.set(0, L.curbH + L.copingH * 0.5, 0);
    animGroup.add(curbCoping);

    const curbBlockGeo = makeRoundedBox(0.32, 0.08, 0.018, 0.006, 1, 2.4);
    for (const [bi, bx, bz] of [[1, -0.52, L.curbD * 0.5 + 0.006], [2, 0.46, L.curbD * 0.5 + 0.006], [3, -0.34, -L.curbD * 0.5 - 0.006]]) {
        const block = makeMesh(`curb_relief_${bi}`, curbBlockGeo, matCoping);
        block.position.set(bx, L.curbH * 0.48, bz);
        animGroup.add(block);
    }
    curbBlockGeo.dispose();

    // 2. Vertical Tubular Steel Posts, Flanges, Anchor Bolts & Caps
    const postH = L.fenceH - L.curbTopY + 0.02;
    const outerPostGeo = makeLatheProfile([
        [0, 0],
        [L.rPost * 1.18, 0],
        [L.rPost * 1.18, 0.035],
        [L.rPost, 0.045],
        [L.rPost, postH - 0.04],
        [L.rPost * 1.16, postH - 0.032],
        [L.rPost * 1.12, postH - 0.008],
        [L.rPost * 0.65, postH + 0.018],
        [0, postH + 0.024]
    ], 14);
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, 0.024, 0.15, 0.008, 1, 2.5));
    const boltGeo = new THREE.CylinderGeometry(0.010, 0.010, 0.018, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const px = sgn * L.postX;
        const post = markNamedPart(makeMesh(`fence_post_${tag}`, outerPostGeo, matPost));
        post.position.set(px, L.curbTopY - 0.01, 0);
        animGroup.add(post);

        const flange = makeMesh(`post_flange_${tag}`, flangeGeo, matIron);
        flange.position.set(px, L.curbTopY + 0.008, 0);
        animGroup.add(flange);

        for (const [bx, bz, idx] of [[-0.044, -0.052, 1], [0.044, -0.052, 2], [-0.044, 0.052, 3], [0.044, 0.052, 4]]) {
            const bolt = makeMesh(`post_bolt_${tag}_${idx}`, boltGeo, matPost);
            bolt.position.set(px + bx, L.curbTopY + 0.024, bz);
            animGroup.add(bolt);
        }
    }
    outerPostGeo.dispose();
    flangeGeo.dispose();

    const midPostGeo = makeLatheProfile([
        [0, 0],
        [L.rMidPost * 1.15, 0],
        [L.rMidPost * 1.15, 0.03],
        [L.rMidPost, 0.04],
        [L.rMidPost, postH - 0.03],
        [L.rMidPost * 1.15, postH - 0.02],
        [L.rMidPost * 0.6, postH + 0.014],
        [0, postH + 0.018]
    ], 12);
    const midPost = markNamedPart(makeMesh('fence_post_center', midPostGeo, matPost));
    midPost.position.set(0, L.curbTopY - 0.01, 0);
    animGroup.add(midPost);
    midPostGeo.dispose();

    const midFlange = makeMesh('post_flange_center', bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.022, 0.12, 0.006, 1, 2.5)), matIron);
    midFlange.position.set(0, L.curbTopY + 0.007, 0);
    animGroup.add(midFlange);
    for (const [bx, bz, idx] of [[-0.032, -0.040, 1], [0.032, 0.040, 2]]) {
        const bolt = makeMesh(`post_bolt_c_${idx}`, boltGeo, matPost);
        bolt.position.set(bx, L.curbTopY + 0.022, bz);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // 3. Seamless 2.000m Horizontal Rails & Collar Clamps
    const railGeo = makeRoundedBox(L.wallW, L.railSize, L.railSize, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const railRows = [
        ['top', L.railTopY],
        ['mid', L.railMidY],
        ['bot', L.railBotY]
    ];
    const clampOuterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, 0.062, 0.102, 0.008, 1, 2.5));
    const clampMidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.056, 0.080, 0.008, 1, 2.5));

    for (const [rName, ry] of railRows) {
        const rail = markNamedPart(makeMesh(`fence_rail_${rName}`, railGeo, matPost));
        rail.position.set(0, ry, 0);
        animGroup.add(rail);

        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const c = makeMesh(`rail_clamp_${rName}_${tag}`, clampOuterGeo, matIron);
            c.position.set(sgn * L.postX, ry, 0);
            animGroup.add(c);
        }
        const cm = makeMesh(`rail_clamp_${rName}_c`, clampMidGeo, matIron);
        cm.position.set(0, ry, 0);
        animGroup.add(cm);
    }
    railGeo.dispose();
    clampOuterGeo.dispose();
    clampMidGeo.dispose();

    // Corner diagonal stabilizer gussets
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        makeStrutBetween(
            `corner_gusset_${tag}`,
            [sgn * L.postX, L.railBotY + 0.34, 0],
            [sgn * (L.postX - 0.24), L.railBotY, 0],
            0.014, matIron, { embed: 0.012, radialSeg: 6, parent: animGroup }
        );
    }

    // 4. 3D Diamond Chain-Link Wire Lattice (Zero Z-Fighting Z-Staggered Strands)
    const wireSlope = 1.15;
    const wireH = L.railTopY - L.railBotY;
    const xSpan = wireH / wireSlope;

    let fwdIdx = 0;
    for (let c = L.wireMinX - xSpan; c <= L.wireMaxX; c += L.wireStep) {
        const xa = Math.max(L.wireMinX, c);
        const xb = Math.min(L.wireMaxX, c + xSpan);
        if (xb - xa > 0.09) {
            fwdIdx += 1;
            const ya = L.railBotY + wireSlope * (xa - c);
            const yb = L.railBotY + wireSlope * (xb - c);
            makeStrutBetween(`wire_fwd_${fwdIdx}`, [xa, ya, 0.006], [xb, yb, 0.006], L.rWire, matWire, {
                embed: 0.008, radialSeg: 6, parent: animGroup
            });
        }
    }

    let bwdIdx = 0;
    for (let c = L.wireMinX; c <= L.wireMaxX + xSpan; c += L.wireStep) {
        const xa = Math.max(L.wireMinX, c - xSpan);
        const xb = Math.min(L.wireMaxX, c);
        if (xb - xa > 0.09) {
            bwdIdx += 1;
            const ya = L.railBotY - wireSlope * (xa - c);
            const yb = L.railBotY - wireSlope * (xb - c);
            makeStrutBetween(`wire_bwd_${bwdIdx}`, [xa, ya, -0.006], [xb, yb, -0.006], L.rWire, matWire, {
                embed: 0.008, radialSeg: 6, parent: animGroup
            });
        }
    }

    // Horizontal tension cables & tie clips
    const cableSpan = L.postX * 2 - 0.04;
    const cableGeo = new THREE.CylinderGeometry(0.0055, 0.0055, cableSpan, 6);
    cableGeo.rotateZ(Math.PI * 0.5);
    for (const [ci, cy, cz] of [
        [1, L.railBotY + wireH * 0.25, 0.015],
        [2, L.railBotY + wireH * 0.75, -0.015]
    ]) {
        const cable = makeMesh(`tension_cable_${ci}`, cableGeo, matWire);
        cable.position.set(0, cy, cz);
        animGroup.add(cable);
    }
    cableGeo.dispose();

    // 5. Asymmetric Focal Accent: Left Post Security Junction Box & Status Beacon
    const jBox = markNamedPart(makeMesh(
        'security_junction_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.17, 0.09, 0.010, 1, 2.5)),
        matIron
    ));
    jBox.position.set(-L.postX + 0.085, L.railMidY + 0.28, 0.032);
    animGroup.add(jBox);

    const jStripe = makeMesh('junction_hazard_band', makeRoundedBox(0.118, 0.026, 0.096, 0.004, 1, 2.5), matHazard);
    jStripe.position.set(-L.postX + 0.085, L.railMidY + 0.22, 0.032);
    animGroup.add(jStripe);

    makeStrutBetween(
        'junction_conduit',
        [-L.postX + 0.075, L.railMidY + 0.20, 0.028],
        [-L.postX + 0.075, L.curbTopY + 0.01, 0.028],
        0.011, matIron, { embed: 0.012, radialSeg: 6, parent: animGroup }
    );

    const beaconBase = makeMesh('beacon_collar', new THREE.CylinderGeometry(0.026, 0.030, 0.024, 10), matIron);
    beaconBase.position.set(-L.postX + 0.085, L.railMidY + 0.372, 0.032);
    animGroup.add(beaconBase);

    const beaconLensGeo = makeLatheProfile([
        [0, 0],
        [0.022, 0],
        [0.022, 0.026],
        [0.015, 0.042],
        [0, 0.048]
    ], 12);
    const beaconLens = markNamedPart(makeMesh('security_beacon_lens', beaconLensGeo, matBeacon, false));
    beaconLens.position.set(-L.postX + 0.085, L.railMidY + 0.382, 0.032);
    animGroup.add(beaconLens);
    beaconLensGeo.dispose();

    // 6. Optional Structure: Top Security Extensions (Barbed Arms / Concertina Razor Coil)
    if (topSecurityStyle !== 'none') {
        const armProfile = [
            [-0.018, 0],
            [0.018, 0],
            [0.014, L.armLen],
            [-0.014, L.armLen]
        ];
        const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armProfile, 0.030, 0.005, { axis: 'x', cornerRadius: 0.004 }));
        const armXs = [-L.postX, 0, L.postX];

        for (let ai = 0; ai < armXs.length; ai++) {
            const ax = armXs[ai];
            for (const zSgn of [-1, 1]) {
                const zTag = zSgn > 0 ? 'f' : 'b';
                const arm = makeMesh(`security_arm_${ai + 1}_${zTag}`, armGeo, matIron);
                arm.position.set(ax, L.fenceH - 0.02, 0);
                arm.rotation.x = zSgn * L.armAngle;
                animGroup.add(arm);
            }
        }
        armGeo.dispose();

        const wireTopSpan = L.wallW - 0.016;
        const strandGeo = new THREE.CylinderGeometry(0.005, 0.005, wireTopSpan, 6);
        strandGeo.rotateZ(Math.PI * 0.5);
        const barbGeo = makeFaceted(new THREE.OctahedronGeometry(0.015, 0));

        const strandFracs = [0.45, 0.72, 0.94];
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            for (let si = 0; si < strandFracs.length; si++) {
                const d = L.armLen * strandFracs[si];
                const sy = L.fenceH - 0.02 + Math.cos(L.armAngle) * d;
                const sz = zSgn * Math.sin(L.armAngle) * d;
                const strand = makeMesh(`barbed_strand_${zTag}_${si + 1}`, strandGeo, matWire);
                strand.position.set(0, sy, sz);
                animGroup.add(strand);

                for (let bi = -3; bi <= 3; bi++) {
                    const bx = bi * 0.27 + (si % 2 === 0 ? 0.04 : -0.04);
                    if (Math.abs(bx) <= 0.92) {
                        const barb = makeMesh(`wire_barb_${zTag}_${si + 1}_${bi + 4}`, barbGeo, matWire);
                        barb.position.set(bx, sy, sz);
                        barb.rotation.set(si * 0.7, bi * 0.9, 0.4);
                        animGroup.add(barb);
                    }
                }
            }
        }
        strandGeo.dispose();

        if (topSecurityStyle === 'razor_coil') {
            const coilPts = [];
            const turns = 8;
            const samples = 64;
            const coilCenterY = L.fenceH + 0.165;
            for (let i = 0; i <= samples; i++) {
                const u = i / samples;
                const x = -0.94 + u * 1.88;
                const ang = u * turns * Math.PI * 2;
                coilPts.push([x, coilCenterY + Math.sin(ang) * L.rCoil, Math.cos(ang) * L.rCoil]);
            }
            const coilGeo = makeTaperedTube(coilPts, 0.011, 56, 6, { capEnds: true });
            const razorCoil = markNamedPart(makeMesh('security_razor_coil', coilGeo, matWire));
            animGroup.add(razorCoil);
            coilGeo.dispose();

            for (let ri = 0; ri < 12; ri++) {
                const pt = coilPts[Math.min(samples - 1, Math.floor((ri + 0.5) * (samples / 12)))];
                const blade = makeMesh(`razor_blade_${ri + 1}`, barbGeo, matPost);
                blade.position.set(pt[0], pt[1], pt[2]);
                blade.scale.set(1.4, 0.7, 1.4);
                blade.rotation.set(ri * 0.6, ri * 0.8, 0.3);
                animGroup.add(blade);
            }
        }
        barbGeo.dispose();
    }

    // 7. Optional Structure: Warning Sign Plate + Surface Decal + Back Hardware
    if (hasWarningSign) {
        const signX = 0.45;
        const signY = L.railMidY + 0.32;
        const signPlate = markNamedPart(makeMesh(
            'warning_sign_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.32, 0.018, 0.008, 1, 2.5)),
            matHazard
        ));
        signPlate.position.set(signX, signY, 0.032);
        animGroup.add(signPlate);

        mountSurfaceDecal('warning_sign_decal', signPlate, matSignDecal, [0.42, 0.28], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        const backBracketGeo = makeRoundedBox(0.42, 0.032, 0.022, 0.005, 1, 2.5);
        for (const [bi, dy] of [[1, 0.095], [2, -0.095]]) {
            const br = makeMesh(`sign_back_bracket_${bi}`, backBracketGeo, matIron);
            br.position.set(signX, signY + dy, 0.014);
            animGroup.add(br);
        }
        backBracketGeo.dispose();
    }

    // 8. Modular 2.000m Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_fence'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_fence'] });
    addSocket('front_entry', animGroup, [0, 0, L.copingD * 0.5 + 0.04], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_fence_curb', type: 'box', parentNode: animGroup,
        center: [0, L.curbTopY * 0.5, 0], halfExtents: [1.0, L.curbTopY * 0.5, L.copingD * 0.5],
        layer: 'architecture'
    });
    const topExtraH = topSecurityStyle === 'none' ? 0.04 : 0.34;
    addCollider({
        name: 'col_fence_barrier', type: 'box', parentNode: animGroup,
        center: [0, (L.fenceH + topExtraH) * 0.5, 0],
        halfExtents: [1.0, (L.fenceH + topExtraH) * 0.5, topSecurityStyle === 'none' ? 0.08 : 0.24],
        layer: 'architecture'
    });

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