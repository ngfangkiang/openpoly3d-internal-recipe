// Asset: modular_metal_pillar | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m grid-locked structural steel pillar bay with mating girder, plinth, conduits & beacons.
export const meta = {
    id: 'modular_metal_pillar',
    name: 'Modular Metal Pillar',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'structural_support', 'tiling_wall'],
    sceneTags: ['modular', 'metal', 'pillar', 'column', 'industrial', 'steel', 'scifi', 'beam'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_steel', options: ['industrial_steel', 'hazard_yellow', 'cobalt_facility'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pillarHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasConduitPipes: { type: 'boolean', group: 'structure', default: true },
        braceStyle: { type: 'select', group: 'structure', default: 'gusset_truss', options: ['gusset_truss', 'clean_flange', 'heavy_bumper'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Steel Truss Pillar', values: { colorway: 'industrial_steel', accentColor: '', pillarHeight: 3.0, hasConduitPipes: true, braceStyle: 'gusset_truss', nightMode: false } },
        compact_min: { label: 'Low Clean Flange', values: { colorway: 'industrial_steel', accentColor: '', pillarHeight: 2.6, hasConduitPipes: false, braceStyle: 'clean_flange', nightMode: false } },
        grand_max: { label: 'Tall Hazard Bumper', values: { colorway: 'hazard_yellow', accentColor: '', pillarHeight: 3.4, hasConduitPipes: true, braceStyle: 'heavy_bumper', nightMode: false } },
        night_or_state: { label: 'Cobalt Night Bay', values: { colorway: 'cobalt_facility', accentColor: '#00E5FF', pillarHeight: 3.0, hasConduitPipes: true, braceStyle: 'clean_flange', nightMode: true } },
        alt_silhouette: { label: 'Industrial Guard', values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', pillarHeight: 3.2, hasConduitPipes: false, braceStyle: 'heavy_bumper', nightMode: false } }
    },
    relatedAssets: ['modular_metal_wall', 'modular_bulkhead_door', 'modular_catwalk_platform', 'industrial_cable_conduit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_steel', 'hazard_yellow', 'cobalt_facility'], 'industrial_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pillarHeight = clamp(options.pillarHeight, 2.6, 3.4, 3.0);
    const hasConduitPipes = options.hasConduitPipes !== undefined ? Boolean(options.hasConduitPipes) : true;
    const braceStyle = pick(options.braceStyle, ['gusset_truss', 'clean_flange', 'heavy_bumper'], 'gusset_truss');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pillarHeight, hasConduitPipes, braceStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = clamp(roleProfile.smoothness, 2.3, 2.6, 2.45);

    const PALETTES = {
        industrial_steel: { steel: '#8B98A8', dark: '#39414C', trim: '#D4A24C', concrete: '#727A85', hardware: '#B8C4D0', glow: '#FF9E2C' },
        hazard_yellow: { steel: '#7D8794', dark: '#323842', trim: '#E0A82E', concrete: '#6A717B', hardware: '#C4CED9', glow: '#FF9E2C' },
        cobalt_facility: { steel: '#6F88A8', dark: '#2E3A4D', trim: '#3B7AD9', concrete: '#687382', hardware: '#C2D0DF', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        spanW: 2.0,
        pillarH: pillarHeight,
        beamD: 0.36,
        headerH: 0.28,
        curbH: 0.14,
        plinthW: 0.72,
        plinthD: 0.68,
        plinthH: 0.34,
        shaftW: 0.48,
        shaftD: 0.46,
        capH: 0.26,
        shaftBotY: 0.34,
        shaftTopY: pillarHeight - 0.54,
        rPipe: 0.032,
        rBolt: 0.024,
        rBrace: 0.044
    });

    const shaftH = L.shaftTopY - L.shaftBotY;
    const shaftMidY = L.shaftBotY + shaftH * 0.5;

    const matSteel = makeMat('mat_pillar_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.68,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle', aoYRange: [0, L.pillarH]
    });
    const matDark = makeMat('mat_pillar_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.72, metalness: 0.22, hdrMetalness: 0.46,
        microTexture: true, microKind: 'metal', weathering: 'subtle', aoYRange: [0, L.pillarH]
    });
    const matTrim = makeMat('mat_pillar_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.20, hdrMetalness: 0.44,
        weathering: 'subtle', aoYRange: [0, L.pillarH]
    });
    const matHardware = makeMat('mat_pillar_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
        aoYRange: [0, L.pillarH]
    });
    const matConcrete = makeMat('mat_pillar_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.pillarH]
    });
    const matGlass = makeMat('mat_pillar_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matBeacon = makeMat('mat_pillar_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.6 : 0.3,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.3,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });

    const matDecal = makeCanvasDecal('mat_pillar_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252B33';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E0A82E';
        for (let i = -h; i < w + h; i += 36) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 18, 0);
            ctx.lineTo(i - 14, h * 0.28);
            ctx.lineTo(i - 32, h * 0.28);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BAY-04', w * 0.5, h * 0.56, w * 0.84);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('LOAD MAX 12T', w * 0.5, h * 0.84, w * 0.84);
    }, { width: 256, height: 128, roughness: 0.52, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pillar_steel) matByName.mat_pillar_steel.color.set(p.steel);
        if (matByName.mat_pillar_dark) matByName.mat_pillar_dark.color.set(p.dark);
        if (matByName.mat_pillar_trim) matByName.mat_pillar_trim.color.set(p.trim);
        if (matByName.mat_pillar_concrete) matByName.mat_pillar_concrete.color.set(p.concrete);
        if (matByName.mat_pillar_hardware) matByName.mat_pillar_hardware.color.set(p.hardware);
        if (matByName.mat_pillar_beacon) {
            matByName.mat_pillar_beacon.color.set(g);
            setDayEmissive(matByName.mat_pillar_beacon, g, 0.3);
            setNightEmissive(matByName.mat_pillar_beacon, g, 1.6);
        }
    });

    // 1. Modular 2.000m Overhead I-Beam Girder & Floor Tie-Curb (flat X mating faces)
    const headerWeb = markNamedPart(makeMesh(
        'header_girder_web',
        makeRoundedBox(L.spanW, L.headerH - 0.092, L.beamD - 0.12, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matDark
    ));
    headerWeb.position.set(0, L.pillarH - L.headerH * 0.5, 0);
    animGroup.add(headerWeb);

    const headerTop = markNamedPart(makeMesh(
        'header_flange_top',
        makeRoundedBox(L.spanW, 0.048, L.beamD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matSteel
    ));
    headerTop.position.set(0, L.pillarH - 0.024, 0);
    animGroup.add(headerTop);

    const headerBot = markNamedPart(makeMesh(
        'header_flange_bot',
        makeRoundedBox(L.spanW, 0.044, L.beamD - 0.016, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matSteel
    ));
    headerBot.position.set(0, L.pillarH - L.headerH + 0.022, 0);
    animGroup.add(headerBot);

    const stiffGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, L.headerH - 0.092, L.beamD - 0.032, 0.006, 1, smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stiff = makeMesh(`header_stiffener_${tag}`, stiffGeo, matHardware);
        stiff.position.set(sgn * 0.78, L.pillarH - L.headerH * 0.5, 0);
        animGroup.add(stiff);
    }
    stiffGeo.dispose();

    const curbBase = markNamedPart(makeMesh(
        'floor_curb_base',
        makeRoundedBox(L.spanW, L.curbH, L.beamD - 0.04, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matConcrete
    ));
    curbBase.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(curbBase);

    const curbCap = makeMesh(
        'floor_curb_cap',
        makeRoundedBox(L.spanW - 0.024, 0.028, L.beamD - 0.016, 0.008, 1, smooth),
        matDark
    );
    curbCap.position.set(0, L.curbH + 0.014, 0);
    animGroup.add(curbCap);

    // 2. Central Heavy Metal Pillar: Stepped Plinth, Core Shaft, Corner Ribs & Capital
    const plinthBase = markNamedPart(makeMesh(
        'pillar_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH * 0.56, L.plinthD, 0.018, { segments: 2, smoothness: smooth, taper: 0.94 })),
        matDark
    ));
    plinthBase.position.set(0, L.plinthH * 0.28, 0);
    animGroup.add(plinthBase);

    const plinthCollar = markNamedPart(makeMesh(
        'pillar_plinth_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.84, L.plinthH * 0.48, L.plinthD * 0.84, 0.016, { segments: 2, smoothness: smooth, taper: 0.90 })),
        matTrim
    ));
    plinthCollar.position.set(0, L.plinthH * 0.56 + L.plinthH * 0.21, 0);
    animGroup.add(plinthCollar);

    const coreShaft = markNamedPart(makeMesh(
        'pillar_core_shaft',
        makeRoundedBox(L.shaftW, shaftH + 0.04, L.shaftD, 0.022, 2, smooth),
        matSteel
    ));
    coreShaft.position.set(0, shaftMidY, 0);
    animGroup.add(coreShaft);

    const cornerRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, shaftH - 0.04, 0.088, 0.012, 2, smooth));
    const cornerCoords = [[-1, 1], [1, 1], [-1, -1], [1, -1]];
    for (let i = 0; i < cornerCoords.length; i++) {
        const [sx, sz] = cornerCoords[i];
        const rib = makeMesh(`pillar_corner_rib_${i + 1}`, cornerRibGeo, matDark);
        rib.position.set(sx * (L.shaftW * 0.5 - 0.018), shaftMidY, sz * (L.shaftD * 0.5 - 0.018));
        animGroup.add(rib);
    }
    cornerRibGeo.dispose();

    const panelFront = markNamedPart(makeMesh(
        'service_panel_front',
        makeRecessedPanel(L.shaftW * 0.62, shaftH * 0.60, 0.056, 0.036, 0.024, 0.008, { face: '+z' }),
        matDark
    ));
    panelFront.position.set(0, shaftMidY, L.shaftD * 0.5 + 0.006);
    animGroup.add(panelFront);

    const panelBack = markNamedPart(makeMesh(
        'service_panel_back',
        makeRecessedPanel(L.shaftW * 0.62, shaftH * 0.60, 0.056, 0.036, 0.024, 0.008, { face: '-z' }),
        matDark
    ));
    panelBack.position.set(0, shaftMidY, -(L.shaftD * 0.5 + 0.006));
    animGroup.add(panelBack);

    const midBand = markNamedPart(makeMesh(
        'pillar_mid_band',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW + 0.076, 0.16, L.shaftD + 0.088, 0.014, 2, smooth)),
        matTrim
    ));
    midBand.position.set(0, L.shaftBotY + shaftH * 0.52, 0);
    animGroup.add(midBand);

    const capLower = markNamedPart(makeMesh(
        'pillar_capital_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW + 0.12, L.capH * 0.54, L.shaftD + 0.12, 0.016, { segments: 2, smoothness: smooth, taper: 1.12 })),
        matDark
    ));
    capLower.position.set(0, L.shaftTopY + L.capH * 0.27, 0);
    animGroup.add(capLower);

    const capUpper = markNamedPart(makeMesh(
        'pillar_capital_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW + 0.24, L.capH * 0.50, L.shaftD + 0.16, 0.014, 2, smooth)),
        matSteel
    ));
    capUpper.position.set(0, L.shaftTopY + L.capH * 0.77, 0);
    animGroup.add(capUpper);

    // Top-down engineering detail: anchor cap plate + twin lifting eye lugs
    const topCapPlate = markNamedPart(makeMesh(
        'top_anchor_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.62, 0.034, 0.30, 0.010, 1, smooth)),
        matDark
    ));
    topCapPlate.position.set(0, L.pillarH + 0.012, 0);
    animGroup.add(topCapPlate);

    const lugPts = [[-0.048, 0], [0.048, 0], [0.036, 0.075], [-0.036, 0.075]];
    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lugPts, 0.028, 0.006, { axis: 'z', cornerRadius: 0.008 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lug = makeMesh(`top_lifting_lug_${tag}`, lugGeo, matHardware);
        lug.position.set(sgn * 0.20, L.pillarH + 0.024, 0);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // 3. Structural Knobs: Brace Style (gusset_truss | clean_flange | heavy_bumper)
    if (braceStyle === 'gusset_truss') {
        const gussetPts = [[0, 0], [0.34, 0], [0, -0.34]];
        const gussetGeoL = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.056, 0.008, { axis: 'z', cornerRadius: 0.010 }));
        const gussetL = markNamedPart(makeMesh('capital_gusset_l', gussetGeoL, matTrim));
        gussetL.position.set(L.shaftW * 0.5 - 0.02, L.pillarH - L.headerH + 0.01, 0);
        animGroup.add(gussetL);
        gussetGeoL.dispose();

        const gussetGeoR = bakeConvexEdgeHighlight(makeBeveledExtrude([[0, 0], [-0.34, 0], [0, -0.34]], 0.056, 0.008, { axis: 'z', cornerRadius: 0.010 }));
        const gussetR = markNamedPart(makeMesh('capital_gusset_r', gussetGeoR, matTrim));
        gussetR.position.set(-(L.shaftW * 0.5 - 0.02), L.pillarH - L.headerH + 0.01, 0);
        animGroup.add(gussetR);
        gussetGeoR.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `knee_brace_${tag}`,
                [sgn * (L.shaftW * 0.5 - 0.02), L.shaftTopY - 0.44, 0],
                [sgn * 0.82, L.pillarH - L.headerH + 0.02, 0],
                [L.rBrace, L.rBrace],
                matHardware,
                { embed: 0.03, radialSeg: 8, parent: animGroup }
            );
        }
    } else if (braceStyle === 'heavy_bumper') {
        for (const sz of [-1, 1]) {
            const tag = sz > 0 ? 'front' : 'back';
            const rail = markNamedPart(makeMesh(
                `bumper_rail_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.14, 0.072, 0.068, 0.016, 2, smooth)),
                matTrim
            ));
            rail.position.set(0, 0.22, sz * (L.plinthD * 0.5 + 0.044));
            animGroup.add(rail);
        }
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.28, 0.072, 0.014, 2, smooth));
        for (let i = 0; i < cornerCoords.length; i++) {
            const [sx, sz] = cornerCoords[i];
            const guard = makeMesh(`bumper_post_${i + 1}`, postGeo, matDark);
            guard.position.set(sx * (L.plinthW * 0.5 + 0.034), 0.14, sz * (L.plinthD * 0.5 + 0.034));
            animGroup.add(guard);
        }
        postGeo.dispose();
    } else {
        const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.34, L.shaftD + 0.06, 0.012, 2, smooth));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const flange = markNamedPart(makeMesh(`clean_flange_${tag}`, flangeGeo, matHardware));
            flange.position.set(sgn * (L.shaftW * 0.5 + 0.024), L.shaftTopY - 0.18, 0);
            animGroup.add(flange);
        }
        flangeGeo.dispose();
    }

    // 4. Optional Armored Conduit Pipes + Asymmetric Side Junction Box
    if (hasConduitPipes) {
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.046, 0.096, 0.010, 1, smooth));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * (L.shaftW * 0.5 + 0.056);
            const pipeGeo = makeTaperedTube(
                [
                    [sgn * (L.shaftW * 0.5 - 0.02), L.plinthH * 0.72, 0.07],
                    [px, L.shaftBotY + 0.16, 0.07],
                    [px, L.shaftTopY - 0.10, 0.07],
                    [sgn * (L.shaftW * 0.5 - 0.02), L.shaftTopY + 0.08, 0.07]
                ],
                L.rPipe,
                { tubularSeg: 16, radialSeg: 8 }
            );
            const pipeMesh = markNamedPart(makeMesh(`conduit_pipe_${tag}`, pipeGeo, matHardware));
            animGroup.add(pipeMesh);

            for (const [ci, cy] of [[1, L.shaftBotY + shaftH * 0.25], [2, L.shaftBotY + shaftH * 0.76]]) {
                const clampMesh = makeMesh(`conduit_clamp_${tag}_${ci}`, clampGeo, matDark);
                clampMesh.position.set(px - sgn * 0.018, cy, 0.07);
                animGroup.add(clampMesh);
            }
        }
        clampGeo.dispose();

        const jBox = markNamedPart(makeMesh(
            'conduit_junction_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.22, 0.16, 0.014, 2, smooth)),
            matDark
        ));
        jBox.position.set(L.shaftW * 0.5 + 0.048, L.shaftBotY + shaftH * 0.36, -0.06);
        animGroup.add(jBox);

        const jLed = makeMesh('junction_status_led', makeRoundedBox(0.024, 0.044, 0.044, 0.006, 1, 2.4), matBeacon, false);
        jLed.position.set(L.shaftW * 0.5 + 0.102, L.shaftBotY + shaftH * 0.39, -0.06);
        animGroup.add(jLed);
    }

    // 5. Tertiary Hardware: Chunky Anchor Bolts, Dual Beacons & Stencil Decal
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.038, 6);
    for (let i = 0; i < cornerCoords.length; i++) {
        const [sx, sz] = cornerCoords[i];
        const bolt = makeMesh(`plinth_bolt_${i + 1}`, boltGeo, matHardware);
        bolt.position.set(sx * (L.plinthW * 0.40), L.plinthH * 0.56 + 0.012, sz * (L.plinthD * 0.40));
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const beaconY = L.shaftTopY + L.capH * 0.77;
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'front' : 'back';
        const bZ = sz * ((L.shaftD + 0.16) * 0.5 + 0.012);
        const housing = markNamedPart(makeMesh(
            `beacon_housing_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.078, 0.044, 0.010, 1, smooth)),
            matDark
        ));
        housing.position.set(0, beaconY, bZ);
        animGroup.add(housing);

        const core = makeMesh(`beacon_core_${tag}`, makeRoundedBox(0.22, 0.036, 0.026, 0.006, 1, 2.4), matBeacon, false);
        core.position.set(0, beaconY, bZ + sz * 0.014);
        animGroup.add(core);

        const lens = makeMesh(`beacon_lens_${tag}`, makeRoundedBox(0.24, 0.048, 0.022, 0.008, 1, 2.4), matGlass, false);
        lens.position.set(0, beaconY, bZ + sz * 0.026);
        animGroup.add(lens);
    }

    mountSurfaceDecal('pillar_sector_decal', midBand, matDecal, [0.32, 0.11], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 6. Modular Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.shaftBotY + shaftH * 0.52, (L.shaftD + 0.088) * 0.5 + 0.01], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('top_stack', animGroup, [0, L.pillarH, 0], [0, 0, 0], { accepts: ['modular_wall'] });

    addCollider({
        name: 'col_pillar_column', type: 'box', parentNode: animGroup,
        center: [0, L.pillarH * 0.5, 0], halfExtents: [L.plinthW * 0.5, L.pillarH * 0.5, L.plinthD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_header_girder', type: 'box', parentNode: animGroup,
        center: [0, L.pillarH - L.headerH * 0.5, 0], halfExtents: [L.spanW * 0.5, L.headerH * 0.5, L.beamD * 0.5],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}