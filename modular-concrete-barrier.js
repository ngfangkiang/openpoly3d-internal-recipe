// Asset: modular_concrete_barrier | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked snap) | Rig: static_diorama
// Stylized Jersey concrete barricade with recessed drainage, steel couplers, optional rail/screen & beacons

export const meta = {
    id: 'modular_concrete_barrier',
    name: 'Modular Concrete Barrier',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_barrier', 'cover_obstacle', 'hazard_signifier'],
    sceneTags: ['concrete', 'barrier', 'jersey', 'roadblock', 'modular', 'construction', 'boundary', 'fence'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'highway_concrete', options: ['highway_concrete', 'construction_hazard', 'tactical_bunker'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.1 },
        topExtension: { type: 'select', group: 'structure', default: 'guard_rail', options: ['none', 'guard_rail', 'fence_screen'] },
        hasBeaconLamps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Highway Guard Barrier',
            values: { colorway: 'highway_concrete', accentColor: '', wallHeight: 1.0, topExtension: 'guard_rail', hasBeaconLamps: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Jersey Block',
            values: { colorway: 'highway_concrete', accentColor: '', wallHeight: 0.8, topExtension: 'none', hasBeaconLamps: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Hazard Screen Wall',
            values: { colorway: 'construction_hazard', accentColor: '', wallHeight: 1.2, topExtension: 'fence_screen', hasBeaconLamps: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Roadblock Beacons',
            values: { colorway: 'construction_hazard', accentColor: '#FF9E2C', wallHeight: 1.0, topExtension: 'none', hasBeaconLamps: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Tactical Bunker Screen',
            values: { colorway: 'tactical_bunker', accentColor: '#00E5FF', wallHeight: 1.1, topExtension: 'fence_screen', hasBeaconLamps: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_chainlink_fence', 'construction_traffic_cone_set', 'security_checkpoint_gate', 'industrial_bollard_row'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['highway_concrete', 'construction_hazard', 'tactical_bunker'], 'highway_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 0.8, 1.2, 1.0);
    const topExtension = pick(options.topExtension, ['none', 'guard_rail', 'fence_screen'], 'guard_rail');
    const hasBeaconLamps = options.hasBeaconLamps !== undefined ? Boolean(options.hasBeaconLamps) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topExtension, hasBeaconLamps, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        highway_concrete: {
            concrete: '#9298A0',
            trim: '#6D747E',
            steel: '#49525E',
            paint: '#E8A825',
            rubber: '#2A2E35',
            stripeA: '#F2B729',
            stripeB: '#252930',
            beacon: '#FF9E2C'
        },
        construction_hazard: {
            concrete: '#9E9B94',
            trim: '#73706A',
            steel: '#3C434E',
            paint: '#E05A2B',
            rubber: '#24272C',
            stripeA: '#F55E2A',
            stripeB: '#F4F6F8',
            beacon: '#FF9E2C'
        },
        tactical_bunker: {
            concrete: '#69706B',
            trim: '#4C534E',
            steel: '#353C42',
            paint: '#4B5B4A',
            rubber: '#22262A',
            stripeA: '#D4A24C',
            stripeB: '#2B3036',
            beacon: '#FF3B3B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.highway_concrete;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const extHeight = topExtension === 'fence_screen' ? 0.68 : (topExtension === 'guard_rail' ? 0.34 : 0.0);
    const L = strictLayout({
        wallW: 2.0,
        insetHalfW: 0.994,
        barrierH: wallHeight,
        totalH: wallHeight + extHeight,
        baseHalfD: 0.31,
        toeH: 0.13,
        flareHalfD: 0.145,
        flareH: 0.36,
        topHalfD: 0.105,
        capH: 0.048,
        extH: extHeight,
        rPost: 0.026,
        rRail: 0.018,
        rBolt: 0.014,
        rEye: 0.042,
        rBeacon: 0.052
    });

    const smooth = roleProfile.smoothness || 2.4;
    const matConcrete = makeMat('mat_barrier_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.totalH]
    });
    const matTrim = makeMat('mat_barrier_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.80,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, L.totalH]
    });
    const matRubber = makeMat('mat_barrier_rubber', 'primary_surface', {
        color: pal.rubber,
        roughness: 0.72,
        metalness: 0.03,
        microTexture: true,
        microKind: 'rubber',
        aoYRange: [0, L.totalH]
    });
    const matSteel = makeMat('mat_barrier_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.86,
        microTexture: true,
        microKind: 'metal'
    });
    const matPaint = makeMat('mat_barrier_paint', 'cloth_accent', {
        color: pal.paint,
        roughness: 0.44,
        metalness: 0.08
    });
    const matBeacon = makeMat('mat_barrier_beacon', 'emissive_core', {
        color: beaconHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: beaconHex,
        emissiveIntensity: nightMode ? 1.65 : 0.24,
        dayEmissive: beaconHex,
        dayEmissiveIntensity: 0.24,
        nightEmissive: beaconHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matReflector = makeMat('mat_barrier_reflector', 'glass_clear', {
        color: beaconHex,
        roughness: 0.12,
        metalness: 0.14,
        emissive: beaconHex,
        emissiveIntensity: nightMode ? 1.05 : 0.12,
        dayEmissive: beaconHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: beaconHex,
        nightEmissiveIntensity: 1.05,
        nightUseAccent: true
    });

    const matHazardDecal = makeCanvasDecal('mat_barrier_hazard_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.stripeB;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.stripeA;
        const stripeW = w * 0.14;
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(sx, h);
            ctx.lineTo(sx + stripeW, h);
            ctx.lineTo(sx + stripeW + h * 0.65, 0);
            ctx.lineTo(sx + h * 0.65, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = 'rgba(20,24,30,0.65)';
        ctx.lineWidth = Math.max(4, h * 0.08);
        ctx.strokeRect(4, 4, w - 8, h - 8);
    }, {
        width: 512,
        height: 128,
        roughness: 0.36,
        metalness: 0.04,
        transparent: false,
        dayEmissive: pal.stripeA,
        dayEmissiveIntensity: 0.04,
        nightEmissive: pal.stripeA,
        nightEmissiveIntensity: 0.28
    });

    const matStencilDecal = makeCanvasDecal('mat_barrier_stencil_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(32, 36, 42, 0.88)';
        ctx.fillRect(14, 16, w - 28, h - 32);
        ctx.strokeStyle = pal.stripeA;
        ctx.lineWidth = 4;
        ctx.strokeRect(18, 20, w - 36, h - 40);
        ctx.fillStyle = '#EAECEF';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('JB-200M // 2.4T', w * 0.5, h * 0.52, w - 52);
    }, {
        width: 256,
        height: 96,
        roughness: 0.62,
        metalness: 0.04,
        transparent: true,
        alphaTest: 0.2
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.highway_concrete;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_barrier_concrete) matByName.mat_barrier_concrete.color.set(p.concrete);
        if (matByName.mat_barrier_trim) matByName.mat_barrier_trim.color.set(p.trim);
        if (matByName.mat_barrier_steel) matByName.mat_barrier_steel.color.set(p.steel);
        if (matByName.mat_barrier_paint) matByName.mat_barrier_paint.color.set(p.paint);
        if (matByName.mat_barrier_rubber) matByName.mat_barrier_rubber.color.set(p.rubber);
        if (matByName.mat_barrier_beacon) {
            matByName.mat_barrier_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_barrier_beacon, bHex, 0.24);
            setNightEmissive(matByName.mat_barrier_beacon, bHex, 1.65);
        }
        if (matByName.mat_barrier_reflector) {
            matByName.mat_barrier_reflector.color.set(bHex);
            setDayEmissive(matByName.mat_barrier_reflector, bHex, 0.12);
            setNightEmissive(matByName.mat_barrier_reflector, bHex, 1.05);
        }
    });

    // Primary Jersey Concrete Core (exact 2.000m flat X mating faces)
    const jerseyProfile2D = [
        [-L.baseHalfD, 0.0],
        [L.baseHalfD, 0.0],
        [L.baseHalfD, L.toeH],
        [L.flareHalfD, L.flareH],
        [L.topHalfD, L.barrierH],
        [-L.topHalfD, L.barrierH],
        [-L.flareHalfD, L.flareH],
        [-L.baseHalfD, L.toeH]
    ];
    const coreGeo = makeBeveledExtrude(jerseyProfile2D, L.wallW, 0, {
        axis: 'x',
        cornerRadius: 0.015,
        cornerSegments: 2,
        bevelDepth: 0,
        bevelSegments: 0
    });
    const barrierCore = markNamedPart(makeMesh('barrier_concrete_core', coreGeo, matConcrete));
    barrierCore.position.set(0, 0, 0);
    animGroup.add(barrierCore);
    coreGeo.dispose();

    // Inset crest cap strip (strictly inside |x| <= 0.994m)
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.insetHalfW * 2, L.capH, L.topHalfD * 2 + 0.014, 0.010, 2, smooth));
    const capStrip = markNamedPart(makeMesh('barrier_crest_cap', capGeo, matTrim));
    capStrip.position.set(0, L.barrierH - L.capH * 0.5 + 0.012, 0);
    animGroup.add(capStrip);
    capGeo.dispose();

    // Rubber anti-slip footing pads (inboard of x = ±0.994m)
    const padGeo = makeRoundedBox(0.32, 0.026, L.baseHalfD * 2 + 0.014, 0.008, 1, smooth);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pad = makeMesh(`rubber_foot_pad_${tag}`, padGeo, matRubber);
        pad.position.set(sgn * 0.64, 0.013, 0);
        animGroup.add(pad);
    }
    padGeo.dispose();

    // Recessed forklift / drainage scupper bays on front (+Z) and back (-Z)
    const scupperGeoF = makeRecessedPanel(0.28, 0.095, 0.055, 0.022, 0.036, 0.006, { upAxis: '+z' });
    const scupperGeoB = makeRecessedPanel(0.28, 0.095, 0.055, 0.022, 0.036, 0.006, { upAxis: '-z' });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const scF = markNamedPart(makeMesh(`drainage_bay_f_${tag}`, scupperGeoF, matTrim));
        scF.position.set(sgn * 0.44, 0.062, L.baseHalfD - 0.014);
        const scB = makeMesh(`drainage_bay_b_${tag}`, scupperGeoB, matTrim);
        scB.position.set(sgn * 0.44, 0.062, -(L.baseHalfD - 0.014));
        animGroup.add(scF, scB);
    }
    scupperGeoF.dispose();
    scupperGeoB.dispose();

    // Vertical structural form-ribs wrapping upper stem
    const stemH = L.barrierH - L.flareH - 0.04;
    const stemMidY = L.flareH + stemH * 0.5;
    const ribGeo = makeRoundedBox(0.068, stemH, (L.flareHalfD + L.topHalfD) + 0.018, 0.008, 1, smooth);
    for (const [idx, rx] of [-0.62, 0.0, 0.62].entries()) {
        const rib = makeMesh(`concrete_rib_${idx + 1}`, ribGeo, matTrim);
        rib.position.set(rx, stemMidY, 0);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Steel form-tie anchor plugs on front and back
    const plugGeo = new THREE.CylinderGeometry(0.020, 0.020, 0.028, 8);
    plugGeo.rotateX(Math.PI * 0.5);
    const stemMidZ = (L.flareHalfD + L.topHalfD) * 0.5;
    for (const [si, zSgn] of [1, -1].entries()) {
        const sideTag = zSgn > 0 ? 'f' : 'b';
        for (const [xi, px] of [-0.32, 0.32].entries()) {
            const plug = makeMesh(`form_tie_plug_${sideTag}_${xi + 1}`, plugGeo, matSteel);
            plug.position.set(px, L.flareH + stemH * 0.32, zSgn * (stemMidZ + 0.006));
            animGroup.add(plug);
        }
    }
    plugGeo.dispose();

    // Heavy steel interlock coupler plates & hex anchor bolts near ends (strictly |x| <= 0.992m)
    const couplerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.24, L.flareHalfD * 2 + 0.028, 0.010, 1, smooth));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.026, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cx = sgn * 0.915;
        const coupler = markNamedPart(makeMesh(`end_coupler_plate_${tag}`, couplerGeo, matSteel));
        coupler.position.set(cx, L.flareH + 0.14, 0);
        animGroup.add(coupler);

        for (const zSgn of [1, -1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const bolt = makeMesh(`coupler_bolt_${tag}_${zTag}`, boltGeo, matSteel);
            bolt.position.set(cx, L.flareH + 0.14, zSgn * (L.flareHalfD + 0.018));
            animGroup.add(bolt);
        }
    }
    couplerGeo.dispose();
    boltGeo.dispose();

    // Cast-iron crane lifting eye loops embedded into top crest
    const eyeGeo = new THREE.TorusGeometry(L.rEye, 0.011, 8, 16);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eye = markNamedPart(makeMesh(`lifting_eye_${tag}`, eyeGeo, matSteel));
        eye.position.set(sgn * 0.48, L.barrierH + 0.018, 0);
        animGroup.add(eye);
    }
    eyeGeo.dispose();

    // Vertical bolted hazard decal plates & 512px chevron strips (front + back)
    const plateH = 0.16;
    const plateW = 1.12;
    const plateY = L.barrierH - 0.16;
    const plateZ = L.topHalfD + 0.024;
    const plateGeo = makeRoundedBox(plateW, plateH, 0.024, 0.006, 1, smooth);
    const hazardPlateF = markNamedPart(makeMesh('hazard_plate_front', plateGeo, matSteel));
    hazardPlateF.position.set(0, plateY, plateZ);
    const hazardPlateB = makeMesh('hazard_plate_back', plateGeo, matSteel);
    hazardPlateB.position.set(0, plateY, -plateZ);
    animGroup.add(hazardPlateF, hazardPlateB);
    plateGeo.dispose();

    mountSurfaceDecal('hazard_chevron_front', hazardPlateF, matHazardDecal, [plateW * 0.94, plateH * 0.84], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('hazard_chevron_back', hazardPlateB, matHazardDecal, [plateW * 0.94, plateH * 0.84], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // Serial stencil plaque on front lower face
    const stencilPlateGeo = makeRoundedBox(0.38, 0.12, 0.020, 0.005, 1, smooth);
    const stencilPlate = makeMesh('stencil_plaque_front', stencilPlateGeo, matTrim);
    stencilPlate.position.set(-0.32, L.flareH + 0.08, L.flareHalfD + 0.008);
    animGroup.add(stencilPlate);
    stencilPlateGeo.dispose();

    mountSurfaceDecal('serial_stencil_front', stencilPlate, matStencilDecal, [0.34, 0.10], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // Raised reflective cat-eye delineators on front & back shoulders
    const reflGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.052, 0.026, 0.008, 1, smooth));
    for (const zSgn of [1, -1]) {
        const zTag = zSgn > 0 ? 'f' : 'b';
        for (const sgn of [-1, 1]) {
            const xTag = sgn > 0 ? 'l' : 'r';
            const refl = makeMesh(`reflector_stud_${zTag}_${xTag}`, reflGeo, matReflector);
            refl.position.set(sgn * 0.74, L.barrierH - 0.14, zSgn * (L.topHalfD + 0.024));
            animGroup.add(refl);
        }
    }
    reflGeo.dispose();

    // Optional Top Extension: Guard Rail or Security Fence Screen
    let extGroup = null;
    if (topExtension !== 'none') {
        extGroup = markNamedPart(makeGroup('barrier_top_extension'));
        animGroup.add(extGroup);

        const postXs = [-0.82, 0.0, 0.82];
        const postGeo = new THREE.CylinderGeometry(L.rPost, L.rPost, L.extH + 0.03, 10);
        const flangeGeo = makeRoundedBox(0.11, 0.026, 0.11, 0.006, 1, smooth);
        for (const [pi, px] of postXs.entries()) {
            const flange = makeMesh(`ext_post_flange_${pi + 1}`, flangeGeo, matSteel);
            flange.position.set(px, L.barrierH + 0.022, 0);
            const post = makeMesh(`ext_post_${pi + 1}`, postGeo, matSteel);
            post.position.set(px, L.barrierH + L.extH * 0.5 + 0.015, 0);
            extGroup.add(flange, post);
        }
        postGeo.dispose();
        flangeGeo.dispose();

        const railW = L.insetHalfW * 2;
        const railGeo = makeRoundedBox(railW, 0.042, 0.042, 0.012, 2, smooth);
        const topRail = markNamedPart(makeMesh('ext_top_rail', railGeo, matPaint));
        topRail.position.set(0, L.barrierH + L.extH - 0.01, 0);
        extGroup.add(topRail);

        const midRail = makeMesh('ext_mid_rail', railGeo, matPaint);
        midRail.position.set(0, L.barrierH + L.extH * 0.45, 0);
        extGroup.add(midRail);
        railGeo.dispose();

        if (topExtension === 'fence_screen') {
            const picketGeo = new THREE.CylinderGeometry(0.010, 0.010, L.extH - 0.04, 8);
            for (const [ki, kx] of [-0.62, -0.41, -0.20, 0.20, 0.41, 0.62].entries()) {
                const picket = makeMesh(`ext_fence_picket_${ki + 1}`, picketGeo, matSteel);
                picket.position.set(kx, L.barrierH + L.extH * 0.5, 0);
                extGroup.add(picket);
            }
            picketGeo.dispose();

            const braceL = makeStrutBetween('ext_diag_brace_l', [-0.80, L.barrierH + 0.08, 0.024], [-0.02, L.barrierH + L.extH - 0.06, 0.024], 0.011, matSteel, { parent: extGroup });
            const braceR = makeStrutBetween('ext_diag_brace_r', [0.02, L.barrierH + L.extH - 0.06, 0.024], [0.80, L.barrierH + 0.08, 0.024], 0.011, matSteel, { parent: extGroup });
            extGroup.add(braceL, braceR);
        }
    }

    // Optional Solar Hazard Beacon Lamps
    if (hasBeaconLamps) {
        const beaconY = topExtension !== 'none' ? (L.barrierH + L.extH + 0.012) : (L.barrierH + 0.012);
        const bBaseGeo = makeRoundedBox(0.13, 0.048, 0.13, 0.010, 1, smooth);
        const bDomeGeo = new THREE.CylinderGeometry(L.rBeacon * 0.86, L.rBeacon, 0.095, 12);
        const bCapGeo = new THREE.CylinderGeometry(L.rBeacon * 0.92, L.rBeacon * 0.92, 0.020, 12);
        const bGuardGeo = new THREE.TorusGeometry(L.rBeacon * 1.12, 0.008, 6, 14);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.82;
            const bBase = markNamedPart(makeMesh(`beacon_base_${tag}`, bBaseGeo, matSteel));
            bBase.position.set(bx, beaconY + 0.022, 0);
            const bDome = markNamedPart(makeMesh(`beacon_lens_${tag}`, bDomeGeo, matBeacon, false));
            bDome.position.set(bx, beaconY + 0.086, 0);
            const bCap = makeMesh(`beacon_solar_cap_${tag}`, bCapGeo, matRubber);
            bCap.position.set(bx, beaconY + 0.140, 0);
            const bGuard = makeMesh(`beacon_guard_${tag}`, bGuardGeo, matSteel);
            bGuard.position.set(bx, beaconY + 0.086, 0);
            animGroup.add(bBase, bDome, bCap, bGuard);
        }
        bBaseGeo.dispose();
        bDomeGeo.dispose();
        bCapGeo.dispose();
        bGuardGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.barrierH + 0.012, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(barrierCore, { name: 'col_barrier_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (extGroup) {
        addAutoCollider(extGroup, { name: 'col_barrier_extension', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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