// Asset: wooden_garden_bench | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Style: vinyl_chibi cozy_artisan_wood
export const meta = {
    id: 'wooden_garden_bench',
    name: 'Wooden Garden Bench',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'garden_furniture', 'surface_placement'],
    sceneTags: ['bench', 'garden', 'park', 'wooden', 'furniture', 'seating', 'outdoor', 'campus', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_teak', options: ['warm_teak', 'weathered_cedar', 'mossy_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.56, min: 1.24, max: 1.88, step: 0.16 },
        hasArmrests: { type: 'boolean', group: 'structure', default: true },
        hasGardenLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warm Teak Garden Bench', values: { colorway: 'warm_teak', accentColor: '', widthSpan: 1.56, hasArmrests: true, hasGardenLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Armless Bench', values: { colorway: 'weathered_cedar', accentColor: '', widthSpan: 1.24, hasArmrests: false, hasGardenLantern: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Courtyard Bench', values: { colorway: 'mossy_oak', accentColor: '', widthSpan: 1.88, hasArmrests: true, hasGardenLantern: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Lantern Glow', values: { colorway: 'warm_teak', accentColor: '#FF9E2C', widthSpan: 1.72, hasArmrests: true, hasGardenLantern: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cedar Park Bench', values: { colorway: 'weathered_cedar', accentColor: '#56A846', widthSpan: 1.40, hasArmrests: true, hasGardenLantern: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stone_garden_path_lantern', 'wooden_planter_box', 'park_trash_bin', 'courtyard_gazebo_pergola'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountOnBounds, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_teak', 'weathered_cedar', 'mossy_oak'], 'warm_teak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.24, 1.88, 1.56);
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : true;
    const hasGardenLantern = options.hasGardenLantern !== undefined ? Boolean(options.hasGardenLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasArmrests, hasGardenLantern, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_teak: { wood: '#9C6B3F', woodDark: '#6E4726', iron: '#343B42', brass: '#D4A24C', cushion: '#3B8C5A', glow: '#FF9E2C' },
        weathered_cedar: { wood: '#96745B', woodDark: '#644A39', iron: '#3E454D', brass: '#C8A862', cushion: '#C93B4B', glow: '#FFB84D' },
        mossy_oak: { wood: '#7E5E3E', woodDark: '#4F3B27', iron: '#2D3A34', brass: '#C99A44', cushion: '#2F6FD6', glow: '#FFE082' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_teak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const benchW = widthSpan * S;
    const seatH = 0.45 * S;
    const seatD = 0.48 * S;
    const backH = 0.46 * S;
    const backTiltRad = 0.19;
    const frameX = benchW * 0.5 - 0.11 * S;
    const frontLegZ = 0.20 * S;
    const rearLegZ = -0.21 * S;

    const L = strictLayout({
        S,
        benchW,
        seatH,
        seatD,
        backH,
        backTiltRad,
        backTopY: seatH + Math.cos(backTiltRad) * backH,
        backTopZ: rearLegZ - Math.sin(backTiltRad) * backH,
        frameX,
        frontLegZ,
        rearLegZ,
        slatThick: 0.028 * S,
        slatW: 0.074 * S,
        apronY: seatH - 0.052 * S,
        stretcherY: 0.145 * S,
        armH: 0.64 * S,
        rLegBase: 0.024 * S,
        rLegTop: 0.032 * S,
        rFoot: 0.029 * S,
        rBolt: 0.009 * S,
        rLanternCap: 0.072 * S,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_bench_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matWoodDark = makeMat('mat_bench_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matIron = makeMat('mat_bench_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matCushion = makeMat('mat_bench_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matGlass = makeMat('mat_bench_glass', 'glass_clear', {
        color: '#D6EEFF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_bench_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#4B3212';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#7A5422';
        ctx.lineWidth = 2;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#3B250C';
        ctx.font = 'bold 28px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOTANICAL GARDEN', w * 0.5, h * 0.42, w - 52);
        ctx.font = 'italic 18px Georgia, serif';
        ctx.fillText('EST. 1928 · REST & REFLECT', w * 0.5, h * 0.70, w - 60);
    }, { width: 256, height: 128, roughness: 0.30, metalness: 0.45, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_teak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
        if (matByName.mat_bench_wood_dark) matByName.mat_bench_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
        if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
        if (matByName.mat_bench_cushion) matByName.mat_bench_cushion.color.set(p.cushion);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_glow, g, 0.18);
            setNightEmissive(matByName.mat_bench_glow, g, 1.65);
        }
    });

    const seatBaseGroup = makeGroup('bench_base_group');
    const backGroup = makeGroup('bench_back_group');
    animGroup.add(seatBaseGroup, backGroup);

    const legGeo = makeLatheProfile([
        [0, 0],
        [L.rFoot, 0],
        [L.rFoot, 0.022 * S],
        [L.rLegBase, 0.042 * S],
        [L.rLegBase * 1.08, 0.16 * S],
        [L.rLegTop, L.seatH - 0.022 * S],
        [0, L.seatH - 0.022 * S]
    ], 12);
    const footPadGeo = makeLatheProfile([
        [0, 0],
        [L.rFoot * 1.12, 0],
        [L.rFoot * 1.14, 0.028 * S],
        [L.rLegBase * 1.04, 0.046 * S],
        [0, 0.046 * S]
    ], 12);
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.15, 0.009 * S, 8);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const lx = sx * L.frameX;

        const frontLeg = markNamedPart(makeMesh(`bench_leg_front_${tag}`, legGeo, matIron));
        frontLeg.position.set(lx, 0, L.frontLegZ);
        const rearLeg = markNamedPart(makeMesh(`bench_leg_rear_${tag}`, legGeo, matIron));
        rearLeg.position.set(lx, 0, L.rearLegZ);
        const frontFoot = makeMesh(`bench_foot_front_${tag}`, footPadGeo, matBrass);
        frontFoot.position.set(lx, 0, L.frontLegZ);
        const rearFoot = makeMesh(`bench_foot_rear_${tag}`, footPadGeo, matBrass);
        rearFoot.position.set(lx, 0, L.rearLegZ);
        seatBaseGroup.add(frontLeg, rearLeg, frontFoot, rearFoot);

        const sideApron = markNamedPart(makeMesh(
            `bench_side_apron_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, (L.frontLegZ - L.rearLegZ) + 0.06 * S, 0.011 * S, 2, L.smoothness)),
            matIron
        ));
        sideApron.position.set(lx, L.apronY, (L.frontLegZ + L.rearLegZ) * 0.5);
        seatBaseGroup.add(sideApron);

        makeStrutBetween(
            `bench_side_stretcher_${tag}`,
            [lx, L.stretcherY, L.rearLegZ],
            [lx, L.stretcherY, L.frontLegZ],
            0.015 * S, matIron, { parent: seatBaseGroup, embed: 0.016 * S }
        );

        const scrollCurve = [
            [lx, L.stretcherY + 0.008 * S, L.rearLegZ + 0.03 * S],
            [lx, L.stretcherY + 0.11 * S, -0.05 * S],
            [lx, L.apronY - 0.06 * S, 0.06 * S],
            [lx, L.apronY - 0.012 * S, L.frontLegZ - 0.03 * S]
        ];
        const scrollBrace = makeMesh(
            `bench_side_scroll_${tag}`,
            makeTaperedTube(scrollCurve, [0.011 * S, 0.013 * S, 0.012 * S, 0.010 * S], 14, 8, { normalHint: [1, 0, 0] }),
            matBrass
        );
        seatBaseGroup.add(scrollBrace);

        const uprightPts = [
            [lx, L.apronY - 0.015 * S, L.rearLegZ],
            [lx, L.seatH + 0.15 * S, L.rearLegZ - 0.03 * S],
            [lx, L.seatH + 0.31 * S, L.rearLegZ - 0.062 * S],
            [lx, L.backTopY + 0.015 * S, L.backTopZ - 0.004 * S]
        ];
        const upright = markNamedPart(makeMesh(
            `bench_back_upright_${tag}`,
            makeTaperedTube(uprightPts, [0.025 * S, 0.023 * S, 0.021 * S, 0.019 * S], 14, 10, { profile: 'rect', squareness: 0.65, normalHint: [1, 0, 0] }),
            matIron
        ));
        backGroup.add(upright);

        if (hasArmrests) {
            const armPostH = L.armH - L.apronY;
            const armPostGeo = makeLatheProfile([
                [0, 0],
                [0.021 * S, 0],
                [0.017 * S, armPostH * 0.45],
                [0.022 * S, armPostH * 0.78],
                [0.018 * S, armPostH],
                [0, armPostH]
            ], 10);
            const armPost = markNamedPart(makeMesh(`bench_arm_post_${tag}`, armPostGeo, matIron));
            armPost.position.set(lx, L.apronY, L.frontLegZ);
            armPostGeo.dispose();

            const armBackZ = L.rearLegZ - Math.sin(L.backTiltRad) * (L.armH - L.seatH);
            const armLen = (L.frontLegZ + 0.055 * S) - (armBackZ - 0.015 * S);
            const armCap = markNamedPart(makeMesh(
                `bench_armrest_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.034 * S, armLen, 0.014 * S, 2, 2.25)),
                matWoodDark
            ));
            armCap.position.set(lx, L.armH + 0.012 * S, (L.frontLegZ + 0.055 * S + armBackZ - 0.015 * S) * 0.5);

            const armCollar = makeMesh(
                `bench_arm_collar_${tag}`,
                makeRoundedBox(0.056 * S, 0.036 * S, 0.048 * S, 0.008 * S, 1, 2.5),
                matBrass
            );
            armCollar.position.set(lx, L.armH - 0.008 * S, armBackZ);
            seatBaseGroup.add(armPost, armCap, armCollar);
        }
    }
    legGeo.dispose();
    footPadGeo.dispose();

    const longRailLen = L.frameX * 2 + 0.02 * S;
    const frontRail = markNamedPart(makeMesh(
        'bench_rail_front',
        makeRoundedBox(longRailLen, 0.042 * S, 0.034 * S, 0.008 * S, 1, 2.5),
        matWoodDark
    ));
    frontRail.position.set(0, L.apronY - 0.004 * S, L.frontLegZ - 0.055 * S);
    const rearRail = markNamedPart(makeMesh(
        'bench_rail_rear',
        makeRoundedBox(longRailLen, 0.042 * S, 0.034 * S, 0.008 * S, 1, 2.5),
        matWoodDark
    ));
    rearRail.position.set(0, L.apronY - 0.004 * S, L.rearLegZ + 0.055 * S);
    const centerSeatRib = makeMesh(
        'bench_seat_center_rib',
        makeRoundedBox(0.040 * S, 0.048 * S, (L.frontLegZ - L.rearLegZ) + 0.02 * S, 0.009 * S, 1, 2.5),
        matIron
    );
    centerSeatRib.position.set(0, L.apronY - 0.002 * S, (L.frontLegZ + L.rearLegZ) * 0.5);
    seatBaseGroup.add(frontRail, rearRail, centerSeatRib);

    const centerSpinePts = [
        [0, L.apronY, L.rearLegZ + 0.015 * S],
        [0, L.seatH + 0.18 * S, L.rearLegZ - 0.034 * S],
        [0, L.backTopY - 0.02 * S, L.backTopZ - 0.002 * S]
    ];
    const centerSpine = makeMesh(
        'bench_back_center_spine',
        makeTaperedTube(centerSpinePts, [0.020 * S, 0.018 * S, 0.016 * S], 10, 8, { profile: 'rect', squareness: 0.65, normalHint: [1, 0, 0] }),
        matIron
    );
    backGroup.add(centerSpine);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(
            `bench_rear_vbrace_${tag}`,
            [sx * (L.frameX * 0.72), L.apronY, L.rearLegZ + 0.04 * S],
            [0, L.seatH + L.backH * 0.54, L.rearLegZ - Math.sin(L.backTiltRad) * (L.backH * 0.54) - 0.012 * S],
            0.012 * S, matIron, { parent: backGroup, embed: 0.016 * S }
        );
    }

    const seatSlatCount = 5;
    const seatZStart = L.rearLegZ + 0.045 * S;
    const seatZEnd = L.frontLegZ + 0.025 * S;
    for (let i = 0; i < seatSlatCount; i++) {
        const t = i / (seatSlatCount - 1);
        const sz = seatZStart + (seatZEnd - seatZStart) * t;
        const isFrontLip = i === seatSlatCount - 1;
        const contourDrop = isFrontLip ? -0.012 * S : Math.sin(t * Math.PI) * -0.006 * S;
        const microTilt = (rand() - 0.5) * 0.012;
        const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.slatThick, L.slatW, 0.009 * S, 2, 2.35));
        const slat = markNamedPart(makeMesh(`bench_seat_slat_${i + 1}`, slatGeo, i % 2 === 0 ? matWood : matWoodDark));
        slat.position.set(0, L.seatH - L.slatThick * 0.5 + contourDrop, sz);
        slat.rotation.set(isFrontLip ? 0.14 : microTilt, 0, (rand() - 0.5) * 0.004);
        seatBaseGroup.add(slat);

        for (const sx of [-1, 1]) {
            const bolt = makeMesh(`bench_seat_bolt_${i + 1}_${sx > 0 ? 'l' : 'r'}`, boltGeo, matBrass, false);
            bolt.position.set(sx * L.frameX, L.seatH + contourDrop + 0.002 * S, sz);
            seatBaseGroup.add(bolt);
        }
    }

    const backSlatFracs = [0.24, 0.50, 0.78];
    let topBackSlat = null;
    for (let i = 0; i < backSlatFracs.length; i++) {
        const f = backSlatFracs[i];
        const dist = L.backH * f;
        const isCrown = i === backSlatFracs.length - 1;
        const slatH = (isCrown ? 0.115 : 0.088) * S;
        const slatW = isCrown ? L.benchW + 0.02 * S : L.benchW;
        const by = L.seatH + Math.cos(L.backTiltRad) * dist;
        const bz = L.rearLegZ - Math.sin(L.backTiltRad) * dist + 0.018 * S;
        const slat = markNamedPart(makeMesh(
            `bench_back_slat_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(slatW, slatH, L.slatThick, 0.009 * S, 2, 2.35)),
            isCrown ? matWoodDark : matWood
        ));
        slat.position.set(0, by, bz);
        slat.rotation.set(-L.backTiltRad + (rand() - 0.5) * 0.008, 0, 0);
        backGroup.add(slat);
        if (isCrown) topBackSlat = slat;

        for (const sx of [-1, 1]) {
            const bBolt = makeMesh(`bench_back_bolt_${i + 1}_${sx > 0 ? 'l' : 'r'}`, boltGeo, matBrass, false);
            bBolt.position.set(sx * L.frameX, by, bz + L.slatThick * 0.5 + 0.002 * S);
            bBolt.rotation.x = Math.PI * 0.5 - L.backTiltRad;
            backGroup.add(bBolt);
        }
    }
    boltGeo.dispose();

    if (topBackSlat) {
        const plaqueW = 0.24 * S;
        const plaqueH = 0.072 * S;
        const plaqueFrame = markNamedPart(makeMesh(
            'bench_dedication_plaque',
            bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.012 * S, 0.004 * S, 1, 2.5)),
            matBrass
        ));
        mountOnBounds(plaqueFrame, topBackSlat, '+z', 0.002 * S, [0, 0, 0], topBackSlat);
        mountSurfaceDecal('bench_plaque_text', plaqueFrame, matPlaqueDecal, [plaqueW * 0.90, plaqueH * 0.86], {
            face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
        });
    }

    const cushionW = 0.34 * S;
    const cushionH = 0.24 * S;
    const cushionD = 0.11 * S;
    const cushionX = -L.benchW * 0.24;
    const cushion = markNamedPart(makeMesh(
        'bench_garden_cushion',
        makeRoundedBox(cushionW, cushionH, cushionD, 0.044 * S, 3, 2.15),
        matCushion
    ));
    cushion.position.set(cushionX, L.seatH + cushionH * 0.44, L.rearLegZ + 0.13 * S);
    cushion.rotation.set(-0.22, 0.14, -0.05);
    const tuftBtn = makeMesh('bench_cushion_tuft', new THREE.SphereGeometry(0.016 * S, 8, 6), matBrass);
    tuftBtn.scale.set(1, 1, 0.55);
    tuftBtn.position.set(0, 0, cushionD * 0.46);
    cushion.add(tuftBtn);
    seatBaseGroup.add(cushion);

    if (hasGardenLantern) {
        const lx = L.frameX + 0.012 * S;
        const postBaseY = L.backTopY - 0.06 * S;
        const postBaseZ = L.backTopZ + 0.008 * S;

        const lanternCollar = makeMesh(
            'bench_lantern_collar',
            makeRoundedBox(0.052 * S, 0.058 * S, 0.052 * S, 0.010 * S, 1, 2.5),
            matBrass
        );
        lanternCollar.position.set(lx, postBaseY, postBaseZ);
        backGroup.add(lanternCollar);

        const crookPts = [
            [lx, postBaseY, postBaseZ],
            [lx + 0.045 * S, postBaseY + 0.16 * S, postBaseZ - 0.01 * S],
            [lx + 0.075 * S, postBaseY + 0.30 * S, postBaseZ + 0.03 * S],
            [lx + 0.135 * S, postBaseY + 0.32 * S, postBaseZ + 0.08 * S],
            [lx + 0.155 * S, postBaseY + 0.25 * S, postBaseZ + 0.10 * S]
        ];
        const crookArm = markNamedPart(makeMesh(
            'bench_lantern_arm',
            makeTaperedTube(crookPts, [0.014 * S, 0.012 * S, 0.011 * S, 0.010 * S, 0.009 * S], 18, 8, { normalHint: [0, 0, 1] }),
            matIron
        ));
        backGroup.add(crookArm);

        const lanX = lx + 0.155 * S;
        const lanTopY = postBaseY + 0.25 * S;
        const lanZ = postBaseZ + 0.10 * S;

        const capGeo = makeLatheProfile([
            [0, 0.055 * S],
            [0.018 * S, 0.042 * S],
            [L.rLanternCap, 0.008 * S],
            [L.rLanternCap * 0.94, 0],
            [0, 0]
        ], 10);
        const lanternCap = markNamedPart(makeMesh('bench_lantern_cap', capGeo, matBrass));
        lanternCap.position.set(lanX, lanTopY - 0.045 * S, lanZ);
        capGeo.dispose();

        const baseGeo = makeLatheProfile([
            [0, -0.022 * S],
            [0.022 * S, -0.012 * S],
            [L.rLanternCap * 0.72, 0],
            [L.rLanternCap * 0.72, 0.018 * S],
            [0, 0.018 * S]
        ], 10);
        const lanternBase = makeMesh('bench_lantern_base', baseGeo, matBrass);
        lanternBase.position.set(lanX, lanTopY - 0.175 * S, lanZ);
        baseGeo.dispose();

        const glassGeo = makeLatheProfile([
            [0, 0],
            [L.rLanternCap * 0.58, 0],
            [L.rLanternCap * 0.68, 0.065 * S],
            [L.rLanternCap * 0.62, 0.125 * S],
            [0, 0.125 * S]
        ], 10);
        const lanternGlass = markNamedPart(makeMesh('bench_lantern_glass', glassGeo, matGlass, false));
        lanternGlass.position.set(lanX, lanTopY - 0.165 * S, lanZ);
        glassGeo.dispose();

        const flameCore = makeMesh('bench_lantern_core', new THREE.SphereGeometry(0.022 * S, 8, 6), matGlow, false);
        flameCore.scale.set(0.85, 1.35, 0.85);
        flameCore.position.set(lanX, lanTopY - 0.108 * S, lanZ);
        backGroup.add(lanternCap, lanternBase, lanternGlass, flameCore);

        for (let k = 0; k < 4; k++) {
            const ang = (k * Math.PI * 0.5) + Math.PI * 0.25;
            const rx = Math.cos(ang) * (L.rLanternCap * 0.66);
            const rz = Math.sin(ang) * (L.rLanternCap * 0.66);
            makeStrutBetween(
                `bench_lantern_rib_${k + 1}`,
                [lanX + rx * 0.92, lanTopY - 0.162 * S, lanZ + rz * 0.92],
                [lanX + rx, lanTopY - 0.042 * S, lanZ + rz],
                0.0045 * S, matIron, { parent: backGroup, embed: 0.008 * S, radialSeg: 6 }
            );
        }
    }

    addSocket('seat_point', animGroup, [0, L.seatH, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_1', animGroup, [L.benchW * 0.22, L.seatH, 0.02 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_2', animGroup, [-L.benchW * 0.22, L.seatH, 0.02 * S], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(seatBaseGroup, { name: 'col_bench_seat', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backGroup, { name: 'col_bench_back', type: 'box', parentNode: animGroup, layer: 'prop' });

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