// Asset: armco_steel_rail | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m Galvanized Armco W-Beam / Thrie-Beam Steel Highway & Circuit Guardrail

export const meta = {
    id: 'armco_steel_rail',
    name: 'Armco Steel Rail',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'safety_barrier', 'reflective_delineator'],
    sceneTags: ['armco', 'guardrail', 'barrier', 'highway', 'racetrack', 'industrial', 'steel', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'galvanized_steel', options: ['galvanized_steel', 'circuit_safety', 'weathered_highway', 'hazard_yellow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        railHeight: { type: 'number', group: 'proportion', default: 0.78, min: 0.68, max: 1.04, step: 0.06 },
        railTier: { type: 'select', group: 'structure', default: 'single_wbeam', options: ['single_wbeam', 'double_circuit', 'thrie_beam'] },
        hasReflectorPost: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Highway W-Beam', values: { colorway: 'galvanized_steel', accentColor: '', railHeight: 0.78, railTier: 'single_wbeam', hasReflectorPost: true, nightMode: false } },
        compact_min: { label: 'Low Bare Guardrail', values: { colorway: 'weathered_highway', accentColor: '', railHeight: 0.68, railTier: 'single_wbeam', hasReflectorPost: false, nightMode: false } },
        grand_max: { label: 'Double Circuit Armco', values: { colorway: 'circuit_safety', accentColor: '', railHeight: 1.04, railTier: 'double_circuit', hasReflectorPost: true, nightMode: false } },
        night_or_state: { label: 'Night Thrie-Beam', values: { colorway: 'galvanized_steel', accentColor: '#FF9E2C', railHeight: 0.80, railTier: 'thrie_beam', hasReflectorPost: true, nightMode: true } },
        alt_silhouette: { label: 'Hazard Double Barrier', values: { colorway: 'hazard_yellow', accentColor: '#FF3B4B', railHeight: 0.92, railTier: 'double_circuit', hasReflectorPost: false, nightMode: false } }
    },
    relatedAssets: ['concrete_jersey_barrier', 'highway_delineator_bollard', 'circuit_tire_wall', 'industrial_chainlink_fence'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['galvanized_steel', 'circuit_safety', 'weathered_highway', 'hazard_yellow'], 'galvanized_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const railHeight = clamp(options.railHeight, 0.68, 1.04, 0.78);
    const railTier = pick(options.railTier, ['single_wbeam', 'double_circuit', 'thrie_beam'], 'single_wbeam');
    const hasReflectorPost = options.hasReflectorPost !== undefined ? Boolean(options.hasReflectorPost) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, railHeight, railTier, hasReflectorPost, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        galvanized_steel: { rail: '#B4C0CC', post: '#6C7682', bolt: '#CFD8E2', concrete: '#8E949B', rubber: '#2E333B', reflector: '#FF9E2C', stripe: '#E8533F' },
        circuit_safety: { rail: '#CFD8E0', post: '#3B4452', bolt: '#D8DFE8', concrete: '#848B94', rubber: '#262B32', reflector: '#FF3B4B', stripe: '#D9383A' },
        weathered_highway: { rail: '#9AA3AC', post: '#58606A', bolt: '#B2BBC4', concrete: '#7D8287', rubber: '#333840', reflector: '#FFB338', stripe: '#C87E2A' },
        hazard_yellow: { rail: '#E0AE2C', post: '#3A404A', bolt: '#C8D2DC', concrete: '#868C94', rubber: '#262A30', reflector: '#FF453A', stripe: '#22262C' }
    };
    const pal = PALETTES[colorway] || PALETTES.galvanized_steel;
    const glowHex = resolveHex(accentColor, pal.reflector);

    const isDouble = railTier === 'double_circuit';
    const isThrie = railTier === 'thrie_beam';
    const beamH = isThrie ? 0.42 : 0.30;
    const upperCenterY = isDouble ? Math.max(0.76, railHeight - 0.14) : Math.max(0.50, railHeight - 0.15);
    const lowerCenterY = upperCenterY - 0.33;
    const postTopY = upperCenterY + beamH * 0.5 + 0.025;
    const totalH = postTopY + (hasReflectorPost ? 0.22 : 0.03);

    const L = strictLayout({
        spanW: 2.0,
        postX: 0.50,
        postZ: -0.14,
        plinthW: 0.26,
        plinthH: 0.068,
        plinthD: 0.30,
        baseplateW: 0.21,
        baseplateH: 0.024,
        baseplateD: 0.24,
        postBaseY: 0.080,
        postTopY,
        postFlangeW: 0.11,
        postFlangeD: 0.020,
        postDepth: 0.130,
        postWebW: 0.022,
        beamH,
        upperCenterY,
        lowerCenterY,
        totalH,
        rBolt: 0.013,
        rCarriage: 0.015
    });

    const smoothVal = roleProfile.smoothness || 2.55;
    const matRail = makeMat('mat_armco_rail', 'primary_surface', {
        color: pal.rail, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86,
        microKind: 'panel_lines', aoYRange: [0, L.totalH]
    });
    const matPost = makeMat('mat_steel_post', 'secondary_trim', {
        color: pal.post, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.80,
        microKind: 'metal', aoYRange: [0, L.totalH]
    });
    const matBolt = makeMat('mat_bolt_hardware', 'metal_hardware', {
        color: pal.bolt, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matConcrete = makeMat('mat_concrete_curb', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', aoYRange: [0, L.totalH]
    });
    const matRubber = makeMat('mat_rubber_bumper', 'secondary_trim', {
        color: pal.rubber, roughness: 0.74, metalness: 0.03,
        microKind: 'rubber'
    });
    const matReflector = makeMat('mat_reflector_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_armco_stencil', (ctx, w, h) => {
        ctx.fillStyle = '#252B33';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        for (let i = -2; i < 10; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 64, 0);
            ctx.lineTo(i * 64 + 30, 0);
            ctx.lineTo(i * 64 + 6, h);
            ctx.lineTo(i * 64 - 24, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E232A';
        ctx.fillRect(118, 16, 276, h - 32);
        ctx.strokeStyle = '#DCE4EC';
        ctx.lineWidth = 4;
        ctx.strokeRect(122, 20, 268, h - 40);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 38px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARMCO-2M', w * 0.5, h * 0.5 + 2, 248);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.galvanized_steel;
        const g = rHex(applied.accentColor, p.reflector);
        if (matByName.mat_armco_rail) matByName.mat_armco_rail.color.set(p.rail);
        if (matByName.mat_steel_post) matByName.mat_steel_post.color.set(p.post);
        if (matByName.mat_bolt_hardware) matByName.mat_bolt_hardware.color.set(p.bolt);
        if (matByName.mat_concrete_curb) matByName.mat_concrete_curb.color.set(p.concrete);
        if (matByName.mat_rubber_bumper) matByName.mat_rubber_bumper.color.set(p.rubber);
        if (matByName.mat_reflector_glow) {
            matByName.mat_reflector_glow.color.set(g);
            setDayEmissive(matByName.mat_reflector_glow, g, 0.22);
            setNightEmissive(matByName.mat_reflector_glow, g, 1.45);
        }
    });

    const wBeamProfile = [
        [0.018, -0.150], [0.098, -0.112], [0.098, -0.056],
        [0.032, -0.022], [0.032, 0.022],
        [0.098, 0.056], [0.098, 0.112], [0.018, 0.150],
        [-0.008, 0.150], [-0.008, 0.128],
        [0.072, 0.104], [0.072, 0.064],
        [0.006, 0.024], [0.006, -0.024],
        [0.072, -0.064], [0.072, -0.104],
        [-0.008, -0.128], [-0.008, -0.150]
    ];

    const thrieBeamProfile = [
        [0.018, -0.210], [0.098, -0.178], [0.098, -0.124],
        [0.032, -0.092], [0.032, -0.054],
        [0.098, -0.026], [0.098, 0.026],
        [0.032, 0.054], [0.032, 0.092],
        [0.098, 0.124], [0.098, 0.178], [0.018, 0.210],
        [-0.008, 0.210], [-0.008, 0.188],
        [0.072, 0.168], [0.072, 0.134],
        [0.006, 0.094], [0.006, 0.052],
        [0.072, 0.020], [0.072, -0.020],
        [0.006, -0.052], [0.006, -0.094],
        [0.072, -0.134], [0.072, -0.168],
        [-0.008, -0.188], [-0.008, -0.210]
    ];

    const activeProfile = isThrie ? thrieBeamProfile : wBeamProfile;
    const beamGeo = makeBeveledExtrude(activeProfile, L.spanW, 0, {
        axis: 'x', bevelDepth: 0, cornerRadius: 0.006, cornerSegments: 2
    });
    const upperBeam = markNamedPart(makeMesh('armco_beam_upper', beamGeo, matRail));
    upperBeam.position.set(0, L.upperCenterY, 0);
    animGroup.add(upperBeam);

    if (isDouble) {
        const lowerBeam = markNamedPart(makeMesh('armco_beam_lower', beamGeo, matRail));
        lowerBeam.position.set(0, L.lowerCenterY, 0);
        animGroup.add(lowerBeam);
    }
    beamGeo.dispose();

    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.012, 2, smoothVal);
    const baseplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseplateW, L.baseplateH, L.baseplateD, 0.006, 1, 2.7));
    const anchorGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.034, 6);
    const postH = L.postTopY - L.postBaseY;
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postFlangeW, postH, L.postFlangeD, 0.004, 1, 2.7));
    const webGeo = makeRoundedBox(L.postWebW, postH - 0.004, L.postDepth - L.postFlangeD * 2 + 0.010, 0.003, 1, 2.6);
    const capGeo = makeRoundedBox(L.postFlangeW + 0.016, 0.026, L.postDepth + 0.016, 0.008, 2, 2.3);
    const carriageHeadGeo = new THREE.SphereGeometry(L.rCarriage, 8, 6);
    const nutGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.018, 6);
    nutGeo.rotateX(Math.PI * 0.5);

    const blockH = isThrie ? 0.34 : 0.21;
    const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096, blockH, 0.088, 0.006, 1, 2.6));
    const padGeo = makeRoundedBox(0.104, blockH - 0.028, 0.028, 0.005, 1, 2.4);

    const beamYs = isDouble ? [L.upperCenterY, L.lowerCenterY] : [L.upperCenterY];
    const postFlangeFrontZ = L.postZ + (L.postDepth - L.postFlangeD) * 0.5;
    const postFlangeRearZ = L.postZ - (L.postDepth - L.postFlangeD) * 0.5;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const plinth = markNamedPart(makeMesh(`post_plinth_${tag}`, plinthGeo, matConcrete));
        plinth.position.set(px, L.plinthH * 0.5, L.postZ);
        animGroup.add(plinth);

        const baseplate = markNamedPart(makeMesh(`post_baseplate_${tag}`, baseplateGeo, matPost));
        baseplate.position.set(px, L.plinthH + L.baseplateH * 0.5 - 0.004, L.postZ);
        animGroup.add(baseplate);

        let boltIdx = 1;
        for (const bx of [-0.072, 0.072]) {
            for (const bz of [-0.082, 0.082]) {
                const aBolt = makeMesh(`anchor_bolt_${tag}_${boltIdx++}`, anchorGeo, matBolt);
                aBolt.position.set(px + bx, L.plinthH + L.baseplateH + 0.002, L.postZ + bz);
                animGroup.add(aBolt);
            }
        }

        const postMidY = L.postBaseY + postH * 0.5;
        const flangeF = markNamedPart(makeMesh(`post_flange_front_${tag}`, flangeGeo, matPost));
        flangeF.position.set(px, postMidY, postFlangeFrontZ);
        const flangeB = makeMesh(`post_flange_rear_${tag}`, flangeGeo, matPost);
        flangeB.position.set(px, postMidY, postFlangeRearZ);
        const web = makeMesh(`post_web_${tag}`, webGeo, matPost);
        web.position.set(px, postMidY, L.postZ);
        const cap = markNamedPart(makeMesh(`post_cap_${tag}`, capGeo, matRubber));
        cap.position.set(px, L.postTopY + 0.005, L.postZ);
        animGroup.add(flangeF, flangeB, web, cap);

        makeStrutBetween(
            `post_gusset_${tag}`,
            [px, L.plinthH + 0.012, L.postZ - 0.095],
            [px, L.upperCenterY - 0.04, postFlangeRearZ + 0.004],
            [0.016, 0.014], matPost, { embed: 0.014, radialSeg: 8, parent: animGroup }
        );

        for (let bi = 0; bi < beamYs.length; bi++) {
            const by = beamYs[bi];
            const bSuffix = bi === 0 ? 'top' : 'bot';

            const block = markNamedPart(makeMesh(`offset_block_${tag}_${bSuffix}`, blockGeo, matPost));
            block.position.set(px, by, -0.038);
            const pad = makeMesh(`shock_pad_${tag}_${bSuffix}`, padGeo, matRubber);
            pad.position.set(px, by, 0.012);
            animGroup.add(block, pad);

            const valleyOffsets = isThrie ? [-0.073, 0.073] : [0];
            for (let vi = 0; vi < valleyOffsets.length; vi++) {
                const vy = by + valleyOffsets[vi];
                const fBolt = makeMesh(`post_bolt_${tag}_${bSuffix}_${vi + 1}`, carriageHeadGeo, matBolt);
                fBolt.position.set(px, vy, 0.036);
                fBolt.scale.set(1.0, 1.0, 0.55);
                const rNut = makeMesh(`rear_nut_${tag}_${bSuffix}_${vi + 1}`, nutGeo, matBolt);
                rNut.position.set(px, vy, postFlangeRearZ - 0.014);
                animGroup.add(fBolt, rNut);
            }
        }
    }

    const spliceStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.048, 0.016, 0.004, 1, 2.6));
    for (let bi = 0; bi < beamYs.length; bi++) {
        const by = beamYs[bi];
        const bSuffix = bi === 0 ? 'top' : 'bot';
        const strapOffsets = isThrie ? [-0.073, 0.073] : [0];
        for (let si = 0; si < strapOffsets.length; si++) {
            const sy = by + strapOffsets[si];
            const strap = markNamedPart(makeMesh(`rail_splice_strap_${bSuffix}_${si + 1}`, spliceStrapGeo, matPost));
            strap.position.set(0, sy, 0.036);
            animGroup.add(strap);
            for (const [k, sx] of [-0.055, 0.055].entries()) {
                const sBolt = makeMesh(`splice_bolt_${bSuffix}_${si + 1}_${k + 1}`, carriageHeadGeo, matBolt);
                sBolt.position.set(sx, sy, 0.044);
                sBolt.scale.set(0.92, 0.92, 0.52);
                animGroup.add(sBolt);
            }
        }
    }

    const specPlateY = isThrie ? L.upperCenterY : L.upperCenterY + 0.084;
    const specPlate = markNamedPart(makeMesh('rail_spec_plate', makeRoundedBox(0.38, 0.068, 0.014, 0.004, 1, 2.5), matPost));
    specPlate.position.set(0, specPlateY, 0.100);
    animGroup.add(specPlate);
    mountSurfaceDecal('armco_safety_decal', specPlate, matStencil, [0.35, 0.054], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: false
    });

    if (hasReflectorPost) {
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.075, 0.042, 0.005, 1, 2.6));
        const paddleGeo = makeBeveledExtrude(
            [[-0.046, 0], [0.046, 0], [0.034, 0.155], [-0.034, 0.155]],
            0.024, 0.004, { axis: 'z', cornerRadius: 0.006 }
        );
        const lensFrontGeo = makeRoundedBox(0.052, 0.088, 0.010, 0.004, 1, 2.4);
        const lensRearGeo = makeRoundedBox(0.044, 0.048, 0.010, 0.003, 1, 2.4);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.postX;
            const baseY = L.postTopY + 0.014;

            const bracket = markNamedPart(makeMesh(`reflector_bracket_${tag}`, bracketGeo, matPost));
            bracket.position.set(px, baseY + 0.026, L.postZ);
            const paddle = markNamedPart(makeMesh(`reflector_paddle_${tag}`, paddleGeo, matRubber));
            paddle.position.set(px, baseY + 0.042, L.postZ);
            const lensFront = markNamedPart(makeMesh(`reflector_lens_front_${tag}`, lensFrontGeo, matReflector, false));
            lensFront.position.set(px, baseY + 0.125, L.postZ + 0.014);
            const lensRear = makeMesh(`reflector_lens_rear_${tag}`, lensRearGeo, matReflector, false);
            lensRear.position.set(px, baseY + 0.125, L.postZ - 0.014);
            animGroup.add(bracket, paddle, lensFront, lensRear);
        }
        bracketGeo.dispose();
        paddleGeo.dispose();
        lensFrontGeo.dispose();
        lensRearGeo.dispose();
    }

    plinthGeo.dispose();
    baseplateGeo.dispose();
    anchorGeo.dispose();
    flangeGeo.dispose();
    webGeo.dispose();
    capGeo.dispose();
    carriageHeadGeo.dispose();
    nutGeo.dispose();
    blockGeo.dispose();
    padGeo.dispose();
    spliceStrapGeo.dispose();

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.totalH, L.postZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_armco_barrier', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}