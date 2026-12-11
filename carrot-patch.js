// Asset: carrot_patch | Pack: farm | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (2m Grid-Locked Farm Diorama) | Rig: static_diorama
// Vinyl Chibi raised timber bed with tilled furrows, plump carrots, leafy crowns, signpost, watering can & night lantern.

export const meta = {
    id: 'carrot_patch',
    name: 'Carrot Patch',
    pack: 'farm',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['farm_plot', 'harvestable_crop', 'night_lantern'],
    sceneTags: ['farm', 'carrot', 'garden', 'crop', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'harvest_autumn', options: ['spring_sprout', 'harvest_autumn', 'heirloom_purple'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cropRows: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        growthStage: { type: 'number', group: 'proportion', default: 0.85, min: 0.45, max: 1.15, step: 0.1 },
        bedHeight: { type: 'number', group: 'proportion', default: 0.20, min: 0.14, max: 0.28, step: 0.02 },
        hasSignAndCan: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Autumn Harvest Patch', values: { season: 'harvest_autumn', accentColor: '', cropRows: 3, growthStage: 0.85, bedHeight: 0.20, hasSignAndCan: true, nightMode: false } },
        compact_min: { label: 'Spring Sprout Bed', values: { season: 'spring_sprout', accentColor: '', cropRows: 2, growthStage: 0.45, bedHeight: 0.14, hasSignAndCan: false, nightMode: false } },
        grand_max: { label: 'Bountiful Four-Row Plot', values: { season: 'harvest_autumn', accentColor: '#FF9E2C', cropRows: 4, growthStage: 1.15, bedHeight: 0.28, hasSignAndCan: true, nightMode: false } },
        night_or_state: { label: 'Lantern Lit Heirloom', values: { season: 'heirloom_purple', accentColor: '#FF9E2C', cropRows: 3, growthStage: 0.95, bedHeight: 0.22, hasSignAndCan: true, nightMode: true } },
        alt_silhouette: { label: 'Heirloom Four-Row Bare', values: { season: 'heirloom_purple', accentColor: '', cropRows: 4, growthStage: 0.75, bedHeight: 0.18, hasSignAndCan: false, nightMode: false } }
    },
    relatedAssets: ['wooden_farm_fence', 'pumpkin_patch', 'stylized_scarecrow', 'farm_watering_trough'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['spring_sprout', 'harvest_autumn', 'heirloom_purple'], 'harvest_autumn');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cropRows = clampInt(options.cropRows, 2, 4, 3);
    const growthStage = clamp(options.growthStage, 0.45, 1.15, 0.85);
    const bedHeight = clamp(options.bedHeight, 0.14, 0.28, 0.20);
    const hasSignAndCan = options.hasSignAndCan !== undefined ? Boolean(options.hasSignAndCan) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ season, accentColor, cropRows, growthStage, bedHeight, hasSignAndCan, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        spring_sprout: {
            turf: '#62B34B', soil: '#63432B', soilDark: '#4D321E',
            timber: '#A8794A', timberDark: '#78512D',
            carrot: '#F59331', leaf: '#4CC250', leafTip: '#7AD957',
            can: '#9FB8C9', glow: '#FFB84D'
        },
        harvest_autumn: {
            turf: '#56A846', soil: '#593A24', soilDark: '#442B19',
            timber: '#9C6B3F', timberDark: '#6E4726',
            carrot: '#F06E1E', leaf: '#389942', leafTip: '#5EBA4C',
            can: '#B8C4D0', glow: '#FF9E2C'
        },
        heirloom_purple: {
            turf: '#4C9647', soil: '#4E3426', soilDark: '#3A251B',
            timber: '#8C623E', timberDark: '#5E3D22',
            carrot: '#8E3874', leaf: '#2E8547', leafTip: '#59B056',
            can: '#C49A52', glow: '#FFA838'
        }
    };
    const pal = PALETTES[season] || PALETTES.harvest_autumn;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileSize: 2.0,
        turfH: 0.07,
        bedW: 1.56,
        bedD: 1.46,
        bedH: bedHeight,
        bedCenterZ: -0.06,
        plankThick: 0.055,
        postW: 0.095,
        soilTopY: 0.07 + bedHeight - 0.025,
        ridgeH: 0.055,
        cropRows,
        growthStage,
        rCarrot: 0.044 * (0.78 + 0.24 * growthStage),
        carrotLen: 0.22 * (0.76 + 0.28 * growthStage),
        leafH: 0.21 * (0.55 + 0.55 * growthStage),
        rCan: 0.095,
        canH: 0.21,
        rLantern: 0.068
    });

    const matTurf = makeMat('mat_patch_turf', 'primary_surface', { color: pal.turf, roughness: 0.86, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matSoil = makeMat('mat_patch_soil', 'stone_mineral', { color: pal.soil, roughness: 0.92, metalness: 0.0, microKind: 'stone' });
    const matSoilRidge = makeMat('mat_patch_ridge', 'stone_mineral', { color: pal.soilDark, roughness: 0.90, metalness: 0.0, microKind: 'stone' });
    const matTimber = makeMat('mat_patch_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matTimberDark = makeMat('mat_patch_timber_dark', 'wood_natural', { color: pal.timberDark, roughness: 0.78, metalness: 0.02, microKind: 'wood' });
    const matCarrot = makeMat('mat_patch_carrot', 'organic_skin', { color: pal.carrot, roughness: 0.44, metalness: 0.04 });
    const matLeaf = makeMat('mat_patch_leaf', 'cloth_accent', { color: pal.leaf, roughness: 0.48, metalness: 0.03 });
    const matLeafTip = makeMat('mat_patch_leaf_tip', 'cloth_accent', { color: pal.leafTip, roughness: 0.46, metalness: 0.03 });
    const matStone = makeMat('mat_patch_stone', 'stone_mineral', { color: '#7A828E', roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matMetal = makeMat('mat_patch_metal', 'metal_hardware', { color: pal.can, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_patch_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_patch_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86 });
    const matGlass = makeMat('mat_patch_glass', 'glass_clear', { color: '#FFF2D6', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false });
    const matGlow = makeMat('mat_patch_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.harvest_autumn;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_patch_turf) matByName.mat_patch_turf.color.set(p.turf);
        if (matByName.mat_patch_soil) matByName.mat_patch_soil.color.set(p.soil);
        if (matByName.mat_patch_ridge) matByName.mat_patch_ridge.color.set(p.soilDark);
        if (matByName.mat_patch_timber) matByName.mat_patch_timber.color.set(p.timber);
        if (matByName.mat_patch_timber_dark) matByName.mat_patch_timber_dark.color.set(p.timberDark);
        if (matByName.mat_patch_carrot) matByName.mat_patch_carrot.color.set(p.carrot);
        if (matByName.mat_patch_leaf) matByName.mat_patch_leaf.color.set(p.leaf);
        if (matByName.mat_patch_leaf_tip) matByName.mat_patch_leaf_tip.color.set(p.leafTip);
        if (matByName.mat_patch_metal) matByName.mat_patch_metal.color.set(p.can);
        if (matByName.mat_patch_lantern_glow) {
            matByName.mat_patch_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_patch_lantern_glow, g, 0.18);
            setNightEmissive(matByName.mat_patch_lantern_glow, g, 1.55);
        }
    });

    // 1. 2.000 x 2.000 m Grid-Locked Turf Plinth
    const turfBase = markNamedPart(makeMesh(
        'patch_turf_base',
        makeRoundedBox(L.tileSize, L.turfH, L.tileSize, 0.022, 2, 2.5),
        matTurf
    ));
    turfBase.position.set(0, L.turfH * 0.5, 0);
    animGroup.add(turfBase);

    // 2. Raised Timber Bed Frame (strictly within ±0.92 m)
    const bedBaseY = L.turfH - 0.015;
    const postH = L.bedH + 0.055;
    const halfBedW = L.bedW * 0.5;
    const halfBedD = L.bedD * 0.5;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postW, 0.018, 2, 2.5));
    const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.018, 0.028, L.postW + 0.018, 0.008, 1, 2.5));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.014, 0.036, L.postW + 0.014, 0.006, 1, 2.4));

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const px = sx * halfBedW;
            const pz = L.bedCenterZ + sz * halfBedD;
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const post = makeMesh(`bed_corner_post_${tag}`, postGeo, matTimberDark);
            post.position.set(px, bedBaseY + postH * 0.5, pz);
            const cap = makeMesh(`bed_post_cap_${tag}`, postCapGeo, matTimber);
            cap.position.set(px, bedBaseY + postH + 0.006, pz);
            const brk = makeMesh(`bed_corner_bracket_${tag}`, bracketGeo, matBrass);
            brk.position.set(px, bedBaseY + L.bedH * 0.52, pz);
            animGroup.add(post, cap, brk);
        }
    }
    postGeo.dispose(); postCapGeo.dispose(); bracketGeo.dispose();

    const plankH = (L.bedH - 0.014) * 0.5;
    const fbPlankW = L.bedW - L.postW + 0.025;
    const lrPlankD = L.bedD - L.postW + 0.025;
    const fbPlankGeo = bakeConvexEdgeHighlight(makeRoundedBox(fbPlankW, plankH, L.plankThick, 0.014, 2, 2.45));
    const lrPlankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plankThick, plankH, lrPlankD, 0.014, 2, 2.45));

    for (let tier = 0; tier < 2; tier++) {
        const py = bedBaseY + 0.012 + plankH * 0.5 + tier * (plankH + 0.008);
        const plankMat = tier === 0 ? matTimberDark : matTimber;
        for (const sz of [-1, 1]) {
            const pFB = makeMesh(`bed_plank_${sz > 0 ? 'front' : 'back'}_${tier + 1}`, fbPlankGeo, plankMat);
            pFB.position.set(0, py, L.bedCenterZ + sz * halfBedD);
            animGroup.add(pFB);
        }
        for (const sx of [-1, 1]) {
            const pLR = makeMesh(`bed_plank_${sx > 0 ? 'left' : 'right'}_${tier + 1}`, lrPlankGeo, plankMat);
            pLR.position.set(sx * halfBedW, py, L.bedCenterZ);
            animGroup.add(pLR);
        }
    }
    fbPlankGeo.dispose(); lrPlankGeo.dispose();

    // 3. Tilled Soil Bed & Furrow Ridges
    const soilW = L.bedW - L.plankThick * 1.4;
    const soilD = L.bedD - L.plankThick * 1.4;
    const soilH = L.bedH - 0.02;
    const soilBed = markNamedPart(makeMesh(
        'patch_soil_bed',
        makeRoundedBox(soilW, soilH, soilD, 0.03, 2, 2.4),
        matSoil
    ));
    soilBed.position.set(0, bedBaseY + soilH * 0.5 + 0.004, L.bedCenterZ);
    animGroup.add(soilBed);

    const ridgeSpanZ = soilD - 0.24;
    const ridgeW = soilW - 0.14;
    const ridgeD = Math.min(0.24, (ridgeSpanZ / L.cropRows) * 0.72);
    const ridgeGeo = makeRoundedBox(ridgeW, L.ridgeH, ridgeD, 0.024, 2, 2.35, 0.84);

    // Reusable Watertight Carrot Root & Sculpted Leaf Frond Geometries
    const rC = L.rCarrot;
    const cLen = L.carrotLen;
    const carrotLathePts = [
        [0, -cLen * 0.62],
        [rC * 0.16, -cLen * 0.54],
        [rC * 0.44, -cLen * 0.30],
        [rC * 0.76, -cLen * 0.04],
        [rC * 0.96, cLen * 0.18],
        [rC * 1.00, cLen * 0.30],
        [rC * 0.82, cLen * 0.36],
        [rC * 0.36, cLen * 0.38],
        [0, cLen * 0.38]
    ];
    const carrotGeo = makeLatheProfile(carrotLathePts, lodSeg(10, 8), null, 38);
    const leafCenterGeo = makeSmoothBlob(0.036 * (0.7 + 0.3 * growthStage), { wSeg: 7, hSeg: 6, amp: 0.14, scaleX: 0.72, scaleY: 2.35, scaleZ: 0.65 });
    const leafSideGeo = makeSmoothBlob(0.031 * (0.7 + 0.3 * growthStage), { wSeg: 7, hSeg: 6, amp: 0.16, scaleX: 0.78, scaleY: 2.05, scaleZ: 0.58 });
    const stemRingGeo = makeLatheProfile([
        [0, 0], [rC * 0.38, 0], [rC * 0.44, 0.016], [rC * 0.30, 0.026], [0, 0.026]
    ], 8);

    const colsPerRow = 4;
    const colStartX = -ridgeW * 0.39;
    const colStepX = (ridgeW * 0.78) / (colsPerRow - 1);

    for (let row = 0; row < L.cropRows; row++) {
        const uRow = L.cropRows === 1 ? 0.5 : row / (L.cropRows - 1);
        const rz = L.bedCenterZ - ridgeSpanZ * 0.44 + uRow * ridgeSpanZ * 0.88;
        const ridge = makeMesh(`soil_ridge_${row + 1}`, ridgeGeo, matSoilRidge);
        ridge.position.set(0, L.soilTopY + L.ridgeH * 0.36, rz);
        animGroup.add(ridge);

        const ridgeTopY = L.soilTopY + L.ridgeH * 0.84;
        for (let col = 0; col < colsPerRow; col++) {
            const jitterX = (rand() - 0.5) * 0.045;
            const jitterZ = (rand() - 0.5) * 0.032;
            const cx = colStartX + col * colStepX + jitterX;
            const cz = rz + jitterZ;
            const sizeMul = 0.88 + rand() * 0.24;
            const exposeY = ridgeTopY + (0.012 + 0.022 * growthStage) * sizeMul;

            const carrotGroup = new THREE.Group();
            carrotGroup.name = `carrot_plant_r${row + 1}_c${col + 1}`;
            carrotGroup.position.set(cx, exposeY, cz);
            carrotGroup.rotation.set((rand() - 0.5) * 0.16, rand() * Math.PI * 2, (rand() - 0.5) * 0.16);

            const bodyMesh = makeMesh(`carrot_root_r${row + 1}_c${col + 1}`, carrotGeo, matCarrot);
            bodyMesh.position.set(0, -cLen * 0.16 * sizeMul, 0);
            bodyMesh.scale.setScalar(sizeMul);
            carrotGroup.add(bodyMesh);

            const crownY = cLen * 0.20 * sizeMul;
            const crown = makeMesh(`carrot_collar_r${row + 1}_c${col + 1}`, stemRingGeo, matLeaf);
            crown.position.set(0, crownY - 0.006, 0);
            carrotGroup.add(crown);

            const midLeaf = makeMesh(`carrot_leaf_mid_r${row + 1}_c${col + 1}`, leafCenterGeo, matLeafTip);
            midLeaf.position.set(0, crownY + L.leafH * 0.38 * sizeMul, 0);
            midLeaf.rotation.set(0.08, 0, (rand() - 0.5) * 0.14);
            carrotGroup.add(midLeaf);

            for (let f = 0; f < 3; f++) {
                const ang = (f / 3) * Math.PI * 2 + 0.35;
                const frond = makeMesh(`carrot_frond_r${row + 1}_c${col + 1}_${f + 1}`, leafSideGeo, f === 0 ? matLeafTip : matLeaf);
                frond.position.set(
                    Math.cos(ang) * 0.032 * sizeMul,
                    crownY + L.leafH * 0.30 * sizeMul,
                    Math.sin(ang) * 0.032 * sizeMul
                );
                frond.rotation.set(Math.sin(ang) * 0.52, -ang, -Math.cos(ang) * 0.52);
                carrotGroup.add(frond);
            }
            animGroup.add(carrotGroup);
        }
    }
    ridgeGeo.dispose();

    // 4. Freshly Harvested Hero Carrots Resting on Front-Left Turf Apron
    const harvestTray = markNamedPart(makeMesh(
        'harvest_wood_board',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.026, 0.22, 0.008, 1, 2.5)),
        matTimber
    ));
    harvestTray.position.set(-0.48, L.turfH + 0.008, 0.80);
    harvestTray.rotation.y = 0.14;
    animGroup.add(harvestTray);

    const harvestedSpecs = [
        { pos: [-0.52, L.turfH + 0.052, 0.79], rot: [0.06, 0.28, Math.PI * 0.48], sc: 1.08 },
        { pos: [-0.42, L.turfH + 0.048, 0.82], rot: [-0.04, -0.18, Math.PI * 0.51], sc: 0.96 }
    ];
    for (const [hi, hs] of harvestedSpecs.entries()) {
        const hGroup = new THREE.Group();
        hGroup.name = `harvested_carrot_${hi + 1}`;
        hGroup.position.set(hs.pos[0], hs.pos[1], hs.pos[2]);
        hGroup.rotation.set(hs.rot[0], hs.rot[1], hs.rot[2]);
        const hBody = makeMesh(`harvested_carrot_body_${hi + 1}`, carrotGeo, matCarrot);
        hBody.scale.setScalar(hs.sc);
        const hCollar = makeMesh(`harvested_carrot_collar_${hi + 1}`, stemRingGeo, matLeaf);
        hCollar.position.set(0, cLen * 0.36 * hs.sc, 0);
        const hLeaf = makeMesh(`harvested_carrot_leaf_${hi + 1}`, leafCenterGeo, matLeafTip);
        hLeaf.position.set(0, cLen * 0.36 * hs.sc + L.leafH * 0.34, 0);
        hGroup.add(hBody, hCollar, hLeaf);
        animGroup.add(hGroup);
    }
    carrotGeo.dispose(); leafCenterGeo.dispose(); leafSideGeo.dispose(); stemRingGeo.dispose();

    // 5. Perimeter Storytelling Scatter (Pebbles & Clover Tufts on Back/Sides/Front)
    const pebbleGeo = makeFaceted(makeSmoothBlob(0.052, { wSeg: 7, hSeg: 5, amp: 0.18, scaleX: 1.35, scaleY: 0.62, scaleZ: 1.1 }));
    const pebbleCoords = [
        [0.86, 0.56, 0.92], [-0.86, 0.42, 0.80], [0.85, -0.62, 1.05],
        [-0.84, -0.74, 0.88], [0.18, -0.88, 0.96]
    ];
    for (const [pi, [px, pz, psc]] of pebbleCoords.entries()) {
        const peb = makeMesh(`patch_pebble_${pi + 1}`, pebbleGeo, matStone);
        peb.position.set(px, L.turfH + 0.012 * psc, pz);
        peb.scale.setScalar(psc);
        peb.rotation.y = rand() * Math.PI * 2;
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    const tuftGeo = makeSmoothBlob(0.068, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.2, scaleY: 0.78, scaleZ: 1.15 });
    const tuftCoords = [
        [-0.86, 0.82], [0.85, -0.84], [-0.86, -0.42], [0.06, 0.84]
    ];
    for (const [ti, [tx, tz]] of tuftCoords.entries()) {
        const tuft = makeMesh(`patch_clover_tuft_${ti + 1}`, tuftGeo, ti % 2 === 0 ? matLeaf : matLeafTip);
        tuft.position.set(tx, L.turfH + 0.032, tz);
        tuft.rotation.y = ti * 1.1;
        animGroup.add(tuft);
    }
    tuftGeo.dispose();

    // 6. Hero Asymmetric Props: Signpost, Galvanized Watering Can & Farm Lantern Post
    if (hasSignAndCan) {
        // 6a. Front-Right Wooden Carrot Signpost
        const signX = 0.56;
        const signZ = 0.79;
        const stakeH = 0.42;
        const stake = markNamedPart(makeMesh(
            'carrot_sign_stake',
            bakeConvexEdgeHighlight(makeRoundedBox(0.048, stakeH, 0.048, 0.010, 1, 2.5)),
            matTimberDark
        ));
        stake.position.set(signX, L.turfH + stakeH * 0.5 - 0.02, signZ);
        stake.rotation.set(0.04, -0.24, -0.05);
        animGroup.add(stake);

        const signBoard = markNamedPart(makeMesh(
            'carrot_sign_board',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.19, 0.034, 0.012, 2, 2.5)),
            matTimber
        ));
        signBoard.position.set(signX, L.turfH + stakeH - 0.06, signZ + 0.022);
        signBoard.rotation.set(-0.08, -0.24, -0.04);
        animGroup.add(signBoard);

        const signDecalMat = makeCanvasDecal('mat_carrot_sign_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#F7EAD2';
            ctx2d.fillRect(16, 16, w - 32, h - 32);
            ctx2d.strokeStyle = '#6E4726';
            ctx2d.lineWidth = 12;
            ctx2d.strokeRect(24, 24, w - 48, h - 48);
            // Stylized carrot icon on left
            ctx2d.fillStyle = '#389942';
            ctx2d.beginPath();
            ctx2d.ellipse(122, 86, 20, 36, -0.35, 0, Math.PI * 2);
            ctx2d.ellipse(142, 86, 20, 36, 0.35, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#F06E1E';
            ctx2d.beginPath();
            ctx2d.moveTo(96, 108);
            ctx2d.lineTo(168, 108);
            ctx2d.lineTo(132, 224);
            ctx2d.closePath();
            ctx2d.fill();
            // Label on right
            ctx2d.fillStyle = '#4A2C16';
            ctx2d.font = 'bold 58px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('CARROTS', 330, 126, 250);
            ctx2d.fillStyle = '#C95A18';
            ctx2d.font = 'bold 38px sans-serif';
            ctx2d.fillText('FRESH PATCH', 330, 186, 250);
        }, { width: 512, height: 256, roughness: 0.56, metalness: 0.02 });
        mountSurfaceDecal('carrot_sign_face', signBoard, signDecalMat, [0.27, 0.145], {
            face: '+z', surfaceOffset: 0.0045, parent: animGroup
        });

        // 6b. Vintage Galvanized Watering Can (Rear-Left Turf Margin for Back-3/4 Polish)
        const canGroup = new THREE.Group();
        canGroup.name = 'farm_watering_can';
        canGroup.position.set(-0.62, L.turfH - 0.008, -0.84);
        canGroup.rotation.y = 0.72;

        const canBodyGeo = makeLatheProfile([
            [0, 0], [L.rCan * 1.04, 0], [L.rCan * 1.08, 0.014],
            [L.rCan * 0.98, L.canH * 0.55], [L.rCan * 0.88, L.canH * 0.94],
            [L.rCan * 0.94, L.canH], [L.rCan * 0.74, L.canH],
            [L.rCan * 0.72, L.canH * 0.84], [0, L.canH * 0.84]
        ], lodSeg(14, 10), null, 36);
        const canBody = markNamedPart(makeMesh('watering_can_body', canBodyGeo, matMetal));
        canGroup.add(canBody);

        const canBand = makeMesh(
            'watering_can_band',
            makeLatheProfile([
                [0, 0.075], [L.rCan * 1.04, 0.075], [L.rCan * 1.04, 0.105], [0, 0.105]
            ], 12),
            matBrass
        );
        canGroup.add(canBand);

        const spoutPts = [
            [0, 0.042, L.rCan * 0.78],
            [0, 0.11, L.rCan * 1.55],
            [0, 0.19, L.rCan * 2.18]
        ];
        const canSpout = makeMesh('watering_can_spout', makeTaperedTube(spoutPts, [0.024, 0.018, 0.014], 10, 8), matMetal);
        canGroup.add(canSpout);

        const roseGeo = makeLatheProfile([
            [0, 0], [0.015, 0], [0.036, 0.032], [0.038, 0.044], [0, 0.046]
        ], 10);
        const canRose = makeMesh('watering_can_rose', roseGeo, matBrass);
        canRose.position.set(0, 0.19, L.rCan * 2.18);
        canRose.rotation.x = 0.88;
        canGroup.add(canRose);

        const handlePts = [
            [0, L.canH * 0.86, L.rCan * 0.55],
            [0, L.canH * 1.32, 0],
            [0, L.canH * 1.18, -L.rCan * 1.22],
            [0, L.canH * 0.34, -L.rCan * 1.32],
            [0, L.canH * 0.26, -L.rCan * 0.86]
        ];
        const canHandle = makeMesh('watering_can_handle', makeTaperedTube(handlePts, 0.012, 14, 8), matBrass);
        canGroup.add(canHandle);
        animGroup.add(canGroup);

        // 6c. Rear-Right Farm Lantern Post (Localized Night Accent <= 10%)
        const lanX = 0.68;
        const lanZ = -0.82;
        const lanPostH = 0.86;
        const lanPost = markNamedPart(makeMesh(
            'farm_lantern_post',
            bakeConvexEdgeHighlight(makeRoundedBox(0.068, lanPostH, 0.068, 0.014, 2, 2.5)),
            matTimberDark
        ));
        lanPost.position.set(lanX, L.turfH + lanPostH * 0.5 - 0.02, lanZ);
        animGroup.add(lanPost);

        const armY = L.turfH + lanPostH - 0.07;
        const armTipX = lanX - 0.24;
        const armTipZ = lanZ + 0.06;
        makeStrutBetween('lantern_arm_beam', [lanX + 0.02, armY, lanZ], [armTipX, armY, armTipZ], 0.024, matTimber, { parent: animGroup, embed: 0.02 });
        makeStrutBetween('lantern_arm_brace', [lanX, armY - 0.17, lanZ], [lanX - 0.15, armY, lanZ + 0.036], 0.018, matTimberDark, { parent: animGroup, embed: 0.02 });
        makeStrutBetween('lantern_hook_chain', [armTipX, armY, armTipZ], [armTipX, armY - 0.085, armTipZ], 0.008, matIron, { parent: animGroup, embed: 0.012 });

        const lanCenterY = armY - 0.175;
        const lanCap = makeMesh(
            'farm_lantern_cap',
            makeLatheProfile([
                [0, 0], [L.rLantern * 1.18, 0], [L.rLantern * 0.92, 0.038],
                [L.rLantern * 0.36, 0.062], [0, 0.074]
            ], 10),
            matIron
        );
        lanCap.position.set(armTipX, lanCenterY + 0.056, armTipZ);
        const lanBase = makeMesh(
            'farm_lantern_base',
            makeLatheProfile([
                [0, 0], [L.rLantern * 0.98, 0], [L.rLantern * 1.06, 0.024], [0, 0.028]
            ], 10),
            matIron
        );
        lanBase.position.set(armTipX, lanCenterY - 0.072, armTipZ);

        const lanGlass = makeMesh(
            'farm_lantern_glass',
            makeLatheProfile([
                [0, -0.052], [L.rLantern * 0.78, -0.052], [L.rLantern * 0.86, 0.056], [0, 0.056]
            ], 10),
            matGlass,
            false
        );
        lanGlass.position.set(armTipX, lanCenterY, armTipZ);

        const lanCore = markNamedPart(makeMesh(
            'farm_lantern_core',
            makeLatheProfile([
                [0, -0.034], [0.022, -0.030], [0.026, 0.004], [0.016, 0.032], [0, 0.044]
            ], 10),
            matGlow,
            false
        ));
        lanCore.position.set(armTipX, lanCenterY - 0.004, armTipZ);
        animGroup.add(lanCap, lanBase, lanGlass, lanCore);

        for (let m = 0; m < 4; m++) {
            const ma = (m / 4) * Math.PI * 2 + Math.PI * 0.25;
            const mx = armTipX + Math.cos(ma) * L.rLantern * 0.88;
            const mz = armTipZ + Math.sin(ma) * L.rLantern * 0.88;
            makeStrutBetween(`lantern_mullion_${m + 1}`, [mx, lanCenterY - 0.054, mz], [mx, lanCenterY + 0.058, mz], 0.006, matIron, { parent: animGroup, embed: 0.008 });
        }
    }

    // 7. Standard Sockets & Analytical Physics Collider
    addSocket('front_entry', animGroup, [0, L.turfH, 0.92], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('tile_center', animGroup, [0, L.soilTopY + L.ridgeH, L.bedCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('harvest_pickup', animGroup, [-0.48, L.turfH + 0.02, 0.80], [0, 0.14, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_carrot_patch_main', type: 'box', parentNode: animGroup, layer: 'terrain' });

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