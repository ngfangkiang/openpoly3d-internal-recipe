// Asset: stone_farm_well | Pack: farm | OpenPoly3D V1.0 Recipe
// 2x2m grid-locked vinyl_chibi stone farm well with rotary windlass, hanging bucket, flared roof & asymmetric trough/lantern.

export const meta = {
    id: 'stone_farm_well',
    name: 'Stone Farm Well',
    pack: 'farm',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['farm_landmark', 'water_source', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['well', 'farm', 'stone', 'village', 'water', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'meadow_slate', options: ['meadow_slate', 'terracotta_hearth', 'mossy_timber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wellRadius: { type: 'number', group: 'proportion', default: 0.54, min: 0.46, max: 0.62, step: 0.04 },
        roofHeight: { type: 'number', group: 'proportion', default: 1.88, min: 1.68, max: 2.08, step: 0.10 },
        roofStyle: { type: 'select', group: 'structure', default: 'shingle_gable', options: ['shingle_gable', 'open_beam'] },
        hasTroughAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Meadow Slate Well', values: { colorway: 'meadow_slate', accentColor: '', wellRadius: 0.54, roofHeight: 1.88, roofStyle: 'shingle_gable', hasTroughAndLantern: true, nightMode: false } },
        compact_min: { label: 'Open Beam Well', values: { colorway: 'mossy_timber', accentColor: '', wellRadius: 0.46, roofHeight: 1.68, roofStyle: 'open_beam', hasTroughAndLantern: false, nightMode: false } },
        grand_max: { label: 'Grand Terracotta Well', values: { colorway: 'terracotta_hearth', accentColor: '', wellRadius: 0.62, roofHeight: 2.08, roofStyle: 'shingle_gable', hasTroughAndLantern: true, nightMode: false } },
        night_or_state: { label: 'Lantern Lit Well', values: { colorway: 'meadow_slate', accentColor: '#FF9E2C', wellRadius: 0.54, roofHeight: 1.98, roofStyle: 'shingle_gable', hasTroughAndLantern: true, nightMode: true } },
        alt_silhouette: { label: 'Rustic Trough Pergola', values: { colorway: 'terracotta_hearth', accentColor: '#FFB347', wellRadius: 0.58, roofHeight: 1.78, roofStyle: 'open_beam', hasTroughAndLantern: true, nightMode: false } }
    },
    relatedAssets: ['wooden_farm_barn', 'farm_windmill_tower', 'hay_wagon_cart', 'wooden_fence_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        mountPivotAtLocal, makeOffsetGroup,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY,
        makeSmoothBlob, makeGroundFoliageClump, makeFoliageAlphaTexture, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['meadow_slate', 'terracotta_hearth', 'mossy_timber'], 'meadow_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wellRadius = clamp(options.wellRadius, 0.46, 0.62, 0.54);
    const roofHeight = clamp(options.roofHeight, 1.68, 2.08, 1.88);
    const roofStyle = pick(options.roofStyle, ['shingle_gable', 'open_beam'], 'shingle_gable');
    const hasTroughAndLantern = options.hasTroughAndLantern !== undefined ? Boolean(options.hasTroughAndLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wellRadius, roofHeight, roofStyle, hasTroughAndLantern, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        meadow_slate: {
            stone: '#7E8792', stoneAlt: '#6A737E', coping: '#919AA6',
            timber: '#6E4726', woodWarm: '#9C6B3F', roof: '#415973',
            earth: '#7A5C43', grass: '#56A846', water: '#2A7DA8',
            glow: '#FF9E2C', crestBg: '#5A3A22'
        },
        terracotta_hearth: {
            stone: '#8B857C', stoneAlt: '#746E66', coping: '#A29B90',
            timber: '#5D3B22', woodWarm: '#A56F3F', roof: '#A64B38',
            earth: '#856244', grass: '#62A844', water: '#2884A4',
            glow: '#FFB347', crestBg: '#6B3424'
        },
        mossy_timber: {
            stone: '#707B75', stoneAlt: '#5D6862', coping: '#85918A',
            timber: '#5A412A', woodWarm: '#8C6239', roof: '#37684A',
            earth: '#6C533D', grass: '#4B9B42', water: '#247A8F',
            glow: '#FFBE42', crestBg: '#3D4F36'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.meadow_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tileH = 0.14;
    const wellH = 0.76;
    const wellTopY = tileH + wellH;
    const rWellOuter = wellRadius;
    const rWellTop = wellRadius * 0.94;
    const rWellInner = wellRadius - 0.13;
    const rApron = Math.min(0.86, wellRadius + 0.24);
    const postX = rWellTop - 0.06;
    const postH = roofHeight - wellTopY + 0.16;
    const rollerY = wellTopY + (roofHeight - wellTopY) * 0.50;
    const rRoller = 0.068;
    const roofW = Math.min(1.76, (postX + 0.36) * 2);
    const roofD = Math.min(1.56, rWellOuter * 2.38);
    const pitchH = 0.62;
    const roofThick = 0.095;
    const roofSag = Math.min(0.08, roleProfile.roofSag || 0.06);
    const roofTopY = roofStyle === 'shingle_gable' ? (roofHeight + pitchH + 0.11) : (roofHeight + 0.24);

    const L = strictLayout({
        tileW: 2.0, tileH, tileD: 2.0,
        turfH: 0.032, apronH: 0.036,
        wellH, wellTopY, rWellOuter, rWellTop, rWellInner, rApron,
        postX, postW: 0.13, postH,
        rollerY, rRoller,
        bucketRestY: wellTopY + 0.24, rBucketTop: 0.135, rBucketBot: 0.105, bucketH: 0.25,
        roofHeight, roofW, roofD, pitchH, roofThick, roofSag, roofTopY
    });

    const matEarth = makeMat('mat_well_earth', 'stone_mineral', { color: pal.earth, roughness: 0.92, metalness: 0.02, weathering: 'subtle' });
    const matGrass = makeMat('mat_well_grass', 'primary_surface', { color: pal.grass, roughness: 0.85, metalness: 0.02 });
    const matStone = makeMat('mat_well_stone', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.02, weathering: 'subtle' });
    const matStoneAlt = makeMat('mat_well_stone_alt', 'stone_mineral', { color: pal.stoneAlt, roughness: 0.91, metalness: 0.02, weathering: 'subtle' });
    const matCoping = makeMat('mat_well_coping', 'stone_mineral', { color: pal.coping, roughness: 0.86, metalness: 0.03 });
    const matTimber = makeMat('mat_well_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.03 });
    const matWoodWarm = makeMat('mat_well_wood_warm', 'wood_natural', { color: pal.woodWarm, roughness: 0.70, metalness: 0.03 });
    const matRoof = makeMat('mat_well_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matRope = makeMat('mat_well_rope', 'cloth_accent', { color: '#C8A876', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
    const matIron = makeMat('mat_well_iron', 'metal_hardware', { color: '#383E48', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_well_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matWater = makeMat('mat_well_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.14,
        emissive: '#1D5E80', emissiveIntensity: nightMode ? 0.35 : 0.06,
        dayEmissive: '#1D5E80', dayEmissiveIntensity: 0.06,
        nightEmissive: '#38B6E8', nightEmissiveIntensity: 0.38
    });
    const matGlow = makeMat('mat_well_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const leafTex = makeFoliageAlphaTexture('grass_tuft', { baseColor: '#3E8032', tipColor: '#76C252', size: 256 });
    const matGrassBlade = makeMat('mat_well_grass_tuft', 'primary_surface', {
        color: '#FFFFFF', map: leafTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.82, metalness: 0.02, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.meadow_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_well_earth) matByName.mat_well_earth.color.set(p.earth);
        if (matByName.mat_well_grass) matByName.mat_well_grass.color.set(p.grass);
        if (matByName.mat_well_stone) matByName.mat_well_stone.color.set(p.stone);
        if (matByName.mat_well_stone_alt) matByName.mat_well_stone_alt.color.set(p.stoneAlt);
        if (matByName.mat_well_coping) matByName.mat_well_coping.color.set(p.coping);
        if (matByName.mat_well_timber) matByName.mat_well_timber.color.set(p.timber);
        if (matByName.mat_well_wood_warm) matByName.mat_well_wood_warm.color.set(p.woodWarm);
        if (matByName.mat_well_roof) matByName.mat_well_roof.color.set(p.roof);
        if (matByName.mat_well_water) {
            matByName.mat_well_water.color.set(p.water);
            setDayEmissive(matByName.mat_well_water, '#1D5E80', 0.06);
            setNightEmissive(matByName.mat_well_water, '#38B6E8', 0.38);
        }
        if (matByName.mat_well_lantern_glow) {
            matByName.mat_well_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_well_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_well_lantern_glow, g, 1.55);
        }
    });

    // 1. Exact 2.000m x 2.000m grid-locked farm plinth + grass pad + cobble apron
    const tileBase = markNamedPart(makeMesh('well_tile_base', makeRoundedBox(L.tileW, L.tileH, L.tileD, 0.02, { segments: 2, smoothness: 2.4, flatAxes: ['x', 'z'] }), matEarth));
    tileBase.position.set(0, L.tileH * 0.5, 0);
    animGroup.add(tileBase);

    const turfPad = makeMesh('well_turf_pad', makeRoundedBox(1.92, L.turfH, 1.92, 0.014, 2, 2.4), matGrass);
    turfPad.position.set(0, L.tileH + L.turfH * 0.5 - 0.008, 0);
    animGroup.add(turfPad);

    const apronPts = [
        [0, 0], [L.rApron, 0], [L.rApron, L.apronH * 0.72],
        [L.rApron - 0.03, L.apronH], [0, L.apronH]
    ];
    const apron = markNamedPart(makeMesh('well_cobble_apron', makeLatheProfile(apronPts, 24), matStoneAlt));
    apron.position.set(0, L.tileH + L.turfH - 0.012, 0);
    animGroup.add(apron);

    const stepGeo = makeRoundedBox(0.32, 0.044, 0.20, 0.016, 2, 2.4);
    for (const [si, sx, sz, sRot] of [
        [1, -0.18, Math.min(0.82, L.rApron - 0.02), 0.08],
        [2, 0.16, Math.min(0.84, L.rApron + 0.04), -0.06]
    ]) {
        const st = makeMesh(`well_step_stone_${si}`, stepGeo, matCoping);
        st.position.set(sx, L.tileH + L.turfH + 0.012, sz);
        st.rotation.y = sRot;
        animGroup.add(st);
    }
    stepGeo.dispose();

    // 2. Watertight hollow tapered stone well drum + staggered hand-laid ashlar blocks + coping ring
    const drumPts = [
        [0, 0], [L.rWellOuter, 0], [L.rWellOuter * 0.985, L.wellH * 0.45],
        [L.rWellTop, L.wellH - 0.02], [L.rWellTop - 0.02, L.wellH],
        [L.rWellInner + 0.02, L.wellH], [L.rWellInner, L.wellH - 0.02],
        [L.rWellInner, 0.20], [0, 0.20]
    ];
    const wellDrum = markNamedPart(makeMesh('well_stone_drum', makeLatheProfile(drumPts, 28), matStone));
    wellDrum.position.set(0, L.tileH - 0.01, 0);
    animGroup.add(wellDrum);

    const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.18, 0.09, 0.026, 2, 2.45));
    const courses = [
        { y: L.tileH + 0.14, r: L.rWellOuter - 0.012, count: 10, phase: 0 },
        { y: L.tileH + 0.35, r: L.rWellOuter * 0.975 - 0.012, count: 10, phase: Math.PI / 10 },
        { y: L.tileH + 0.56, r: L.rWellTop - 0.008, count: 10, phase: 0.08 }
    ];
    let blockIdx = 1;
    for (const c of courses) {
        for (let i = 0; i < c.count; i++) {
            const ang = c.phase + (i / c.count) * Math.PI * 2;
            const bm = makeMesh(`well_stone_block_${blockIdx}`, blockGeo, blockIdx % 3 === 0 ? matStoneAlt : matStone);
            bm.position.set(Math.sin(ang) * c.r, c.y + (rand() - 0.5) * 0.014, Math.cos(ang) * c.r);
            bm.rotation.set((rand() - 0.5) * 0.05, ang, (rand() - 0.5) * 0.05);
            animGroup.add(bm);
            blockIdx++;
        }
    }
    blockGeo.dispose();

    const copingSegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.29, 0.11, 0.21, 0.028, 2, 2.45));
    const copingCount = 10;
    const rCopingMid = (L.rWellTop + L.rWellInner) * 0.5 + 0.015;
    for (let i = 0; i < copingCount; i++) {
        const ang = (i / copingCount) * Math.PI * 2 + Math.PI / copingCount;
        const cp = makeMesh(`well_coping_stone_${i + 1}`, copingSegGeo, matCoping);
        cp.position.set(Math.sin(ang) * rCopingMid, L.wellTopY + 0.036, Math.cos(ang) * rCopingMid);
        cp.rotation.set((rand() - 0.5) * 0.03, ang, (rand() - 0.5) * 0.03);
        animGroup.add(cp);
    }
    copingSegGeo.dispose();

    const waterDiscPts = [[0, 0], [L.rWellInner + 0.015, 0], [L.rWellInner + 0.015, 0.03], [0, 0.03]];
    const waterSurface = markNamedPart(makeMesh('water_surface', makeLatheProfile(waterDiscPts, 24), matWater, false));
    waterSurface.position.set(0, L.wellTopY - 0.22, 0);
    animGroup.add(waterSurface);

    // 3. Timber support posts, iron mounting collars, knee braces & upper tie-beam
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postW, 0.022, 2, 2.5));
    const collarGeo = makeRoundedBox(L.postW + 0.042, 0.09, L.postW + 0.042, 0.012, 2, 2.5);
    const rivetGeo = new THREE.SphereGeometry(0.014, 8, 6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;
        const post = markNamedPart(makeMesh(`well_post_${tag}`, postGeo, matTimber));
        post.position.set(px, L.wellTopY - 0.08 + L.postH * 0.5, 0);
        animGroup.add(post);

        const baseCollar = makeMesh(`well_post_collar_${tag}`, collarGeo, matIron);
        baseCollar.position.set(px, L.wellTopY + 0.11, 0);
        animGroup.add(baseCollar);

        const bearingCollar = makeMesh(`well_bearing_plate_${tag}`, collarGeo, matIron);
        bearingCollar.position.set(px, L.rollerY, 0);
        animGroup.add(bearingCollar);

        for (const rz of [-1, 1]) {
            const rv = makeMesh(`well_rivet_${tag}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            rv.position.set(px, L.rollerY, rz * (L.postW * 0.5 + 0.022));
            animGroup.add(rv);
        }

        makeStrutBetween(
            `well_knee_brace_${tag}`,
            [px, L.roofHeight - 0.34, 0],
            [px - sgn * 0.26, L.roofHeight - 0.04, 0],
            0.036, matTimber, { parent: animGroup, embed: 0.025 }
        );
    }
    postGeo.dispose();
    collarGeo.dispose();
    rivetGeo.dispose();

    const tieBeam = markNamedPart(makeMesh('well_tie_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 + 0.36, 0.13, 0.14, 0.02, 2, 2.5)), matTimber));
    tieBeam.position.set(0, L.roofHeight - 0.04, 0);
    animGroup.add(tieBeam);

    // 4. Articulated windlass roller & iron crank (crank_pivot) + sliding hanging bucket (bucket_pivot)
    const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [0, L.rollerY, 0], {
        role: 'windlass_crank', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const crankOffset = makeOffsetGroup(crankPivot, 'crank_offset', { rot: [0.35, 0, 0] });

    const rollerHalfW = L.postX - L.postW * 0.45;
    const rollerPts = [
        [0, -rollerHalfW], [L.rRoller * 1.18, -rollerHalfW], [L.rRoller * 1.18, -rollerHalfW + 0.04],
        [L.rRoller, -rollerHalfW + 0.05], [L.rRoller, rollerHalfW - 0.05],
        [L.rRoller * 1.18, rollerHalfW - 0.04], [L.rRoller * 1.18, rollerHalfW], [0, rollerHalfW]
    ];
    const rollerDrum = makeMesh('well_windlass_drum', makeLatheProfile(rollerPts, 18), matWoodWarm);
    rollerDrum.rotation.z = -Math.PI * 0.5;
    crankOffset.add(rollerDrum);

    const axleLen = L.postX * 2 + 0.32;
    const axleBar = makeMesh('well_windlass_axle', makeLatheProfile([[0, -axleLen * 0.5], [0.024, -axleLen * 0.5], [0.024, axleLen * 0.5], [0, axleLen * 0.5]], 12), matIron);
    axleBar.rotation.z = -Math.PI * 0.5;
    crankOffset.add(axleBar);

    const coilGeo = new THREE.TorusGeometry(L.rRoller + 0.015, 0.016, 8, 18);
    for (let ci = -2; ci <= 2; ci++) {
        const coil = makeMesh(`well_rope_coil_${ci + 3}`, coilGeo, matRope);
        coil.position.set(ci * 0.032, 0, 0);
        coil.rotation.y = Math.PI * 0.5;
        crankOffset.add(coil);
    }
    coilGeo.dispose();

    const crankArmX = Math.min(0.84, L.postX + 0.17);
    const crankArmThrow = 0.15;
    makeStrutBetween('well_crank_arm', [crankArmX, 0, 0], [crankArmX, crankArmThrow, 0], 0.018, matIron, { parent: crankOffset, embed: 0.016 });
    const handleXEnd = Math.min(0.89, crankArmX + 0.13);
    makeStrutBetween('well_crank_pin', [crankArmX, crankArmThrow, 0], [handleXEnd, crankArmThrow, 0], 0.014, matIron, { parent: crankOffset, embed: 0.012 });
    const crankHandle = makeMesh('well_crank_handle', makeLatheProfile([[0, 0], [0.028, 0], [0.032, 0.055], [0.028, 0.11], [0, 0.11]], 12), matWoodWarm);
    crankHandle.position.set(crankArmX + 0.015, crankArmThrow, 0);
    crankHandle.rotation.z = -Math.PI * 0.5;
    crankOffset.add(crankHandle);

    const bucketPivot = markNamedPart(mountPivotAtLocal('bucket_pivot', animGroup, [0, L.bucketRestY, 0], {
        role: 'hanging_bucket', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'], limitsMeters: { y: [-0.30, 0.20] }, slideAxis: [0, 1, 0]
    }));
    const bucketOffset = makeOffsetGroup(bucketPivot, 'bucket_offset', { pos: [0, 0, 0] });

    const bPts = [
        [0, 0], [L.rBucketBot, 0], [L.rBucketTop, L.bucketH],
        [L.rBucketTop - 0.018, L.bucketH], [L.rBucketBot - 0.016, 0.035], [0, 0.035]
    ];
    const bucketBody = makeMesh('well_bucket_body', makeLatheProfile(bPts, 16), matWoodWarm);
    bucketBody.position.set(0, -L.bucketH, 0);
    bucketOffset.add(bucketBody);

    for (const [hi, frac, rFrac] of [[1, 0.25, 0.25], [2, 0.78, 0.78]]) {
        const rHoop = L.rBucketBot + (L.rBucketTop - L.rBucketBot) * rFrac + 0.008;
        const hoopPts = [[rHoop - 0.006, 0], [rHoop, 0], [rHoop, 0.028], [rHoop - 0.006, 0.028], [rHoop - 0.006, 0]];
        const hoop = makeMesh(`well_bucket_hoop_${hi}`, makeLatheProfile(hoopPts, 18), matIron);
        hoop.position.set(0, -L.bucketH + L.bucketH * frac, 0);
        bucketOffset.add(hoop);
    }

    const bucketWater = makeMesh('well_bucket_water', makeLatheProfile([[0, 0], [L.rBucketTop - 0.022, 0], [L.rBucketTop - 0.022, 0.02], [0, 0.02]], 16), matWater, false);
    bucketWater.position.set(0, -0.055, 0);
    bucketOffset.add(bucketWater);

    const bailPts = [];
    for (let k = 0; k <= 10; k++) {
        const a = (k / 10) * Math.PI;
        bailPts.push([Math.cos(a) * (L.rBucketTop + 0.008), Math.sin(a) * 0.145, 0]);
    }
    const bucketBail = makeMesh('well_bucket_bail', makeTaperedTube(bailPts, 0.011, 14, 8), matIron);
    bucketOffset.add(bucketBail);

    const ropeTopY = L.rollerY - L.bucketRestY;
    const dropRope = makeMesh('well_hanging_rope', makeTaperedTube([[0, 0.135, 0], [0, ropeTopY * 0.5, 0.005], [0, ropeTopY, 0]], 0.015, 10, 8), matRope);
    bucketOffset.add(dropRope);

    // 5. Roof canopy (Flared Shingled Gable vs Open Pergola Beam)
    if (roofStyle === 'shingle_gable') {
        const roofMesh = markNamedPart(makeMesh('well_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
        roofMesh.position.set(0, L.roofHeight, 0);
        animGroup.add(roofMesh);

        const ridgeBeam = makeMesh('well_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.08, 0.11, 0.13, 0.022, 2, 2.5)), matTimber);
        ridgeBeam.position.set(0, L.roofHeight + L.pitchH + 0.035, 0);
        animGroup.add(ridgeBeam);

        const capGeo = makeRoundedBox(0.24, 0.055, 0.16, 0.014, 2, 2.4);
        for (let ri = 0; ri < 4; ri++) {
            const rx = -L.roofW * 0.34 + (ri / 3) * L.roofW * 0.68;
            const rc = makeMesh(`well_ridge_tile_${ri + 1}`, capGeo, matRoof);
            rc.position.set(rx, L.roofHeight + L.pitchH + 0.085, 0);
            animGroup.add(rc);
        }
        capGeo.dispose();

        const gHalfD = L.roofD * 0.40;
        const gablePts = [[-gHalfD, -0.02]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.postX, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.025;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.08, 0.014, { axis: 'x', cornerRadius: 0.015 });
        for (const sgn of [-1, 1]) {
            const gb = makeMesh(`well_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matWoodWarm);
            gb.position.set(sgn * L.postX, L.roofHeight, 0);
            animGroup.add(gb);
        }
        gableGeo.dispose();
    } else {
        const capBeam = markNamedPart(makeMesh('well_pergola_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 + 0.44, 0.12, 0.24, 0.024, 2, 2.4)), matWoodWarm));
        capBeam.position.set(0, L.roofHeight + 0.08, 0);
        animGroup.add(capBeam);

        const finialGeo = makeLatheProfile([[0, 0], [0.055, 0], [0.068, 0.05], [0.036, 0.11], [0.044, 0.15], [0, 0.19]], 14);
        for (const sgn of [-1, 1]) {
            const fn = makeMesh(`well_post_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
            fn.position.set(sgn * L.postX, L.roofHeight + 0.13, 0);
            animGroup.add(fn);
        }
        finialGeo.dispose();
    }

    // 6. Painted 512px circular farm guild crest medallion mounted on front tie-beam
    const crestMat = makeCanvasDecal('mat_well_farm_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.crestBg, primaryColor: '#E6B84C', accentColor: pal.roof });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18, clipCircle: true });
    const crestPlaque = makeMesh('well_crest_plaque', makeLatheProfile([[0, 0], [0.115, 0], [0.115, 0.026], [0.105, 0.034], [0, 0.034]], 20), matTimber);
    crestPlaque.position.set(0, L.roofHeight - 0.04, 0.072);
    crestPlaque.rotation.x = Math.PI * 0.5;
    animGroup.add(crestPlaque);
    mountSurfaceDecal('well_crest_decal', crestPlaque, crestMat, [0.19, 0.19], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
    });

    // 7. Hero asymmetric storytelling accents: wooden water trough + hanging iron lantern
    if (hasTroughAndLantern) {
        const troughX = -0.66;
        const troughZ = 0.44;
        const troughY = L.tileH + L.turfH + 0.16;
        const troughBody = markNamedPart(makeMesh('well_water_trough', makeRecessedPanel(0.32, 0.22, 0.56, 0.042, 0.13, 0.015, { face: '+y' }), matWoodWarm));
        troughBody.position.set(troughX, troughY, troughZ);
        troughBody.rotation.y = 0.22;
        animGroup.add(troughBody);

        const troughWater = makeMesh('well_trough_water', makeRoundedBox(0.22, 0.03, 0.46, 0.008, 1, 2.4), matWater, false);
        troughWater.position.set(troughX, troughY + 0.055, troughZ);
        troughWater.rotation.y = 0.22;
        animGroup.add(troughWater);

        const legGeo = makeRoundedBox(0.28, 0.09, 0.09, 0.014, 1, 2.4);
        for (const dz of [-0.18, 0.18]) {
            const lg = makeMesh(`well_trough_leg_${dz > 0 ? 'f' : 'b'}`, legGeo, matTimber);
            lg.position.set(troughX + Math.sin(0.22) * dz, L.tileH + L.turfH + 0.032, troughZ + Math.cos(0.22) * dz);
            lg.rotation.y = 0.22;
            animGroup.add(lg);
        }
        legGeo.dispose();

        const lanX = L.postX;
        const lanArmZ = 0.24;
        const lanTopY = L.roofHeight - 0.14;
        makeStrutBetween('well_lantern_arm', [lanX, lanTopY, 0], [lanX, lanTopY, lanArmZ], 0.016, matIron, { parent: animGroup, embed: 0.02 });
        makeStrutBetween('well_lantern_brace', [lanX, lanTopY - 0.16, 0], [lanX, lanTopY, lanArmZ * 0.68], 0.013, matIron, { parent: animGroup, embed: 0.02 });
        makeStrutBetween('well_lantern_chain', [lanX, lanTopY, lanArmZ], [lanX, lanTopY - 0.09, lanArmZ], 0.009, matIron, { parent: animGroup, embed: 0.012 });

        const lanCap = makeMesh('well_lantern_cap', makeLatheProfile([[0, 0], [0.095, 0], [0.055, 0.055], [0.024, 0.08], [0, 0.08]], 8), matIron);
        lanCap.position.set(lanX, lanTopY - 0.15, lanArmZ);
        animGroup.add(lanCap);

        const lanCore = markNamedPart(makeMesh('well_lantern_core', makeLatheProfile([[0, 0], [0.062, 0], [0.072, 0.07], [0.064, 0.14], [0, 0.14]], 8), matGlow, false));
        lanCore.position.set(lanX, lanTopY - 0.29, lanArmZ);
        animGroup.add(lanCore);

        const lanBase = makeMesh('well_lantern_base', makeLatheProfile([[0, 0], [0.076, 0], [0.084, 0.03], [0, 0.03]], 8), matIron);
        lanBase.position.set(lanX, lanTopY - 0.315, lanArmZ);
        animGroup.add(lanBase);
    }

    // 8. Grounded organic moss blobs & grass clumps around stone apron (strictly within ±0.88m)
    const mossGeo = makeSmoothBlob(0.13, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.3, scaleY: 0.65, scaleZ: 1.15 });
    for (const [mi, mx, mz, ms] of [
        [1, 0.66, 0.56, 1.0],
        [2, -0.68, -0.52, 1.15],
        [3, 0.62, -0.60, 0.9]
    ]) {
        const msMesh = makeMesh(`well_moss_clump_${mi}`, mossGeo, matGrass);
        msMesh.position.set(mx, L.tileH + L.turfH + 0.04, mz);
        msMesh.scale.setScalar(ms);
        animGroup.add(msMesh);
    }
    mossGeo.dispose();

    for (const [gi, gx, gz, gry] of [
        [1, 0.74, 0.36, 0.4],
        [2, -0.54, -0.70, 1.8]
    ]) {
        const clump = makeGroundFoliageClump(`well_grass_tuft_${gi}`, matGrassBlade, { blades: 6, width: 0.11, height: 0.19, tiltDeg: 22 });
        clump.position.set(gx, L.tileH + L.turfH - 0.008, gz);
        clump.rotation.y = gry;
        animGroup.add(clump);
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.tileH + L.turfH, 0.88], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.roofTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tile_center', animGroup, [0, L.wellTopY + 0.09, 0], [0, 0, 0], { accepts: ['pickup', 'vfx_status'] });

    addCollider({ name: 'col_well_tile', type: 'box', parentNode: animGroup, center: [0, L.tileH * 0.5, 0], halfExtents: [1.0, L.tileH * 0.5, 1.0], layer: 'terrain' });
    addCollider({ name: 'col_well_drum', type: 'capsule', parentNode: animGroup, center: [0, L.tileH + L.wellH * 0.5, 0], radius: L.rWellOuter + 0.04, height: L.wellH + 0.10, axis: 'y', layer: 'architecture' });
    addCollider({
        name: 'col_well_canopy', type: 'box', parentNode: animGroup,
        center: [0, (L.wellTopY + L.roofTopY) * 0.5, 0],
        halfExtents: [L.roofW * 0.5, (L.roofTopY - L.wellTopY) * 0.5, L.roofD * 0.5],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}