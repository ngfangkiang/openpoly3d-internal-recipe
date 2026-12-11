// Asset: kitchen_sink | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'kitchen_sink',
    name: 'Artisan Kitchen Sink',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['kitchen_fixture', 'openable_cabinet', 'swivel_faucet', 'surface_placement'],
    sceneTags: ['kitchen', 'sink', 'cabinet', 'furniture', 'interior', 'wood', 'ceramic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak_ceramic', options: ['warm_oak_ceramic', 'sage_farmhouse', 'midnight_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.24, min: 0.96, max: 1.56, step: 0.12 },
        hasBacksplashShelf: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warm Oak Farmhouse', values: { colorway: 'warm_oak_ceramic', accentColor: '', widthSpan: 1.24, hasBacksplashShelf: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sage Sink', values: { colorway: 'sage_farmhouse', accentColor: '', widthSpan: 0.96, hasBacksplashShelf: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Open Slate', values: { colorway: 'midnight_slate', accentColor: '', widthSpan: 1.56, hasBacksplashShelf: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Task Glow', values: { colorway: 'warm_oak_ceramic', accentColor: '#FF9E2C', widthSpan: 1.24, hasBacksplashShelf: true, openAmount: 0.35, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Counter Island', values: { colorway: 'sage_farmhouse', accentColor: '#00E5FF', widthSpan: 1.36, hasBacksplashShelf: false, openAmount: 0.20, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['kitchen_island_prep', 'retro_fridge_cabinet', 'wooden_dining_table', 'kitchen_range_stove'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak_ceramic', 'sage_farmhouse', 'midnight_slate'], 'warm_oak_ceramic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.96, 1.56, 1.24);
    const hasBacksplashShelf = options.hasBacksplashShelf !== undefined ? Boolean(options.hasBacksplashShelf) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasBacksplashShelf, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_oak_ceramic: {
            wood: '#9C6B3F', woodDark: '#6E4726', counter: '#EAE2D6', basin: '#F6F4EE',
            hardware: '#D4A24C', steel: '#B8C4D0', pipe: '#4C5562', ceramic: '#4B8673',
            sponge: '#F2C14E', tile: '#F5EFE6', grout: '#D5CBBF', leaf: '#4E9A47', glow: '#FF9E2C'
        },
        sage_farmhouse: {
            wood: '#6F8B74', woodDark: '#4D6652', counter: '#D9BC94', basin: '#FBF9F4',
            hardware: '#C99848', steel: '#C2CDD8', pipe: '#49525E', ceramic: '#D67B5A',
            sponge: '#F4C95D', tile: '#EEF2EC', grout: '#C4CFC0', leaf: '#3B8C5A', glow: '#FFF0A8'
        },
        midnight_slate: {
            wood: '#3E4652', woodDark: '#2A303A', counter: '#CFD6DE', basin: '#B8C4D0',
            hardware: '#C8D2DC', steel: '#9AA8B6', pipe: '#3A414A', ceramic: '#C93B4B',
            sponge: '#48A9A6', tile: '#485260', grout: '#2E3540', leaf: '#56A846', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak_ceramic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = roleProfile.smoothness || 2.45;
    const cabW = widthSpan * S;
    const cabD = 0.62 * S;
    const counterH = 0.84 * S;
    const topThick = 0.048 * S;
    const plinthH = 0.10 * S;
    const cabH = counterH - topThick - plinthH;
    const topOverX = 0.022 * S;
    const topOverZ = 0.022 * S;
    const topW = cabW + topOverX * 2;
    const topD = cabD + topOverZ * 2;
    const basinW = clamp(widthSpan * 0.44, 0.44, 0.62, 0.54) * S;
    const basinD = 0.42 * S;
    const basinDepth = 0.21 * S;
    const basinX = -cabW * 0.16;
    const basinZ = 0.025 * S;
    const doorGap = 0.012 * S;
    const doorBorderX = 0.045 * S;
    const doorW = (cabW - doorBorderX * 2 - doorGap) * 0.5;
    const doorH = cabH - 0.048 * S;
    const doorThick = 0.024 * S;
    const backsplashH = 0.44 * S;
    const backsplashD = 0.036 * S;
    const shelfW = cabW * 0.86;
    const shelfD = 0.16 * S;
    const shelfThick = 0.028 * S;
    const shelfY = counterH + backsplashH * 0.72;

    const L = strictLayout({
        S, smooth, cabW, cabD, counterH, topThick, plinthH, cabH,
        topOverX, topOverZ, topW, topD,
        basinW, basinD, basinDepth, basinX, basinZ,
        doorGap, doorBorderX, doorW, doorH, doorThick,
        backsplashH, backsplashD, shelfW, shelfD, shelfThick, shelfY,
        shelfTopY: shelfY + shelfThick * 0.5,
        shelfZ: -topD * 0.5 + backsplashD + shelfD * 0.5 - 0.008 * S,
        drainCenterX: (basinX + basinW * 0.5 + topW * 0.5) * 0.5,
        faucetZ: basinZ - basinD * 0.5 - 0.055 * S,
        openAngleRad: openAmount * (Math.PI * 0.52),
        faucetSwivelRad: (openAmount - 0.2) * 0.35,
        leverTiltRad: openAmount * 0.42,
        hasBacksplashShelf
    });

    const matWood = makeMat('mat_sink_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, aoMode: 'warm'
    });
    const matWoodDark = makeMat('mat_sink_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, aoMode: 'warm'
    });
    const matCounter = makeMat('mat_sink_counter', 'stone_mineral', {
        color: pal.counter, roughness: 0.44, metalness: 0.04
    });
    const matBasin = makeMat('mat_sink_basin', 'primary_surface', {
        color: pal.basin, roughness: colorway === 'midnight_slate' ? 0.24 : 0.18,
        metalness: colorway === 'midnight_slate' ? 0.54 : 0.08,
        hdrMetalness: colorway === 'midnight_slate' ? 0.88 : 0.12
    });
    const matHardware = makeMat('mat_sink_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_sink_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matPipe = makeMat('mat_sink_pipe', 'secondary_trim', {
        color: pal.pipe, roughness: 0.54, metalness: 0.32, hdrMetalness: 0.65
    });
    const matCeramic = makeMat('mat_sink_ceramic', 'cloth_accent', {
        color: pal.ceramic, roughness: 0.34, metalness: 0.04
    });
    const matSponge = makeMat('mat_sink_sponge', 'cloth_accent', {
        color: pal.sponge, roughness: 0.88, metalness: 0.0, microKind: 'cork'
    });
    const matLeaf = makeMat('mat_sink_leaf', 'organic_skin', {
        color: pal.leaf, roughness: 0.68, metalness: 0.0
    });
    const matGlass = makeMat('mat_sink_glass', 'glass_clear', {
        color: '#DDF2FA', roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_sink_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matTileDecal = makeCanvasDecal('mat_sink_tile_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.grout;
        ctx.fillRect(0, 0, w, h);
        const rows = 5;
        const cols = 8;
        const rowH = h / rows;
        const colW = w / cols;
        const pad = 4;
        for (let r = 0; r < rows; r++) {
            const offset = (r % 2) * (colW * 0.5);
            for (let c = -1; c <= cols; c++) {
                const tx = c * colW + offset + pad;
                const ty = r * rowH + pad;
                const tw = colW - pad * 2;
                const th = rowH - pad * 2;
                const grad = ctx.createLinearGradient(tx, ty, tx, ty + th);
                grad.addColorStop(0, '#FFFFFF');
                grad.addColorStop(0.22, pal.tile);
                grad.addColorStop(1, pal.tile);
                ctx.fillStyle = grad;
                ctx.fillRect(tx, ty, tw, th);
                ctx.strokeStyle = 'rgba(0,0,0,0.08)';
                ctx.lineWidth = 2;
                ctx.strokeRect(tx + 1, ty + 1, tw - 2, th - 2);
            }
        }
    }, { width: 512, height: 256, roughness: 0.26, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak_ceramic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sink_wood) matByName.mat_sink_wood.color.set(p.wood);
        if (matByName.mat_sink_wood_dark) matByName.mat_sink_wood_dark.color.set(p.woodDark);
        if (matByName.mat_sink_counter) matByName.mat_sink_counter.color.set(p.counter);
        if (matByName.mat_sink_basin) matByName.mat_sink_basin.color.set(p.basin);
        if (matByName.mat_sink_hardware) matByName.mat_sink_hardware.color.set(p.hardware);
        if (matByName.mat_sink_steel) matByName.mat_sink_steel.color.set(p.steel);
        if (matByName.mat_sink_ceramic) matByName.mat_sink_ceramic.color.set(p.ceramic);
        if (matByName.mat_sink_sponge) matByName.mat_sink_sponge.color.set(p.sponge);
        if (matByName.mat_sink_glow) {
            matByName.mat_sink_glow.color.set(g);
            setDayEmissive(matByName.mat_sink_glow, g, 0.20);
            setNightEmissive(matByName.mat_sink_glow, g, 1.55);
        }
    });

    const cabinetGroup = makeGroup('sink_cabinet_group');
    animGroup.add(cabinetGroup);

    // 1. Toe-kick plinth & leveling feet
    const plinthD = L.cabD - 0.06 * S;
    const plinth = markNamedPart(makeMesh('sink_plinth', makeRoundedBox(L.cabW - 0.03 * S, L.plinthH, plinthD, 0.008 * S, 2, L.smooth), matWoodDark));
    plinth.position.set(0, L.plinthH * 0.5 + 0.006 * S, -0.025 * S);
    cabinetGroup.add(plinth);

    const footGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.024 * S, 0.016 * S], [0.018 * S, 0.028 * S], [0, 0.028 * S]], lodSeg(10, 6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`sink_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matPipe);
            foot.position.set(sx * (L.cabW * 0.5 - 0.07 * S), 0, -0.025 * S + sz * (plinthD * 0.5 - 0.05 * S));
            cabinetGroup.add(foot);
        }
    }
    footGeo.dispose();

    // 2. Recessed main under-sink cabinet shell (+Z cavity for openable doors)
    const cabCenterY = L.plinthH + L.cabH * 0.5;
    const cabShell = markNamedPart(makeMesh('sink_cabinet_body',
        makeRecessedPanel(L.cabW, L.cabH, L.cabD, 0.040 * S, L.cabD - 0.048 * S, 0.010 * S, { face: '+z' }),
        matWood
    ));
    cabShell.position.set(0, cabCenterY, 0);
    cabinetGroup.add(cabShell);

    // Side decorative wainscoting panels (inset proud by 8mm)
    for (const sgn of [-1, 1]) {
        const sidePanel = makeMesh(`sink_side_panel_${sgn > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(0.018 * S, L.cabH - 0.10 * S, L.cabD - 0.10 * S, 0.032 * S, 0.010 * S, 0.004 * S, { face: sgn > 0 ? '+x' : '-x' }),
            matWood
        );
        sidePanel.position.set(sgn * (L.cabW * 0.5 + 0.005 * S), cabCenterY, 0);
        cabinetGroup.add(sidePanel);
    }

    // Back 3/4 service panel, cleat rail & plumbing stub-outs (-Z face)
    const rearPanel = markNamedPart(makeMesh('sink_rear_service_panel',
        makeRecessedPanel(L.cabW - 0.14 * S, L.cabH - 0.14 * S, 0.022 * S, 0.032 * S, 0.012 * S, 0.005 * S, { face: '-z' }),
        matWoodDark
    ));
    rearPanel.position.set(0, cabCenterY, -L.cabD * 0.5 - 0.006 * S);
    const rearCleat = makeMesh('sink_rear_cleat', makeRoundedBox(L.cabW - 0.08 * S, 0.055 * S, 0.022 * S, 0.006 * S, 1, 2.5), matWood);
    rearCleat.position.set(0, L.plinthH + L.cabH - 0.06 * S, -L.cabD * 0.5 - 0.012 * S);
    cabinetGroup.add(rearPanel, rearCleat);

    const stubGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.010 * S], [0.016 * S, 0.014 * S], [0.016 * S, 0.034 * S], [0, 0.034 * S]], lodSeg(10, 6));
    for (const [tag, dx, dy, mat] of [['drain', L.basinX, 0.34 * S, matPipe], ['hot', L.basinX + 0.11 * S, 0.42 * S, matHardware], ['cold', L.basinX - 0.11 * S, 0.42 * S, matSteel]]) {
        const stub = makeMesh(`sink_rear_stub_${tag}`, stubGeo, mat);
        stub.rotation.x = -Math.PI * 0.5;
        stub.position.set(dx, L.plinthH + dy, -L.cabD * 0.5 - 0.004 * S);
        cabinetGroup.add(stub);
    }
    stubGeo.dispose();

    // 3. Under-sink interior plumbing (P-trap, supply lines, interior shelf & cleaner bottle)
    const drainTopY = L.counterH - L.basinDepth + 0.01 * S;
    const pTrapPts = [
        [L.basinX, drainTopY, L.basinZ],
        [L.basinX, L.plinthH + 0.30 * S, L.basinZ],
        [L.basinX, L.plinthH + 0.22 * S, L.basinZ - 0.05 * S],
        [L.basinX, L.plinthH + 0.28 * S, L.basinZ - 0.12 * S],
        [L.basinX, L.plinthH + 0.34 * S, -L.cabD * 0.5 + 0.03 * S]
    ];
    const pTrapMesh = markNamedPart(makeMesh('sink_plumbing_ptrap',
        makeTaperedTube(pTrapPts, 0.022 * S, lodSeg(16, 10), lodSeg(10, 6)),
        matPipe
    ));
    cabinetGroup.add(pTrapMesh);

    const supplyTopY = L.counterH - L.topThick;
    makeStrutBetween('sink_supply_hot', [L.basinX + 0.06 * S, supplyTopY, L.faucetZ], [L.basinX + 0.11 * S, L.plinthH + 0.42 * S, -L.cabD * 0.5 + 0.04 * S], 0.009 * S, matHardware, { parent: cabinetGroup });
    makeStrutBetween('sink_supply_cold', [L.basinX - 0.06 * S, supplyTopY, L.faucetZ], [L.basinX - 0.11 * S, L.plinthH + 0.42 * S, -L.cabD * 0.5 + 0.04 * S], 0.009 * S, matSteel, { parent: cabinetGroup });

    const innerShelf = makeMesh('sink_interior_shelf', makeRoundedBox(L.cabW - 0.11 * S, 0.022 * S, L.cabD * 0.42, 0.005 * S, 1, 2.5), matWoodDark);
    innerShelf.position.set(0, L.plinthH + 0.052 * S, 0.04 * S);
    const cleanerBottleGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.042 * S, 0.11 * S], [0.022 * S, 0.16 * S], [0.016 * S, 0.19 * S], [0, 0.19 * S]], lodSeg(10, 6));
    const cleanerBottle = makeMesh('sink_interior_cleaner', cleanerBottleGeo, matCeramic);
    cleanerBottle.position.set(L.cabW * 0.24, L.plinthH + 0.060 * S, 0.06 * S);
    cabinetGroup.add(innerShelf, cleanerBottle);
    cleanerBottleGeo.dispose();

    // 4. Openable double cabinet doors (door_l_pivot on +X, door_r_pivot on -X)
    const doorCenterY = cabCenterY;
    const doorHingeZ = L.cabD * 0.5 + 0.004 * S;
    const hingeGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.008 * S, 0.042 * S], [0, 0.042 * S]], 8);

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeX = sgn * (L.cabW * 0.5 - L.doorBorderX);
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, cabinetGroup, [hingeX, doorCenterY, doorHingeZ], {
            role: 'cabinet_door', kind: 'rigid_pivot', axes: ['y'],
            limitsDeg: { y: sgn > 0 ? [0, 110] : [-110, 0] }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, {
            rot: [0, sgn * L.openAngleRad, 0]
        });

        const doorPanel = markNamedPart(makeMesh(`sink_door_${tag}`,
            bakeConvexEdgeHighlight(makeRecessedPanel(L.doorW, L.doorH, L.doorThick, 0.048 * S, 0.012 * S, 0.006 * S, { face: '+z' })),
            matWood
        ));
        doorPanel.position.set(-sgn * (L.doorW * 0.5), 0, L.doorThick * 0.5);

        const handleX = -sgn * (L.doorW - 0.048 * S);
        const handleY = L.doorH * 0.22;
        const handleBar = makeMesh(`sink_door_pull_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.13 * S, 0.016 * S, 0.005 * S, 1, 2.5)), matHardware);
        handleBar.position.set(handleX, handleY, L.doorThick + 0.024 * S);
        doorOff.add(doorPanel, handleBar);

        for (const hy of [-0.042 * S, 0.042 * S]) {
            makeStrutBetween(`sink_pull_post_${tag}_${hy > 0 ? 't' : 'b'}`,
                [handleX, handleY + hy, L.doorThick - 0.004 * S],
                [handleX, handleY + hy, L.doorThick + 0.022 * S],
                0.006 * S, matHardware, { parent: doorOff }
            );
        }
        for (const bh of [-L.doorH * 0.34, L.doorH * 0.34]) {
            const barrel = makeMesh(`sink_hinge_${tag}_${bh > 0 ? 't' : 'b'}`, hingeGeo, matHardware);
            barrel.position.set(0, bh - 0.021 * S, 0.004 * S);
            doorOff.add(barrel);
        }
    }
    hingeGeo.dispose();

    // 5. Countertop surround with real open basin cutout + recessed sink basin
    const topY = L.counterH - L.topThick * 0.5;
    const basinLeft = L.basinX - L.basinW * 0.5;
    const basinRight = L.basinX + L.basinW * 0.5;
    const basinBack = L.basinZ - L.basinD * 0.5;
    const basinFront = L.basinZ + L.basinD * 0.5;

    const leftDeckW = basinLeft - (-L.topW * 0.5) + 0.012 * S;
    const rightDeckW = L.topW * 0.5 - basinRight + 0.012 * S;
    const rearRailD = basinBack - (-L.topD * 0.5) + 0.012 * S;
    const frontRailD = L.topD * 0.5 - basinFront + 0.012 * S;

    const deckL = makeMesh('sink_counter_left', makeRoundedBox(leftDeckW, L.topThick, L.topD, 0.010 * S, 2, L.smooth), matCounter);
    deckL.position.set(-L.topW * 0.5 + leftDeckW * 0.5, topY, 0);
    const deckR = markNamedPart(makeMesh('sink_counter_right', makeRoundedBox(rightDeckW, L.topThick, L.topD, 0.010 * S, 2, L.smooth), matCounter));
    deckR.position.set(L.topW * 0.5 - rightDeckW * 0.5, topY, 0);
    const railRear = makeMesh('sink_counter_rear', makeRoundedBox(L.basinW + 0.024 * S, L.topThick - 0.004 * S, rearRailD, 0.008 * S, 2, L.smooth), matCounter);
    railRear.position.set(L.basinX, topY, -L.topD * 0.5 + rearRailD * 0.5);
    const railFront = makeMesh('sink_counter_front', makeRoundedBox(L.basinW + 0.024 * S, L.topThick - 0.004 * S, frontRailD, 0.008 * S, 2, L.smooth), matCounter);
    railFront.position.set(L.basinX, topY, L.topD * 0.5 - frontRailD * 0.5);
    cabinetGroup.add(deckL, deckR, railRear, railFront);

    const basinMesh = markNamedPart(makeMesh('sink_basin_tub',
        makeRecessedPanel(L.basinW + 0.032 * S, L.basinDepth, L.basinD + 0.032 * S, 0.026 * S, L.basinDepth - 0.026 * S, 0.010 * S, { upAxis: '+y' }),
        matBasin
    ));
    basinMesh.position.set(L.basinX, L.counterH - L.basinDepth * 0.5 + 0.010 * S, L.basinZ);
    cabinetGroup.add(basinMesh);

    // Chrome drain strainer + overflow plate inside basin
    const strainerGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.046 * S, 0.009 * S], [0.030 * S, 0.011 * S], [0, 0.008 * S]], lodSeg(12, 8));
    const strainer = makeMesh('sink_drain_strainer', strainerGeo, matSteel);
    strainer.position.set(L.basinX, L.counterH - L.basinDepth + 0.034 * S, L.basinZ);
    const overflowCap = makeMesh('sink_overflow_cap', makeRoundedBox(0.052 * S, 0.016 * S, 0.010 * S, 0.004 * S, 1, 2.5), matSteel);
    overflowCap.position.set(L.basinX, L.counterH - 0.055 * S, basinBack + 0.018 * S);
    cabinetGroup.add(strainer, overflowCap);
    strainerGeo.dispose();

    // 6. Articulated gooseneck faucet (faucet_pivot + lever_pivot)
    const escutcheon = makeMesh('sink_faucet_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.014 * S, 0.068 * S, 0.006 * S, 2, 2.5)), matHardware);
    escutcheon.position.set(L.basinX, L.counterH + 0.007 * S, L.faucetZ);
    const faucetColGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.024 * S, 0.04 * S], [0.020 * S, 0.09 * S], [0, 0.09 * S]], lodSeg(12, 8));
    const faucetCol = makeMesh('sink_faucet_column', faucetColGeo, matHardware);
    faucetCol.position.set(L.basinX, L.counterH + 0.010 * S, L.faucetZ);
    const tempRingGeo = makeLatheProfile([[0, 0], [0.0245 * S, 0], [0.0245 * S, 0.010 * S], [0, 0.010 * S]], lodSeg(12, 8));
    const tempRing = makeMesh('sink_faucet_glow_ring', tempRingGeo, matGlow, false);
    tempRing.position.set(L.basinX, L.counterH + 0.048 * S, L.faucetZ);
    cabinetGroup.add(escutcheon, faucetCol, tempRing);
    faucetColGeo.dispose();
    tempRingGeo.dispose();

    const faucetPivot = markNamedPart(mountPivotAtLocal('faucet_pivot', cabinetGroup, [L.basinX, L.counterH + 0.088 * S, L.faucetZ], {
        role: 'swivel_spout', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [-65, 65] }, defaultOpenRatio: openAmount
    }));
    const faucetOff = makeOffsetGroup(faucetPivot, 'faucet_swivel_offset', { rot: [0, L.faucetSwivelRad, 0] });
    const spoutPts = [
        [0, -0.01 * S, 0],
        [0, 0.14 * S, 0],
        [0, 0.25 * S, 0.05 * S],
        [0, 0.26 * S, 0.14 * S],
        [0, 0.18 * S, 0.19 * S],
        [0, 0.13 * S, 0.195 * S]
    ];
    const spoutMesh = markNamedPart(makeMesh('sink_faucet_spout',
        makeTaperedTube(spoutPts, [0.015 * S, 0.014 * S, 0.013 * S, 0.013 * S, 0.013 * S, 0.015 * S], lodSeg(18, 10), lodSeg(10, 6)),
        matHardware
    ));
    const aeratorGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.017 * S, 0.022 * S], [0, 0.022 * S]], lodSeg(10, 6));
    const aerator = makeMesh('sink_faucet_aerator', aeratorGeo, matSteel);
    aerator.position.set(0, 0.112 * S, 0.195 * S);
    faucetOff.add(spoutMesh, aerator);
    aeratorGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', cabinetGroup, [L.basinX + 0.026 * S, L.counterH + 0.062 * S, L.faucetZ], {
        role: 'faucet_lever', kind: 'rigid_pivot', axes: ['x', 'z'],
        limitsDeg: { x: [-25, 25], z: [0, 35] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_tilt_offset', { rot: [0, 0, -L.leverTiltRad] });
    const leverArm = makeMesh('sink_faucet_lever', bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.5)), matHardware);
    leverArm.position.set(0.032 * S, 0, 0);
    leverOff.add(leverArm);

    // 7. Countertop asymmetric storytelling props (soap dispenser, sponge caddy, drainboard & drying plates)
    const soapX = L.basinX - L.basinW * 0.42;
    const soapZ = L.faucetZ + 0.015 * S;
    const soapGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.036 * S, 0.06 * S], [0.032 * S, 0.11 * S], [0.014 * S, 0.13 * S], [0, 0.13 * S]], lodSeg(12, 8));
    const soapBottle = makeMesh('sink_soap_bottle', soapGeo, matCeramic);
    soapBottle.position.set(soapX, L.counterH, soapZ);
    const soapPump = makeMesh('sink_soap_pump', makeRoundedBox(0.016 * S, 0.028 * S, 0.048 * S, 0.005 * S, 1, 2.5), matHardware);
    soapPump.position.set(soapX, L.counterH + 0.142 * S, soapZ + 0.014 * S);
    cabinetGroup.add(soapBottle, soapPump);
    soapGeo.dispose();

    const spongeX = L.drainCenterX - 0.09 * S;
    const spongeTray = makeMesh('sink_sponge_tray', makeRoundedBox(0.11 * S, 0.014 * S, 0.082 * S, 0.005 * S, 1, 2.5), matSteel);
    spongeTray.position.set(spongeX, L.counterH + 0.007 * S, L.faucetZ + 0.02 * S);
    const sponge = makeMesh('sink_sponge', makeRoundedBox(0.088 * S, 0.028 * S, 0.058 * S, 0.008 * S, 2, 2.2), matSponge);
    sponge.position.set(spongeX, L.counterH + 0.026 * S, L.faucetZ + 0.02 * S);
    sponge.rotation.y = 0.08;
    cabinetGroup.add(spongeTray, sponge);

    // Drainboard tray + 2 leaning drying ceramic plates on right deck
    const drainW = Math.max(0.22 * S, rightDeckW - 0.08 * S);
    const drainD = 0.34 * S;
    const drainMat = markNamedPart(makeMesh('sink_drainboard_tray',
        makeRecessedPanel(drainW, 0.016 * S, drainD, 0.014 * S, 0.008 * S, 0.004 * S, { upAxis: '+y' }),
        matSteel
    ));
    drainMat.position.set(L.drainCenterX, L.counterH + 0.008 * S, L.basinZ + 0.04 * S);
    cabinetGroup.add(drainMat);

    const plateGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.095 * S, 0.014 * S], [0.086 * S, 0.018 * S], [0.058 * S, 0.006 * S], [0, 0.006 * S]], lodSeg(14, 8));
    for (let i = 0; i < 2; i++) {
        const plate = makeMesh(`sink_drying_plate_${i + 1}`, plateGeo, i === 0 ? matBasin : matCeramic);
        plate.position.set(L.drainCenterX - 0.035 * S + i * 0.055 * S, L.counterH + 0.098 * S, L.basinZ + 0.04 * S);
        plate.rotation.set(0.04 * (i === 0 ? 1 : -1), 0.08, Math.PI * 0.44);
        cabinetGroup.add(plate);
    }
    plateGeo.dispose();

    // 8. Optional tiled backsplash, floating spice shelf, LED bar & herbs (hasBacksplashShelf)
    let backsplashGroup = null;
    if (L.hasBacksplashShelf) {
        backsplashGroup = makeGroup('sink_backsplash_group');
        animGroup.add(backsplashGroup);

        const bsWall = markNamedPart(makeMesh('sink_backsplash_wall',
            makeRoundedBox(L.topW, L.backsplashH, L.backsplashD, 0.008 * S, 2, L.smooth),
            matCounter
        ));
        bsWall.position.set(0, L.counterH + L.backsplashH * 0.5 - 0.006 * S, -L.topD * 0.5 + L.backsplashD * 0.5);
        backsplashGroup.add(bsWall);

        mountSurfaceDecal('sink_backsplash_tiles', bsWall, matTileDecal, [L.topW - 0.024 * S, L.backsplashH - 0.024 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: backsplashGroup
        });

        const shelfMesh = markNamedPart(makeMesh('sink_upper_shelf',
            bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, L.shelfThick, L.shelfD, 0.008 * S, 2, L.smooth)),
            matWood
        ));
        shelfMesh.position.set(0, L.shelfY, L.shelfZ);
        backsplashGroup.add(shelfMesh);

        for (const sgn of [-1, 1]) {
            const bx = sgn * (L.shelfW * 0.36);
            makeStrutBetween(`sink_shelf_bracket_${sgn > 0 ? 'l' : 'r'}`,
                [bx, L.shelfY - 0.09 * S, -L.topD * 0.5 + L.backsplashD - 0.006 * S],
                [bx, L.shelfY - L.shelfThick * 0.4, L.shelfZ + L.shelfD * 0.30],
                0.009 * S, matHardware, { parent: backsplashGroup }
            );
        }

        // Localized under-shelf LED bar (<= 10% accent emissive rule)
        const ledBar = makeMesh('sink_undershelf_led', makeRoundedBox(L.shelfW * 0.62, 0.012 * S, 0.020 * S, 0.004 * S, 1, 2.5), matGlow, false);
        ledBar.position.set(0, L.shelfY - L.shelfThick * 0.5 - 0.005 * S, L.shelfZ - 0.02 * S);
        backsplashGroup.add(ledBar);

        // Shelf props: ceramic mug, twin glass spice jars with cork lids, potted herb
        const mugGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.039 * S, 0.088 * S], [0.032 * S, 0.088 * S], [0.030 * S, 0.010 * S], [0, 0.010 * S]], lodSeg(12, 8));
        const mug = makeMesh('sink_shelf_mug', mugGeo, matCeramic);
        mug.position.set(-L.shelfW * 0.34, L.shelfTopY, L.shelfZ + 0.01 * S);
        backsplashGroup.add(mug);
        mugGeo.dispose();

        const jarGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.028 * S, 0.072 * S], [0.020 * S, 0.086 * S], [0, 0.086 * S]], lodSeg(10, 6));
        const corkGeo = makeLatheProfile([[0, 0], [0.019 * S, 0], [0.022 * S, 0.020 * S], [0, 0.020 * S]], lodSeg(10, 6));
        for (let j = 0; j < 2; j++) {
            const jx = -0.04 * S + j * 0.082 * S;
            const jar = makeMesh(`sink_spice_jar_${j + 1}`, jarGeo, matGlass);
            jar.position.set(jx, L.shelfTopY, L.shelfZ);
            const cork = makeMesh(`sink_spice_cork_${j + 1}`, corkGeo, matSponge);
            cork.position.set(jx, L.shelfTopY + 0.078 * S, L.shelfZ);
            backsplashGroup.add(jar, cork);
        }
        jarGeo.dispose();
        corkGeo.dispose();

        const herbX = L.shelfW * 0.32;
        const potGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.046 * S, 0.078 * S], [0.038 * S, 0.078 * S], [0, 0.068 * S]], lodSeg(12, 8));
        const pot = makeMesh('sink_herb_pot', potGeo, matWoodDark);
        pot.position.set(herbX, L.shelfTopY, L.shelfZ);
        const foliage = makeMesh('sink_herb_foliage', makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.2, scaleY: 0.85, seed: 17 }), matLeaf);
        foliage.position.set(herbX, L.shelfTopY + 0.105 * S, L.shelfZ);
        backsplashGroup.add(pot, foliage);
        potGeo.dispose();
    }

    // 9. Standard sockets & analytical colliders
    addSocket('tabletop_center', animGroup, [L.drainCenterX, L.counterH, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.plinthH + 0.07 * S, 0.04 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.hasBacksplashShelf ? L.shelfTopY : L.counterH, L.hasBacksplashShelf ? L.shelfZ : -0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('pipe_port_rear', animGroup, [L.basinX, L.plinthH + 0.34 * S, -L.cabD * 0.5], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider(cabinetGroup, { name: 'col_sink_cabinet', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (backsplashGroup) {
        addAutoCollider(backsplashGroup, { name: 'col_sink_backsplash', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}