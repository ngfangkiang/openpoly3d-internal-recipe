// Asset: urban_chain_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m urban chain-link perimeter fence with concrete curb, woven 3D lattice, security top, and caution signage.
export const meta = {
    id: 'urban_chain_fence',
    name: 'Urban Chain Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'perimeter_barrier', 'tiling_wall'],
    sceneTags: ['urban', 'fence', 'chainlink', 'industrial', 'modular', 'boundary', 'city'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'galvanized_urban', options: ['galvanized_urban', 'hazard_industrial', 'weathered_alley'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fenceHeight: { type: 'number', group: 'proportion', default: 2.4, min: 1.8, max: 3.0, step: 0.2 },
        topSecurity: { type: 'select', group: 'structure', default: 'barbed_arms', options: ['none', 'barbed_arms', 'razor_coil'] },
        hasWarningSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Urban Barbed Fence', values: { colorway: 'galvanized_urban', accentColor: '', fenceHeight: 2.4, topSecurity: 'barbed_arms', hasWarningSign: true, nightMode: false } },
        compact_min: { label: 'Low Park Perimeter', values: { colorway: 'galvanized_urban', accentColor: '', fenceHeight: 1.8, topSecurity: 'none', hasWarningSign: false, nightMode: false } },
        grand_max: { label: 'High-Sec Razor Fence', values: { colorway: 'hazard_industrial', accentColor: '', fenceHeight: 3.0, topSecurity: 'razor_coil', hasWarningSign: true, nightMode: false } },
        night_or_state: { label: 'Night Beacon Patrol', values: { colorway: 'galvanized_urban', accentColor: '#FF9E2C', fenceHeight: 2.6, topSecurity: 'barbed_arms', hasWarningSign: true, nightMode: true } },
        alt_silhouette: { label: 'Alley Razor Barrier', values: { colorway: 'weathered_alley', accentColor: '#00E5FF', fenceHeight: 2.2, topSecurity: 'razor_coil', hasWarningSign: false, nightMode: false } }
    },
    relatedAssets: ['urban_chain_gate', 'concrete_jersey_barrier', 'industrial_security_booth', 'street_utility_pole'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile, lodSeg,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['galvanized_urban', 'hazard_industrial', 'weathered_alley'], 'galvanized_urban');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fenceHeight = clamp(options.fenceHeight, 1.8, 3.0, 2.4);
    const topSecurity = pick(options.topSecurity, ['none', 'barbed_arms', 'razor_coil'], 'barbed_arms');
    const hasWarningSign = options.hasWarningSign !== undefined ? Boolean(options.hasWarningSign) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, fenceHeight, topSecurity, hasWarningSign, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        galvanized_urban: {
            concrete: '#828992', concreteTrim: '#636A73', steel: '#B4BFC9',
            darkMetal: '#3E4650', signBg: '#E6B832', beacon: '#FF9E2C'
        },
        hazard_industrial: {
            concrete: '#6F757D', concreteTrim: '#4F555E', steel: '#9AA4AE',
            darkMetal: '#333942', signBg: '#F0A824', beacon: '#FF5238'
        },
        weathered_alley: {
            concrete: '#777872', concreteTrim: '#595B56', steel: '#8B9499',
            darkMetal: '#3A3E42', signBg: '#D99B30', beacon: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.galvanized_urban;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const securityExtraH = topSecurity === 'none' ? 0.08 : 0.42;
    const L = strictLayout({
        spanW: 2.0,
        fenceH: fenceHeight,
        totalH: fenceHeight + securityExtraH,
        curbH: 0.24,
        curbD: 0.26,
        postX: 0.92,
        rPost: 0.040,
        rCenterPost: 0.026,
        rRail: 0.022,
        rWire: 0.0046,
        botRailY: 0.30,
        topRailY: fenceHeight - 0.06,
        midRailY: 0.30 + (fenceHeight - 0.36) * 0.52,
        wireZOff: 0.0055,
        rCoil: 0.145
    });

    const matConcrete = makeMat('mat_fence_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.totalH], weathering: roleProfile.weatheringPreset
    });
    const matConcreteTrim = makeMat('mat_fence_curb_trim', 'stone_mineral', {
        color: pal.concreteTrim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.totalH], weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_fence_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
        aoYRange: [0, L.totalH]
    });
    const matDarkMetal = makeMat('mat_fence_hardware', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSignPlate = makeMat('mat_fence_sign_plate', 'secondary_trim', {
        color: pal.signBg, roughness: 0.44, metalness: 0.20
    });
    const matBeaconGlass = makeMat('mat_fence_beacon_glass', 'glass_clear', {
        color: '#DCEEF8', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.68, depthWrite: false
    });
    const matBeaconCore = makeMat('mat_fence_beacon_core', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.25,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('decal_fence_warning', (ctx, w, h) => {
        ctx.fillStyle = '#F2C12E';
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = '#1E2228';
        const stripeH = Math.round(h * 0.18);
        ctx.fillRect(0, 0, w, stripeH);
        ctx.fillRect(0, h - stripeH, w, stripeH);

        ctx.fillStyle = '#F2C12E';
        for (let sx = -h; sx < w + h; sx += 44) {
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx + 20, 0);
            ctx.lineTo(sx + 4, stripeH);
            ctx.lineTo(sx - 16, stripeH);
            ctx.closePath();
            ctx.fill();

            ctx.beginPath();
            ctx.moveTo(sx, h - stripeH);
            ctx.lineTo(sx + 20, h - stripeH);
            ctx.lineTo(sx + 4, h);
            ctx.lineTo(sx - 16, h);
            ctx.closePath();
            ctx.fill();
        }

        ctx.strokeStyle = '#1E2228';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);

        ctx.fillStyle = '#1E2228';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '900 54px sans-serif';
        ctx.fillText('RESTRICTED', w * 0.5, h * 0.42, w - 64);
        ctx.font = '700 34px sans-serif';
        ctx.fillText('NO TRESPASSING', w * 0.5, h * 0.65, w - 64);
    }, { width: 512, height: 320, roughness: 0.42, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.galvanized_urban;
        const b = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_fence_concrete) matByName.mat_fence_concrete.color.set(p.concrete);
        if (matByName.mat_fence_curb_trim) matByName.mat_fence_curb_trim.color.set(p.concreteTrim);
        if (matByName.mat_fence_steel) matByName.mat_fence_steel.color.set(p.steel);
        if (matByName.mat_fence_hardware) matByName.mat_fence_hardware.color.set(p.darkMetal);
        if (matByName.mat_fence_sign_plate) matByName.mat_fence_sign_plate.color.set(p.signBg);
        if (matByName.mat_fence_beacon_core) {
            matByName.mat_fence_beacon_core.color.set(b);
            setDayEmissive(matByName.mat_fence_beacon_core, b, 0.25);
            setNightEmissive(matByName.mat_fence_beacon_core, b, 1.65);
        }
    });

    // Primary: Seamless 2.000m concrete curb base (flat mating X ends)
    const curbGeo = makeRoundedBox(L.spanW, L.curbH, L.curbD, 0.016, { segments: 2, smoothness: 2.4, flatAxes: ['x'] });
    const curbMesh = markNamedPart(makeMesh('fence_concrete_curb', curbGeo, matConcrete));
    curbMesh.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(curbMesh);
    curbGeo.dispose();

    const curbCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spanW - 0.012, 0.044, L.curbD + 0.022, 0.010, { segments: 1, smoothness: 2.5 }));
    const curbCap = markNamedPart(makeMesh('fence_curb_coping', curbCapGeo, matConcreteTrim));
    curbCap.position.set(0, L.curbH - 0.016, 0);
    animGroup.add(curbCap);
    curbCapGeo.dispose();

    // Concrete drainage expansion blocks on front & back faces
    const blockGeo = makeRoundedBox(0.16, 0.11, 0.020, 0.006, 1, 2.4);
    for (const [bx, bz] of [[-0.50, L.curbD * 0.5 + 0.006], [0.50, L.curbD * 0.5 + 0.006], [-0.50, -L.curbD * 0.5 - 0.006], [0.50, -L.curbD * 0.5 - 0.006]]) {
        const blk = makeMesh(`curb_buttress_${bx < 0 ? 'l' : 'r'}_${bz > 0 ? 'f' : 'b'}`, blockGeo, matConcreteTrim);
        blk.position.set(bx, 0.075, bz);
        animGroup.add(blk);
    }
    blockGeo.dispose();

    // Main tubular end posts, base flanges, anchor bolts, and domed caps
    const postH = L.fenceH - L.curbH + 0.03;
    const postSeg = lodSeg(12, 8);
    const postGeo = new THREE.CylinderGeometry(L.rPost, L.rPost, postH, postSeg);
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.132, 0.026, 0.148, 0.006, 1, 2.6));
    const boltGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.024, 6);
    const capGeo = makeLatheProfile([
        [0, 0], [L.rPost + 0.007, 0], [L.rPost + 0.007, 0.014],
        [L.rPost + 0.002, 0.030], [L.rPost * 0.62, 0.044], [0, 0.050]
    ], postSeg);
    const collarGeo = new THREE.CylinderGeometry(L.rPost + 0.009, L.rPost + 0.009, 0.032, postSeg);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const post = markNamedPart(makeMesh(`fence_post_${tag}`, postGeo, matSteel));
        post.position.set(px, L.curbH + postH * 0.5 - 0.015, 0);
        animGroup.add(post);

        const plate = markNamedPart(makeMesh(`post_base_plate_${tag}`, plateGeo, matDarkMetal));
        plate.position.set(px, L.curbH + 0.011, 0);
        animGroup.add(plate);

        for (const [ox, oz] of [[-0.046, -0.052], [0.046, -0.052], [-0.046, 0.052], [0.046, 0.052]]) {
            const bolt = makeMesh(`post_bolt_${tag}_${ox < 0 ? 'a' : 'b'}_${oz < 0 ? '1' : '2'}`, boltGeo, matSteel);
            bolt.position.set(px + ox, L.curbH + 0.026, oz);
            animGroup.add(bolt);
        }

        const cap = markNamedPart(makeMesh(`post_dome_cap_${tag}`, capGeo, matDarkMetal));
        cap.position.set(px, L.fenceH + 0.005, 0);
        animGroup.add(cap);

        // Tension band collars along vertical post
        const bandCount = L.fenceH >= 2.6 ? 5 : 4;
        for (let bi = 0; bi < bandCount; bi++) {
            const frac = (bi + 0.5) / bandCount;
            const by = L.botRailY + frac * (L.topRailY - L.botRailY);
            const band = makeMesh(`post_tension_band_${tag}_${bi + 1}`, collarGeo, matDarkMetal);
            band.position.set(px, by, 0);
            animGroup.add(band);
        }
    }
    postGeo.dispose();
    plateGeo.dispose();
    boltGeo.dispose();
    capGeo.dispose();
    collarGeo.dispose();

    // Center vertical stiffener post
    const centerPostH = L.topRailY - L.curbH + 0.02;
    const centerPostGeo = new THREE.CylinderGeometry(L.rCenterPost, L.rCenterPost, centerPostH, lodSeg(10, 8));
    const centerPost = markNamedPart(makeMesh('fence_center_stiffener', centerPostGeo, matSteel));
    centerPost.position.set(0, L.curbH + centerPostH * 0.5 - 0.01, 0);
    animGroup.add(centerPost);
    centerPostGeo.dispose();

    const centerFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.022, 0.096, 0.006, 1, 2.6));
    const centerFoot = makeMesh('fence_center_foot', centerFootGeo, matDarkMetal);
    centerFoot.position.set(0, L.curbH + 0.010, 0);
    animGroup.add(centerFoot);
    centerFootGeo.dispose();

    // Horizontal rails (flush 2.000m X-span for seamless tiling)
    const railSeg = lodSeg(10, 8);
    const railGeo = new THREE.CylinderGeometry(L.rRail, L.rRail, L.spanW, railSeg);
    railGeo.rotateZ(Math.PI * 0.5);

    const topRail = markNamedPart(makeMesh('fence_top_rail', railGeo, matSteel));
    topRail.position.set(0, L.topRailY, 0);
    animGroup.add(topRail);

    const botRail = markNamedPart(makeMesh('fence_bottom_rail', railGeo, matSteel));
    botRail.position.set(0, L.botRailY, 0);
    animGroup.add(botRail);

    const midRailGeo = new THREE.CylinderGeometry(L.rRail * 0.82, L.rRail * 0.82, L.postX * 2, railSeg);
    midRailGeo.rotateZ(Math.PI * 0.5);
    const midRail = markNamedPart(makeMesh('fence_mid_rail', midRailGeo, matSteel));
    midRail.position.set(0, L.midRailY, 0);
    animGroup.add(midRail);
    railGeo.dispose();
    midRailGeo.dispose();

    // Rail-to-post saddle clamps
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.058, 0.068, 0.008, 1, 2.6));
    for (const ry of [L.botRailY, L.midRailY, L.topRailY]) {
        for (const cx of [-L.postX + 0.042, 0, L.postX - 0.042]) {
            const cl = makeMesh(`rail_clamp_${cx < 0 ? 'l' : cx > 0 ? 'r' : 'c'}_${Math.round(ry * 100)}`, clampGeo, matDarkMetal);
            cl.position.set(cx, ry, 0);
            animGroup.add(cl);
        }
    }
    clampGeo.dispose();

    // Sculpted 3D woven diamond chain-link wire lattice (separated in Z to avoid coplanar Z-fighting)
    const xMin = -L.postX + 0.025;
    const xMax = L.postX - 0.025;
    const yMin = L.botRailY;
    const yMax = L.topRailY;
    const pitch = 0.22;
    const wireSeg = 6;
    let wireIdx = 0;

    for (const dir of [-1, 1]) {
        const zLayer = dir > 0 ? L.wireZOff : -L.wireZOff;
        const cStart = (dir > 0 ? (yMin - xMax) : (yMin + xMin)) + pitch * 0.5;
        const cEnd = (dir > 0 ? (yMax - xMin) : (yMax + xMax)) - pitch * 0.5;
        for (let c = cStart; c <= cEnd + 0.001; c += pitch) {
            const pts = [];
            const yAtXMin = dir > 0 ? (xMin + c) : (-xMin + c);
            if (yAtXMin >= yMin - 1e-4 && yAtXMin <= yMax + 1e-4) pts.push([xMin, clamp(yAtXMin, yMin, yMax, yMin)]);
            const yAtXMax = dir > 0 ? (xMax + c) : (-xMax + c);
            if (yAtXMax >= yMin - 1e-4 && yAtXMax <= yMax + 1e-4) pts.push([xMax, clamp(yAtXMax, yMin, yMax, yMin)]);
            const xAtYMin = dir > 0 ? (yMin - c) : (c - yMin);
            if (xAtYMin > xMin + 1e-4 && xAtYMin < xMax - 1e-4) pts.push([xAtYMin, yMin]);
            const xAtYMax = dir > 0 ? (yMax - c) : (c - yMax);
            if (xAtYMax > xMin + 1e-4 && xAtYMax < xMax - 1e-4) pts.push([xAtYMax, yMax]);

            if (pts.length >= 2) {
                const p0 = pts[0];
                const p1 = pts[pts.length - 1];
                const dx = p1[0] - p0[0];
                const dy = p1[1] - p0[1];
                if (Math.hypot(dx, dy) > 0.10) {
                    wireIdx++;
                    makeStrutBetween(
                        `chain_wire_${dir > 0 ? 'p' : 'n'}_${wireIdx}`,
                        [p0[0], p0[1], zLayer],
                        [p1[0], p1[1], zLayer],
                        L.rWire,
                        matSteel,
                        { embed: 0.008, radialSeg: wireSeg, parent: animGroup }
                    );
                }
            }
        }
    }

    // Security top assembly (angled barbed-wire arms or helical razor coil)
    if (topSecurity !== 'none') {
        const armProfile = [
            [-0.022, 0.0], [0.022, 0.0], [0.024, 0.055],
            [0.245, 0.345], [0.198, 0.370], [-0.022, 0.085]
        ];
        const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armProfile, 0.036, 0.005, { axis: 'x', cornerRadius: 0.006 }));
        for (const [idx, ax] of [-L.postX, 0, L.postX].entries()) {
            const arm = markNamedPart(makeMesh(`security_arm_${idx + 1}`, armGeo, matDarkMetal));
            arm.position.set(ax, L.topRailY + 0.01, 0);
            animGroup.add(arm);
        }
        armGeo.dispose();

        const strandCoords = topSecurity === 'barbed_arms'
            ? [[0.085, 0.145], [0.155, 0.245], [0.220, 0.340]]
            : [[0.095, 0.160], [0.215, 0.335]];

        const strandGeo = new THREE.CylinderGeometry(0.0045, 0.0045, L.spanW - 0.004, 6);
        strandGeo.rotateZ(Math.PI * 0.5);
        for (let si = 0; si < strandCoords.length; si++) {
            const [sz, syOff] = strandCoords[si];
            const strand = markNamedPart(makeMesh(`security_strand_${si + 1}`, strandGeo, matSteel));
            strand.position.set(0, L.topRailY + 0.01 + syOff, sz);
            animGroup.add(strand);
        }
        strandGeo.dispose();

        if (topSecurity === 'barbed_arms') {
            const barbGeo = new THREE.OctahedronGeometry(0.013, 0);
            for (let si = 0; si < strandCoords.length; si++) {
                const [sz, syOff] = strandCoords[si];
                for (let bx = -0.78; bx <= 0.78; bx += 0.39) {
                    const barb = makeMesh(`barb_cluster_${si + 1}_${Math.round((bx + 1) * 10)}`, barbGeo, matDarkMetal);
                    barb.position.set(bx + (si % 2) * 0.10, L.topRailY + 0.01 + syOff, sz);
                    barb.rotation.set(0.4, si * 0.7, 0.6);
                    animGroup.add(barb);
                }
            }
            barbGeo.dispose();
        } else if (topSecurity === 'razor_coil') {
            const coilGeo = new THREE.TorusGeometry(L.rCoil, 0.0075, 6, lodSeg(16, 12));
            const coilCount = 10;
            for (let ci = 0; ci < coilCount; ci++) {
                const t = ci / (coilCount - 1);
                const cx = -0.82 + t * 1.64;
                const coil = markNamedPart(makeMesh(`razor_coil_loop_${ci + 1}`, coilGeo, matSteel));
                coil.position.set(cx, L.topRailY + 0.215, 0.125);
                coil.rotation.set(0.28, 0.42 + (ci % 2) * 0.24, 0.14);
                animGroup.add(coil);
            }
            coilGeo.dispose();
        }
    }

    // Optional bolted caution warning sign with rear brackets & decal
    if (hasWarningSign) {
        const signW = 0.56;
        const signH = 0.35;
        const signY = L.midRailY + 0.14;
        const signZ = L.rPost + 0.026;
        const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.016, 0.006, 1, 2.5));
        const signMesh = markNamedPart(makeMesh('fence_warning_sign', signGeo, matSignPlate));
        signMesh.position.set(0, signY, signZ);
        animGroup.add(signMesh);
        signGeo.dispose();

        // Rear mounting brackets bridging sign cleanly to center post & lattice
        const brkGeo = makeRoundedBox(0.036, 0.044, signZ + 0.024, 0.005, 1, 2.5);
        for (const byOff of [-0.10, 0.10]) {
            const brk = makeMesh(`sign_bracket_${byOff > 0 ? 'top' : 'bot'}`, brkGeo, matDarkMetal);
            brk.position.set(0, signY + byOff, (signZ - 0.012) * 0.5);
            animGroup.add(brk);
        }
        brkGeo.dispose();

        // Corner rivets on sign face
        const rivetGeo = new THREE.CylinderGeometry(0.007, 0.007, 0.012, 6);
        rivetGeo.rotateX(Math.PI * 0.5);
        for (const [rx, ry] of [[-0.24, -0.14], [0.24, -0.14], [-0.24, 0.14], [0.24, 0.14]]) {
            const rv = makeMesh(`sign_rivet_${rx < 0 ? 'l' : 'r'}_${ry < 0 ? 'b' : 't'}`, rivetGeo, matDarkMetal);
            rv.position.set(rx, signY + ry, signZ + 0.009);
            animGroup.add(rv);
        }
        rivetGeo.dispose();

        mountSurfaceDecal('sign_warning_graphic', signMesh, matSignDecal, [signW * 0.94, signH * 0.92], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // Perimeter security beacon lamp on left post (controlled localized night emissive)
    const beaconX = -L.postX;
    const beaconY = L.topRailY - 0.16;
    const beaconZ = L.rPost + 0.048;
    const beaconArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.068, 0.088, 0.008, 1, 2.5));
    const beaconArm = markNamedPart(makeMesh('beacon_mount_bracket', beaconArmGeo, matDarkMetal));
    beaconArm.position.set(beaconX, beaconY, beaconZ * 0.52);
    animGroup.add(beaconArm);
    beaconArmGeo.dispose();

    const beaconBaseGeo = new THREE.CylinderGeometry(0.032, 0.036, 0.034, lodSeg(10, 8));
    const beaconBase = makeMesh('beacon_housing_base', beaconBaseGeo, matDarkMetal);
    beaconBase.position.set(beaconX, beaconY + 0.034, beaconZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconCoreGeo = new THREE.CylinderGeometry(0.019, 0.021, 0.056, lodSeg(10, 8));
    const beaconCore = markNamedPart(makeMesh('beacon_core', beaconCoreGeo, matBeaconCore, false));
    beaconCore.position.set(beaconX, beaconY + 0.074, beaconZ);
    animGroup.add(beaconCore);
    beaconCoreGeo.dispose();

    const beaconDomeGeo = makeLatheProfile([
        [0, 0], [0.030, 0], [0.030, 0.050], [0.024, 0.072], [0.012, 0.084], [0, 0.088]
    ], lodSeg(12, 8));
    const beaconDome = makeMesh('beacon_glass_dome', beaconDomeGeo, matBeaconGlass, false);
    beaconDome.position.set(beaconX, beaconY + 0.048, beaconZ);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [L.postX, L.midRailY, L.rPost + 0.012], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_fence_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}