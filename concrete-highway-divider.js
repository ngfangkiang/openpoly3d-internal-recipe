// Asset: concrete_highway_divider | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m grid-locked Jersey highway barrier) | Rig: static_diorama
// Knobs: colorway, accentColor, barrierHeight, topAttachment, hasSideGuardRail, nightMode

export const meta = {
    id: 'concrete_highway_divider',
    name: 'Concrete Highway Divider',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'traffic_barrier', 'reflective_delineator'],
    sceneTags: ['highway', 'concrete', 'divider', 'jersey_barrier', 'road', 'modular', 'urban', 'construction'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'civic_concrete', options: ['civic_concrete', 'hazard_yellow', 'weathered_expressway'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrierHeight: { type: 'number', group: 'proportion', default: 0.95, min: 0.80, max: 1.15, step: 0.05 },
        topAttachment: { type: 'select', group: 'structure', default: 'reflector_paddles', options: ['bare_crest', 'reflector_paddles', 'glare_screen'] },
        hasSideGuardRail: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Civic Highway Divider',
            values: { colorway: 'civic_concrete', accentColor: '', barrierHeight: 0.95, topAttachment: 'reflector_paddles', hasSideGuardRail: false, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Jersey Block',
            values: { colorway: 'civic_concrete', accentColor: '', barrierHeight: 0.80, topAttachment: 'bare_crest', hasSideGuardRail: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Glare-Screen Divider',
            values: { colorway: 'hazard_yellow', accentColor: '', barrierHeight: 1.15, topAttachment: 'glare_screen', hasSideGuardRail: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Expressway Delineator',
            values: { colorway: 'weathered_expressway', accentColor: '#FF9E2C', barrierHeight: 1.00, topAttachment: 'reflector_paddles', hasSideGuardRail: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Glare-Louver Median',
            values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', barrierHeight: 0.90, topAttachment: 'glare_screen', hasSideGuardRail: false, nightMode: false }
        }
    },
    relatedAssets: ['street_traffic_cone', 'modular_highway_guardrail', 'solar_road_beacon_post', 'urban_asphalt_road_straight'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['civic_concrete', 'hazard_yellow', 'weathered_expressway'], 'civic_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrierHeight = clamp(options.barrierHeight, 0.80, 1.15, 0.95);
    const topAttachment = pick(options.topAttachment, ['bare_crest', 'reflector_paddles', 'glare_screen'], 'reflector_paddles');
    const hasSideGuardRail = Boolean(options.hasSideGuardRail);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, barrierHeight, topAttachment, hasSideGuardRail, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        civic_concrete: {
            concrete: '#9298A0',
            concreteTrim: '#6E757F',
            steel: '#B4BFC9',
            darkIron: '#3A414A',
            paddle: '#E07A28',
            glareBlade: '#335948',
            reflector: '#FF9E2C',
            stripeBg: '#F0B429',
            stripeFg: '#242930'
        },
        hazard_yellow: {
            concrete: '#9B9E9F',
            concreteTrim: '#6D7175',
            steel: '#B8C2CC',
            darkIron: '#343A42',
            paddle: '#E8A825',
            glareBlade: '#3D4852',
            reflector: '#FF9E2C',
            stripeBg: '#F4BE2A',
            stripeFg: '#1F2329'
        },
        weathered_expressway: {
            concrete: '#7A8088',
            concreteTrim: '#585E67',
            steel: '#9BA5B0',
            darkIron: '#2F353D',
            paddle: '#C93B4B',
            glareBlade: '#2F463B',
            reflector: '#FF9E2C',
            stripeBg: '#E6E9EE',
            stripeFg: '#C93B4B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.civic_concrete;
    const reflectorHex = resolveHex(accentColor, pal.reflector);

    const toeH = 0.12;
    const flareTopY = 0.32;
    const baseHalfD = 0.32;
    const kneeHalfD = 0.175;
    const topHalfD = 0.105;
    const stemRise = barrierHeight - flareTopY;
    const stemRun = kneeHalfD - topHalfD;
    const stemTiltRad = Math.atan2(stemRun, stemRise);
    const flareTiltRad = Math.atan2(baseHalfD - kneeHalfD, flareTopY - toeH);

    const L = strictLayout({
        wallW: 2.0,
        barrierH: barrierHeight,
        toeH,
        flareTopY,
        baseHalfD,
        kneeHalfD,
        topHalfD,
        capH: 0.052,
        capTopY: barrierHeight + 0.026,
        stemTiltRad,
        flareTiltRad,
        hazardY: barrierHeight - 0.165,
        guardRailY: 0.41,
        topMountY: topAttachment === 'glare_screen'
            ? barrierHeight + 0.42
            : (topAttachment === 'reflector_paddles' ? barrierHeight + 0.36 : barrierHeight + 0.03)
    });

    const evalStemHalfZ = (y) => {
        const t = clamp((y - L.flareTopY) / Math.max(0.01, L.barrierH - L.flareTopY), 0, 1, 0.5);
        return L.kneeHalfD + (L.topHalfD - L.kneeHalfD) * t;
    };

    const evalFlareHalfZ = (y) => {
        const t = clamp((y - L.toeH) / Math.max(0.01, L.flareTopY - L.toeH), 0, 1, 0.5);
        return L.baseHalfD + (L.kneeHalfD - L.baseHalfD) * t;
    };

    const matConcrete = makeMat('mat_div_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.02,
        aoYRange: [0, L.barrierH + 0.05],
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matConcreteTrim = makeMat('mat_div_concrete_trim', 'stone_mineral', {
        color: pal.concreteTrim,
        roughness: 0.84,
        metalness: 0.04,
        aoYRange: [0, L.barrierH + 0.05],
        microTexture: true,
        microKind: 'stone'
    });
    const matSteel = makeMat('mat_div_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matDarkIron = makeMat('mat_div_dark_iron', 'metal_hardware', {
        color: pal.darkIron,
        roughness: 0.36,
        metalness: 0.52,
        hdrMetalness: 0.82
    });
    const matPaddle = makeMat('mat_div_paddle', 'secondary_trim', {
        color: topAttachment === 'glare_screen' ? pal.glareBlade : pal.paddle,
        roughness: 0.46,
        metalness: 0.04
    });
    const matGlass = makeMat('mat_div_glass', 'glass_clear', {
        color: '#FFF2D6',
        roughness: 0.12,
        metalness: 0.08,
        transparent: true,
        opacity: 0.52,
        depthWrite: false
    });
    const matReflector = makeMat('mat_div_reflector', 'emissive_core', {
        color: reflectorHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: reflectorHex,
        emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: reflectorHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: reflectorHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matHazardDecal = makeCanvasDecal('mat_div_hazard_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.stripeBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.stripeFg;
        const stripeW = 42;
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(sx, h);
            ctx.lineTo(sx + stripeW, h);
            ctx.lineTo(sx + stripeW + h * 0.72, 0);
            ctx.lineTo(sx + h * 0.72, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = pal.stripeFg;
        ctx.fillRect(w * 0.28, h * 0.16, w * 0.44, h * 0.68);
        ctx.strokeStyle = pal.stripeBg;
        ctx.lineWidth = 4;
        ctx.strokeRect(w * 0.295, h * 0.20, w * 0.41, h * 0.60);
        ctx.fillStyle = pal.stripeBg;
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HWY-04', w * 0.5, h * 0.52, w * 0.36);
    }, { width: 512, height: 128, roughness: 0.58, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.civic_concrete;
        const refHex = rHex(applied.accentColor, p.reflector);
        if (matByName.mat_div_concrete) matByName.mat_div_concrete.color.set(p.concrete);
        if (matByName.mat_div_concrete_trim) matByName.mat_div_concrete_trim.color.set(p.concreteTrim);
        if (matByName.mat_div_steel) matByName.mat_div_steel.color.set(p.steel);
        if (matByName.mat_div_dark_iron) matByName.mat_div_dark_iron.color.set(p.darkIron);
        if (matByName.mat_div_paddle) {
            matByName.mat_div_paddle.color.set(applied.topAttachment === 'glare_screen' ? p.glareBlade : p.paddle);
        }
        if (matByName.mat_div_reflector) {
            matByName.mat_div_reflector.color.set(refHex);
            setDayEmissive(matByName.mat_div_reflector, refHex, 0.22);
            setNightEmissive(matByName.mat_div_reflector, refHex, 1.65);
        }
    });

    // 1. Primary Massing: 2.000m Grid-Locked F-Shape Jersey Concrete Core (Flat X=±1.0m Mating Faces)
    const jerseyProfile2D = [
        [-L.baseHalfD, 0],
        [L.baseHalfD, 0],
        [L.baseHalfD, L.toeH],
        [L.kneeHalfD, L.flareTopY],
        [L.topHalfD, L.barrierH],
        [-L.topHalfD, L.barrierH],
        [-L.kneeHalfD, L.flareTopY],
        [-L.baseHalfD, L.toeH]
    ];
    const coreGeo = makeBeveledExtrude(jerseyProfile2D, L.wallW, 0, {
        axis: 'x', cornerRadius: 0.014, cornerSegments: 2, creaseDeg: 38
    });
    const coreMesh = markNamedPart(makeMesh('barrier_core_body', coreGeo, matConcrete));
    animGroup.add(coreMesh);
    coreGeo.dispose();

    // Top beveled cast crest cap (strictly inset within |x| <= 0.992m)
    const crestCap = markNamedPart(makeMesh(
        'barrier_crest_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(1.984, L.capH, L.topHalfD * 2 + 0.020, 0.012, 2, 2.4)),
        matConcreteTrim
    ));
    crestCap.position.set(0, L.barrierH, 0);
    animGroup.add(crestCap);

    // 2. Secondary Functional Architecture: Recessed Forklift / Drainage Scuppers (Front & Back)
    const scupperFrontGeo = makeRecessedPanel(0.32, 0.092, 0.044, 0.022, 0.020, 0.006, { face: '+z' });
    const scupperBackGeo = makeRecessedPanel(0.32, 0.092, 0.044, 0.022, 0.020, 0.006, { face: '-z' });
    for (const [idx, sx] of [-0.52, 0.52].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const scupF = markNamedPart(makeMesh(`scupper_front_${tag}`, scupperFrontGeo, matConcreteTrim));
        scupF.position.set(sx, 0.056, L.baseHalfD + 0.009);
        const scupB = makeMesh(`scupper_back_${tag}`, scupperBackGeo, matConcreteTrim);
        scupB.position.set(sx, 0.056, -(L.baseHalfD + 0.009));
        animGroup.add(scupF, scupB);
    }
    scupperFrontGeo.dispose();
    scupperBackGeo.dispose();

    // Vertical Cast Concrete Stiffener Ribs near Ends (both +Z and -Z)
    const ribH = (L.barrierH - L.flareTopY) * 0.84;
    const ribMidY = L.flareTopY + (L.barrierH - L.flareTopY) * 0.5;
    const ribZ = evalStemHalfZ(ribMidY);
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, ribH, 0.046, 0.010, 1, 2.5));
    for (const sgnZ of [-1, 1]) {
        const faceTag = sgnZ > 0 ? 'f' : 'b';
        for (const sgnX of [-1, 1]) {
            const sideTag = sgnX > 0 ? 'l' : 'r';
            const rib = makeMesh(`concrete_rib_${faceTag}${sideTag}`, ribGeo, matConcreteTrim);
            rib.position.set(sgnX * 0.89, ribMidY, sgnZ * (ribZ + 0.004));
            rib.rotation.x = -sgnZ * L.stemTiltRad;
            animGroup.add(rib);
        }
    }
    ribGeo.dispose();

    // Steel End Coupling Plates & Chunky 1.5x Hex Anchor Bolts (strictly inset |x| <= 0.985m)
    const couplerY = L.flareTopY + (L.barrierH - L.flareTopY) * 0.34;
    const couplerZ = evalStemHalfZ(couplerY);
    const couplerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, 0.135, 0.032, 0.008, 1, 2.6));
    const boltGeo = new THREE.CylinderGeometry(0.017, 0.017, 0.028, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    for (const sgnZ of [-1, 1]) {
        const fTag = sgnZ > 0 ? 'f' : 'b';
        for (const sgnX of [-1, 1]) {
            const sTag = sgnX > 0 ? 'l' : 'r';
            const plate = markNamedPart(makeMesh(`coupler_plate_${fTag}${sTag}`, couplerGeo, matSteel));
            plate.position.set(sgnX * 0.89, couplerY, sgnZ * (couplerZ + 0.022));
            plate.rotation.x = -sgnZ * L.stemTiltRad;
            animGroup.add(plate);

            const bolt = makeMesh(`coupler_bolt_${fTag}${sTag}`, boltGeo, matDarkIron);
            bolt.position.set(sgnX * 0.89, couplerY, sgnZ * (couplerZ + 0.036));
            bolt.rotation.x = -sgnZ * L.stemTiltRad;
            animGroup.add(bolt);
        }
    }
    couplerGeo.dispose();
    boltGeo.dispose();

    // Recessed Top Hoisting Eyes (x = ±0.80, clear of top attachments)
    const hoistCollarGeo = makeRoundedBox(0.13, 0.022, 0.11, 0.006, 1, 2.5);
    const hoistRingGeo = new THREE.TorusGeometry(0.032, 0.009, 6, 12, Math.PI);
    for (const sgnX of [-1, 1]) {
        const sTag = sgnX > 0 ? 'l' : 'r';
        const collar = makeMesh(`hoist_collar_${sTag}`, hoistCollarGeo, matDarkIron);
        collar.position.set(sgnX * 0.80, L.capTopY + 0.004, 0);
        const ring = makeMesh(`hoist_ring_${sTag}`, hoistRingGeo, matSteel);
        ring.position.set(sgnX * 0.80, L.capTopY + 0.010, 0);
        animGroup.add(collar, ring);
    }
    hoistCollarGeo.dispose();
    hoistRingGeo.dispose();

    // Front & Back Hazard Stencil Backing Plates + High-Res Canvas Decals
    const hazZ = evalStemHalfZ(L.hazardY);
    const hazPlateGeo = makeRoundedBox(0.84, 0.165, 0.028, 0.006, 1, 2.6);
    for (const sgnZ of [-1, 1]) {
        const fName = sgnZ > 0 ? 'front' : 'back';
        const plate = markNamedPart(makeMesh(`hazard_panel_${fName}`, hazPlateGeo, matDarkIron));
        plate.position.set(0, L.hazardY, sgnZ * (hazZ + 0.005));
        plate.rotation.x = -sgnZ * L.stemTiltRad;
        animGroup.add(plate);

        mountSurfaceDecal(`decal_hazard_${fName}`, plate, matHazardDecal, [0.78, 0.138], {
            face: sgnZ > 0 ? '+z' : '-z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });
    }
    hazPlateGeo.dispose();

    // Lower Flare Retroreflective Cat's-Eye Marker Studs (Front & Back)
    const studY = 0.22;
    const studZ = evalFlareHalfZ(studY);
    const studHouseGeo = makeRoundedBox(0.11, 0.048, 0.032, 0.007, 1, 2.4);
    const studLensGeo = makeRoundedBox(0.082, 0.026, 0.014, 0.004, 1, 2.2);
    for (const sgnZ of [-1, 1]) {
        const fTag = sgnZ > 0 ? 'f' : 'b';
        for (const sgnX of [-1, 1]) {
            const sTag = sgnX > 0 ? 'l' : 'r';
            const housing = makeMesh(`lower_stud_housing_${fTag}${sTag}`, studHouseGeo, matDarkIron);
            housing.position.set(sgnX * 0.52, studY, sgnZ * (studZ + 0.006));
            housing.rotation.x = -sgnZ * L.flareTiltRad;
            animGroup.add(housing);

            const lens = makeMesh(`lower_stud_lens_${fTag}${sTag}`, studLensGeo, matReflector, false);
            lens.position.set(sgnX * 0.52, studY, sgnZ * (studZ + 0.021));
            lens.rotation.x = -sgnZ * L.flareTiltRad;
            animGroup.add(lens);
        }
    }
    studHouseGeo.dispose();
    studLensGeo.dispose();

    // 3. Structure Knob 1: Top Attachment ('reflector_paddles' | 'glare_screen' | 'bare_crest')
    if (topAttachment === 'reflector_paddles') {
        const baseFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.032, 0.13, 0.008, 1, 2.5));
        const bladeGeo = makeRoundedBox(0.115, 0.26, 0.044, 0.012, 2, 2.4);
        const stripGeo = makeRoundedBox(0.082, 0.145, 0.012, 0.003, 1, 2.2);

        for (const [pi, px] of [-0.48, 0, 0.48].entries()) {
            const foot = markNamedPart(makeMesh(`paddle_foot_${pi + 1}`, baseFootGeo, matSteel));
            foot.position.set(px, L.capTopY + 0.010, 0);
            animGroup.add(foot);

            const blade = markNamedPart(makeMesh(`reflector_paddle_${pi + 1}`, bladeGeo, matPaddle));
            blade.position.set(px, L.capTopY + 0.145, 0);
            animGroup.add(blade);

            for (const sgnZ of [-1, 1]) {
                const strip = makeMesh(`paddle_strip_${pi + 1}_${sgnZ > 0 ? 'f' : 'b'}`, stripGeo, matReflector, false);
                strip.position.set(px, L.capTopY + 0.165, sgnZ * 0.024);
                animGroup.add(strip);
            }
        }
        baseFootGeo.dispose();
        bladeGeo.dispose();
        stripGeo.dispose();

        // Center Solar Amber Warning Beacon atop Middle Paddle
        const beaconBaseY = L.capTopY + 0.270;
        const beaconCollarGeo = makeLatheProfile([
            [0, 0], [0.056, 0], [0.058, 0.024], [0.048, 0.036], [0, 0.036]
        ], 12);
        const beaconCollar = markNamedPart(makeMesh('solar_beacon_base', beaconCollarGeo, matDarkIron));
        beaconCollar.position.set(0, beaconBaseY, 0);
        animGroup.add(beaconCollar);
        beaconCollarGeo.dispose();

        const beaconCoreGeo = makeLatheProfile([
            [0, 0], [0.026, 0], [0.028, 0.046], [0.016, 0.064], [0, 0.068]
        ], 10);
        const beaconCore = makeMesh('solar_beacon_core', beaconCoreGeo, matReflector, false);
        beaconCore.position.set(0, beaconBaseY + 0.026, 0);
        animGroup.add(beaconCore);
        beaconCoreGeo.dispose();

        const beaconDomeGeo = makeLatheProfile([
            [0, 0], [0.044, 0], [0.046, 0.052], [0.034, 0.080], [0, 0.088]
        ], 12);
        const beaconDome = markNamedPart(makeMesh('solar_beacon_dome', beaconDomeGeo, matGlass, false));
        beaconDome.position.set(0, beaconBaseY + 0.028, 0);
        animGroup.add(beaconDome);
        beaconDomeGeo.dispose();
    } else if (topAttachment === 'glare_screen') {
        const railChannel = markNamedPart(makeMesh(
            'glare_top_rail',
            bakeConvexEdgeHighlight(makeRoundedBox(1.94, 0.048, 0.115, 0.008, 1, 2.6)),
            matSteel
        ));
        railChannel.position.set(0, L.capTopY + 0.020, 0);
        animGroup.add(railChannel);

        const clampGeo = makeRoundedBox(0.085, 0.062, 0.142, 0.008, 1, 2.5);
        for (const [ci, cx] of [-0.62, 0, 0.62].entries()) {
            const clampMesh = makeMesh(`glare_rail_clamp_${ci + 1}`, clampGeo, matDarkIron);
            clampMesh.position.set(cx, L.capTopY + 0.014, 0);
            animGroup.add(clampMesh);
        }
        clampGeo.dispose();

        const louverGeo = makeRoundedBox(0.115, 0.34, 0.028, 0.008, 1, 2.4);
        const louverCount = 7;
        for (let i = 0; i < louverCount; i++) {
            const lx = -0.66 + (i / (louverCount - 1)) * 1.32;
            const louver = makeMesh(`glare_louver_${i + 1}`, louverGeo, matPaddle);
            louver.position.set(lx, L.capTopY + 0.20, 0);
            louver.rotation.y = 0.38;
            animGroup.add(louver);
        }
        louverGeo.dispose();

        // Twin End Marker Beacons on Glare Screen Rail
        const endLampBaseGeo = makeRoundedBox(0.075, 0.055, 0.075, 0.008, 1, 2.4);
        const endLampLedGeo = makeRoundedBox(0.054, 0.048, 0.054, 0.010, 1, 2.2);
        for (const sgnX of [-1, 1]) {
            const sTag = sgnX > 0 ? 'l' : 'r';
            const lampBase = makeMesh(`glare_beacon_base_${sTag}`, endLampBaseGeo, matDarkIron);
            lampBase.position.set(sgnX * 0.86, L.capTopY + 0.062, 0);
            const lampLed = makeMesh(`glare_beacon_led_${sTag}`, endLampLedGeo, matReflector, false);
            lampLed.position.set(sgnX * 0.86, L.capTopY + 0.105, 0);
            animGroup.add(lampBase, lampLed);
        }
        endLampBaseGeo.dispose();
        endLampLedGeo.dispose();
    }

    // 4. Structure Knob 2: Heavy W-Beam Side Guardrails (Front & Back at Bumper Height)
    if (hasSideGuardRail) {
        const railZBase = evalStemHalfZ(L.guardRailY);
        const wBeamProfile2D = [
            [-0.018, -0.070],
            [0.022, -0.054],
            [0.022, -0.024],
            [-0.006, 0.0],
            [0.022, 0.024],
            [0.022, 0.054],
            [-0.018, 0.070],
            [-0.032, 0.056],
            [-0.002, 0.034],
            [-0.022, 0.0],
            [-0.002, -0.034],
            [-0.032, -0.056]
        ];
        const wBeamGeo = makeBeveledExtrude(wBeamProfile2D, 1.972, 0, {
            axis: 'x', cornerRadius: 0.005, cornerSegments: 1, creaseDeg: 35
        });
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084, 0.11, 0.095, 0.008, 1, 2.6));

        for (const sgnZ of [-1, 1]) {
            const fName = sgnZ > 0 ? 'front' : 'back';
            const beam = markNamedPart(makeMesh(`guardrail_wbeam_${fName}`, wBeamGeo, matSteel));
            beam.position.set(0, L.guardRailY, sgnZ * (railZBase + 0.068));
            if (sgnZ < 0) beam.rotation.y = Math.PI;
            animGroup.add(beam);

            for (const [bi, bx] of [-0.64, 0, 0.64].entries()) {
                const brk = makeMesh(`guardrail_bracket_${fName}_${bi + 1}`, bracketGeo, matDarkIron);
                brk.position.set(bx, L.guardRailY, sgnZ * (railZBase + 0.028));
                animGroup.add(brk);
            }
        }
        wBeamGeo.dispose();
        bracketGeo.dispose();
    }

    // 5. Standard Modular 2m Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.topMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_barrier_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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