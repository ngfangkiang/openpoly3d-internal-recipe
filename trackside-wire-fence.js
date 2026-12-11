// Asset: trackside_wire_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'trackside_wire_fence',
    name: 'Trackside Wire Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'trackside_barrier', 'tiling_fence'],
    sceneTags: ['fence', 'wire', 'trackside', 'railway', 'racing', 'boundary', 'modular', 'industrial', 'safety'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'galvanized_rail', options: ['galvanized_rail', 'circuit_safety', 'weathered_timber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fenceHeight: { type: 'number', group: 'proportion', default: 1.8, min: 1.4, max: 2.4, step: 0.2 },
        wireRows: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'angled_outtrigger', options: ['angled_outtrigger', 'flat_rail', 'hazard_beacon'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Galvanized Rail Fence', values: { colorway: 'galvanized_rail', accentColor: '', fenceHeight: 1.8, wireRows: 5, topTrimStyle: 'angled_outtrigger', nightMode: false } },
        compact_min: { label: 'Low Timber Line', values: { colorway: 'weathered_timber', accentColor: '', fenceHeight: 1.4, wireRows: 3, topTrimStyle: 'flat_rail', nightMode: false } },
        grand_max: { label: 'Tall Circuit Catch Fence', values: { colorway: 'circuit_safety', accentColor: '#FF9E2C', fenceHeight: 2.4, wireRows: 7, topTrimStyle: 'angled_outtrigger', nightMode: false } },
        night_or_state: { label: 'Night Hazard Beacon', values: { colorway: 'circuit_safety', accentColor: '#FF9E2C', fenceHeight: 2.0, wireRows: 5, topTrimStyle: 'hazard_beacon', nightMode: true } },
        alt_silhouette: { label: 'High-Security Beacon', values: { colorway: 'galvanized_rail', accentColor: '#00E5FF', fenceHeight: 2.2, wireRows: 6, topTrimStyle: 'hazard_beacon', nightMode: false } }
    },
    relatedAssets: ['trackside_warning_sign', 'railway_crossing_gate', 'concrete_jersey_barrier', 'trackside_signal_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['galvanized_rail', 'circuit_safety', 'weathered_timber'], 'galvanized_rail');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fenceHeight = clamp(options.fenceHeight, 1.4, 2.4, 1.8);
    const wireRows = clampInt(options.wireRows, 3, 7, 5);
    const topTrimStyle = pick(options.topTrimStyle, ['angled_outtrigger', 'flat_rail', 'hazard_beacon'], 'angled_outtrigger');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, fenceHeight, wireRows, topTrimStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        galvanized_rail: { concrete: '#7D848E', post: '#58626E', wire: '#B8C4D0', hazard: '#D8A236', glow: '#FF9E2C', postRough: 0.44, postMetal: 0.46 },
        circuit_safety: { concrete: '#6A717B', post: '#3B424D', wire: '#C4CFD9', hazard: '#E04B3E', glow: '#FF9E2C', postRough: 0.40, postMetal: 0.42 },
        weathered_timber: { concrete: '#86827A', post: '#7A5434', wire: '#A6B0B9', hazard: '#D4A24C', glow: '#FF9E2C', postRough: 0.74, postMetal: 0.04 }
    };
    const pal = PALETTES[colorway] || PALETTES.galvanized_rail;
    const glowHex = resolveHex(accentColor, pal.glow);

    const outriggerH = topTrimStyle === 'angled_outtrigger' ? 0.34 : (topTrimStyle === 'hazard_beacon' ? 0.24 : 0.08);
    const L = strictLayout({
        spanW: 2.0,
        fenceH: fenceHeight,
        totalH: fenceHeight + outriggerH,
        curbH: 0.18,
        curbD: 0.26,
        mainPostX: 0.88,
        mainPostW: 0.11,
        mainPostD: 0.11,
        midPostW: 0.076,
        midPostD: 0.084,
        bottomRailY: 0.28,
        topWireY: fenceHeight - 0.12,
        wireThick: 0.016,
        stayThick: 0.012,
        signW: 0.42,
        signH: 0.24,
        signD: 0.020,
        signX: -0.44,
        signY: Math.min(fenceHeight - 0.34, Math.max(0.76, fenceHeight * 0.62)),
        signZ: 0.046,
        outriggerH,
        wireRows
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
    const matConcrete = makeMat('mat_fence_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.totalH]
    });
    const matPost = makeMat('mat_fence_post', colorway === 'weathered_timber' ? 'wood_natural' : 'primary_surface', {
        color: pal.post, roughness: pal.postRough, metalness: pal.postMetal,
        hdrMetalness: colorway === 'weathered_timber' ? 0.08 : 0.76,
        microTexture: true, microKind: colorway === 'weathered_timber' ? 'wood' : 'metal',
        weathering: roleProfile.weatheringPreset, aoYRange: [0, L.totalH]
    });
    const matWire = makeMat('mat_fence_wire', 'metal_hardware', {
        color: pal.wire, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matHazard = makeMat('mat_fence_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.46, metalness: 0.14, hdrMetalness: 0.24
    });
    const matEmissive = makeMat('mat_fence_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matGlass = makeMat('mat_fence_glass', 'glass_clear', {
        color: '#CFEAF8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });

    const matSignDecal = makeCanvasDecal('mat_fence_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F2C12E';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#232830';
        const stripeW = 24;
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx + stripeW, 0);
            ctx.lineTo(sx + stripeW - 22, 26);
            ctx.lineTo(sx - 22, 26);
            ctx.closePath();
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(sx, h - 26);
            ctx.lineTo(sx + stripeW, h - 26);
            ctx.lineTo(sx + stripeW - 22, h);
            ctx.lineTo(sx - 22, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#232830';
        ctx.fillRect(14, 32, w - 28, h - 64);
        ctx.fillStyle = '#F2C12E';
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAUTION', w * 0.5, h * 0.44, w - 44);
        ctx.fillStyle = '#EEF3F8';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('TRACKSIDE', w * 0.5, h * 0.68, w - 44);
    }, { width: 256, height: 160, roughness: 0.42, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.galvanized_rail;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fence_concrete) matByName.mat_fence_concrete.color.set(p.concrete);
        if (matByName.mat_fence_post) matByName.mat_fence_post.color.set(p.post);
        if (matByName.mat_fence_wire) matByName.mat_fence_wire.color.set(p.wire);
        if (matByName.mat_fence_hazard) matByName.mat_fence_hazard.color.set(p.hazard);
        if (matByName.mat_fence_emissive) {
            matByName.mat_fence_emissive.color.set(g);
            setDayEmissive(matByName.mat_fence_emissive, g, 0.22);
            setNightEmissive(matByName.mat_fence_emissive, g, 1.65);
        }
    });

    // 1. Primary: 2.000m Flat-X Concrete Ballast Curb & Drainage Recess
    const curbGeo = makeRoundedBox(L.spanW, L.curbH, L.curbD, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const curbMesh = markNamedPart(makeMesh('fence_curb_base', curbGeo, matConcrete));
    curbMesh.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(curbMesh);
    curbGeo.dispose();

    const drainRecessGeo = makeRecessedPanel(0.46, 0.095, 0.036, 0.026, 0.020, 0.006);
    const drainRecess = makeMesh('curb_drain_recess', drainRecessGeo, matConcrete);
    drainRecess.position.set(0.44, L.curbH * 0.48, L.curbD * 0.5 + 0.012);
    animGroup.add(drainRecess);
    drainRecessGeo.dispose();

    const stoneGeo = makeRoundedBox(0.14, 0.052, 0.078, 0.012, 1, 2.3);
    const stoneSpecs = [
        [-0.64, 0.026, 0.135, 0.08],
        [0.18, 0.026, -0.136, -0.12],
        [0.68, 0.026, 0.132, 0.14]
    ];
    for (let i = 0; i < stoneSpecs.length; i++) {
        const s = stoneSpecs[i];
        const st = makeMesh(`ballast_stone_${i + 1}`, stoneGeo, matConcrete);
        st.position.set(s[0] + (rand() - 0.5) * 0.03, s[1], s[2]);
        st.rotation.y = s[3] + (rand() - 0.5) * 0.18;
        animGroup.add(st);
    }
    stoneGeo.dispose();

    // 2. Primary: Main End Posts, Center Stiffener, Base Shoes & Caps (strictly |x| <= 0.995m)
    const postH = L.fenceH - (L.curbH - 0.02);
    const postCenterY = (L.curbH - 0.02) + postH * 0.5;
    const mainPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mainPostW, postH, L.mainPostD, 0.014, 1, smooth));
    const mainPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mainPostW + 0.048, 0.056, L.mainPostD + 0.048, 0.010, 1, 2.5));
    const mainCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mainPostW + 0.026, 0.042, L.mainPostD + 0.026, 0.010, { segments: 1, smoothness: 2.5, taper: 0.82 }));
    const boltGeo = new THREE.CylinderGeometry(0.010, 0.010, 0.022, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const px = sgn * L.mainPostX;
        const post = markNamedPart(makeMesh(`post_${tag}`, mainPostGeo, matPost));
        post.position.set(px, postCenterY, 0);
        animGroup.add(post);

        const plate = makeMesh(`post_base_plate_${tag}`, mainPlateGeo, matWire);
        plate.position.set(px, L.curbH + 0.018, 0);
        animGroup.add(plate);

        const cap = makeMesh(`post_cap_${tag}`, mainCapGeo, matHazard);
        cap.position.set(px, L.fenceH + 0.014, 0);
        animGroup.add(cap);

        const refTab = makeMesh(`reflector_tab_${tag}`, makeRoundedBox(0.062, 0.13, 0.018, 0.004, 1, 2.5), matEmissive);
        refTab.position.set(px, Math.min(L.fenceH - 0.24, 1.18), L.mainPostD * 0.5 + 0.006);
        animGroup.add(refTab);

        const b1 = makeMesh(`post_bolt_${tag}_1`, boltGeo, matWire);
        b1.position.set(px - 0.052, L.curbH + 0.052, 0.052);
        const b2 = makeMesh(`post_bolt_${tag}_2`, boltGeo, matWire);
        b2.position.set(px + 0.052, L.curbH + 0.052, -0.052);
        animGroup.add(b1, b2);
    }
    mainPostGeo.dispose();
    mainPlateGeo.dispose();
    mainCapGeo.dispose();
    boltGeo.dispose();

    const midPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.midPostW, postH, L.midPostD, 0.010, 1, smooth));
    const midPost = markNamedPart(makeMesh('post_center', midPostGeo, matPost));
    midPost.position.set(0, postCenterY, 0);
    animGroup.add(midPost);
    midPostGeo.dispose();

    const midPlate = makeMesh('post_base_plate_c', makeRoundedBox(L.midPostW + 0.044, 0.048, L.midPostD + 0.044, 0.008, 1, 2.5), matWire);
    midPlate.position.set(0, L.curbH + 0.016, 0);
    animGroup.add(midPlate);

    const midCap = makeMesh('post_cap_c', makeRoundedBox(L.midPostW + 0.022, 0.036, L.midPostD + 0.022, 0.008, { segments: 1, smoothness: 2.5, taper: 0.84 }), matHazard);
    midCap.position.set(0, L.fenceH + 0.012, 0);
    animGroup.add(midCap);

    // 3. Secondary: Bottom Rail, Horizontal Tension Wires (2.000m flat-X), Vertical Stays & Rear Braces
    const botRailGeo = makeRoundedBox(L.spanW, 0.036, 0.032, 0.006, { segments: 1, smoothness: 2.4, flatAxes: ['x'] });
    const botRail = markNamedPart(makeMesh('rail_bottom', botRailGeo, matWire));
    botRail.position.set(0, L.bottomRailY, 0);
    animGroup.add(botRail);
    botRailGeo.dispose();

    const wireGeo = makeRoundedBox(L.spanW, L.wireThick, L.wireThick, 0.004, { segments: 1, smoothness: 2.3, flatAxes: ['x'] });
    const wireYs = [];
    const wireStartY = L.bottomRailY + 0.16;
    const wireSpanY = Math.max(0.45, L.topWireY - wireStartY);
    for (let i = 0; i < L.wireRows; i++) {
        const frac = L.wireRows > 1 ? i / (L.wireRows - 1) : 0.5;
        const wy = wireStartY + frac * wireSpanY;
        wireYs.push(wy);
        const wire = makeMesh(`wire_strand_${i + 1}`, wireGeo, matWire);
        wire.position.set(0, wy, 0);
        animGroup.add(wire);
    }
    wireGeo.dispose();

    const stayH = (L.topWireY + 0.01) - (L.bottomRailY - 0.01);
    const stayGeo = makeRoundedBox(L.stayThick, stayH, L.stayThick, 0.003, 1, 2.3);
    const stayXs = [-0.58, -0.29, 0.29, 0.58];
    for (let i = 0; i < stayXs.length; i++) {
        const stay = makeMesh(`wire_stay_${i + 1}`, stayGeo, matWire);
        stay.position.set(stayXs[i], (L.bottomRailY - 0.01) + stayH * 0.5, 0.012);
        animGroup.add(stay);
    }
    stayGeo.dispose();

    // Rear-side diagonal cross braces for back-3/4 silhouette richness
    const braceTopY = L.fenceH * 0.74;
    makeStrutBetween('brace_diag_l', [-L.mainPostX + 0.02, braceTopY, -0.028], [0, L.bottomRailY, -0.028], 0.016, matPost, { embed: 0.02, parent: animGroup });
    makeStrutBetween('brace_diag_r', [L.mainPostX - 0.02, braceTopY, -0.028], [0, L.bottomRailY, -0.028], 0.016, matPost, { embed: 0.02, parent: animGroup });

    // 4. Secondary Structure Knob: Top Trim Style
    if (topTrimStyle === 'angled_outtrigger') {
        const armProfile = [[-0.024, 0], [0.024, 0], [0.022, L.outriggerH], [-0.022, L.outriggerH]];
        const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armProfile, 0.036, 0.005, { axis: 'x', cornerRadius: 0.006 }));
        const outXs = [-L.mainPostX, 0, L.mainPostX];
        const outTags = ['l', 'c', 'r'];
        for (let i = 0; i < outXs.length; i++) {
            const arm = markNamedPart(makeMesh(`outrigger_arm_${outTags[i]}`, armGeo, matPost));
            arm.position.set(outXs[i], L.fenceH + 0.01, 0);
            arm.rotation.x = 0.58;
            animGroup.add(arm);
        }
        armGeo.dispose();

        const catchWireGeo = makeRoundedBox(L.spanW, 0.014, 0.014, 0.003, { segments: 1, smoothness: 2.3, flatAxes: ['x'] });
        for (const [ci, frac] of [[1, 0.52], [2, 0.90]]) {
            const cw = makeMesh(`catch_wire_${ci}`, catchWireGeo, matWire);
            const dist = L.outriggerH * frac;
            cw.position.set(0, L.fenceH + 0.01 + Math.cos(0.58) * dist, Math.sin(0.58) * dist);
            animGroup.add(cw);
        }
        catchWireGeo.dispose();
    } else if (topTrimStyle === 'flat_rail') {
        const topRailGeo = makeRoundedBox(L.spanW, 0.048, 0.044, 0.010, { segments: 1, smoothness: 2.4, flatAxes: ['x'] });
        const topRail = markNamedPart(makeMesh('top_cap_rail', topRailGeo, matWire));
        topRail.position.set(0, L.fenceH + 0.044, 0);
        animGroup.add(topRail);
        topRailGeo.dispose();

        const saddleGeo = makeRoundedBox(0.072, 0.036, 0.064, 0.006, 1, 2.5);
        for (const [tag, px] of [['l', -L.mainPostX], ['c', 0], ['r', L.mainPostX]]) {
            const saddle = makeMesh(`top_clamp_${tag}`, saddleGeo, matHazard);
            saddle.position.set(px, L.fenceH + 0.044, 0);
            animGroup.add(saddle);
        }
        saddleGeo.dispose();
    } else {
        const topRailGeo = makeRoundedBox(L.spanW, 0.042, 0.038, 0.008, { segments: 1, smoothness: 2.4, flatAxes: ['x'] });
        const topRail = markNamedPart(makeMesh('top_cap_rail', topRailGeo, matWire));
        topRail.position.set(0, L.fenceH + 0.036, 0);
        animGroup.add(topRail);
        topRailGeo.dispose();

        const baseLathe = makeLatheProfile([[0, 0], [0.056, 0], [0.056, 0.045], [0.046, 0.055], [0, 0.055]], 12);
        const coreLathe = makeLatheProfile([[0, 0], [0.026, 0], [0.030, 0.04], [0.022, 0.09], [0, 0.105]], 10);
        const domeLathe = makeLatheProfile([[0, 0], [0.046, 0], [0.046, 0.08], [0.034, 0.125], [0, 0.14]], 12);
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const px = sgn * L.mainPostX;
            const bBase = markNamedPart(makeMesh(`beacon_base_${tag}`, baseLathe, matHazard));
            bBase.position.set(px, L.fenceH + 0.046, 0);
            const bCore = makeMesh(`beacon_core_${tag}`, coreLathe, matEmissive, false);
            bCore.position.set(px, L.fenceH + 0.095, 0);
            const bLens = makeMesh(`beacon_lens_${tag}`, domeLathe, matGlass, false);
            bLens.position.set(px, L.fenceH + 0.092, 0);
            animGroup.add(bBase, bCore, bLens);
        }
        baseLathe.dispose();
        coreLathe.dispose();
        domeLathe.dispose();
    }

    // 5. Tertiary: Chunky Tension Turnbuckles, Post Wire Clamps & Trackside Caution Sign
    const tbLathe = makeLatheProfile([[0, -0.065], [0.012, -0.065], [0.018, -0.042], [0.024, 0], [0.018, 0.042], [0.012, 0.065], [0, 0.065]], 8);
    tbLathe.rotateZ(Math.PI * 0.5);
    const midWireIdx = Math.floor(wireYs.length * 0.5);
    const tbY1 = wireYs[midWireIdx] || L.fenceH * 0.55;
    const tbY2 = wireYs[Math.max(0, midWireIdx - 1)] || L.fenceH * 0.42;
    const tb1 = makeMesh('turnbuckle_1', tbLathe, matHazard);
    tb1.position.set(0.44, tbY1, 0);
    const tb2 = makeMesh('turnbuckle_2', tbLathe, matHazard);
    tb2.position.set(-0.44, tbY2, 0);
    animGroup.add(tb1, tb2);
    tbLathe.dispose();

    const clampGeo = makeRoundedBox(0.132, 0.036, 0.046, 0.006, 1, 2.5);
    const clampYs = [wireYs[0], wireYs[wireYs.length - 1]];
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        for (let ci = 0; ci < clampYs.length; ci++) {
            const cl = makeMesh(`wire_clamp_${tag}_${ci + 1}`, clampGeo, matHazard);
            cl.position.set(sgn * L.mainPostX, clampYs[ci], 0);
            animGroup.add(cl);
        }
    }
    clampGeo.dispose();

    const signPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.006, 1, 2.5));
    const signPlate = markNamedPart(makeMesh('warning_sign_plate', signPlateGeo, matHazard));
    signPlate.position.set(L.signX, L.signY, L.signZ);
    animGroup.add(signPlate);
    signPlateGeo.dispose();

    const clipGeo = makeRoundedBox(0.032, 0.028, L.signZ + 0.012, 0.004, 1, 2.4);
    for (const [ci, cx] of [[1, L.signX - 0.14], [2, L.signX + 0.14]]) {
        const clip = makeMesh(`sign_clip_${ci}`, clipGeo, matWire);
        clip.position.set(cx, L.signY, L.signZ * 0.5);
        animGroup.add(clip);
    }
    clipGeo.dispose();

    mountSurfaceDecal('warning_sign_decal', signPlate, matSignDecal, [L.signW * 0.90, L.signH * 0.86], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 6. Standard Modular 2m Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });

    addAutoCollider(animGroup, { name: 'col_fence_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(curbMesh, { name: 'col_fence_curb', type: 'box', parentNode: animGroup, layer: 'architecture' });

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