// Asset: farm_wooden_well | Pack: farm | OpenPoly3D V1.0 Recipe
// 2m grid-locked vinyl_chibi farm well with rotary windlass, hanging bucket, flared shingle roof, and asymmetric lantern/trough.

export const meta = {
    id: 'farm_wooden_well',
    name: 'Farm Wooden Well',
    pack: 'farm',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['water_source', 'rotary_crank', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['farm', 'well', 'wooden', 'rustic', 'water', 'rural', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'weathered_cedar', 'mossy_cottage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wellHeight: { type: 'number', group: 'proportion', default: 2.35, min: 2.05, max: 2.65, step: 0.15 },
        wellRadius: { type: 'number', group: 'proportion', default: 0.56, min: 0.48, max: 0.64, step: 0.04 },
        hasLanternAndTrough: { type: 'boolean', group: 'structure', default: true },
        roofStyle: { type: 'select', group: 'structure', default: 'shingle_gable', options: ['shingle_gable', 'open_beam'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Warm Oak Well',
            values: { colorway: 'warm_oak', accentColor: '', wellHeight: 2.35, wellRadius: 0.56, hasLanternAndTrough: true, roofStyle: 'shingle_gable', nightMode: false }
        },
        compact_min: {
            label: 'Compact Cedar Well',
            values: { colorway: 'weathered_cedar', accentColor: '', wellHeight: 2.05, wellRadius: 0.48, hasLanternAndTrough: false, roofStyle: 'shingle_gable', nightMode: false }
        },
        grand_max: {
            label: 'Grand Mossy Well',
            values: { colorway: 'mossy_cottage', accentColor: '', wellHeight: 2.65, wellRadius: 0.64, hasLanternAndTrough: true, roofStyle: 'shingle_gable', nightMode: false }
        },
        night_or_state: {
            label: 'Lantern Lit Well',
            values: { colorway: 'warm_oak', accentColor: '#FF9E2C', wellHeight: 2.50, wellRadius: 0.56, hasLanternAndTrough: true, roofStyle: 'shingle_gable', nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Beam Pulley Well',
            values: { colorway: 'weathered_cedar', accentColor: '#FFB84D', wellHeight: 2.20, wellRadius: 0.52, hasLanternAndTrough: true, roofStyle: 'open_beam', nightMode: false }
        }
    },
    relatedAssets: ['farm_red_barn', 'farm_wooden_windmill', 'farm_hay_wagon', 'farm_water_trough'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY,
        makeSmoothBlob, makeCogPoints, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'weathered_cedar', 'mossy_cottage'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wellHeight = clamp(options.wellHeight, 2.05, 2.65, 2.35);
    const wellRadius = clamp(options.wellRadius, 0.48, 0.64, 0.56);
    const hasLanternAndTrough = options.hasLanternAndTrough !== undefined ? Boolean(options.hasLanternAndTrough) : true;
    const roofStyle = pick(options.roofStyle, ['shingle_gable', 'open_beam'], 'shingle_gable');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wellHeight, wellRadius, hasLanternAndTrough, roofStyle, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_oak: {
            wood: '#9C6B3F', woodDark: '#6B4423', shingle: '#7E4B2E',
            stone: '#7A828E', earth: '#6E8F4E', grass: '#56A846',
            water: '#2F88B8', rope: '#C9AD7F', glow: '#FF9E2C'
        },
        weathered_cedar: {
            wood: '#8C6E58', woodDark: '#594435', shingle: '#5C524B',
            stone: '#80848A', earth: '#7C874E', grass: '#679E46',
            water: '#347FA6', rope: '#BFB092', glow: '#FFB84D'
        },
        mossy_cottage: {
            wood: '#8B633C', woodDark: '#5B3E22', shingle: '#46684A',
            stone: '#6E7A74', earth: '#5D8A46', grass: '#499E42',
            water: '#2B94A8', rope: '#C4AA7D', glow: '#FFAE38'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.14;
    const apronH = 0.055;
    const curbBaseY = plinthH + apronH - 0.015;
    const curbH = 0.72;
    const curbTopY = curbBaseY + curbH;
    const postX = wellRadius + 0.03;
    const eaveY = wellHeight - 0.56;
    const pitchH = 0.56;
    const roofW = Math.min(1.74, (postX + 0.28) * 2);
    const roofD = Math.min(1.58, (wellRadius + 0.26) * 2);

    const L = strictLayout({
        plinthW: 2.0, plinthH, plinthD: 2.0,
        apronH, rApron: Math.min(0.84, wellRadius + 0.18),
        rCurb: wellRadius, rInner: wellRadius - 0.13,
        curbBaseY, curbH, curbTopY,
        postX, postW: 0.13, postD: 0.13, eaveY,
        axleY: curbTopY + (eaveY - curbTopY) * 0.44,
        rDrum: 0.085, drumLen: (postX - 0.08) * 2,
        bucketY: curbTopY + 0.12,
        rBucketTop: 0.145, rBucketBot: 0.11, bucketH: 0.23,
        roofW, roofD, pitchH, roofThick: 0.085,
        roofSag: roleProfile.roofSag ? Math.min(0.08, roleProfile.roofSag) : 0.06,
        roofTopY: roofStyle === 'shingle_gable' ? eaveY + pitchH + 0.10 : eaveY + 0.28,
        hasLanternAndTrough, roofStyle
    });

    const matEarth = makeMat('mat_well_plinth_earth', 'stone_mineral', {
        color: pal.earth, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matStone = makeMat('mat_well_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matWood = makeMat('mat_well_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matWoodDark = makeMat('mat_well_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood'
    });
    const matShingle = makeMat('mat_well_shingle', 'primary_surface', {
        color: pal.shingle, roughness: 0.64, metalness: 0.04, microKind: 'roof_tiles'
    });
    const matRope = makeMat('mat_well_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.86, metalness: 0.01, microKind: 'woven_basket'
    });
    const matIron = makeMat('mat_well_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_well_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWater = makeMat('mat_well_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.14
    });
    const matGrass = makeMat('mat_well_foliage', 'primary_surface', {
        color: pal.grass, roughness: 0.82, metalness: 0.02
    });
    const matLanternGlass = makeMat('mat_well_lantern_glass', 'glass_clear', {
        color: '#FFF2D6', roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matLanternGlow = makeMat('mat_well_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_well_plinth_earth) matByName.mat_well_plinth_earth.color.set(p.earth);
        if (matByName.mat_well_stone) matByName.mat_well_stone.color.set(p.stone);
        if (matByName.mat_well_wood) matByName.mat_well_wood.color.set(p.wood);
        if (matByName.mat_well_wood_dark) matByName.mat_well_wood_dark.color.set(p.woodDark);
        if (matByName.mat_well_shingle) matByName.mat_well_shingle.color.set(p.shingle);
        if (matByName.mat_well_rope) matByName.mat_well_rope.color.set(p.rope);
        if (matByName.mat_well_water) matByName.mat_well_water.color.set(p.water);
        if (matByName.mat_well_foliage) matByName.mat_well_foliage.color.set(p.grass);
        if (matByName.mat_well_lantern_glow) {
            matByName.mat_well_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_well_lantern_glow, g, 0.18);
            setNightEmissive(matByName.mat_well_lantern_glow, g, 1.55);
        }
    });

    // 1. 2.0m x 2.0m Farm Base Plinth & Cobble Apron
    const plinth = markNamedPart(makeMesh(
        'well_farm_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.035, 2, 2.45),
        matEarth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const apronGeo = makeLatheProfile([
        [0, 0],
        [L.rApron, 0],
        [L.rApron - 0.02, L.apronH * 0.72],
        [L.rApron - 0.05, L.apronH],
        [0, L.apronH]
    ], lodSeg(20, 12));
    const apron = markNamedPart(makeMesh('well_cobble_apron', apronGeo, matStone));
    apron.position.set(0, L.plinthH - 0.01, 0);
    animGroup.add(apron);

    // Stepping flagstones toward front +Z and back -Z
    const stepGeo = makeRoundedBox(0.28, 0.045, 0.20, 0.018, 2, 2.35);
    const stepCoords = [
        [0, L.rApron + 0.04, 0.04],
        [-0.22, L.rApron - 0.02, -0.18],
        [0.24, L.rApron - 0.03, 0.22],
        [-0.14, -(L.rApron - 0.02), 0.12],
        [0.18, -(L.rApron - 0.04), -0.15]
    ];
    for (const [idx, [sx, sz, sRot]] of stepCoords.entries()) {
        const cx = clamp(sx, -0.82, 0.82, sx);
        const cz = clamp(sz, -0.82, 0.82, sz);
        const flag = makeMesh(`well_flagstone_${idx + 1}`, stepGeo, matStone);
        flag.position.set(cx, L.plinthH + 0.012, cz);
        flag.rotation.set((rand() - 0.5) * 0.05, sRot, (rand() - 0.5) * 0.05);
        animGroup.add(flag);
    }
    stepGeo.dispose();

    // 2. Hollow Stone/Timber Well Curb + Interior Water Surface
    const curbWallGeo = makeLatheProfile([
        [0, 0],
        [L.rCurb - 0.02, 0],
        [L.rCurb - 0.01, L.curbH * 0.5],
        [L.rCurb - 0.025, L.curbH],
        [L.rInner + 0.015, L.curbH],
        [L.rInner, L.curbH - 0.02],
        [L.rInner, L.curbH * 0.55],
        [0, L.curbH * 0.55]
    ], lodSeg(22, 14));
    const curbCore = markNamedPart(makeMesh('well_curb_core', curbWallGeo, matStone));
    curbCore.position.set(0, L.curbBaseY, 0);
    animGroup.add(curbCore);

    const waterGeo = makeLatheProfile([
        [0, 0],
        [L.rInner + 0.01, 0],
        [L.rInner + 0.01, 0.03],
        [0, 0.03]
    ], lodSeg(18, 12));
    const waterMesh = markNamedPart(makeMesh('well_water_surface', waterGeo, matWater, false));
    waterMesh.position.set(0, L.curbBaseY + L.curbH * 0.58, 0);
    animGroup.add(waterMesh);

    // Chunky wooden barrel-stave cladding around curb + forged iron hoops
    const staveCount = 12;
    const staveW = (2 * Math.PI * L.rCurb) / staveCount * 0.84;
    const staveGeo = bakeConvexEdgeHighlight(makeRoundedBox(staveW, L.curbH - 0.04, 0.065, 0.016, 2, 2.45));
    for (let i = 0; i < staveCount; i++) {
        const ang = (i / staveCount) * Math.PI * 2 + 0.13;
        const stave = makeMesh(`well_stave_${i + 1}`, staveGeo, i % 3 === 0 ? matWoodDark : matWood);
        stave.position.set(Math.sin(ang) * (L.rCurb - 0.005), L.curbBaseY + L.curbH * 0.5, Math.cos(ang) * (L.rCurb - 0.005));
        stave.rotation.set((rand() - 0.5) * 0.03, ang, (rand() - 0.5) * 0.025);
        animGroup.add(stave);
    }
    staveGeo.dispose();

    const rHoop = L.rCurb + 0.034;
    const hoopGeo = makeLatheProfile([
        [rHoop - 0.018, -0.022],
        [rHoop, -0.022],
        [rHoop + 0.004, 0],
        [rHoop, 0.022],
        [rHoop - 0.018, 0.022],
        [rHoop - 0.018, -0.022]
    ], lodSeg(24, 14));
    for (const [hi, hy] of [L.curbBaseY + L.curbH * 0.24, L.curbBaseY + L.curbH * 0.74].entries()) {
        const hoop = makeMesh(`well_iron_hoop_${hi + 1}`, hoopGeo, matIron);
        hoop.position.set(0, hy, 0);
        animGroup.add(hoop);
    }
    hoopGeo.dispose();

    // Chunky rounded wooden coping rim around top of well
    const copingGeo = makeLatheProfile([
        [L.rInner - 0.01, 0],
        [L.rCurb + 0.065, 0],
        [L.rCurb + 0.075, 0.038],
        [L.rCurb + 0.055, 0.075],
        [L.rInner + 0.01, 0.075],
        [L.rInner - 0.01, 0.04],
        [L.rInner - 0.01, 0]
    ], lodSeg(24, 14));
    const copingRim = markNamedPart(makeMesh('well_coping_rim', copingGeo, matWoodDark));
    copingRim.position.set(0, L.curbTopY - 0.015, 0);
    animGroup.add(copingRim);

    // 3. Heavy Timber Support Posts, Iron Shoes & Knee Braces
    const postBaseY = L.plinthH + 0.01;
    const postH = L.eaveY - postBaseY + 0.08;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.024, 2, 2.45, 0.94));
    const shoeGeo = makeRoundedBox(L.postW + 0.035, 0.16, L.postD + 0.035, 0.016, 2, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const post = markNamedPart(makeMesh(`well_post_${tag}`, postGeo, matWood));
        post.position.set(sgn * L.postX, postBaseY + postH * 0.5, 0);
        animGroup.add(post);

        const shoe = makeMesh(`well_post_shoe_${tag}`, shoeGeo, matIron);
        shoe.position.set(sgn * L.postX, L.curbTopY - 0.05, 0);
        animGroup.add(shoe);

        // Diagonal knee braces from posts to upper crossbeam
        makeStrutBetween(
            `well_knee_brace_${tag}`,
            [sgn * L.postX, L.eaveY - 0.34, 0],
            [sgn * (L.postX - 0.28), L.eaveY - 0.03, 0],
            0.036, matWoodDark, { parent: animGroup, embed: 0.025 }
        );
    }
    postGeo.dispose();
    shoeGeo.dispose();

    // Main horizontal header tie beam
    const tieBeamW = L.postX * 2 + 0.26;
    const tieBeam = markNamedPart(makeMesh(
        'well_header_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(tieBeamW, 0.12, 0.14, 0.02, 2, 2.45)),
        matWoodDark
    ));
    tieBeam.position.set(0, L.eaveY - 0.02, 0);
    animGroup.add(tieBeam);

    // 512px Rustic Farm Emblem Plaque mounted on front of header beam
    const plaqueFrame = makeMesh('well_emblem_plaque', makeRoundedBox(0.32, 0.18, 0.04, 0.012, 2, 2.45), matWood);
    plaqueFrame.position.set(0, L.eaveY - 0.02, 0.085);
    animGroup.add(plaqueFrame);

    const plaqueMat = makeCanvasDecal('mat_well_plaque_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.woodDark, primaryColor: '#E8BC5A', accentColor: pal.water
        });
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.16 });
    mountSurfaceDecal('well_emblem_decal', plaqueFrame, plaqueMat, [0.26, 0.14], {
        face: '+z', surfaceOffset: 0.006, parent: animGroup
    });

    // 4. Articulated Rotary Windlass (crank_pivot) + Hanging Bucket (bucket_pivot)
    const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [0, L.axleY, 0], {
        role: 'crank_roll', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));

    const drumGeo = makeLatheProfile([
        [0, -L.drumLen * 0.5],
        [L.rDrum + 0.015, -L.drumLen * 0.5],
        [L.rDrum + 0.015, -L.drumLen * 0.42],
        [L.rDrum, -L.drumLen * 0.38],
        [L.rDrum, L.drumLen * 0.38],
        [L.rDrum + 0.015, L.drumLen * 0.42],
        [L.rDrum + 0.015, L.drumLen * 0.5],
        [0, L.drumLen * 0.5]
    ], lodSeg(18, 12));
    const drumMesh = markNamedPart(makeMesh('well_windlass_drum', drumGeo, matWoodDark));
    drumMesh.rotation.z = -Math.PI * 0.5;
    crankPivot.add(drumMesh);

    // Helical rope coils wound around windlass drum
    const coilPts = [];
    const coilTurns = 5;
    const coilSegs = 40;
    for (let i = 0; i <= coilSegs; i++) {
        const t = i / coilSegs;
        const ang = t * Math.PI * 2 * coilTurns;
        const cx = -0.15 + t * 0.30;
        const rCoil = L.rDrum + 0.014;
        coilPts.push([cx, Math.cos(ang) * rCoil, Math.sin(ang) * rCoil]);
    }
    const ropeCoil = makeMesh('well_rope_coil', makeTaperedTube(coilPts, 0.015, lodSeg(48, 28), 7), matRope);
    crankPivot.add(ropeCoil);

    // Forged iron axle shaft + ratchet gear (-X) + S-crank handle (+X)
    const axleEndL = L.postX + 0.14;
    const axleEndR = -(L.postX + 0.10);
    makeStrutBetween('well_axle_shaft', [axleEndR, 0, 0], [axleEndL, 0, 0], 0.022, matIron, { parent: crankPivot, embed: 0.01 });

    const ratchetGeo = makeBeveledExtrude(makeCogPoints(10, 0.088, 0.064, 0.45), 0.024, 0.005, { axis: 'x', cornerRadius: 0.004 });
    const ratchet = makeMesh('well_ratchet_gear', ratchetGeo, matIron);
    ratchet.position.set(-(L.postX - 0.085), 0, 0);
    crankPivot.add(ratchet);

    // Crank arm & wooden handle on +X side (strictly within ±0.90m)
    const crankArmX = Math.min(0.84, L.postX + 0.14);
    const crankDropY = -0.19;
    makeStrutBetween('well_crank_arm', [crankArmX, 0, 0], [crankArmX, crankDropY, 0], 0.018, matIron, { parent: crankPivot, embed: 0.015 });
    const handleGripGeo = makeLatheProfile([
        [0, 0], [0.022, 0], [0.028, 0.03], [0.028, 0.11], [0.020, 0.14], [0, 0.14]
    ], lodSeg(12, 8));
    const handleGrip = markNamedPart(makeMesh('well_crank_handle', handleGripGeo, matWood));
    handleGrip.rotation.z = -Math.PI * 0.5;
    handleGrip.position.set(crankArmX - 0.01, crankDropY, 0);
    crankPivot.add(handleGrip);

    // Vertical suspension rope from windlass down to hanging bucket
    const ropeTopY = L.axleY - L.rDrum * 0.5;
    const ropeBotY = L.bucketY + L.bucketH + 0.11;
    const ropeDrop = makeMesh(
        'well_hanging_rope',
        makeTaperedTube([[0, ropeTopY, 0.04], [0, (ropeTopY + ropeBotY) * 0.5, 0.055], [0, ropeBotY, 0.06]], 0.014, 10, 7),
        matRope
    );
    animGroup.add(ropeDrop);

    const bucketPivot = markNamedPart(mountPivotAtLocal('bucket_pivot', animGroup, [0, ropeBotY, 0.06], {
        role: 'bucket_sway', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-20, 20] }
    }));

    // Iron hook + curved bail handle + wooden stave bucket with water
    const hookMesh = makeMesh('well_bucket_hook', makeRoundedBox(0.032, 0.055, 0.032, 0.008, 1, 2.5), matIron);
    hookMesh.position.set(0, -0.02, 0);
    bucketPivot.add(hookMesh);

    const bailTopY = -0.035;
    const bucketRimY = -0.125;
    const bailPts = [
        [-(L.rBucketTop + 0.005), bucketRimY - 0.02, 0],
        [-(L.rBucketTop + 0.01), bucketRimY + 0.04, 0],
        [-L.rBucketTop * 0.55, bailTopY + 0.005, 0],
        [0, bailTopY + 0.012, 0],
        [L.rBucketTop * 0.55, bailTopY + 0.005, 0],
        [L.rBucketTop + 0.01, bucketRimY + 0.04, 0],
        [L.rBucketTop + 0.005, bucketRimY - 0.02, 0]
    ];
    const bailMesh = makeMesh('well_bucket_bail', makeTaperedTube(bailPts, 0.010, 16, 6), matIron);
    bucketPivot.add(bailMesh);

    const bucketGeo = makeLatheProfile([
        [0, -L.bucketH],
        [L.rBucketBot, -L.bucketH],
        [L.rBucketTop, 0],
        [L.rBucketTop - 0.018, 0],
        [L.rBucketBot - 0.015, -L.bucketH + 0.025],
        [0, -L.bucketH + 0.025]
    ], lodSeg(16, 10));
    const bucketBody = markNamedPart(makeMesh('well_wooden_bucket', bucketGeo, matWood));
    bucketBody.position.set(0, bucketRimY, 0);
    bucketPivot.add(bucketBody);

    const bWaterGeo = makeLatheProfile([
        [0, 0], [L.rBucketTop - 0.022, 0], [L.rBucketTop - 0.022, 0.018], [0, 0.018]
    ], lodSeg(14, 8));
    const bucketWater = makeMesh('well_bucket_water', bWaterGeo, matWater, false);
    bucketWater.position.set(0, bucketRimY - 0.045, 0);
    bucketPivot.add(bucketWater);

    for (const [bi, byFrac, brScale] of [[1, -0.26, 0.94], [2, -0.76, 0.82]]) {
        const rBand = L.rBucketTop * brScale + 0.005;
        const bHoopGeo = makeLatheProfile([
            [rBand - 0.01, -0.012], [rBand, -0.012], [rBand, 0.012], [rBand - 0.01, 0.012], [rBand - 0.01, -0.012]
        ], lodSeg(16, 10));
        const bHoop = makeMesh(`well_bucket_band_${bi}`, bHoopGeo, matIron);
        bHoop.position.set(0, bucketRimY + L.bucketH * byFrac, 0);
        bucketPivot.add(bHoop);
    }

    // 5. Roof Structure: Flared Shingle Gable vs Open Beam Pulley Yoke
    const roofGroupNodes = [];
    if (L.roofStyle === 'shingle_gable') {
        const roofMesh = markNamedPart(makeMesh(
            'well_flared_roof',
            makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
            matShingle
        ));
        roofMesh.position.set(0, L.eaveY, 0);
        animGroup.add(roofMesh);
        roofGroupNodes.push(roofMesh);

        // Left & right gable infill boards locked to evalFlaredRoofY(..., 'x')
        const gHalfD = L.roofD * 0.42;
        const gablePts = [[-gHalfD, -0.03]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.postX, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.03]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.075, 0.012, { axis: 'x', cornerRadius: 0.012 });
        for (const sgn of [-1, 1]) {
            const gable = makeMesh(`well_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matWood);
            gable.position.set(sgn * L.postX, L.eaveY, 0);
            animGroup.add(gable);
        }
        gableGeo.dispose();

        // Heavy timber ridge beam + sculpted finial caps + ridge cap tiles
        const ridgeBeam = markNamedPart(makeMesh(
            'well_ridge_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.06, 0.11, 0.12, 0.022, 2, 2.45)),
            matWoodDark
        ));
        ridgeBeam.position.set(0, L.eaveY + L.pitchH + 0.03, 0);
        animGroup.add(ridgeBeam);
        roofGroupNodes.push(ridgeBeam);

        const capTileGeo = makeRoundedBox(0.22, 0.045, 0.17, 0.014, 2, 2.4);
        const capCount = 5;
        for (let i = 0; i < capCount; i++) {
            const cx = -L.roofW * 0.36 + (i / (capCount - 1)) * L.roofW * 0.72;
            const tile = makeMesh(`well_ridge_tile_${i + 1}`, capTileGeo, matShingle);
            tile.position.set(cx, L.eaveY + L.pitchH + 0.085, 0);
            animGroup.add(tile);
        }
        capTileGeo.dispose();

        // Exposed rafter tails along front & back eaves
        const rafterGeo = makeRoundedBox(0.065, 0.065, L.roofD - 0.08, 0.012, 1, 2.5);
        for (const [ri, rx] of [-L.roofW * 0.32, 0, L.roofW * 0.32].entries()) {
            const rafter = makeMesh(`well_rafter_${ri + 1}`, rafterGeo, matWoodDark);
            rafter.position.set(rx, L.eaveY + 0.03, 0);
            animGroup.add(rafter);
        }
        rafterGeo.dispose();
    } else {
        // Open beam rustic pergola yoke + center iron pulley wheel
        const upperBeam = markNamedPart(makeMesh(
            'well_open_yoke_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(tieBeamW + 0.10, 0.14, 0.18, 0.024, 2, 2.45)),
            matWood
        ));
        upperBeam.position.set(0, L.eaveY + 0.12, 0);
        animGroup.add(upperBeam);
        roofGroupNodes.push(upperBeam);

        const capHood = makeMesh('well_yoke_rain_cap', makeRoundedBox(tieBeamW + 0.18, 0.055, 0.28, 0.016, 2, 2.4), matShingle);
        capHood.position.set(0, L.eaveY + 0.21, 0);
        animGroup.add(capHood);

        const finialGeo = makeLatheProfile([
            [0, 0], [0.075, 0], [0.06, 0.05], [0.085, 0.11], [0.05, 0.16], [0, 0.19]
        ], lodSeg(12, 8));
        for (const sgn of [-1, 1]) {
            const fin = makeMesh(`well_post_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matWoodDark);
            fin.position.set(sgn * L.postX, L.eaveY + 0.18, 0);
            animGroup.add(fin);
        }
        finialGeo.dispose();

        const pulleyGeo = makeLatheProfile([
            [0, -0.026], [0.095, -0.026], [0.072, 0], [0.095, 0.026], [0, 0.026]
        ], lodSeg(16, 10));
        const pulley = markNamedPart(makeMesh('well_overhead_pulley', pulleyGeo, matIron));
        pulley.rotation.z = -Math.PI * 0.5;
        pulley.position.set(0, L.eaveY - 0.15, 0.04);
        animGroup.add(pulley);
        makeStrutBetween('well_pulley_yoke', [0, L.eaveY + 0.02, 0.04], [0, L.eaveY - 0.15, 0.04], 0.018, matIron, { parent: animGroup, embed: 0.015 });
    }

    // 6. Hero Asymmetric Accents: Hanging Brass Lantern (-X) & Wooden Trough (+X)
    if (L.hasLanternAndTrough) {
        // Left-side (-X) iron scroll bracket + hanging farm lantern (strictly inside ±0.88m)
        const lantX = Math.max(-0.82, -(L.postX + 0.16));
        const lantBracketY = L.eaveY - 0.18;
        const bracketPts = [
            [-L.postX, lantBracketY - 0.06, 0.02],
            [lantX + 0.08, lantBracketY - 0.01, 0.10],
            [lantX, lantBracketY + 0.03, 0.18]
        ];
        const lantBracket = makeMesh('well_lantern_bracket', makeTaperedTube(bracketPts, 0.014, 12, 6), matIron);
        animGroup.add(lantBracket);

        const lantZ = 0.18;
        const lantTopY = lantBracketY - 0.06;
        makeStrutBetween('well_lantern_chain', [lantX, lantBracketY + 0.03, lantZ], [lantX, lantTopY, lantZ], 0.009, matIron, { parent: animGroup, embed: 0.01 });

        const lantCapGeo = makeLatheProfile([
            [0, 0], [0.075, 0], [0.095, -0.035], [0.065, -0.045], [0, -0.045]
        ], 8);
        const lantCap = markNamedPart(makeMesh('well_lantern_cap', lantCapGeo, matBrass));
        lantCap.position.set(lantX, lantTopY, lantZ);
        animGroup.add(lantCap);

        const lantBaseGeo = makeLatheProfile([
            [0, 0], [0.078, 0], [0.068, -0.035], [0, -0.035]
        ], 8);
        const lantBase = makeMesh('well_lantern_base', lantBaseGeo, matBrass);
        lantBase.position.set(lantX, lantTopY - 0.17, lantZ);
        animGroup.add(lantBase);

        const lantGlassGeo = makeLatheProfile([
            [0, 0], [0.058, 0], [0.064, -0.125], [0, -0.125]
        ], 10);
        const lantGlass = makeMesh('well_lantern_glass', lantGlassGeo, matLanternGlass, false);
        lantGlass.position.set(lantX, lantTopY - 0.042, lantZ);
        animGroup.add(lantGlass);

        const lantFlame = makeMesh('well_lantern_flame', makeSmoothBlob(0.032, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.78, scaleY: 1.45, scaleZ: 0.78 }), matLanternGlow, false);
        lantFlame.position.set(lantX, lantTopY - 0.105, lantZ);
        animGroup.add(lantFlame);

        for (let ci = 0; ci < 4; ci++) {
            const ang = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
            makeStrutBetween(
                `well_lantern_bar_${ci + 1}`,
                [lantX + Math.cos(ang) * 0.064, lantTopY - 0.035, lantZ + Math.sin(ang) * 0.064],
                [lantX + Math.cos(ang) * 0.064, lantTopY - 0.175, lantZ + Math.sin(ang) * 0.064],
                0.006, matBrass, { parent: animGroup, embed: 0.006 }
            );
        }

        // Right-side (+X, +Z) miniature wooden drinking trough & ladle clamped inside ±0.88m
        const trX = Math.min(0.64, L.rCurb + 0.08);
        const trZ = 0.56;
        const troughBody = markNamedPart(makeMesh(
            'well_side_trough',
            makeRecessedPanel(0.46, 0.20, 0.26, 0.038, 0.13, 0.012, { upAxis: '+y' }),
            matWood
        ));
        troughBody.position.set(trX, L.plinthH + 0.125, trZ);
        troughBody.rotation.y = -0.45;
        animGroup.add(troughBody);

        const trWater = makeMesh('well_trough_water', makeRoundedBox(0.37, 0.025, 0.17, 0.006, 1, 2.5), matWater, false);
        trWater.position.set(trX, L.plinthH + 0.185, trZ);
        trWater.rotation.y = -0.45;
        animGroup.add(trWater);

        for (const [si, sxOff] of [-0.14, 0.14].entries()) {
            const skid = makeMesh(`well_trough_skid_${si + 1}`, makeRoundedBox(0.055, 0.045, 0.24, 0.01, 1, 2.5), matWoodDark);
            skid.position.set(trX + Math.cos(-0.45) * sxOff, L.plinthH + 0.02, trZ - Math.sin(-0.45) * sxOff);
            skid.rotation.y = -0.45;
            animGroup.add(skid);
        }
    }

    // 7. Ground-Contact Organic Scatter (4-view polish around front & back)
    const tuftGeo = makeSmoothBlob(0.11, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.35, scaleY: 0.72, scaleZ: 1.15 });
    const tuftCoords = [
        [-0.68, -0.52, 1.05],
        [0.64, -0.58, 0.92],
        [-0.70, 0.48, 0.88],
        [0.12, -0.74, 1.10]
    ];
    for (const [ti, [tx, tz, tSc]] of tuftCoords.entries()) {
        const tuft = makeMesh(`well_clover_tuft_${ti + 1}`, tuftGeo, matGrass);
        tuft.position.set(tx, L.plinthH + 0.045 * tSc, tz);
        tuft.scale.setScalar(tSc);
        tuft.rotation.y = rand() * Math.PI * 2;
        animGroup.add(tuft);
    }
    tuftGeo.dispose();

    const rockGeo = makeSmoothBlob(0.09, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.3, scaleY: 0.75, scaleZ: 1.05 });
    for (const [ri, [rx, rz]] of [[-0.52, 0.62], [0.46, -0.64]].entries()) {
        const rock = makeMesh(`well_base_rock_${ri + 1}`, rockGeo, matStone);
        rock.position.set(rx, L.plinthH + 0.04, rz);
        rock.rotation.set(0.1, rand() * Math.PI, -0.08);
        animGroup.add(rock);
    }
    rockGeo.dispose();

    // 8. Standard Sockets & Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, 0.85], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [0, L.roofTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('bucket_slot', bucketPivot, [0, bucketRimY - 0.06, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(plinth, { name: 'col_well_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([curbCore, copingRim], { name: 'col_well_curb', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofGroupNodes, { name: 'col_well_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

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