// Asset: tropical_coconut | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'tropical_coconut',
    name: 'Tropical Fresh Coconut',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food', 'tropical_drink'],
    sceneTags: ['coconut', 'tropical', 'fruit', 'drink', 'food', 'beach', 'island', 'vinyl_chibi'],
    region: ['southeast_asia', 'tropical_island'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        variety: { type: 'select', group: 'style', default: 'young_green', options: ['young_green', 'husked_brown', 'golden_king'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        prepStyle: { type: 'select', group: 'structure', default: 'drink_open', options: ['drink_open', 'whole_intact'] },
        hasGarnish: { type: 'boolean', group: 'structure', default: true },
        bodyHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Young Green Drink', values: { variety: 'young_green', accentColor: '', prepStyle: 'drink_open', hasGarnish: true, bodyHeight: 1.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Husked Brown Nut', values: { variety: 'husked_brown', accentColor: '', prepStyle: 'whole_intact', hasGarnish: false, bodyHeight: 0.88, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Grand King Coconut', values: { variety: 'golden_king', accentColor: '', prepStyle: 'drink_open', hasGarnish: true, bodyHeight: 1.18, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Bioluminescent Tiki', values: { variety: 'young_green', accentColor: '#00E5FF', prepStyle: 'drink_open', hasGarnish: true, bodyHeight: 1.05, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Whole Island Harvest', values: { variety: 'husked_brown', accentColor: '#FF6B6B', prepStyle: 'whole_intact', hasGarnish: true, bodyHeight: 1.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tropical_pineapple_drink', 'mango_sticky_rice_bowl', 'banana_leaf_platter', 'bamboo_tiki_mug'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeTaperedTube,
        makeRoundedBox, makeCurvedPatch, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const variety = pick(options.variety, ['young_green', 'husked_brown', 'golden_king'], 'young_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const prepStyle = pick(options.prepStyle, ['drink_open', 'whole_intact'], 'drink_open');
    const hasGarnish = options.hasGarnish !== undefined ? Boolean(options.hasGarnish) : true;
    const bodyHeight = clamp(options.bodyHeight, 0.85, 1.2, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ variety, accentColor, prepStyle, hasGarnish, bodyHeight, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        young_green: {
            husk: '#57A844', pith: '#E8D7B2', meat: '#FFF9EE', water: '#D8F5F0',
            accent: '#FF5C77', leaf: '#35883D', eye: '#3E2616', huskRough: 0.72
        },
        husked_brown: {
            husk: '#6E4526', pith: '#A8794B', meat: '#FFF8EC', water: '#E4F4F2',
            accent: '#FF8C42', leaf: '#3B8C46', eye: '#2C180C', huskRough: 0.86
        },
        golden_king: {
            husk: '#E69A2E', pith: '#F0DFB8', meat: '#FFFDF5', water: '#FFECC2',
            accent: '#2CC2A5', leaf: '#2E7D3B', eye: '#4A2C14', huskRough: 0.68
        }
    };
    const pal = PALETTES[variety] || PALETTES.young_green;
    const accentHex = resolveHex(accentColor, pal.accent);
    const nightGlowHex = resolveHex(accentColor, '#4CE8D8');

    const L = strictLayout({
        S,
        baseY: hasGarnish ? 0.014 * S : 0,
        rBody: 0.148 * S,
        bodyH: 0.31 * bodyHeight * S,
        cutY: (hasGarnish ? 0.014 * S : 0) + 0.245 * bodyHeight * S,
        rOpenOuter: 0.098 * S,
        rMeatInner: 0.072 * S,
        rCoaster: 0.162 * S,
        coasterH: 0.022 * S,
        rStraw: 0.0085 * S,
        umbrellaStickH: 0.185 * S,
        rUmbrella: 0.078 * S
    });

    const isBrown = variety === 'husked_brown';
    const matHusk = makeMat('mat_coconut_husk', 'organic_skin', {
        color: pal.husk, roughness: pal.huskRough, metalness: 0.02,
        aoMode: 'warm', microKind: isBrown ? 'bark' : 'hide_wrinkle', normalScale: isBrown ? 0.55 : 0.25
    });
    const matPith = makeMat('mat_coconut_pith', 'wood_natural', {
        color: pal.pith, roughness: 0.82, metalness: 0.0, microKind: 'cork', normalScale: 0.35
    });
    const matMeat = makeMat('mat_coconut_meat', 'organic_skin', {
        color: pal.meat, roughness: 0.44, metalness: 0.02, aoMode: 'warm'
    });
    const matWater = makeMat('mat_coconut_water', 'emissive_core', {
        color: pal.water, roughness: 0.10, metalness: 0.08,
        emissive: nightMode ? nightGlowHex : pal.water,
        emissiveIntensity: nightMode ? 1.05 : 0.08,
        dayEmissive: pal.water, dayEmissiveIntensity: 0.08,
        nightEmissive: nightGlowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });
    const matIce = makeMat('mat_coconut_ice', 'glass_clear', {
        color: '#E6F9FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false
    });
    const matLeaf = makeMat('mat_coconut_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.52, metalness: 0.02, aoMode: 'warm'
    });
    const matBamboo = makeMat('mat_coconut_bamboo', 'wood_natural', {
        color: '#D4A85E', roughness: 0.64, metalness: 0.02, microKind: 'wood'
    });
    const matCoaster = makeMat('mat_coconut_coaster', 'wood_natural', {
        color: '#B5834B', roughness: 0.78, metalness: 0.02, microKind: 'woven_basket', normalScale: 0.45
    });
    const matAccent = makeMat('mat_coconut_accent', 'cloth_accent', {
        color: accentHex, roughness: 0.46, metalness: 0.04, aoMode: 'warm'
    });
    const matEye = makeMat('mat_coconut_eye', 'stone_mineral', {
        color: pal.eye, roughness: 0.88, metalness: 0.0
    });
    const matBrass = makeMat('mat_coconut_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matFlowerCore = makeMat('mat_coconut_flower_core', 'emissive_core', {
        color: '#FFB833', roughness: 0.36, metalness: 0.04,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.25 : 0.12,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.12,
        nightEmissive: '#FFAE38', nightEmissiveIntensity: 1.25
    });

    const matStampDecal = makeCanvasDecal('mat_coconut_stamp', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3B8C5A';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.08, w * 0.13, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#2E6F40';
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FRESH', cx, cy + h * 0.15, w * 0.66);
        ctx.fillStyle = '#9C6B3F';
        ctx.font = `bold ${Math.round(w * 0.095)}px sans-serif`;
        ctx.fillText('100% ISLAND', cx, cy + h * 0.29, w * 0.62);
    }, { size: 256, clipCircle: true, roughness: 0.55, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.variety] || PALETTES.young_green;
        const acc = rHex(applied.accentColor, p.accent);
        const glow = rHex(applied.accentColor, '#4CE8D8');
        if (matByName.mat_coconut_husk) matByName.mat_coconut_husk.color.set(p.husk);
        if (matByName.mat_coconut_pith) matByName.mat_coconut_pith.color.set(p.pith);
        if (matByName.mat_coconut_meat) matByName.mat_coconut_meat.color.set(p.meat);
        if (matByName.mat_coconut_leaf) matByName.mat_coconut_leaf.color.set(p.leaf);
        if (matByName.mat_coconut_eye) matByName.mat_coconut_eye.color.set(p.eye);
        if (matByName.mat_coconut_accent) matByName.mat_coconut_accent.color.set(acc);
        if (matByName.mat_coconut_water) {
            matByName.mat_coconut_water.color.set(p.water);
            setDayEmissive(matByName.mat_coconut_water, p.water, 0.08);
            setNightEmissive(matByName.mat_coconut_water, glow, 1.05);
        }
        if (matByName.mat_coconut_flower_core) {
            setDayEmissive(matByName.mat_coconut_flower_core, '#FF9E2C', 0.12);
            setNightEmissive(matByName.mat_coconut_flower_core, '#FFAE38', 1.25);
        }
    });

    const evalBodyR = (u) => {
        const t = Math.max(0, Math.min(1, u));
        return L.rBody * (0.56 + 0.44 * Math.sin(Math.pow(t, 0.78) * Math.PI));
    };

    const yBot = L.baseY;
    let bodyMesh;

    if (prepStyle === 'drink_open') {
        const huskGeo = makeLatheProfile([
            [0, yBot],
            [L.rBody * 0.56, yBot],
            [L.rBody * 0.88, yBot + L.bodyH * 0.16],
            [L.rBody, yBot + L.bodyH * 0.44],
            [L.rBody * 0.94, yBot + L.bodyH * 0.68],
            [L.rOpenOuter * 1.14, L.cutY - 0.022 * S],
            [L.rOpenOuter, L.cutY],
            [L.rMeatInner, L.cutY],
            [L.rMeatInner, L.cutY - 0.045 * S],
            [0, L.cutY - 0.045 * S]
        ], 20);
        bodyMesh = markNamedPart(makeMesh('coconut_husk_body', huskGeo, matHusk));
        animGroup.add(bodyMesh);
        huskGeo.dispose();

        const pithGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rOpenOuter * 0.96, L.cutY - 0.004 * S],
            [L.rOpenOuter * 1.15, L.cutY - 0.020 * S],
            [L.rOpenOuter * 1.03, L.cutY + 0.008 * S],
            [L.rMeatInner * 1.04, L.cutY + 0.008 * S],
            [L.rMeatInner * 1.04, L.cutY - 0.004 * S]
        ], 18));
        animGroup.add(markNamedPart(makeMesh('coconut_shaved_pith_rim', pithGeo, matPith)));
        pithGeo.dispose();

        const meatGeo = makeLatheProfile([
            [0, L.cutY - 0.042 * S],
            [L.rMeatInner * 0.96, L.cutY - 0.042 * S],
            [L.rMeatInner * 1.02, L.cutY + 0.012 * S],
            [L.rMeatInner * 0.80, L.cutY + 0.014 * S],
            [L.rMeatInner * 0.78, L.cutY - 0.032 * S],
            [0, L.cutY - 0.032 * S]
        ], 18);
        animGroup.add(markNamedPart(makeMesh('coconut_meat_bowl', meatGeo, matMeat)));
        meatGeo.dispose();

        const waterY = L.cutY - 0.010 * S;
        const waterGeo = makeLatheProfile([
            [0, waterY - 0.014 * S],
            [L.rMeatInner * 0.78, waterY - 0.014 * S],
            [L.rMeatInner * 0.78, waterY],
            [L.rMeatInner * 0.42, waterY + 0.002 * S],
            [0, waterY + 0.002 * S]
        ], 16);
        animGroup.add(markNamedPart(makeMesh('coconut_water_pool', waterGeo, matWater, false)));
        waterGeo.dispose();

        const meniscusGeo = makeLatheProfile([
            [L.rMeatInner * 0.66, waterY + 0.001 * S],
            [L.rMeatInner * 0.79, waterY + 0.001 * S],
            [L.rMeatInner * 0.79, waterY + 0.007 * S],
            [L.rMeatInner * 0.72, waterY + 0.005 * S]
        ], 16);
        animGroup.add(makeMesh('coconut_water_meniscus', meniscusGeo, matWater, false));
        meniscusGeo.dispose();

        const iceSpecs = [
            [-0.022 * S, waterY + 0.002 * S, 0.016 * S, 0.028 * S, [0.22, 0.45, -0.18]],
            [0.018 * S, waterY + 0.001 * S, 0.024 * S, 0.025 * S, [-0.15, 1.10, 0.24]],
            [-0.014 * S, waterY + 0.000 * S, -0.022 * S, 0.026 * S, [0.18, -0.62, 0.14]]
        ];
        for (const [idx, [ix, iy, iz, isz, irot]] of iceSpecs.entries()) {
            const iceGeo = makeRoundedBox(isz, isz * 0.86, isz, isz * 0.22, 2, 2.3);
            const ice = makeMesh(`coconut_ice_cube_${idx + 1}`, iceGeo, matIce, false);
            ice.position.set(ix, iy, iz);
            ice.rotation.set(irot[0], irot[1], irot[2]);
            animGroup.add(ice);
            iceGeo.dispose();
        }

        for (const [idx, [mx, mz, myRot, mzRot]] of [
            [-0.036 * S, -0.004 * S, 0.45, 0.35],
            [-0.024 * S, 0.026 * S, -0.35, -0.22]
        ].entries()) {
            const mintGeo = makeCurvedPatch(0.032 * S, 0.022 * S, 0.004 * S, 0.005 * S, 0.004 * S, { oval: 0.9 });
            const mint = makeMesh(`coconut_mint_leaf_${idx + 1}`, mintGeo, matLeaf);
            mint.position.set(mx, waterY + 0.008 * S, mz);
            mint.rotation.set(-Math.PI * 0.36, myRot, mzRot);
            animGroup.add(mint);
            mintGeo.dispose();
        }

        const strawPts = [
            [-0.012 * S, waterY - 0.018 * S, -0.006 * S],
            [-0.024 * S, L.cutY + 0.055 * S, -0.012 * S],
            [-0.036 * S, L.cutY + 0.115 * S, -0.014 * S],
            [-0.072 * S, L.cutY + 0.132 * S, 0.004 * S],
            [-0.106 * S, L.cutY + 0.136 * S, 0.020 * S]
        ];
        const strawGeo = makeTaperedTube(strawPts, L.rStraw, 14, 10);
        animGroup.add(markNamedPart(makeMesh('coconut_straw_shaft', strawGeo, matBamboo)));
        strawGeo.dispose();

        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rStraw * 0.92, 0], [L.rStraw * 1.32, 0.003 * S],
            [L.rStraw * 1.32, 0.015 * S], [L.rStraw * 0.92, 0.018 * S]
        ], 12));
        const strawBand = makeMesh('coconut_straw_band', bandGeo, matBrass);
        strawBand.position.set(-0.025 * S, L.cutY + 0.052 * S, -0.012 * S);
        strawBand.rotation.set(0.06, 0, 0.19);
        animGroup.add(strawBand);
        bandGeo.dispose();

        for (const [idx, [sx, sy, sz, rz]] of [
            [-0.018 * S, L.cutY + 0.022 * S, -0.009 * S, 0.19],
            [-0.030 * S, L.cutY + 0.084 * S, -0.013 * S, 0.19],
            [-0.078 * S, L.cutY + 0.133 * S, 0.008 * S, 1.38]
        ].entries()) {
            const stripeGeo = makeLatheProfile([
                [L.rStraw * 0.96, 0], [L.rStraw * 1.18, 0.002 * S],
                [L.rStraw * 1.18, 0.012 * S], [L.rStraw * 0.96, 0.014 * S]
            ], 10);
            const stripe = makeMesh(`coconut_straw_stripe_${idx + 1}`, stripeGeo, matAccent);
            stripe.position.set(sx, sy, sz);
            stripe.rotation.set(0.04, 0, rz);
            animGroup.add(stripe);
            stripeGeo.dispose();
        }
    } else {
        const wholeGeo = makeLatheProfile([
            [0, yBot],
            [L.rBody * 0.50, yBot],
            [L.rBody * 0.86, yBot + L.bodyH * 0.18],
            [L.rBody, yBot + L.bodyH * 0.46],
            [L.rBody * 0.92, yBot + L.bodyH * 0.72],
            [L.rBody * 0.66, yBot + L.bodyH * 0.90],
            [L.rBody * 0.28, yBot + L.bodyH * 0.98],
            [0, yBot + L.bodyH]
        ], 20);
        bodyMesh = markNamedPart(makeMesh('coconut_husk_body', wholeGeo, matHusk));
        animGroup.add(bodyMesh);
        wholeGeo.dispose();

        const crownY = yBot + L.bodyH * 0.95;
        const calyxGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, crownY - 0.016 * S],
            [L.rBody * 0.36, crownY - 0.010 * S],
            [L.rBody * 0.30, crownY + 0.016 * S],
            [L.rBody * 0.14, crownY + 0.022 * S],
            [0, crownY + 0.022 * S]
        ], 14));
        animGroup.add(markNamedPart(makeMesh('coconut_calyx_hub', calyxGeo, matPith)));
        calyxGeo.dispose();

        for (let i = 0; i < 5; i++) {
            const a = (i / 5) * Math.PI * 2 + 0.2;
            const sepGeo = makeCurvedPatch(0.052 * S, 0.046 * S, 0.008 * S, 0.008 * S, 0.010 * S, { oval: 0.85 });
            const sep = makeMesh(`coconut_sepal_${i + 1}`, sepGeo, matLeaf);
            sep.position.set(Math.cos(a) * L.rBody * 0.30, crownY - 0.004 * S, Math.sin(a) * L.rBody * 0.30);
            sep.rotation.set(0.45 + (rand() - 0.5) * 0.08, -a + Math.PI * 0.5, (rand() - 0.5) * 0.06);
            animGroup.add(sep);
            sepGeo.dispose();
        }

        const stemGeo = makeTaperedTube([
            [0, crownY + 0.004 * S, 0],
            [0.006 * S, crownY + 0.036 * S, -0.005 * S],
            [0.016 * S, crownY + 0.064 * S, -0.010 * S]
        ], [0.016 * S, 0.013 * S, 0.011 * S], 8, 8);
        animGroup.add(markNamedPart(makeMesh('coconut_stem_stub', stemGeo, matPith)));
        stemGeo.dispose();

        const eyeSpecs = [
            [-0.28, 0.70, 0.019 * S],
            [0.28, 0.70, 0.019 * S],
            [0.0, 0.56, 0.022 * S]
        ];
        for (const [idx, [az, uH, rEye]] of eyeSpecs.entries()) {
            const rSurf = evalBodyR(uH);
            const ey = yBot + L.bodyH * uH;
            const ex = Math.sin(az) * (rSurf - 0.004 * S);
            const ez = Math.cos(az) * (rSurf - 0.004 * S);
            const eyeGeo = makeLatheProfile([
                [0, 0], [rEye, 0], [rEye * 0.92, 0.010 * S], [0, 0.012 * S]
            ], 10);
            const eyeMesh = makeMesh(`coconut_eye_${idx + 1}`, eyeGeo, matEye);
            eyeMesh.position.set(ex, ey, ez);
            eyeMesh.rotation.set(Math.PI * 0.42, az, 0);
            animGroup.add(eyeMesh);
            eyeGeo.dispose();

            const rimGeo = makeLatheProfile([
                [rEye * 0.85, 0], [rEye * 1.28, 0.003 * S],
                [rEye * 1.24, 0.010 * S], [rEye * 0.88, 0.010 * S]
            ], 10);
            const rimMesh = makeMesh(`coconut_eye_rim_${idx + 1}`, rimGeo, matPith);
            rimMesh.position.set(ex, ey, ez);
            rimMesh.rotation.set(Math.PI * 0.42, az, 0);
            animGroup.add(rimMesh);
            rimGeo.dispose();
        }

        const twineGeo = wrapRibbonOnSurface(
            (y) => evalBodyR((y - yBot) / L.bodyH),
            yBot + L.bodyH * 0.36,
            yBot + L.bodyH * 0.43,
            { turns: 2, samples: 40, thickness: 0.006 * S, width: 0.010 * S, embed: 0.002 * S, profile: 'round' }
        );
        animGroup.add(makeMesh('coconut_twine_wrap', twineGeo, matCoaster));
        twineGeo.dispose();
    }

    const basePadGeo = makeLatheProfile([
        [0, yBot], [L.rBody * 0.58, yBot], [L.rBody * 0.56, yBot + 0.014 * S], [0, yBot + 0.014 * S]
    ], 16);
    animGroup.add(makeMesh('coconut_base_pad', basePadGeo, matPith));
    basePadGeo.dispose();

    const maxRibU = prepStyle === 'drink_open' ? 0.76 : 0.90;
    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2 + Math.PI / 3;
        const c = Math.cos(ang), s = Math.sin(ang);
        const pts = [];
        for (let k = 0; k <= 6; k++) {
            const u = 0.08 + (k / 6) * (maxRibU - 0.08);
            const r = evalBodyR(u) - 0.003 * S;
            pts.push([c * r, yBot + L.bodyH * u, s * r]);
        }
        const ribGeo = makeTaperedTube(pts, [0.008 * S, 0.012 * S, 0.007 * S], 10, 6, { profile: 'd_trim' });
        animGroup.add(makeMesh(`coconut_ridge_${i + 1}`, ribGeo, matHusk));
        ribGeo.dispose();
    }

    mountSurfaceDecal('coconut_front_decal', bodyMesh, matStampDecal, [0.068 * S, 0.068 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S,
        offsetUV: [0, -0.02 * S], conformToSurface: 'auto', parent: animGroup
    });

    if (hasGarnish) {
        const coasterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCoaster * 0.94, 0], [L.rCoaster, L.coasterH * 0.55],
            [L.rCoaster * 0.96, L.coasterH], [L.rCoaster * 0.72, L.coasterH],
            [L.rCoaster * 0.68, L.coasterH * 0.68], [0, L.coasterH * 0.68]
        ], 20));
        animGroup.add(markNamedPart(makeMesh('coconut_coaster_base', coasterGeo, matCoaster)));
        coasterGeo.dispose();

        const coasterRimGeo = makeLatheProfile([
            [L.rCoaster * 0.92, L.coasterH * 0.50], [L.rCoaster * 1.04, L.coasterH * 0.65],
            [L.rCoaster * 1.02, L.coasterH * 1.05], [L.rCoaster * 0.90, L.coasterH * 1.05]
        ], 20);
        animGroup.add(makeMesh('coconut_coaster_rim', coasterRimGeo, matBamboo));
        coasterRimGeo.dispose();

        for (const [idx, [ang, len, wid]] of [
            [0.65, 0.145 * S, 0.068 * S],
            [-2.25, 0.130 * S, 0.060 * S]
        ].entries()) {
            const leafGeo = makeCurvedPatch(wid, len, 0.006 * S, 0.008 * S, -0.012 * S, { oval: 0.88 });
            const leaf = makeMesh(`coconut_base_leaf_${idx + 1}`, leafGeo, matLeaf);
            leaf.position.set(Math.cos(ang) * L.rCoaster * 0.76, L.coasterH + 0.004 * S, Math.sin(ang) * L.rCoaster * 0.76);
            leaf.rotation.set(Math.PI * 0.44, -ang + Math.PI * 0.5, (rand() - 0.5) * 0.08);
            animGroup.add(leaf);
            leafGeo.dispose();
        }

        const flowerGrp = makeGroup('coconut_flower_grp');
        const flAz = 0.62;
        const flU = prepStyle === 'drink_open' ? 0.64 : 0.58;
        const flR = evalBodyR(flU) + 0.004 * S;
        flowerGrp.position.set(Math.sin(flAz) * flR, yBot + L.bodyH * flU, Math.cos(flAz) * flR);
        flowerGrp.rotation.set(-0.22, flAz, 0.15);
        animGroup.add(flowerGrp);

        const coreGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
        flowerGrp.add(makeMesh('coconut_flower_core', coreGeo, matFlowerCore));
        coreGeo.dispose();

        for (let i = 0; i < 5; i++) {
            const pa = (i / 5) * Math.PI * 2;
            const petGeo = makeCurvedPatch(0.024 * S, 0.032 * S, 0.005 * S, 0.004 * S, 0.004 * S, { oval: 0.92 });
            const pet = makeMesh(`coconut_flower_petal_${i + 1}`, petGeo, matMeat);
            pet.position.set(Math.cos(pa) * 0.020 * S, Math.sin(pa) * 0.020 * S, -0.002 * S);
            pet.rotation.set(0.18, 0, pa - Math.PI * 0.5);
            flowerGrp.add(pet);
            petGeo.dispose();
        }

        if (prepStyle === 'drink_open') {
            const umbGrp = makeGroup('coconut_umbrella_grp');
            umbGrp.position.set(L.rMeatInner * 0.44, L.cutY - 0.032 * S, -L.rMeatInner * 0.24);
            umbGrp.rotation.set(-0.18, 0.32, -0.34);
            animGroup.add(umbGrp);

            const stickGeo = makeTaperedTube([
                [0, 0, 0],
                [0, L.umbrellaStickH, 0]
            ], 0.0036 * S, 6, 8);
            umbGrp.add(markNamedPart(makeMesh('coconut_umbrella_stick', stickGeo, matBamboo)));
            stickGeo.dispose();

            const canopyGeo = makeLatheProfile([
                [0, L.umbrellaStickH + 0.004 * S],
                [L.rUmbrella * 0.42, L.umbrellaStickH - 0.008 * S],
                [L.rUmbrella, L.umbrellaStickH - 0.028 * S],
                [L.rUmbrella * 0.94, L.umbrellaStickH - 0.034 * S],
                [0, L.umbrellaStickH - 0.006 * S]
            ], 12);
            umbGrp.add(markNamedPart(makeMesh('coconut_umbrella_canopy', canopyGeo, matAccent)));
            canopyGeo.dispose();

            const finialGeo = makeLatheProfile([
                [0, L.umbrellaStickH + 0.002 * S],
                [0.007 * S, L.umbrellaStickH + 0.006 * S],
                [0.005 * S, L.umbrellaStickH + 0.016 * S],
                [0, L.umbrellaStickH + 0.018 * S]
            ], 8);
            umbGrp.add(makeMesh('coconut_umbrella_finial', finialGeo, matBamboo));
            finialGeo.dispose();

            for (let i = 0; i < 4; i++) {
                const ra = (i / 4) * Math.PI * 2;
                const ribGeo = makeTaperedTube([
                    [0, L.umbrellaStickH + 0.004 * S, 0],
                    [Math.cos(ra) * L.rUmbrella * 0.98, L.umbrellaStickH - 0.027 * S, Math.sin(ra) * L.rUmbrella * 0.98]
                ], 0.0028 * S, 4, 6);
                umbGrp.add(makeMesh(`coconut_umbrella_rib_${i + 1}`, ribGeo, matMeat));
                ribGeo.dispose();
            }
        }
    }

    addSocket('pickup_center', animGroup, [0, L.baseY + L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_coconut_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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