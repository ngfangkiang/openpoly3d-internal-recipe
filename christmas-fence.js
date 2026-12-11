// Asset: christmas_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2.0m grid-locked festive winter picket fence with snow-draped posts, swagged pine garland, bows, bells, and warm lanterns.

export const meta = {
    id: 'christmas_fence',
    name: 'Christmas Festive Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'festive_barrier', 'tiling_fence'],
    sceneTags: ['christmas', 'holiday', 'fence', 'winter', 'snow', 'modular', 'garland', 'festive'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_yuletide', options: ['classic_yuletide', 'nordic_frost', 'candy_cane_village'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fenceHeight: { type: 'number', group: 'proportion', default: 1.25, min: 1.0, max: 1.5, step: 0.05 },
        picketCount: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 2 },
        hasGarlandAndLights: { type: 'boolean', group: 'structure', default: true },
        hasPostLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Classic Yuletide Fence',
            values: { colorway: 'classic_yuletide', accentColor: '', fenceHeight: 1.25, picketCount: 7, hasGarlandAndLights: true, hasPostLanterns: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Snowy Bare Fence',
            values: { colorway: 'nordic_frost', accentColor: '', fenceHeight: 1.0, picketCount: 5, hasGarlandAndLights: false, hasPostLanterns: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Festive Estate Fence',
            values: { colorway: 'classic_yuletide', accentColor: '#FFD166', fenceHeight: 1.5, picketCount: 9, hasGarlandAndLights: true, hasPostLanterns: true, nightMode: false }
        },
        night_or_state: {
            label: 'Yuletide Lantern Night',
            values: { colorway: 'classic_yuletide', accentColor: '#FF9E2C', fenceHeight: 1.35, picketCount: 7, hasGarlandAndLights: true, hasPostLanterns: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Candy Cane Village Fence',
            values: { colorway: 'candy_cane_village', accentColor: '#FF3B6B', fenceHeight: 1.2, picketCount: 9, hasGarlandAndLights: true, hasPostLanterns: false, nightMode: false }
        }
    },
    relatedAssets: ['christmas_arch_gate', 'holiday_lamp_post', 'snowy_pine_tree', 'festive_gift_sled'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_yuletide', 'nordic_frost', 'candy_cane_village'], 'classic_yuletide');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fenceHeight = clamp(options.fenceHeight, 1.0, 1.5, 1.25);
    const picketCount = clampInt(options.picketCount, 5, 9, 7);
    const hasGarlandAndLights = options.hasGarlandAndLights !== undefined ? Boolean(options.hasGarlandAndLights) : true;
    const hasPostLanterns = options.hasPostLanterns !== undefined ? Boolean(options.hasPostLanterns) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, fenceHeight, picketCount, hasGarlandAndLights, hasPostLanterns, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_yuletide: {
            wood: '#A6413C',
            trim: '#F2E7D5',
            stone: '#7A8390',
            snow: '#EEF5FB',
            pine: '#275E38',
            ribbon: '#C92A3E',
            iron: '#2E343D',
            brass: '#D9A74A',
            glow: '#FFAE42'
        },
        nordic_frost: {
            wood: '#E8EEF2',
            trim: '#5A768C',
            stone: '#737D8A',
            snow: '#F2F8FD',
            pine: '#2E6952',
            ribbon: '#B8334A',
            iron: '#323B46',
            brass: '#D4B06A',
            glow: '#FFD479'
        },
        candy_cane_village: {
            wood: '#F7EFE6',
            trim: '#C93444',
            stone: '#8B7D76',
            snow: '#F4F9FD',
            pine: '#2D7043',
            ribbon: '#D92B4B',
            iron: '#3B363C',
            brass: '#E0AE4C',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_yuletide;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        spanW: 2.0,
        plinthH: 0.14,
        plinthD: 0.22,
        postX: 0.89,
        postW: 0.15,
        postD: 0.15,
        postH: fenceHeight,
        capH: 0.065,
        railD: 0.052,
        railH: 0.072,
        railZ: -0.014,
        railBotY: 0.32,
        railTopY: fenceHeight - 0.30,
        picketW: 0.095,
        picketD: 0.036,
        picketZ: 0.022,
        picketBotY: 0.17,
        picketTopY: fenceHeight - 0.08,
        picketCount,
        lanternH: 0.28,
        totalH: fenceHeight + (hasPostLanterns ? 0.38 : 0.16)
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
    const matStone = makeMat('mat_fence_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.totalH]
    });
    const matSnow = makeMat('mat_fence_snow', 'stone_mineral', {
        color: pal.snow, roughness: 0.84, metalness: 0.02, aoMode: 'cool', aoYRange: [0, L.totalH]
    });
    const matWood = makeMat('mat_fence_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.02, aoYRange: [0, L.totalH]
    });
    const matTrim = makeMat('mat_fence_trim', 'wood_natural', {
        color: pal.trim, roughness: 0.72, metalness: 0.03, aoYRange: [0, L.totalH]
    });
    const matPine = makeMat('mat_fence_pine', 'primary_surface', {
        color: pal.pine, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'bark'
    });
    const matRibbon = makeMat('mat_fence_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.54, metalness: 0.04, microTexture: true, microKind: 'cloth_fold'
    });
    const matIron = makeMat('mat_fence_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_fence_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_fence_glass', 'glass_clear', {
        color: '#FFF4DC', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.38, depthWrite: false
    });
    const matGlow = makeMat('mat_fence_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matMedallionDecal = makeCanvasDecal('mat_fence_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#244F34';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E5B85B';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#F6F9FC';
        ctx.lineWidth = w * 0.032;
        ctx.lineCap = 'round';
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3;
            const x1 = cx + Math.cos(ang) * rad * 0.62;
            const y1 = cy + Math.sin(ang) * rad * 0.62;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(x1, y1);
            ctx.stroke();
            const bx = cx + Math.cos(ang) * rad * 0.38;
            const by = cy + Math.sin(ang) * rad * 0.38;
            for (const sgn of [-1, 1]) {
                const a2 = ang + sgn * 0.62;
                ctx.beginPath();
                ctx.moveTo(bx, by);
                ctx.lineTo(bx + Math.cos(a2) * rad * 0.18, by + Math.sin(a2) * rad * 0.18);
                ctx.stroke();
            }
        }
        ctx.fillStyle = '#D92B4B';
        for (const [dx, dy] of [[-0.08, 0.04], [0.08, 0.04], [0, -0.07]]) {
            ctx.beginPath();
            ctx.arc(cx + dx * w, cy + dy * h, w * 0.055, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_yuletide;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fence_wood) matByName.mat_fence_wood.color.set(p.wood);
        if (matByName.mat_fence_trim) matByName.mat_fence_trim.color.set(p.trim);
        if (matByName.mat_fence_stone) matByName.mat_fence_stone.color.set(p.stone);
        if (matByName.mat_fence_snow) matByName.mat_fence_snow.color.set(p.snow);
        if (matByName.mat_fence_pine) matByName.mat_fence_pine.color.set(p.pine);
        if (matByName.mat_fence_ribbon) matByName.mat_fence_ribbon.color.set(p.ribbon);
        if (matByName.mat_fence_iron) matByName.mat_fence_iron.color.set(p.iron);
        if (matByName.mat_fence_brass) matByName.mat_fence_brass.color.set(p.brass);
        if (matByName.mat_fence_glow) {
            matByName.mat_fence_glow.color.set(g);
            setDayEmissive(matByName.mat_fence_glow, g, 0.28);
            setNightEmissive(matByName.mat_fence_glow, g, 1.65);
        }
    });

    // 1. Seamless 2.000m Stone Curb Plinth & Snow Drift
    const plinthCurb = markNamedPart(makeMesh(
        'fence_plinth_curb',
        makeRoundedBox(L.spanW, L.plinthH, L.plinthD, 0.016, { segments: 2, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    plinthCurb.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthCurb);

    const plinthSnow = markNamedPart(makeMesh(
        'fence_plinth_snow',
        makeRoundedBox(L.spanW - 0.012, 0.042, L.plinthD - 0.018, 0.018, 2, 2.2),
        matSnow
    ));
    plinthSnow.position.set(0, L.plinthH + 0.012, 0.004);
    animGroup.add(plinthSnow);

    // 2. Seamless 2.000m Horizontal Rails (Flat X Mating Ends)
    const railGeo = makeRoundedBox(L.spanW, L.railH, L.railD, 0.010, { segments: 2, smoothness: smooth, flatAxes: ['x'] });
    const railBottom = markNamedPart(makeMesh('fence_rail_bottom', railGeo, matTrim));
    railBottom.position.set(0, L.railBotY, L.railZ);
    const railTop = markNamedPart(makeMesh('fence_rail_top', railGeo, matTrim));
    railTop.position.set(0, L.railTopY, L.railZ);
    animGroup.add(railBottom, railTop);
    railGeo.dispose();

    // 3. Corner End Posts (Inset Strictly Within |x| <= 0.992m), Collars, Caps, Snow & Finials/Lanterns
    const postBodyH = L.postH - L.plinthH + 0.02;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postBodyH, L.postD, 0.018, 2, smooth));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.044, 0.09, L.postD + 0.044, 0.014, 2, smooth));
    const capBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.048, L.capH, L.postD + 0.048, 0.014, 2, smooth));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.056, 0.024, 0.006, 1, 2.6));
    const boltGeo = new THREE.SphereGeometry(0.012, 8, 6);

    const finialGeo = makeLatheProfile([
        [0, 0], [0.046, 0], [0.052, 0.018], [0.032, 0.036],
        [0.044, 0.068], [0.038, 0.102], [0.018, 0.128], [0, 0.142]
    ], 14);

    const lanternBaseGeo = makeLatheProfile([
        [0, 0], [0.064, 0], [0.058, 0.024], [0.038, 0.042], [0.052, 0.058], [0, 0.058]
    ], 12);
    const lanternRoofGeo = makeLatheProfile([
        [0, 0], [0.088, 0], [0.072, 0.026], [0.042, 0.064], [0.022, 0.086], [0, 0.095]
    ], 12);
    const lanternGlassGeo = makeRoundedBox(0.096, 0.135, 0.096, 0.012, 2, 2.5);
    const lanternCandleGeo = makeLatheProfile([
        [0, 0], [0.022, 0], [0.022, 0.052], [0.014, 0.064], [0.016, 0.082], [0, 0.098]
    ], 10);
    const lanternRingGeo = new THREE.TorusGeometry(0.022, 0.006, 6, 12);
    const lanternPillarGeo = new THREE.CylinderGeometry(0.006, 0.006, 0.145, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const post = markNamedPart(makeMesh(`fence_post_${tag}`, postGeo, matTrim));
        post.position.set(px, L.plinthH - 0.02 + postBodyH * 0.5, 0);
        animGroup.add(post);

        const collar = makeMesh(`post_collar_${tag}`, collarGeo, matWood);
        collar.position.set(px, L.plinthH + 0.036, 0);
        animGroup.add(collar);

        const cap = markNamedPart(makeMesh(`post_cap_${tag}`, capBaseGeo, matWood));
        cap.position.set(px, L.postH + L.capH * 0.5 - 0.01, 0);
        animGroup.add(cap);

        const capTopY = L.postH + L.capH - 0.01;
        const snowCapGeo = makeSmoothBlob(0.088, {
            wSeg: 14, hSeg: 10, amp: 0.09, freq: 2.3,
            scaleX: 1.12, scaleY: 0.42, scaleZ: 1.12, seed: 41 + (sgn > 0 ? 7 : 19)
        });
        const postSnow = makeMesh(`post_snow_cap_${tag}`, snowCapGeo, matSnow);
        postSnow.position.set(px, capTopY + 0.016, 0);
        animGroup.add(postSnow);
        snowCapGeo.dispose();

        // Back-side (-Z) wrought-iron rail brackets + front bolt studs
        for (const [ri, ry] of [[1, L.railBotY], [2, L.railTopY]]) {
            const brk = makeMesh(`post_rail_bracket_${tag}_${ri}`, bracketGeo, matIron);
            brk.position.set(px - sgn * 0.078, ry, L.railZ - L.railD * 0.5 - 0.004);
            animGroup.add(brk);

            const bolt = makeMesh(`post_rail_bolt_${tag}_${ri}`, boltGeo, matBrass);
            bolt.position.set(px - sgn * 0.085, ry, L.railZ - L.railD * 0.5 - 0.014);
            animGroup.add(bolt);
        }

        if (hasPostLanterns) {
            const lanternY = capTopY + 0.026;
            const lBase = markNamedPart(makeMesh(`post_lantern_base_${tag}`, lanternBaseGeo, matIron));
            lBase.position.set(px, lanternY, 0);
            animGroup.add(lBase);

            const glassCenterY = lanternY + 0.058 + 0.068;
            const lGlass = makeMesh(`post_lantern_glass_${tag}`, lanternGlassGeo, matGlass, false);
            lGlass.position.set(px, glassCenterY, 0);
            animGroup.add(lGlass);

            const lCandle = markNamedPart(makeMesh(`post_lantern_candle_${tag}`, lanternCandleGeo, matGlow, false));
            lCandle.position.set(px, lanternY + 0.054, 0);
            animGroup.add(lCandle);

            for (const [ci, [ox, oz]] of [[-0.048, -0.048], [0.048, -0.048], [-0.048, 0.048], [0.048, 0.048]].entries()) {
                const bar = makeMesh(`post_lantern_bar_${tag}_${ci + 1}`, lanternPillarGeo, matIron);
                bar.position.set(px + ox, glassCenterY, oz);
                animGroup.add(bar);
            }

            const roofY = lanternY + 0.19;
            const lRoof = markNamedPart(makeMesh(`post_lantern_roof_${tag}`, lanternRoofGeo, matIron));
            lRoof.position.set(px, roofY, 0);
            animGroup.add(lRoof);

            const lRing = makeMesh(`post_lantern_ring_${tag}`, lanternRingGeo, matBrass);
            lRing.position.set(px, roofY + 0.104, 0);
            animGroup.add(lRing);
        } else {
            const finial = markNamedPart(makeMesh(`post_finial_${tag}`, finialGeo, matBrass));
            finial.position.set(px, capTopY + 0.022, 0);
            animGroup.add(finial);
        }
    }
    postGeo.dispose();
    collarGeo.dispose();
    capBaseGeo.dispose();
    bracketGeo.dispose();
    boltGeo.dispose();
    finialGeo.dispose();
    lanternBaseGeo.dispose();
    lanternRoofGeo.dispose();
    lanternGlassGeo.dispose();
    lanternCandleGeo.dispose();
    lanternRingGeo.dispose();
    lanternPillarGeo.dispose();

    // 4. Sculpted Vertical Pickets with Pointed Gothic Peaks & Snow Caps
    const picketH = L.picketTopY - L.picketBotY;
    const hw = L.picketW * 0.5;
    const shoulderY = picketH * 0.5 - 0.11;
    const picketShape = [
        [-hw, -picketH * 0.5],
        [hw, -picketH * 0.5],
        [hw, shoulderY],
        [hw * 0.62, picketH * 0.5 - 0.045],
        [0, picketH * 0.5],
        [-hw * 0.62, picketH * 0.5 - 0.045],
        [-hw, shoulderY]
    ];
    const picketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(picketShape, L.picketD, 0.008, {
        axis: 'z', cornerRadius: 0.010, bevelSegments: 2
    }));
    const picketSnowGeo = makeSmoothBlob(0.046, {
        wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.6, scaleX: 1.05, scaleY: 0.52, scaleZ: 0.68, seed: 103
    });
    const nailGeo = new THREE.SphereGeometry(0.008, 6, 6);

    const innerSpan = (L.postX - L.postW * 0.5) * 2 - 0.18;
    const picketCenterY = L.picketBotY + picketH * 0.5;
    for (let i = 0; i < L.picketCount; i++) {
        const u = L.picketCount > 1 ? (i / (L.picketCount - 1)) * 2 - 1 : 0;
        const x = u * (innerSpan * 0.5);
        const isStripe = colorway === 'candy_cane_village' && i % 2 === 1;
        const archLift = (1 - u * u) * 0.045;
        const tiltZ = (rand() - 0.5) * 0.032;

        const picket = makeMesh(`fence_picket_${i + 1}`, picketGeo, isStripe ? matTrim : matWood);
        picket.position.set(x, picketCenterY + archLift, L.picketZ);
        picket.rotation.z = tiltZ;
        animGroup.add(picket);

        const pSnow = makeMesh(`picket_snow_${i + 1}`, picketSnowGeo, matSnow);
        pSnow.position.set(x, L.picketTopY + archLift - 0.008, L.picketZ);
        pSnow.rotation.z = tiltZ;
        animGroup.add(pSnow);

        for (const [ni, ny] of [[1, L.railBotY], [2, L.railTopY]]) {
            const nail = makeMesh(`picket_nail_${i + 1}_${ni}`, nailGeo, matIron);
            nail.position.set(x, ny, L.picketZ + L.picketD * 0.5 + 0.002);
            animGroup.add(nail);
        }
    }
    picketGeo.dispose();
    picketSnowGeo.dispose();
    nailGeo.dispose();

    // 5. Center Festive Crest Medallion Plaque + Circular Snowflake/Holly Decal
    const plaqueY = (L.railBotY + L.railTopY) * 0.5 + 0.06;
    const plaqueBezel = markNamedPart(makeMesh(
        'fence_crest_bezel',
        bakeConvexEdgeHighlight(makeRoundedBox(0.19, 0.19, 0.026, 0.022, 2, 2.4)),
        matBrass
    ));
    plaqueBezel.position.set(0, plaqueY, L.picketZ + L.picketD * 0.5 + 0.010);
    animGroup.add(plaqueBezel);

    mountSurfaceDecal('fence_crest_decal', plaqueBezel, matMedallionDecal, [0.145, 0.145], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Back-side (-Z) diagonal X-brace struts for rich back-3/4 silhouette
    const braceLen = Math.hypot(innerSpan * 0.42, L.railTopY - L.railBotY - 0.04);
    const braceAng = Math.atan2(L.railTopY - L.railBotY - 0.04, innerSpan * 0.42);
    const braceGeo = makeRoundedBox(braceLen, 0.044, 0.026, 0.008, 1, 2.5);
    const midRailY = (L.railBotY + L.railTopY) * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const brace = makeMesh(`fence_back_brace_${tag}`, braceGeo, matWood);
        brace.position.set(sgn * innerSpan * 0.24, midRailY, L.railZ - L.railD * 0.5 - 0.006);
        brace.rotation.z = -sgn * braceAng;
        animGroup.add(brace);
    }
    braceGeo.dispose();

    // 6. Optional Swagged Evergreen Pine Garland, Crimson Bows, Golden Bells & Warm Fairy Lights
    if (hasGarlandAndLights) {
        const swagPts = [];
        const swagRadii = [];
        const swagSamples = 11;
        const swagAnchorX = L.postX - 0.04;
        const swagTopY = L.railTopY + 0.06;
        const swagDip = 0.26;
        const swagFrontZ = L.picketZ + L.picketD * 0.5 + 0.052;

        for (let i = 0; i < swagSamples; i++) {
            const t = i / (swagSamples - 1);
            const u = t * 2 - 1;
            const sx = u * swagAnchorX;
            const sy = swagTopY - (1 - u * u) * swagDip;
            const sz = swagFrontZ + (1 - u * u) * 0.024;
            swagPts.push([sx, sy, sz]);
            swagRadii.push(0.034 + (1 - u * u) * 0.018);
        }

        const garlandCore = markNamedPart(makeMesh(
            'fence_garland_swag',
            makeTaperedTube(swagPts, swagRadii, 22, 8, { profile: 'round' }),
            matPine
        ));
        animGroup.add(garlandCore);

        // Organic pine bough tufts & glowing fairy light bulbs along the garland arc
        const tuftGeo = makeSmoothBlob(0.048, { wSeg: 10, hSeg: 8, amp: 0.18, freq: 3.1, scaleX: 1.2, scaleY: 0.85, scaleZ: 0.9, seed: 211 });
        const bulbGeo = new THREE.SphereGeometry(0.018, 10, 8);
        const socketGeo = new THREE.CylinderGeometry(0.009, 0.011, 0.016, 6);

        for (let i = 1; i < swagSamples - 1; i++) {
            const [gx, gy, gz] = swagPts[i];
            const tuft = makeMesh(`garland_tuft_${i}`, tuftGeo, matPine);
            tuft.position.set(gx, gy + (i % 2 === 0 ? 0.012 : -0.010), gz + 0.008);
            tuft.rotation.set(0.2 * (rand() - 0.5), 0.3 * (rand() - 0.5), 0.25 * (rand() - 0.5));
            animGroup.add(tuft);

            if (i % 2 === 1) {
                const bulb = makeMesh(`garland_light_bulb_${i}`, bulbGeo, matGlow, false);
                bulb.position.set(gx, gy - 0.026, gz + 0.026);
                const sock = makeMesh(`garland_light_socket_${i}`, socketGeo, matIron);
                sock.position.set(gx, gy - 0.010, gz + 0.022);
                animGroup.add(bulb, sock);
            }
        }
        tuftGeo.dispose();
        bulbGeo.dispose();
        socketGeo.dispose();

        // Crimson Ribbon Bows at both post anchors + center swag
        const bowKnotGeo = makeRoundedBox(0.044, 0.042, 0.036, 0.014, 2, 2.3);
        const bowLoopGeo = makeBeveledExtrude([
            [0, -0.016], [0.068, -0.042], [0.088, 0], [0.068, 0.042], [0, 0.016]
        ], 0.022, 0.006, { axis: 'z', cornerRadius: 0.012, bevelSegments: 2 });
        const bowTailGeo = makeBeveledExtrude([
            [-0.016, 0], [0.016, 0], [0.024, -0.11], [0, -0.09], [-0.024, -0.11]
        ], 0.012, 0.004, { axis: 'z', cornerRadius: 0.004 });

        const bowAnchors = [
            { tag: 'l', pos: [swagAnchorX, swagTopY + 0.01, swagFrontZ + 0.018], sc: 1.0 },
            { tag: 'r', pos: [-swagAnchorX, swagTopY + 0.01, swagFrontZ + 0.018], sc: 1.0 },
            { tag: 'center', pos: [0, swagTopY - swagDip + 0.012, swagFrontZ + 0.046], sc: 1.15 }
        ];
        for (const ba of bowAnchors) {
            const [bx, by, bz] = ba.pos;
            const knot = markNamedPart(makeMesh(`garland_bow_knot_${ba.tag}`, bowKnotGeo, matRibbon));
            knot.position.set(bx, by, bz);
            knot.scale.setScalar(ba.sc);
            animGroup.add(knot);

            for (const sgn of [-1, 1]) {
                const lTag = sgn > 0 ? 'l' : 'r';
                const loop = makeMesh(`garland_bow_loop_${ba.tag}_${lTag}`, bowLoopGeo, matRibbon);
                loop.position.set(bx + sgn * 0.012 * ba.sc, by, bz - 0.004);
                loop.scale.set(sgn * ba.sc, ba.sc, ba.sc);
                animGroup.add(loop);

                const tail = makeMesh(`garland_bow_tail_${ba.tag}_${lTag}`, bowTailGeo, matRibbon);
                tail.position.set(bx + sgn * 0.018 * ba.sc, by - 0.016 * ba.sc, bz - 0.006);
                tail.rotation.z = sgn * 0.24;
                tail.scale.setScalar(ba.sc);
                animGroup.add(tail);
            }
        }
        bowKnotGeo.dispose();
        bowLoopGeo.dispose();
        bowTailGeo.dispose();

        // 3 Golden Jingle Bells suspended beneath the garland
        const bellGeo = makeLatheProfile([
            [0, 0], [0.028, 0.004], [0.032, 0.022], [0.022, 0.048], [0.012, 0.064], [0, 0.070]
        ], 12);
        const clapperGeo = new THREE.SphereGeometry(0.010, 8, 6);
        for (const [bi, idx] of [[1, 3], [2, 5], [3, 7]]) {
            const [bx, by, bz] = swagPts[idx];
            const bell = markNamedPart(makeMesh(`garland_bell_${bi}`, bellGeo, matBrass));
            bell.position.set(bx, by - 0.095, bz + 0.012);
            bell.rotation.z = (bi - 2) * 0.14;
            const clap = makeMesh(`garland_bell_clapper_${bi}`, clapperGeo, matBrass);
            clap.position.set(bx, by - 0.098, bz + 0.012);
            animGroup.add(bell, clap);
        }
        bellGeo.dispose();
        clapperGeo.dispose();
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