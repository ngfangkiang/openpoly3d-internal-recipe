// Asset: garlic_bulb | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'garlic_bulb',
    name: 'Artisan Garlic Bulb',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'culinary_ingredient'],
    sceneTags: ['garlic', 'vegetable', 'food', 'ingredient', 'kitchen', 'farm', 'culinary', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        variety: { type: 'select', group: 'style', default: 'purple_stripe', options: ['purple_stripe', 'ivory_heirloom', 'smoked_roast'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cloveCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 10, step: 1 },
        hasTwineAndTag: { type: 'boolean', group: 'structure', default: true },
        hasLooseCloves: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Purple Stripe Market Bulb',
            values: { variety: 'purple_stripe', accentColor: '', cloveCount: 8, hasTwineAndTag: true, hasLooseCloves: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Heirloom Bulb',
            values: { variety: 'ivory_heirloom', accentColor: '', cloveCount: 6, hasTwineAndTag: false, hasLooseCloves: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Jumbo Harvest Cluster',
            values: { variety: 'purple_stripe', accentColor: '#C93B4B', cloveCount: 10, hasTwineAndTag: true, hasLooseCloves: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Hearth-Roasted Night Bulb',
            values: { variety: 'smoked_roast', accentColor: '#FF9E2C', cloveCount: 8, hasTwineAndTag: true, hasLooseCloves: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Chef Prep Ivory Bulb',
            values: { variety: 'ivory_heirloom', accentColor: '#3B8C5A', cloveCount: 7, hasTwineAndTag: false, hasLooseCloves: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['artisan_onion_bulb', 'rustic_herb_bundle', 'wooden_cutting_board', 'ceramic_mortar_pestle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeRoundedBox, makeSmoothBlob, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const variety = pick(options.variety, ['purple_stripe', 'ivory_heirloom', 'smoked_roast'], 'purple_stripe');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cloveCount = clampInt(options.cloveCount, 6, 10, 8);
    const hasTwineAndTag = options.hasTwineAndTag !== undefined ? Boolean(options.hasTwineAndTag) : true;
    const hasLooseCloves = options.hasLooseCloves !== undefined ? Boolean(options.hasLooseCloves) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ variety, accentColor, cloveCount, hasTwineAndTag, hasLooseCloves, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        purple_stripe: {
            skin: '#F5EDE0',
            husk: '#A9789B',
            peeled: '#F8E7B9',
            root: '#8C6E52',
            stalk: '#E3D3B8',
            twine: '#A88052',
            herb: '#4C9A48',
            tag: '#EAD7B7',
            accent: '#B54B6B'
        },
        ivory_heirloom: {
            skin: '#FAF4E8',
            husk: '#E6D6BC',
            peeled: '#FFF1C9',
            root: '#9A7C5C',
            stalk: '#DFCFAF',
            twine: '#9C7348',
            herb: '#56A846',
            tag: '#F0E1C6',
            accent: '#3B8C5A'
        },
        smoked_roast: {
            skin: '#D6B185',
            husk: '#9E6842',
            peeled: '#E8B86A',
            root: '#5F412B',
            stalk: '#B5895A',
            twine: '#7D5434',
            herb: '#6C8E42',
            tag: '#D8BC92',
            accent: '#FF9E2C'
        }
    };
    const pal = PALETTES[variety] || PALETTES.purple_stripe;
    const accentHex = resolveHex(accentColor, pal.accent);

    const cloveScaleFactor = clamp(8 / cloveCount, 0.82, 1.18, 1.0);
    const L = strictLayout({
        S,
        cloveCount,
        hasTwineAndTag,
        hasLooseCloves,
        bulbH: 0.215 * S,
        stalkH: 0.145 * S,
        rCore: 0.088 * S,
        rCloveOrbit: 0.070 * S,
        rClove: 0.056 * S * cloveScaleFactor,
        rBulbMax: (0.070 + 0.058 * cloveScaleFactor) * S,
        rNeck: 0.036 * S,
        rRoot: 0.068 * S,
        tagW: 0.066 * S,
        tagH: 0.084 * S,
        tagD: 0.008 * S
    });

    const matSkin = makeMat('mat_garlic_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.56, metalness: 0.02,
        aoMode: 'warm', microTexture: true, microKind: 'cloth_fold', normalScale: 0.30,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matHusk = makeMat('mat_garlic_husk', 'secondary_trim', {
        color: pal.husk, roughness: 0.66, metalness: 0.02,
        aoMode: 'warm', microTexture: true, microKind: 'cloth_fold', normalScale: 0.42
    });
    const matPeeled = makeMat('mat_garlic_peeled', 'organic_skin', {
        color: pal.peeled, roughness: 0.20, metalness: 0.04,
        clearcoat: 0.38, clearcoatRoughness: 0.16, aoMode: 'warm'
    });
    const matRoot = makeMat('mat_garlic_root', 'wood_natural', {
        color: pal.root, roughness: 0.88, metalness: 0.0,
        aoMode: 'warm', microTexture: true, microKind: 'cork', normalScale: 0.55
    });
    const matStalk = makeMat('mat_garlic_stalk', 'wood_natural', {
        color: pal.stalk, roughness: 0.72, metalness: 0.01,
        aoMode: 'warm', microTexture: true, microKind: 'cloth_fold', normalScale: 0.38
    });
    const matTwine = makeMat('mat_garlic_twine', 'cloth_accent', {
        color: pal.twine, roughness: 0.84, metalness: 0.0,
        microTexture: true, microKind: 'woven_basket', normalScale: 0.50
    });
    const matHerb = makeMat('mat_garlic_herb', 'organic_skin', {
        color: pal.herb, roughness: 0.36, metalness: 0.02, aoMode: 'warm'
    });
    const matTag = makeMat('mat_garlic_tag', 'wood_natural', {
        color: pal.tag, roughness: 0.78, metalness: 0.0,
        microTexture: true, microKind: 'cloth', normalScale: 0.24
    });
    const matBrass = makeMat('mat_garlic_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSeal = makeMat('mat_garlic_seal', 'emissive_core', {
        color: accentHex, roughness: 0.28, metalness: 0.08,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.25 : 0.08,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.08,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matTagDecal = makeCanvasDecal('mat_garlic_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = Math.max(4, w * 0.03);
        ctx.strokeRect(w * 0.08, h * 0.14, w * 0.84, h * 0.78);
        ctx.fillStyle = accentHex;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.40, w * 0.17, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.42, w * 0.08, h * 0.09, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#4A2F1B';
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ORGANIC', w * 0.5, h * 0.67, w * 0.74);
        ctx.font = `bold ${Math.round(w * 0.16)}px sans-serif`;
        ctx.fillText('GARLIC', w * 0.5, h * 0.81, w * 0.74);
    }, { width: 256, height: 320, roughness: 0.76, metalness: 0.0, alphaTest: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.variety] || PALETTES.purple_stripe;
        const aHex = rHex(applied.accentColor, p.accent);
        if (matByName.mat_garlic_skin) matByName.mat_garlic_skin.color.set(p.skin);
        if (matByName.mat_garlic_husk) matByName.mat_garlic_husk.color.set(p.husk);
        if (matByName.mat_garlic_peeled) matByName.mat_garlic_peeled.color.set(p.peeled);
        if (matByName.mat_garlic_root) matByName.mat_garlic_root.color.set(p.root);
        if (matByName.mat_garlic_stalk) matByName.mat_garlic_stalk.color.set(p.stalk);
        if (matByName.mat_garlic_twine) matByName.mat_garlic_twine.color.set(p.twine);
        if (matByName.mat_garlic_herb) matByName.mat_garlic_herb.color.set(p.herb);
        if (matByName.mat_garlic_tag) matByName.mat_garlic_tag.color.set(p.tag);
        if (matByName.mat_garlic_seal) {
            matByName.mat_garlic_seal.color.set(aHex);
            setDayEmissive(matByName.mat_garlic_seal, aHex, 0.08);
            setNightEmissive(matByName.mat_garlic_seal, aHex, 1.25);
        }
    });

    // 1. Primary Massing: Inner Core + Radial Sculpted Clove Cluster
    const coreGeo = makeLatheProfile([
        [0, 0.012 * S],
        [L.rRoot * 0.86, 0.016 * S],
        [L.rCore * 1.06, L.bulbH * 0.38],
        [L.rCore * 0.92, L.bulbH * 0.72],
        [L.rNeck * 0.92, L.bulbH * 0.98],
        [0, L.bulbH * 1.02]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('garlic_core_body', coreGeo, matSkin)));
    coreGeo.dispose();

    for (let i = 0; i < L.cloveCount; i++) {
        const baseAng = (i / L.cloveCount) * Math.PI * 2 + (rand() - 0.5) * 0.08;
        const cx = Math.cos(baseAng);
        const cz = Math.sin(baseAng);
        const radVar = 0.94 + rand() * 0.14;
        const hVar = 0.96 + rand() * 0.08;
        const orbit = L.rCloveOrbit * radVar;
        const rC = L.rClove * (0.94 + rand() * 0.12);

        const clovePath = [
            [cx * L.rCore * 0.42, 0.018 * S, cz * L.rCore * 0.42],
            [cx * orbit * 0.96, L.bulbH * 0.28 * hVar, cz * orbit * 0.96],
            [cx * orbit * 1.02, L.bulbH * 0.54 * hVar, cz * orbit * 1.02],
            [cx * orbit * 0.64, L.bulbH * 0.80 * hVar, cz * orbit * 0.64],
            [cx * L.rNeck * 0.56, L.bulbH * 0.98, cz * L.rNeck * 0.56]
        ];
        const cloveStations = [
            { t: 0.0, profile: 'circle', scaleX: rC * 0.44, scaleY: rC * 0.50 },
            { t: 0.28, profile: 'circle', scaleX: rC * 0.96, scaleY: rC * 1.06 },
            { t: 0.54, profile: 'circle', scaleX: rC * 1.04, scaleY: rC * 1.12 },
            { t: 0.80, profile: 'circle', scaleX: rC * 0.64, scaleY: rC * 0.70 },
            { t: 1.0, profile: 'circle', scaleX: rC * 0.24, scaleY: rC * 0.26 }
        ];
        const cloveGeo = makeLoftSurface(clovePath, cloveStations, {
            tubularSeg: 10, radialSeg: 10, smoothStep: true, smoothCapNormals: true, normalHint: [cx, 0, cz]
        });
        const cloveMat = i % 3 === 1 ? matHusk : matSkin;
        const cloveMesh = makeMesh(`garlic_clove_${i + 1}`, cloveGeo, cloveMat);
        animGroup.add(i < 3 ? markNamedPart(cloveMesh) : cloveMesh);
        cloveGeo.dispose();
    }

    // Layered papery outer husk strips wrapping shoulder & belly (asymmetric rhythm)
    for (let h = 0; h < 3; h++) {
        const ang = (h * 2.15 + 0.45);
        const cx = Math.cos(ang), cz = Math.sin(ang);
        const tx = -cz, tz = cx;
        const rBelly = L.rBulbMax * 0.96;
        const huskPts = [
            [cx * L.rRoot * 0.85, 0.025 * S, cz * L.rRoot * 0.85],
            [cx * rBelly + tx * 0.012 * S, L.bulbH * 0.42, cz * rBelly + tz * 0.012 * S],
            [cx * rBelly * 0.82 + tx * 0.018 * S, L.bulbH * 0.78, cz * rBelly * 0.82 + tz * 0.018 * S],
            [cx * L.rNeck * 1.24 + tx * 0.006 * S, L.bulbH * 1.02, cz * L.rNeck * 1.24 + tz * 0.006 * S]
        ];
        const huskGeo = makeTaperedTube(
            huskPts,
            [0.016 * S, 0.032 * S, 0.024 * S, 0.010 * S],
            10, 6, { profile: 'ribbon', aspect: 0.22, normalHint: [cx, 0.15, cz] }
        );
        animGroup.add(makeMesh(`garlic_husk_petal_${h + 1}`, huskGeo, matHusk));
        huskGeo.dispose();
    }

    // 2. Secondary Massing: Basal Root Disc, Root Whiskers & Organic Curved Stalk
    const rootDiscGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rRoot * 0.78, 0],
        [L.rRoot * 0.94, 0.012 * S],
        [L.rRoot * 0.86, 0.028 * S],
        [0, 0.030 * S]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('garlic_root_disc', rootDiscGeo, matRoot)));
    rootDiscGeo.dispose();

    for (let r = 0; r < 6; r++) {
        const a = (r / 6) * Math.PI * 2 + (rand() - 0.5) * 0.25;
        const cx = Math.cos(a), cz = Math.sin(a);
        const rLen = (0.022 + rand() * 0.014) * S;
        const wPts = [
            [cx * L.rRoot * 0.56, 0.014 * S, cz * L.rRoot * 0.56],
            [cx * (L.rRoot * 0.82 + rLen * 0.45), 0.009 * S, cz * (L.rRoot * 0.82 + rLen * 0.45)],
            [cx * (L.rRoot * 0.88 + rLen), 0.013 * S, cz * (L.rRoot * 0.88 + rLen)]
        ];
        const wGeo = makeTaperedTube(wPts, [0.0055 * S, 0.0038 * S, 0.0018 * S], 6, 5);
        animGroup.add(makeMesh(`garlic_root_whisker_${r + 1}`, wGeo, matRoot));
        wGeo.dispose();
    }

    const crownCollarGeo = makeLatheProfile([
        [0, L.bulbH * 0.88],
        [L.rNeck * 1.38, L.bulbH * 0.90],
        [L.rNeck * 1.18, L.bulbH * 1.04],
        [L.rNeck * 0.96, L.bulbH * 1.14],
        [0, L.bulbH * 1.14]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('garlic_crown_collar', crownCollarGeo, matHusk)));
    crownCollarGeo.dispose();

    const stalkTipX = -0.026 * S;
    const stalkTipY = L.bulbH + L.stalkH;
    const stalkTipZ = -0.016 * S;
    const stalkPts = [
        [0, L.bulbH * 0.86, 0],
        [-0.004 * S, L.bulbH + L.stalkH * 0.34, -0.003 * S],
        [-0.014 * S, L.bulbH + L.stalkH * 0.72, -0.009 * S],
        [stalkTipX, stalkTipY, stalkTipZ]
    ];
    const stalkGeo = makeTaperedTube(
        stalkPts,
        [L.rNeck * 1.06, L.rNeck * 0.78, L.rNeck * 0.64, L.rNeck * 0.54],
        12, 10, { capEnds: true }
    );
    animGroup.add(markNamedPart(makeMesh('garlic_stalk_neck', stalkGeo, matStalk)));
    stalkGeo.dispose();

    const cutCapGeo = makeLatheProfile([
        [0, 0], [L.rNeck * 0.56, 0], [L.rNeck * 0.52, 0.008 * S], [0, 0.010 * S]
    ], 10);
    const cutCapMesh = makeMesh('garlic_stalk_cut_cap', cutCapGeo, matRoot);
    cutCapMesh.position.set(stalkTipX, stalkTipY - 0.003 * S, stalkTipZ);
    cutCapMesh.rotation.set(-0.18, 0.25, 0.24);
    animGroup.add(cutCapMesh);
    cutCapGeo.dispose();

    // 3. Structure Knob A: Artisan Butcher Twine, Wax Bead, Herb Sprig & Market Tag
    if (L.hasTwineAndTag) {
        const twineY = L.bulbH + L.stalkH * 0.22;
        const rTwine = L.rNeck * 0.94;
        for (let w = 0; w < 2; w++) {
            const pts = [];
            const segs = 16;
            const yOff = twineY + (w - 0.5) * 0.014 * S;
            for (let k = 0; k <= segs; k++) {
                const a = (k / segs) * Math.PI * 2;
                pts.push([Math.cos(a) * rTwine - 0.003 * S, yOff + Math.sin(a * 2) * 0.002 * S, Math.sin(a) * rTwine - 0.002 * S]);
            }
            const wrapGeo = makeTaperedTube(pts, 0.0075 * S, 16, 6, { closed: true });
            animGroup.add(makeMesh(`garlic_twine_wrap_${w + 1}`, wrapGeo, matTwine));
            wrapGeo.dispose();
        }

        const knotGeo = makeSmoothBlob(0.015 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.0, scaleX: 1.2, scaleY: 0.9, scaleZ: 1.0, seed: 11 });
        const knotMesh = markNamedPart(makeMesh('garlic_twine_knot', knotGeo, matTwine));
        knotMesh.position.set(-0.002 * S, twineY, rTwine + 0.004 * S);
        animGroup.add(knotMesh);
        knotGeo.dispose();

        // Localized wax bead seal on knot (<= 10% surface area, glows warmly in nightMode)
        const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.006 * S], [0.014 * S, -0.005 * S], [0.015 * S, 0.005 * S], [0, 0.007 * S]
        ], 12));
        const sealMesh = markNamedPart(makeMesh('garlic_wax_seal', sealGeo, matSeal));
        sealMesh.position.set(-0.002 * S, twineY, rTwine + 0.015 * S);
        sealMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(sealMesh);
        sealGeo.dispose();

        // Fresh herb sprig tucked into the twine wrap on the left-back shoulder
        const herbPts = [
            [-rTwine * 0.72, twineY - 0.022 * S, rTwine * 0.45],
            [-rTwine * 1.15, twineY + 0.028 * S, rTwine * 0.65],
            [-rTwine * 1.55, twineY + 0.072 * S, rTwine * 0.55]
        ];
        const herbStemGeo = makeTaperedTube(herbPts, [0.0045 * S, 0.0038 * S, 0.0022 * S], 8, 5);
        animGroup.add(makeMesh('garlic_herb_stem', herbStemGeo, matHerb));
        herbStemGeo.dispose();

        const leafGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.55, scaleY: 1.55, scaleZ: 0.25, seed: 23 });
        for (const [li, lx, ly, lz, rx, ry, rz] of [
            [1, -rTwine * 1.05, twineY + 0.022 * S, rTwine * 0.64, 0.25, 0.3, 0.72],
            [2, -rTwine * 1.24, twineY + 0.044 * S, rTwine * 0.66, -0.20, -0.4, 0.35],
            [3, -rTwine * 1.42, twineY + 0.060 * S, rTwine * 0.58, 0.15, 0.2, 0.85],
            [4, -rTwine * 1.56, twineY + 0.076 * S, rTwine * 0.54, 0.05, 0.1, 0.55]
        ]) {
            const leaf = makeMesh(`garlic_herb_leaf_${li}`, leafGeo, matHerb);
            leaf.position.set(lx, ly, lz);
            leaf.rotation.set(rx, ry, rz);
            animGroup.add(leaf);
        }
        leafGeo.dispose();

        // Hanging artisan market tag positioned strictly outside L.rBulbMax + clearance
        const tagZ = L.rBulbMax + 0.026 * S;
        const tagX = -0.028 * S;
        const tagY = L.bulbH * 0.66;
        const cordPts = [
            [-0.002 * S, twineY, rTwine + 0.004 * S],
            [tagX * 0.55, twineY - 0.020 * S, (rTwine + tagZ) * 0.55],
            [tagX, tagY + L.tagH * 0.42, tagZ]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0042 * S, 8, 5);
        animGroup.add(makeMesh('garlic_tag_cord', cordGeo, matTwine));
        cordGeo.dispose();

        const tagGeo = makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.003 * S, 1, 2.5);
        const tagMesh = markNamedPart(makeMesh('garlic_market_tag', tagGeo, matTag));
        tagMesh.position.set(tagX, tagY, tagZ);
        tagMesh.rotation.set(-0.08, -0.16, 0.06);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.004 * S, -L.tagD * 0.68], [0.009 * S, -L.tagD * 0.68],
            [0.009 * S, L.tagD * 0.68], [0.004 * S, L.tagD * 0.68]
        ], 10));
        const grommetMesh = makeMesh('garlic_tag_grommet', grommetGeo, matBrass);
        grommetMesh.position.set(0, L.tagH * 0.38, 0);
        grommetMesh.rotation.x = Math.PI * 0.5;
        tagMesh.add(grommetMesh);
        grommetGeo.dispose();

        mountSurfaceDecal('garlic_tag_decal', tagMesh, matTagDecal, [L.tagW * 0.84, L.tagH * 0.80], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: tagMesh
        });
    }

    // 4. Structure Knob B: Two Nestled Loose Cloves (Unpeeled Papery + Freshly Peeled Glossy)
    if (L.hasLooseCloves) {
        const makeSingleCloveGeo = (len, rad) => makeLoftSurface([
            [-len * 0.46, 0.004 * S, 0],
            [-len * 0.14, rad * 0.34, rad * 0.18],
            [len * 0.22, rad * 0.26, rad * 0.12],
            [len * 0.52, -0.004 * S, -rad * 0.16]
        ], [
            { t: 0.0, profile: 'circle', scaleX: rad * 0.42, scaleY: rad * 0.48 },
            { t: 0.35, profile: 'circle', scaleX: rad * 0.96, scaleY: rad * 1.08 },
            { t: 0.70, profile: 'circle', scaleX: rad * 0.74, scaleY: rad * 0.82 },
            { t: 1.0, profile: 'circle', scaleX: rad * 0.18, scaleY: rad * 0.20 }
        ], { tubularSeg: 10, radialSeg: 10, smoothStep: true, smoothCapNormals: true, normalHint: [0, 1, 0] });

        // Unpeeled papery clove nestled snugly against front-right flank (embedded >= 0.012*S)
        const loosePaperyGeo = makeSingleCloveGeo(0.118 * S, 0.032 * S);
        const loosePapery = markNamedPart(makeMesh('garlic_loose_clove_papery', loosePaperyGeo, matHusk));
        loosePapery.position.set(L.rBulbMax * 0.84, 0.030 * S, L.rBulbMax * 0.56);
        loosePapery.rotation.set(0.06, -0.68, -0.08);
        animGroup.add(loosePapery);
        loosePaperyGeo.dispose();

        // Freshly peeled glossy ivory-gold clove nestled against front flank & papery clove
        const loosePeeledGeo = makeSingleCloveGeo(0.106 * S, 0.029 * S);
        const loosePeeled = markNamedPart(makeMesh('garlic_loose_clove_peeled', loosePeeledGeo, matPeeled));
        loosePeeled.position.set(L.rBulbMax * 0.36, 0.027 * S, L.rBulbMax * 0.90);
        loosePeeled.rotation.set(-0.04, 0.42, 0.06);
        animGroup.add(loosePeeled);
        loosePeeledGeo.dispose();

        // Tiny root nub on the unpeeled loose clove
        const nubGeo = makeSmoothBlob(0.010 * S, { wSeg: 6, hSeg: 6, amp: 0.12, seed: 31 });
        const nubMesh = makeMesh('garlic_loose_clove_nub', nubGeo, matRoot);
        nubMesh.position.set(-0.052 * S, 0.002 * S, 0);
        loosePapery.add(nubMesh);
        nubGeo.dispose();
    }

    // 5. Sockets, Colliders & Finalization
    addSocket('pickup_center', animGroup, [0, L.bulbH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_garlic_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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