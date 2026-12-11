// Asset: hex_rubber_dumbbell | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Sculpted hexagonal rubber-coated pro dumbbell with ergonomic knurled chrome handle & optional cradle stand.

export const meta = {
    id: 'hex_rubber_dumbbell',
    name: 'Hex Rubber Dumbbell',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['gym_equipment', 'handheld_weight', 'floor_rest'],
    sceneTags: ['dumbbell', 'hex_dumbbell', 'gym', 'fitness', 'rubber', 'chrome', 'weight', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_chrome', options: ['obsidian_chrome', 'studio_cobalt', 'crimson_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        weightTier: { type: 'select', group: 'proportion', default: 'medium_20kg', options: ['light_10kg', 'medium_20kg', 'heavy_35kg'] },
        hasCradleStand: { type: 'boolean', group: 'structure', default: true },
        hasWeightBands: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: '20kg Pro Hex on Cradle', values: { colorway: 'obsidian_chrome', accentColor: '', weightTier: 'medium_20kg', hasCradleStand: true, hasWeightBands: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: '10kg Bare Floor Dumbbell', values: { colorway: 'obsidian_chrome', accentColor: '', weightTier: 'light_10kg', hasCradleStand: false, hasWeightBands: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: '35kg Heavy Powerhouse', values: { colorway: 'crimson_pro', accentColor: '', weightTier: 'heavy_35kg', hasCradleStand: true, hasWeightBands: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night Gym Glow Edition', values: { colorway: 'obsidian_chrome', accentColor: '#00E5FF', weightTier: 'medium_20kg', hasCradleStand: true, hasWeightBands: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: '35kg Studio Cobalt Floor', values: { colorway: 'studio_cobalt', accentColor: '#FF9E2C', weightTier: 'heavy_35kg', hasCradleStand: false, hasWeightBands: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['dumbbell_storage_rack', 'adjustable_weight_bench', 'cast_iron_kettlebell', 'olympic_barbell_plate_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, mountOnBounds, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_chrome', 'studio_cobalt', 'crimson_pro'], 'obsidian_chrome');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const weightTier = pick(options.weightTier, ['light_10kg', 'medium_20kg', 'heavy_35kg'], 'medium_20kg');
    const hasCradleStand = options.hasCradleStand !== undefined ? Boolean(options.hasCradleStand) : true;
    const hasWeightBands = options.hasWeightBands !== undefined ? Boolean(options.hasWeightBands) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, weightTier, hasCradleStand, hasWeightBands, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_chrome: { rubber: '#2B3038', rubberTrim: '#3C434E', chrome: '#C8D2DC', darkSteel: '#3A414C', accent: '#D4A24C', glow: '#FF9E2C' },
        studio_cobalt: { rubber: '#263242', rubberTrim: '#36465C', chrome: '#CFD8E2', darkSteel: '#2E3A4B', accent: '#2F6FD6', glow: '#00E5FF' },
        crimson_pro: { rubber: '#2D2B30', rubberTrim: '#403B42', chrome: '#C6D0DA', darkSteel: '#3A363D', accent: '#C93B4B', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_chrome;
    const accentHex = resolveHex(accentColor, pal.accent);
    const glowHex = resolveHex(accentColor, pal.glow);

    const TIERS = {
        light_10kg: { rHex: 0.072, headThick: 0.078, kg: 10 },
        medium_20kg: { rHex: 0.088, headThick: 0.098, kg: 20 },
        heavy_35kg: { rHex: 0.104, headThick: 0.118, kg: 35 }
    };
    const tier = TIERS[weightTier] || TIERS.medium_20kg;

    const rHexVal = tier.rHex * S;
    const flatHVal = rHexVal * Math.sqrt(3) * 0.5;
    const padThickVal = 0.004 * S;
    const cradleBaseHVal = hasCradleStand ? 0.028 * S : 0.0;
    const headThickVal = tier.headThick * S;
    const gripHalfSpanVal = 0.074 * S;

    const L = strictLayout({
        S,
        rHex: rHexVal,
        flatH: flatHVal,
        headThick: headThickVal,
        headBevel: 0.012 * S,
        gripHalfSpan: gripHalfSpanVal,
        headX: gripHalfSpanVal + headThickVal * 0.5,
        rHandleMid: 0.0185 * S,
        rHandleEnd: 0.0145 * S,
        rCollar: 0.024 * S,
        padThick: padThickVal,
        cradleBaseH: cradleBaseHVal,
        axisY: cradleBaseHVal + flatHVal + padThickVal,
        weightKg: tier.kg,
        smoothness: roleProfile.smoothness || 2.5
    });

    const matRubber = makeMat('mat_dumbbell_rubber', 'primary_surface', {
        color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber', weathering: 'subtle'
    });
    const matRubberTrim = makeMat('mat_dumbbell_rubber_trim', 'secondary_trim', {
        color: pal.rubberTrim, roughness: 0.72, metalness: 0.03, microKind: 'rubber'
    });
    const matChrome = makeMat('mat_dumbbell_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matKnurl = makeMat('mat_dumbbell_knurl', 'metal_hardware', {
        color: pal.chrome, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, microKind: 'knurled_grip'
    });
    const matDarkSteel = makeMat('mat_dumbbell_dark_steel', 'metal_hardware', {
        color: pal.darkSteel, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matAccent = makeMat('mat_dumbbell_accent', 'secondary_trim', {
        color: accentHex, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_dumbbell_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalWeight = makeCanvasDecal('mat_dumbbell_weight_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = '#252A32';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#B8C4D0';
        ctx.lineWidth = w * 0.012;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.78, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F2F6FA';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `900 ${Math.round(w * 0.34)}px sans-serif`;
        ctx.fillText(`${L.weightKg}`, cx, cy - h * 0.04, w * 0.62);
        ctx.fillStyle = accentHex;
        ctx.font = `700 ${Math.round(w * 0.12)}px sans-serif`;
        ctx.fillText('KG · PRO HEX', cx, cy + h * 0.22, w * 0.64);
    }, {
        size: 512, roughness: 0.38, metalness: 0.18, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_chrome;
        const aHex = rHex(applied.accentColor, p.accent);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dumbbell_rubber) matByName.mat_dumbbell_rubber.color.set(p.rubber);
        if (matByName.mat_dumbbell_rubber_trim) matByName.mat_dumbbell_rubber_trim.color.set(p.rubberTrim);
        if (matByName.mat_dumbbell_chrome) matByName.mat_dumbbell_chrome.color.set(p.chrome);
        if (matByName.mat_dumbbell_knurl) matByName.mat_dumbbell_knurl.color.set(p.chrome);
        if (matByName.mat_dumbbell_dark_steel) matByName.mat_dumbbell_dark_steel.color.set(p.darkSteel);
        if (matByName.mat_dumbbell_accent) matByName.mat_dumbbell_accent.color.set(aHex);
        if (matByName.mat_dumbbell_glow) {
            matByName.mat_dumbbell_glow.color.set(gHex);
            setDayEmissive(matByName.mat_dumbbell_glow, gHex, 0.18);
            setNightEmissive(matByName.mat_dumbbell_glow, gHex, 1.45);
        }
        if (matByName.mat_dumbbell_weight_decal) {
            setDayEmissive(matByName.mat_dumbbell_weight_decal, gHex, 0.0);
            setNightEmissive(matByName.mat_dumbbell_weight_decal, gHex, 0.35);
        }
    });

    const makeHexPts = (r) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3;
            pts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
        }
        return pts;
    };

    // 1. Ergonomic Contoured Chrome Handle & Machined Collars
    const handleHalfTotal = L.gripHalfSpan + 0.025 * S;
    const handlePts = [
        [0, -handleHalfTotal],
        [L.rHandleEnd, -handleHalfTotal],
        [L.rHandleEnd, -L.gripHalfSpan * 0.78],
        [L.rHandleMid * 0.94, -L.gripHalfSpan * 0.42],
        [L.rHandleMid, 0],
        [L.rHandleMid * 0.94, L.gripHalfSpan * 0.42],
        [L.rHandleEnd, L.gripHalfSpan * 0.78],
        [L.rHandleEnd, handleHalfTotal],
        [0, handleHalfTotal]
    ];
    const handleCoreGeo = makeLatheProfile(handlePts, 18);
    const handleCore = markNamedPart(makeMesh('dumbbell_handle_core', handleCoreGeo, matChrome));
    handleCore.rotation.z = -Math.PI * 0.5;
    handleCore.position.set(0, L.axisY, 0);
    animGroup.add(handleCore);
    handleCoreGeo.dispose();

    const knurlHalf = L.gripHalfSpan * 0.62;
    const knurlGeo = makeLatheProfile([
        [0, -knurlHalf],
        [L.rHandleMid * 0.92, -knurlHalf],
        [L.rHandleMid + 0.0018 * S, 0],
        [L.rHandleMid * 0.92, knurlHalf],
        [0, knurlHalf]
    ], 18);
    const handleKnurl = markNamedPart(makeMesh('dumbbell_handle_knurl', knurlGeo, matKnurl));
    handleKnurl.rotation.z = -Math.PI * 0.5;
    handleKnurl.position.set(0, L.axisY, 0);
    animGroup.add(handleKnurl);
    knurlGeo.dispose();

    const centerRingGeo = makeLatheProfile([
        [0, -0.003 * S], [L.rHandleMid + 0.0028 * S, -0.0025 * S],
        [L.rHandleMid + 0.0028 * S, 0.0025 * S], [0, 0.003 * S]
    ], 16);
    const centerRing = makeMesh('handle_center_ring', centerRingGeo, matDarkSteel);
    centerRing.rotation.z = -Math.PI * 0.5;
    centerRing.position.set(0, L.axisY, 0);
    animGroup.add(centerRing);
    centerRingGeo.dispose();

    const stopRingGeo = makeLatheProfile([
        [0, -0.0045 * S], [L.rHandleEnd + 0.0035 * S, -0.0035 * S],
        [L.rHandleEnd + 0.0035 * S, 0.0035 * S], [0, 0.0045 * S]
    ], 16);
    const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S], [L.rCollar * 1.18, -0.012 * S],
        [L.rCollar, 0.004 * S], [L.rHandleEnd + 0.003 * S, 0.014 * S], [0, 0.014 * S]
    ], 16));
    const bandRingGeo = makeLatheProfile([
        [0, -0.0055 * S], [L.rCollar * 1.08, -0.0045 * S],
        [L.rCollar * 1.08, 0.0045 * S], [0, 0.0055 * S]
    ], 16);
    const ledRingGeo = makeLatheProfile([
        [0, -0.0024 * S], [L.rCollar * 1.11, -0.0020 * S],
        [L.rCollar * 1.11, 0.0020 * S], [0, 0.0024 * S]
    ], 16);

    // 2. Twin Hexagonal Rubber Heads, End Plates, Decals & Anti-Scuff Ribs
    const coreDepth = Math.max(0.02 * S, L.headThick - L.headBevel * 2);
    const hexCoreGeo = makeBeveledExtrude(makeHexPts(L.rHex), coreDepth, L.headBevel, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 3, smoothBevel: true
    });
    const hexShoulderGeo = makeBeveledExtrude(makeHexPts(L.rHex * 0.80), 0.010 * S, 0.004 * S, {
        axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2, smoothBevel: true
    });
    const hexOuterRimGeo = makeBeveledExtrude(makeHexPts(L.rHex * 0.86), 0.012 * S, 0.004 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2, smoothBevel: true
    });
    const hexEndPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(L.rHex * 0.62), 0.010 * S, 0.003 * S, {
        axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2, smoothBevel: true
    }));
    const boltGeo = makeLatheProfile([
        [0, 0], [0.0055 * S, 0], [0.0055 * S, 0.005 * S], [0.004 * S, 0.007 * S], [0, 0.007 * S]
    ], 6);
    const flatPadGeo = makeRoundedBox(L.headThick * 0.56, L.padThick * 2.2, L.rHex * 0.58, 0.003 * S, 1, L.smoothness);
    const slopeRibGeo = makeRoundedBox(L.headThick * 0.48, 0.009 * S, L.rHex * 0.46, 0.003 * S, 1, L.smoothness);
    const accentStripeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThick * 0.52, 0.007 * S, L.rHex * 0.34, 0.0025 * S, 1, L.smoothness));

    const decalDia = L.rHex * 0.62 * Math.sqrt(3) * 0.84;

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const stopRing = makeMesh(`handle_stop_ring_${tag}`, stopRingGeo, matDarkSteel);
        stopRing.rotation.z = -Math.PI * 0.5;
        stopRing.position.set(sgn * (knurlHalf + 0.003 * S), L.axisY, 0);
        animGroup.add(stopRing);

        const flange = markNamedPart(makeMesh(`handle_flange_${tag}`, flangeGeo, matDarkSteel));
        flange.rotation.z = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        flange.position.set(sgn * (L.gripHalfSpan - 0.006 * S), L.axisY, 0);
        animGroup.add(flange);

        const hexCore = markNamedPart(makeMesh(`hex_head_core_${tag}`, hexCoreGeo, matRubber));
        hexCore.position.set(sgn * L.headX, L.axisY, 0);
        animGroup.add(hexCore);

        const hexShoulder = makeMesh(`hex_inner_shoulder_${tag}`, hexShoulderGeo, matRubberTrim);
        hexShoulder.position.set(sgn * (L.headX - L.headThick * 0.5 + 0.001 * S), L.axisY, 0);
        animGroup.add(hexShoulder);

        const hexOuterRim = makeMesh(`hex_outer_rim_${tag}`, hexOuterRimGeo, matRubberTrim);
        hexOuterRim.position.set(sgn * (L.headX + L.headThick * 0.5 - 0.001 * S), L.axisY, 0);
        animGroup.add(hexOuterRim);

        const endPlate = markNamedPart(makeMesh(`hex_end_plate_${tag}`, hexEndPlateGeo, matDarkSteel));
        endPlate.position.set(sgn * (L.headX + L.headThick * 0.5 + 0.006 * S), L.axisY, 0);
        animGroup.add(endPlate);

        mountSurfaceDecal(`hex_weight_decal_${tag}`, endPlate, decalWeight, [decalDia, decalDia], {
            face: sgn > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045, clampToHost: true
        });

        for (const by of [-1, 1]) {
            const bTag = by > 0 ? 'top' : 'bot';
            const bolt = makeMesh(`hex_cap_bolt_${tag}_${bTag}`, boltGeo, matChrome);
            bolt.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            bolt.position.set(sgn * (L.headX + L.headThick * 0.5 + 0.004 * S), L.axisY + by * L.flatH * 0.72, 0);
            animGroup.add(bolt);
        }

        const topPad = makeMesh(`hex_pad_top_${tag}`, flatPadGeo, matRubberTrim);
        topPad.position.set(sgn * L.headX, L.axisY + L.flatH, 0);
        const botPad = makeMesh(`hex_pad_bot_${tag}`, flatPadGeo, matRubberTrim);
        botPad.position.set(sgn * L.headX, L.axisY - L.flatH, 0);
        animGroup.add(topPad, botPad);

        for (const fz of [-1, 1]) {
            const fTag = fz > 0 ? 'f' : 'b';
            const ang = fz * (Math.PI / 3);
            const ry = Math.cos(ang) * L.flatH;
            const rz = Math.sin(ang) * L.flatH;
            const rib = makeMesh(`hex_slope_rib_${tag}_${fTag}`, slopeRibGeo, matRubberTrim);
            rib.position.set(sgn * L.headX, L.axisY + ry, rz);
            rib.rotation.x = ang;
            animGroup.add(rib);

            if (hasWeightBands) {
                const stripe = makeMesh(`hex_accent_stripe_${tag}_${fTag}`, accentStripeGeo, matAccent);
                stripe.position.set(sgn * L.headX, L.axisY - ry, rz);
                stripe.rotation.x = Math.PI - ang;
                animGroup.add(stripe);
            }
        }

        if (hasWeightBands) {
            const bandRing = markNamedPart(makeMesh(`weight_band_ring_${tag}`, bandRingGeo, matAccent));
            bandRing.rotation.z = -Math.PI * 0.5;
            bandRing.position.set(sgn * (L.gripHalfSpan - 0.014 * S), L.axisY, 0);
            const ledRing = makeMesh(`weight_led_ring_${tag}`, ledRingGeo, matGlow, false);
            ledRing.rotation.z = -Math.PI * 0.5;
            ledRing.position.set(sgn * (L.gripHalfSpan - 0.008 * S), L.axisY, 0);
            animGroup.add(bandRing, ledRing);
        }
    }

    stopRingGeo.dispose(); flangeGeo.dispose(); bandRingGeo.dispose(); ledRingGeo.dispose();
    hexCoreGeo.dispose(); hexShoulderGeo.dispose(); hexOuterRimGeo.dispose();
    hexEndPlateGeo.dispose(); boltGeo.dispose(); flatPadGeo.dispose();
    slopeRibGeo.dispose(); accentStripeGeo.dispose();

    // 3. Optional Heavy-Duty Gym Floor Cradle Stand
    if (hasCradleStand) {
        const cradleGroup = markNamedPart(K.makeGroup('dumbbell_cradle_stand'));
        animGroup.add(cradleGroup);

        const spineW = L.headX * 2 + L.headThick * 0.52;
        const spineD = L.rHex * 1.12;
        const spineH = 0.020 * S;
        const spineY = 0.006 * S + spineH * 0.5;

        const baseSpine = markNamedPart(makeMesh('cradle_base_spine', bakeConvexEdgeHighlight(
            makeRoundedBox(spineW, spineH, spineD, 0.006 * S, 2, L.smoothness)
        ), matDarkSteel));
        baseSpine.position.set(0, spineY, 0);
        cradleGroup.add(baseSpine);

        const footGeo = makeRoundedBox(0.036 * S, 0.010 * S, 0.034 * S, 0.003 * S, 1, L.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const fTag = `${sx < 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const foot = makeMesh(`cradle_foot_${fTag}`, footGeo, matRubber);
                foot.position.set(sx * (spineW * 0.44), 0.005 * S, sz * (spineD * 0.38));
                cradleGroup.add(foot);
            }
        }
        footGeo.dispose();

        const uOuterZ = L.rHex * 0.94;
        const uInnerZ = L.rHex * 0.56;
        const uWallH = L.flatH * 0.44;
        const uPts = [
            [-uOuterZ, 0],
            [uOuterZ, 0],
            [uOuterZ, uWallH],
            [uInnerZ + 0.014 * S, uWallH],
            [uInnerZ * 0.88, 0.010 * S],
            [-uInnerZ * 0.88, 0.010 * S],
            [-uInnerZ - 0.014 * S, uWallH],
            [-uOuterZ, uWallH]
        ];
        const saddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(uPts, L.headThick * 0.62, 0.004 * S, {
            axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2, smoothBevel: true
        }));
        const linerGeo = makeRoundedBox(L.headThick * 0.58, 0.006 * S, uInnerZ * 1.62, 0.002 * S, 1, L.smoothness);

        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const saddle = markNamedPart(makeMesh(`cradle_saddle_${tag}`, saddleGeo, matDarkSteel));
            saddle.position.set(sgn * L.headX, L.cradleBaseH - 0.010 * S, 0);
            const liner = makeMesh(`cradle_liner_${tag}`, linerGeo, matRubberTrim);
            liner.position.set(sgn * L.headX, L.cradleBaseH - 0.002 * S, 0);
            cradleGroup.add(saddle, liner);
        }
        saddleGeo.dispose(); linerGeo.dispose();

        const gussetW = L.gripHalfSpan * 1.32;
        const gussetGeo = makeRoundedBox(gussetW, 0.016 * S, 0.012 * S, 0.003 * S, 1, L.smoothness);
        const cradleBoltGeo = makeLatheProfile([[0, 0], [0.005 * S, 0], [0.005 * S, 0.006 * S], [0, 0.007 * S]], 6);
        for (const sz of [-1, 1]) {
            const gTag = sz > 0 ? 'f' : 'b';
            const gusset = makeMesh(`cradle_gusset_${gTag}`, gussetGeo, matRubberTrim);
            gusset.position.set(0, spineY + 0.003 * S, sz * (spineD * 0.5 - 0.002 * S));
            cradleGroup.add(gusset);

            for (const sx of [-1, 1]) {
                const cBolt = makeMesh(`cradle_bolt_${gTag}_${sx < 0 ? 'l' : 'r'}`, cradleBoltGeo, matChrome);
                cBolt.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
                cBolt.position.set(sx * (gussetW * 0.36), spineY + 0.003 * S, sz * (spineD * 0.5 + 0.003 * S));
                cradleGroup.add(cBolt);
            }
        }
        gussetGeo.dispose(); cradleBoltGeo.dispose();

        const plaqueFrame = makeMesh('cradle_spec_plaque', bakeConvexEdgeHighlight(
            makeRoundedBox(gussetW * 0.54, 0.015 * S, 0.008 * S, 0.002 * S, 1, L.smoothness)
        ), matDarkSteel);
        mountOnBounds(plaqueFrame, baseSpine, '+z', 0.002 * S, [0, 0.001 * S, 0], cradleGroup);

        const decalPlaque = makeCanvasDecal('mat_cradle_plaque_decal', (ctx, w, h) => {
            ctx.fillStyle = '#1E232A';
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = accentHex;
            ctx.lineWidth = 8;
            ctx.strokeRect(10, 10, w - 20, h - 20);
            ctx.fillStyle = '#EEF4FA';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.font = '800 54px sans-serif';
            ctx.fillText(`PRO HEX · ${L.weightKg} KG`, w * 0.5, h * 0.52, w * 0.86);
        }, { width: 512, height: 128, roughness: 0.34, metalness: 0.15, transparent: false });

        mountSurfaceDecal('cradle_spec_decal', plaqueFrame, decalPlaque, [gussetW * 0.48, 0.012 * S], {
            face: '+z', surfaceOffset: 0.0045, clampToHost: true
        });
    }

    addSocket('grip', animGroup, [0, L.axisY, 0], [0, 0, Math.PI * 0.5], { provides: 'pickup', accepts: ['prop_small'] });
    addSocket('top_stack', animGroup, [0, L.axisY + L.flatH + L.padThick, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_dumbbell_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}