// Asset: harbor_boat_ramp | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 6m modular harbor boat launch slipway with ribbed concrete ramp, granite seawalls,
// mooring bollards, translucent water lap, asymmetric timber finger pier, winch post & beacon.

export const meta = {
    id: 'harbor_boat_ramp',
    name: 'Harbor Boat Ramp',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'boat_launch_ramp', 'harbor_dock', 'tiling_surface'],
    sceneTags: ['harbor', 'boat', 'ramp', 'slipway', 'dock', 'marina', 'pier', 'bridge', 'coastal'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'maritime_granite', options: ['maritime_granite', 'coastal_sandstone', 'industrial_port'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        curbHeight: { type: 'number', group: 'proportion', default: 0.28, min: 0.20, max: 0.38, step: 0.02 },
        rampDrop: { type: 'number', group: 'proportion', default: 0.52, min: 0.36, max: 0.68, step: 0.04 },
        ribCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 1 },
        hasFingerPier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Maritime Granite Slipway', values: { colorway: 'maritime_granite', accentColor: '', curbHeight: 0.28, rampDrop: 0.52, ribCount: 6, hasFingerPier: true, nightMode: false } },
        compact_min: { label: 'Low-Tide Open Ramp', values: { colorway: 'coastal_sandstone', accentColor: '', curbHeight: 0.20, rampDrop: 0.36, ribCount: 4, hasFingerPier: false, nightMode: false } },
        grand_max: { label: 'Heavy Port Launch', values: { colorway: 'industrial_port', accentColor: '', curbHeight: 0.38, rampDrop: 0.68, ribCount: 8, hasFingerPier: true, nightMode: false } },
        night_or_state: { label: 'Night Beacon Harbor', values: { colorway: 'maritime_granite', accentColor: '#00E5FF', curbHeight: 0.30, rampDrop: 0.52, ribCount: 6, hasFingerPier: true, nightMode: true } },
        alt_silhouette: { label: 'Steep Coastal Slip', values: { colorway: 'coastal_sandstone', accentColor: '#FF9E2C', curbHeight: 0.34, rampDrop: 0.60, ribCount: 5, hasFingerPier: false, nightMode: false } }
    },
    relatedAssets: ['harbor_wooden_jetty', 'coastal_stone_breakwater', 'harbor_crane_gantry', 'marina_mooring_pontoon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeSmoothBlob,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['maritime_granite', 'coastal_sandstone', 'industrial_port'], 'maritime_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const curbHeight = clamp(options.curbHeight, 0.20, 0.38, 0.28);
    const rampDrop = clamp(options.rampDrop, 0.36, 0.68, 0.52);
    const ribCount = clampInt(options.ribCount, 4, 8, 6);
    const hasFingerPier = options.hasFingerPier !== undefined ? Boolean(options.hasFingerPier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, curbHeight, rampDrop, ribCount, hasFingerPier, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        maritime_granite: {
            concrete: '#7D8590', concreteDark: '#59616D', seawall: '#8C949E', coping: '#B2B8C0',
            wood: '#9C6B3F', woodDark: '#6E4726', metal: '#3D4550', brass: '#D4A24C',
            stripe: '#F2C94C', buoy: '#D9433B', water: '#3AA6D8', foam: '#EEF5FB', glow: '#FF9E2C'
        },
        coastal_sandstone: {
            concrete: '#B5A894', concreteDark: '#8B7F6D', seawall: '#C8B89E', coping: '#DDD0BA',
            wood: '#A67244', woodDark: '#754C29', metal: '#464C54', brass: '#D9A84E',
            stripe: '#F4CE52', buoy: '#E04B3F', water: '#2FAED4', foam: '#F4F8FB', glow: '#FFBE42'
        },
        industrial_port: {
            concrete: '#636A73', concreteDark: '#434952', seawall: '#525964', coping: '#7D8590',
            wood: '#7C5738', woodDark: '#543923', metal: '#2E343D', brass: '#C9963E',
            stripe: '#F5B82E', buoy: '#C93B4B', water: '#2D88B8', foam: '#E4EFF5', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.maritime_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseH = 0.22;
    const upperY = baseH + rampDrop;
    const lowerY = baseH + 0.04;
    const apronEndZ = -1.75;
    const halfSnap = 3.0;
    const slopeRun = halfSnap - apronEndZ;
    const slopeRise = upperY - lowerY;
    const slopeAngle = Math.atan2(slopeRise, slopeRun);

    const L = strictLayout({
        snap: 6.0, halfSnap, totalW: 6.0, rampW: 4.24, curbW: 0.88,
        baseH, upperY, lowerY, curbH: curbHeight, seawallH: upperY + curbHeight,
        apronEndZ, slopeRun, slopeRise, slopeAngle,
        waterY: lowerY + 0.16, waterStartZ: 0.45,
        pierW: 0.56, pierStartZ: -0.45, pierEndZ: 2.76,
        ribCount, hasFingerPier
    });

    const evalRampY = (z) => {
        if (z <= L.apronEndZ) return L.upperY;
        const t = clamp((z - L.apronEndZ) / L.slopeRun, 0, 1, 0);
        return L.upperY + (L.lowerY - L.upperY) * t;
    };

    const matConcrete = makeMat('mat_ramp_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matConcreteDark = makeMat('mat_ramp_concrete_dark', 'stone_mineral', {
        color: pal.concreteDark, roughness: 0.90, metalness: 0.02
    });
    const matSeawall = makeMat('mat_ramp_seawall', 'stone_mineral', {
        color: pal.seawall, roughness: 0.86, metalness: 0.02
    });
    const matCoping = makeMat('mat_ramp_coping', 'stone_mineral', {
        color: pal.coping, roughness: 0.82, metalness: 0.04
    });
    const matWood = makeMat('mat_ramp_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matWoodDark = makeMat('mat_ramp_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02
    });
    const matMetal = makeMat('mat_ramp_iron', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_ramp_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_ramp_rubber', 'secondary_trim', {
        color: '#2A2E35', roughness: 0.78, metalness: 0.04, microKind: 'rubber'
    });
    const matStripe = makeMat('mat_ramp_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.58, metalness: 0.02
    });
    const matBuoy = makeMat('mat_ramp_buoy', 'primary_surface', {
        color: pal.buoy, roughness: 0.44, metalness: 0.04
    });
    const matFoam = makeMat('mat_ramp_foam', 'primary_surface', {
        color: pal.foam, roughness: 0.46, metalness: 0.02
    });
    const matWater = makeMat('mat_ramp_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.74, depthWrite: false
    });
    const matGlow = makeMat('mat_ramp_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.maritime_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ramp_concrete) matByName.mat_ramp_concrete.color.set(p.concrete);
        if (matByName.mat_ramp_concrete_dark) matByName.mat_ramp_concrete_dark.color.set(p.concreteDark);
        if (matByName.mat_ramp_seawall) matByName.mat_ramp_seawall.color.set(p.seawall);
        if (matByName.mat_ramp_coping) matByName.mat_ramp_coping.color.set(p.coping);
        if (matByName.mat_ramp_wood) matByName.mat_ramp_wood.color.set(p.wood);
        if (matByName.mat_ramp_wood_dark) matByName.mat_ramp_wood_dark.color.set(p.woodDark);
        if (matByName.mat_ramp_iron) matByName.mat_ramp_iron.color.set(p.metal);
        if (matByName.mat_ramp_brass) matByName.mat_ramp_brass.color.set(p.brass);
        if (matByName.mat_ramp_stripe) matByName.mat_ramp_stripe.color.set(p.stripe);
        if (matByName.mat_ramp_buoy) matByName.mat_ramp_buoy.color.set(p.buoy);
        if (matByName.mat_ramp_water) matByName.mat_ramp_water.color.set(p.water);
        if (matByName.mat_ramp_beacon) {
            matByName.mat_ramp_beacon.color.set(g);
            setDayEmissive(matByName.mat_ramp_beacon, g, 0.28);
            setNightEmissive(matByName.mat_ramp_beacon, g, 1.60);
        }
    });

    // 1. Primary Foundation & Sloped Concrete Slipway (6.000m locked Z depth)
    const foundation = markNamedPart(makeMesh(
        'ramp_foundation_slab',
        makeRoundedBox(L.totalW, L.baseH, L.snap, 0.015, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matConcreteDark
    ));
    foundation.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(foundation);

    const bv = 0.012;
    const slipPts = [
        [-L.halfSnap + bv, L.baseH - 0.02],
        [-L.halfSnap + bv, L.upperY],
        [L.apronEndZ, L.upperY],
        [L.halfSnap - bv, L.lowerY],
        [L.halfSnap - bv, L.baseH - 0.02]
    ];
    const slipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(slipPts, L.rampW, bv, {
        axis: 'x', cornerRadius: 0.015, bevelSegments: 2
    }));
    const slipway = markNamedPart(makeMesh('ramp_concrete_slipway', slipGeo, matConcrete));
    animGroup.add(slipway);
    slipGeo.dispose();

    // Transverse anti-slip concrete traction ribs along sloped ramp
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rampW - 0.44, 0.028, 0.11, 0.008, 1, 2.4));
    for (let i = 0; i < L.ribCount; i++) {
        const t = (i + 0.5) / L.ribCount;
        const rz = L.apronEndZ + 0.35 + t * (L.slopeRun - 0.85);
        const rib = makeMesh(`ramp_traction_rib_${i + 1}`, ribGeo, matConcreteDark);
        rib.position.set(0, evalRampY(rz) + 0.004, rz);
        rib.rotation.x = L.slopeAngle;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Raised solid safety lane stripes (no polygonOffset, >= 0.016m thick)
    const apronStripeLen = (L.apronEndZ - (-L.halfSnap)) - 0.06;
    const apronStripeGeo = makeRoundedBox(0.11, 0.018, apronStripeLen, 0.004, 1, 2.5);
    const slopeStripeLen = Math.hypot(L.slopeRun - 0.16, L.slopeRise * ((L.slopeRun - 0.16) / L.slopeRun));
    const slopeStripeGeo = makeRoundedBox(0.11, 0.018, slopeStripeLen, 0.004, 1, 2.5);
    const slopeMidZ = L.apronEndZ + (L.slopeRun - 0.12) * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.rampW * 0.5 - 0.15);
        const aLine = makeMesh(`ramp_apron_stripe_${tag}`, apronStripeGeo, matStripe);
        aLine.position.set(sx, L.upperY + 0.008, -L.halfSnap + 0.03 + apronStripeLen * 0.5);
        const sLine = makeMesh(`ramp_slope_stripe_${tag}`, slopeStripeGeo, matStripe);
        sLine.position.set(sx, evalRampY(slopeMidZ) + 0.008, slopeMidZ);
        sLine.rotation.x = L.slopeAngle;
        animGroup.add(aLine, sLine);
    }
    apronStripeGeo.dispose();
    slopeStripeGeo.dispose();

    // Recessed cast-iron storm drain & maritime compass apron medallion
    const drain = markNamedPart(makeMesh(
        'ramp_quay_drain',
        makeRecessedPanel(1.24, 0.06, 0.36, 0.045, 0.042, 0.006, { upAxis: '+y' }),
        matMetal
    ));
    drain.position.set(-0.92, L.upperY - 0.018, -2.38);
    animGroup.add(drain);

    const medallionGeo = makeLatheProfile([[0, 0], [0.40, 0], [0.40, 0.016], [0.38, 0.022], [0, 0.022]], 20);
    const medallionPad = makeMesh('ramp_compass_medallion', medallionGeo, matCoping);
    medallionPad.position.set(0.95, L.upperY - 0.004, -2.38);
    animGroup.add(medallionPad);
    medallionGeo.dispose();

    const matCompass = makeCanvasDecal('mat_ramp_compass_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: pal.concreteDark, primaryColor: pal.stripe, accentColor: pal.foam
        });
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.14 });
    mountSurfaceDecal('ramp_compass_decal', medallionPad, matCompass, [0.68, 0.68], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
    });

    // 2. Flanking Harbor Seawalls, Coping Stones, Relief Bays & Cast-Iron Bollards
    const reliefGeo = makeRecessedPanel(0.08, 0.34, 0.92, 0.05, 0.045, 0.008, { upAxis: '+x' });
    const bollardPts = [
        [0, 0], [0.16, 0], [0.16, 0.04], [0.11, 0.06], [0.095, 0.24],
        [0.135, 0.28], [0.135, 0.34], [0.09, 0.37], [0, 0.37]
    ];
    const bollardGeo = makeLatheProfile(bollardPts, 14);
    const hornGeo = makeRoundedBox(0.32, 0.048, 0.048, 0.012, 1, 2.5);
    const markerBezelGeo = makeRoundedBox(0.14, 0.036, 0.14, 0.008, 1, 2.5);
    const markerLensGeo = makeRoundedBox(0.08, 0.024, 0.08, 0.006, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const swX = sgn * (L.rampW * 0.5 + L.curbW * 0.5);
        const wallBodyH = L.seawallH - 0.08;
        const seawall = markNamedPart(makeMesh(
            `seawall_curb_${tag}`,
            makeRoundedBox(L.curbW, wallBodyH, L.snap, 0.020, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
            matSeawall
        ));
        seawall.position.set(swX, wallBodyH * 0.5, 0);
        animGroup.add(seawall);

        const coping = markNamedPart(makeMesh(
            `seawall_coping_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.curbW + 0.06, 0.10, L.snap, 0.018, { segments: 1, smoothness: 2.4, flatAxes: ['z'] })),
            matCoping
        ));
        coping.position.set(swX, L.seawallH - 0.05, 0);
        animGroup.add(coping);

        for (const rz of [-1.85, 0, 1.85]) {
            const rel = makeMesh(`seawall_relief_${tag}_${rz}`, reliefGeo, matConcreteDark);
            rel.position.set(swX + sgn * (L.curbW * 0.5 - 0.01), wallBodyH * 0.52, rz);
            if (sgn < 0) rel.rotation.y = Math.PI;
            animGroup.add(rel);
        }

        for (const [bi, bz] of [['b', -2.18], ['f', 1.92]]) {
            const bol = markNamedPart(makeMesh(`mooring_bollard_${tag}_${bi}`, bollardGeo, matMetal));
            bol.position.set(swX, L.seawallH - 0.015, bz);
            const horn = makeMesh(`mooring_horn_${tag}_${bi}`, hornGeo, matBrass);
            horn.position.set(swX, L.seawallH + 0.24, bz);
            animGroup.add(bol, horn);
        }

        for (const [mi, mz] of [[1, -0.85], [2, 0.85]]) {
            const mx = swX - sgn * (L.curbW * 0.34);
            const bezel = makeMesh(`seawall_marker_bezel_${tag}_${mi}`, markerBezelGeo, matMetal);
            bezel.position.set(mx, L.seawallH + 0.010, mz);
            const lens = makeMesh(`seawall_marker_lens_${tag}_${mi}`, markerLensGeo, matGlow, false);
            lens.position.set(mx, L.seawallH + 0.022, mz);
            animGroup.add(bezel, lens);
        }
    }
    reliefGeo.dispose();
    bollardGeo.dispose();
    hornGeo.dispose();
    markerBezelGeo.dispose();
    markerLensGeo.dispose();

    // 3. Harbor Water Lap & Stylized Foam Edge (+Z lower end)
    const waterLen = L.halfSnap - L.waterStartZ;
    const waterThick = L.waterY - L.baseH;
    const waterMesh = markNamedPart(makeMesh(
        'harbor_water_surface',
        makeRoundedBox(L.rampW - 0.04, Math.max(0.08, waterThick), waterLen, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matWater,
        false
    ));
    waterMesh.position.set(0, L.waterY - Math.max(0.08, waterThick) * 0.5, L.waterStartZ + waterLen * 0.5);
    animGroup.add(waterMesh);

    const foamGeo = makeSmoothBlob(0.14, { wSeg: 10, hSeg: 7, amp: 0.14, scaleX: 3.8, scaleY: 0.32, scaleZ: 0.95 });
    for (const [fi, fx, fz] of [[1, -1.25, L.waterStartZ + 0.08], [2, 0.05, L.waterStartZ + 0.04], [3, 1.18, L.waterStartZ + 0.10]]) {
        const foam = makeMesh(`harbor_water_foam_${fi}`, foamGeo, matFoam, false);
        foam.position.set(fx, L.waterY - 0.01, fz);
        animGroup.add(foam);
    }
    foamGeo.dispose();

    // 4. Asymmetric Hero Detail A: Wooden Boarding Finger Pier & Rubber Tire Fenders (+X side)
    if (L.hasFingerPier) {
        const pierX = L.rampW * 0.5 - L.pierW * 0.5 + 0.08;
        const pierY = L.seawallH - 0.16;
        const pierLen = L.pierEndZ - L.pierStartZ;
        const pierMidZ = (L.pierStartZ + L.pierEndZ) * 0.5;

        const stringerGeo = makeRoundedBox(0.10, 0.12, pierLen, 0.015, 1, 2.5);
        for (const [si, sx] of [['in', pierX - L.pierW * 0.34], ['out', pierX + L.pierW * 0.34]]) {
            const str = makeMesh(`pier_stringer_${si}`, stringerGeo, matWoodDark);
            str.position.set(sx, pierY - 0.07, pierMidZ);
            animGroup.add(str);
        }
        stringerGeo.dispose();

        const plankCount = 9;
        const plankPitch = pierLen / plankCount;
        const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.06, 0.065, plankPitch * 0.84, 0.012, 1, 2.4));
        for (let i = 0; i < plankCount; i++) {
            const pz = L.pierStartZ + (i + 0.5) * plankPitch;
            const plank = makeMesh(`pier_deck_plank_${i + 1}`, plankGeo, i % 3 === 0 ? matWoodDark : matWood);
            plank.position.set(pierX, pierY + 0.01, pz);
            plank.rotation.z = (rand() - 0.5) * 0.03;
            plank.rotation.y = (rand() - 0.5) * 0.025;
            animGroup.add(plank);
        }
        plankGeo.dispose();

        const pilingH = L.seawallH + 0.28;
        const pilingGeo = makeLatheProfile([[0, 0], [0.105, 0], [0.10, pilingH - 0.05], [0.085, pilingH], [0, pilingH]], 12);
        const capBandGeo = makeLatheProfile([[0, 0], [0.108, 0], [0.108, 0.07], [0, 0.07]], 12);
        const tireGeo = new THREE.TorusGeometry(0.15, 0.056, 7, 12);
        tireGeo.rotateY(Math.PI * 0.5);

        for (const [pi, pz] of [[1, -0.18], [2, 1.18], [3, 2.54]]) {
            const pilX = pierX - L.pierW * 0.38;
            const piling = markNamedPart(makeMesh(`pier_piling_${pi}`, pilingGeo, matWoodDark));
            piling.position.set(pilX, 0.04, pz);
            const band = makeMesh(`pier_piling_band_${pi}`, capBandGeo, matBrass);
            band.position.set(pilX, pilingH - 0.14, pz);
            animGroup.add(piling, band);
        }
        for (const [ti, tz] of [[1, 0.35], [2, 1.48], [3, 2.48]]) {
            const fenderX = pierX - L.pierW * 0.5 - 0.05;
            const tire = makeMesh(`pier_tire_fender_${ti}`, tireGeo, matRubber);
            tire.position.set(fenderX, pierY - 0.18, tz);
            animGroup.add(tire);
            makeStrutBetween(`pier_fender_chain_${ti}`, [fenderX + 0.04, pierY - 0.02, tz], [fenderX + 0.01, pierY - 0.16, tz], 0.014, matMetal, { parent: animGroup, embed: 0.02 });
        }
        pilingGeo.dispose();
        capBandGeo.dispose();
        tireGeo.dispose();
    }

    // 5. Asymmetric Hero Detail B: Winch Post, Launch Signboard & Harbor Beacon (-X seawall)
    const rightSwX = -(L.rampW * 0.5 + L.curbW * 0.5);

    // 5a. Boat Trailer Winch Post
    const winchZ = -1.12;
    const winchPost = markNamedPart(makeMesh('harbor_winch_post', bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.88, 0.16, 0.022, 1, 2.5)), matMetal));
    winchPost.position.set(rightSwX, L.seawallH + 0.42, winchZ);
    const winchBase = makeMesh('harbor_winch_flange', makeRoundedBox(0.32, 0.06, 0.32, 0.012, 1, 2.5), matMetal);
    winchBase.position.set(rightSwX, L.seawallH + 0.02, winchZ);
    const drumGeo = makeLatheProfile([[0, -0.11], [0.12, -0.11], [0.12, -0.08], [0.075, -0.08], [0.075, 0.08], [0.12, 0.08], [0.12, 0.11], [0, 0.11]], 14);
    drumGeo.rotateZ(Math.PI * 0.5);
    const winchDrum = makeMesh('harbor_winch_drum', drumGeo, matBrass);
    winchDrum.position.set(rightSwX + 0.12, L.seawallH + 0.74, winchZ);
    const crankGeo = makeTaperedTube([[0, 0, 0], [0.12, 0, 0], [0.12, 0.16, 0], [0.22, 0.16, 0]], 0.018, 12, 8);
    const winchCrank = makeMesh('harbor_winch_crank', crankGeo, matMetal);
    winchCrank.position.set(rightSwX - 0.08, L.seawallH + 0.74, winchZ);
    winchCrank.rotation.y = Math.PI;
    animGroup.add(winchPost, winchBase, winchDrum, winchCrank);
    drumGeo.dispose();
    crankGeo.dispose();

    // 5b. Harbor Launch Signboard with 512px Canvas Decal
    const signZ = 0.42;
    const signPostGeo = makeRoundedBox(0.065, 1.38, 0.065, 0.012, 1, 2.5);
    for (const dx of [-0.24, 0.24]) {
        const sp = makeMesh(`harbor_sign_post_${dx > 0 ? 'in' : 'out'}`, signPostGeo, matMetal);
        sp.position.set(rightSwX + dx, L.seawallH + 0.67, signZ);
        animGroup.add(sp);
    }
    signPostGeo.dispose();

    const signBoard = markNamedPart(makeMesh(
        'harbor_launch_signboard',
        bakeConvexEdgeHighlight(makeRoundedBox(0.66, 0.46, 0.075, 0.016, 2, 2.4)),
        matCoping
    ));
    signBoard.position.set(rightSwX, L.seawallH + 1.18, signZ);
    animGroup.add(signBoard);

    const matSignFront = makeCanvasDecal('mat_harbor_sign_front', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D4E89';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#EEF5FB';
        ctx2d.lineWidth = 16;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#F2C94C';
        ctx2d.fillRect(36, h * 0.56, w - 72, 18);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BOAT RAMP', w * 0.5, h * 0.34, w - 84);
        ctx2d.fillStyle = '#F2C94C';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('NO WAKE ZONE', w * 0.5, h * 0.76, w - 84);
    }, { width: 512, height: 320, roughness: 0.38, metalness: 0.08 });
    mountSurfaceDecal('harbor_sign_face_f', signBoard, matSignFront, [0.58, 0.38], {
        face: '+z', surfaceOffset: 0.0045, parent: animGroup
    });

    const matSignBack = makeCanvasDecal('mat_harbor_sign_back', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B3440';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SLIPWAY 01', w * 0.5, h * 0.42, w - 84);
        ctx2d.fillStyle = '#8FD3F4';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('MAX 5 KNOTS', w * 0.5, h * 0.70, w - 84);
    }, { width: 512, height: 320, roughness: 0.42, metalness: 0.08 });
    mountSurfaceDecal('harbor_sign_face_b', signBoard, matSignBack, [0.58, 0.38], {
        face: '-z', surfaceOffset: 0.0045, parent: animGroup
    });

    // 5c. Harbor Navigation Beacon Lamp Post & Lifebuoy Ring
    const beaconZ = 2.58;
    const postH = 1.92;
    const beaconPoleGeo = makeLatheProfile([
        [0, 0], [0.16, 0], [0.16, 0.06], [0.11, 0.14], [0.065, postH - 0.16],
        [0.14, postH - 0.12], [0.14, postH], [0, postH]
    ], 14);
    const beaconPole = markNamedPart(makeMesh('harbor_beacon_post', beaconPoleGeo, matMetal));
    beaconPole.position.set(rightSwX, L.seawallH - 0.02, beaconZ);
    animGroup.add(beaconPole);
    beaconPoleGeo.dispose();

    const lampBaseY = L.seawallH + postH - 0.02;
    const lanternCore = markNamedPart(makeMesh(
        'harbor_beacon_lens',
        makeLatheProfile([[0, 0], [0.105, 0], [0.12, 0.16], [0.105, 0.30], [0, 0.30]], 12),
        matGlow,
        false
    ));
    lanternCore.position.set(rightSwX, lampBaseY, beaconZ);
    const lanternCap = makeMesh(
        'harbor_beacon_cap',
        makeLatheProfile([[0, 0], [0.19, 0], [0.15, 0.09], [0.04, 0.18], [0, 0.21]], 12),
        matBrass
    );
    lanternCap.position.set(rightSwX, lampBaseY + 0.28, beaconZ);
    animGroup.add(lanternCore, lanternCap);

    for (let ci = 0; ci < 4; ci++) {
        const ang = (ci * Math.PI) * 0.5 + Math.PI * 0.25;
        const cx = rightSwX + Math.cos(ang) * 0.125;
        const cz = beaconZ + Math.sin(ang) * 0.125;
        makeStrutBetween(`beacon_cage_bar_${ci + 1}`, [cx, lampBaseY - 0.02, cz], [cx, lampBaseY + 0.30, cz], 0.012, matMetal, { parent: animGroup, embed: 0.015 });
    }

    // Lifebuoy Ring hung on the inner (+X) face of the beacon post
    const buoyY = L.seawallH + 0.96;
    makeStrutBetween('lifebuoy_hook', [rightSwX + 0.04, buoyY + 0.20, beaconZ], [rightSwX + 0.15, buoyY + 0.20, beaconZ], 0.016, matBrass, { parent: animGroup, embed: 0.02 });
    const buoyGeo = new THREE.TorusGeometry(0.21, 0.058, 7, 14);
    buoyGeo.rotateY(Math.PI * 0.5);
    const lifebuoy = markNamedPart(makeMesh('harbor_lifebuoy_ring', buoyGeo, matBuoy));
    lifebuoy.position.set(rightSwX + 0.14, buoyY, beaconZ);
    animGroup.add(lifebuoy);
    buoyGeo.dispose();

    const bandStrapGeo = makeRoundedBox(0.125, 0.065, 0.065, 0.012, 1, 2.5);
    for (let bi = 0; bi < 4; bi++) {
        const ang = bi * Math.PI * 0.5;
        const bStrap = makeMesh(`lifebuoy_band_${bi + 1}`, bandStrapGeo, matFoam);
        bStrap.position.set(rightSwX + 0.14, buoyY + Math.cos(ang) * 0.21, beaconZ + Math.sin(ang) * 0.21);
        animGroup.add(bStrap);
    }
    bandStrapGeo.dispose();

    // 6. Modular Port Sockets & Analytical Physics Colliders (incl. OBB for sloped ramp)
    addSocket('entry_port', animGroup, [0, L.upperY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.lowerY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_ramp_apron', type: 'box', parentNode: animGroup,
        center: [0, L.upperY * 0.5, (-L.halfSnap + L.apronEndZ) * 0.5],
        halfExtents: [L.rampW * 0.5, L.upperY * 0.5, (L.apronEndZ + L.halfSnap) * 0.5],
        layer: 'terrain'
    });
    const slopeMidY = (L.upperY + L.lowerY) * 0.5;
    const slopeLen = Math.hypot(L.slopeRun, L.slopeRise);
    addCollider({
        name: 'col_ramp_slope', type: 'box', parentNode: animGroup,
        center: [0, slopeMidY - 0.12, (L.apronEndZ + L.halfSnap) * 0.5],
        rot: [L.slopeAngle, 0, 0],
        halfExtents: [L.rampW * 0.5, 0.12, slopeLen * 0.5],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_seawall_l', type: 'box', parentNode: animGroup,
        center: [L.rampW * 0.5 + L.curbW * 0.5, L.seawallH * 0.5, 0],
        halfExtents: [L.curbW * 0.5, L.seawallH * 0.5, L.halfSnap],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_seawall_r', type: 'box', parentNode: animGroup,
        center: [-(L.rampW * 0.5 + L.curbW * 0.5), L.seawallH * 0.5, 0],
        halfExtents: [L.curbW * 0.5, L.seawallH * 0.5, L.halfSnap],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}