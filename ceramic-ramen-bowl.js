// Asset: ceramic_ramen_bowl | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'ceramic_ramen_bowl',
    name: 'Ceramic Ramen Bowl',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['ramen', 'bowl', 'ceramic', 'noodles', 'food', 'japanese', 'culinary', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        brothStyle: { type: 'select', group: 'style', default: 'tonkotsu', options: ['tonkotsu', 'shoyu', 'spicy_miso'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.78, min: 0.55, max: 0.90, step: 0.05 },
        hasChopsticksAndSpoon: { type: 'boolean', group: 'structure', default: true },
        hasExtraToppings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tonkotsu Hero Bowl',
            values: { brothStyle: 'tonkotsu', accentColor: '', fillRatio: 0.78, hasChopsticksAndSpoon: true, hasExtraToppings: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Simple Shoyu Cup',
            values: { brothStyle: 'shoyu', accentColor: '', fillRatio: 0.58, hasChopsticksAndSpoon: false, hasExtraToppings: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Grand Spicy Miso Feast',
            values: { brothStyle: 'spicy_miso', accentColor: '', fillRatio: 0.88, hasChopsticksAndSpoon: true, hasExtraToppings: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Midnight Izakaya Bowl',
            values: { brothStyle: 'spicy_miso', accentColor: '#C93B4B', fillRatio: 0.82, hasChopsticksAndSpoon: true, hasExtraToppings: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Indigo Noodle Bowl',
            values: { brothStyle: 'shoyu', accentColor: '#2F6FD6', fillRatio: 0.72, hasChopsticksAndSpoon: true, hasExtraToppings: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['wooden_sushi_platter', 'steaming_bamboo_dumpling_basket', 'ceramic_matcha_tea_set', 'bento_lunch_box'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
        makeBeveledExtrude, makeCogPoints, makeTaperedTube, makeSmoothBlob,
        makeSubdividedSheet, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, inferPropVfxRoleProfile, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const brothStyle = pick(options.brothStyle, ['tonkotsu', 'shoyu', 'spicy_miso'], 'tonkotsu');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.55, 0.90, 0.78);
    const hasChopsticksAndSpoon = options.hasChopsticksAndSpoon !== undefined ? Boolean(options.hasChopsticksAndSpoon) : true;
    const hasExtraToppings = options.hasExtraToppings !== undefined ? Boolean(options.hasExtraToppings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ brothStyle, accentColor, fillRatio, hasChopsticksAndSpoon, hasExtraToppings, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        tonkotsu: { bowlOuter: '#28364A', bowlInner: '#F6EEDB', broth: '#E3B87A', oil: '#D98E32', steam: '#FFF3D6', steamNight: '#FF9E2C' },
        shoyu: { bowlOuter: '#3B2C28', bowlInner: '#F2E7D3', broth: '#8A4824', oil: '#C46C28', steam: '#FFEED0', steamNight: '#FFB347' },
        spicy_miso: { bowlOuter: '#8B2630', bowlInner: '#F5EAD8', broth: '#C94B26', oil: '#E63B2E', steam: '#FFE2CC', steamNight: '#FF6B35' }
    };
    const pal = PALETTES[brothStyle] || PALETTES.tonkotsu;
    const outerHex = resolveHex(accentColor, pal.bowlOuter);

    const L = strictLayout({
        S,
        rRim: 0.215 * S,
        rBelly: 0.188 * S,
        rFoot: 0.105 * S,
        bowlH: 0.185 * S,
        footH: 0.022 * S,
        wallT: 0.015 * S,
        rChashu: 0.056 * S,
        rEgg: 0.036 * S,
        rNaruto: 0.034 * S,
        rScallion: 0.011 * S,
        brothY: (0.022 + 0.015 + (0.185 - 0.022 - 0.015 - 0.024) * fillRatio) * S
    });

    const evalInnerR = (y) => {
        const y0 = L.footH + L.wallT;
        const t = Math.max(0, Math.min(1, (y - y0) / (L.bowlH - y0)));
        return (L.rFoot * 0.82) + ((L.rRim - L.wallT) - L.rFoot * 0.82) * Math.pow(t, 0.62);
    };
    const rBroth = evalInnerR(L.brothY) + 0.004 * S;

    const matBowlOuter = makeMat('mat_bowl_outer', 'primary_surface', {
        color: outerHex, roughness: 0.24, metalness: 0.04,
        clearcoat: 0.45, clearcoatRoughness: 0.18, aoMode: 'warm'
    });
    const matBowlInner = makeMat('mat_bowl_inner', 'secondary_trim', {
        color: pal.bowlInner, roughness: 0.22, metalness: 0.02,
        clearcoat: 0.40, clearcoatRoughness: 0.16, aoMode: 'warm'
    });
    const matClayFoot = makeMat('mat_clay_foot', 'stone_mineral', {
        color: '#9A8874', roughness: 0.88, metalness: 0.0, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matRimGold = makeMat('mat_rim_gold', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBroth = makeMat('mat_ramen_broth', 'organic_skin', {
        color: pal.broth, roughness: 0.12, metalness: 0.04,
        clearcoat: 0.68, clearcoatRoughness: 0.08, aoMode: 'warm'
    });
    const matOil = makeMat('mat_broth_oil', 'organic_skin', {
        color: pal.oil, roughness: 0.10, metalness: 0.05,
        clearcoat: 0.75, clearcoatRoughness: 0.06, aoMode: 'warm'
    });
    const matNoodles = makeMat('mat_ramen_noodles', 'organic_skin', {
        color: '#F0CA6C', roughness: 0.46, metalness: 0.0, aoMode: 'warm'
    });
    const matChashu = makeMat('mat_chashu_meat', 'organic_skin', {
        color: '#B86A42', roughness: 0.34, metalness: 0.02, aoMode: 'warm'
    });
    const matChashuRim = makeMat('mat_chashu_sear', 'wood_natural', {
        color: '#6E381E', roughness: 0.62, metalness: 0.0
    });
    const matChashuFat = makeMat('mat_chashu_fat', 'secondary_trim', {
        color: '#F2D6B5', roughness: 0.26, metalness: 0.02, aoMode: 'warm'
    });
    const matEggWhite = makeMat('mat_egg_white', 'secondary_trim', {
        color: '#EFE3CB', roughness: 0.20, metalness: 0.02, aoMode: 'warm'
    });
    const matEggYolk = makeMat('mat_egg_yolk', 'organic_skin', {
        color: '#F28B20', roughness: 0.14, metalness: 0.04,
        clearcoat: 0.55, clearcoatRoughness: 0.10, aoMode: 'warm'
    });
    const matNori = makeMat('mat_nori_seaweed', 'cloth_accent', {
        color: '#1E3324', roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matScallion = makeMat('mat_scallion_green', 'organic_skin', {
        color: '#4CA644', roughness: 0.38, metalness: 0.0, aoMode: 'warm'
    });
    const matBamboo = makeMat('mat_bamboo_wood', 'wood_natural', {
        color: '#C99A5B', roughness: 0.72, metalness: 0.0, microKind: 'wood'
    });
    const matLacquer = makeMat('mat_chopstick_lacquer', 'cloth_accent', {
        color: '#C93B4B', roughness: 0.22, metalness: 0.04, clearcoat: 0.45, clearcoatRoughness: 0.15
    });
    const matNarutoBase = makeMat('mat_naruto_base', 'secondary_trim', {
        color: '#FFF6EA', roughness: 0.36, metalness: 0.0, aoMode: 'warm'
    });
    const matSteam = makeMat('mat_steam_wisp', 'emissive_core', {
        color: pal.steam, roughness: 0.30, metalness: 0.0,
        emissive: nightMode ? pal.steamNight : pal.steam,
        emissiveIntensity: nightMode ? 1.15 : 0.16,
        dayEmissive: pal.steam, dayEmissiveIntensity: 0.16,
        nightEmissive: pal.steamNight, nightEmissiveIntensity: 1.15,
        nightUseAccent: false
    });

    const matBowlCrest = makeCanvasDecal('mat_bowl_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.80, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.045;
        for (let row = -1; row <= 1; row++) {
            ctx.beginPath();
            const wy = cy + row * r * 0.32;
            for (let i = -2; i <= 2; i++) {
                ctx.arc(cx + i * r * 0.28, wy, r * 0.16, Math.PI, 0, false);
            }
            ctx.stroke();
        }
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });

    const matKilnStamp = makeCanvasDecal('mat_bowl_kiln_stamp', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.40;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.04;
        ctx.strokeRect(cx - r * 0.46, cy - r * 0.46, r * 0.92, r * 0.92);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.24)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RAMEN', cx, cy, r * 0.82);
    }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.10 });

    const matNarutoDecal = makeCanvasDecal('mat_naruto_swirl_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, maxR = w * 0.36;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F26B8A';
        ctx.lineWidth = w * 0.085;
        ctx.lineCap = 'round';
        ctx.beginPath();
        for (let i = 0; i <= 64; i++) {
            const t = i / 64;
            const ang = t * Math.PI * 5.2;
            const rad = t * maxR;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.brothStyle] || PALETTES.tonkotsu;
        const bOuter = rHex(applied.accentColor, p.bowlOuter);
        if (matByName.mat_bowl_outer) matByName.mat_bowl_outer.color.set(bOuter);
        if (matByName.mat_bowl_inner) matByName.mat_bowl_inner.color.set(p.bowlInner);
        if (matByName.mat_ramen_broth) matByName.mat_ramen_broth.color.set(p.broth);
        if (matByName.mat_broth_oil) matByName.mat_broth_oil.color.set(p.oil);
        if (matByName.mat_steam_wisp) {
            matByName.mat_steam_wisp.color.set(p.steam);
            setDayEmissive(matByName.mat_steam_wisp, p.steam, 0.16);
            setNightEmissive(matByName.mat_steam_wisp, p.steamNight, 1.15);
        }
    });

    const bowlSeg = lodSeg(28, 16);

    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rFoot * 0.96, 0],
        [L.rFoot, 0.004 * S],
        [L.rFoot * 0.96, L.footH + 0.008 * S],
        [0, L.footH + 0.008 * S]
    ], lodSeg(24, 14)));
    animGroup.add(markNamedPart(makeMesh('bowl_foot_ring', footGeo, matClayFoot)));
    footGeo.dispose();

    const outerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.footH * 0.65],
        [L.rFoot * 0.95, L.footH * 0.72],
        [L.rFoot * 1.18, L.footH + 0.018 * S],
        [L.rBelly * 0.88, L.bowlH * 0.36],
        [L.rBelly, L.bowlH * 0.64],
        [L.rRim * 0.98, L.bowlH * 0.90],
        [L.rRim, L.bowlH * 0.97],
        [L.rRim - L.wallT * 0.32, L.bowlH],
        [L.rRim - L.wallT * 0.62, L.bowlH - 0.004 * S],
        [L.rRim - L.wallT * 0.62, L.bowlH - 0.016 * S],
        [0, L.footH + L.wallT * 0.5]
    ], bowlSeg));
    const bowlOuterMesh = markNamedPart(makeMesh('bowl_outer_shell', outerGeo, matBowlOuter));
    animGroup.add(bowlOuterMesh);
    outerGeo.dispose();

    const innerGeo = makeLatheProfile([
        [0, L.footH + L.wallT],
        [L.rFoot * 0.82, L.footH + L.wallT + 0.004 * S],
        [L.rBelly * 0.78, L.bowlH * 0.38],
        [L.rBelly * 0.90, L.bowlH * 0.66],
        [L.rRim - L.wallT * 0.96, L.bowlH * 0.94],
        [L.rRim - L.wallT * 0.65, L.bowlH - 0.004 * S],
        [L.rRim - L.wallT * 0.82, L.bowlH - 0.004 * S],
        [L.rBelly * 0.84, L.bowlH * 0.62],
        [0, L.footH + L.wallT * 0.75]
    ], bowlSeg);
    animGroup.add(markNamedPart(makeMesh('bowl_inner_liner', innerGeo, matBowlInner)));
    innerGeo.dispose();

    const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rRim * 0.985, L.bowlH * 0.90],
        [L.rRim + 0.003 * S, L.bowlH * 0.915],
        [L.rRim + 0.0035 * S, L.bowlH * 0.965],
        [L.rRim * 0.992, L.bowlH * 0.98]
    ], bowlSeg));
    animGroup.add(makeMesh('bowl_rim_gold_band', rimBandGeo, matRimGold));
    rimBandGeo.dispose();

    const waistBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBelly * 0.89, L.bowlH * 0.37],
        [L.rBelly * 0.915, L.bowlH * 0.385],
        [L.rBelly * 0.935, L.bowlH * 0.435],
        [L.rBelly * 0.91, L.bowlH * 0.45]
    ], bowlSeg));
    animGroup.add(makeMesh('bowl_waist_gold_band', waistBandGeo, matRimGold));
    waistBandGeo.dispose();

    mountSurfaceDecal('bowl_front_crest', bowlOuterMesh, matBowlCrest, [0.082 * S, 0.082 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.012 * S]
    });
    mountSurfaceDecal('bowl_back_kiln_stamp', bowlOuterMesh, matKilnStamp, [0.052 * S, 0.052 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, -0.006 * S]
    });

    const brothGeo = makeLatheProfile([
        [0, L.footH + L.wallT + 0.006 * S],
        [rBroth * 0.86, L.footH + L.wallT + 0.006 * S],
        [rBroth, L.brothY - 0.004 * S],
        [rBroth * 0.96, L.brothY],
        [0, L.brothY + 0.002 * S]
    ], lodSeg(24, 14));
    animGroup.add(markNamedPart(makeMesh('ramen_broth_pool', brothGeo, matBroth)));
    brothGeo.dispose();

    const oilCoords = [
        [0.058, 0.072, 0.012],
        [-0.082, 0.048, 0.010],
        [0.018, -0.078, 0.013],
        [-0.028, 0.095, 0.009],
        [0.088, -0.022, 0.011]
    ];
    for (let i = 0; i < oilCoords.length; i++) {
        const [ox, oz, orad] = oilCoords[i];
        const oilGeo = makeSmoothBlob(orad * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.15, scaleY: 0.28, scaleZ: 1.0, seed: 20 + i });
        const oilMesh = makeMesh(`broth_oil_droplet_${i + 1}`, oilGeo, matOil, false);
        oilMesh.position.set(ox * S, L.brothY + 0.001 * S, oz * S);
        oilMesh.rotation.y = rand() * Math.PI * 2;
        animGroup.add(oilMesh);
        oilGeo.dispose();
    }

    const noodleGroup = markNamedPart(makeGroup('ramen_noodle_mound'));
    animGroup.add(noodleGroup);
    const noodleSpecs = [
        [[-0.075, -0.008, 0.035], [-0.032, 0.016, 0.052], [0.016, 0.010, 0.028], [0.058, 0.017, 0.045], [0.082, -0.008, 0.012]],
        [[-0.068, -0.009, -0.015], [-0.022, 0.018, 0.006], [0.025, 0.014, -0.012], [0.065, 0.011, 0.015], [0.085, -0.009, -0.020]],
        [[-0.055, -0.008, 0.072], [-0.014, 0.013, 0.080], [0.028, 0.017, 0.064], [0.062, -0.008, 0.070]],
        [[-0.048, -0.008, -0.055], [-0.010, 0.015, -0.036], [0.032, 0.018, -0.048], [0.068, -0.008, -0.035]],
        [[-0.028, -0.007, 0.050], [-0.004, 0.022, 0.018], [0.018, 0.020, -0.018], [0.038, -0.008, -0.052]],
        [[-0.060, -0.008, 0.012], [-0.036, 0.014, -0.024], [0.002, 0.019, -0.002], [0.036, 0.012, 0.036], [0.058, -0.008, 0.056]],
        [[-0.085, -0.009, 0.002], [-0.042, 0.011, 0.026], [0.008, 0.015, 0.044], [0.046, -0.009, 0.018]]
    ];
    for (let i = 0; i < noodleSpecs.length; i++) {
        const pts = noodleSpecs[i].map(([nx, ny, nz]) => [nx * S, L.brothY + ny * S, nz * S]);
        const nGeo = makeTaperedTube(pts, 0.0068 * S, lodSeg(14, 8), 6);
        noodleGroup.add(makeMesh(`ramen_noodle_strand_${i + 1}`, nGeo, matNoodles));
        nGeo.dispose();
    }

    const chashuConfigs = [
        { idx: 1, pos: [-0.072 * S, L.brothY + 0.012 * S, 0.036 * S], rot: [0.22, 0.42, -0.26] },
        { idx: 2, pos: [-0.048 * S, L.brothY + 0.018 * S, -0.018 * S], rot: [0.16, -0.35, -0.20] }
    ];
    for (const c of chashuConfigs) {
        const cGrp = markNamedPart(makeGroup(`chashu_slice_${c.idx}`));
        cGrp.position.set(c.pos[0], c.pos[1], c.pos[2]);
        cGrp.rotation.set(c.rot[0] + (rand() - 0.5) * 0.05, c.rot[1], c.rot[2] + (rand() - 0.5) * 0.05);
        animGroup.add(cGrp);

        const meatGeo = makeLatheProfile([
            [0, -0.007 * S], [L.rChashu * 0.94, -0.007 * S],
            [L.rChashu, 0], [L.rChashu * 0.94, 0.007 * S], [0, 0.008 * S]
        ], 16, [1.08, 1.0, 0.88]);
        cGrp.add(makeMesh(`chashu_meat_${c.idx}`, meatGeo, matChashu));
        meatGeo.dispose();

        const searGeo = makeLatheProfile([
            [L.rChashu * 0.93, -0.006 * S], [L.rChashu * 1.04, -0.005 * S],
            [L.rChashu * 1.04, 0.005 * S], [L.rChashu * 0.93, 0.006 * S]
        ], 16, [1.08, 1.0, 0.88]);
        cGrp.add(makeMesh(`chashu_sear_rim_${c.idx}`, searGeo, matChashuRim));
        searGeo.dispose();

        const fatGeo = makeSmoothBlob(L.rChashu * 0.44, { wSeg: 10, hSeg: 6, amp: 0.08, scaleX: 1.15, scaleY: 0.24, scaleZ: 0.82, seed: 30 + c.idx });
        const fatMesh = makeMesh(`chashu_fat_marble_${c.idx}`, fatGeo, matChashuFat, false);
        fatMesh.position.set(0.006 * S, 0.006 * S, 0.003 * S);
        cGrp.add(fatMesh);
        fatGeo.dispose();
    }

    const scallionCoords = [
        [0.006, 0.020, 0.015], [-0.015, 0.018, 0.032], [0.024, 0.016, 0.002],
        [-0.004, 0.015, -0.016], [0.014, 0.014, 0.044], [-0.022, 0.014, 0.005]
    ];
    for (let i = 0; i < scallionCoords.length; i++) {
        const [sx, sy, sz] = scallionCoords[i];
        const scGeo = makeLatheProfile([
            [L.rScallion * 0.52, -0.003 * S], [L.rScallion, -0.003 * S],
            [L.rScallion, 0.003 * S], [L.rScallion * 0.52, 0.003 * S], [L.rScallion * 0.52, -0.003 * S]
        ], 10);
        const scMesh = makeMesh(`scallion_ring_${i + 1}`, scGeo, matScallion);
        scMesh.position.set(sx * S, L.brothY + sy * S, sz * S);
        scMesh.rotation.set((rand() - 0.5) * 0.32, rand() * Math.PI * 2, (rand() - 0.5) * 0.32);
        animGroup.add(scMesh);
        scGeo.dispose();
    }

    if (hasExtraToppings) {
        const eggConfigs = [
            { idx: 1, pos: [0.064 * S, L.brothY + 0.010 * S, 0.054 * S], rot: [0.24, -0.35, 0.14] },
            { idx: 2, pos: [0.092 * S, L.brothY + 0.008 * S, -0.004 * S], rot: [0.18, -0.82, 0.22] }
        ];
        for (const e of eggConfigs) {
            const eGrp = markNamedPart(makeGroup(`ajitama_egg_${e.idx}`));
            eGrp.position.set(e.pos[0], e.pos[1], e.pos[2]);
            eGrp.rotation.set(e.rot[0], e.rot[1], e.rot[2]);
            animGroup.add(eGrp);

            const whiteGeo = makeLatheProfile([
                [0, -0.020 * S], [L.rEgg * 0.78, -0.016 * S],
                [L.rEgg, -0.004 * S], [L.rEgg * 0.96, 0.004 * S], [0, 0.005 * S]
            ], 16, [0.88, 1.0, 1.18]);
            eGrp.add(makeMesh(`egg_white_half_${e.idx}`, whiteGeo, matEggWhite));
            whiteGeo.dispose();

            const yolkGeo = makeSmoothBlob(L.rEgg * 0.56, { wSeg: 12, hSeg: 8, amp: 0.03, scaleX: 0.92, scaleY: 0.48, scaleZ: 1.04, seed: 40 + e.idx });
            const yolkMesh = makeMesh(`egg_yolk_center_${e.idx}`, yolkGeo, matEggYolk);
            yolkMesh.position.set(0, 0.006 * S, 0.004 * S);
            eGrp.add(yolkMesh);
            yolkGeo.dispose();
        }

        const narutoGroup = markNamedPart(makeGroup('narutomaki_fishcake'));
        narutoGroup.position.set(0.038 * S, L.brothY + 0.020 * S, -0.068 * S);
        narutoGroup.rotation.set(-0.55, -0.28, 0.12);
        animGroup.add(narutoGroup);

        const narutoPts = makeCogPoints(12, L.rNaruto, L.rNaruto * 0.88, 0.5);
        const narutoGeo = makeBeveledExtrude(narutoPts, 0.011 * S, 0.002 * S, { axis: 'z', bevelSegments: 2 });
        const narutoMesh = makeMesh('narutomaki_disc', narutoGeo, matNarutoBase);
        narutoGroup.add(narutoMesh);
        narutoGeo.dispose();

        mountSurfaceDecal('narutomaki_swirl', narutoMesh, matNarutoDecal, [L.rNaruto * 1.48, L.rNaruto * 1.48], {
            face: '+z', shape: 'circle', surfaceOffset: 0.003, parent: narutoGroup
        });

        const noriConfigs = [
            { idx: 1, pos: [-0.072 * S, L.brothY + 0.036 * S, -0.095 * S], rot: [0.30, 0.42, 0.14] },
            { idx: 2, pos: [-0.022 * S, L.brothY + 0.040 * S, -0.114 * S], rot: [0.34, 0.08, 0.05] }
        ];
        for (const nr of noriConfigs) {
            const noriGeo = makeSubdividedSheet(0.072 * S, 0.105 * S, 0.0035 * S, {
                segX: 4, segY: 4, topWidthRatio: 1.04, bottomWidthRatio: 0.94,
                curveZ: 0.010 * S, pleatAmp: 0.0018 * S, pleatCount: 2, centered: true
            });
            const noriMesh = makeMesh(`nori_seaweed_sheet_${nr.idx}`, noriGeo, matNori);
            noriMesh.position.set(nr.pos[0], nr.pos[1], nr.pos[2]);
            noriMesh.rotation.set(nr.rot[0], nr.rot[1], nr.rot[2]);
            animGroup.add(noriMesh);
            noriGeo.dispose();
        }

        const menmaCoords = [
            [-0.086, 0.012, -0.048, 0.35],
            [-0.068, 0.015, -0.062, 0.58],
            [-0.096, 0.010, -0.026, 0.18]
        ];
        for (let i = 0; i < menmaCoords.length; i++) {
            const [mx, my, mz, ry] = menmaCoords[i];
            const mGeo = makeRoundedBox(0.014 * S, 0.010 * S, 0.056 * S, 0.003 * S, 1, 2.3);
            const mMesh = makeMesh(`menma_bamboo_shoot_${i + 1}`, mGeo, matBamboo);
            mMesh.position.set(mx * S, L.brothY + my * S, mz * S);
            mMesh.rotation.set((rand() - 0.5) * 0.14, ry, (rand() - 0.5) * 0.14);
            animGroup.add(mMesh);
            mGeo.dispose();
        }
    }

    if (hasChopsticksAndSpoon) {
        const stickGroup = markNamedPart(makeGroup('bamboo_chopsticks'));
        animGroup.add(stickGroup);
        for (let i = 0; i < 2; i++) {
            const zOff = (0.062 + i * 0.024) * S;
            const yaw = (i === 0 ? 0.045 : -0.025);
            const c = Math.cos(yaw), s = Math.sin(yaw);
            const xA = -L.rRim * 1.14, xB = L.rRim * 1.24;
            const yStick = L.bowlH + 0.0055 * S;
            const pts = [
                [xA * c, yStick, zOff + xA * s],
                [0, yStick + 0.001 * S, zOff],
                [xB * c, yStick + 0.0015 * S, zOff + xB * s]
            ];
            const stickGeo = makeTaperedTube(pts, [0.0028 * S, 0.0046 * S, 0.0064 * S], 10, 6);
            stickGroup.add(makeMesh(`chopstick_shaft_${i + 1}`, stickGeo, matBamboo));
            stickGeo.dispose();

            const xCap0 = L.rRim * 0.72, xCap1 = L.rRim * 1.25;
            const capPts = [
                [xCap0 * c, yStick + 0.0012 * S, zOff + xCap0 * s],
                [xCap1 * c, yStick + 0.0016 * S, zOff + xCap1 * s]
            ];
            const capGeo = makeTaperedTube(capPts, [0.0060 * S, 0.0068 * S], 6, 6);
            stickGroup.add(makeMesh(`chopstick_lacquer_grip_${i + 1}`, capGeo, matLacquer));
            capGeo.dispose();
        }

        const spoonGroup = markNamedPart(makeGroup('porcelain_renge_spoon'));
        animGroup.add(spoonGroup);
        const spoonHandlePts = [
            [L.rRim * 0.42, L.brothY - 0.002 * S, -0.056 * S],
            [L.rRim * 0.66, L.brothY + 0.032 * S, -0.078 * S],
            [L.rRim * 0.86, L.bowlH + 0.012 * S, -0.096 * S],
            [L.rRim * 1.00, L.bowlH + 0.048 * S, -0.108 * S]
        ];
        const handleGeo = makeTaperedTube(spoonHandlePts, [0.010 * S, 0.009 * S, 0.010 * S, 0.012 * S], 12, 8, { profile: 'strap', aspect: 0.45 });
        spoonGroup.add(makeMesh('renge_spoon_handle', handleGeo, matBowlInner));
        handleGeo.dispose();

        const scoopGeo = makeSmoothBlob(0.030 * S, { wSeg: 12, hSeg: 8, amp: 0.04, scaleX: 1.32, scaleY: 0.44, scaleZ: 0.92, seed: 77 });
        const scoopMesh = makeMesh('renge_spoon_scoop', scoopGeo, matBowlInner);
        scoopMesh.position.set(L.rRim * 0.34, L.brothY - 0.004 * S, -0.048 * S);
        scoopMesh.rotation.set(0.28, -0.72, 0.20);
        spoonGroup.add(scoopMesh);
        scoopGeo.dispose();
    }

    const steamSpecs = [
        [[-0.035, 0.025, 0.010], [-0.048, 0.068, 0.020], [-0.026, 0.112, 0.004], [-0.040, 0.148, -0.008]],
        [[0.016, 0.030, -0.012], [0.032, 0.078, -0.024], [0.010, 0.126, -0.006], [0.024, 0.168, 0.008]],
        [[0.054, 0.022, 0.024], [0.042, 0.060, 0.034], [0.062, 0.098, 0.018], [0.050, 0.130, 0.010]]
    ];
    for (let i = 0; i < steamSpecs.length; i++) {
        const sPts = steamSpecs[i].map(([sx, sy, sz]) => [sx * S, L.brothY + sy * S, sz * S]);
        const sGeo = makeTaperedTube(sPts, [0.004 * S, 0.009 * S, 0.007 * S, 0.002 * S], 12, 6);
        const sMesh = makeMesh(`ramen_steam_wisp_${i + 1}`, sGeo, matSteam, false);
        sMesh.userData.allowFloat = true;
        animGroup.add(sMesh);
        sGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bowlH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_ramen_bowl', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}