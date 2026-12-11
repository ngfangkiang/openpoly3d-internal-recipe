// Asset: orchard_red_apple | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi culinary orchard apple with concave stem basin, curved woody stem, sculpted leaves, dew beads & optional oak platter + wedge.
export const meta = {
    id: 'orchard_red_apple',
    name: 'Orchard Crisp Apple',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['apple', 'fruit', 'food', 'orchard', 'consumable', 'pickup', 'culinary', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        variety: { type: 'select', group: 'style', default: 'crimson', options: ['crimson', 'golden', 'emerald', 'enchanted'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        leafCount: { type: 'number', group: 'structure', default: 2, min: 0, max: 2, step: 1 },
        hasSliceAndPlatter: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orchard Harvest Apple',
            values: { variety: 'crimson', accentColor: '', plumpness: 1.0, leafCount: 2, hasSliceAndPlatter: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Granny Smith',
            values: { variety: 'emerald', accentColor: '', plumpness: 0.88, leafCount: 1, hasSliceAndPlatter: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Prize Fair Honeycrisp',
            values: { variety: 'golden', accentColor: '', plumpness: 1.15, leafCount: 2, hasSliceAndPlatter: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Moonlit Enchanted Apple',
            values: { variety: 'enchanted', accentColor: '#FF9E2C', plumpness: 1.04, leafCount: 2, hasSliceAndPlatter: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Bare Orchard Apple',
            values: { variety: 'crimson', accentColor: '#D93848', plumpness: 0.94, leafCount: 0, hasSliceAndPlatter: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rustic_picnic_basket', 'golden_honey_jar', 'warm_apple_pie', 'orchard_wooden_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeGroup,
        makeLatheProfile, makeTaperedTube, makeLoftSurface, makeRoundedBox, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const variety = pick(options.variety, ['crimson', 'golden', 'emerald', 'enchanted'], 'crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plumpness = clamp(options.plumpness, 0.85, 1.18, 1.0);
    const leafCount = clampInt(options.leafCount, 0, 2, 2);
    const hasSliceAndPlatter = options.hasSliceAndPlatter !== undefined ? Boolean(options.hasSliceAndPlatter) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ variety, accentColor, plumpness, leafCount, hasSliceAndPlatter, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        crimson: { skin: '#C93B4B', flesh: '#FFF4DC', leaf: '#4E9E44', vein: '#8CD16B', dew: '#E6F9FF', glow: '#FF9E2C', stickerBg: '#FFF6E5', stickerInk: '#B52B3B' },
        golden: { skin: '#E6B245', flesh: '#FFF7E0', leaf: '#5AA846', vein: '#9BE077', dew: '#FFFDF0', glow: '#FFD166', stickerBg: '#FFF8E8', stickerInk: '#A86E1A' },
        emerald: { skin: '#67B844', flesh: '#F7FCE8', leaf: '#357D3B', vein: '#7ED46A', dew: '#ECFFF4', glow: '#5CE68A', stickerBg: '#F4FFE8', stickerInk: '#2D6B32' },
        enchanted: { skin: '#D44B6A', flesh: '#FFF0E6', leaf: '#3B9E8C', vein: '#7AE8D2', dew: '#FFE8B8', glow: '#FF9E2C', stickerBg: '#FFF4DE', stickerInk: '#8C2D52' }
    };
    const pal = PALETTES[variety] || PALETTES.crimson;
    const skinHex = resolveHex(accentColor, pal.skin);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plumpness,
        platterH: hasSliceAndPlatter ? 0.036 * S : 0,
        platterDishY: hasSliceAndPlatter ? 0.022 * S : 0,
        rPlatter: 0.255 * S,
        appleOffX: hasSliceAndPlatter ? -0.048 * S : 0,
        appleOffZ: hasSliceAndPlatter ? -0.032 * S : 0,
        appleBaseY: hasSliceAndPlatter ? 0.028 * S : 0,
        rApple: 0.132 * S * plumpness,
        appleH: 0.245 * S,
        stemH: 0.088 * S,
        rStemBase: 0.014 * S,
        rStemTip: 0.011 * S,
        sliceX: 0.118 * S,
        sliceZ: 0.092 * S
    });

    const matSkin = makeMat('mat_apple_skin', 'organic_skin', {
        color: skinHex, roughness: 0.22, metalness: 0.02,
        clearcoat: 0.45, clearcoatRoughness: 0.14,
        aoMode: 'warm', aoBottom: 0.62, aoTop: 1.05,
        weathering: roleProfile.weatheringPreset || 'none'
    });
    const matRusset = makeMat('mat_apple_russet', 'wood_natural', {
        color: '#8B5E3C', roughness: 0.86, metalness: 0.0, microKind: 'cork', aoMode: 'warm'
    });
    const matStem = makeMat('mat_apple_stem', 'wood_natural', {
        color: '#6E4726', roughness: 0.78, metalness: 0.02, microKind: 'bark', aoMode: 'warm'
    });
    const matLeaf = makeMat('mat_apple_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.56, metalness: 0.0, aoMode: 'warm', aoBottom: 0.76, aoTop: 1.06
    });
    const matVein = makeMat('mat_apple_vein', 'cloth_accent', {
        color: pal.vein, roughness: 0.50, metalness: 0.0
    });
    const matFlesh = makeMat('mat_apple_flesh', 'organic_skin', {
        color: pal.flesh, roughness: 0.44, metalness: 0.0, aoMode: 'warm'
    });
    const matSeed = makeMat('mat_apple_seed', 'secondary_trim', {
        color: '#4A2B18', roughness: 0.16, metalness: 0.05
    });
    const matDew = makeMat('mat_apple_dew', 'emissive_core', {
        color: pal.dew, roughness: 0.08, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.04,
        dayEmissive: pal.dew, dayEmissiveIntensity: 0.04,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matWood = makeMat('mat_platter_wood', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.74, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matLinen = makeMat('mat_platter_linen', 'cloth_accent', {
        color: '#FFF6E5', roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_platter_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });

    const matSticker = makeCanvasDecal('mat_apple_sticker', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stickerBg;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.stickerInk;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#4E9E44';
        ctx.beginPath();
        ctx.ellipse(w * 0.54, h * 0.28, w * 0.09, w * 0.045, -0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.stickerInk;
        ctx.font = `bold ${Math.round(h * 0.17)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ORCHARD', w * 0.5, h * 0.50, w * 0.68);
        ctx.font = `bold ${Math.round(h * 0.13)}px sans-serif`;
        ctx.fillText('FRESH', w * 0.5, h * 0.69, w * 0.58);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.variety] || PALETTES.crimson;
        const sHex = rHex(applied.accentColor, p.skin);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_apple_skin) matByName.mat_apple_skin.color.set(sHex);
        if (matByName.mat_apple_flesh) matByName.mat_apple_flesh.color.set(p.flesh);
        if (matByName.mat_apple_leaf) matByName.mat_apple_leaf.color.set(p.leaf);
        if (matByName.mat_apple_vein) matByName.mat_apple_vein.color.set(p.vein);
        if (matByName.mat_apple_dew) {
            matByName.mat_apple_dew.color.set(p.dew);
            setDayEmissive(matByName.mat_apple_dew, p.dew, 0.04);
            setNightEmissive(matByName.mat_apple_dew, gHex, 1.35);
        }
    });

    const appleGroup = makeGroup('apple_fruit_group');
    appleGroup.position.set(L.appleOffX, L.appleBaseY, L.appleOffZ);
    animGroup.add(appleGroup);

    const profilePairs = [
        [0, 0.015 * S],
        [L.rApple * 0.16, 0.012 * S],
        [L.rApple * 0.36, 0],
        [L.rApple * 0.64, L.appleH * 0.08],
        [L.rApple * 0.86, L.appleH * 0.24],
        [L.rApple * 0.98, L.appleH * 0.44],
        [L.rApple * 1.03, L.appleH * 0.64],
        [L.rApple * 0.95, L.appleH * 0.82],
        [L.rApple * 0.74, L.appleH * 0.95],
        [L.rApple * 0.48, L.appleH * 1.00],
        [L.rApple * 0.26, L.appleH * 0.92],
        [L.rApple * 0.12, L.appleH * 0.84],
        [0, L.appleH * 0.82]
    ];

    const evalAppleR = (u) => {
        const yTarget = u * L.appleH;
        for (let i = 2; i < 10; i++) {
            const [r0, y0] = profilePairs[i];
            const [r1, y1] = profilePairs[i + 1];
            if (yTarget >= y0 && yTarget <= y1) {
                const t = (yTarget - y0) / Math.max(1e-5, y1 - y0);
                return r0 + (r1 - r0) * t;
            }
        }
        return L.rApple * 0.95;
    };

    const bodyGeo = makeLatheProfile(profilePairs, lodSeg(24, 14), [1.0, 1.0, 0.96]);
    const bodyMesh = markNamedPart(makeMesh('apple_body_main', bodyGeo, matSkin));
    appleGroup.add(bodyMesh);
    bodyGeo.dispose();

    const russetGeo = makeLatheProfile([
        [0, L.appleH * 0.824],
        [L.rApple * 0.13, L.appleH * 0.844],
        [L.rApple * 0.24, L.appleH * 0.908],
        [L.rApple * 0.20, L.appleH * 0.916],
        [0, L.appleH * 0.836]
    ], lodSeg(14, 10));
    appleGroup.add(makeMesh('apple_stem_basin_russet', russetGeo, matRusset));
    russetGeo.dispose();

    const calyxCoreGeo = makeLatheProfile([
        [0, 0.008 * S],
        [L.rApple * 0.15, 0.009 * S],
        [L.rApple * 0.12, 0.022 * S],
        [0, 0.024 * S]
    ], 10);
    appleGroup.add(makeMesh('apple_calyx_core', calyxCoreGeo, matRusset));
    calyxCoreGeo.dispose();

    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2 + 0.2;
        const c = Math.cos(ang), s = Math.sin(ang);
        const sepPts = [
            [c * L.rApple * 0.08, 0.013 * S, s * L.rApple * 0.08],
            [c * L.rApple * 0.18, 0.007 * S, s * L.rApple * 0.18],
            [c * L.rApple * 0.24, 0.011 * S, s * L.rApple * 0.24]
        ];
        const sepGeo = makeTaperedTube(sepPts, [0.007 * S, 0.005 * S, 0.002 * S], 6, 5);
        appleGroup.add(makeMesh(`apple_calyx_sepal_${i + 1}`, sepGeo, matStem));
        sepGeo.dispose();
    }

    const stemPts = [
        [0, L.appleH * 0.79, 0],
        [0.004 * S, L.appleH * 0.92, -0.003 * S],
        [0.016 * S, L.appleH + L.stemH * 0.48, -0.010 * S],
        [0.032 * S, L.appleH + L.stemH * 0.96, -0.016 * S]
    ];
    const stemGeo = makeTaperedTube(stemPts, [L.rStemBase * 1.15, L.rStemBase * 0.78, L.rStemTip * 0.85, L.rStemTip * 1.18], 10, 8);
    appleGroup.add(markNamedPart(makeMesh('apple_stem_main', stemGeo, matStem)));
    stemGeo.dispose();

    const stemKnotGeo = makeRoundedBox(0.016 * S, 0.014 * S, 0.014 * S, 0.005 * S, 1, 2.3);
    const stemKnot = makeMesh('apple_stem_knot', stemKnotGeo, matStem);
    stemKnot.position.set(0.010 * S, L.appleH + L.stemH * 0.24, -0.007 * S);
    stemKnot.rotation.set(0.2, 0.4, -0.3);
    appleGroup.add(stemKnot);
    stemKnotGeo.dispose();

    const stemCapGeo = makeLatheProfile([
        [0, 0], [L.rStemTip * 1.20, 0], [L.rStemTip * 1.12, 0.010 * S], [0, 0.013 * S]
    ], 8);
    const stemCap = makeMesh('apple_stem_tip_cap', stemCapGeo, matRusset);
    stemCap.position.set(0.032 * S, L.appleH + L.stemH * 0.94, -0.016 * S);
    stemCap.rotation.set(-0.18, 0, -0.32);
    appleGroup.add(stemCap);
    stemCapGeo.dispose();

    const dewSpecs = [
        [1, 0.76, 0.55, 0.013 * S],
        [2, 0.66, 0.82, 0.009 * S],
        [3, 0.78, -2.10, 0.011 * S],
        [4, 0.58, -1.55, 0.008 * S]
    ];
    for (const [idx, u, az, rDew] of dewSpecs) {
        const rSurf = evalAppleR(u);
        const dewGeo = new THREE.SphereGeometry(rDew, 10, 8);
        const dewMesh = makeMesh(`apple_dewdrop_${idx}`, dewGeo, matDew, false);
        dewMesh.position.set(Math.sin(az) * (rSurf - rDew * 0.25), u * L.appleH, Math.cos(az) * (rSurf * 0.96 - rDew * 0.25));
        dewMesh.scale.set(1.0, 1.15, 0.85);
        appleGroup.add(dewMesh);
        dewGeo.dispose();
    }

    mountSurfaceDecal('apple_orchard_sticker', bodyMesh, matSticker, [0.068 * S, 0.068 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto',
        offsetUV: [-0.028 * S, 0.024 * S], parent: appleGroup
    });

    const buildLeaf = (idx, dirX, dirZ, lenScale, yawBias) => {
        const len = 0.135 * S * lenScale;
        const wMax = 0.044 * S * lenScale;
        const leafOrigin = [0.010 * S, L.appleH + L.stemH * 0.28, -0.007 * S];
        const petPts = [
            leafOrigin,
            [leafOrigin[0] + dirX * 0.022 * S, leafOrigin[1] + 0.014 * S, leafOrigin[2] + dirZ * 0.022 * S],
            [leafOrigin[0] + dirX * 0.038 * S, leafOrigin[1] + 0.018 * S, leafOrigin[2] + dirZ * 0.038 * S]
        ];
        const petGeo = makeTaperedTube(petPts, [0.0055 * S, 0.0045 * S, 0.0038 * S], 6, 5);
        appleGroup.add(makeMesh(`apple_leaf_petiole_${idx}`, petGeo, matStem));
        petGeo.dispose();

        const bladeGroup = makeGroup(`apple_leaf_host_${idx}`);
        bladeGroup.position.set(petPts[2][0], petPts[2][1], petPts[2][2]);
        bladeGroup.rotation.set(0.18 + (rand() - 0.5) * 0.06, Math.atan2(dirX, dirZ) + yawBias, (rand() - 0.5) * 0.12);
        appleGroup.add(bladeGroup);

        const leafPath = [
            [0, 0, -0.004 * S],
            [0, 0.016 * S * lenScale, len * 0.28],
            [0, 0.018 * S * lenScale, len * 0.58],
            [0, 0.004 * S * lenScale, len * 0.84],
            [0, -0.014 * S * lenScale, len]
        ];
        const leafStations = [
            { t: 0.0, profile: 'circle', scaleX: 0.004 * S, scaleY: 0.004 * S },
            { t: 0.25, profile: 'circle', scaleX: wMax * 0.82, scaleY: 0.0055 * S },
            { t: 0.55, profile: 'circle', scaleX: wMax, scaleY: 0.005 * S },
            { t: 0.82, profile: 'circle', scaleX: wMax * 0.52, scaleY: 0.004 * S },
            { t: 1.0, profile: 'circle', scaleX: 0.002 * S, scaleY: 0.002 * S }
        ];
        const bladeGeo = makeLoftSurface(leafPath, leafStations, {
            tubularSeg: 12, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
        });
        bladeGroup.add(markNamedPart(makeMesh(`apple_leaf_blade_${idx}`, bladeGeo, matLeaf)));
        bladeGeo.dispose();

        const veinPts = leafPath.map(([vx, vy, vz]) => [vx, vy + 0.0038 * S, vz]);
        const veinGeo = makeTaperedTube(veinPts, [0.0038 * S, 0.0032 * S, 0.0024 * S, 0.0014 * S], 8, 5);
        bladeGroup.add(makeMesh(`apple_leaf_midrib_${idx}`, veinGeo, matVein));
        veinGeo.dispose();
    };

    if (leafCount >= 1) buildLeaf(1, 0.82, 0.57, 1.0, 0.12);
    if (leafCount >= 2) buildLeaf(2, -0.78, -0.62, 0.76, -0.18);

    if (hasSliceAndPlatter) {
        const platterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rPlatter * 0.84, 0],
            [L.rPlatter * 0.90, 0.008 * S],
            [L.rPlatter, L.platterH * 0.65],
            [L.rPlatter * 0.98, L.platterH],
            [L.rPlatter * 0.90, L.platterH],
            [L.rPlatter * 0.86, L.platterDishY],
            [0, L.platterDishY]
        ], lodSeg(24, 16)));
        animGroup.add(markNamedPart(makeMesh('platter_wood_base', platterGeo, matWood)));
        platterGeo.dispose();

        const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rPlatter * 0.975, L.platterH * 0.56],
            [L.rPlatter * 1.008, L.platterH * 0.58],
            [L.rPlatter * 1.008, L.platterH * 0.76],
            [L.rPlatter * 0.975, L.platterH * 0.78]
        ], lodSeg(24, 16)));
        animGroup.add(makeMesh('platter_brass_rim_band', rimBandGeo, matBrass));
        rimBandGeo.dispose();

        const linenGeo = makeRoundedBox(0.22 * S, 0.008 * S, 0.22 * S, 0.003 * S, 1, 2.2);
        const linenMesh = makeMesh('platter_linen_napkin', linenGeo, matLinen);
        linenMesh.position.set(-0.025 * S, L.platterDishY + 0.004 * S, -0.015 * S);
        linenMesh.rotation.y = 0.34;
        animGroup.add(linenMesh);
        linenGeo.dispose();

        const sliceGroup = makeGroup('apple_slice_group');
        sliceGroup.position.set(L.sliceX, L.platterDishY + 0.002 * S, L.sliceZ);
        sliceGroup.rotation.set(0, -0.58, 0.14);
        animGroup.add(sliceGroup);

        const rSlice = 0.078 * S;
        const fleshPts = [];
        for (let i = 0; i <= 8; i++) {
            const a = -Math.PI * 0.42 + (i / 8) * Math.PI * 0.84;
            fleshPts.push([Math.sin(a) * rSlice, (1 - Math.cos(a)) * rSlice * 0.78 + 0.004 * S]);
        }
        fleshPts.push([0, 0.056 * S]);
        const fleshGeo = makeBeveledExtrude(fleshPts, 0.032 * S, 0.004 * S, { bevelSegments: 2 });
        sliceGroup.add(markNamedPart(makeMesh('slice_wedge_flesh', fleshGeo, matFlesh)));
        fleshGeo.dispose();

        const skinPts = [];
        for (let i = 0; i <= 8; i++) {
            const a = -Math.PI * 0.42 + (i / 8) * Math.PI * 0.84;
            skinPts.push([Math.sin(a) * (rSlice + 0.006 * S), (1 - Math.cos(a)) * (rSlice + 0.006 * S) * 0.78 - 0.001 * S]);
        }
        for (let i = 8; i >= 0; i--) {
            const a = -Math.PI * 0.42 + (i / 8) * Math.PI * 0.84;
            skinPts.push([Math.sin(a) * (rSlice - 0.003 * S), (1 - Math.cos(a)) * (rSlice - 0.003 * S) * 0.78 + 0.006 * S]);
        }
        const skinGeo = makeBeveledExtrude(skinPts, 0.036 * S, 0.003 * S, { bevelSegments: 1 });
        sliceGroup.add(makeMesh('slice_wedge_skin', skinGeo, matSkin));
        skinGeo.dispose();

        const pocketGeo = makeRoundedBox(0.020 * S, 0.016 * S, 0.036 * S, 0.005 * S, 1, 2.2);
        const pocketMesh = makeMesh('slice_wedge_core_pocket', pocketGeo, matRusset);
        pocketMesh.position.set(0, 0.044 * S, 0);
        sliceGroup.add(pocketMesh);
        pocketGeo.dispose();

        const seedGeo = makeLatheProfile([
            [0, -0.007 * S], [0.0045 * S, -0.003 * S], [0.0035 * S, 0.004 * S], [0, 0.008 * S]
        ], 8);
        for (const [si, sz] of [[1, 0.016 * S], [2, -0.016 * S]]) {
            const seedMesh = makeMesh(`slice_wedge_seed_${si}`, seedGeo, matSeed);
            seedMesh.position.set(0.002 * S, 0.044 * S, sz);
            seedMesh.rotation.set(0.25, 0, -0.35);
            sliceGroup.add(seedMesh);
        }
        seedGeo.dispose();

        const tagGeo = makeRoundedBox(0.068 * S, 0.006 * S, 0.044 * S, 0.002 * S, 1, 2.2);
        const tagMesh = makeMesh('platter_orchard_tag', tagGeo, matLinen);
        tagMesh.position.set(-0.125 * S, L.platterDishY + 0.011 * S, 0.132 * S);
        tagMesh.rotation.y = 0.42;
        animGroup.add(tagMesh);
        tagGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [L.appleOffX, L.appleBaseY + L.appleH * 0.5, L.appleOffZ], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_apple_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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