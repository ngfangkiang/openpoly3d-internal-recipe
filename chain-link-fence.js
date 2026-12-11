// Asset: chain_link_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid) | Rig: static_diorama
// Features: Concrete curb, bolted steel posts, diamond wire mesh, configurable barbed-wire topper, warning sign & night strobe

export const meta = {
    id: 'chain_link_fence',
    name: 'Chain Link Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'perimeter_barrier', 'tiling_wall'],
    sceneTags: ['fence', 'chain_link', 'boundary', 'industrial', 'security', 'modular', 'barrier'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'galvanized_steel', options: ['galvanized_steel', 'industrial_black', 'hazard_rust'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.4, min: 1.8, max: 3.0, step: 0.2 },
        topperStyle: { type: 'select', group: 'structure', default: 'barbed_v_arm', options: ['barbed_v_arm', 'angled_arm', 'plain_cap'] },
        hasWarningSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Galvanized Security Fence', values: { colorway: 'galvanized_steel', accentColor: '', wallHeight: 2.4, topperStyle: 'barbed_v_arm', hasWarningSign: true, nightMode: false } },
        compact_min: { label: 'Low Park Perimeter', values: { colorway: 'galvanized_steel', accentColor: '', wallHeight: 1.8, topperStyle: 'plain_cap', hasWarningSign: false, nightMode: false } },
        grand_max: { label: 'High Compound Barrier', values: { colorway: 'industrial_black', accentColor: '', wallHeight: 3.0, topperStyle: 'barbed_v_arm', hasWarningSign: true, nightMode: false } },
        night_or_state: { label: 'Night Patrol Perimeter', values: { colorway: 'industrial_black', accentColor: '#FF9E2C', wallHeight: 2.4, topperStyle: 'angled_arm', hasWarningSign: true, nightMode: true } },
        alt_silhouette: { label: 'Weathered Yard Fence', values: { colorway: 'hazard_rust', accentColor: '#E5534B', wallHeight: 2.2, topperStyle: 'angled_arm', hasWarningSign: false, nightMode: false } }
    },
    relatedAssets: ['chain_link_security_gate', 'barbed_wire_corner_post', 'concrete_jersey_barrier', 'industrial_guard_booth'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['galvanized_steel', 'industrial_black', 'hazard_rust'], 'galvanized_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 1.8, 3.0, 2.4);
    const topperStyle = pick(options.topperStyle, ['barbed_v_arm', 'angled_arm', 'plain_cap'], 'barbed_v_arm');
    const hasWarningSign = options.hasWarningSign !== undefined ? Boolean(options.hasWarningSign) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topperStyle, hasWarningSign, nightMode });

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
            steel: '#A8B5C2',
            hardware: '#4B545E',
            concrete: '#828992',
            concreteTrim: '#6A717B',
            wireTint: '#C2CDD8',
            signPlate: '#E8B838',
            beacon: '#FF9E2C'
        },
        industrial_black: {
            steel: '#3C434D',
            hardware: '#2A3038',
            concrete: '#6D747E',
            concreteTrim: '#565D66',
            wireTint: '#596370',
            signPlate: '#E6B435',
            beacon: '#FF9E2C'
        },
        hazard_rust: {
            steel: '#7E6557',
            hardware: '#4D3D35',
            concrete: '#8C857B',
            concreteTrim: '#6E6860',
            wireTint: '#8F7A6D',
            signPlate: '#D98E32',
            beacon: '#E5534B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.galvanized_steel;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const weatherMode = colorway === 'hazard_rust' ? 'subtle' : (roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        curbH: 0.16,
        curbCapH: 0.04,
        curbD: 0.24,
        postX: 0.928,
        rPost: 0.042,
        rCap: 0.049,
        rRail: 0.025,
        rTensionBar: 0.014,
        rWire: 0.008,
        flangeW: 0.128,
        flangeH: 0.024,
        flangeD: 0.148,
        bottomRailY: 0.26,
        midRailY: 0.20 + (wallHeight - 0.20) * 0.48,
        topRailY: wallHeight - 0.075,
        armLen: 0.34,
        armAngleRad: 0.56,
        signW: 0.54,
        signH: 0.36,
        signD: 0.018
    });

    const matConcrete = makeMat('mat_fence_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: weatherMode, aoYRange: [0, L.wallH]
    });
    const matConcreteTrim = makeMat('mat_fence_concrete_trim', 'stone_mineral', {
        color: pal.concreteTrim, roughness: 0.84, metalness: 0.04, weathering: weatherMode, aoYRange: [0, L.wallH]
    });
    const matSteel = makeMat('mat_fence_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84,
        microTexture: true, microKind: 'metal', weathering: weatherMode, aoYRange: [0, L.wallH]
    });
    const matHardware = makeMat('mat_fence_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal', weathering: weatherMode
    });
    const matSignPlate = makeMat('mat_fence_sign_plate', 'secondary_trim', {
        color: pal.signPlate, roughness: 0.44, metalness: 0.22, hdrMetalness: 0.38
    });
    const matBeacon = makeMat('mat_fence_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.25,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matWireMesh = makeCanvasDecal('mat_chain_link_mesh', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cells = 4;
        const step = w / cells;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (let pass = 0; pass < 2; pass++) {
            ctx.strokeStyle = pass === 0 ? '#505B66' : '#DCE6F0';
            ctx.lineWidth = pass === 0 ? 15 : 8;
            const shift = pass === 0 ? 3 : -1;
            for (let i = -cells; i <= cells * 2; i++) {
                ctx.beginPath();
                ctx.moveTo(i * step + shift, -step);
                ctx.lineTo((i + cells + 2) * step + shift, h + step);
                ctx.stroke();

                ctx.beginPath();
                ctx.moveTo(i * step + shift, -step);
                ctx.lineTo((i - cells - 2) * step + shift, h + step);
                ctx.stroke();
            }
        }
        ctx.fillStyle = '#EEF5FC';
        for (let gx = 0; gx <= cells; gx++) {
            for (let gy = 0; gy <= cells; gy++) {
                const cx = gx * step;
                const cy = gy * step;
                ctx.beginPath();
                ctx.arc(cx, cy, 7, 0, Math.PI * 2);
                ctx.fill();
                ctx.beginPath();
                ctx.arc(cx + step * 0.5, cy + step * 0.5, 7, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }, {
        width: 512, height: 512, tint: pal.wireTint, roughness: 0.30, metalness: 0.54,
        alphaTest: 0.42, transparent: false, doubleSide: true, polygonOffset: false
    });
    if (matWireMesh.map) {
        matWireMesh.map.wrapS = THREE.RepeatWrapping;
        matWireMesh.map.wrapT = THREE.RepeatWrapping;
        matWireMesh.map.repeat.set(1.6, 1.6);
        matWireMesh.map.needsUpdate = true;
    }

    const matSignDecal = makeCanvasDecal('mat_fence_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F2C138';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E232A';
        const stripeW = 36;
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx + stripeW, 0);
            ctx.lineTo(sx + stripeW - 44, 52);
            ctx.lineTo(sx - 44, 52);
            ctx.closePath();
            ctx.fill();

            ctx.beginPath();
            ctx.moveTo(sx, h - 52);
            ctx.lineTo(sx + stripeW, h - 52);
            ctx.lineTo(sx + stripeW - 44, h);
            ctx.lineTo(sx - 44, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E232A';
        ctx.fillRect(24, 66, w - 48, 72);
        ctx.fillStyle = '#F6D155';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RESTRICTED', w * 0.5, 104, w - 72);

        ctx.fillStyle = '#1E232A';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('AUTHORIZED ONLY', w * 0.5, 200, w - 64);

        ctx.font = 'bold 28px monospace';
        ctx.fillText('SECTOR 04 // PERIMETER', w * 0.5, 266, w - 64);

        ctx.strokeStyle = '#1E232A';
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
    }, {
        width: 512, height: 384, roughness: 0.40, metalness: 0.10, alphaTest: 0.2, transparent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.galvanized_steel;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_fence_concrete) matByName.mat_fence_concrete.color.set(p.concrete);
        if (matByName.mat_fence_concrete_trim) matByName.mat_fence_concrete_trim.color.set(p.concreteTrim);
        if (matByName.mat_fence_steel) matByName.mat_fence_steel.color.set(p.steel);
        if (matByName.mat_fence_hardware) matByName.mat_fence_hardware.color.set(p.hardware);
        if (matByName.mat_chain_link_mesh) matByName.mat_chain_link_mesh.color.set(p.wireTint);
        if (matByName.mat_fence_sign_plate) matByName.mat_fence_sign_plate.color.set(p.signPlate);
        if (matByName.mat_fence_beacon) {
            matByName.mat_fence_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_fence_beacon, bHex, 0.25);
            setNightEmissive(matByName.mat_fence_beacon, bHex, 1.65);
        }
    });

    const curbGeo = makeRoundedBox(L.wallW, L.curbH, L.curbD, 0.012, { segments: 1, smoothness: 2.4, flatAxes: ['x'] });
    const curb = markNamedPart(makeMesh('fence_concrete_curb', curbGeo, matConcrete));
    curb.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(curb);
    curbGeo.dispose();

    const curbCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, L.curbCapH, L.curbD - 0.022, 0.010, { segments: 1, smoothness: 2.5 }));
    const curbCap = markNamedPart(makeMesh('fence_curb_cap', curbCapGeo, matConcreteTrim));
    curbCap.position.set(0, L.curbH + L.curbCapH * 0.5 - 0.004, 0);
    animGroup.add(curbCap);
    curbCapGeo.dispose();

    const postBaseY = L.curbH + L.curbCapH - 0.008;
    const postH = L.wallH - postBaseY;
    const postGeo = makeLatheProfile([
        [0, 0],
        [L.rPost * 1.12, 0],
        [L.rPost * 1.12, 0.035],
        [L.rPost, 0.05],
        [L.rPost, postH - 0.03],
        [L.rPost * 1.06, postH - 0.015],
        [L.rPost * 1.06, postH],
        [0, postH]
    ], 12);

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCap, 0],
        [L.rCap, 0.022],
        [L.rCap * 0.86, 0.044],
        [L.rCap * 0.45, 0.058],
        [0, 0.064]
    ], 12));

    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flangeW, L.flangeH, L.flangeD, 0.008, 1, 2.5));
    const boltGeo = makeFaceted(new THREE.CylinderGeometry(0.010, 0.010, 0.020, 6));
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.028],
        [L.rPost * 1.24, -0.028],
        [L.rPost * 1.28, -0.016],
        [L.rPost * 1.28, 0.016],
        [L.rPost * 1.24, 0.028],
        [0, 0.028]
    ], 12));

    const tensionBarH = L.topRailY - L.bottomRailY;
    const tensionBarGeo = makeLatheProfile([
        [0, 0],
        [L.rTensionBar, 0],
        [L.rTensionBar, tensionBarH],
        [0, tensionBarH]
    ], 8);

    const railYs = [L.bottomRailY, L.midRailY, L.topRailY];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const post = markNamedPart(makeMesh(`fence_post_${tag}`, postGeo, matSteel));
        post.position.set(px, postBaseY, 0);
        animGroup.add(post);

        const flange = makeMesh(`post_base_flange_${tag}`, flangeGeo, matHardware);
        flange.position.set(px, postBaseY + L.flangeH * 0.5 - 0.004, 0);
        animGroup.add(flange);

        let boltIdx = 1;
        for (const bx of [-0.042, 0.042]) {
            for (const bz of [-0.048, 0.048]) {
                const bolt = makeMesh(`post_bolt_${tag}_${boltIdx++}`, boltGeo, matHardware);
                bolt.position.set(px + bx, postBaseY + L.flangeH + 0.004, bz);
                bolt.rotation.y = rand() * Math.PI;
                animGroup.add(bolt);
            }
        }

        const cap = markNamedPart(makeMesh(`post_cap_${tag}`, capGeo, matHardware));
        cap.position.set(px, L.wallH - 0.008, 0);
        animGroup.add(cap);

        for (let ri = 0; ri < railYs.length; ri++) {
            const collar = makeMesh(`rail_collar_${tag}_${ri + 1}`, collarGeo, matHardware);
            collar.position.set(px, railYs[ri], 0);
            animGroup.add(collar);
        }

        const tBar = makeMesh(`tension_bar_${tag}`, tensionBarGeo, matHardware);
        tBar.position.set(px - sgn * (L.rPost + 0.016), L.bottomRailY, 0);
        animGroup.add(tBar);

        const braceStart = [px, L.midRailY, 0];
        const braceEnd = [px - sgn * 0.44, L.bottomRailY, 0];
        makeStrutBetween(`tension_brace_${tag}`, braceStart, braceEnd, [0.016, 0.016], matSteel, {
            embed: 0.018, radialSeg: 8, parent: animGroup
        });
    }
    postGeo.dispose();
    capGeo.dispose();
    flangeGeo.dispose();
    boltGeo.dispose();
    collarGeo.dispose();
    tensionBarGeo.dispose();

    const railGeo = makeRoundedBox(L.wallW, L.rRail * 2.0, L.rRail * 2.0, L.rRail * 0.78, {
        segments: 2, smoothness: 2.0, flatAxes: ['x']
    });
    const railNames = ['fence_bottom_rail', 'fence_mid_rail', 'fence_top_rail'];
    for (let i = 0; i < railYs.length; i++) {
        const rail = markNamedPart(makeMesh(railNames[i], railGeo, matSteel));
        rail.position.set(0, railYs[i], 0);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const clipGeo = makeRoundedBox(0.022, L.rRail * 2.35, L.rRail * 2.35, 0.005, 1, 2.4);
    for (let ci = 0; ci < 5; ci++) {
        const cx = -0.64 + ci * 0.32;
        const topClip = makeMesh(`wire_tie_top_${ci + 1}`, clipGeo, matHardware);
        topClip.position.set(cx, L.topRailY, 0);
        const botClip = makeMesh(`wire_tie_bot_${ci + 1}`, clipGeo, matHardware);
        botClip.position.set(cx, L.bottomRailY, 0);
        animGroup.add(topClip, botClip);
    }
    clipGeo.dispose();

    const meshPanelW = L.wallW - 0.024;
    const meshPanelH = L.topRailY - L.bottomRailY;
    const meshPanelGeo = makeSubdividedSheet(meshPanelW, meshPanelH, 0.004, { segX: 4, segY: 4, centered: true });
    const meshPanel = markNamedPart(makeMesh('fence_mesh_panel', meshPanelGeo, matWireMesh, false));
    meshPanel.position.set(0, (L.topRailY + L.bottomRailY) * 0.5, 0);
    animGroup.add(meshPanel);
    meshPanelGeo.dispose();

    const jBoxW = 0.14;
    const jBoxH = 0.19;
    const jBoxD = 0.085;
    const jBox = markNamedPart(makeMesh('ground_junction_box', makeRecessedPanel(jBoxW, jBoxH, jBoxD, 0.018, 0.016, 0.006), matHardware));
    jBox.position.set(-L.postX + 0.078, 0.56, 0.024);
    animGroup.add(jBox);

    const conduitPts = [
        [-L.postX + 0.078, 0.475, 0.024],
        [-L.postX + 0.078, 0.34, 0.024],
        [-L.postX + 0.078, 0.24, 0.024],
        [-L.postX + 0.078, L.curbH + 0.008, 0.024]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, 0.012, 8, 8, { capEnds: true });
    const conduit = makeMesh('ground_conduit', conduitGeo, matSteel);
    animGroup.add(conduit);
    conduitGeo.dispose();

    if (topperStyle === 'barbed_v_arm' || topperStyle === 'angled_arm') {
        const strandGeo = makeRoundedBox(L.wallW, L.rWire * 2.0, L.rWire * 2.0, L.rWire * 0.7, {
            segments: 1, smoothness: 2.0, flatAxes: ['x']
        });
        const barbGeo = makeFaceted(new THREE.OctahedronGeometry(0.017, 0));
        const armBaseY = L.wallH + 0.016;
        const armDirs = topperStyle === 'barbed_v_arm' ? [1, -1] : [1];
        const strandFracs = [0.36, 0.66, 0.94];

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.postX;
            for (const zDir of armDirs) {
                const dirTag = zDir > 0 ? 'f' : 'b';
                const tipY = armBaseY + Math.cos(L.armAngleRad) * L.armLen;
                const tipZ = zDir * Math.sin(L.armAngleRad) * L.armLen;
                makeStrutBetween(
                    `topper_arm_${sideTag}_${dirTag}`,
                    [px, armBaseY - 0.018, 0],
                    [px, tipY, tipZ],
                    [0.020, 0.014],
                    matHardware,
                    { embed: 0.014, radialSeg: 8, parent: animGroup }
                );
            }
        }

        let strandIdx = 1;
        let barbIdx = 1;
        for (const zDir of armDirs) {
            for (const frac of strandFracs) {
                const sy = armBaseY + Math.cos(L.armAngleRad) * L.armLen * frac;
                const sz = zDir * Math.sin(L.armAngleRad) * L.armLen * frac;
                const strand = markNamedPart(makeMesh(`barbed_strand_${strandIdx++}`, strandGeo, matHardware));
                strand.position.set(0, sy, sz);
                animGroup.add(strand);

                for (const bx of [-0.62, 0.0, 0.62]) {
                    const barb = makeMesh(`wire_barb_${barbIdx++}`, barbGeo, matSteel);
                    barb.position.set(bx + (rand() - 0.5) * 0.06, sy, sz);
                    barb.rotation.set(rand() * Math.PI, rand() * Math.PI, rand() * Math.PI);
                    animGroup.add(barb);
                }
            }
        }
        strandGeo.dispose();
        barbGeo.dispose();
    }

    if (hasWarningSign) {
        const signY = L.midRailY + 0.14;
        const signZ = 0.044;
        const signPlate = markNamedPart(makeMesh('fence_warning_sign', makeRoundedBox(L.signW, L.signH, L.signD, 0.008, 1, 2.5), matSignPlate));
        signPlate.position.set(0.06, signY, signZ);
        animGroup.add(signPlate);

        mountSurfaceDecal('fence_sign_decal_front', signPlate, matSignDecal, [L.signW - 0.04, L.signH - 0.04], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const clampGeo = makeRoundedBox(0.036, 0.064, 0.056, 0.006, 1, 2.4);
        for (const [ci, cx] of [[1, -0.14], [2, 0.26]]) {
            const sClamp = makeMesh(`sign_mount_clamp_${ci}`, clampGeo, matHardware);
            sClamp.position.set(cx, L.midRailY + 0.02, 0.018);
            animGroup.add(sClamp);
        }
        clampGeo.dispose();

        const beaconBaseY = L.topRailY + 0.062;
        const beaconHostX = L.postX - 0.075;
        makeStrutBetween(
            'beacon_mount_arm',
            [L.postX, L.topRailY, 0],
            [beaconHostX, beaconBaseY, 0.055],
            [0.014, 0.014],
            matHardware,
            { embed: 0.014, radialSeg: 8, parent: animGroup }
        );
        const beaconBase = markNamedPart(makeMesh('security_beacon_base', makeRoundedBox(0.076, 0.038, 0.076, 0.008, 1, 2.5), matHardware));
        beaconBase.position.set(beaconHostX, beaconBaseY, 0.055);
        animGroup.add(beaconBase);

        const lensGeo = makeLatheProfile([
            [0, 0],
            [0.028, 0],
            [0.028, 0.034],
            [0.022, 0.050],
            [0, 0.056]
        ], 10);
        const beaconLens = markNamedPart(makeMesh('security_beacon_lens', lensGeo, matBeacon, false));
        beaconLens.position.set(beaconHostX, beaconBaseY + 0.016, 0.055);
        animGroup.add(beaconLens);
        lensGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_chain_link_fence', type: 'box', parentNode: animGroup, layer: 'architecture' });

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