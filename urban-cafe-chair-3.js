// Asset: urban_cafe_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Urban bistro cafe chair with splayed bentwood/steel frame, curved lumbar backrest, rear brass plaque, and optional cushion & armrests.

export const meta = {
    id: 'urban_cafe_chair',
    name: 'Urban Cafe Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_chair', 'cafe_bistro', 'bag_hook'],
    sceneTags: ['chair', 'cafe', 'bistro', 'urban', 'furniture', 'seating', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'paris_espresso', options: ['paris_espresso', 'terracotta_bistro', 'nordic_sage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.46, min: 0.40, max: 0.54, step: 0.02 },
        hasArmrests: { type: 'boolean', group: 'structure', default: true },
        hasCushion: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.04 }
    },
    presets: {
        default_hero: { label: 'Espresso Bistro Hero', values: { colorway: 'paris_espresso', accentColor: '', seatWidth: 0.46, hasArmrests: true, hasCushion: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sidewalk Chair', values: { colorway: 'nordic_sage', accentColor: '', seatWidth: 0.40, hasArmrests: false, hasCushion: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Lounge Bistro Armchair', values: { colorway: 'terracotta_bistro', accentColor: '', seatWidth: 0.54, hasArmrests: true, hasCushion: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Evening Patio Glow', values: { colorway: 'paris_espresso', accentColor: '#FF9E2C', seatWidth: 0.48, hasArmrests: true, hasCushion: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Armless Cushion Cafe', values: { colorway: 'terracotta_bistro', accentColor: '#00E5FF', seatWidth: 0.44, hasArmrests: false, hasCushion: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['urban_cafe_table', 'espresso_counter_bar', 'sidewalk_menu_board', 'pendant_bistro_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['paris_espresso', 'terracotta_bistro', 'nordic_sage'], 'paris_espresso');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.40, 0.54, 0.46);
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : true;
    const hasCushion = options.hasCushion !== undefined ? Boolean(options.hasCushion) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.12, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasArmrests, hasCushion, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        paris_espresso: { wood: '#6E4726', frame: '#2E333B', cushion: '#8C3B3B', brass: '#D4A24C', rubber: '#22252A', glow: '#FF9E2C', plaqueBg: '#2A231E' },
        terracotta_bistro: { wood: '#9C6B3F', frame: '#3A414A', cushion: '#C95B3B', brass: '#D8A955', rubber: '#262930', glow: '#FFB84D', plaqueBg: '#33251D' },
        nordic_sage: { wood: '#C8A87E', frame: '#4A5D54', cushion: '#5C7A6B', brass: '#C4B38A', rubber: '#2B302E', glow: '#FFF0A8', plaqueBg: '#2B3530' }
    };
    const pal = PALETTES[colorway] || PALETTES.paris_espresso;
    const glowHex = resolveHex(accentColor, pal.glow);

    const seatW = seatWidth * S;
    const seatD = 0.44 * S;
    const seatH = 0.45 * S;
    const seatThick = 0.036 * S;
    const cushionH = hasCushion ? 0.042 * S : 0;
    const apronH = 0.044 * S;
    const backH = 0.40 * S;
    const halfW = seatW * 0.5;
    const halfD = seatD * 0.5;

    const L = strictLayout({
        S,
        seatW,
        seatD,
        seatH,
        seatThick,
        cushionH,
        seatTopY: seatH + (hasCushion ? cushionH - 0.004 * S : 0),
        apronH,
        apronY: seatH - seatThick - apronH * 0.5 + 0.008 * S,
        backH,
        totalH: seatH + backH,
        halfW,
        halfD,
        topX: halfW - 0.055 * S,
        topZ: halfD - 0.055 * S,
        footX: halfW - 0.020 * S,
        footZ: halfD - 0.018 * S,
        stretcherY: 0.165 * S,
        rLegBot: 0.0145 * S,
        rLegTop: 0.0205 * S,
        rBackPost: 0.0145 * S,
        rArmTube: 0.0125 * S,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_chair_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
    });
    const matFrame = makeMat('mat_chair_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matCushion = makeMat('mat_chair_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_chair_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_chair_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_chair_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BISTRO NO. 07', w * 0.5, h * 0.42, w - 44);
        ctx.font = '600 22px sans-serif';
        ctx.fillStyle = '#FFF6E5';
        ctx.fillText('URBAN ROASTERY · EST. 24', w * 0.5, h * 0.74, w - 48);
    }, { width: 512, height: 160, roughness: 0.34, metalness: 0.42, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.paris_espresso;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_wood) matByName.mat_chair_wood.color.set(p.wood);
        if (matByName.mat_chair_frame) matByName.mat_chair_frame.color.set(p.frame);
        if (matByName.mat_chair_cushion) matByName.mat_chair_cushion.color.set(p.cushion);
        if (matByName.mat_chair_brass) matByName.mat_chair_brass.color.set(p.brass);
        if (matByName.mat_chair_rubber) matByName.mat_chair_rubber.color.set(p.rubber);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.06);
            setNightEmissive(matByName.mat_chair_glow, g, 1.45);
        }
    });

    const baseGroup = makeGroup('chair_base_assembly');
    animGroup.add(baseGroup);

    const seatPan = markNamedPart(makeMesh(
        'chair_seat_pan',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, L.seatThick, L.seatD, 0.016 * S, 2, L.smoothness)),
        matWood
    ));
    seatPan.position.set(0, L.seatH - L.seatThick * 0.5, 0);
    baseGroup.add(seatPan);

    const seatInlay = makeMesh(
        'chair_seat_inlay',
        makeRoundedBox(L.seatW * 0.84, 0.008 * S, L.seatD * 0.82, 0.004 * S, 2, 2.5),
        matFrame
    );
    seatInlay.position.set(0, L.seatH - 0.002 * S, 0);
    baseGroup.add(seatInlay);

    const apronFront = makeMesh('chair_apron_front', makeRoundedBox(L.topX * 2 + 0.022 * S, L.apronH, 0.024 * S, 0.006 * S, 1, 2.5), matFrame);
    apronFront.position.set(0, L.apronY, L.topZ);
    const apronBack = makeMesh('chair_apron_back', makeRoundedBox(L.topX * 2 + 0.022 * S, L.apronH, 0.024 * S, 0.006 * S, 1, 2.5), matFrame);
    apronBack.position.set(0, L.apronY, -L.topZ);
    const apronL = makeMesh('chair_apron_l', makeRoundedBox(0.022 * S, L.apronH - 0.004 * S, L.topZ * 2 - 0.020 * S, 0.005 * S, 1, 2.5), matFrame);
    apronL.position.set(L.topX, L.apronY, 0);
    const apronR = makeMesh('chair_apron_r', makeRoundedBox(0.022 * S, L.apronH - 0.004 * S, L.topZ * 2 - 0.020 * S, 0.005 * S, 1, 2.5), matFrame);
    apronR.position.set(-L.topX, L.apronY, 0);
    baseGroup.add(apronFront, apronBack, apronL, apronR);

    const ambientStrip = makeMesh(
        'chair_ambient_strip',
        makeRoundedBox(L.topX * 1.1, 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.4),
        matGlow,
        false
    );
    ambientStrip.position.set(0, L.apronY - L.apronH * 0.5 - 0.002 * S, L.topZ - 0.022 * S);
    baseGroup.add(ambientStrip);

    const glideGeo = makeLatheProfile([[0, 0], [0.017 * S, 0], [0.018 * S, 0.014 * S], [0.015 * S, 0.018 * S], [0, 0.018 * S]], 10);
    const ferruleGeo = makeLatheProfile([[0, 0.014 * S], [0.0165 * S, 0.014 * S], [0.0185 * S, 0.072 * S], [0, 0.072 * S]], 10);
    const gussetGeo = makeRoundedBox(0.036 * S, 0.028 * S, 0.036 * S, 0.006 * S, 1, 2.4);

    const legTopY = L.apronY + 0.014 * S;
    const tStretch = (L.stretcherY - 0.012 * S) / (legTopY - 0.012 * S);
    const stretchX = L.footX + (L.topX - L.footX) * tStretch;
    const stretchZ = L.footZ + (L.topZ - L.footZ) * tStretch;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * L.footX, fz = sz * L.footZ;
            const tx = sx * L.topX, tz = sz * L.topZ;

            const legGeo = makeTaperedTube(
                [[fx, 0.012 * S, fz], [(fx + tx) * 0.5, legTopY * 0.52, (fz + tz) * 0.5], [tx, legTopY, tz]],
                [L.rLegBot, (L.rLegBot + L.rLegTop) * 0.5, L.rLegTop],
                10,
                10
            );
            const leg = markNamedPart(makeMesh(`chair_leg_${tag}`, legGeo, matFrame));
            const glide = makeMesh(`chair_glide_${tag}`, glideGeo, matRubber);
            glide.position.set(fx, 0, fz);
            const ferrule = makeMesh(`chair_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(fx, 0, fz);
            const gusset = makeMesh(`chair_gusset_${tag}`, gussetGeo, matBrass);
            gusset.position.set(sx * (L.topX - 0.014 * S), L.apronY - 0.004 * S, sz * (L.topZ - 0.014 * S));
            baseGroup.add(leg, glide, ferrule, gusset);
        }
        makeStrutBetween(
            `chair_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * stretchX, L.stretcherY, -stretchZ],
            [sx * stretchX, L.stretcherY, stretchZ],
            0.011 * S,
            matFrame,
            { parent: baseGroup, embed: 0.014 * S }
        );
    }
    glideGeo.dispose();
    ferruleGeo.dispose();
    gussetGeo.dispose();

    makeStrutBetween(
        'chair_stretcher_cross',
        [-stretchX, L.stretcherY, 0],
        [stretchX, L.stretcherY, 0],
        0.0115 * S,
        matFrame,
        { parent: baseGroup, embed: 0.014 * S }
    );
    const hubGeo = makeLatheProfile([[0, -0.016 * S], [0.022 * S, -0.016 * S], [0.026 * S, 0], [0.022 * S, 0.016 * S], [0, 0.016 * S]], 10);
    const stretcherHub = makeMesh('chair_stretcher_hub', hubGeo, matBrass);
    stretcherHub.position.set(0, L.stretcherY, 0);
    baseGroup.add(stretcherHub);
    hubGeo.dispose();

    const hookMount = makeMesh('chair_bag_hook_plate', makeRoundedBox(0.014 * S, 0.028 * S, 0.036 * S, 0.004 * S, 1, 2.4), matBrass);
    hookMount.position.set(L.topX + 0.011 * S, L.apronY, 0.04 * S);
    const hookGeo = makeTaperedTube(
        [
            [L.topX + 0.010 * S, L.apronY, 0.04 * S],
            [L.topX + 0.040 * S, L.apronY - 0.004 * S, 0.04 * S],
            [L.topX + 0.046 * S, L.apronY - 0.024 * S, 0.04 * S],
            [L.topX + 0.034 * S, L.apronY - 0.030 * S, 0.04 * S]
        ],
        [0.006 * S, 0.0055 * S, 0.005 * S, 0.0065 * S],
        10,
        8
    );
    const bagHook = markNamedPart(makeMesh('chair_bag_hook', hookGeo, matBrass));
    baseGroup.add(hookMount, bagHook);

    if (hasCushion) {
        const cushionW = L.seatW * 0.86;
        const cushionD = L.seatD * 0.84;
        const cushionY = L.seatH + L.cushionH * 0.5 - 0.004 * S;
        const cushion = markNamedPart(makeMesh(
            'chair_seat_cushion',
            makeRoundedBox(cushionW, L.cushionH, cushionD, 0.020 * S, 3, 2.2),
            matCushion
        ));
        cushion.position.set(0, cushionY, 0.008 * S);
        baseGroup.add(cushion);

        const welt = makeMesh(
            'chair_cushion_welt',
            makeRoundedBox(cushionW + 0.008 * S, 0.012 * S, cushionD + 0.008 * S, 0.006 * S, 2, 2.4),
            matBrass
        );
        welt.position.set(0, L.seatH + 0.006 * S, 0.008 * S);
        baseGroup.add(welt);

        const tuftGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.011 * S, 0.005 * S], [0.006 * S, 0.009 * S], [0, 0.010 * S]], 8);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tuft = makeMesh(`chair_cushion_tuft_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, tuftGeo, matBrass);
                tuft.position.set(sx * cushionW * 0.24, L.seatTopY - 0.004 * S, 0.008 * S + sz * cushionD * 0.22);
                baseGroup.add(tuft);
            }
        }
        tuftGeo.dispose();
    }

    const backAssembly = makeGroup('chair_back_assembly');
    animGroup.add(backAssembly);

    const postTopX = L.halfW - 0.044 * S;
    const postTopY = L.totalH - 0.055 * S;
    const postTopZ = -L.halfD - 0.055 * S;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const postGeo = makeTaperedTube(
            [
                [sgn * L.topX, L.apronY - 0.008 * S, -L.topZ],
                [sgn * (L.halfW - 0.048 * S), L.seatH + 0.04 * S, -L.halfD + 0.018 * S],
                [sgn * (L.halfW - 0.046 * S), L.seatH + L.backH * 0.52, -L.halfD - 0.025 * S],
                [sgn * postTopX, postTopY, postTopZ]
            ],
            [L.rBackPost * 1.15, L.rBackPost * 1.05, L.rBackPost, L.rBackPost * 0.95],
            14,
            10
        );
        const postMesh = markNamedPart(makeMesh(`chair_back_post_${tag}`, postGeo, matFrame));
        backAssembly.add(postMesh);
    }

    const archGeo = makeTaperedTube(
        [
            [-postTopX, postTopY - 0.008 * S, postTopZ + 0.002 * S],
            [-postTopX * 0.65, L.totalH - 0.008 * S, postTopZ - 0.012 * S],
            [0, L.totalH + 0.008 * S, postTopZ - 0.018 * S],
            [postTopX * 0.65, L.totalH - 0.008 * S, postTopZ - 0.012 * S],
            [postTopX, postTopY - 0.008 * S, postTopZ + 0.002 * S]
        ],
        [L.rBackPost * 0.96, L.rBackPost * 1.04, L.rBackPost * 1.10, L.rBackPost * 1.04, L.rBackPost * 0.96],
        16,
        10
    );
    const backArch = markNamedPart(makeMesh('chair_back_arch', archGeo, matFrame));
    backAssembly.add(backArch);

    const backrestGroup = makeGroup('chair_backrest_group');
    backrestGroup.position.set(0, L.seatH + L.backH * 0.66, -L.halfD - 0.036 * S);
    backrestGroup.rotation.x = -0.14;
    backAssembly.add(backrestGroup);

    const backrestGeo = makeCurvedPatch(L.seatW * 0.88, 0.165 * S, 0.024 * S, -0.052 * S, 0.010 * S, { segX: 10, segY: 6, oval: 0.22 });
    const backrestMesh = markNamedPart(makeMesh('chair_backrest_panel', backrestGeo, matWood));
    backrestGroup.add(backrestMesh);

    const plaqueFrame = markNamedPart(makeMesh(
        'chair_rear_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.132 * S, 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.5)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, backrestMesh, '-z', 0.004 * S, [0, 0, 0], backrestGroup);
    mountSurfaceDecal('chair_rear_plaque_decal', plaqueFrame, matPlaqueDecal, [0.118 * S, 0.036 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: backrestGroup
    });

    const boltGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.006 * S], [0.007 * S, 0.010 * S], [0, 0.011 * S]], 8);
    for (const sgn of [-1, 1]) {
        const bolt = makeMesh(`chair_back_bolt_${sgn > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
        bolt.rotation.x = -Math.PI * 0.5;
        bolt.position.set(sgn * (L.seatW * 0.36), 0, -0.012 * S);
        backrestGroup.add(bolt);
    }
    boltGeo.dispose();

    for (const idx of [-1, 0, 1]) {
        const sx = idx * L.seatW * 0.22;
        makeStrutBetween(
            `chair_back_slat_${idx + 2}`,
            [sx, L.seatH - 0.010 * S, -L.halfD + 0.032 * S],
            [sx, L.seatH + L.backH * 0.64, -L.halfD - 0.034 * S],
            0.0095 * S,
            matFrame,
            { parent: backAssembly, embed: 0.016 * S }
        );
    }

    if (hasArmrests) {
        const armY = L.seatH + 0.215 * S;
        const armOutX = L.halfW + 0.020 * S;
        const armFrontZ = L.halfD - 0.085 * S;
        const armRivetGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.008 * S, 0.005 * S], [0, 0.008 * S]], 8);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const armTubeGeo = makeTaperedTube(
                [
                    [sgn * (L.halfW - 0.046 * S), armY - 0.008 * S, -L.halfD - 0.022 * S],
                    [sgn * armOutX, armY, -L.halfD * 0.35],
                    [sgn * armOutX, armY, armFrontZ],
                    [sgn * (L.halfW - 0.006 * S), armY - 0.048 * S, armFrontZ + 0.012 * S],
                    [sgn * L.topX, L.apronY, armFrontZ - 0.010 * S]
                ],
                [L.rArmTube, L.rArmTube, L.rArmTube, L.rArmTube * 0.96, L.rArmTube * 1.05],
                16,
                10
            );
            const armTube = markNamedPart(makeMesh(`chair_arm_tube_${tag}`, armTubeGeo, matFrame));
            baseGroup.add(armTube);

            const armPad = markNamedPart(makeMesh(
                `chair_arm_pad_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.018 * S, L.seatD * 0.52, 0.008 * S, 2, L.smoothness)),
                matWood
            ));
            armPad.position.set(sgn * armOutX, armY + 0.012 * S, -0.015 * S);
            baseGroup.add(armPad);

            for (const rz of [-0.075 * S, 0.045 * S]) {
                const rivet = makeMesh(`chair_arm_rivet_${tag}_${rz > 0 ? 'f' : 'b'}`, armRivetGeo, matBrass);
                rivet.position.set(sgn * armOutX, armY + 0.019 * S, rz);
                baseGroup.add(rivet);
            }
        }
        armRivetGeo.dispose();
    }

    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.02 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('custom_bag_hook', animGroup, [L.topX + 0.044 * S, L.apronY - 0.026 * S, 0.04 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(baseGroup, { name: 'col_chair_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backAssembly, { name: 'col_chair_backrest', type: 'box', parentNode: animGroup, layer: 'prop' });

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