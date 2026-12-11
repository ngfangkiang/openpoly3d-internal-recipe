// Asset: metal_roof_gutter | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m snap-grid modular metal roof gutter with sloped eave flashing, hanger brackets, optional leaf guard, and collector hopper.
// Rig: static_diorama | alignMode: locked | Zeroed Rest Pose | Watertight X in [-1.0, +1.0]

export const meta = {
    id: 'metal_roof_gutter',
    name: 'Metal Roof Gutter',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'roof_drainage', 'tiling_eave'],
    sceneTags: ['gutter', 'roof', 'metal', 'modular', 'eave', 'drainage', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'galvanized_steel', options: ['galvanized_steel', 'aged_copper', 'matte_charcoal', 'heritage_zinc'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        troughHeight: { type: 'number', group: 'proportion', default: 0.20, min: 0.16, max: 0.26, step: 0.02 },
        gutterProfile: { type: 'select', group: 'structure', default: 'k_style', options: ['k_style', 'half_round', 'box_industrial'] },
        hasLeafGuard: { type: 'boolean', group: 'structure', default: true },
        hasCollectorHopper: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Galvanized K-Style Gutter',
            values: { colorway: 'galvanized_steel', accentColor: '', troughHeight: 0.20, gutterProfile: 'k_style', hasLeafGuard: true, hasCollectorHopper: true, nightMode: false }
        },
        compact_min: {
            label: 'Bare Half-Round Run',
            values: { colorway: 'matte_charcoal', accentColor: '', troughHeight: 0.16, gutterProfile: 'half_round', hasLeafGuard: false, hasCollectorHopper: false, nightMode: false }
        },
        grand_max: {
            label: 'Deep Copper Box Gutter',
            values: { colorway: 'aged_copper', accentColor: '', troughHeight: 0.26, gutterProfile: 'box_industrial', hasLeafGuard: true, hasCollectorHopper: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Charcoal Eave Night',
            values: { colorway: 'matte_charcoal', accentColor: '#FF9E2C', troughHeight: 0.20, gutterProfile: 'box_industrial', hasLeafGuard: true, hasCollectorHopper: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Heritage Zinc Hopper',
            values: { colorway: 'heritage_zinc', accentColor: '#00E5FF', troughHeight: 0.22, gutterProfile: 'half_round', hasLeafGuard: false, hasCollectorHopper: true, nightMode: false }
        }
    },
    relatedAssets: ['modular_metal_downspout', 'corrugated_roof_eave_2m', 'rainwater_collector_barrel', 'gable_roof_ridge_cap_2m'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLoftSurface, makeTaperedTube,
        makeRecessedPanel, makeLatheProfile, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['galvanized_steel', 'aged_copper', 'matte_charcoal', 'heritage_zinc'], 'galvanized_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const troughHeight = clamp(options.troughHeight, 0.16, 0.26, 0.20);
    const gutterProfile = pick(options.gutterProfile, ['k_style', 'half_round', 'box_industrial'], 'k_style');
    const hasLeafGuard = options.hasLeafGuard !== undefined ? Boolean(options.hasLeafGuard) : true;
    const hasCollectorHopper = options.hasCollectorHopper !== undefined ? Boolean(options.hasCollectorHopper) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, troughHeight, gutterProfile, hasLeafGuard, hasCollectorHopper, nightMode });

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
            gutter: '#B4C0CC', flashing: '#9AA7B5', hardware: '#3A414A',
            fascia: '#8E6440', soffit: '#5C646E', guard: '#49525C', led: '#FF9E2C'
        },
        aged_copper: {
            gutter: '#B86B43', flashing: '#8F563A', hardware: '#4C3629',
            fascia: '#6E4726', soffit: '#4B5E58', guard: '#3B4A45', led: '#FF9E2C'
        },
        matte_charcoal: {
            gutter: '#3E454F', flashing: '#2F353D', hardware: '#242930',
            fascia: '#7D5838', soffit: '#4A515B', guard: '#2B3038', led: '#FF9E2C'
        },
        heritage_zinc: {
            gutter: '#7E8C99', flashing: '#667482', hardware: '#343B44',
            fascia: '#5B4636', soffit: '#4D555E', guard: '#3C454F', led: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.galvanized_steel;
    const ledHex = resolveHex(accentColor, pal.led);

    const L = strictLayout({
        spanW: 2.0,
        soffitH: 0.056,
        soffitD: 0.176,
        soffitZ: -0.092,
        fasciaD: 0.058,
        fasciaZ: -0.013,
        fasciaH: troughHeight + 0.125,
        troughBotY: 0.056,
        troughH: troughHeight,
        troughW: 0.215,
        troughWall: 0.014,
        troughBackZ: 0.008,
        rBead: 0.013,
        rBolt: 0.011,
        rRivet: 0.007,
        rSpout: 0.044,
        hopperX: 0.48,
        totalH: 0.056 + troughHeight + 0.175
    });

    const troughTopY = L.troughBotY + L.troughH;
    const troughFrontZ = L.troughBackZ + L.troughW;
    const fasciaTopY = L.soffitH + L.fasciaH - 0.010;
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
    const weatherMode = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');

    const matGutter = makeMat('mat_gutter_metal', 'primary_surface', {
        color: pal.gutter, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: weatherMode, aoYRange: [0, L.totalH]
    });
    const matFlashing = makeMat('mat_roof_flashing', 'secondary_trim', {
        color: pal.flashing, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82,
        microTexture: true, microKind: 'panel_lines', weathering: weatherMode, aoYRange: [0, L.totalH]
    });
    const matHardware = makeMat('mat_gutter_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.32, metalness: 0.58, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal', weathering: weatherMode
    });
    const matFascia = makeMat('mat_eave_fascia', 'wood_natural', {
        color: pal.fascia, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.totalH]
    });
    const matSoffit = makeMat('mat_eave_soffit', 'secondary_trim', {
        color: pal.soffit, roughness: 0.86, metalness: 0.02, aoYRange: [0, L.totalH]
    });
    const matGuard = makeMat('mat_leaf_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.76,
        microTexture: true, microKind: 'knurled_grip'
    });
    const matLed = makeMat('mat_eave_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.05,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.12,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const specDecalMat = makeCanvasDecal('decal_gutter_spec', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252B33';
        ctx.fillRect(10, 18, w - 20, h - 36);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 26, w - 36, h - 52);
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DRAIN-2M', w * 0.5, h * 0.40, w - 56);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('FLOW >>', w * 0.5, h * 0.66, w - 56);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.galvanized_steel;
        const lHex = rHex(applied.accentColor, p.led);
        if (matByName.mat_gutter_metal) matByName.mat_gutter_metal.color.set(p.gutter);
        if (matByName.mat_roof_flashing) matByName.mat_roof_flashing.color.set(p.flashing);
        if (matByName.mat_gutter_hardware) matByName.mat_gutter_hardware.color.set(p.hardware);
        if (matByName.mat_eave_fascia) matByName.mat_eave_fascia.color.set(p.fascia);
        if (matByName.mat_eave_soffit) matByName.mat_eave_soffit.color.set(p.soffit);
        if (matByName.mat_leaf_guard) matByName.mat_leaf_guard.color.set(p.guard);
        if (matByName.mat_eave_led) {
            matByName.mat_eave_led.color.set(lHex);
            setDayEmissive(matByName.mat_eave_led, lHex, 0.12);
            setNightEmissive(matByName.mat_eave_led, lHex, 1.45);
        }
    });

    // ---- 1. Primary 2.000m Flat-Mating Eave Fascia & Soffit ----
    const soffitMesh = markNamedPart(makeMesh(
        'eave_soffit_base',
        makeRoundedBox(L.spanW, L.soffitH, L.soffitD, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matSoffit
    ));
    soffitMesh.position.set(0, L.soffitH * 0.5, L.soffitZ);
    animGroup.add(soffitMesh);

    const fasciaMesh = markNamedPart(makeMesh(
        'eave_fascia_board',
        makeRoundedBox(L.spanW, L.fasciaH, L.fasciaD, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matFascia
    ));
    fasciaMesh.position.set(0, L.soffitH + L.fasciaH * 0.5 - 0.010, L.fasciaZ);
    animGroup.add(fasciaMesh);

    // ---- 2. Primary 2.000m Sculpted Hollow Metal Gutter Trough ----
    const pathX = [[-1.0, 0, 0], [0, 0, 0], [1.0, 0, 0]];
    const tw = L.troughWall;
    let troughPts = [];

    if (gutterProfile === 'half_round') {
        const rOut = Math.min(L.troughW * 0.5, L.troughH * 0.94);
        const rIn = rOut - tw;
        const cy = troughTopY;
        const cz = L.troughBackZ + rOut;
        const arcSegs = 10;
        for (let i = 0; i <= arcSegs; i++) {
            const ang = Math.PI + (Math.PI * i) / arcSegs;
            troughPts.push([cy + Math.sin(ang) * rOut, cz + Math.cos(ang) * rOut]);
        }
        for (let i = arcSegs; i >= 0; i--) {
            const ang = Math.PI + (Math.PI * i) / arcSegs;
            troughPts.push([cy + Math.sin(ang) * rIn, cz + Math.cos(ang) * rIn]);
        }
    } else if (gutterProfile === 'box_industrial') {
        const z0 = L.troughBackZ;
        const z1 = troughFrontZ;
        const y0 = L.troughBotY;
        const y1 = troughTopY;
        const ch = 0.022;
        troughPts = [
            [y1, z0], [y0, z0], [y0, z1 - ch], [y0 + ch, z1], [y1, z1],
            [y1, z1 - tw], [y0 + ch + tw * 0.4, z1 - tw], [y0 + tw, z1 - ch - tw * 0.4],
            [y0 + tw, z0 + tw], [y1, z0 + tw]
        ];
    } else {
        const z0 = L.troughBackZ;
        const w = L.troughW;
        const y0 = L.troughBotY;
        const h = L.troughH;
        const y1 = troughTopY;
        troughPts = [
            [y1, z0],
            [y0, z0],
            [y0, z0 + w * 0.62],
            [y0 + h * 0.26, z0 + w * 0.72],
            [y0 + h * 0.58, z0 + w * 0.93],
            [y0 + h * 0.84, z0 + w],
            [y1, z0 + w],
            [y1, z0 + w - tw],
            [y0 + h * 0.82, z0 + w - tw],
            [y0 + h * 0.56, z0 + w * 0.93 - tw],
            [y0 + h * 0.26, z0 + w * 0.72 - tw],
            [y0 + tw, z0 + w * 0.60 - tw],
            [y0 + tw, z0 + tw],
            [y1, z0 + tw]
        ];
    }

    const troughGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        pathX,
        [{ t: 0, profile: troughPts }, { t: 1, profile: troughPts }],
        { tubularSeg: lodSeg(8, 4), normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: false }
    ), 0.10);
    const troughMesh = markNamedPart(makeMesh('gutter_trough_body', troughGeo, matGutter));
    animGroup.add(troughMesh);

    const activeFrontZ = gutterProfile === 'half_round'
        ? L.troughBackZ + Math.min(L.troughW * 0.5, L.troughH * 0.94) * 2
        : troughFrontZ;
    const activeBotY = gutterProfile === 'half_round'
        ? troughTopY - Math.min(L.troughW * 0.5, L.troughH * 0.94)
        : L.troughBotY;

    const beadGeo = makeTaperedTube(
        [[-1.0, troughTopY, activeFrontZ - 0.004], [1.0, troughTopY, activeFrontZ - 0.004]],
        L.rBead, lodSeg(8, 4), lodSeg(10, 6), { capEnds: true }
    );
    const frontBead = markNamedPart(makeMesh('gutter_front_bead', beadGeo, matGutter));
    animGroup.add(frontBead);

    const backApron = markNamedPart(makeMesh(
        'gutter_back_apron',
        makeRoundedBox(L.spanW, 0.048, 0.012, 0.003, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matGutter
    ));
    backApron.position.set(0, troughTopY + 0.016, L.troughBackZ + 0.004);
    animGroup.add(backApron);

    // ---- 3. Sloped Metal Roof Drip-Edge Flashing & Standing Seams ----
    const roofBackZ = -0.172;
    const roofBackY = fasciaTopY + 0.072;
    const roofLipZ = L.troughBackZ + 0.052;
    const roofLipY = troughTopY + 0.010;
    const flashT = 0.014;
    const flashPts = [
        [roofBackY, roofBackZ],
        [roofLipY + 0.012, L.troughBackZ + 0.016],
        [roofLipY, roofLipZ],
        [roofLipY - 0.022, roofLipZ + 0.006],
        [roofLipY - 0.024, roofLipZ - 0.008],
        [roofLipY - 0.006, roofLipZ - 0.010],
        [roofLipY - 0.004, L.troughBackZ + 0.010],
        [roofBackY - flashT, roofBackZ]
    ];
    const flashGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        pathX,
        [{ t: 0, profile: flashPts }, { t: 1, profile: flashPts }],
        { tubularSeg: lodSeg(6, 4), normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: false }
    ), 0.08);
    const roofFlashing = markNamedPart(makeMesh('roof_drip_flashing', flashGeo, matFlashing));
    animGroup.add(roofFlashing);

    const seamSlopeAng = Math.atan2(roofBackY - (roofLipY + 0.012), (L.troughBackZ + 0.016) - roofBackZ);
    const seamLen = Math.hypot((L.troughBackZ + 0.016) - roofBackZ, roofBackY - (roofLipY + 0.012)) - 0.012;
    const seamMidZ = (roofBackZ + L.troughBackZ + 0.016) * 0.5;
    const seamMidY = (roofBackY + roofLipY + 0.012) * 0.5 + 0.008;
    const seamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.026, seamLen, 0.004, 1, smoothVal));
    const seamXs = [-0.82, -0.41, 0.0, 0.41, 0.82];
    for (let i = 0; i < seamXs.length; i++) {
        const rib = makeMesh(`roof_standing_seam_${i + 1}`, seamGeo, matFlashing);
        rib.position.set(seamXs[i], seamMidY, seamMidZ);
        rib.rotation.x = seamSlopeAng;
        animGroup.add(rib);
    }
    seamGeo.dispose();

    // ---- 4. Heavy Cast-Metal Hanger Brackets, Internal Straps & Hex Bolts ----
    const bracketXs = [-0.76, -0.26, 0.26, 0.76];
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.024, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    const strapLen = activeFrontZ - L.troughBackZ - 0.014;
    const strapGeo = makeRoundedBox(0.024, 0.012, strapLen, 0.003, 1, smoothVal);

    for (let i = 0; i < bracketXs.length; i++) {
        const bx = bracketXs[i];
        const cradlePts = [
            [bx, activeBotY + 0.055, L.troughBackZ + 0.002],
            [bx, activeBotY - 0.008, L.troughBackZ + 0.012],
            [bx, activeBotY - 0.012, (L.troughBackZ + activeFrontZ) * 0.5],
            [bx, activeBotY + 0.008, activeFrontZ - 0.018],
            [bx, troughTopY - 0.018, activeFrontZ + 0.006],
            [bx, troughTopY + 0.012, activeFrontZ - 0.004]
        ];
        const brkGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            cradlePts, 0.014, lodSeg(12, 8), 8, { profile: 'rect', aspect: 0.72, normalHint: [1, 0, 0] }
        ));
        const brk = makeMesh(`hanger_bracket_${i + 1}`, brkGeo, matHardware);
        animGroup.add(brk);

        const strap = makeMesh(`bracket_strap_${i + 1}`, strapGeo, matHardware);
        strap.position.set(bx, troughTopY - 0.022, L.troughBackZ + strapLen * 0.5 + 0.004);
        animGroup.add(strap);

        const bolt = makeMesh(`bracket_bolt_${i + 1}`, boltGeo, matHardware);
        bolt.position.set(bx, activeBotY + 0.028, L.fasciaZ + L.fasciaD * 0.5 + 0.006);
        animGroup.add(bolt);
    }
    boltGeo.dispose();
    strapGeo.dispose();

    // ---- 5. Inset Slip-Joint Seam Collars (strictly |x| <= 0.94) ----
    for (const [sgn, tag] of [[-1, 'l'], [1, 'r']]) {
        const cx = sgn * 0.92;
        const collarPts = [
            [cx, troughTopY - 0.006, L.troughBackZ + 0.004],
            [cx, activeBotY - 0.008, L.troughBackZ + 0.014],
            [cx, activeBotY - 0.009, activeFrontZ - 0.024],
            [cx, troughTopY - 0.004, activeFrontZ + 0.005]
        ];
        const colGeo = makeTaperedTube(collarPts, 0.018, lodSeg(10, 6), 8, { profile: 'rect', aspect: 0.55, normalHint: [1, 0, 0] });
        const collar = makeMesh(`seam_union_collar_${tag}`, colGeo, matFlashing);
        animGroup.add(collar);
    }

    // ---- 6. Optional Louvered Leaf-Guard Screen (Structure Knob) ----
    if (hasLeafGuard) {
        const guardW = 1.90;
        const guardDepth = activeFrontZ - L.troughBackZ - 0.024;
        const guardY = troughTopY + 0.002;
        const guardFrontRail = markNamedPart(makeMesh(
            'leaf_guard_frame_front',
            makeRoundedBox(guardW, 0.014, 0.018, 0.003, 1, smoothVal),
            matGuard
        ));
        guardFrontRail.position.set(0, guardY, activeFrontZ - 0.020);
        animGroup.add(guardFrontRail);

        const guardBackRail = makeMesh(
            'leaf_guard_frame_back',
            makeRoundedBox(guardW, 0.014, 0.018, 0.003, 1, smoothVal),
            matGuard
        );
        guardBackRail.position.set(0, guardY + 0.006, L.troughBackZ + 0.022);
        animGroup.add(guardBackRail);

        const louverCount = 5;
        const louverGeo = makeRoundedBox(guardW - 0.02, 0.007, 0.016, 0.002, 1, smoothVal);
        for (let i = 0; i < louverCount; i++) {
            const frac = (i + 1) / (louverCount + 1);
            const lz = L.troughBackZ + 0.022 + frac * (guardDepth - 0.012);
            const ly = guardY + 0.005 * (1 - frac);
            const louver = makeMesh(`leaf_guard_louver_${i + 1}`, louverGeo, matGuard);
            louver.position.set(0, ly, lz);
            louver.rotation.x = 0.22;
            animGroup.add(louver);
        }
        louverGeo.dispose();

        const clipGeo = makeRoundedBox(0.028, 0.022, 0.032, 0.004, 1, smoothVal);
        for (let i = 0; i < bracketXs.length; i++) {
            const clip = makeMesh(`leaf_guard_clip_${i + 1}`, clipGeo, matHardware);
            clip.position.set(bracketXs[i], troughTopY + 0.009, activeFrontZ - 0.006);
            animGroup.add(clip);
        }
        clipGeo.dispose();
    }

    // ---- 7. Optional Asymmetric Rainwater Collector Hopper & Drop Outlet (Structure Knob) ----
    let decalHost = fasciaMesh;
    let decalFace = '-z';
    let decalSize = [0.22, 0.11];
    let decalOffsetUV = [0.0, 0.0];

    if (hasCollectorHopper) {
        const hx = L.hopperX;
        const hopW = 0.25;
        const hopD = activeFrontZ - L.troughBackZ + 0.038;
        const hopH = L.troughH + 0.044;
        const hopCenterZ = L.troughBackZ + hopD * 0.5 - 0.006;
        const hopCenterY = activeBotY + hopH * 0.5 - 0.012;

        const hopBox = markNamedPart(makeMesh(
            'collector_hopper_box',
            bakeConvexEdgeHighlight(makeRoundedBox(hopW, hopH, hopD, 0.012, { segments: 2, smoothness: smoothVal, taper: 1.16 })),
            matGutter
        ));
        hopBox.position.set(hx, hopCenterY, hopCenterZ);
        animGroup.add(hopBox);

        const hopRim = makeMesh(
            'collector_hopper_rim',
            makeRoundedBox(hopW * 1.18 + 0.018, 0.026, hopD * 1.16 + 0.018, 0.006, 1, smoothVal),
            matFlashing
        );
        hopRim.position.set(hx, hopCenterY + hopH * 0.5 - 0.006, hopCenterZ);
        animGroup.add(hopRim);

        const hopFrontZ = hopCenterZ + hopD * 0.5;
        const weirPanel = makeMesh(
            'collector_weir_panel',
            makeRecessedPanel(hopW * 0.72, hopH * 0.52, 0.024, 0.018, 0.014, 0.004),
            matHardware
        );
        weirPanel.position.set(hx, hopCenterY + 0.008, hopFrontZ + 0.006);
        animGroup.add(weirPanel);

        const spoutTopY = Math.max(0.044, activeBotY - 0.006);
        const spoutPts = [
            [0, 0.004], [L.rSpout * 1.25, 0.004], [L.rSpout * 1.25, 0.018],
            [L.rSpout, 0.022], [L.rSpout, spoutTopY], [L.rSpout * 1.38, spoutTopY + 0.014],
            [0, spoutTopY + 0.014]
        ];
        const spoutGeo = makeLatheProfile(spoutPts, lodSeg(14, 10));
        const spoutMesh = markNamedPart(makeMesh('collector_outlet_spout', spoutGeo, matHardware));
        spoutMesh.position.set(hx, 0, hopCenterZ);
        animGroup.add(spoutMesh);

        const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
        for (const [rx, ry] of [[-0.085, 0.052], [0.085, 0.052], [-0.072, -0.052], [0.072, -0.052]]) {
            const rv = makeMesh(`collector_rivet_${rx > 0 ? 'l' : 'r'}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matHardware);
            rv.position.set(hx + rx, hopCenterY + ry, hopFrontZ + 0.010);
            animGroup.add(rv);
        }
        rivetGeo.dispose();

        decalHost = hopBox;
        decalFace = '+z';
        decalSize = [0.14, 0.07];
        decalOffsetUV = [0.0, -0.055];

        addSocket('downspout_out', animGroup, [hx, 0.004, hopCenterZ], [Math.PI * 0.5, 0, 0], {
            accepts: ['pipe_port'], provides: 'pipe_port'
        });
    }

    // ---- 8. Back-3/4 Architectural Wall Cleats & Anchor Bolts ----
    const cleatGeo = makeRoundedBox(0.46, 0.042, 0.020, 0.004, 1, smoothVal);
    const rearBoltGeo = new THREE.CylinderGeometry(L.rBolt * 0.9, L.rBolt * 0.9, 0.020, 6);
    rearBoltGeo.rotateX(Math.PI * 0.5);
    for (const [sgn, tag] of [[-1, 'l'], [1, 'r']]) {
        const cx = sgn * 0.56;
        const cleat = makeMesh(`rear_mounting_cleat_${tag}`, cleatGeo, matHardware);
        cleat.position.set(cx, L.soffitH + 0.085, L.fasciaZ - L.fasciaD * 0.5 - 0.008);
        animGroup.add(cleat);

        for (const [bsgn, btag] of [[-1, '1'], [1, '2']]) {
            const rb = makeMesh(`rear_anchor_bolt_${tag}_${btag}`, rearBoltGeo, matGutter);
            rb.position.set(cx + bsgn * 0.16, L.soffitH + 0.085, L.fasciaZ - L.fasciaD * 0.5 - 0.016);
            animGroup.add(rb);
        }
    }
    cleatGeo.dispose();
    rearBoltGeo.dispose();

    // ---- 9. Under-Eave Architectural LED Strip (Localized Night Accent <= 8%) ----
    const ledHousing = markNamedPart(makeMesh(
        'eave_led_channel',
        makeRoundedBox(1.72, 0.014, 0.028, 0.003, 1, smoothVal),
        matHardware
    ));
    ledHousing.position.set(0, 0.007, L.soffitZ - 0.018);
    animGroup.add(ledHousing);

    const ledStrip = markNamedPart(makeMesh(
        'eave_led_strip',
        makeRoundedBox(1.66, 0.008, 0.016, 0.002, 1, smoothVal),
        matLed,
        false
    ));
    ledStrip.position.set(0, 0.004, L.soffitZ - 0.018);
    animGroup.add(ledStrip);

    // ---- 10. Stamped Drainage Spec Decal ----
    mountSurfaceDecal('gutter_spec_decal', decalHost, specDecalMat, decalSize, {
        face: decalFace, surfaceOffset: 0.0045, offsetUV: decalOffsetUV, conformToSurface: 'auto'
    });

    // ---- 11. Modular 2.0m Snap Sockets & Analytical Collider ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_gutter_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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