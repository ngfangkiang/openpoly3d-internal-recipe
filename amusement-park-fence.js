// Asset: amusement_park_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m amusement park midway fence with striped carnival posts, wrought-iron pickets, crest medallion, and festive bunting lights.
// Strict 2.000m seamless X-grid lock, shared vertical AO range, and 5 distinct presets.

export const meta = {
    id: 'amusement_park_fence',
    name: 'Amusement Park Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'boundary_barrier', 'tiling_fence'],
    sceneTags: ['amusement_park', 'carnival', 'fairground', 'fence', 'modular', 'boundary', 'midway'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carnival_crimson', options: ['carnival_crimson', 'pastel_boardwalk', 'midnight_midway'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fenceHeight: { type: 'number', group: 'proportion', default: 1.4, min: 1.1, max: 1.7, step: 0.15 },
        picketCount: { type: 'integer', group: 'structure', default: 7, min: 5, max: 9, step: 2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'globe_lamps', options: ['globe_lamps', 'star_finials', 'circus_domes'] },
        hasBuntingAndLights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Carnival Midway Fence',
            values: { colorway: 'carnival_crimson', accentColor: '', fenceHeight: 1.4, picketCount: 7, topTrimStyle: 'globe_lamps', hasBuntingAndLights: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Queue Barrier',
            values: { colorway: 'pastel_boardwalk', accentColor: '', fenceHeight: 1.1, picketCount: 5, topTrimStyle: 'circus_domes', hasBuntingAndLights: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Parade Fence',
            values: { colorway: 'carnival_crimson', accentColor: '#FFBA42', fenceHeight: 1.7, picketCount: 9, topTrimStyle: 'globe_lamps', hasBuntingAndLights: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Midnight Midway',
            values: { colorway: 'midnight_midway', accentColor: '#00E5FF', fenceHeight: 1.55, picketCount: 9, topTrimStyle: 'globe_lamps', hasBuntingAndLights: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Starlight Circus Rail',
            values: { colorway: 'pastel_boardwalk', accentColor: '#FF6B9D', fenceHeight: 1.55, picketCount: 7, topTrimStyle: 'star_finials', hasBuntingAndLights: true, nightMode: false }
        }
    },
    relatedAssets: ['carnival_ticket_booth', 'fairground_archway_gate', 'amusement_park_lamp_post', 'popcorn_vendor_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carnival_crimson', 'pastel_boardwalk', 'midnight_midway'], 'carnival_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fenceHeight = clamp(options.fenceHeight, 1.1, 1.7, 1.4);
    const picketCount = clampInt(options.picketCount, 5, 9, 7);
    const topTrimStyle = pick(options.topTrimStyle, ['globe_lamps', 'star_finials', 'circus_domes'], 'globe_lamps');
    const hasBuntingAndLights = options.hasBuntingAndLights !== undefined ? Boolean(options.hasBuntingAndLights) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, fenceHeight, picketCount, topTrimStyle, hasBuntingAndLights, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        carnival_crimson: {
            curb: '#888F99',
            curbCap: '#B4BAC2',
            post: '#F4ECDC',
            stripe: '#D63A49',
            buntingAlt: '#2B5EA8',
            iron: '#2E3847',
            brass: '#D8A84E',
            glow: '#FFBA42',
            glass: '#FFF6E0'
        },
        pastel_boardwalk: {
            curb: '#9BA6AC',
            curbCap: '#CBD3D8',
            post: '#EEF6F1',
            stripe: '#E86B78',
            buntingAlt: '#3AA6B9',
            iron: '#3B5266',
            brass: '#DFB45A',
            glow: '#FFD275',
            glass: '#F0FAFF'
        },
        midnight_midway: {
            curb: '#525B69',
            curbCap: '#727C8C',
            post: '#3A4664',
            stripe: '#D63B7A',
            buntingAlt: '#3B6FD6',
            iron: '#252B36',
            brass: '#D4A84E',
            glow: '#00E5FF',
            glass: '#D6F5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.carnival_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        spanW: 2.0,
        fenceH: fenceHeight,
        curbH: 0.22,
        curbCapH: 0.055,
        curbD: 0.28,
        postX: 0.87,
        postW: 0.19,
        postCollarW: 0.232,
        postCapW: 0.244,
        lowerRailY: 0.38,
        midRailY: fenceHeight - 0.30,
        upperRailY: fenceHeight - 0.12,
        railD: 0.078,
        picketSpanHalf: 0.66,
        rPicket: 0.017,
        rGlobe: 0.088,
        rCrest: 0.145,
        smoothness: clamp(roleProfile.smoothness || 2.4, 2.2, 2.6, 2.4)
    });

    const matCurb = makeMat('mat_fence_curb', 'stone_mineral', {
        color: pal.curb, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.fenceH]
    });
    const matCurbCap = makeMat('mat_fence_curb_cap', 'stone_mineral', {
        color: pal.curbCap, roughness: 0.84, metalness: 0.03, aoYRange: [0, L.fenceH]
    });
    const matPost = makeMat('mat_fence_post', 'primary_surface', {
        color: pal.post, roughness: 0.46, metalness: 0.04, aoYRange: [0, L.fenceH]
    });
    const matStripe = makeMat('mat_fence_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.66, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBuntingAlt = makeMat('mat_fence_bunting_alt', 'cloth_accent', {
        color: pal.buntingAlt, roughness: 0.68, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matIron = makeMat('mat_fence_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, aoYRange: [0, L.fenceH]
    });
    const matBrass = makeMat('mat_fence_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_fence_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false, renderOrder: 6
    });
    const matBulb = makeMat('mat_fence_bulb', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_fence_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.48;
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = pal.post;
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const rad = i % 2 === 0 ? rOuter * 0.42 : rOuter * 0.18;
            const px = cx + Math.cos(ang) * rad;
            const py = cy - h * 0.07 + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = pal.post;
        ctx.font = `bold ${Math.round(w * 0.145)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MIDWAY', cx, cy + h * 0.26, w * 0.68);
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carnival_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fence_curb) matByName.mat_fence_curb.color.set(p.curb);
        if (matByName.mat_fence_curb_cap) matByName.mat_fence_curb_cap.color.set(p.curbCap);
        if (matByName.mat_fence_post) matByName.mat_fence_post.color.set(p.post);
        if (matByName.mat_fence_stripe) matByName.mat_fence_stripe.color.set(p.stripe);
        if (matByName.mat_fence_bunting_alt) matByName.mat_fence_bunting_alt.color.set(p.buntingAlt);
        if (matByName.mat_fence_iron) matByName.mat_fence_iron.color.set(p.iron);
        if (matByName.mat_fence_brass) matByName.mat_fence_brass.color.set(p.brass);
        if (matByName.mat_fence_glass) matByName.mat_fence_glass.color.set(p.glass);
        if (matByName.mat_fence_bulb) {
            matByName.mat_fence_bulb.color.set(g);
            setDayEmissive(matByName.mat_fence_bulb, g, 0.28);
            setNightEmissive(matByName.mat_fence_bulb, g, 1.65);
        }
    });

    const curbGeo = makeRoundedBox(L.spanW, L.curbH, L.curbD, 0.012, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] });
    const curbBase = markNamedPart(makeMesh('fence_curb_base', curbGeo, matCurb));
    curbBase.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(curbBase);
    curbGeo.dispose();

    const curbCapGeo = makeRoundedBox(L.spanW, L.curbCapH, L.curbD + 0.044, 0.012, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] });
    const curbCap = markNamedPart(makeMesh('fence_curb_cap', curbCapGeo, matCurbCap));
    curbCap.position.set(0, L.curbH + L.curbCapH * 0.5 - 0.01, 0);
    animGroup.add(curbCap);
    curbCapGeo.dispose();

    const reliefStoneGeo = makeRoundedBox(0.24, 0.11, 0.022, 0.007, 1, 2.4);
    const reliefSpecs = [
        [-0.46, 0.11, L.curbD * 0.5 + 0.008],
        [0.44, 0.11, L.curbD * 0.5 + 0.008],
        [-0.42, 0.11, -(L.curbD * 0.5 + 0.008)],
        [0.48, 0.11, -(L.curbD * 0.5 + 0.008)]
    ];
    for (let i = 0; i < reliefSpecs.length; i++) {
        const st = makeMesh(`curb_relief_block_${i + 1}`, reliefStoneGeo, matCurbCap);
        st.position.set(reliefSpecs[i][0], reliefSpecs[i][1], reliefSpecs[i][2]);
        animGroup.add(st);
    }
    reliefStoneGeo.dispose();

    const postBotY = L.curbH + L.curbCapH - 0.02;
    const postH = L.fenceH - postBotY;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postW, 0.022, 2, L.smoothness));
    const postCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postCollarW, 0.095, L.postCollarW, 0.016, 2, L.smoothness));
    const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postCapW, 0.072, L.postCapW, 0.016, 2, L.smoothness));
    const stripeBandGeo = makeRoundedBox(L.postW + 0.016, 0.09, L.postW + 0.016, 0.012, 2, 2.4);
    const postBracketGeo = makeRoundedBox(0.055, 0.055, 0.095, 0.01, 1, 2.4);

    const starPts = [];
    for (let i = 0; i < 10; i++) {
        const ang = Math.PI * 0.5 + (i * Math.PI) / 5;
        const rad = i % 2 === 0 ? 0.115 : 0.052;
        starPts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
    }
    const starFinialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.036, 0.008, { axis: 'z', cornerRadius: 0.006, bevelSegments: 2 }));

    const lampCollarGeo = makeLatheProfile([
        [0, 0], [0.076, 0], [0.078, 0.024], [0.058, 0.045], [0.068, 0.068], [0, 0.068]
    ], 16);
    const globeGlassGeo = makeLatheProfile([
        [0, 0], [0.052, 0.006], [0.084, 0.045], [L.rGlobe, 0.095], [0.078, 0.148], [0.044, 0.178], [0, 0.186]
    ], 18);
    const bulbCoreGeo = makeLatheProfile([
        [0, 0], [0.024, 0.01], [0.042, 0.055], [0.034, 0.105], [0, 0.122]
    ], 14);
    const circusDomeGeo = makeLatheProfile([
        [0, 0], [0.102, 0], [0.105, 0.024], [0.088, 0.072], [0.052, 0.128], [0.018, 0.178], [0, 0.195]
    ], 16);
    const finialBallGeo = makeLatheProfile([
        [0, 0], [0.024, 0.008], [0.034, 0.032], [0.024, 0.056], [0, 0.064]
    ], 14);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const shaft = markNamedPart(makeMesh(`post_shaft_${tag}`, postGeo, matPost));
        shaft.position.set(px, postBotY + postH * 0.5, 0);
        animGroup.add(shaft);

        const collar = makeMesh(`post_base_collar_${tag}`, postCollarGeo, matBrass);
        collar.position.set(px, postBotY + 0.042, 0);
        animGroup.add(collar);

        const stripeLow = makeMesh(`post_stripe_low_${tag}`, stripeBandGeo, matStripe);
        stripeLow.position.set(px, postBotY + postH * 0.30, 0);
        const stripeHigh = makeMesh(`post_stripe_high_${tag}`, stripeBandGeo, matStripe);
        stripeHigh.position.set(px, postBotY + postH * 0.70, 0);
        animGroup.add(stripeLow, stripeHigh);

        const cap = markNamedPart(makeMesh(`post_capital_${tag}`, postCapGeo, matBrass));
        cap.position.set(px, L.fenceH + 0.024, 0);
        animGroup.add(cap);

        const bracket = makeMesh(`post_rail_bracket_${tag}`, postBracketGeo, matBrass);
        bracket.position.set(px - sgn * (L.postW * 0.5 + 0.01), L.upperRailY, 0);
        animGroup.add(bracket);

        const topY = L.fenceH + 0.052;
        if (topTrimStyle === 'globe_lamps') {
            const lCollar = makeMesh(`post_lamp_collar_${tag}`, lampCollarGeo, matBrass);
            lCollar.position.set(px, topY - 0.008, 0);
            const core = makeMesh(`post_lamp_core_${tag}`, bulbCoreGeo, matBulb, false);
            core.position.set(px, topY + 0.048, 0);
            const glass = markNamedPart(makeMesh(`post_lamp_globe_${tag}`, globeGlassGeo, matGlass, false));
            glass.position.set(px, topY + 0.042, 0);
            const crown = makeMesh(`post_lamp_crown_${tag}`, finialBallGeo, matBrass);
            crown.position.set(px, topY + 0.216, 0);
            animGroup.add(lCollar, core, glass, crown);
        } else if (topTrimStyle === 'star_finials') {
            const stem = makeMesh(`post_star_stem_${tag}`, lampCollarGeo, matBrass);
            stem.position.set(px, topY - 0.008, 0);
            const star = markNamedPart(makeMesh(`post_star_finial_${tag}`, starFinialGeo, matBrass));
            star.position.set(px, topY + 0.145, 0);
            animGroup.add(stem, star);
        } else {
            const dome = markNamedPart(makeMesh(`post_circus_dome_${tag}`, circusDomeGeo, matStripe));
            dome.position.set(px, topY - 0.008, 0);
            const ball = makeMesh(`post_dome_ball_${tag}`, finialBallGeo, matBrass);
            ball.position.set(px, topY + 0.175, 0);
            animGroup.add(dome, ball);
        }
    }

    postGeo.dispose();
    postCollarGeo.dispose();
    postCapGeo.dispose();
    stripeBandGeo.dispose();
    postBracketGeo.dispose();
    starFinialGeo.dispose();
    lampCollarGeo.dispose();
    globeGlassGeo.dispose();
    bulbCoreGeo.dispose();
    circusDomeGeo.dispose();
    finialBallGeo.dispose();

    const lowerRailGeo = makeRoundedBox(L.spanW, 0.056, L.railD, 0.011, { segments: 2, smoothness: 2.5, flatAxes: ['x'] });
    const midRailGeo = makeRoundedBox(L.spanW, 0.046, L.railD - 0.008, 0.010, { segments: 2, smoothness: 2.5, flatAxes: ['x'] });
    const upperRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spanW, 0.064, L.railD + 0.012, 0.014, { segments: 2, smoothness: 2.5, flatAxes: ['x'] }));

    const railLower = markNamedPart(makeMesh('rail_lower', lowerRailGeo, matIron));
    railLower.position.set(0, L.lowerRailY, 0);
    const railMid = markNamedPart(makeMesh('rail_mid', midRailGeo, matIron));
    railMid.position.set(0, L.midRailY, 0);
    const railUpper = markNamedPart(makeMesh('rail_upper', upperRailGeo, matIron));
    railUpper.position.set(0, L.upperRailY, 0);
    animGroup.add(railLower, railMid, railUpper);

    lowerRailGeo.dispose();
    midRailGeo.dispose();
    upperRailGeo.dispose();

    const picketBotY = L.curbH + L.curbCapH - 0.025;
    const picketTopY = L.upperRailY + 0.075;
    const picketH = picketTopY - picketBotY;
    const picketGeo = makeLatheProfile([
        [0, 0], [L.rPicket * 1.15, 0], [L.rPicket, 0.03], [L.rPicket, picketH - 0.02], [L.rPicket * 0.9, picketH], [0, picketH]
    ], 10);
    const spearTipGeo = makeLatheProfile([
        [0, 0], [0.026, 0.012], [0.032, 0.036], [0.022, 0.068], [0.008, 0.105], [0, 0.122]
    ], 12);

    const picketXs = [];
    for (let i = 0; i < picketCount; i++) {
        const t = picketCount > 1 ? i / (picketCount - 1) : 0.5;
        const px = -L.picketSpanHalf + t * (L.picketSpanHalf * 2);
        picketXs.push(px);

        const picket = makeMesh(`picket_${i + 1}`, picketGeo, matIron);
        picket.position.set(px, picketBotY, 0);
        animGroup.add(picket);

        const tip = makeMesh(`picket_tip_${i + 1}`, spearTipGeo, matBrass);
        tip.position.set(px, picketTopY - 0.012, 0);
        animGroup.add(tip);
    }
    picketGeo.dispose();
    spearTipGeo.dispose();

    const scrollY = (L.midRailY + L.upperRailY) * 0.5;
    const rScroll = Math.min(0.068, ((L.picketSpanHalf * 2) / Math.max(1, picketCount - 1)) * 0.34);
    const scrollRingGeo = new THREE.TorusGeometry(rScroll, 0.011, 8, 16);
    for (let i = 0; i < picketXs.length - 1; i++) {
        const mx = (picketXs[i] + picketXs[i + 1]) * 0.5;
        const ring = makeMesh(`scroll_ring_${i + 1}`, scrollRingGeo, matBrass);
        ring.position.set(mx, scrollY, 0);
        animGroup.add(ring);
    }
    scrollRingGeo.dispose();

    const crestY = (L.lowerRailY + L.midRailY) * 0.52;
    const discPts = [];
    for (let i = 0; i < 20; i++) {
        const ang = (i / 20) * Math.PI * 2;
        discPts.push([Math.cos(ang) * L.rCrest, Math.sin(ang) * L.rCrest]);
    }
    const crestFramePts = [];
    for (let i = 0; i < 20; i++) {
        const ang = (i / 20) * Math.PI * 2;
        crestFramePts.push([Math.cos(ang) * (L.rCrest + 0.022), Math.sin(ang) * (L.rCrest + 0.022)]);
    }
    const crestFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestFramePts, 0.044, 0.008, { axis: 'z', bevelSegments: 2 }));
    const crestCoreGeo = makeBeveledExtrude(discPts, 0.056, 0.005, { axis: 'z', bevelSegments: 1 });

    const crestFrame = markNamedPart(makeMesh('crest_plaque_frame', crestFrameGeo, matBrass));
    crestFrame.position.set(0, crestY, 0);
    const crestCore = markNamedPart(makeMesh('crest_plaque_core', crestCoreGeo, matPost));
    crestCore.position.set(0, crestY, 0);
    animGroup.add(crestFrame, crestCore);

    crestFrameGeo.dispose();
    crestCoreGeo.dispose();

    const decalDia = L.rCrest * 1.76;
    mountSurfaceDecal('crest_decal_front', crestCore, matCrestDecal, [decalDia, decalDia], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });
    mountSurfaceDecal('crest_decal_back', crestCore, matCrestDecal, [decalDia, decalDia], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });

    if (hasBuntingAndLights) {
        const ropeEndY = L.upperRailY - 0.04;
        const ropeSag = 0.19;
        const ropeHalfX = 0.81;
        const evalRopeY = (x) => {
            const u = x / ropeHalfX;
            return ropeEndY - ropeSag * (1 - u * u);
        };

        const ropePts = [];
        for (let i = 0; i <= 10; i++) {
            const x = -ropeHalfX + (i / 10) * (ropeHalfX * 2);
            ropePts.push([x, evalRopeY(x), 0.046]);
        }
        const ropeGeo = makeTaperedTube(ropePts, 0.009, 16, 8);
        const buntingRope = markNamedPart(makeMesh('bunting_rope_front', ropeGeo, matBrass));
        animGroup.add(buntingRope);
        ropeGeo.dispose();

        const pennantGeo = makeBeveledExtrude([[-0.072, 0.012], [0.072, 0.012], [0, -0.145]], 0.014, 0.003, { axis: 'z', cornerRadius: 0.005 });
        const pennantCount = 5;
        for (let i = 0; i < pennantCount; i++) {
            const u = -0.72 + (i / (pennantCount - 1)) * 1.44;
            const px = u * ropeHalfX;
            const py = evalRopeY(px);
            const slope = (2 * ropeSag * u) / ropeHalfX;
            const pMat = i % 2 === 0 ? matStripe : matBuntingAlt;
            const flag = makeMesh(`bunting_pennant_${i + 1}`, pennantGeo, pMat);
            flag.position.set(px, py, 0.048);
            flag.rotation.z = Math.atan(slope) * 0.85;
            animGroup.add(flag);
        }
        pennantGeo.dispose();

        const bulbSocketGeo = makeLatheProfile([
            [0, 0], [0.018, 0], [0.018, 0.022], [0.014, 0.028], [0, 0.028]
        ], 10);
        const marqueeBulbGeo = makeLatheProfile([
            [0, 0], [0.022, 0.012], [0.026, 0.032], [0.016, 0.052], [0, 0.058]
        ], 12);

        const bulbCount = 5;
        for (let i = 0; i < bulbCount; i++) {
            const bx = -0.58 + (i / (bulbCount - 1)) * 1.16;
            const sock = makeMesh(`marquee_socket_${i + 1}`, bulbSocketGeo, matBrass);
            sock.position.set(bx, L.upperRailY - 0.052, 0);
            const bulb = makeMesh(`marquee_bulb_${i + 1}`, marqueeBulbGeo, matBulb, false);
            bulb.position.set(bx, L.upperRailY - 0.050, 0);
            bulb.rotation.x = Math.PI;
            animGroup.add(sock, bulb);
        }
        bulbSocketGeo.dispose();
        marqueeBulbGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_fence_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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