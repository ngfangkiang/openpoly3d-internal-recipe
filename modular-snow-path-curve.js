// Asset: modular_snow_path_curve | Pack: city_pack | OpenPoly3D V1.0 Recipe
// 90-degree 6.0m modular winter snow path curve with sculpted snowbanks, stone curbing, timber fence, trail lantern & signage.

export const meta = {
    id: 'modular_snow_path_curve',
    name: 'Modular Snow Path Curve',
    pack: 'city_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'curve_90_deg'],
    sceneTags: ['snow', 'path', 'curve', 'winter', 'modular', 'road', 'alpine'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_snow', options: ['alpine_snow', 'glacier_ice', 'nordic_hearth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        snowbankHeight: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.34, step: 0.02 },
        pathWidth: { type: 'number', group: 'proportion', default: 2.6, min: 2.2, max: 3.0, step: 0.2 },
        paverCount: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 1 },
        hasFence: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Alpine Trail Curve', values: { colorway: 'alpine_snow', accentColor: '', snowbankHeight: 0.24, pathWidth: 2.6, paverCount: 7, hasFence: true, nightMode: false } },
        compact_min: { label: 'Open Low-Drift Bend', values: { colorway: 'alpine_snow', accentColor: '', snowbankHeight: 0.16, pathWidth: 2.2, paverCount: 5, hasFence: false, nightMode: false } },
        grand_max: { label: 'Deep Snow Guarded Bend', values: { colorway: 'nordic_hearth', accentColor: '', snowbankHeight: 0.34, pathWidth: 3.0, paverCount: 9, hasFence: true, nightMode: false } },
        night_or_state: { label: 'Glacier Lantern Night', values: { colorway: 'glacier_ice', accentColor: '#00E5FF', snowbankHeight: 0.26, pathWidth: 2.6, paverCount: 7, hasFence: true, nightMode: true } },
        alt_silhouette: { label: 'Bare Hearth Cobble', values: { colorway: 'nordic_hearth', accentColor: '#FF9E2C', snowbankHeight: 0.30, pathWidth: 2.4, paverCount: 6, hasFence: false, nightMode: false } }
    },
    relatedAssets: ['modular_snow_path_straight', 'modular_snow_path_t_junction', 'modular_snow_footbridge', 'winter_trail_signpost'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLoftSurface, makeRecessedPanel, makeSmoothBlob,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_snow', 'glacier_ice', 'nordic_hearth'], 'alpine_snow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const snowbankHeight = clamp(options.snowbankHeight, 0.16, 0.34, 0.24);
    const pathWidth = clamp(options.pathWidth, 2.2, 3.0, 2.6);
    const paverCount = clampInt(options.paverCount, 5, 9, 7);
    const hasFence = options.hasFence !== undefined ? Boolean(options.hasFence) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, snowbankHeight, pathWidth, paverCount, hasFence, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        alpine_snow: {
            snow: '#EEF5FB', path: '#C6D4E2', soil: '#565F6D', stone: '#7A828E',
            wood: '#8C5E38', iron: '#3A414A', brass: '#D4A24C', pine: '#2E6F40',
            glass: '#8FD3F4', glow: '#FF9E2C'
        },
        glacier_ice: {
            snow: '#E4F2FC', path: '#A6C8E0', soil: '#455364', stone: '#68798C',
            wood: '#6E5340', iron: '#353F4B', brass: '#B8C4D0', pine: '#285E54',
            glass: '#9BE3FF', glow: '#00E5FF'
        },
        nordic_hearth: {
            snow: '#F2F0EC', path: '#B9B0A4', soil: '#5A4D43', stone: '#7C756E',
            wood: '#6E4726', iron: '#383A40', brass: '#D4A24C', pine: '#35663C',
            glass: '#B8E0F5', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_snow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deckH = 0.20;
    const snowSheetH = 0.05;
    const pathSlabH = 0.055;
    const rCenter = 3.0;
    const rInner = rCenter - pathWidth * 0.5;
    const rOuter = rCenter + pathWidth * 0.5;

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        deckH,
        snowSheetH,
        snowBaseY: deckH + snowSheetH,
        pathSlabH,
        pathTopY: deckH + snowSheetH + 0.036,
        bankH: snowbankHeight,
        pathW: pathWidth,
        rCenter,
        rInner,
        rOuter,
        rCurbIn: rInner - 0.11,
        rCurbOut: rOuter + 0.11,
        rBankIn: rInner - 0.44,
        rBankOut: rOuter + 0.48,
        rFence: rOuter + 0.44,
        rLantern: rOuter + 0.58,
        paverCount,
        hasFence: hasFence ? 1 : 0,
        smoothness: roleProfile.smoothness || 2.4
    });

    const matSnow = makeMat('mat_snow_blanket', 'primary_surface', {
        color: pal.snow, roughness: 0.88, metalness: 0.02, aoMode: 'cool', weathering: 'subtle'
    });
    const matPath = makeMat('mat_path_packed_snow', 'secondary_trim', {
        color: pal.path, roughness: 0.78, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matSoil = makeMat('mat_frozen_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matStone = makeMat('mat_curb_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matWood = makeMat('mat_timber_fence', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microTexture: true, microKind: 'wood'
    });
    const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matPine = makeMat('mat_alpine_pine', 'cloth_accent', {
        color: pal.pine, roughness: 0.82, metalness: 0.02, aoMode: 'cool'
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.44, depthWrite: false
    });
    const matGlow = makeMat('mat_trail_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_trail_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#5E3D22';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#EEF5FB';
        ctx.beginPath();
        ctx.moveTo(w * 0.72, h * 0.28);
        ctx.lineTo(w * 0.88, h * 0.44);
        ctx.lineTo(w * 0.72, h * 0.60);
        ctx.lineTo(w * 0.72, h * 0.50);
        ctx.lineTo(w * 0.56, h * 0.50);
        ctx.lineTo(w * 0.56, h * 0.38);
        ctx.lineTo(w * 0.72, h * 0.38);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('ALPINE', 42, h * 0.36, w * 0.48);
        ctx.font = 'bold 42px sans-serif';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('PASS 0.5K', 42, h * 0.68, w * 0.80);
    }, { width: 512, height: 256, roughness: 0.70, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_snow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_snow_blanket) matByName.mat_snow_blanket.color.set(p.snow);
        if (matByName.mat_path_packed_snow) matByName.mat_path_packed_snow.color.set(p.path);
        if (matByName.mat_frozen_soil) matByName.mat_frozen_soil.color.set(p.soil);
        if (matByName.mat_curb_stone) matByName.mat_curb_stone.color.set(p.stone);
        if (matByName.mat_timber_fence) matByName.mat_timber_fence.color.set(p.wood);
        if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
        if (matByName.mat_lantern_brass) matByName.mat_lantern_brass.color.set(p.brass);
        if (matByName.mat_alpine_pine) matByName.mat_alpine_pine.color.set(p.pine);
        if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
        if (matByName.mat_trail_glow) {
            matByName.mat_trail_glow.color.set(g);
            setDayEmissive(matByName.mat_trail_glow, g, 0.25);
            setNightEmissive(matByName.mat_trail_glow, g, 1.55);
        }
    });

    const evalArcPt = (u, r, y) => {
        const ang = Math.PI - u * (Math.PI * 0.5);
        return [L.halfSnap + r * Math.cos(ang), y, -L.halfSnap + r * Math.sin(ang)];
    };
    const evalArcYaw = (u) => {
        const ang = Math.PI - u * (Math.PI * 0.5);
        return Math.atan2(Math.sin(ang), -Math.cos(ang));
    };

    // 1. Primary 6.0m x 6.0m Frozen Earth Sub-Base & Flush Snow Blanket
    const baseSlab = markNamedPart(makeMesh(
        'snow_subbase_slab',
        makeRoundedBox(L.snap, L.deckH, L.snap, 0.015, { segments: 1, smoothness: 2.6, flatAxes: ['x', 'z'] }),
        matSoil
    ));
    baseSlab.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(baseSlab);

    const snowSheet = markNamedPart(makeMesh(
        'snow_ground_sheet',
        makeRoundedBox(L.snap, L.snowSheetH, L.snap, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] }),
        matSnow
    ));
    snowSheet.position.set(0, L.deckH + L.snowSheetH * 0.5, 0);
    animGroup.add(snowSheet);

    // 2. Curved Packed-Snow Path Bed (Exact 90-deg Arc from [0, -3] to [+3, 0])
    const arcSamples = 18;
    const pathCenterPts = [];
    for (let i = 0; i <= arcSamples; i++) {
        pathCenterPts.push(evalArcPt(i / arcSamples, L.rCenter, L.snowBaseY));
    }
    const halfPathW = L.pathW * 0.5;
    const pathProfile = [
        [-0.018, -halfPathW],
        [0.022, -halfPathW],
        [0.036, -(halfPathW - 0.14)],
        [0.036, (halfPathW - 0.14)],
        [0.022, halfPathW],
        [-0.018, halfPathW]
    ];
    const pathBedGeo = makeLoftSurface(
        pathCenterPts,
        [{ t: 0, profile: pathProfile }, { t: 1, profile: pathProfile }],
        { tubularSeg: 20, normalHint: [0, 1, 0], smoothCapNormals: false }
    );
    const pathBed = markNamedPart(makeMesh('snow_path_bed', pathBedGeo, matPath));
    animGroup.add(pathBed);

    // 3. Sculpted Inner & Outer Curved Snowbank Berms
    const innerBankPts = [];
    const outerBankPts = [];
    for (let i = 0; i <= arcSamples; i++) {
        const u = i / arcSamples;
        innerBankPts.push(evalArcPt(u, L.rBankIn, L.snowBaseY - 0.015));
        outerBankPts.push(evalArcPt(u, L.rBankOut, L.snowBaseY - 0.015));
    }
    const innerBermProfile = [
        [0.0, -0.36], [L.bankH * 0.62, -0.32], [L.bankH * 0.94, -0.10],
        [L.bankH * 0.86, 0.14], [L.bankH * 0.42, 0.30], [0.0, 0.34]
    ];
    const outerBermProfile = [
        [0.0, -0.36], [L.bankH * 0.48, -0.30], [L.bankH * 0.96, -0.06],
        [L.bankH * 1.04, 0.22], [L.bankH * 0.66, 0.42], [0.0, 0.48]
    ];
    const innerBank = markNamedPart(makeMesh(
        'snowbank_berm_inner',
        makeLoftSurface(innerBankPts, [{ t: 0, profile: innerBermProfile }, { t: 1, profile: innerBermProfile }], { tubularSeg: 16, normalHint: [0, 1, 0] }),
        matSnow
    ));
    animGroup.add(innerBank);

    const outerBank = markNamedPart(makeMesh(
        'snowbank_berm_outer',
        makeLoftSurface(outerBankPts, [{ t: 0, profile: outerBermProfile }, { t: 1, profile: outerBermProfile }], { tubularSeg: 20, normalHint: [0, 1, 0] }),
        matSnow
    ));
    animGroup.add(outerBank);

    // Corner Snowdrifts (Strictly Inside [-2.85, +2.85] Footprint)
    const driftSpecs = [
        { name: 'snowdrift_outer_main', pos: [-1.72, L.snowBaseY - 0.02, 1.68], r: 1.05, sx: 1.10, sy: 0.44, sz: 1.04, seed: 11 },
        { name: 'snowdrift_outer_west', pos: [-2.18, L.snowBaseY - 0.02, 0.15], r: 0.62, sx: 0.95, sy: 0.36, sz: 1.20, seed: 23 },
        { name: 'snowdrift_outer_south', pos: [-0.22, L.snowBaseY - 0.02, 2.22], r: 0.64, sx: 1.22, sy: 0.38, sz: 0.92, seed: 37 },
        { name: 'snowdrift_inner_corner', pos: [2.35, L.snowBaseY - 0.02, -2.35], r: 0.56, sx: 0.95, sy: 0.40, sz: 0.95, seed: 51 }
    ];
    for (const d of driftSpecs) {
        const drift = makeMesh(d.name, makeSmoothBlob(d.r, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.2, scaleX: d.sx, scaleY: d.sy, scaleZ: d.sz, seed: d.seed }), matSnow);
        drift.position.set(d.pos[0], d.pos[1] + d.r * d.sy * 0.42, d.pos[2]);
        animGroup.add(drift);
    }

    // 4. Segmented Beveled Granite Curbing Along Both Curve Arcs
    const innerCurbCount = 7;
    const innerCurbLen = ((Math.PI * 0.5 * L.rCurbIn) / innerCurbCount) * 0.90;
    const innerCurbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, L.bankH * 0.62 + 0.06, innerCurbLen, 0.022, 1, L.smoothness));
    for (let i = 0; i < innerCurbCount; i++) {
        const u = (i + 0.5) / innerCurbCount;
        const pt = evalArcPt(u, L.rCurbIn, L.snowBaseY + L.bankH * 0.31 - 0.01);
        const curb = makeMesh(`path_curb_inner_${i + 1}`, innerCurbGeo, matStone);
        curb.position.set(pt[0], pt[1], pt[2]);
        curb.rotation.set((rand() - 0.5) * 0.03, evalArcYaw(u), (rand() - 0.5) * 0.03);
        animGroup.add(curb);
    }
    innerCurbGeo.dispose();

    const outerCurbCount = 11;
    const outerCurbLen = ((Math.PI * 0.5 * L.rCurbOut) / outerCurbCount) * 0.90;
    const outerCurbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, L.bankH * 0.68 + 0.06, outerCurbLen, 0.024, 1, L.smoothness));
    for (let i = 0; i < outerCurbCount; i++) {
        const u = (i + 0.5) / outerCurbCount;
        const pt = evalArcPt(u, L.rCurbOut, L.snowBaseY + L.bankH * 0.34 - 0.01);
        const curb = makeMesh(`path_curb_outer_${i + 1}`, outerCurbGeo, matStone);
        curb.position.set(pt[0], pt[1], pt[2]);
        curb.rotation.set((rand() - 0.5) * 0.03, evalArcYaw(u), (rand() - 0.5) * 0.03);
        animGroup.add(curb);
    }
    outerCurbGeo.dispose();

    // 5. Raised Cobble Stepping Stones Along Curved Centerline (Solid >= 0.020m Proud, No polygonOffset)
    const paverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.74, 0.044, 0.42, 0.018, 1, 2.5));
    for (let i = 0; i < L.paverCount; i++) {
        const u = (i + 0.5) / L.paverCount;
        const latOff = ((i % 2 === 0 ? 1 : -1) * 0.24) + (rand() - 0.5) * 0.12;
        const pt = evalArcPt(u, L.rCenter + latOff, L.pathTopY - 0.002);
        const paver = makeMesh(`path_stepping_stone_${i + 1}`, paverGeo, matStone);
        paver.position.set(pt[0], pt[1], pt[2]);
        paver.rotation.set(0, evalArcYaw(u) + (rand() - 0.5) * 0.16, 0);
        animGroup.add(paver);
    }
    paverGeo.dispose();

    // 6. Recessed Meltwater Culvert Drain & Glowing Trail Reflector Studs
    const drainPt = evalArcPt(0.50, L.rInner + 0.22, L.pathTopY - 0.018);
    const drain = markNamedPart(makeMesh(
        'path_meltwater_drain',
        makeRecessedPanel(0.38, 0.05, 0.52, 0.045, 0.036, 0.006, { upAxis: '+y' }),
        matIron
    ));
    drain.position.set(drainPt[0], drainPt[1], drainPt[2]);
    drain.rotation.y = evalArcYaw(0.50);
    animGroup.add(drain);

    const studBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.028, 0.11, 0.008, 1, 2.5));
    const studGlowGeo = makeRoundedBox(0.07, 0.024, 0.07, 0.006, 1, 2.6);
    for (const [idx, u] of [0.18, 0.50, 0.82].entries()) {
        for (const [sideTag, rad] of [['in', L.rInner + 0.08], ['out', L.rOuter - 0.08]]) {
            const p = evalArcPt(u, rad, L.pathTopY + 0.006);
            const yaw = evalArcYaw(u);
            const base = makeMesh(`trail_stud_base_${sideTag}_${idx + 1}`, studBaseGeo, matBrass);
            base.position.set(p[0], p[1], p[2]);
            base.rotation.y = yaw;
            animGroup.add(base);

            const glow = makeMesh(`trail_stud_glow_${sideTag}_${idx + 1}`, studGlowGeo, matGlow, false);
            glow.position.set(p[0], p[1] + 0.016, p[2]);
            glow.rotation.y = yaw;
            animGroup.add(glow);
        }
    }
    studBaseGeo.dispose();
    studGlowGeo.dispose();

    // 7. Timber Guard Fence Along Outer Snowbank (Structure Knob)
    if (hasFence) {
        const postCount = 5;
        const postH = 0.86;
        const postBaseY = L.snowBaseY + L.bankH * 0.55 - 0.06;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, postH, 0.14, 0.016, 1, 2.5));
        const capGeo = makeSmoothBlob(0.095, { wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.0, scaleX: 1.08, scaleY: 0.52, scaleZ: 1.08, seed: 7 });
        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165, 0.055, 0.165, 0.008, 1, 2.6));
        const postTops = [];
        const postMids = [];

        for (let i = 0; i < postCount; i++) {
            const u = 0.08 + (i / (postCount - 1)) * 0.84;
            const pt = evalArcPt(u, L.rFence, postBaseY + postH * 0.5);
            const yaw = evalArcYaw(u);

            const post = markNamedPart(makeMesh(`fence_post_${i + 1}`, postGeo, matWood));
            post.position.set(pt[0], pt[1], pt[2]);
            post.rotation.set((rand() - 0.5) * 0.04, yaw, (rand() - 0.5) * 0.04);
            animGroup.add(post);

            const cap = makeMesh(`fence_post_snowcap_${i + 1}`, capGeo, matSnow);
            cap.position.set(pt[0], postBaseY + postH + 0.018, pt[2]);
            animGroup.add(cap);

            const band = makeMesh(`fence_iron_band_${i + 1}`, bandGeo, matIron);
            band.position.set(pt[0], postBaseY + postH * 0.72, pt[2]);
            band.rotation.y = yaw;
            animGroup.add(band);

            postTops.push([pt[0], postBaseY + postH * 0.72, pt[2]]);
            postMids.push([pt[0], postBaseY + postH * 0.38, pt[2]]);
        }
        postGeo.dispose();
        capGeo.dispose();
        bandGeo.dispose();

        for (let i = 0; i < postCount - 1; i++) {
            makeStrutBetween(`fence_rail_upper_${i + 1}`, postTops[i], postTops[i + 1], 0.038, matWood, { embed: 0.03, radialSeg: 8, parent: animGroup });
            makeStrutBetween(`fence_rail_lower_${i + 1}`, postMids[i], postMids[i + 1], 0.034, matWood, { embed: 0.03, radialSeg: 8, parent: animGroup });
        }
    }

    // 8. Hero Trail Lantern Post & 512px Signboard (Asymmetric Outer-Curve Landmark)
    const lanternU = 0.42;
    const lpBaseY = L.snowBaseY + L.bankH * 0.55 - 0.04;
    const lpPt = evalArcPt(lanternU, L.rLantern, lpBaseY);
    const lpYaw = evalArcYaw(lanternU);
    const lanternGroup = markNamedPart(K.makeGroup('trail_lantern_assembly'));
    lanternGroup.position.set(lpPt[0], lpPt[1], lpPt[2]);
    lanternGroup.rotation.y = lpYaw;
    animGroup.add(lanternGroup);

    const lpPlinth = makeMesh('lantern_stone_plinth', bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.24, 0.36, 0.026, 1, 2.5)), matStone);
    lpPlinth.position.set(0, 0.10, 0);
    lanternGroup.add(lpPlinth);

    const lpPostH = 1.92;
    const lpPost = makeMesh('lantern_timber_post', bakeConvexEdgeHighlight(makeRoundedBox(0.15, lpPostH, 0.15, 0.018, 1, 2.5)), matWood);
    lpPost.position.set(0, 0.18 + lpPostH * 0.5, 0);
    lanternGroup.add(lpPost);

    const lpPostCap = makeMesh('lantern_post_snowcap', makeSmoothBlob(0.11, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.1, scaleY: 0.55, scaleZ: 1.1, seed: 88 }), matSnow);
    lpPostCap.position.set(0, 0.18 + lpPostH + 0.02, 0);
    lanternGroup.add(lpPostCap);

    // Bracket arm pointing inward toward the path (-X in local lanternGroup frame)
    makeStrutBetween('lantern_bracket_arm', [0, 1.88, 0], [-0.52, 1.88, 0], 0.028, matIron, { embed: 0.03, radialSeg: 8, parent: lanternGroup });
    makeStrutBetween('lantern_bracket_brace', [0, 1.54, 0], [-0.38, 1.88, 0], 0.022, matIron, { embed: 0.03, radialSeg: 8, parent: lanternGroup });

    const lanX = -0.46;
    const lanTopY = 1.84;
    const lanRoof = makeMesh('lantern_brass_hood', makeLatheProfile([[0, 0.16], [0.05, 0.13], [0.16, 0.02], [0.19, 0.0], [0, 0.0]], 8), matBrass);
    lanRoof.position.set(lanX, lanTopY - 0.16, 0);
    lanternGroup.add(lanRoof);

    const lanGlass = makeMesh('lantern_glass_housing', makeRoundedBox(0.22, 0.28, 0.22, 0.02, 1, 2.4), matGlass, false);
    lanGlass.position.set(lanX, lanTopY - 0.30, 0);
    lanternGroup.add(lanGlass);

    const lanCore = makeMesh('lantern_glow_core', makeSmoothBlob(0.072, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.85, scaleY: 1.25, scaleZ: 0.85, seed: 9 }), matGlow, false);
    lanCore.position.set(lanX, lanTopY - 0.30, 0);
    lanternGroup.add(lanCore);

    const lanFoot = makeMesh('lantern_brass_base', makeLatheProfile([[0, 0.0], [0.14, 0.0], [0.12, 0.06], [0, 0.06]], 8), matBrass);
    lanFoot.position.set(lanX, lanTopY - 0.49, 0);
    lanternGroup.add(lanFoot);

    // Trail Signboard + 512px Canvas Decal
    const signBoard = markNamedPart(makeMesh('trail_sign_board', bakeConvexEdgeHighlight(makeRoundedBox(0.68, 0.34, 0.055, 0.010, 1, 2.6)), matWood));
    signBoard.position.set(-0.26, 1.24, 0.095);
    lanternGroup.add(signBoard);
    mountSurfaceDecal('trail_sign_decal', signBoard, matSignDecal, [0.60, 0.28], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: lanternGroup });

    // 9. Tertiary Winter Scatter: Faceted Snow-Capped Boulders & Dwarf Alpine Pines
    const rockSpecs = [
        { name: 'boulder_outer_lg', pos: [-2.12, L.snowBaseY + 0.14, 2.02], r: 0.44, sx: 1.15, sy: 0.78, sz: 1.02, seed: 101 },
        { name: 'boulder_outer_sm', pos: [-1.42, L.snowBaseY + 0.08, 2.38], r: 0.28, sx: 1.08, sy: 0.72, sz: 0.96, seed: 109 },
        { name: 'boulder_inner_corner', pos: [2.42, L.snowBaseY + 0.10, -2.42], r: 0.30, sx: 1.05, sy: 0.76, sz: 1.05, seed: 127 }
    ];
    for (const rk of rockSpecs) {
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rk.r, { wSeg: 7, hSeg: 6, amp: 0.22, freq: 2.5, scaleX: rk.sx, scaleY: rk.sy, scaleZ: rk.sz, seed: rk.seed })));
        const rock = makeMesh(rk.name, rockGeo, matStone);
        rock.position.set(rk.pos[0], rk.pos[1], rk.pos[2]);
        animGroup.add(rock);

        const snowCap = makeMesh(`${rk.name}_snow`, makeSmoothBlob(rk.r * 0.78, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: rk.sx * 0.96, scaleY: 0.36, scaleZ: rk.sz * 0.96, seed: rk.seed + 5 }), matSnow);
        snowCap.position.set(rk.pos[0], rk.pos[1] + rk.r * rk.sy * 0.56, rk.pos[2]);
        animGroup.add(snowCap);
    }

    const pineSpecs = [
        { name: 'alpine_pine_hero', pos: [-2.18, L.snowBaseY + 0.08, 1.18], h: 1.48, r: 0.48 },
        { name: 'alpine_pine_sapling', pos: [-1.18, L.snowBaseY + 0.08, 2.18], h: 1.05, r: 0.36 }
    ];
    for (const pn of pineSpecs) {
        const trunk = makeMesh(`${pn.name}_trunk`, makeLatheProfile([[0, 0], [pn.r * 0.22, 0], [pn.r * 0.14, pn.h * 0.38], [0, pn.h * 0.38]], 8), matWood);
        trunk.position.set(pn.pos[0], pn.pos[1], pn.pos[2]);
        animGroup.add(trunk);

        for (let t = 0; t < 3; t++) {
            const tierR = pn.r * (1.0 - t * 0.24);
            const tierH = pn.h * (0.36 - t * 0.04);
            const tierY = pn.pos[1] + pn.h * (0.24 + t * 0.23);
            const tier = makeMesh(`${pn.name}_tier_${t + 1}`, makeLatheProfile([[0, 0], [tierR, 0], [tierR * 0.88, tierH * 0.18], [0, tierH]], 9), matPine);
            tier.position.set(pn.pos[0], tierY, pn.pos[2]);
            animGroup.add(tier);

            const tipSnow = makeMesh(`${pn.name}_snow_${t + 1}`, makeLatheProfile([[0, tierH * 0.45], [tierR * 0.54, tierH * 0.45], [tierR * 0.38, tierH * 0.68], [0, tierH + 0.03]], 9), matSnow);
            tipSnow.position.set(pn.pos[0], tierY, pn.pos[2]);
            animGroup.add(tipSnow);
        }
    }

    // 10. Modular Curve-Tangent Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.pathTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [L.halfSnap, L.pathTopY, 0], [0, Math.PI * 0.5, 0], { accepts: ['road_port'] });

    addAutoCollider([baseSlab, snowSheet, pathBed], { name: 'col_snow_path_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([outerBank, lanternGroup], { name: 'col_outer_snowbank', type: 'box', parentNode: animGroup, layer: 'terrain' });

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