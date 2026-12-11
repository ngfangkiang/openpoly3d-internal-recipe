// Asset: catwalk_metal_grating | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Modular 2.0m industrial metal grating catwalk with I-beam stringers, bar grating, safety rails, and under-deck utility conduit.
// Zero-gap X = ±1.000m mating faces, shared vertical AO continuity, and walkable multi-box analytical colliders.

export const meta = {
    id: 'catwalk_metal_grating',
    name: 'Catwalk Metal Grating',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_platform', 'industrial_catwalk', 'tiling_walkway'],
    sceneTags: ['catwalk', 'grating', 'metal', 'warehouse', 'industrial', 'modular', 'walkway', 'logistics'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'osha_yellow', options: ['osha_yellow', 'galvanized_steel', 'rust_foundry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        walkwayDepth: { type: 'number', group: 'proportion', default: 1.4, min: 1.0, max: 1.8, step: 0.2 },
        railingMode: { type: 'select', group: 'structure', default: 'both', options: ['both', 'rear_only', 'none'] },
        hasUnderConduit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'OSHA Safety Catwalk',
            values: { colorway: 'osha_yellow', accentColor: '', walkwayDepth: 1.4, railingMode: 'both', hasUnderConduit: true, nightMode: false }
        },
        compact_min: {
            label: 'Bare Galvanized Deck',
            values: { colorway: 'galvanized_steel', accentColor: '', walkwayDepth: 1.0, railingMode: 'none', hasUnderConduit: false, nightMode: false }
        },
        grand_max: {
            label: 'Wide Mezzanine Span',
            values: { colorway: 'osha_yellow', accentColor: '', walkwayDepth: 1.8, railingMode: 'both', hasUnderConduit: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Shift Lit Span',
            values: { colorway: 'galvanized_steel', accentColor: '#FF9E2C', walkwayDepth: 1.4, railingMode: 'rear_only', hasUnderConduit: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Foundry Wall Walkway',
            values: { colorway: 'rust_foundry', accentColor: '#00E5FF', walkwayDepth: 1.2, railingMode: 'rear_only', hasUnderConduit: false, nightMode: false }
        }
    },
    relatedAssets: ['catwalk_corner_platform', 'catwalk_industrial_stairs', 'warehouse_support_column', 'warehouse_pallet_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['osha_yellow', 'galvanized_steel', 'rust_foundry'], 'osha_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const walkwayDepth = clamp(options.walkwayDepth, 1.0, 1.8, 1.4);
    const railingMode = pick(options.railingMode, ['both', 'rear_only', 'none'], 'both');
    const hasUnderConduit = options.hasUnderConduit !== undefined ? Boolean(options.hasUnderConduit) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, walkwayDepth, railingMode, hasUnderConduit, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        osha_yellow: {
            steel: '#7D8792',
            iron: '#3A414A',
            paint: '#E0A824',
            brass: '#C99646',
            rubber: '#282C32',
            glow: '#FF9E2C',
            stencilBg: '#E0A824',
            stencilInk: '#1D2126'
        },
        galvanized_steel: {
            steel: '#9AA6B2',
            iron: '#444C56',
            paint: '#526273',
            brass: '#B88D4A',
            rubber: '#2B3038',
            glow: '#00E5FF',
            stencilBg: '#D4DBE2',
            stencilInk: '#20262E'
        },
        rust_foundry: {
            steel: '#686462',
            iron: '#3E332E',
            paint: '#9E4B2E',
            brass: '#A87940',
            rubber: '#262322',
            glow: '#FF7A2F',
            stencilBg: '#C46838',
            stencilInk: '#1E1A18'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.osha_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasRearRail = railingMode === 'both' || railingMode === 'rear_only';
    const hasFrontRail = railingMode === 'both';

    const L = strictLayout({
        spanW: 2.0,
        halfW: 1.0,
        depth: walkwayDepth,
        halfD: walkwayDepth * 0.5,
        beamFlangeW: 0.11,
        beamFlangeH: 0.026,
        beamWebD: 0.036,
        beamWebH: 0.128,
        deckY: 0.18,
        railH: 1.06,
        totalH: hasRearRail ? 1.24 : 0.22,
        kickH: 0.12,
        kickD: 0.022,
        innerD: walkwayDepth - 0.16,
        zBeam: walkwayDepth * 0.5 - 0.055,
        rPipe: 0.022,
        rBolt: 0.011
    });

    const aoRange = [0, L.totalH];
    const smooth = roleProfile.smoothness || 2.5;
    const weather = roleProfile.weatheringPreset || 'subtle';

    const matSteel = makeMat('mat_catwalk_steel', 'primary_surface', {
        color: pal.steel,
        roughness: 0.34,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal',
        weathering: weather,
        aoYRange: aoRange
    });
    const matIron = makeMat('mat_catwalk_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.44,
        metalness: 0.52,
        hdrMetalness: 0.84,
        microTexture: true,
        microKind: 'metal',
        weathering: weather,
        aoYRange: aoRange
    });
    const matPaint = makeMat('mat_catwalk_paint', 'secondary_trim', {
        color: pal.paint,
        roughness: 0.42,
        metalness: 0.14,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: weather,
        aoYRange: aoRange
    });
    const matBrass = makeMat('mat_catwalk_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoYRange: aoRange
    });
    const matRubber = makeMat('mat_catwalk_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.86,
        metalness: 0.02,
        microTexture: true,
        microKind: 'rubber',
        aoYRange: aoRange
    });
    const matGlass = makeMat('mat_catwalk_glass', 'glass_clear', {
        color: '#D8EEF8',
        roughness: 0.12,
        metalness: 0.10,
        transparent: true,
        opacity: 0.46,
        depthWrite: false
    });
    const matGlow = makeMat('mat_catwalk_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.16,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_catwalk_stencil', (ctx, w, h) => {
        ctx.fillStyle = pal.stencilBg;
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = pal.stencilInk;
        const stripeW = 36;
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx + stripeW, 0);
            ctx.lineTo(sx + stripeW - 22, 24);
            ctx.lineTo(sx - 22, 24);
            ctx.closePath();
            ctx.fill();

            ctx.beginPath();
            ctx.moveTo(sx, h - 24);
            ctx.lineTo(sx + stripeW, h - 24);
            ctx.lineTo(sx + stripeW - 22, h);
            ctx.lineTo(sx - 22, h);
            ctx.closePath();
            ctx.fill();
        }

        ctx.strokeStyle = pal.stencilInk;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 28, w - 20, h - 56);

        ctx.fillStyle = pal.stencilInk;
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MAX LOAD 500 KG · SEC-04', w * 0.5, h * 0.5 + 2, w - 40);
    }, {
        width: 512,
        height: 128,
        roughness: 0.55,
        metalness: 0.08,
        transparent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.osha_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_catwalk_steel) matByName.mat_catwalk_steel.color.set(p.steel);
        if (matByName.mat_catwalk_iron) matByName.mat_catwalk_iron.color.set(p.iron);
        if (matByName.mat_catwalk_paint) matByName.mat_catwalk_paint.color.set(p.paint);
        if (matByName.mat_catwalk_brass) matByName.mat_catwalk_brass.color.set(p.brass);
        if (matByName.mat_catwalk_rubber) matByName.mat_catwalk_rubber.color.set(p.rubber);
        if (matByName.mat_catwalk_glow) {
            matByName.mat_catwalk_glow.color.set(g);
            setDayEmissive(matByName.mat_catwalk_glow, g, 0.28);
            setNightEmissive(matByName.mat_catwalk_glow, g, 1.55);
        }
    });

    // 1. Primary Structural I-Beam Stringers (flush X = ±1.000m)
    const flangeGeo = makeRoundedBox(L.spanW, L.beamFlangeH, L.beamFlangeW, 0.005, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const webGeo = makeRoundedBox(L.spanW, L.beamWebH, L.beamWebD, 0.004, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const stiffGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, L.beamWebH - 0.008, L.beamFlangeW - 0.018, 0.004, 1, smooth));
    const spliceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, L.beamWebH - 0.022, 0.014, 0.003, 1, smooth));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.016, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    const rubberStripGeo = makeRoundedBox(L.spanW, 0.012, 0.044, 0.004, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const signPlateGeo = makeRoundedBox(0.46, 0.094, 0.012, 0.003, 1, smooth);
    const ledMarkerGeo = makeRoundedBox(0.16, 0.018, 0.014, 0.003, 1, smooth);
    const kneeShape = makeBeveledExtrude([[0, 0], [0.11, 0], [0, -0.09]], 0.022, 0.004, { axis: 'z', cornerRadius: 0.004 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'front' : 'rear';
        const zPos = sgn * L.zBeam;

        const botFlange = markNamedPart(makeMesh(`ibeam_flange_bot_${tag}`, flangeGeo, matIron));
        botFlange.position.set(0, L.beamFlangeH * 0.5, zPos);
        animGroup.add(botFlange);

        const web = markNamedPart(makeMesh(`ibeam_web_${tag}`, webGeo, matSteel));
        web.position.set(0, L.beamFlangeH + L.beamWebH * 0.5, zPos);
        animGroup.add(web);

        const topFlange = markNamedPart(makeMesh(`ibeam_flange_top_${tag}`, flangeGeo, matIron));
        topFlange.position.set(0, L.deckY - L.beamFlangeH * 0.5, zPos);
        animGroup.add(topFlange);

        const rubberStrip = makeMesh(`antislip_edge_${tag}`, rubberStripGeo, matRubber);
        rubberStrip.position.set(0, L.deckY + 0.005, zPos - sgn * 0.024);
        animGroup.add(rubberStrip);

        for (const [si, sx] of [-0.56, 0.56].entries()) {
            const stiff = makeMesh(`ibeam_stiffener_${tag}_${si + 1}`, stiffGeo, matIron);
            stiff.position.set(sx, L.beamFlangeH + L.beamWebH * 0.5, zPos);
            animGroup.add(stiff);
        }

        for (const [gi, gx] of [-0.88, 0.88].entries()) {
            const splice = makeMesh(`ibeam_splice_${tag}_${gi + 1}`, spliceGeo, matPaint);
            splice.position.set(gx, L.beamFlangeH + L.beamWebH * 0.5, zPos + sgn * (L.beamWebD * 0.5 + 0.006));
            animGroup.add(splice);

            for (const [bi, by] of [0.062, 0.118].entries()) {
                const bolt = makeMesh(`ibeam_bolt_${tag}_${gi + 1}_${bi + 1}`, boltGeo, matIron);
                bolt.position.set(gx, by, zPos + sgn * (L.beamWebD * 0.5 + 0.014));
                animGroup.add(bolt);
            }
        }

        const signPlate = makeMesh(`hazard_plate_${tag}`, signPlateGeo, matIron);
        signPlate.position.set(0, L.beamFlangeH + L.beamWebH * 0.5, zPos + sgn * (L.beamWebD * 0.5 + 0.005));
        animGroup.add(signPlate);

        mountSurfaceDecal(`hazard_stencil_${tag}`, signPlate, matStencilDecal, [0.43, 0.082], {
            face: sgn > 0 ? '+z' : '-z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: animGroup
        });

        for (const [li, lx] of [-0.34, 0.34].entries()) {
            const led = makeMesh(`safety_led_${tag}_${li + 1}`, ledMarkerGeo, matGlow, false);
            led.position.set(lx, L.deckY - L.beamFlangeH - 0.016, zPos + sgn * (L.beamWebD * 0.5 + 0.007));
            animGroup.add(led);
        }

        for (const [ki, kx] of [-0.72, 0.72].entries()) {
            const knee = makeMesh(`flange_knee_${tag}_${ki + 1}`, kneeShape, matIron);
            knee.position.set(kx, L.deckY - L.beamFlangeH, zPos - sgn * (L.beamWebD * 0.5 + 0.012));
            knee.rotation.y = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            animGroup.add(knee);
        }
    }
    flangeGeo.dispose();
    webGeo.dispose();
    stiffGeo.dispose();
    spliceGeo.dispose();
    boltGeo.dispose();
    rubberStripGeo.dispose();
    signPlateGeo.dispose();
    ledMarkerGeo.dispose();
    kneeShape.dispose();

    // 2. Transverse Bearer Channels & Open Metal Bar Grating Deck
    const endChannelGeo = makeRoundedBox(0.064, 0.116, L.innerD, 0.004, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    for (const [ci, cx] of [-0.968, 0.968].entries()) {
        const ch = markNamedPart(makeMesh(`deck_end_channel_${ci + 1}`, endChannelGeo, matIron));
        ch.position.set(cx, L.deckY - 0.068, 0);
        animGroup.add(ch);
    }
    endChannelGeo.dispose();

    const midBearerGeo = makeRoundedBox(0.048, 0.102, L.innerD, 0.004, 1, smooth);
    for (const [mi, mx] of [-0.34, 0.34].entries()) {
        const mb = makeMesh(`deck_mid_bearer_${mi + 1}`, midBearerGeo, matIron);
        mb.position.set(mx, L.deckY - 0.072, 0);
        animGroup.add(mb);
    }
    midBearerGeo.dispose();

    const barCount = Math.max(7, Math.round(L.innerD / 0.11));
    const barSpanZ = L.innerD - 0.06;
    const bearingBarGeo = makeRoundedBox(L.spanW, 0.028, 0.014, 0.003, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    for (let i = 0; i < barCount; i++) {
        const u = barCount > 1 ? i / (barCount - 1) - 0.5 : 0;
        const bz = u * barSpanZ;
        const bar = makeMesh(`grating_bearing_bar_${i + 1}`, bearingBarGeo, matSteel);
        bar.position.set(0, L.deckY - 0.014, bz);
        animGroup.add(bar);
    }
    bearingBarGeo.dispose();

    const crossRodCount = 13;
    const crossRodGeo = makeRoundedBox(0.010, 0.014, L.innerD - 0.012, 0.002, 1, smooth);
    for (let i = 0; i < crossRodCount; i++) {
        const rx = -0.90 + (i / (crossRodCount - 1)) * 1.80;
        const rod = makeMesh(`grating_cross_rod_${i + 1}`, crossRodGeo, matIron);
        rod.position.set(rx, L.deckY - 0.018, 0);
        animGroup.add(rod);
    }
    crossRodGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046, 0.016, 0.052, 0.003, 1, smooth));
    for (const [xi, cx] of [-0.34, 0.34].entries()) {
        for (const [zi, cz] of [-barSpanZ * 0.38, barSpanZ * 0.38].entries()) {
            const clip = makeMesh(`grating_clamp_${xi + 1}_${zi + 1}`, clampGeo, matBrass);
            clip.position.set(cx, L.deckY - 0.004, cz);
            animGroup.add(clip);
        }
    }
    clampGeo.dispose();

    // 3. Under-Deck Diagonal Structural X-Bracing
    const braceY = 0.052;
    const braceZ = L.zBeam - 0.018;
    makeStrutBetween('under_xbrace_1', [-0.88, braceY, -braceZ], [0.88, braceY, braceZ], 0.015, matIron, { embed: 0.02, radialSeg: 8, parent: animGroup });
    makeStrutBetween('under_xbrace_2', [-0.88, braceY + 0.018, braceZ], [0.88, braceY + 0.018, -braceZ], 0.015, matIron, { embed: 0.02, radialSeg: 8, parent: animGroup });

    // 4. Modular Safety Handrails, Stanchions & Toe Kickplates
    const railSides = [];
    if (hasRearRail) railSides.push(-1);
    if (hasFrontRail) railSides.push(1);

    if (railSides.length > 0) {
        const kickGeo = makeRoundedBox(L.spanW, L.kickH, L.kickD, 0.004, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
        const topRailGeo = makeRoundedBox(L.spanW, 0.044, 0.044, 0.016, { segments: 2, smoothness: smooth, flatAxes: ['x'] });
        const midRailGeo = makeRoundedBox(L.spanW, 0.032, 0.032, 0.012, { segments: 2, smoothness: smooth, flatAxes: ['x'] });
        const postShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.032, 0.088, 0.006, 1, smooth));
        const postGeo = makeRoundedBox(0.038, L.railH - 0.02, 0.038, 0.014, 2, smooth);
        const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.052, 0.056, 0.008, 1, smooth));
        const railYTop = L.deckY + L.railH;
        const railYMid = L.deckY + L.railH * 0.52;

        for (const sgn of railSides) {
            const tag = sgn > 0 ? 'front' : 'rear';
            const zRail = sgn * (L.halfD - 0.034);
            const zKick = sgn * (L.halfD - 0.014);

            const kick = markNamedPart(makeMesh(`safety_kickplate_${tag}`, kickGeo, matPaint));
            kick.position.set(0, L.deckY + L.kickH * 0.5 + 0.004, zKick);
            animGroup.add(kick);

            const topRail = markNamedPart(makeMesh(`handrail_top_${tag}`, topRailGeo, matPaint));
            topRail.position.set(0, railYTop, zRail);
            animGroup.add(topRail);

            const midRail = makeMesh(`handrail_mid_${tag}`, midRailGeo, matPaint);
            midRail.position.set(0, railYMid, zRail);
            animGroup.add(midRail);

            for (const [pi, px] of [-0.82, 0.0, 0.82].entries()) {
                const shoe = makeMesh(`stanchion_shoe_${tag}_${pi + 1}`, postShoeGeo, matIron);
                shoe.position.set(px, L.deckY + 0.014, zRail);
                animGroup.add(shoe);

                const post = makeMesh(`stanchion_post_${tag}_${pi + 1}`, postGeo, matSteel);
                post.position.set(px, L.deckY + L.railH * 0.5, zRail);
                animGroup.add(post);

                const midCollar = makeMesh(`stanchion_collar_mid_${tag}_${pi + 1}`, collarGeo, matIron);
                midCollar.position.set(px, railYMid, zRail);
                animGroup.add(midCollar);

                const topCollar = makeMesh(`stanchion_collar_top_${tag}_${pi + 1}`, collarGeo, matIron);
                topCollar.position.set(px, railYTop, zRail);
                animGroup.add(topCollar);
            }
        }
        kickGeo.dispose();
        topRailGeo.dispose();
        midRailGeo.dispose();
        postShoeGeo.dispose();
        postGeo.dispose();
        collarGeo.dispose();
    }

    // 5. Under-Deck Utility Conduit Pipes, Junction Box & Caged Bulkhead Light
    if (hasUnderConduit) {
        const pipeGeo = new THREE.CylinderGeometry(L.rPipe, L.rPipe, L.spanW - 0.008, 10);
        pipeGeo.rotateZ(Math.PI * 0.5);
        const unionGeo = new THREE.CylinderGeometry(L.rPipe + 0.010, L.rPipe + 0.010, 0.044, 8);
        unionGeo.rotateZ(Math.PI * 0.5);
        const hangerGeo = makeRoundedBox(0.028, 0.072, 0.14, 0.004, 1, smooth);

        const zConduitBase = -L.zBeam + 0.15;
        const yConduit = 0.068;
        for (const [pi, dz] of [-0.036, 0.036].entries()) {
            const pipe = markNamedPart(makeMesh(`under_conduit_pipe_${pi + 1}`, pipeGeo, pi === 0 ? matBrass : matSteel));
            pipe.position.set(0, yConduit, zConduitBase + dz);
            animGroup.add(pipe);

            for (const [ui, ux] of [-0.74, 0.74].entries()) {
                const union = makeMesh(`conduit_union_${pi + 1}_${ui + 1}`, unionGeo, matIron);
                union.position.set(ux, yConduit, zConduitBase + dz);
                animGroup.add(union);
            }
        }
        for (const [hi, hx] of [-0.52, 0.52].entries()) {
            const hanger = makeMesh(`conduit_hanger_${hi + 1}`, hangerGeo, matIron);
            hanger.position.set(hx, yConduit + 0.042, zConduitBase);
            animGroup.add(hanger);
        }
        pipeGeo.dispose();
        unionGeo.dispose();
        hangerGeo.dispose();

        const jbox = markNamedPart(makeMesh('conduit_junction_box', makeRecessedPanel(0.22, 0.11, 0.12, 0.016, 0.022, 0.004), matIron));
        jbox.position.set(0.0, 0.088, zConduitBase + 0.08);
        animGroup.add(jbox);

        const lampBody = markNamedPart(makeMesh('under_bulkhead_lamp', makeRoundedBox(0.24, 0.054, 0.11, 0.012, 1, smooth), matIron));
        lampBody.position.set(0, 0.072, L.zBeam - 0.16);
        animGroup.add(lampBody);

        const lampCore = makeMesh('under_bulkhead_core', makeRoundedBox(0.18, 0.022, 0.064, 0.008, 1, smooth), matGlow, false);
        lampCore.position.set(0, 0.046, L.zBeam - 0.16);
        animGroup.add(lampCore);

        const lampLens = makeMesh('under_bulkhead_glass', makeRoundedBox(0.20, 0.032, 0.082, 0.010, 1, smooth), matGlass, false);
        lampLens.position.set(0, 0.042, L.zBeam - 0.16);
        animGroup.add(lampLens);
    }

    // 6. Standard Modular 2m Snap Sockets & Walkable Deck Socket
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('walkway_center', animGroup, [0, L.deckY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    // 7. Walkable Multi-Box Analytical Colliders
    addCollider({
        name: 'col_catwalk_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckY * 0.5, 0],
        halfExtents: [L.halfW, L.deckY * 0.5, L.halfD],
        layer: 'architecture'
    });
    if (hasRearRail) {
        addCollider({
            name: 'col_rail_rear',
            type: 'box',
            parentNode: animGroup,
            center: [0, L.deckY + L.railH * 0.5, -(L.halfD - 0.03)],
            halfExtents: [L.halfW, L.railH * 0.5, 0.04],
            layer: 'architecture'
        });
    }
    if (hasFrontRail) {
        addCollider({
            name: 'col_rail_front',
            type: 'box',
            parentNode: animGroup,
            center: [0, L.deckY + L.railH * 0.5, L.halfD - 0.03],
            halfExtents: [L.halfW, L.railH * 0.5, 0.04],
            layer: 'architecture'
        });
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