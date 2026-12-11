// Asset: modular_metal_walkway | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | Grid: 2.000m X-Locked

export const meta = {
    id: 'modular_metal_walkway',
    name: 'Modular Metal Walkway',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_surface', 'tiling_catwalk'],
    sceneTags: ['walkway', 'catwalk', 'industrial', 'warehouse', 'metal', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_steel', options: ['industrial_steel', 'hazard_yellow', 'cyber_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        walkwayDepth: { type: 'number', group: 'proportion', default: 1.4, min: 1.0, max: 1.8, step: 0.2 },
        railHeight: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.25, step: 0.1 },
        railingMode: { type: 'select', group: 'structure', default: 'both_sides', options: ['both_sides', 'back_only', 'open_deck'] },
        hasCableTray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Standard Steel Catwalk',
            values: { colorway: 'industrial_steel', accentColor: '', walkwayDepth: 1.4, railHeight: 1.05, railingMode: 'both_sides', hasCableTray: true, nightMode: false }
        },
        compact_min: {
            label: 'Narrow Open Deck',
            values: { colorway: 'industrial_steel', accentColor: '', walkwayDepth: 1.0, railHeight: 0.85, railingMode: 'open_deck', hasCableTray: false, nightMode: false }
        },
        grand_max: {
            label: 'Wide Hazard Walkway',
            values: { colorway: 'hazard_yellow', accentColor: '', walkwayDepth: 1.8, railHeight: 1.25, railingMode: 'both_sides', hasCableTray: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Shift Catwalk',
            values: { colorway: 'cyber_slate', accentColor: '#00E5FF', walkwayDepth: 1.4, railHeight: 1.15, railingMode: 'both_sides', hasCableTray: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Single-Rail Service Ledge',
            values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', walkwayDepth: 1.2, railHeight: 0.95, railingMode: 'back_only', hasCableTray: true, nightMode: false }
        }
    },
    relatedAssets: ['modular_metal_walkway_corner', 'modular_metal_staircase', 'industrial_support_pillar', 'warehouse_safety_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_steel', 'hazard_yellow', 'cyber_slate'], 'industrial_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const walkwayDepth = clamp(options.walkwayDepth, 1.0, 1.8, 1.4);
    const railHeight = clamp(options.railHeight, 0.85, 1.25, 1.05);
    const railingMode = pick(options.railingMode, ['both_sides', 'back_only', 'open_deck'], 'both_sides');
    const hasCableTray = options.hasCableTray !== undefined ? Boolean(options.hasCableTray) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, walkwayDepth, railHeight, railingMode, hasCableTray, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_steel: { steel: '#8A96A4', grate: '#49525E', hazard: '#D8A334', hardware: '#343B44', rubber: '#2B3038', glow: '#FF9E2C' },
        hazard_yellow: { steel: '#747E8B', grate: '#3E4550', hazard: '#E5A823', hardware: '#2E343D', rubber: '#262B32', glow: '#FF9E2C' },
        cyber_slate: { steel: '#5B6778', grate: '#353E4B', hazard: '#3A7BD5', hardware: '#262D37', rubber: '#1F242C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deckTopY = 0.196;
    const totalH = railingMode === 'open_deck' ? deckTopY : deckTopY + railHeight;

    const L = strictLayout({
        spanW: 2.0,
        deckD: walkwayDepth,
        flangeH: 0.024,
        flangeD: 0.072,
        webH: 0.132,
        webD: 0.028,
        beamTopY: 0.180,
        subPlateH: 0.042,
        subPlateY: 0.151,
        grateH: 0.024,
        grateY: 0.184,
        deckTopY,
        railH: railHeight,
        totalH,
        stringerZ: walkwayDepth * 0.5 - 0.036,
        rPipe: 0.022,
        rBolt: 0.011
    });

    const sm = roleProfile.smoothness || 2.35;
    const weather = roleProfile.weatheringPreset || 'subtle';

    const matSteel = makeMat('mat_walkway_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
        microKind: 'panel_lines', weathering: weather, aoYRange: [0, L.totalH]
    });
    const matGrate = makeMat('mat_walkway_grate', 'secondary_trim', {
        color: pal.grate, roughness: 0.72, metalness: 0.28, hdrMetalness: 0.56,
        microKind: 'knurled_grip', weathering: weather, aoYRange: [0, L.totalH]
    });
    const matHazard = makeMat('mat_walkway_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.44, metalness: 0.12, hdrMetalness: 0.22,
        weathering: weather, aoYRange: [0, L.totalH]
    });
    const matHardware = makeMat('mat_walkway_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90,
        weathering: weather, aoYRange: [0, L.totalH]
    });
    const matRubber = makeMat('mat_walkway_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02,
        microKind: 'rubber', aoYRange: [0, L.totalH]
    });
    const matGlow = makeMat('mat_walkway_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalStencilMat = makeCanvasDecal('mat_walkway_stencil', (ctx, w, h) => {
        ctx.fillStyle = '#252B33';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E5A823';
        for (let sx = -h; sx < w; sx += 36) {
            ctx.beginPath();
            ctx.moveTo(sx, h);
            ctx.lineTo(sx + 18, h);
            ctx.lineTo(sx + 34, 0);
            ctx.lineTo(sx + 16, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E232A';
        ctx.fillRect(w * 0.18, h * 0.16, w * 0.64, h * 0.68);
        ctx.strokeStyle = '#E5A823';
        ctx.lineWidth = 4;
        ctx.strokeRect(w * 0.18, h * 0.16, w * 0.64, h * 0.68);
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 30px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LOAD 500KG · SEC-04', w * 0.5, h * 0.52, w * 0.58);
    }, { width: 512, height: 128, roughness: 0.55, metalness: 0.10, transparent: false });

    const decalWarnMat = makeCanvasDecal('mat_walkway_warn', (ctx, w, h) => {
        ctx.fillStyle = '#E5A823';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1C2026';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#1C2026';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.18);
        ctx.lineTo(w * 0.78, h * 0.68);
        ctx.lineTo(w * 0.22, h * 0.68);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#E5A823';
        ctx.font = 'bold 52px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('!', w * 0.5, h * 0.50, w * 0.30);
        ctx.fillStyle = '#1C2026';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('480V BUS', w * 0.5, h * 0.84, w * 0.76);
    }, { width: 256, height: 256, roughness: 0.52, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_walkway_steel) matByName.mat_walkway_steel.color.set(p.steel);
        if (matByName.mat_walkway_grate) matByName.mat_walkway_grate.color.set(p.grate);
        if (matByName.mat_walkway_hazard) matByName.mat_walkway_hazard.color.set(p.hazard);
        if (matByName.mat_walkway_hardware) matByName.mat_walkway_hardware.color.set(p.hardware);
        if (matByName.mat_walkway_rubber) matByName.mat_walkway_rubber.color.set(p.rubber);
        if (matByName.mat_walkway_emissive) {
            matByName.mat_walkway_emissive.color.set(g);
            setDayEmissive(matByName.mat_walkway_emissive, g, 0.25);
            setNightEmissive(matByName.mat_walkway_emissive, g, 1.55);
        }
    });

    const deckGroupMeshes = [];

    // 1. Primary Structural Deck Sub-Plate & Twin Side I-Beam Stringers (X-locked 2.000m)
    const subPlateD = L.deckD - L.flangeD * 1.4;
    const subPlate = markNamedPart(makeMesh(
        'walkway_deck_plate',
        makeRoundedBox(L.spanW, L.subPlateH, subPlateD, 0.008, { segments: 1, smoothness: sm, flatAxes: ['x'] }),
        matSteel
    ));
    subPlate.position.set(0, L.subPlateY, 0);
    animGroup.add(subPlate);
    deckGroupMeshes.push(subPlate);

    const webGeo = makeRoundedBox(L.spanW, L.webH, L.webD, 0.004, { segments: 1, smoothness: sm, flatAxes: ['x'] });
    const flangeGeo = makeRoundedBox(L.spanW, L.flangeH, L.flangeD, 0.005, { segments: 1, smoothness: sm, flatAxes: ['x'] });
    const hazardTrimGeo = makeRoundedBox(L.spanW, 0.014, 0.056, 0.004, { segments: 1, smoothness: sm, flatAxes: ['x'] });

    const sideTags = [
        { sgn: 1, tag: 'front', face: '+z' },
        { sgn: -1, tag: 'back', face: '-z' }
    ];

    const stringerMeshes = {};
    for (const side of sideTags) {
        const zPos = side.sgn * L.stringerZ;
        const web = markNamedPart(makeMesh(`deck_stringer_${side.tag}`, webGeo, matSteel));
        web.position.set(0, L.flangeH + L.webH * 0.5, zPos);
        animGroup.add(web);
        deckGroupMeshes.push(web);
        stringerMeshes[side.tag] = web;

        const botFlange = makeMesh(`stringer_flange_bot_${side.tag}`, flangeGeo, matHardware);
        botFlange.position.set(0, L.flangeH * 0.5, zPos);
        const topFlange = makeMesh(`stringer_flange_top_${side.tag}`, flangeGeo, matHardware);
        topFlange.position.set(0, L.beamTopY - L.flangeH * 0.5, zPos);
        const hazTrim = makeMesh(`hazard_trim_${side.tag}`, hazardTrimGeo, matHazard);
        hazTrim.position.set(0, L.beamTopY + 0.007, zPos);
        animGroup.add(botFlange, topFlange, hazTrim);
        deckGroupMeshes.push(botFlange, topFlange, hazTrim);

        mountSurfaceDecal(`decal_load_rating_${side.tag}`, web, decalStencilMat, [0.44, 0.092], {
            face: side.face, surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }
    webGeo.dispose();
    flangeGeo.dispose();
    hazardTrimGeo.dispose();

    // 2. Transverse Under-Deck Cross-Ribs & Side Stringer Gusset Plates
    const ribSpanD = L.deckD - L.flangeD * 1.1;
    const ribGeo = makeRoundedBox(0.036, 0.092, ribSpanD, 0.006, 1, sm);
    const ribXs = [-0.78, -0.39, 0.0, 0.39, 0.78];
    for (let i = 0; i < ribXs.length; i++) {
        const rib = makeMesh(`deck_crossrib_${i + 1}`, ribGeo, matHardware);
        rib.position.set(ribXs[i], 0.084, 0);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.112, 0.018, 0.005, 1, sm));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    const gussetXs = [-0.82, -0.42, 0.42, 0.82];
    for (const side of sideTags) {
        for (let i = 0; i < gussetXs.length; i++) {
            const gx = gussetXs[i];
            const gz = side.sgn * (L.stringerZ + L.webD * 0.5 + 0.009);
            const gMesh = makeMesh(`stringer_gusset_${side.tag}_${i + 1}`, gussetGeo, matHardware);
            gMesh.position.set(gx, L.flangeH + L.webH * 0.5, gz);
            animGroup.add(gMesh);

            const bolt = makeMesh(`stringer_bolt_${side.tag}_${i + 1}`, boltGeo, matSteel);
            bolt.position.set(gx, L.flangeH + L.webH * 0.5, gz + side.sgn * 0.012);
            animGroup.add(bolt);
        }
    }
    gussetGeo.dispose();
    boltGeo.dispose();

    // 3. Modular Anti-Slip Recessed Grate Panels & Tread Bars (strictly inset inside x in [-0.97, +0.97])
    const grateW = 0.46;
    const grateD = L.deckD - 0.18;
    const gratePanelGeo = makeRecessedPanel(grateW, L.grateH, grateD, 0.032, 0.012, 0.004, { upAxis: '+y' });
    const treadBarGeo = makeRoundedBox(grateW - 0.084, 0.008, 0.022, 0.003, 1, sm);
    const grateXs = [-0.735, -0.245, 0.245, 0.735];
    for (let i = 0; i < grateXs.length; i++) {
        const panel = markNamedPart(makeMesh(`grate_panel_${i + 1}`, gratePanelGeo, matGrate));
        panel.position.set(grateXs[i], L.grateY, 0);
        animGroup.add(panel);
        deckGroupMeshes.push(panel);

        for (let b = -1; b <= 1; b++) {
            const bar = makeMesh(`grate_tread_${i + 1}_${b + 2}`, treadBarGeo, matSteel);
            bar.position.set(grateXs[i], L.grateY + 0.002, b * (grateD * 0.26));
            animGroup.add(bar);
        }
    }
    gratePanelGeo.dispose();
    treadBarGeo.dispose();

    // 4. Deck-Edge Safety LED Beacons (Localized <= 10% Emissive Accent)
    const beaconHousingGeo = makeRoundedBox(0.11, 0.022, 0.036, 0.005, 1, sm);
    const beaconLensGeo = makeRoundedBox(0.072, 0.012, 0.018, 0.003, 1, sm);
    for (const sgnX of [-1, 1]) {
        const tagX = sgnX > 0 ? 'l' : 'r';
        const bx = sgnX * 0.62;
        const bz = L.stringerZ - 0.048;
        const housing = makeMesh(`deck_beacon_housing_${tagX}`, beaconHousingGeo, matHardware);
        housing.position.set(bx, L.grateY + 0.005, bz);
        const lens = makeMesh(`deck_beacon_lens_${tagX}`, beaconLensGeo, matGlow, false);
        lens.position.set(bx, L.grateY + 0.017, bz);
        animGroup.add(housing, lens);
    }
    beaconHousingGeo.dispose();
    beaconLensGeo.dispose();

    // 5. Modular Safety Handrails (both_sides / back_only / open_deck)
    const activeRailSides = railingMode === 'both_sides'
        ? sideTags
        : (railingMode === 'back_only' ? [sideTags[1]] : []);

    if (activeRailSides.length > 0) {
        const postXs = [-0.82, 0.0, 0.82];
        const basePlateGeo = makeRoundedBox(0.096, 0.020, 0.064, 0.005, 1, sm);
        const postH = L.railH - 0.036;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, postH, 0.044, 0.008, 1, sm));
        const topRailGeo = makeRoundedBox(L.spanW, 0.048, 0.054, 0.012, { segments: 2, smoothness: sm, flatAxes: ['x'] });
        const midRailGeo = makeRoundedBox(L.spanW, 0.032, 0.034, 0.008, { segments: 1, smoothness: sm, flatAxes: ['x'] });
        const kickPlateGeo = makeRoundedBox(L.spanW, 0.108, 0.016, 0.004, { segments: 1, smoothness: sm, flatAxes: ['x'] });
        const bracketPts = [[0, 0], [0.068, 0], [0, 0.088]];
        const bracketGeo = makeBeveledExtrude(bracketPts, 0.016, 0.004, { axis: 'z', cornerRadius: 0.005 });

        for (const side of activeRailSides) {
            const railMeshes = [];
            const zRail = side.sgn * L.stringerZ;

            const topRail = markNamedPart(makeMesh(`handrail_top_${side.tag}`, topRailGeo, matHazard));
            topRail.position.set(0, L.deckTopY + L.railH - 0.024, zRail);
            const midRail = makeMesh(`handrail_mid_${side.tag}`, midRailGeo, matSteel);
            midRail.position.set(0, L.deckTopY + L.railH * 0.52, zRail);
            const kickPlate = markNamedPart(makeMesh(`handrail_kickplate_${side.tag}`, kickPlateGeo, matHazard));
            kickPlate.position.set(0, L.deckTopY + 0.062, zRail - side.sgn * 0.032);
            animGroup.add(topRail, midRail, kickPlate);
            railMeshes.push(topRail, midRail, kickPlate);

            for (let i = 0; i < postXs.length; i++) {
                const px = postXs[i];
                const bPlate = makeMesh(`stanchion_base_${side.tag}_${i + 1}`, basePlateGeo, matHardware);
                bPlate.position.set(px, L.beamTopY + 0.024, zRail);
                const post = markNamedPart(makeMesh(`stanchion_post_${side.tag}_${i + 1}`, postGeo, matSteel));
                post.position.set(px, L.beamTopY + 0.028 + postH * 0.5, zRail);
                animGroup.add(bPlate, post);
                railMeshes.push(bPlate, post);

                if (i !== 1) {
                    const brk = makeMesh(`stanchion_gusset_${side.tag}_${i + 1}`, bracketGeo, matHardware);
                    brk.position.set(px + (px < 0 ? 0.022 : -0.022), L.beamTopY + 0.032, zRail);
                    if (px > 0) brk.rotation.y = Math.PI;
                    animGroup.add(brk);
                }
            }

            addAutoCollider(railMeshes, { name: `col_rail_${side.tag}`, type: 'box', parentNode: animGroup, layer: 'architecture' });
        }

        basePlateGeo.dispose();
        postGeo.dispose();
        topRailGeo.dispose();
        midRailGeo.dispose();
        kickPlateGeo.dispose();
        bracketGeo.dispose();
    }

    // 6. Optional Under-Deck Conduit Pipes & Asymmetric Back Electrical Junction Box
    if (hasCableTray) {
        const pipeGeo = new THREE.CylinderGeometry(L.rPipe, L.rPipe, L.spanW, 10);
        pipeGeo.rotateZ(Math.PI * 0.5);
        for (const [idx, zOff] of [[-0.14, 'a'], [0.14, 'b']].map((v, i) => [i, v])) {
            const pMesh = markNamedPart(makeMesh(`underdeck_conduit_${zOff[1]}`, pipeGeo, idx === 0 ? matRubber : matSteel));
            pMesh.position.set(0, 0.068, zOff[0]);
            animGroup.add(pMesh);
        }
        pipeGeo.dispose();

        const clampGeo = makeRoundedBox(0.032, 0.068, 0.36, 0.006, 1, sm);
        for (const [ci, cx] of [-0.58, 0.58].entries()) {
            const clampMesh = makeMesh(`conduit_hanger_${ci + 1}`, clampGeo, matHardware);
            clampMesh.position.set(cx, 0.088, 0);
            animGroup.add(clampMesh);
        }
        clampGeo.dispose();

        // Asymmetric industrial junction box mounted cleanly on the back outer stringer
        const jBoxZ = -(L.stringerZ + L.flangeD * 0.5 + 0.044);
        const jBox = markNamedPart(makeMesh(
            'side_junction_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.138, 0.088, 0.010, 2, sm)),
            matSteel
        ));
        jBox.position.set(-0.56, 0.098, jBoxZ);
        animGroup.add(jBox);

        const jLid = makeMesh('side_junction_lid', makeRoundedBox(0.24, 0.112, 0.016, 0.006, 1, sm), matHardware);
        jLid.position.set(-0.56, 0.098, jBoxZ - 0.046);
        const jLed = makeMesh('side_junction_led', makeRoundedBox(0.048, 0.016, 0.012, 0.004, 1, sm), matGlow, false);
        jLed.position.set(-0.49, 0.136, jBoxZ - 0.054);
        animGroup.add(jLid, jLed);

        mountSurfaceDecal('decal_junction_warn', jLid, decalWarnMat, [0.082, 0.082], {
            face: '-z', offsetUV: [-0.048, 0], surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // 7. Standard Modular 2m Sockets & Deck Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('walkway_center', animGroup, [0, L.deckTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(deckGroupMeshes, { name: 'col_walkway_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}