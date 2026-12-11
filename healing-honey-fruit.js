// Asset: healing_honey_fruit | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Style: vinyl_chibi
// Culinary healing pickup: sculpted honey-glazed fruit, honeycomb crown, leaf platter & glowing nectar core.

export const meta = {
    id: 'healing_honey_fruit',
    name: 'Healing Honey Fruit',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food', 'healing_item'],
    sceneTags: ['fruit', 'honey', 'healing', 'food', 'pickup', 'consumable', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amber_blossom', options: ['amber_blossom', 'crimson_nectar', 'jade_dew'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fruitHeight: { type: 'number', group: 'proportion', default: 0.30, min: 0.24, max: 0.38, step: 0.02 },
        hasHoneycombCrown: { type: 'boolean', group: 'structure', default: true },
        hasLeafPlatter: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Amber Honey Fruit',
            values: { colorway: 'amber_blossom', accentColor: '', fruitHeight: 0.30, hasHoneycombCrown: true, hasLeafPlatter: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Wild Jade Berry',
            values: { colorway: 'jade_dew', accentColor: '', fruitHeight: 0.24, hasHoneycombCrown: false, hasLeafPlatter: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Royal Feast Fruit',
            values: { colorway: 'amber_blossom', accentColor: '#FFAE2B', fruitHeight: 0.38, hasHoneycombCrown: true, hasLeafPlatter: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Moonlit Nectar Glow',
            values: { colorway: 'amber_blossom', accentColor: '#FFB833', fruitHeight: 0.32, hasHoneycombCrown: true, hasLeafPlatter: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Crimson Nectar Fruit',
            values: { colorway: 'crimson_nectar', accentColor: '#FF4B6E', fruitHeight: 0.34, hasHoneycombCrown: true, hasLeafPlatter: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'honeycomb_nectar_jar', 'sunberry_tart_platter', 'herbal_stamina_melon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
        makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        inferPropVfxRoleProfile, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amber_blossom', 'crimson_nectar', 'jade_dew'], 'amber_blossom');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fruitHeight = clamp(options.fruitHeight, 0.24, 0.38, 0.30);
    const hasHoneycombCrown = options.hasHoneycombCrown !== undefined ? Boolean(options.hasHoneycombCrown) : true;
    const hasLeafPlatter = options.hasLeafPlatter !== undefined ? Boolean(options.hasLeafPlatter) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, fruitHeight, hasHoneycombCrown, hasLeafPlatter, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: 'epic'
    });

    const PALETTES = {
        amber_blossom: {
            skin: '#F29F3D',
            skinRib: '#E3842B',
            honey: '#FFB72B',
            comb: '#D98A1E',
            core: '#FFD447',
            leaf: '#3E8E4E',
            leafLight: '#5BB35B',
            wood: '#8A5A32',
            wax: '#C93B4B',
            brass: '#D4A24C'
        },
        crimson_nectar: {
            skin: '#D94356',
            skinRib: '#B83244',
            honey: '#FF9E2C',
            comb: '#D48224',
            core: '#FF5C7A',
            leaf: '#327A4B',
            leafLight: '#4EA060',
            wood: '#6E4726',
            wax: '#E09F3E',
            brass: '#D4A24C'
        },
        jade_dew: {
            skin: '#68B857',
            skinRib: '#4E9A42',
            honey: '#F5C445',
            comb: '#CFA02E',
            core: '#7DFF9E',
            leaf: '#2B6E44',
            leafLight: '#499962',
            wood: '#7D5434',
            wax: '#D95D39',
            brass: '#C9A45B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.amber_blossom;
    const coreHex = resolveHex(accentColor, pal.core);

    const platterH = hasLeafPlatter ? 0.036 * S : 0;
    const bodyBaseY = hasLeafPlatter ? 0.024 * S : 0;
    const fruitH = fruitHeight * S;
    const rFruit = fruitH * 0.49;

    const L = strictLayout({
        S,
        fruitH,
        rFruit,
        platterH,
        bodyBaseY,
        rPlatter: rFruit * 1.32,
        crownY: bodyBaseY + fruitH * 0.96,
        stemH: 0.095 * S,
        rStemBase: 0.016 * S,
        rCore: 0.034 * S,
        hasHoneycombCrown,
        hasLeafPlatter
    });

    const matSkin = makeMat('mat_fruit_skin', 'organic_skin', {
        color: pal.skin,
        roughness: 0.42,
        metalness: 0.03,
        aoMode: 'warm',
        aoBottom: 0.72,
        aoTop: 1.05
    });
    const matSkinRib = makeMat('mat_fruit_rib', 'organic_skin', {
        color: pal.skinRib,
        roughness: 0.46,
        metalness: 0.03,
        aoMode: 'warm',
        aoBottom: 0.74,
        aoTop: 1.04
    });
    const matHoney = makeMat('mat_honey_glaze', 'secondary_trim', {
        color: pal.honey,
        roughness: 0.14,
        metalness: 0.08,
        clearcoat: 0.75,
        clearcoatRoughness: 0.12,
        hdrClearcoat: 0.90,
        aoMode: 'warm',
        aoBottom: 0.84,
        aoTop: 1.06
    });
    const matComb = makeMat('mat_honeycomb_wax', 'primary_surface', {
        color: pal.comb,
        roughness: 0.56,
        metalness: 0.04,
        aoMode: 'warm',
        aoBottom: 0.76,
        aoTop: 1.04
    });
    const matNectarCore = makeMat('mat_nectar_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.10,
        metalness: 0.08,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matLeaf = makeMat('mat_botanical_leaf', 'cloth_accent', {
        color: pal.leaf,
        roughness: 0.68,
        metalness: 0.02,
        microKind: 'cloth_fold',
        aoMode: 'warm',
        aoBottom: 0.74,
        aoTop: 1.04
    });
    const matLeafVein = makeMat('mat_leaf_vein', 'cloth_accent', {
        color: pal.leafLight,
        roughness: 0.62,
        metalness: 0.02
    });
    const matWood = makeMat('mat_twig_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.80,
        metalness: 0.02,
        microKind: 'bark',
        weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_stem_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matWax = makeMat('mat_seal_wax', 'primary_surface', {
        color: pal.wax,
        roughness: 0.50,
        metalness: 0.04
    });

    const decalHealSeal = makeCanvasDecal('mat_decal_heal_seal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#FFF4D6';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D48A24';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#C93B4B';
        const armW = w * 0.14;
        const armL = w * 0.44;
        ctx.fillRect(cx - armW * 0.5, cy - armL * 0.5, armW, armL);
        ctx.fillRect(cx - armL * 0.5, cy - armW * 0.5, armL, armW);
        ctx.fillStyle = '#FFD447';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.065, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.48, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amber_blossom;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_fruit_skin) matByName.mat_fruit_skin.color.set(p.skin);
        if (matByName.mat_fruit_rib) matByName.mat_fruit_rib.color.set(p.skinRib);
        if (matByName.mat_honey_glaze) matByName.mat_honey_glaze.color.set(p.honey);
        if (matByName.mat_honeycomb_wax) matByName.mat_honeycomb_wax.color.set(p.comb);
        if (matByName.mat_botanical_leaf) matByName.mat_botanical_leaf.color.set(p.leaf);
        if (matByName.mat_leaf_vein) matByName.mat_leaf_vein.color.set(p.leafLight);
        if (matByName.mat_twig_wood) matByName.mat_twig_wood.color.set(p.wood);
        if (matByName.mat_seal_wax) matByName.mat_seal_wax.color.set(p.wax);
        if (matByName.mat_stem_brass) matByName.mat_stem_brass.color.set(p.brass);
        if (matByName.mat_nectar_core) {
            matByName.mat_nectar_core.color.set(g);
            setDayEmissive(matByName.mat_nectar_core, g, 0.28);
            setNightEmissive(matByName.mat_nectar_core, g, 1.35);
        }
    });

    const evalFruitR = (u) => {
        const t = Math.max(0, Math.min(1, u));
        const belly = Math.sin(Math.pow(t, 0.82) * Math.PI);
        const shoulder = 0.16 * Math.sin(Math.pow(t, 1.6) * Math.PI);
        const baseFlat = (1 - t) * (1 - t) * 0.24;
        return L.rFruit * Math.max(0.06, 0.22 * baseFlat + 0.94 * belly + shoulder);
    };

    // 1. Primary Plump Fruit Silhouette (Watertight Lathe)
    const fruitPairs = [[0, L.bodyBaseY]];
    for (let i = 0; i <= 14; i++) {
        const u = i / 14;
        const y = L.bodyBaseY + u * L.fruitH;
        const r = i === 0 ? L.rFruit * 0.42 : (i === 14 ? L.rFruit * 0.28 : evalFruitR(u));
        fruitPairs.push([r, y]);
    }
    fruitPairs.push([0, L.bodyBaseY + L.fruitH * 0.92]);
    const fruitGeo = makeLatheProfile(fruitPairs, 20);
    animGroup.add(markNamedPart(makeMesh('fruit_body', fruitGeo, matSkin)));
    fruitGeo.dispose();

    // 2. Six Sculpted Organic Fruit Ribs (360-degree silhouette detail)
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.18;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const pts = [];
        const rads = [];
        for (let k = 0; k <= 7; k++) {
            const u = 0.10 + (k / 7) * 0.80;
            const r = evalFruitR(u) - 0.004 * S;
            pts.push([c * r, L.bodyBaseY + u * L.fruitH, s * r]);
            rads.push((0.011 + 0.014 * Math.sin((k / 7) * Math.PI)) * S);
        }
        const ribGeo = makeTaperedTube(pts, rads, 10, 6);
        animGroup.add(makeMesh(`fruit_rib_${i + 1}`, ribGeo, matSkinRib));
        ribGeo.dispose();
    }

    // 3. Crown Nectar Core Pivot & Faceted Healing Drop
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.crownY + 0.012 * S, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y' }
    });

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S],
        [L.rCore * 1.42, -0.014 * S],
        [L.rCore * 1.50, 0.004 * S],
        [L.rCore * 1.05, 0.012 * S],
        [0, 0.002 * S]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('crown_nectar_bezel', bezelGeo, matBrass)));
    bezelGeo.dispose();
    const bezelMesh = animGroup.children[animGroup.children.length - 1];
    bezelMesh.position.set(0, L.crownY, 0);

    const coreRaw = makeLatheProfile([
        [0, -0.012 * S],
        [L.rCore * 0.85, 0.002 * S],
        [L.rCore * 1.05, 0.022 * S],
        [L.rCore * 0.62, 0.052 * S],
        [0, 0.072 * S]
    ], 7);
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(coreRaw));
    corePivot.add(markNamedPart(makeMesh('crown_nectar_core', coreGeo, matNectarCore)));
    coreGeo.dispose();

    // 4. Five Star Calyx Sepals Embracing the Crown
    const sepalGeo = makeCurvedPatch(0.052 * S, 0.088 * S, 0.010 * S, 0.45, 0.65, { segX: 4, segY: 5, oval: 0.72 });
    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2 + 0.32;
        const sepal = makeMesh(`calyx_sepal_${i + 1}`, sepalGeo, matLeaf);
        const rSep = L.rCore * 1.75;
        sepal.position.set(Math.cos(ang) * rSep, L.crownY - 0.012 * S, Math.sin(ang) * rSep);
        sepal.rotation.set(1.12 + (rand() - 0.5) * 0.08, -ang + Math.PI * 0.5, (rand() - 0.5) * 0.08);
        animGroup.add(sepal);
    }
    sepalGeo.dispose();

    // 5. Curved Asymmetric Woody Stem, Brass Collar & Twin Sculpted Leaves
    const stemPts = [
        [0.018 * S, L.crownY - 0.014 * S, -0.012 * S],
        [0.032 * S, L.crownY + L.stemH * 0.45, -0.022 * S],
        [0.058 * S, L.crownY + L.stemH * 0.85, -0.010 * S],
        [0.082 * S, L.crownY + L.stemH * 1.05, 0.008 * S]
    ];
    const stemGeo = makeTaperedTube(stemPts, [L.rStemBase, L.rStemBase * 0.82, L.rStemBase * 0.74, L.rStemBase * 1.05], 10, 8);
    animGroup.add(markNamedPart(makeMesh('fruit_stem', stemGeo, matWood)));
    stemGeo.dispose();

    const stemCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rStemBase * 1.38, 0], [L.rStemBase * 1.46, 0.018 * S], [L.rStemBase * 1.28, 0.026 * S], [0, 0.026 * S]
    ], 10));
    const stemCollar = makeMesh('stem_brass_collar', stemCollarGeo, matBrass);
    stemCollar.position.set(0.024 * S, L.crownY + 0.004 * S, -0.016 * S);
    stemCollar.rotation.set(-0.18, 0, -0.32);
    animGroup.add(stemCollar);
    stemCollarGeo.dispose();

    const leafPts2D = [
        [0, 0], [0.028 * S, 0.024 * S], [0.044 * S, 0.068 * S],
        [0.026 * S, 0.118 * S], [0, 0.148 * S],
        [-0.026 * S, 0.118 * S], [-0.044 * S, 0.068 * S], [-0.028 * S, 0.024 * S]
    ];
    const leafGeo = makeBeveledExtrude(leafPts2D, 0.010 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 });
    const veinGeo = makeTaperedTube([[0, 0.008 * S, 0.007 * S], [0, 0.075 * S, 0.008 * S], [0, 0.132 * S, 0.006 * S]], [0.0045 * S, 0.0032 * S, 0.0018 * S], 6, 5);

    const leafConfigs = [
        { name: 'stem_leaf_front_r', pos: [0.042 * S, L.crownY + L.stemH * 0.56, -0.012 * S], rot: [0.95, 0.62, -0.58], sc: 1.08 },
        { name: 'stem_leaf_back_l', pos: [0.036 * S, L.crownY + L.stemH * 0.62, -0.022 * S], rot: [-1.05, -0.78, 0.68], sc: 0.86 }
    ];
    for (const [li, lc] of leafConfigs.entries()) {
        const leaf = markNamedPart(makeMesh(lc.name, leafGeo, matLeaf));
        leaf.position.set(lc.pos[0], lc.pos[1], lc.pos[2]);
        leaf.rotation.set(lc.rot[0], lc.rot[1], lc.rot[2]);
        leaf.scale.setScalar(lc.sc);
        animGroup.add(leaf);

        const vein = makeMesh(`leaf_vein_${li + 1}`, veinGeo, matLeafVein);
        vein.position.set(lc.pos[0], lc.pos[1], lc.pos[2]);
        vein.rotation.set(lc.rot[0], lc.rot[1], lc.rot[2]);
        vein.scale.setScalar(lc.sc);
        animGroup.add(vein);
    }
    leafGeo.dispose();
    veinGeo.dispose();

    // 6. Glossy Nectar Dew Pearls Nestled on the Fruit Shoulder
    const pearlGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (const [pi, u, ang, sc] of [
        [1, 0.66, 0.52, 1.10],
        [2, 0.54, 2.15, 0.92],
        [3, 0.62, 3.82, 1.00],
        [4, 0.48, 5.24, 0.85]
    ]) {
        const rP = evalFruitR(u) + 0.005 * S;
        const pearl = makeMesh(`fruit_dew_pearl_${pi}`, pearlGeo, matHoney);
        pearl.position.set(Math.cos(ang) * rP, L.bodyBaseY + u * L.fruitH, Math.sin(ang) * rP);
        pearl.scale.set(sc, sc * 1.18, sc);
        animGroup.add(pearl);
    }
    pearlGeo.dispose();

    // 7. Structure Knob A: Honeycomb Crown, Glossy Honey Cap & 6 Organic Honey Drips
    if (L.hasHoneycombCrown) {
        const capPairs = [[0, L.bodyBaseY + L.fruitH * 0.925]];
        for (let i = 0; i <= 6; i++) {
            const u = 0.96 - (i / 6) * 0.24;
            const r = evalFruitR(u) + 0.008 * S;
            capPairs.push([r, L.bodyBaseY + u * L.fruitH]);
        }
        capPairs.push([evalFruitR(0.72) - 0.006 * S, L.bodyBaseY + 0.72 * L.fruitH]);
        const honeyCapGeo = makeLatheProfile(capPairs, 20);
        animGroup.add(markNamedPart(makeMesh('honey_glaze_cap', honeyCapGeo, matHoney)));
        honeyCapGeo.dispose();

        const dripSpecs = [
            { ang: 0.18, uEnd: 0.34, rDrip: 0.014 * S },
            { ang: 1.18, uEnd: 0.46, rDrip: 0.012 * S },
            { ang: 2.24, uEnd: 0.38, rDrip: 0.013 * S },
            { ang: 3.32, uEnd: 0.48, rDrip: 0.011 * S },
            { ang: 4.38, uEnd: 0.36, rDrip: 0.013 * S },
            { ang: 5.42, uEnd: 0.50, rDrip: 0.011 * S }
        ];
        const dropBeadGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
        for (const [di, ds] of dripSpecs.entries()) {
            const c = Math.cos(ds.ang);
            const s = Math.sin(ds.ang);
            const pts = [];
            const rads = [];
            for (let k = 0; k <= 6; k++) {
                const f = k / 6;
                const u = 0.75 + (ds.uEnd - 0.75) * f;
                const r = evalFruitR(u) + 0.009 * S;
                pts.push([c * r, L.bodyBaseY + u * L.fruitH, s * r]);
                rads.push(ds.rDrip * (0.95 - 0.28 * Math.sin(f * Math.PI) + 0.30 * f));
            }
            const dripGeo = makeTaperedTube(pts, rads, 10, 6);
            animGroup.add(makeMesh(`honey_drip_${di + 1}`, dripGeo, matHoney));
            dripGeo.dispose();

            const lastPt = pts[pts.length - 1];
            const bead = makeMesh(`honey_drip_bead_${di + 1}`, dropBeadGeo, di % 2 === 0 ? matNectarCore : matHoney);
            bead.position.set(lastPt[0], lastPt[1] - 0.004 * S, lastPt[2]);
            bead.scale.set(0.88, 1.22, 0.88);
            animGroup.add(bead);
        }
        dropBeadGeo.dispose();

        const hexPts = [];
        const rHexOuter = 0.036 * S;
        for (let h = 0; h < 6; h++) {
            const ha = (h / 6) * Math.PI * 2;
            hexPts.push([Math.cos(ha) * rHexOuter, Math.sin(ha) * rHexOuter]);
        }
        const hexWaferGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }));
        const hexCellPts = [];
        const rHexInner = 0.020 * S;
        for (let h = 0; h < 6; h++) {
            const ha = (h / 6) * Math.PI * 2;
            hexCellPts.push([Math.cos(ha) * rHexInner, Math.sin(ha) * rHexInner]);
        }
        const hexCellGeo = makeBeveledExtrude(hexCellPts, 0.018 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });

        const combConfigs = [
            { pos: [-0.072 * S, L.crownY - 0.004 * S, 0.036 * S], rot: [0.35, -0.52, 0.42], sc: 1.05 },
            { pos: [-0.088 * S, L.crownY - 0.024 * S, -0.026 * S], rot: [-0.28, -1.15, 0.34], sc: 0.88 },
            { pos: [0.056 * S, L.crownY - 0.014 * S, -0.068 * S], rot: [-0.42, 0.68, -0.36], sc: 0.92 }
        ];
        for (const [ci, cc] of combConfigs.entries()) {
            const comb = markNamedPart(makeMesh(`honeycomb_wafer_${ci + 1}`, hexWaferGeo, matComb));
            comb.position.set(cc.pos[0], cc.pos[1], cc.pos[2]);
            comb.rotation.set(cc.rot[0], cc.rot[1], cc.rot[2]);
            comb.scale.setScalar(cc.sc);
            animGroup.add(comb);

            const cell = makeMesh(`honeycomb_cell_${ci + 1}`, hexCellGeo, matHoney);
            cell.position.set(cc.pos[0], cc.pos[1], cc.pos[2]);
            cell.rotation.set(cc.rot[0], cc.rot[1], cc.rot[2]);
            cell.scale.setScalar(cc.sc);
            animGroup.add(cell);
        }
        hexWaferGeo.dispose();
        hexCellGeo.dispose();
    }

    // 8. Structure Knob B: Carved Wood Dish, Cradle Leaves & Wax Healing Seal Decal
    if (L.hasLeafPlatter) {
        const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rPlatter * 0.72, 0],
            [L.rPlatter * 0.98, L.platterH * 0.65],
            [L.rPlatter, L.platterH],
            [L.rPlatter * 0.88, L.platterH * 1.05],
            [L.rPlatter * 0.76, L.platterH * 0.62],
            [0, L.platterH * 0.56]
        ], 20));
        animGroup.add(markNamedPart(makeMesh('platter_wood_dish', dishGeo, matWood)));
        dishGeo.dispose();

        const cradleLeafGeo = makeCurvedPatch(0.088 * S, 0.135 * S, 0.010 * S, 0.32, 0.48, { segX: 4, segY: 5, oval: 0.76 });
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + 0.55;
            const cLeaf = makeMesh(`platter_cradle_leaf_${i + 1}`, cradleLeafGeo, matLeaf);
            const rC = L.rPlatter * 0.82;
            cLeaf.position.set(Math.cos(ang) * rC, L.platterH * 0.92, Math.sin(ang) * rC);
            cLeaf.rotation.set(1.26 + (rand() - 0.5) * 0.06, -ang + Math.PI * 0.5, (rand() - 0.5) * 0.06);
            animGroup.add(cLeaf);
        }
        cradleLeafGeo.dispose();

        const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.008 * S],
            [0.030 * S, -0.008 * S],
            [0.032 * S, 0.006 * S],
            [0.026 * S, 0.009 * S],
            [0, 0.009 * S]
        ], 16));
        sealGeo.rotateX(Math.PI * 0.5);
        const sealMesh = markNamedPart(makeMesh('platter_wax_seal', sealGeo, matWax));
        sealMesh.position.set(0, L.platterH * 0.74, L.rPlatter * 0.96);
        sealMesh.rotation.set(-0.24, 0, 0);
        animGroup.add(sealMesh);
        sealGeo.dispose();

        mountSurfaceDecal('decal_healing_crest', sealMesh, decalHealSeal, [0.046 * S, 0.046 * S], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: sealMesh
        });
    }

    addSocket('pickup_center', animGroup, [0, L.bodyBaseY + L.fruitH * 0.50, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_honey_fruit_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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