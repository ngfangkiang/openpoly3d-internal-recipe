// Asset: fruit_stand_awning | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Stylized vinyl-chibi market fruit stand with striped scalloped awning, angled produce crates, sliding drawer, chalkboard sign & hanging lantern.
export const meta = {
    id: 'fruit_stand_awning',
    name: 'Fruit Stand Awning',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['retail_stall', 'produce_display', 'openable_drawer', 'awning_shade', 'surface_placement'],
    sceneTags: ['market', 'fruit_stand', 'awning', 'retail_shop', 'wood', 'cloth', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_orchard', options: ['crimson_orchard', 'citrus_bazaar', 'emerald_harvest'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.80, min: 1.40, max: 2.20, step: 0.20 },
        crateColumns: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasLanternAndSign: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Orchard Stall', values: { colorway: 'crimson_orchard', widthSpan: 1.80, crateColumns: 3, hasLanternAndSign: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Harvest Stand', values: { colorway: 'emerald_harvest', widthSpan: 1.40, crateColumns: 2, hasLanternAndSign: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Citrus Bazaar', values: { colorway: 'citrus_bazaar', widthSpan: 2.20, crateColumns: 4, hasLanternAndSign: true, openAmount: 0.6, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Lantern Market', values: { colorway: 'crimson_orchard', widthSpan: 1.80, crateColumns: 3, hasLanternAndSign: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Sunshade Counter', values: { colorway: 'citrus_bazaar', widthSpan: 2.00, crateColumns: 3, hasLanternAndSign: false, openAmount: 0.8, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_produce_crate_stack', 'vintage_market_scale', 'chalkboard_aframe_sign', 'hanging_market_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_orchard', 'citrus_bazaar', 'emerald_harvest'], 'crimson_orchard');
    const widthSpan = clamp(options.widthSpan, 1.40, 2.20, 1.80);
    const crateColumns = clampInt(options.crateColumns, 2, 4, 3);
    const hasLanternAndSign = options.hasLanternAndSign !== undefined ? Boolean(options.hasLanternAndSign) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, crateColumns, hasLanternAndSign, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_orchard: { wood: '#9C6B3F', woodDark: '#6E4726', awningA: '#C93B4B', awningB: '#FFF6E5', metal: '#D4A24C', iron: '#3A414A', glow: '#FF9E2C' },
        citrus_bazaar: { wood: '#B37A42', woodDark: '#784E28', awningA: '#D96B27', awningB: '#FFF4DC', metal: '#C99546', iron: '#363C44', glow: '#FFB84D' },
        emerald_harvest: { wood: '#8A5D36', woodDark: '#593A1F', awningA: '#2E7D4F', awningB: '#F7F3E3', metal: '#B8C4D0', iron: '#2F3640', glow: '#FFE39A' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_orchard;

    const L = strictLayout({
        S,
        standW: widthSpan * S,
        standD: 0.92 * S,
        counterH: 0.80 * S,
        topThick: 0.056 * S,
        plinthH: 0.085 * S,
        postSize: 0.072 * S,
        frontPostH: 1.98 * S,
        rearPostH: 2.26 * S,
        bodyW: widthSpan * S - 0.10 * S,
        bodyD: 0.82 * S,
        drawerH: 0.15 * S,
        drawerD: 0.56 * S,
        drawerStroke: 0.30 * S,
        awningOverhangZ: 0.32 * S,
        awningOverhangX: 0.09 * S,
        awningThick: 0.042 * S,
        valanceDrop: 0.145 * S,
        crateColumns,
        hasLanternAndSign,
        smooth: clamp(roleProfile.smoothness, 2.25, 2.55, 2.42)
    });

    const bodyH = L.counterH - L.topThick - L.plinthH;
    const postX = L.bodyW * 0.5 - L.postSize * 0.5;
    const frontPostZ = L.bodyD * 0.5 - L.postSize * 0.5;
    const rearPostZ = -L.bodyD * 0.5 + L.postSize * 0.5;

    const matWood = makeMat('mat_stand_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle' });
    const matWoodDark = makeMat('mat_stand_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.03, weathering: 'subtle' });
    const matAwningA = makeMat('mat_awning_stripe_a', 'cloth_accent', { color: pal.awningA, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matAwningB = makeMat('mat_awning_stripe_b', 'cloth_accent', { color: pal.awningB, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_stand_brass', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_stand_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84 });
    const matChalkFrame = makeMat('mat_chalk_board', 'secondary_trim', { color: '#27312E', roughness: 0.88, metalness: 0.02 });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', { color: '#FFF5E0', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.04,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.65 : 0.18,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matApple = makeMat('mat_fruit_apple', 'primary_surface', { color: '#D63638', roughness: 0.18, metalness: 0.04 });
    const matOrange = makeMat('mat_fruit_orange', 'primary_surface', { color: '#F28518', roughness: 0.32, metalness: 0.02, microKind: 'cork' });
    const matLemon = makeMat('mat_fruit_lemon', 'primary_surface', { color: '#F2C929', roughness: 0.24, metalness: 0.02 });
    const matMelon = makeMat('mat_fruit_melon', 'primary_surface', { color: '#45943B', roughness: 0.22, metalness: 0.03 });
    const matLeaf = makeMat('mat_fruit_leaf', 'organic_skin', { color: '#3E8A38', roughness: 0.58, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_orchard;
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_stand_wood_dark) matByName.mat_stand_wood_dark.color.set(p.woodDark);
        if (matByName.mat_awning_stripe_a) matByName.mat_awning_stripe_a.color.set(p.awningA);
        if (matByName.mat_awning_stripe_b) matByName.mat_awning_stripe_b.color.set(p.awningB);
        if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.metal);
        if (matByName.mat_stand_iron) matByName.mat_stand_iron.color.set(p.iron);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_lantern_glow, p.glow, 0.18);
            setNightEmissive(matByName.mat_lantern_glow, p.glow, 1.65);
        }
    });

    // 1. Base Plinth & Four Corner Timber Posts
    const plinth = markNamedPart(makeMesh(
        'stand_base_plinth',
        makeRoundedBox(L.bodyW + 0.036 * S, L.plinthH, L.bodyD + 0.036 * S, 0.014 * S, 2, L.smooth),
        matWoodDark
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const postSpecs = [
        { tag: 'fl', x: postX, z: frontPostZ, h: L.frontPostH },
        { tag: 'fr', x: -postX, z: frontPostZ, h: L.frontPostH },
        { tag: 'bl', x: postX, z: rearPostZ, h: L.rearPostH },
        { tag: 'br', x: -postX, z: rearPostZ, h: L.rearPostH }
    ];
    for (const ps of postSpecs) {
        const post = markNamedPart(makeMesh(
            `stand_post_${ps.tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.postSize, ps.h, L.postSize, 0.012 * S, 2, L.smooth)),
            matWoodDark
        ));
        post.position.set(ps.x, ps.h * 0.5, ps.z);
        const shoe = makeMesh(
            `stand_post_shoe_${ps.tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.postSize + 0.018 * S, 0.055 * S, L.postSize + 0.018 * S, 0.008 * S, 1, 2.5)),
            matIron
        );
        shoe.position.set(ps.x, L.plinthH + 0.022 * S, ps.z);
        animGroup.add(post, shoe);
    }

    // 2. Counter Wainscoting, Vendor Rear Storage Shelf & Thick Countertop
    const lowerApronH = bodyH - L.drawerH - 0.02 * S;
    const frontWainscotW = L.bodyW - L.postSize * 2 - 0.012 * S;
    const frontLower = markNamedPart(makeMesh(
        'counter_front_wainscot',
        makeRecessedPanel(frontWainscotW, lowerApronH, 0.048 * S, 0.036 * S, 0.018 * S, 0.006 * S, { upAxis: '+z' }),
        matWood
    ));
    frontLower.position.set(0, L.plinthH + lowerApronH * 0.5, frontPostZ - 0.010 * S);
    animGroup.add(frontLower);

    const sideWainscotD = L.bodyD - L.postSize * 2 - 0.012 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = markNamedPart(makeMesh(
            `counter_side_panel_${tag}`,
            makeRecessedPanel(0.046 * S, bodyH, sideWainscotD, 0.034 * S, 0.016 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWood
        ));
        sidePanel.position.set(sgn * (postX - 0.010 * S), L.plinthH + bodyH * 0.5, 0);
        animGroup.add(sidePanel);
    }

    // Rear Vendor Alcove (Back 3/4 Detail: Lower Kick Panel + Mid Shelf + Stacked Spare Crates)
    const rearKick = makeMesh(
        'counter_rear_kick',
        makeRecessedPanel(frontWainscotW, bodyH * 0.34, 0.042 * S, 0.028 * S, 0.015 * S, 0.005 * S, { upAxis: '-z' }),
        matWoodDark
    );
    rearKick.position.set(0, L.plinthH + bodyH * 0.17, rearPostZ + 0.012 * S);

    const vendorShelfY = L.plinthH + bodyH * 0.36;
    const vendorShelf = markNamedPart(makeMesh(
        'counter_rear_shelf',
        makeRoundedBox(frontWainscotW - 0.01 * S, 0.034 * S, L.bodyD - 0.12 * S, 0.008 * S, 1, 2.5),
        matWood
    ));
    vendorShelf.position.set(0, vendorShelfY, -0.02 * S);
    animGroup.add(rearKick, vendorShelf);

    const spareCrateGeo = makeRecessedPanel(0.32 * S, 0.16 * S, 0.24 * S, 0.018 * S, 0.12 * S, 0.005 * S, { upAxis: '+y' });
    for (let i = 0; i < 2; i++) {
        const sc = makeMesh(`rear_spare_crate_${i}`, spareCrateGeo, i === 0 ? matWood : matWoodDark);
        sc.position.set((-0.24 + i * 0.38) * S, vendorShelfY + 0.017 * S + 0.08 * S, -0.14 * S);
        sc.rotation.y = (i === 0 ? 0.06 : -0.08);
        animGroup.add(sc);
    }
    spareCrateGeo.dispose();

    // Drawer Bay Framing Cheeks + Prismatic Sliding Drawer
    const drawerW = Math.min(0.56 * S, frontWainscotW * 0.46);
    const drawerY = L.plinthH + lowerApronH + L.drawerH * 0.5 + 0.008 * S;
    const cheekW = Math.max(0.08 * S, (frontWainscotW - drawerW - 0.024 * S) * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(
            `drawer_bay_cheek_${tag}`,
            makeRoundedBox(cheekW, L.drawerH + 0.016 * S, 0.044 * S, 0.008 * S, 1, 2.5),
            matWoodDark
        );
        cheek.position.set(sgn * (drawerW * 0.5 + cheekW * 0.5 + 0.010 * S), drawerY, frontPostZ - 0.010 * S);
        animGroup.add(cheek);
    }

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, drawerY, frontPostZ + 0.006 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'stand_drawer_box',
        makeRecessedPanel(drawerW - 0.012 * S, L.drawerH - 0.012 * S, L.drawerD, 0.020 * S, L.drawerH * 0.72, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'stand_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(drawerW + 0.014 * S, L.drawerH + 0.008 * S, 0.026 * S, 0.008 * S, 2, L.smooth)),
        matWoodDark
    );
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh(
        'stand_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.024 * S, 0.028 * S, 0.006 * S, 1, 2.5)),
        matBrass
    );
    drawerPull.position.set(0, 0, 0.028 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // Countertop Slab & Front Lip Retainer
    const countertop = markNamedPart(makeMesh(
        'stand_countertop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.standW, L.topThick, L.standD, 0.018 * S, 2, L.smooth)),
        matWood
    ));
    countertop.position.set(0, L.counterH - L.topThick * 0.5, 0);
    const frontLip = makeMesh(
        'counter_front_lip',
        makeRoundedBox(L.standW - 0.08 * S, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.5),
        matWoodDark
    );
    frontLip.position.set(0, L.counterH + 0.010 * S, L.standD * 0.5 - 0.028 * S);
    const tiltRail = makeMesh(
        'counter_crate_tilt_rail',
        makeRoundedBox(L.standW - 0.16 * S, 0.068 * S, 0.065 * S, 0.010 * S, 1, 2.5),
        matWoodDark
    );
    tiltRail.position.set(0, L.counterH + 0.030 * S, -0.18 * S);
    animGroup.add(countertop, frontLip, tiltRail);

    // 3. Angled Produce Display Crates & Glossy Vinyl Fruit Clusters
    const usableW = L.standW - 0.22 * S;
    const crateGap = 0.048 * S;
    const crateW = (usableW - crateGap * (L.crateColumns - 1)) / L.crateColumns;
    const crateH = 0.145 * S;
    const crateD = 0.50 * S;
    const crateTilt = 0.14;
    const fruitMats = [matApple, matOrange, matLemon, matMelon];
    const rFruit = clamp(crateW * 0.16, 0.045 * S, 0.066 * S, 0.056 * S);

    const crateGeo = makeRecessedPanel(crateW, crateH, crateD, 0.022 * S, crateH * 0.76, 0.006 * S, { upAxis: '+y' });
    const stemGeo = new THREE.CylinderGeometry(0.004 * S, 0.006 * S, 0.022 * S, 6);
    const leafGeo = makeSmoothBlob(0.016 * S, { wSeg: 6, hSeg: 5, scaleX: 1.5, scaleY: 0.35, scaleZ: 0.85, amp: 0.04, seed: 11 });

    for (let c = 0; c < L.crateColumns; c++) {
        const cx = -usableW * 0.5 + crateW * 0.5 + c * (crateW + crateGap);
        const crateGrp = makeGroup(`produce_crate_grp_${c}`);
        crateGrp.position.set(cx, L.counterH + crateH * 0.5 + 0.032 * S, 0.04 * S);
        crateGrp.rotation.x = crateTilt;
        animGroup.add(crateGrp);

        const crateMesh = markNamedPart(makeMesh(`produce_crate_${c}`, crateGeo, c % 2 === 0 ? matWood : matWoodDark));
        crateGrp.add(crateMesh);

        for (const sx of [-1, 1]) {
            const br = makeMesh(
                `crate_bracket_${c}_${sx > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.016 * S, crateH * 0.72, 0.032 * S, 0.004 * S, 1, 2.5),
                matBrass
            );
            br.position.set(sx * (crateW * 0.5 - 0.006 * S), 0, crateD * 0.5 - 0.014 * S);
            crateGrp.add(br);
        }

        const fMat = fruitMats[c % fruitMats.length];
        const fScaleX = c === 2 ? 1.28 : (c === 3 ? 1.18 : 1.0);
        const fScaleY = c === 2 ? 0.86 : (c === 3 ? 1.06 : 0.94);
        const fScaleZ = c === 3 ? 1.18 : 1.0;
        const fruitGeo = makeSmoothBlob(rFruit, {
            wSeg: 8, hSeg: 6, amp: 0.035, freq: 2.4,
            scaleX: fScaleX, scaleY: fScaleY, scaleZ: fScaleZ, seed: 31 + c * 17
        });

        const colsX = Math.max(2, Math.floor((crateW - 0.06 * S) / (rFruit * 1.95)));
        const rowsZ = 3;
        const baseY = -crateH * 0.5 + 0.035 * S + rFruit * fScaleY;
        for (let rz = 0; rz < rowsZ; rz++) {
            const zPos = -crateD * 0.30 + rz * (crateD * 0.30);
            for (let ix = 0; ix < colsX; ix++) {
                const xSpan = (colsX - 1) * rFruit * 1.85;
                const xPos = -xSpan * 0.5 + ix * rFruit * 1.85;
                const fMesh = makeMesh(`fruit_${c}_${rz}_${ix}`, fruitGeo, fMat);
                fMesh.position.set(xPos + (rand() - 0.5) * 0.008 * S, baseY, zPos + (rand() - 0.5) * 0.008 * S);
                fMesh.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI * 2, (rand() - 0.5) * 0.25);
                crateGrp.add(fMesh);
            }
        }
        // Top hero pyramid layer (2–3 fruits with stems & leaves)
        const topCount = Math.max(2, colsX - 1);
        for (let t = 0; t < topCount; t++) {
            const tx = (t - (topCount - 1) * 0.5) * rFruit * 1.95;
            const ty = baseY + rFruit * 1.48 * fScaleY;
            const tz = (t % 2 === 0 ? -0.05 : 0.06) * S;
            const topFruit = makeMesh(`fruit_top_${c}_${t}`, fruitGeo, fMat);
            topFruit.position.set(tx, ty, tz);
            topFruit.rotation.y = rand() * Math.PI * 2;
            const stem = makeMesh(`fruit_stem_${c}_${t}`, stemGeo, matWoodDark);
            stem.position.set(tx, ty + rFruit * fScaleY * 0.92, tz);
            const leaf = makeMesh(`fruit_leaf_${c}_${t}`, leafGeo, matLeaf);
            leaf.position.set(tx + 0.014 * S, ty + rFruit * fScaleY * 0.96, tz + 0.008 * S);
            leaf.rotation.set(0.2, 0.5 + t, -0.3);
            crateGrp.add(topFruit, stem, leaf);
        }
        fruitGeo.dispose();
    }
    crateGeo.dispose();
    stemGeo.dispose();
    leafGeo.dispose();

    // 4. Upper Frame Beams & Knee Braces
    const rearBeam = markNamedPart(makeMesh(
        'awning_rear_beam',
        makeRoundedBox(L.bodyW + 0.08 * S, 0.068 * S, 0.068 * S, 0.010 * S, 2, L.smooth),
        matWoodDark
    ));
    rearBeam.position.set(0, L.rearPostH - 0.02 * S, rearPostZ);
    const frontBeam = markNamedPart(makeMesh(
        'awning_front_beam',
        makeRoundedBox(L.bodyW + 0.08 * S, 0.068 * S, 0.068 * S, 0.010 * S, 2, L.smooth),
        matWoodDark
    ));
    frontBeam.position.set(0, L.frontPostH - 0.02 * S, frontPostZ);
    animGroup.add(rearBeam, frontBeam);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * postX;
        makeStrutBetween(`awning_rafter_${tag}`, [px, L.rearPostH - 0.02 * S, rearPostZ], [px, L.frontPostH - 0.02 * S, frontPostZ], 0.026 * S, matWoodDark, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`awning_brace_f_${tag}`, [px, L.frontPostH - 0.30 * S, frontPostZ], [px - sgn * 0.24 * S, L.frontPostH - 0.03 * S, frontPostZ], 0.018 * S, matWood, { parent: animGroup, embed: 0.018 * S });
        makeStrutBetween(`awning_brace_side_${tag}`, [px, L.frontPostH - 0.28 * S, frontPostZ], [px, L.frontPostH + 0.05 * S, frontPostZ - 0.24 * S], 0.018 * S, matWood, { parent: animGroup, embed: 0.018 * S });
    }

    // 5. Hinged Striped Scalloped Awning Canopy (awning_pivot -> awning_tilt_offset)
    const awningPivot = markNamedPart(mountPivotAtLocal('awning_pivot', animGroup, [0, L.rearPostH, rearPostZ], {
        role: 'awning_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-14, 8] }, defaultOpenRatio: openAmount
    }));
    const awningOff = makeOffsetGroup(awningPivot, 'awning_tilt_offset', { rot: [-openAmount * 0.11, 0, 0] });

    const runZ = (frontPostZ - rearPostZ) + L.awningOverhangZ + 0.14 * S;
    const slopeAng = Math.atan2(L.rearPostH - L.frontPostH, frontPostZ - rearPostZ);
    const slopeLen = runZ / Math.cos(slopeAng);
    const awningTotalW = L.standW + L.awningOverhangX * 2;
    const stripeCount = widthSpan >= 2.0 ? 9 : 7;
    const stripeW = awningTotalW / stripeCount;

    const canopyFrame = makeGroup('awning_canopy_slope');
    canopyFrame.position.set(0, 0.032 * S, -0.10 * S);
    canopyFrame.rotation.x = slopeAng;
    awningOff.add(canopyFrame);

    const stripeGeo = makeRoundedBox(stripeW - 0.004 * S, L.awningThick, slopeLen, 0.014 * S, 2, 2.35);
    const scallopPts = [];
    const halfSc = stripeW * 0.48;
    scallopPts.push([-halfSc, 0]);
    scallopPts.push([halfSc, 0]);
    scallopPts.push([halfSc, -L.valanceDrop * 0.48]);
    for (let k = 0; k <= 8; k++) {
        const a = (k / 8) * Math.PI;
        scallopPts.push([Math.cos(a) * halfSc, -L.valanceDrop * 0.48 - Math.sin(a) * L.valanceDrop * 0.52]);
    }
    const scallopGeo = makeBeveledExtrude(scallopPts, 0.022 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 });

    const eaveY = -Math.sin(slopeAng) * slopeLen + 0.032 * S;
    const eaveZ = -0.10 * S + Math.cos(slopeAng) * slopeLen;

    for (let i = 0; i < stripeCount; i++) {
        const sx = -awningTotalW * 0.5 + stripeW * (i + 0.5);
        const sMat = i % 2 === 0 ? matAwningA : matAwningB;
        const rib = markNamedPart(makeMesh(`awning_stripe_${i}`, stripeGeo, sMat));
        rib.position.set(sx, 0, slopeLen * 0.5);
        canopyFrame.add(rib);

        const tab = makeMesh(`awning_valance_tab_${i}`, scallopGeo, sMat);
        tab.position.set(sx, eaveY - 0.006 * S, eaveZ - 0.010 * S);
        awningOff.add(tab);
    }
    stripeGeo.dispose();
    scallopGeo.dispose();

    // Awning Ridge Cap & Side Valance Skirts
    const ridgeCap = makeMesh(
        'awning_ridge_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(awningTotalW + 0.016 * S, 0.036 * S, 0.068 * S, 0.010 * S, 2, L.smooth)),
        matWoodDark
    );
    ridgeCap.position.set(0, 0.048 * S, -0.09 * S);
    const frontRollBar = makeMesh(
        'awning_front_roll_bar',
        makeLatheProfile([[0, 0], [0.022 * S, 0.01 * S], [0.022 * S, awningTotalW - 0.01 * S], [0, awningTotalW]], 10),
        matBrass
    );
    frontRollBar.rotation.z = -Math.PI * 0.5;
    frontRollBar.position.set(-awningTotalW * 0.5, eaveY - 0.008 * S, eaveZ - 0.026 * S);
    awningOff.add(ridgeCap, frontRollBar);

    const sideSkirtPts = [
        [-0.08 * S, 0.02 * S],
        [eaveZ - 0.01 * S, eaveY],
        [eaveZ - 0.01 * S, eaveY - L.valanceDrop * 0.72],
        [-0.08 * S, -L.valanceDrop * 0.55]
    ];
    const sideSkirtGeo = makeBeveledExtrude(sideSkirtPts, 0.018 * S, 0.004 * S, { axis: 'x', bevelSegments: 1 });
    for (const sgn of [-1, 1]) {
        const skirt = makeMesh(`awning_side_skirt_${sgn > 0 ? 'l' : 'r'}`, sideSkirtGeo, matAwningA);
        skirt.position.set(sgn * (awningTotalW * 0.5 - 0.010 * S), 0, 0);
        awningOff.add(skirt);
    }
    sideSkirtGeo.dispose();

    // 6. Front Wooden Fascia Signboard with 512px Decal
    const signW = Math.min(0.86 * S, L.bodyW * 0.62);
    const signH = 0.20 * S;
    const headerSign = markNamedPart(makeMesh(
        'stand_header_sign',
        bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.036 * S, 0.010 * S, 2, L.smooth)),
        matWoodDark
    ));
    headerSign.position.set(0, L.frontPostH - 0.11 * S, frontPostZ + 0.042 * S);
    animGroup.add(headerSign);

    const headerDecalMat = makeCanvasDecal('decal_header_sign', (ctx, w, h) => {
        ctx.fillStyle = '#2B211A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 64px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FRESH FRUIT', w * 0.5, h * 0.44, w - 72);
        ctx.fillStyle = '#F2C929';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('LOCAL ORCHARD  *  DAILY PICK', w * 0.5, h * 0.76, w - 80);
    }, { width: 512, height: 192, roughness: 0.72, transparent: false });
    mountSurfaceDecal('header_sign_face', headerSign, headerDecalMat, [signW * 0.90, signH * 0.82], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    // 7. Hero Asymmetric Accents: Hanging Brass Market Lantern & Side Chalkboard Plaque
    if (L.hasLanternAndSign) {
        const lanternX = -postX - 0.16 * S;
        const lanternY = L.frontPostH - 0.34 * S;
        const lanternZ = frontPostZ + 0.05 * S;

        const bracketCurve = makeTaperedTube([
            [-postX, L.frontPostH - 0.16 * S, frontPostZ],
            [-postX - 0.08 * S, L.frontPostH - 0.12 * S, lanternZ],
            [lanternX, L.frontPostH - 0.17 * S, lanternZ],
            [lanternX, lanternY + 0.11 * S, lanternZ]
        ], 0.011 * S, 12, 8);
        const lanternBracket = markNamedPart(makeMesh('lantern_scroll_bracket', bracketCurve, matIron));
        animGroup.add(lanternBracket);

        const capGeo = makeLatheProfile([
            [0, 0.095 * S], [0.022 * S, 0.085 * S], [0.072 * S, 0.030 * S],
            [0.082 * S, 0], [0, 0]
        ], 10);
        const lanternCap = markNamedPart(makeMesh('market_lantern_cap', capGeo, matBrass));
        lanternCap.position.set(lanternX, lanternY + 0.03 * S, lanternZ);
        const lanternGlass = makeMesh('market_lantern_glass', makeRoundedBox(0.11 * S, 0.13 * S, 0.11 * S, 0.016 * S, 2, 2.3), matGlass, false);
        lanternGlass.position.set(lanternX, lanternY - 0.035 * S, lanternZ);
        const lanternBase = makeMesh('market_lantern_base', makeRoundedBox(0.125 * S, 0.026 * S, 0.125 * S, 0.008 * S, 1, 2.5), matBrass);
        lanternBase.position.set(lanternX, lanternY - 0.105 * S, lanternZ);
        const rBulb = 0.032 * S;
        const lanternBulb = makeMesh('market_lantern_bulb', new THREE.SphereGeometry(rBulb, 8, 6), matGlow, false);
        lanternBulb.position.set(lanternX, lanternY - 0.032 * S, lanternZ);
        animGroup.add(lanternCap, lanternGlass, lanternBase, lanternBulb);
        capGeo.dispose();

        // Warm under-eave accent string bulbs (localized <= 10% emissive budget)
        const rStringBulb = 0.016 * S;
        const stringBulbGeo = new THREE.SphereGeometry(rStringBulb, 7, 5);
        for (let b = 0; b < 5; b++) {
            const bx = (-0.40 + b * 0.20) * (L.bodyW - 0.14 * S);
            const sag = Math.sin((b / 4) * Math.PI) * 0.026 * S;
            const bulb = makeMesh(`eave_fairy_bulb_${b}`, stringBulbGeo, matGlow, false);
            bulb.position.set(bx, L.frontPostH - 0.072 * S - sag, frontPostZ + 0.012 * S);
            animGroup.add(bulb);
        }
        stringBulbGeo.dispose();

        // Left-side Asymmetric Chalkboard Price Menu Plaque
        const chalkFrame = markNamedPart(makeMesh(
            'side_chalkboard_frame',
            bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.36 * S, 0.28 * S, 0.008 * S, 2, L.smooth)),
            matChalkFrame
        ));
        chalkFrame.position.set(postX + L.postSize * 0.5 + 0.012 * S, L.counterH + 0.52 * S, frontPostZ);
        animGroup.add(chalkFrame);

        const chalkDecalMat = makeCanvasDecal('decal_chalk_prices', (ctx, w, h) => {
            ctx.fillStyle = '#232C29';
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = '#E8DFC8';
            ctx.lineWidth = 8;
            ctx.strokeRect(14, 14, w - 28, h - 28);
            ctx.fillStyle = '#F2C929';
            ctx.font = 'bold 42px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('TODAY', w * 0.5, 68, w - 56);
            ctx.fillStyle = '#FFF6E5';
            ctx.font = 'bold 30px sans-serif';
            ctx.fillText('APPLES   $2', w * 0.5, 134, w - 56);
            ctx.fillText('ORANGES  $3', w * 0.5, 184, w - 56);
            ctx.fillText('LEMONS   $2', w * 0.5, 234, w - 56);
        }, { width: 256, height: 320, roughness: 0.86, transparent: false });
        mountSurfaceDecal('side_chalkboard_face', chalkFrame, chalkDecalMat, [0.24 * S, 0.31 * S], {
            face: '+x', surfaceOffset: 0.004 * S, conformToSurface: 'auto'
        });
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.counterH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [-L.standW * 0.32, L.counterH + 0.02 * S, 0.12 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_2', animGroup, [L.standW * 0.32, L.counterH + 0.02 * S, 0.12 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([plinth, countertop, frontLower], { name: 'col_stand_counter', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(awningOff, { name: 'col_stand_awning', type: 'box', parentNode: awningOff, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}