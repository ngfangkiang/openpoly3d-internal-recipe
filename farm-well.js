// Asset: farm_well | Pack: farm | OpenPoly3D V1.0 Recipe
// 2x2m grid-locked vinyl_chibi farm water well with articulated windlass crank, rope bucket, flared gable roof, and asymmetric trough/lantern.

export const meta = {
    id: 'farm_well',
    name: 'Rustic Farm Water Well',
    pack: 'farm',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['water_source', 'windlass_crank', 'night_lantern', 'tile_2m'],
    sceneTags: ['farm', 'well', 'water', 'village', 'rural', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'meadow_oak', options: ['meadow_oak', 'autumn_barn', 'cobble_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wellHeight: { type: 'number', group: 'proportion', default: 2.25, min: 1.95, max: 2.60, step: 0.15 },
        wellRadius: { type: 'number', group: 'proportion', default: 0.54, min: 0.46, max: 0.62, step: 0.04 },
        hasLanternAndTrough: { type: 'boolean', group: 'structure', default: true },
        hasRoofCanopy: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Meadow Oak Well',
            values: { colorway: 'meadow_oak', accentColor: '', wellHeight: 2.25, wellRadius: 0.54, hasLanternAndTrough: true, hasRoofCanopy: true, nightMode: false }
        },
        compact_min: {
            label: 'Open Field Well',
            values: { colorway: 'meadow_oak', accentColor: '', wellHeight: 1.95, wellRadius: 0.46, hasLanternAndTrough: false, hasRoofCanopy: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Harvest Well',
            values: { colorway: 'autumn_barn', accentColor: '', wellHeight: 2.60, wellRadius: 0.62, hasLanternAndTrough: true, hasRoofCanopy: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern Lit Well',
            values: { colorway: 'cobble_slate', accentColor: '#FF9E2C', wellHeight: 2.40, wellRadius: 0.54, hasLanternAndTrough: true, hasRoofCanopy: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Arch Trough Well',
            values: { colorway: 'autumn_barn', accentColor: '#FFBE42', wellHeight: 2.10, wellRadius: 0.58, hasLanternAndTrough: true, hasRoofCanopy: false, nightMode: false }
        }
    },
    relatedAssets: ['farm_windmill_tower', 'farm_wooden_barn', 'farm_crop_plot', 'farm_hay_wagon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, inferWorldTerrainRoleProfile,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['meadow_oak', 'autumn_barn', 'cobble_slate'], 'meadow_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wellHeight = clamp(options.wellHeight, 1.95, 2.60, 2.25);
    const wellRadius = clamp(options.wellRadius, 0.46, 0.62, 0.54);
    const hasLanternAndTrough = options.hasLanternAndTrough !== undefined ? Boolean(options.hasLanternAndTrough) : true;
    const hasRoofCanopy = options.hasRoofCanopy !== undefined ? Boolean(options.hasRoofCanopy) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wellHeight, wellRadius, hasLanternAndTrough, hasRoofCanopy, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        meadow_oak: {
            turf: '#56A846', stone: '#7C848F', stoneAlt: '#8E887B', timber: '#9C6B3F', timberDark: '#6E4726',
            roof: '#8E4332', water: '#4AB8D8', rope: '#C9A875', glow: '#FF9E2C'
        },
        autumn_barn: {
            turf: '#7C9A3E', stone: '#867B72', stoneAlt: '#9C8E7D', timber: '#8F5934', timberDark: '#5C371E',
            roof: '#A63A32', water: '#3CA4C4', rope: '#CFAF7A', glow: '#FFAE38'
        },
        cobble_slate: {
            turf: '#4C8F52', stone: '#6D7684', stoneAlt: '#838C98', timber: '#7E5A3E', timberDark: '#4F3725',
            roof: '#3F556E', water: '#52C4E4', rope: '#C2A980', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.meadow_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.14;
    const apronH = 0.045;
    const wellH = 0.72;
    const rWell = wellRadius;
    const rWellInner = wellRadius - 0.13;
    const rWellCoping = wellRadius + 0.055;
    const postX = wellRadius + 0.015;
    const postBaseY = plinthH + wellH - 0.08;
    const pitchH = hasRoofCanopy ? Math.min(0.66, wellHeight * 0.27) : 0.0;
    const eaveY = hasRoofCanopy ? wellHeight - pitchH : wellHeight - 0.28;
    const postH = Math.max(0.88, eaveY - postBaseY + 0.08);
    const roofW = Math.min(1.78, wellRadius * 2 + 0.54);
    const roofD = Math.min(1.72, wellRadius * 2 + 0.48);
    const windlassY = postBaseY + postH * 0.52;
    const bucketAttachY = plinthH + wellH + 0.16;

    const L = strictLayout({
        tileSize: 2.0,
        plinthH,
        apronH,
        apronRadius: Math.min(0.88, wellRadius + 0.24),
        wellBaseY: plinthH + apronH - 0.015,
        wellH,
        rWell,
        rWellInner,
        rWellCoping,
        waterY: plinthH + apronH + wellH * 0.58,
        postX,
        postBaseY,
        postH,
        postW: 0.125,
        eaveY,
        pitchH,
        roofW,
        roofD,
        roofThick: 0.095,
        roofSag: Math.min(0.065, roleProfile.roofSag || 0.05),
        roofTopY: hasRoofCanopy ? eaveY + pitchH + 0.10 : eaveY + 0.18,
        windlassY,
        rDrum: 0.072,
        drumLen: postX * 2 - 0.08,
        bucketAttachY,
        rBucketTop: 0.145,
        rBucketBot: 0.11,
        bucketH: 0.22
    });

    const matTurf = makeMat('mat_well_turf', 'primary_surface', { color: pal.turf, roughness: 0.88, metalness: 0.02 });
    const matStone = makeMat('mat_well_stone', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.02 });
    const matStoneAlt = makeMat('mat_well_stone_alt', 'stone_mineral', { color: pal.stoneAlt, roughness: 0.86, metalness: 0.02 });
    const matTimber = makeMat('mat_well_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matTimberDark = makeMat('mat_well_timber_dark', 'wood_natural', { color: pal.timberDark, roughness: 0.78, metalness: 0.02 });
    const matRoof = makeMat('mat_well_roof', 'primary_surface', { color: pal.roof, roughness: 0.56, metalness: 0.06, microKind: 'roof_tiles' });
    const matRope = makeMat('mat_well_rope', 'cloth_accent', { color: pal.rope, roughness: 0.84, metalness: 0.0, microKind: 'woven_basket' });
    const matIron = makeMat('mat_well_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_well_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matWater = makeMat('mat_well_water', 'glass_clear', { color: pal.water, roughness: 0.10, metalness: 0.16, hdrClearcoat: 0.8, aoMode: 'cool' });
    const matLanternGlow = makeMat('mat_well_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.meadow_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_well_turf) matByName.mat_well_turf.color.set(p.turf);
        if (matByName.mat_well_stone) matByName.mat_well_stone.color.set(p.stone);
        if (matByName.mat_well_stone_alt) matByName.mat_well_stone_alt.color.set(p.stoneAlt);
        if (matByName.mat_well_timber) matByName.mat_well_timber.color.set(p.timber);
        if (matByName.mat_well_timber_dark) matByName.mat_well_timber_dark.color.set(p.timberDark);
        if (matByName.mat_well_roof) matByName.mat_well_roof.color.set(p.roof);
        if (matByName.mat_well_water) matByName.mat_well_water.color.set(p.water);
        if (matByName.mat_well_rope) matByName.mat_well_rope.color.set(p.rope);
        if (matByName.mat_well_lantern_glow) {
            matByName.mat_well_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_well_lantern_glow, g, 0.18);
            setNightEmissive(matByName.mat_well_lantern_glow, g, 1.55);
        }
    });

    // 1. Exact 2.000m x 2.000m locked farm turf plinth + cobblestone apron
    const tilePlinth = markNamedPart(makeMesh('well_tile_plinth', makeRoundedBox(L.tileSize, L.plinthH, L.tileSize, 0.035, 2, 2.5), matTurf));
    tilePlinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(tilePlinth);

    const apronGeo = makeLatheProfile([
        [0, 0], [L.apronRadius, 0], [L.apronRadius, L.apronH * 0.65],
        [L.apronRadius - 0.03, L.apronH], [0, L.apronH]
    ], 18);
    const stoneApron = markNamedPart(makeMesh('well_cobble_apron', apronGeo, matStoneAlt));
    stoneApron.position.set(0, L.plinthH - 0.008, 0);
    animGroup.add(stoneApron);

    // 2. Watertight hollow stone well curb + water surface + masonry courses
    const wellCurbGeo = makeLatheProfile([
        [0, 0],
        [L.rWell + 0.03, 0],
        [L.rWell + 0.03, 0.09],
        [L.rWell, 0.12],
        [L.rWell - 0.015, L.wellH - 0.10],
        [L.rWellCoping, L.wellH - 0.075],
        [L.rWellCoping, L.wellH - 0.015],
        [L.rWellCoping - 0.02, L.wellH],
        [L.rWellInner + 0.01, L.wellH],
        [L.rWellInner - 0.005, L.wellH - 0.03],
        [L.rWellInner, 0.08],
        [0, 0.08],
        [0, 0]
    ], 20);
    const wellCurb = markNamedPart(makeMesh('well_stone_curb', wellCurbGeo, matStone));
    wellCurb.position.set(0, L.wellBaseY, 0);
    animGroup.add(wellCurb);

    const waterGeo = makeLatheProfile([
        [0, 0], [L.rWellInner + 0.012, 0], [L.rWellInner + 0.012, 0.03],
        [L.rWellInner * 0.62, 0.036], [L.rWellInner * 0.34, 0.028], [0, 0.034]
    ], 18);
    const waterMesh = markNamedPart(makeMesh('well_water_surface', waterGeo, matWater, false));
    waterMesh.position.set(0, L.waterY, 0);
    animGroup.add(waterMesh);

    const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.145, 0.095, 0.024, 1, 2.45));
    const stoneCourses = [
        { y: L.wellBaseY + 0.19, count: 10, phase: 0.12 },
        { y: L.wellBaseY + 0.37, count: 10, phase: 0.44 },
        { y: L.wellBaseY + 0.53, count: 10, phase: 0.18 }
    ];
    stoneCourses.forEach((course, ci) => {
        for (let i = 0; i < course.count; i++) {
            const ang = course.phase + (i / course.count) * Math.PI * 2;
            const bMat = (i + ci) % 3 === 0 ? matStoneAlt : matStone;
            const bMesh = makeMesh(`well_stone_block_${ci}_${i}`, blockGeo, bMat);
            const rPlace = L.rWell - 0.018;
            bMesh.position.set(Math.sin(ang) * rPlace, course.y, Math.cos(ang) * rPlace);
            bMesh.rotation.set((rand() - 0.5) * 0.05, ang, (rand() - 0.5) * 0.06);
            animGroup.add(bMesh);
        }
    });
    blockGeo.dispose();

    // Front carved stone keystone + 512px circular farm emblem decal
    const keystone = markNamedPart(makeMesh('well_front_keystone', bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.24, 0.10, 0.025, 2, 2.45)), matStoneAlt));
    keystone.position.set(0, L.wellBaseY + L.wellH * 0.48, L.rWell + 0.02);
    animGroup.add(keystone);

    const farmCrestMat = makeCanvasDecal('mat_farm_well_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx2d.fillStyle = '#5C4430';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.lineWidth = 18;
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.stroke();
        ctx2d.fillStyle = '#F5E8CE';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
        ctx2d.fill();
        // Stylized wheat & water droplet motif
        ctx2d.fillStyle = '#3B9DC4';
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - r * 0.44);
        ctx2d.quadraticCurveTo(cx + r * 0.30, cy + r * 0.04, cx, cy + r * 0.24);
        ctx2d.quadraticCurveTo(cx - r * 0.30, cy + r * 0.04, cx, cy - r * 0.44);
        ctx2d.fill();
        ctx2d.strokeStyle = '#6E4726';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy + r * 0.02, r * 0.52, Math.PI * 0.15, Math.PI * 0.85);
        ctx2d.stroke();
        ctx2d.fillStyle = '#6E4726';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SPRING', cx, cy + r * 0.44, w * 0.58);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('well_keystone_emblem', keystone, farmCrestMat, [0.185, 0.185], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
    });

    // 3. Twin timber support posts, iron mounting collars & knee braces
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postW, 0.022, 2, 2.5, 0.92));
    const collarGeo = makeRoundedBox(L.postW + 0.036, 0.075, L.postW + 0.036, 0.014, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const post = markNamedPart(makeMesh(`well_timber_post_${tag}`, postGeo, matTimber));
        post.position.set(sgn * L.postX, L.postBaseY + L.postH * 0.5, 0);
        animGroup.add(post);

        const baseCollar = makeMesh(`well_post_collar_${tag}`, collarGeo, matIron);
        baseCollar.position.set(sgn * L.postX, L.wellBaseY + L.wellH + 0.025, 0);
        animGroup.add(baseCollar);

        const bearPlate = makeMesh(`well_windlass_bearing_${tag}`, makeRoundedBox(0.045, 0.13, 0.11, 0.012, 1, 2.5), matIron);
        bearPlate.position.set(sgn * (L.postX - 0.055), L.windlassY, 0);
        animGroup.add(bearPlate);

        makeStrutBetween(`well_brace_${tag}_f`,
            [sgn * L.postX, L.eaveY - 0.30, 0.01],
            [sgn * (L.postX - 0.24), L.eaveY - 0.02, 0.01],
            0.034, matTimberDark, { parent: animGroup, embed: 0.025 });
    }
    postGeo.dispose();
    collarGeo.dispose();

    const tieBeam = markNamedPart(makeMesh('well_cross_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 + 0.26, 0.11, 0.14, 0.02, 2, 2.5)), matTimberDark));
    tieBeam.position.set(0, L.eaveY - 0.02, 0);
    animGroup.add(tieBeam);

    // 4. Articulated Windlass Crank Mechanism (Zeroed Rest Pose)
    const windlassPivot = markNamedPart(mountPivotAtLocal('windlass_pivot', animGroup, [0, L.windlassY, 0], {
        role: 'crank_rotor',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] }
    }));
    const windlassOffset = makeOffsetGroup(windlassPivot, 'windlass_offset', { rot: [0.35, 0, 0] });

    const drumGeo = makeLatheProfile([
        [0, -L.drumLen * 0.5], [L.rDrum * 0.78, -L.drumLen * 0.5],
        [L.rDrum, -L.drumLen * 0.44], [L.rDrum, L.drumLen * 0.44],
        [L.rDrum * 0.78, L.drumLen * 0.5], [0, L.drumLen * 0.5]
    ], 14);
    const drumMesh = markNamedPart(makeMesh('windlass_drum', drumGeo, matTimber));
    drumMesh.rotation.z = -Math.PI * 0.5;
    windlassOffset.add(drumMesh);

    const axleGeo = makeLatheProfile([
        [0, -(L.postX + 0.06)], [0.026, -(L.postX + 0.06)],
        [0.026, L.postX + 0.13], [0, L.postX + 0.13]
    ], 10);
    const axleMesh = makeMesh('windlass_axle', axleGeo, matIron);
    axleMesh.rotation.z = -Math.PI * 0.5;
    windlassOffset.add(axleMesh);

    // Wound rope coils on center of drum
    const ropeCoilGeo = makeLatheProfile([
        [0, -0.15], [L.rDrum + 0.018, -0.15], [L.rDrum + 0.026, -0.10],
        [L.rDrum + 0.022, -0.05], [L.rDrum + 0.028, 0.0], [L.rDrum + 0.022, 0.05],
        [L.rDrum + 0.026, 0.10], [L.rDrum + 0.018, 0.15], [0, 0.15]
    ], 14);
    const ropeCoils = makeMesh('windlass_rope_coils', ropeCoilGeo, matRope);
    ropeCoils.rotation.z = -Math.PI * 0.5;
    windlassOffset.add(ropeCoils);

    // Crank arm & wooden handle on +X side (strictly within <= 0.90m)
    const crankArmX = L.postX + 0.115;
    const crankArm = makeMesh('windlass_crank_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.21, 0.044, 0.008, 1, 2.5)), matIron);
    crankArm.position.set(crankArmX, 0.085, 0);
    windlassOffset.add(crankArm);

    const crankGripGeo = makeLatheProfile([
        [0, 0], [0.022, 0], [0.028, 0.025], [0.026, 0.095], [0.020, 0.11], [0, 0.11]
    ], 10);
    const crankGrip = makeMesh('windlass_crank_grip', crankGripGeo, matTimberDark);
    crankGrip.rotation.z = -Math.PI * 0.5;
    crankGrip.position.set(crankArmX + 0.005, 0.175, 0);
    windlassOffset.add(crankGrip);

    // 5. Suspended Rope & Articulated Wooden Bucket (prismatic_slide Y)
    const bucketPivot = markNamedPart(mountPivotAtLocal('bucket_pivot', animGroup, [0, L.bucketAttachY, 0], {
        role: 'bucket_slide',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-0.34, 0.22] },
        defaultOpenRatio: 0
    }));
    const bucketOffset = makeOffsetGroup(bucketPivot, 'bucket_offset');

    const bucketGeo = makeLatheProfile([
        [0, 0], [L.rBucketBot, 0], [L.rBucketTop, L.bucketH],
        [L.rBucketTop - 0.022, L.bucketH], [L.rBucketBot - 0.018, 0.026], [0, 0.026]
    ], 14);
    const bucketMesh = markNamedPart(makeMesh('well_wooden_bucket', bucketGeo, matTimber));
    bucketOffset.add(bucketMesh);

    const bucketWaterGeo = makeLatheProfile([[0, 0], [L.rBucketTop - 0.028, 0], [L.rBucketTop - 0.028, 0.02], [0, 0.02]], 12);
    const bucketWater = makeMesh('well_bucket_water', bucketWaterGeo, matWater, false);
    bucketWater.position.set(0, L.bucketH * 0.72, 0);
    bucketOffset.add(bucketWater);

    for (const [hi, frac, rBand] of [[1, 0.24, L.rBucketBot + 0.013], [2, 0.76, L.rBucketTop - 0.004]]) {
        const bandGeo = makeLatheProfile([
            [rBand - 0.008, -0.013], [rBand + 0.008, -0.013],
            [rBand + 0.008, 0.013], [rBand - 0.008, 0.013], [rBand - 0.008, -0.013]
        ], 14);
        const band = makeMesh(`well_bucket_hoop_${hi}`, bandGeo, matIron);
        band.position.set(0, L.bucketH * frac, 0);
        bucketOffset.add(band);
    }

    const bailPts = [];
    for (let k = 0; k <= 10; k++) {
        const t = k / 10;
        const ang = Math.PI * t;
        bailPts.push([Math.cos(ang) * (L.rBucketTop + 0.005), L.bucketH - 0.01 + Math.sin(ang) * 0.145, 0]);
    }
    const bucketBail = makeMesh('well_bucket_bail', makeTaperedTube(bailPts, 0.011, 12, 8), matIron);
    bucketOffset.add(bucketBail);

    // Vertical rope bridging drum directly into bucket bail top
    const bailTopWorldY = L.bucketAttachY + L.bucketH + 0.135;
    makeStrutBetween('well_drop_rope', [0, L.windlassY - L.rDrum * 0.65, 0], [0, bailTopWorldY, 0], 0.015, matRope, { parent: animGroup, embed: 0.02 });

    // 6. Flared Gable Roof Canopy OR Open Rustic Crossbeam Arch
    let roofMesh = null;
    if (hasRoofCanopy) {
        roofMesh = markNamedPart(makeMesh('well_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
        roofMesh.position.set(0, L.eaveY, 0);
        animGroup.add(roofMesh);

        const ridgeBeam = makeMesh('well_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.06, 0.11, 0.12, 0.022, 2, 2.5)), matTimberDark);
        ridgeBeam.position.set(0, L.eaveY + L.pitchH + 0.03, 0);
        animGroup.add(ridgeBeam);

        // Watertight gable boards matched via evalFlaredRoofY(..., 'x')
        const gHalfD = L.roofD * 0.40;
        const gablePts = [[-gHalfD, -0.02]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.postX, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.075, 0.014, { axis: 'x', cornerRadius: 0.012 });
        for (const sgn of [-1, 1]) {
            const g = makeMesh(`well_roof_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matTimber);
            g.position.set(sgn * (L.postX + 0.01), L.eaveY, 0);
            animGroup.add(g);
        }
        gableGeo.dispose();

        // Chunky vinyl-chibi roof shingle relief strips on front (+Z) and back (-Z) slopes
        const shingleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.045, 0.14, 0.012, 1, 2.4));
        const slopeAng = Math.atan2(L.pitchH, L.roofD * 0.5);
        for (const sz of [-1, 1]) {
            for (let row = 0; row < 2; row++) {
                const zOff = sz * (L.roofD * (0.16 + row * 0.17));
                const ySlope = L.eaveY + evalFlaredRoofY(0, zOff, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + L.roofThick * 0.46;
                const xList = row === 0 ? [-0.42, 0.0, 0.42] : [-0.26, 0.26];
                for (const [si, sx] of xList.entries()) {
                    const sh = makeMesh(`well_shingle_${sz > 0 ? 'f' : 'b'}_${row}_${si}`, shingleGeo, matRoof);
                    sh.position.set(sx, ySlope, zOff);
                    sh.rotation.x = sz * slopeAng;
                    animGroup.add(sh);
                }
            }
        }
        shingleGeo.dispose();
    } else {
        // Open rustic beam crown with twin timber finials
        const archCap = makeMesh('well_open_arch_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 + 0.34, 0.085, 0.19, 0.02, 2, 2.45)), matTimber);
        archCap.position.set(0, L.eaveY + 0.065, 0);
        animGroup.add(archCap);

        const finialGeo = makeLatheProfile([[0, 0], [0.058, 0], [0.044, 0.05], [0.064, 0.095], [0.025, 0.14], [0, 0.16]], 10);
        for (const sgn of [-1, 1]) {
            const fin = makeMesh(`well_post_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matTimberDark);
            fin.position.set(sgn * L.postX, L.eaveY + 0.09, 0);
            animGroup.add(fin);
        }
        finialGeo.dispose();
    }

    // 7. Hero Asymmetric Farm Accents (Hanging Iron Lantern + Wooden Water Trough + Rear Stones/Shrubs)
    if (hasLanternAndTrough) {
        // Hanging iron lantern on +X post facing forward (+Z)
        const lantY = L.eaveY - 0.18;
        const lantZ = 0.25;
        makeStrutBetween('lantern_bracket_arm', [L.postX, lantY, 0.02], [L.postX, lantY, lantZ + 0.04], 0.016, matIron, { parent: animGroup, embed: 0.02 });
        makeStrutBetween('lantern_bracket_brace', [L.postX, lantY - 0.14, 0.02], [L.postX, lantY, lantZ * 0.65], 0.012, matIron, { parent: animGroup, embed: 0.02 });
        makeStrutBetween('lantern_chain', [L.postX, lantY, lantZ], [L.postX, lantY - 0.11, lantZ], 0.009, matIron, { parent: animGroup, embed: 0.015 });

        const lantCapGeo = makeLatheProfile([[0, 0], [0.082, 0], [0.062, 0.04], [0.024, 0.065], [0, 0.07]], 8);
        const lantCap = markNamedPart(makeMesh('well_lantern_cap', lantCapGeo, matIron));
        lantCap.position.set(L.postX, lantY - 0.17, lantZ);
        animGroup.add(lantCap);

        const lantCore = markNamedPart(makeMesh('well_lantern_glass', makeRoundedBox(0.10, 0.13, 0.10, 0.022, 1, 2.4), matLanternGlow, false));
        lantCore.position.set(L.postX, lantY - 0.23, lantZ);
        animGroup.add(lantCore);

        const lantBase = makeMesh('well_lantern_base', makeRoundedBox(0.125, 0.036, 0.125, 0.01, 1, 2.5), matIron);
        lantBase.position.set(L.postX, lantY - 0.305, lantZ);
        animGroup.add(lantBase);

        // Angled wooden water trough on front-right corner (-X, +Z), guaranteed inside ±0.92m
        const trGroup = makeOffsetGroup(animGroup, 'well_trough_group', { rot: [0, Math.PI * 0.25, 0], pos: [-0.62, L.plinthH - 0.005, 0.64] });
        const trBox = markNamedPart(makeMesh('well_water_trough', bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.20, 0.22, 0.025, 2, 2.45, 1.06)), matTimber));
        trBox.position.set(0, 0.10, 0);
        trGroup.add(trBox);

        const trWater = makeMesh('well_trough_water', makeRoundedBox(0.34, 0.035, 0.145, 0.01, 1, 2.5), matWater, false);
        trWater.position.set(0, 0.192, 0);
        trGroup.add(trWater);

        for (const bx of [-0.14, 0.14]) {
            const band = makeMesh(`well_trough_band_${bx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.028, 0.212, 0.236, 0.006, 1, 2.6), matIron);
            band.position.set(bx, 0.10, 0);
            trGroup.add(band);
        }
    }

    // Back-3/4 & Top-Down Diorama Polish: mossy boulders, clover shrubs & resting milk churn
    const bushGeo = makeSmoothBlob(0.16, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.15 });
    const rockGeo = makeSmoothBlob(0.12, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.35, scaleY: 0.70, scaleZ: 1.1 });
    for (const [idx, px, pz, sc] of [
        [1, 0.66, -0.62, 1.05],
        [2, 0.76, -0.44, 0.78],
        [3, -0.68, -0.58, 0.92]
    ]) {
        const bush = makeMesh(`well_clover_shrub_${idx}`, bushGeo, matTurf);
        bush.position.set(px, L.plinthH + 0.08 * sc, pz);
        bush.scale.setScalar(sc);
        animGroup.add(bush);
    }
    for (const [idx, px, pz, ry] of [
        [1, 0.56, -0.74, 0.4],
        [2, -0.52, -0.72, 1.3],
        [3, 0.74, 0.56, 2.1]
    ]) {
        const rock = makeMesh(`well_moss_rock_${idx}`, rockGeo, matStoneAlt);
        rock.position.set(px, L.plinthH + 0.045, pz);
        rock.rotation.y = ry;
        animGroup.add(rock);
    }
    bushGeo.dispose();
    rockGeo.dispose();

    // Resting brass-banded farm milk jug on rear-left (-X, -Z) corner
    const jugGeo = makeLatheProfile([
        [0, 0], [0.095, 0], [0.105, 0.08], [0.098, 0.18], [0.062, 0.24],
        [0.056, 0.29], [0.072, 0.315], [0.058, 0.33], [0, 0.33]
    ], 12);
    const farmJug = makeMesh('well_farm_jug', jugGeo, matBrass);
    farmJug.position.set(-0.66, L.plinthH - 0.005, -0.42);
    animGroup.add(farmJug);

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rWell + 0.24], [0, 0, 0], { accepts: ['prop_small', 'tool'] });
    addSocket('roof_mount', animGroup, [0, L.roofTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tile_center', animGroup, [0, L.plinthH, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('bucket_slot', bucketOffset, [0, 0.06, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(tilePlinth, { name: 'col_well_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_well_curb',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.wellBaseY + L.wellH * 0.5, 0],
        radius: L.rWellCoping,
        height: L.wellH,
        axis: 'y',
        layer: 'architecture'
    });
    if (roofMesh) {
        addAutoCollider(roofMesh, { name: 'col_well_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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