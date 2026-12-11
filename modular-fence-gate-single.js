// Asset: modular_fence_gate_single | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: hinge_mechanism | 2.000m Grid-Locked Single Fence Gate
export const meta = {
    id: 'modular_fence_gate_single',
    name: 'Modular Fence Gate Single',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'boundary_barrier'],
    sceneTags: ['fence', 'gate', 'modular', 'boundary', 'courtyard', 'iron', 'garden'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'estate_iron', options: ['estate_iron', 'garden_timber', 'citadel_stone'] },
        wallHeight: { type: 'number', group: 'proportion', default: 1.8, min: 1.4, max: 2.2, step: 0.2 },
        picketCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'spear_finials', options: ['spear_finials', 'flat_cap', 'arched_scroll'] },
        hasPostLanterns: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Estate Iron Gate', values: { colorway: 'estate_iron', wallHeight: 1.8, picketCount: 6, topTrimStyle: 'spear_finials', hasPostLanterns: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Timber Gate', values: { colorway: 'garden_timber', wallHeight: 1.4, picketCount: 4, topTrimStyle: 'flat_cap', hasPostLanterns: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Grand Arched Gate', values: { colorway: 'citadel_stone', wallHeight: 2.2, picketCount: 8, topTrimStyle: 'arched_scroll', hasPostLanterns: true, openAmount: 0.75, nightMode: false } },
        night_or_state: { label: 'Lantern Courtyard Night', values: { colorway: 'estate_iron', wallHeight: 1.8, picketCount: 6, topTrimStyle: 'arched_scroll', hasPostLanterns: true, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Garden Picket Swing', values: { colorway: 'garden_timber', wallHeight: 1.6, picketCount: 5, topTrimStyle: 'spear_finials', hasPostLanterns: false, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['modular_fence_straight_2m', 'modular_fence_corner_post', 'modular_fence_gate_double', 'courtyard_stone_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['estate_iron', 'garden_timber', 'citadel_stone'], 'estate_iron');
    const wallHeight = clamp(options.wallHeight, 1.4, 2.2, 1.8);
    const picketCount = clampInt(options.picketCount, 4, 8, 6);
    const topTrimStyle = pick(options.topTrimStyle, ['spear_finials', 'flat_cap', 'arched_scroll'], 'spear_finials');
    const hasPostLanterns = options.hasPostLanterns !== undefined ? Boolean(options.hasPostLanterns) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, wallHeight, picketCount, topTrimStyle, hasPostLanterns, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        estate_iron: {
            stone: '#7A828E', trim: '#525964', gate: '#363D47', hardware: '#D4A24C',
            lantern: '#FF9E2C', gateRough: 0.32, gateMetal: 0.56, gateHdrMetal: 0.88, isWood: false
        },
        garden_timber: {
            stone: '#9C9488', trim: '#786E62', gate: '#9C6B3F', hardware: '#3A414A',
            lantern: '#FFB347', gateRough: 0.72, gateMetal: 0.03, gateHdrMetal: 0.06, isWood: true
        },
        citadel_stone: {
            stone: '#6B727E', trim: '#474E59', gate: '#2E343E', hardware: '#C89B4B',
            lantern: '#00E5FF', gateRough: 0.30, gateMetal: 0.58, gateHdrMetal: 0.90, isWood: false
        }
    };
    const pal = PALETTES[colorway] || PALETTES.estate_iron;

    const L = strictLayout({
        tileW: 2.0,
        wallH: wallHeight,
        plinthH: 0.24,
        plinthD: 0.28,
        threshH: 0.055,
        pierW: 0.24,
        pierD: 0.24,
        pierX: 0.70,
        pierCapH: 0.085,
        pierCapW: 0.28,
        pierCapD: 0.28,
        wingOuterX: 1.0,
        wingInnerX: 0.82,
        gateOpenW: 1.16,
        hingeX: -0.555,
        leafStartX: 0.025,
        leafW: 1.06,
        leafBotY: 0.10,
        leafTopY: wallHeight - 0.16,
        leafD: 0.048,
        stileW: 0.058,
        railH: 0.054,
        rPicket: 0.015,
        rHinge: 0.016,
        rFinial: 0.046
    });

    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
    const matStone = makeMat('mat_fence_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_fence_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.82, metalness: 0.04,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matGate = makeMat('mat_fence_gate', 'primary_surface', {
        color: pal.gate, roughness: pal.gateRough, metalness: pal.gateMetal,
        hdrMetalness: pal.gateHdrMetal,
        microTexture: true, microKind: pal.isWood ? 'wood' : 'metal'
    });
    const matHardware = makeMat('mat_fence_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_fence_glass', 'glass_clear', {
        color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matLantern = makeMat('mat_fence_lantern', 'emissive_core', {
        color: pal.lantern, roughness: 0.14, metalness: 0.05,
        emissive: pal.lantern, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: pal.lantern, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.lantern, nightEmissiveIntensity: 1.65
    });

    const matPlaque = makeCanvasDecal('mat_fence_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2A3038';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 78px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('G-01', w * 0.5, h * 0.48, w - 56);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('SECTOR NORTH', w * 0.5, h * 0.78, w - 56);
    }, { width: 256, height: 192, roughness: 0.38, metalness: 0.42, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.estate_iron;
        if (matByName.mat_fence_stone) matByName.mat_fence_stone.color.set(p.stone);
        if (matByName.mat_fence_trim) matByName.mat_fence_trim.color.set(p.trim);
        if (matByName.mat_fence_gate) {
            matByName.mat_fence_gate.color.set(p.gate);
            setBasePbr(matByName.mat_fence_gate, { roughness: p.gateRough, metalness: p.gateMetal, hdrMetalness: p.gateHdrMetal });
        }
        if (matByName.mat_fence_hardware) matByName.mat_fence_hardware.color.set(p.hardware);
        if (matByName.mat_fence_lantern) {
            matByName.mat_fence_lantern.color.set(p.lantern);
            setDayEmissive(matByName.mat_fence_lantern, p.lantern, 0.25);
            setNightEmissive(matByName.mat_fence_lantern, p.lantern, 1.65);
        }
    });

    // 1. Seamless 2.000m Plinth Curbs & Center Threshold Sill
    const wingCurbW = L.wingOuterX - (L.gateOpenW * 0.5);
    const wingCurbGeo = makeRoundedBox(wingCurbW, L.plinthH, L.plinthD, 0.012, { segments: 2, smoothness: smoothVal, flatAxes: ['x'] });
    const wingRailW = L.wingOuterX - L.wingInnerX;
    const wingRailGeo = makeRoundedBox(wingRailW, L.railH, L.leafD, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const pierShaftH = L.wallH - L.plinthH - L.pierCapH;
    const pierShaftGeo = makeRoundedBox(L.pierW, pierShaftH, L.pierD, 0.014, 2, smoothVal);
    const pierCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.028, 0.06, L.pierD + 0.028, 0.010, 1, smoothVal));
    const pierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierCapW, L.pierCapH, L.pierCapD, 0.014, 2, smoothVal));
    const pierPanelGeo = makeRoundedBox(L.pierW * 0.62, pierShaftH * 0.64, 0.014, 0.005, 1, smoothVal);
    const wingPicketH = (L.leafTopY - L.plinthH) - 0.04;
    const wingPicketGeo = makeRoundedBox(L.rPicket * 1.9, wingPicketH, L.rPicket * 1.9, 0.005, 1, smoothVal);

    const finialGeo = makeLatheProfile([
        [0, 0], [0.056, 0], [0.056, 0.024], [0.032, 0.042],
        [0.024, 0.064], [L.rFinial, 0.112], [0.036, 0.148], [0.012, 0.168], [0, 0.174]
    ], 14);

    let rightPierMesh = null;

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';

        const curb = markNamedPart(makeMesh(`fence_curb_${tag}`, wingCurbGeo, matTrim));
        curb.position.set(sgn * (L.wingOuterX - wingCurbW * 0.5), L.plinthH * 0.5, 0);
        animGroup.add(curb);

        const pier = markNamedPart(makeMesh(`fence_pier_${tag}`, pierShaftGeo, matStone));
        pier.position.set(sgn * L.pierX, L.plinthH + pierShaftH * 0.5, 0);
        animGroup.add(pier);
        if (sgn > 0) rightPierMesh = pier;

        const collar = makeMesh(`fence_pier_collar_${tag}`, pierCollarGeo, matTrim);
        collar.position.set(sgn * L.pierX, L.plinthH + 0.03, 0);
        animGroup.add(collar);

        for (const zSgn of [-1, 1]) {
            const pTag = zSgn > 0 ? 'front' : 'back';
            const insetTrim = makeMesh(`fence_pier_trim_${tag}_${pTag}`, pierPanelGeo, matTrim);
            insetTrim.position.set(sgn * L.pierX, L.plinthH + pierShaftH * 0.5, zSgn * (L.pierD * 0.5 + 0.003));
            animGroup.add(insetTrim);
        }

        const cap = markNamedPart(makeMesh(`fence_pier_cap_${tag}`, pierCapGeo, matTrim));
        cap.position.set(sgn * L.pierX, L.wallH - L.pierCapH * 0.5, 0);
        animGroup.add(cap);

        // Seamless mating fence wing rails flush at x = ±1.000
        const wingCenterX = sgn * (L.wingOuterX - wingRailW * 0.5);
        const railBotY = L.plinthH + 0.14;
        const railTopY = L.leafTopY - 0.04;
        const wRailBot = makeMesh(`wing_rail_bot_${tag}`, wingRailGeo, matGate);
        wRailBot.position.set(wingCenterX, railBotY, 0);
        const wRailTop = makeMesh(`wing_rail_top_${tag}`, wingRailGeo, matGate);
        wRailTop.position.set(wingCenterX, railTopY, 0);
        animGroup.add(wRailBot, wRailTop);

        const wPicket = makeMesh(`wing_picket_${tag}`, wingPicketGeo, matGate);
        wPicket.position.set(sgn * 0.91, L.plinthH + wingPicketH * 0.5 + 0.02, 0);
        animGroup.add(wPicket);

        // Pier Crown: Post Lantern OR Sculpted Finial
        if (hasPostLanterns) {
            const lBaseY = L.wallH;
            const lBase = makeMesh(`lantern_base_${tag}`, makeRoundedBox(0.14, 0.042, 0.14, 0.008, 1, smoothVal), matHardware);
            lBase.position.set(sgn * L.pierX, lBaseY + 0.021, 0);
            animGroup.add(lBase);

            const lCore = markNamedPart(makeMesh(`lantern_core_${tag}`, makeFaceted(new THREE.OctahedronGeometry(0.042, 0)), matLantern, false));
            lCore.position.set(sgn * L.pierX, lBaseY + 0.125, 0);
            animGroup.add(lCore);

            const lGlass = makeMesh(`lantern_glass_${tag}`, makeRoundedBox(0.112, 0.148, 0.112, 0.008, 1, 2.4), matGlass, false);
            lGlass.position.set(sgn * L.pierX, lBaseY + 0.118, 0);
            animGroup.add(lGlass);

            const lRoofGeo = makeLatheProfile([[0, 0], [0.095, 0], [0.088, 0.018], [0.028, 0.072], [0, 0.098]], 4);
            const lRoof = makeMesh(`lantern_roof_${tag}`, lRoofGeo, matHardware);
            lRoof.position.set(sgn * L.pierX, lBaseY + 0.190, 0);
            lRoof.rotation.y = Math.PI * 0.25;
            animGroup.add(lRoof);
            lRoofGeo.dispose();

            for (const [cx, cz] of [[-0.056, -0.056], [0.056, -0.056], [-0.056, 0.056], [0.056, 0.056]]) {
                makeStrutBetween(
                    `lantern_stanchion_${tag}_${cx > 0 ? 'p' : 'n'}${cz > 0 ? 'p' : 'n'}`,
                    [sgn * L.pierX + cx, lBaseY + 0.036, cz],
                    [sgn * L.pierX + cx, lBaseY + 0.194, cz],
                    0.007, matHardware, { embed: 0.008, radialSeg: 6, parent: animGroup }
                );
            }
        } else {
            const finial = markNamedPart(makeMesh(`pier_finial_${tag}`, finialGeo, matTrim));
            finial.position.set(sgn * L.pierX, L.wallH - 0.004, 0);
            animGroup.add(finial);
        }
    }

    wingCurbGeo.dispose();
    wingRailGeo.dispose();
    pierShaftGeo.dispose();
    pierCollarGeo.dispose();
    pierCapGeo.dispose();
    pierPanelGeo.dispose();
    wingPicketGeo.dispose();
    finialGeo.dispose();

    const threshold = markNamedPart(makeMesh('fence_threshold_sill', makeRoundedBox(L.gateOpenW - 0.012, L.threshH, L.plinthD - 0.024, 0.010, 1, smoothVal), matStone));
    threshold.position.set(0, L.threshH * 0.5, 0);
    animGroup.add(threshold);

    // Asymmetric Focal Accents on Right Pier (ID Plaque + Latch Strike Box)
    if (rightPierMesh) {
        mountSurfaceDecal('pier_gate_plaque', rightPierMesh, matPlaque, [0.16, 0.12], {
            face: '+z', shape: 'rect', surfaceOffset: 0.010, conformToSurface: 'auto', offsetUV: [0, 0.22]
        });
    }

    const latchY = clamp(L.leafBotY + (L.leafTopY - L.leafBotY) * 0.52, 0.72, 1.08, 0.92);
    const strikeBox = makeMesh('pier_latch_strike', bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.14, 0.072, 0.008, 1, smoothVal)), matHardware);
    strikeBox.position.set(L.gateOpenW * 0.5 - 0.018, latchY, 0);
    animGroup.add(strikeBox);

    // 2. Stationary Hinge Brackets on Left Pier
    const hingeYs = [L.leafBotY + 0.20, L.leafTopY - 0.22];
    const hingePlateGeo = makeRoundedBox(0.056, 0.095, 0.068, 0.006, 1, smoothVal);
    const hingePinGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.11, 10);
    for (const [hi, hy] of hingeYs.entries()) {
        const plate = makeMesh(`pier_hinge_plate_${hi + 1}`, hingePlateGeo, matHardware);
        plate.position.set(-L.gateOpenW * 0.5 + 0.014, hy, 0);
        const pin = makeMesh(`pier_hinge_pin_${hi + 1}`, hingePinGeo, matHardware);
        pin.position.set(L.hingeX, hy, 0);
        animGroup.add(plate, pin);
    }
    hingePlateGeo.dispose();
    hingePinGeo.dispose();

    // 3. Articulated Single Gate Leaf (Zeroed door_l_pivot -> door_open_offset)
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.hingeX, 0, 0], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

    const leafH = L.leafTopY - L.leafBotY;
    const leafMidY = L.leafBotY + leafH * 0.5;
    const leafCenterX = L.leafStartX + L.leafW * 0.5;

    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW, leafH, L.leafD, 0.010, 2, smoothVal));
    const stileL = markNamedPart(makeMesh('gate_stile_l', stileGeo, matGate));
    stileL.position.set(L.leafStartX + L.stileW * 0.5, leafMidY, 0);
    const stileR = markNamedPart(makeMesh('gate_stile_r', stileGeo, matGate));
    stileR.position.set(L.leafStartX + L.leafW - L.stileW * 0.5, leafMidY, 0);
    doorOff.add(stileL, stileR);
    stileGeo.dispose();

    const innerSpanW = L.leafW - L.stileW * 2 + 0.024;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW, L.railH, L.leafD - 0.006, 0.008, 2, smoothVal));
    const railBot = markNamedPart(makeMesh('gate_rail_bot', railGeo, matGate));
    railBot.position.set(leafCenterX, L.leafBotY + L.railH * 0.5 + 0.01, 0);
    const railMid = makeMesh('gate_rail_mid', railGeo, matGate);
    railMid.position.set(leafCenterX, L.leafBotY + leafH * 0.44, 0);
    const railTop = markNamedPart(makeMesh('gate_rail_top', railGeo, matGate));
    railTop.position.set(leafCenterX, L.leafTopY - L.railH * 0.5 - 0.01, 0);
    doorOff.add(railBot, railMid, railTop);
    railGeo.dispose();

    // Diagonal structural brace (asymmetric lower bay reinforcement)
    makeStrutBetween(
        'gate_diag_brace',
        [L.leafStartX + L.stileW * 0.65, L.leafBotY + L.railH + 0.02, 0],
        [L.leafStartX + L.leafW - L.stileW * 0.65, L.leafBotY + leafH * 0.44 - 0.01, 0],
        0.016, matGate, { embed: 0.014, radialSeg: 8, parent: doorOff }
    );

    // Moving Hinge Straps & Chunky Rivets (front & back detail)
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.048, L.leafD + 0.016, 0.006, 1, smoothVal));
    const rivetGeo = new THREE.SphereGeometry(0.009, 8, 6);
    for (const [hi, hy] of hingeYs.entries()) {
        const strap = makeMesh(`gate_hinge_strap_${hi + 1}`, strapGeo, matHardware);
        strap.position.set(L.leafStartX + 0.095, hy, 0);
        doorOff.add(strap);
        for (const zSgn of [-1, 1]) {
            const riv = makeMesh(`gate_hinge_rivet_${hi + 1}_${zSgn > 0 ? 'f' : 'b'}`, rivetGeo, matHardware);
            riv.position.set(L.leafStartX + 0.165, hy, zSgn * (L.leafD * 0.5 + 0.008));
            doorOff.add(riv);
        }
    }
    strapGeo.dispose();
    rivetGeo.dispose();

    // Dynamic Vertical Pickets & Top Trim Silhouette
    const picketSpan = L.leafW - L.stileW * 2 - 0.08;
    const picketBaseH = leafH - L.railH * 2 + 0.02;
    const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[0, 0.115], [0.024, 0.032], [0.012, 0.0], [-0.012, 0.0], [-0.024, 0.032]],
        0.016, 0.004, { axis: 'z', cornerRadius: 0.004 }
    ));

    for (let i = 0; i < picketCount; i++) {
        const t = picketCount > 1 ? i / (picketCount - 1) : 0.5;
        const px = (L.leafStartX + L.stileW + 0.04) + t * picketSpan;
        const archLift = topTrimStyle === 'arched_scroll' ? Math.sin(t * Math.PI) * 0.16 : 0;
        const pH = picketBaseH + archLift;
        const pGeo = makeRoundedBox(L.rPicket * 1.85, pH, L.rPicket * 1.85, 0.005, 1, smoothVal);
        const picket = makeMesh(`gate_picket_${i + 1}`, pGeo, matGate);
        picket.position.set(px, L.leafBotY + L.railH + pH * 0.5 - 0.01, 0);
        doorOff.add(picket);
        pGeo.dispose();

        if (topTrimStyle === 'spear_finials') {
            const spear = makeMesh(`gate_spear_${i + 1}`, spearGeo, matHardware);
            spear.position.set(px, L.leafTopY - 0.005, 0);
            doorOff.add(spear);
        }
    }
    spearGeo.dispose();

    if (topTrimStyle === 'arched_scroll') {
        const archPts = [];
        for (let s = 0; s <= 10; s++) {
            const u = s / 10;
            const ax = L.leafStartX + L.stileW * 0.5 + u * (L.leafW - L.stileW);
            const ay = L.leafTopY + Math.sin(u * Math.PI) * 0.17;
            archPts.push([ax, ay, 0]);
        }
        for (let s = 0; s < archPts.length - 1; s++) {
            makeStrutBetween(`gate_arch_seg_${s + 1}`, archPts[s], archPts[s + 1], 0.018, matGate, {
                embed: 0.010, radialSeg: 8, parent: doorOff
            });
        }
        const crestRing = makeMesh('gate_arch_crest_ring', new THREE.TorusGeometry(0.056, 0.011, 8, 16), matHardware);
        crestRing.position.set(leafCenterX, L.leafTopY + 0.085, 0);
        doorOff.add(crestRing);
    } else if (topTrimStyle === 'flat_cap') {
        const topCap = makeMesh('gate_flat_cap_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.leafW + 0.016, 0.038, L.leafD + 0.018, 0.008, 1, smoothVal)), matHardware);
        topCap.position.set(leafCenterX, L.leafTopY + 0.014, 0);
        doorOff.add(topCap);
    }

    // Center Gate Medallion & Dual-Sided Latch Handle
    const medallion = makeMesh('gate_center_medallion', bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.11, L.leafD + 0.016, 0.012, 1, smoothVal)), matHardware);
    medallion.position.set(leafCenterX, L.leafBotY + leafH * 0.44, 0);
    medallion.rotation.z = Math.PI * 0.25;
    doorOff.add(medallion);

    const latchPlate = markNamedPart(makeMesh('gate_latch_escutcheon', bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.17, L.leafD + 0.018, 0.008, 1, smoothVal)), matHardware));
    latchPlate.position.set(L.leafStartX + L.leafW - 0.062, latchY, 0);
    doorOff.add(latchPlate);

    const latchBolt = makeMesh('gate_latch_bolt', makeRoundedBox(0.085, 0.024, 0.024, 0.005, 1, smoothVal), matHardware);
    latchBolt.position.set(L.leafStartX + L.leafW + 0.016, latchY, 0);
    doorOff.add(latchBolt);

    const handleGeo = makeRoundedBox(0.095, 0.022, 0.022, 0.006, 1, smoothVal);
    for (const zSgn of [-1, 1]) {
        const hTag = zSgn > 0 ? 'front' : 'back';
        const lever = makeMesh(`gate_handle_${hTag}`, handleGeo, matHardware);
        lever.position.set(L.leafStartX + L.leafW - 0.095, latchY - 0.012, zSgn * (L.leafD * 0.5 + 0.028));
        doorOff.add(lever);
        makeStrutBetween(
            `gate_handle_stem_${hTag}`,
            [L.leafStartX + L.leafW - 0.056, latchY - 0.012, 0],
            [L.leafStartX + L.leafW - 0.056, latchY - 0.012, zSgn * (L.leafD * 0.5 + 0.028)],
            0.009, matHardware, { embed: 0.008, radialSeg: 8, parent: doorOff }
        );
    }
    handleGeo.dispose();

    // 4. Modular 2.0m Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_pier_left', type: 'box', parentNode: animGroup,
        center: [-0.79, L.wallH * 0.5, 0], halfExtents: [0.21, L.wallH * 0.5, L.plinthD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pier_right', type: 'box', parentNode: animGroup,
        center: [0.79, L.wallH * 0.5, 0], halfExtents: [0.21, L.wallH * 0.5, L.plinthD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_gate_leaf', type: 'box', parentNode: doorOff,
        center: [leafCenterX, leafMidY, 0], halfExtents: [L.leafW * 0.5, leafH * 0.5, L.leafD * 0.75],
        layer: 'mechanism'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}