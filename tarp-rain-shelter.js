// Asset: tarp_rain_shelter | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Vinyl-chibi cozy A-frame tarp rain shelter with taut guy-lines, timber poles, camp gear & night lantern.

export const meta = {
    id: 'tarp_rain_shelter',
    name: 'Tarp Rain Shelter',
    pack: 'camping_outdoor',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.75,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['placeable_floor', 'camping_shelter', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['camping', 'outdoor', 'shelter', 'tarp', 'rain', 'survival', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    socketDescriptions: {
        interior_socket: 'Center of under-tarp groundsheet for resting gear, packs, or camp beds',
        top_stack: 'Front ridgepole overhang hook for hanging lanterns or camp accessories',
        slot_1: 'Right-side shelter alcove for a camp stool, stove, or supply pack'
    },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'ranger_olive',
            options: ['ranger_olive', 'canyon_ochre', 'alpine_cobalt']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        shelterWidth: {
            type: 'number',
            group: 'proportion',
            default: 2.30,
            min: 1.80,
            max: 2.80,
            step: 0.10
        },
        hasCampGear: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.80,
            max: 1.25,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Ranger Olive Shelter',
            values: { colorway: 'ranger_olive', accentColor: '', shelterWidth: 2.30, hasCampGear: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Trail Tarp',
            values: { colorway: 'ranger_olive', accentColor: '', shelterWidth: 1.80, hasCampGear: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Canyon Basecamp',
            values: { colorway: 'canyon_ochre', accentColor: '', shelterWidth: 2.80, hasCampGear: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Lantern Lit Rain Camp',
            values: { colorway: 'alpine_cobalt', accentColor: '#FF9E2C', shelterWidth: 2.40, hasCampGear: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Bare Bivouac',
            values: { colorway: 'canyon_ochre', accentColor: '#FF9E2C', shelterWidth: 2.60, hasCampGear: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'camp_lantern_stand',
        'campfire_stone_ring',
        'canvas_field_backpack',
        'folding_camp_stool'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeFlaredRoof, evalFlaredRoofY,
        makeSmoothBlob, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_olive', 'canyon_ochre', 'alpine_cobalt'], 'ranger_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shelterWidth = clamp(options.shelterWidth, 1.80, 2.80, 2.30);
    const hasCampGear = options.hasCampGear !== undefined ? Boolean(options.hasCampGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, shelterWidth, hasCampGear, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        ranger_olive: {
            tarp: '#3B6E4C',
            trim: '#284A34',
            wood: '#8C5D34',
            matCloth: '#C94B3B',
            blanket: '#E6D4B8',
            sheet: '#46505A',
            glow: '#FF9E2C'
        },
        canyon_ochre: {
            tarp: '#C97A36',
            trim: '#7D451D',
            wood: '#7A4E2A',
            matCloth: '#3B7568',
            blanket: '#F2E5CF',
            sheet: '#524A44',
            glow: '#FFAE38'
        },
        alpine_cobalt: {
            tarp: '#2F5E9E',
            trim: '#1E3C66',
            wood: '#94663C',
            matCloth: '#D98A36',
            blanket: '#EDE8DF',
            sheet: '#3E4652',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tarpW = shelterWidth * S;
    const tarpD = 2.35 * S;
    const padH = 0.065 * S;
    const eaveBaseY = padH + 0.56 * S;
    const tarpPitchH = 1.18 * S;
    const tarpThick = 0.048 * S;
    const tarpSag = 0.095 * S;
    const ridgeY = eaveBaseY + tarpPitchH;
    const padW = tarpW + 0.88 * S;
    const padD = tarpD + 0.78 * S;

    const L = strictLayout({
        S,
        padW,
        padH,
        padD,
        sheetW: Math.min(tarpW * 0.76, tarpW - 0.36 * S),
        sheetD: tarpD * 0.80,
        tarpW,
        tarpD,
        tarpPitchH,
        tarpThick,
        tarpSag,
        eaveBaseY,
        ridgeY,
        poleZ: tarpD * 0.44,
        ridgeLen: tarpD + 0.34 * S,
        rPole: 0.044 * S,
        rRidge: 0.038 * S,
        rRope: 0.011 * S,
        rStake: 0.019 * S,
        rLog: 0.056 * S,
        rStool: 0.20 * S,
        hasCampGear: hasCampGear ? 1 : 0
    });

    const matGround = makeMat('mat_shelter_ground', 'stone_mineral', {
        color: '#6E5E4B', roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matMoss = makeMat('mat_shelter_moss', 'primary_surface', {
        color: '#56A846', roughness: 0.86, metalness: 0.02
    });
    const matSheet = makeMat('mat_shelter_sheet', 'cloth_accent', {
        color: pal.sheet, roughness: 0.78, metalness: 0.03, microKind: 'cloth'
    });
    const matTarp = makeMat('mat_shelter_tarp', 'primary_surface', {
        color: pal.tarp, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_shelter_trim', 'cloth_accent', {
        color: pal.trim, roughness: 0.78, metalness: 0.02, microKind: 'cloth'
    });
    const matWood = makeMat('mat_shelter_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matBark = makeMat('mat_shelter_bark', 'wood_natural', {
        color: '#5E3D22', roughness: 0.84, metalness: 0.02, microKind: 'bark'
    });
    const matRope = makeMat('mat_shelter_rope', 'cloth_accent', {
        color: '#D8C39A', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
    });
    const matBrass = makeMat('mat_shelter_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_shelter_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matSleepingPad = makeMat('mat_shelter_sleep_pad', 'cloth_accent', {
        color: pal.matCloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBlanket = makeMat('mat_shelter_blanket', 'cloth_accent', {
        color: pal.blanket, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_shelter_leather', 'secondary_trim', {
        color: '#5A3A22', roughness: 0.68, metalness: 0.04, microKind: 'leather'
    });
    const matGlass = makeMat('mat_shelter_lantern_glass', 'glass_clear', {
        color: '#CBEAF8', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.48, depthWrite: false
    });
    const matFlame = makeMat('mat_shelter_lantern_flame', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shelter_tarp) matByName.mat_shelter_tarp.color.set(p.tarp);
        if (matByName.mat_shelter_trim) matByName.mat_shelter_trim.color.set(p.trim);
        if (matByName.mat_shelter_wood) matByName.mat_shelter_wood.color.set(p.wood);
        if (matByName.mat_shelter_sheet) matByName.mat_shelter_sheet.color.set(p.sheet);
        if (matByName.mat_shelter_sleep_pad) matByName.mat_shelter_sleep_pad.color.set(p.matCloth);
        if (matByName.mat_shelter_blanket) matByName.mat_shelter_blanket.color.set(p.blanket);
        if (matByName.mat_shelter_lantern_flame) {
            matByName.mat_shelter_lantern_flame.color.set(gHex);
            setDayEmissive(matByName.mat_shelter_lantern_flame, gHex, 0.24);
            setNightEmissive(matByName.mat_shelter_lantern_flame, gHex, 1.65);
        }
    });

    const groundPad = markNamedPart(makeMesh(
        'shelter_ground_pad',
        makeRoundedBox(L.padW, L.padH, L.padD, 0.032 * S, 2, 2.35),
        matGround
    ));
    groundPad.position.set(0, L.padH * 0.5, 0);
    animGroup.add(groundPad);

    const mossGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.35, scaleY: 0.48, scaleZ: 1.15, seed: 11 });
    for (const [mi, mx, mz] of [
        [1, -L.padW * 0.36, -L.padD * 0.34],
        [2, L.padW * 0.35, -L.padD * 0.30]
    ]) {
        const moss = makeMesh(`shelter_moss_${mi}`, mossGeo, matMoss);
        moss.position.set(mx, L.padH + 0.04 * S, mz);
        moss.rotation.y = rand() * Math.PI * 2;
        animGroup.add(moss);
    }
    mossGeo.dispose();

    const groundSheet = markNamedPart(makeMesh(
        'shelter_groundsheet',
        makeRoundedBox(L.sheetW, 0.026 * S, L.sheetD, 0.010 * S, 2, 2.5),
        matSheet
    ));
    groundSheet.position.set(0, L.padH + 0.008 * S, 0);
    animGroup.add(groundSheet);

    const sheetGrommetGeo = new THREE.TorusGeometry(0.022 * S, 0.007 * S, 6, 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const sg = makeMesh(`sheet_grommet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, sheetGrommetGeo, matBrass);
            sg.rotation.x = Math.PI * 0.5;
            sg.position.set(sx * (L.sheetW * 0.5 - 0.055 * S), L.padH + 0.020 * S, sz * (L.sheetD * 0.5 - 0.055 * S));
            animGroup.add(sg);
        }
    }
    sheetGrommetGeo.dispose();

    const poleH = L.ridgeY - L.padH + 0.04 * S;
    const poleGeo = makeLatheProfile([
        [0, 0],
        [L.rPole * 0.82, 0.02 * S],
        [L.rPole * 1.08, poleH * 0.16],
        [L.rPole * 0.96, poleH * 0.55],
        [L.rPole * 0.88, poleH * 0.94],
        [L.rPole * 0.65, poleH],
        [0, poleH]
    ], 12);
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPole * 1.06, 0],
        [L.rPole * 1.04, 0.085 * S],
        [L.rPole * 0.92, 0.095 * S],
        [0, 0.095 * S]
    ], 12));
    const lashingGeo = new THREE.TorusGeometry(L.rPole * 1.24, 0.015 * S, 6, 12);

    for (const [tag, pz] of [['front', L.poleZ], ['rear', -L.poleZ]]) {
        const pole = markNamedPart(makeMesh(`shelter_pole_${tag}`, poleGeo, matWood));
        pole.position.set(0, L.padH - 0.015 * S, pz);
        animGroup.add(pole);

        const ferrule = makeMesh(`pole_ferrule_${tag}`, ferruleGeo, matBrass);
        ferrule.position.set(0, L.ridgeY - 0.065 * S, pz);
        animGroup.add(ferrule);

        const lash = makeMesh(`pole_lashing_${tag}`, lashingGeo, matRope);
        lash.position.set(0, L.ridgeY - 0.015 * S, pz);
        lash.rotation.x = Math.PI * 0.25;
        animGroup.add(lash);
    }
    poleGeo.dispose();
    ferruleGeo.dispose();
    lashingGeo.dispose();

    const ridgeGeo = makeLatheProfile([
        [0, -L.ridgeLen * 0.5],
        [L.rRidge * 0.85, -L.ridgeLen * 0.5 + 0.02 * S],
        [L.rRidge * 1.02, -L.ridgeLen * 0.30],
        [L.rRidge * 0.98, L.ridgeLen * 0.30],
        [L.rRidge * 0.85, L.ridgeLen * 0.5 - 0.02 * S],
        [0, L.ridgeLen * 0.5]
    ], 12);
    const ridgePole = markNamedPart(makeMesh('shelter_ridgepole', ridgeGeo, matWood));
    ridgePole.rotation.x = Math.PI * 0.5;
    ridgePole.position.set(0, L.ridgeY - 0.012 * S, 0);
    animGroup.add(ridgePole);
    ridgeGeo.dispose();

    const tarpMesh = markNamedPart(makeMesh(
        'shelter_tarp_canopy',
        makeFlaredRoof(L.tarpW, L.tarpPitchH, L.tarpD, L.tarpThick, L.tarpSag, { ridgeAxis: 'z' }),
        matTarp
    ));
    tarpMesh.position.set(0, L.eaveBaseY, 0);
    animGroup.add(tarpMesh);

    const ridgeSeam = makeMesh(
        'tarp_ridge_seam',
        makeRoundedBox(0.14 * S, 0.044 * S, L.tarpD + 0.025 * S, 0.014 * S, 2, 2.4),
        matTrim
    );
    ridgeSeam.position.set(0, L.ridgeY + L.tarpThick * 0.34, 0);
    animGroup.add(ridgeSeam);

    const tagBoard = markNamedPart(makeMesh(
        'shelter_camp_tag',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.032 * S, 0.010 * S, 2, 2.5)),
        matWood
    ));
    tagBoard.position.set(0, L.padH + 1.24 * S, L.poleZ + L.rPole + 0.008 * S);
    animGroup.add(tagBoard);

    const matCampBadge = makeCanvasDecal('mat_shelter_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#3E2A18';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#56A846';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.22, h * 0.64);
        ctx2d.lineTo(w * 0.50, h * 0.24);
        ctx2d.lineTo(w * 0.78, h * 0.64);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CAMP 04', w * 0.50, h * 0.84, w - 36);
    }, { width: 256, height: 170, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('shelter_badge_decal', tagBoard, matCampBadge, [0.20 * S, 0.13 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const eaveGrommetGeo = new THREE.TorusGeometry(0.026 * S, 0.008 * S, 6, 10);
    const tensionerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.018 * S, 0.048 * S, 0.005 * S, 1, 2.6));
    const maxStakeX = L.padW * 0.5 - 0.12 * S;
    const maxStakeZ = L.padD * 0.5 - 0.12 * S;

    const tieOuts = [
        ['fl', 1, 1], ['ml', 1, 0], ['bl', 1, -1],
        ['fr', -1, 1], ['mr', -1, 0], ['br', -1, -1]
    ];
    for (const [tKey, sx, sz] of tieOuts) {
        const ex = sx * (L.tarpW * 0.5 - 0.035 * S);
        const ez = sz * (L.tarpD * 0.5 - 0.06 * S);
        const ey = L.eaveBaseY + evalFlaredRoofY(ex, ez, L.tarpW, L.tarpPitchH, L.tarpD, L.tarpSag, 'z') + 0.012 * S;

        const grom = makeMesh(`tarp_grommet_${tKey}`, eaveGrommetGeo, matBrass);
        grom.position.set(ex, ey, ez);
        grom.rotation.set(Math.PI * 0.5, 0, sx * 0.58);
        animGroup.add(grom);

        const gx = Math.max(-maxStakeX, Math.min(maxStakeX, sx * (L.tarpW * 0.5 + 0.28 * S)));
        const gz = Math.max(-maxStakeZ, Math.min(maxStakeZ, sz * (L.tarpD * 0.5 + 0.08 * S)));
        const stakeTopY = L.padH + 0.14 * S;
        const stakeTopX = gx + sx * 0.045 * S;
        const stakeTopZ = gz + sz * 0.025 * S;

        makeStrutBetween(
            `tent_stake_${tKey}`,
            [gx, 0.015 * S, gz],
            [stakeTopX, stakeTopY, stakeTopZ],
            [L.rStake * 0.72, L.rStake],
            matIron,
            { parent: animGroup, embed: 0.01 * S, radialSeg: 8 }
        );
        makeStrutBetween(
            `guy_line_${tKey}`,
            [ex, ey, ez],
            [stakeTopX - sx * 0.012 * S, stakeTopY - 0.03 * S, stakeTopZ],
            L.rRope,
            matRope,
            { parent: animGroup, embed: 0.018 * S, radialSeg: 6 }
        );

        const tens = makeMesh(`guy_tensioner_${tKey}`, tensionerGeo, matBrass);
        tens.position.set(
            ex + (stakeTopX - ex) * 0.58,
            ey + (stakeTopY - 0.03 * S - ey) * 0.58,
            ez + (stakeTopZ - ez) * 0.58
        );
        tens.rotation.set(0, sz * sx * 0.25, sx * 0.82);
        animGroup.add(tens);
    }
    eaveGrommetGeo.dispose();
    tensionerGeo.dispose();

    const rearStakeZ = -maxStakeZ;
    makeStrutBetween(
        'tent_stake_rear_ridge',
        [0, 0.015 * S, rearStakeZ],
        [0, L.padH + 0.15 * S, rearStakeZ - 0.04 * S],
        [L.rStake * 0.72, L.rStake],
        matIron,
        { parent: animGroup, embed: 0.01 * S, radialSeg: 8 }
    );
    makeStrutBetween(
        'guy_line_rear_ridge',
        [0, L.ridgeY - 0.01 * S, -L.ridgeLen * 0.5 + 0.03 * S],
        [0, L.padH + 0.12 * S, rearStakeZ - 0.03 * S],
        L.rRope,
        matRope,
        { parent: animGroup, embed: 0.018 * S, radialSeg: 6 }
    );

    if (hasCampGear) {
        const matX = -Math.min(0.36 * S, L.sheetW * 0.24);
        const sleepMat = markNamedPart(makeMesh(
            'camp_sleeping_mat',
            makeRoundedBox(0.72 * S, 0.072 * S, 1.42 * S, 0.026 * S, 2, 2.3),
            matSleepingPad
        ));
        sleepMat.position.set(matX, L.padH + 0.050 * S, -0.04 * S);
        sleepMat.rotation.y = 0.045;
        animGroup.add(sleepMat);

        const pillowGeo = makeLatheProfile([
            [0, -0.32 * S],
            [0.095 * S, -0.30 * S],
            [0.105 * S, -0.15 * S],
            [0.105 * S, 0.15 * S],
            [0.095 * S, 0.30 * S],
            [0, 0.32 * S]
        ], 12);
        const bedroll = markNamedPart(makeMesh('camp_bedroll_pillow', pillowGeo, matBlanket));
        bedroll.rotation.set(0, 0.045, Math.PI * 0.5);
        bedroll.position.set(matX, L.padH + 0.175 * S, -0.52 * S);
        animGroup.add(bedroll);
        pillowGeo.dispose();

        const strapGeo = new THREE.TorusGeometry(0.108 * S, 0.011 * S, 6, 12);
        for (const [si, dx] of [[1, -0.16 * S], [2, 0.16 * S]]) {
            const strap = makeMesh(`bedroll_strap_${si}`, strapGeo, matLeather);
            strap.rotation.y = Math.PI * 0.5 + 0.045;
            strap.position.set(matX + dx, L.padH + 0.175 * S, -0.52 * S);
            animGroup.add(strap);
        }
        strapGeo.dispose();

        const stoolX = Math.min(0.46 * S, L.sheetW * 0.28);
        const stoolH = 0.34 * S;
        const stoolGeo = makeLatheProfile([
            [0, 0],
            [L.rStool * 1.12, 0.015 * S],
            [L.rStool * 0.98, stoolH * 0.45],
            [L.rStool * 1.03, stoolH * 0.94],
            [L.rStool * 0.92, stoolH],
            [0, stoolH]
        ], 14);
        const logStool = markNamedPart(makeMesh('camp_log_stool', stoolGeo, matBark));
        logStool.position.set(stoolX, L.padH + 0.010 * S, 0.30 * S);
        animGroup.add(logStool);
        stoolGeo.dispose();

        const stoolTop = makeMesh(
            'camp_log_stool_cap',
            makeLatheProfile([[0, 0], [L.rStool * 0.86, 0], [L.rStool * 0.84, 0.016 * S], [0, 0.016 * S]], 12),
            matWood
        );
        stoolTop.position.set(stoolX, L.padH + stoolH + 0.002 * S, 0.30 * S);
        animGroup.add(stoolTop);

        const woodX = stoolX;
        const woodZ = -0.36 * S;
        const logLen = 0.44 * S;
        const logGeo = makeLatheProfile([
            [0, -logLen * 0.5],
            [L.rLog * 0.92, -logLen * 0.46],
            [L.rLog, 0],
            [L.rLog * 0.92, logLen * 0.46],
            [0, logLen * 0.5]
        ], 10);
        const yRow1 = L.padH + 0.018 * S + L.rLog;
        const yRow2 = yRow1 + L.rLog * Math.sqrt(3) * 0.96;
        for (const [li, lx, ly] of [
            [1, woodX - L.rLog * 1.02, yRow1],
            [2, woodX + L.rLog * 1.02, yRow1],
            [3, woodX, yRow2]
        ]) {
            const logM = makeMesh(`camp_firewood_${li}`, logGeo, matBark);
            logM.rotation.x = Math.PI * 0.5;
            logM.position.set(lx, ly, woodZ);
            animGroup.add(logM);
        }
        logGeo.dispose();

        const bundlePts = [];
        for (let k = 0; k < 12; k++) {
            const ang = (k / 12) * Math.PI * 2;
            bundlePts.push([
                woodX + Math.cos(ang) * (L.rLog * 2.12),
                yRow1 + L.rLog * 0.48 + Math.sin(ang) * (L.rLog * 1.68),
                woodZ
            ]);
        }
        const bundleStrap = makeMesh(
            'camp_firewood_strap',
            makeTaperedTube(bundlePts, 0.012 * S, 24, 6, { closed: true, profile: 'strap', aspect: 1.8 }),
            matRope
        );
        animGroup.add(bundleStrap);

        const lanternZ = L.poleZ + 0.16 * S;
        const lanternTopY = L.ridgeY - 0.19 * S;
        makeStrutBetween(
            'lantern_hang_hook',
            [0, L.ridgeY - 0.015 * S, lanternZ],
            [0, lanternTopY + 0.01 * S, lanternZ],
            0.010 * S,
            matIron,
            { parent: animGroup, embed: 0.016 * S, radialSeg: 6 }
        );

        const lanternCap = markNamedPart(makeMesh(
            'camp_lantern_cap',
            bakeConvexEdgeHighlight(makeLatheProfile([
                [0, 0.08 * S],
                [0.036 * S, 0.072 * S],
                [0.088 * S, 0.025 * S],
                [0.105 * S, 0],
                [0, 0]
            ], 14)),
            matBrass
        ));
        lanternCap.position.set(0, lanternTopY - 0.075 * S, lanternZ);
        animGroup.add(lanternCap);

        const lanternBaseY = lanternTopY - 0.295 * S;
        const lanternBase = markNamedPart(makeMesh(
            'camp_lantern_base',
            bakeConvexEdgeHighlight(makeLatheProfile([
                [0, 0],
                [0.088 * S, 0.008 * S],
                [0.102 * S, 0.045 * S],
                [0.084 * S, 0.082 * S],
                [0, 0.082 * S]
            ], 14)),
            matBrass
        ));
        lanternBase.position.set(0, lanternBaseY, lanternZ);
        animGroup.add(lanternBase);

        const lanternGlass = makeMesh(
            'camp_lantern_glass',
            makeLatheProfile([
                [0, 0],
                [0.068 * S, 0.005 * S],
                [0.078 * S, 0.075 * S],
                [0.066 * S, 0.145 * S],
                [0, 0.150 * S]
            ], 14),
            matGlass,
            false
        );
        lanternGlass.position.set(0, lanternBaseY + 0.075 * S, lanternZ);
        animGroup.add(lanternGlass);

        const lanternFlame = markNamedPart(makeMesh(
            'camp_lantern_flame',
            makeLatheProfile([
                [0, 0],
                [0.028 * S, 0.024 * S],
                [0.024 * S, 0.062 * S],
                [0.008 * S, 0.095 * S],
                [0, 0.105 * S]
            ], 10),
            matFlame,
            false
        ));
        lanternFlame.position.set(0, lanternBaseY + 0.095 * S, lanternZ);
        animGroup.add(lanternFlame);

        for (let gIdx = 0; gIdx < 3; gIdx++) {
            const ang = (gIdx / 3) * Math.PI * 2 + Math.PI / 6;
            const gx = Math.cos(ang) * 0.088 * S;
            const gz = lanternZ + Math.sin(ang) * 0.088 * S;
            makeStrutBetween(
                `lantern_guard_${gIdx + 1}`,
                [gx, lanternBaseY + 0.068 * S, gz],
                [gx, lanternTopY - 0.068 * S, gz],
                0.007 * S,
                matBrass,
                { parent: animGroup, embed: 0.012 * S, radialSeg: 6 }
            );
        }
    }

    addSocket('interior_socket', animGroup, [0, L.padH + 0.025 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'character_rider']
    });
    addSocket('top_stack', animGroup, [0, L.ridgeY - 0.05 * S, L.poleZ + 0.16 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('slot_1', animGroup, [Math.min(0.46 * S, L.sheetW * 0.28), L.padH + 0.025 * S, 0.30 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'tool']
    });

    addAutoCollider(animGroup, {
        name: 'col_tarp_shelter_main',
        type: 'box',
        parentNode: animGroup,
        layer: 'prop'
    });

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