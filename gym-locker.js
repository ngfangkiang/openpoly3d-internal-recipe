// Asset: gym_locker | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Multi-bay steel gym locker bank with recessed cavities, articulated doors, louvers, padlocks & interior gear.

export const meta = {
    id: 'gym_locker',
    name: 'Gym Locker',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_locker', 'openable_door', 'surface_placement'],
    sceneTags: ['locker', 'gym', 'fitness', 'cabinet', 'storage', 'steel', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'athletic_navy', options: ['athletic_navy', 'varsity_red', 'industrial_slate', 'mint_retro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bayCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasSlopedTop: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Varsity Double Locker', values: { colorway: 'athletic_navy', accentColor: '', bayCount: 2, hasSlopedTop: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Solo Flat-Top Locker', values: { colorway: 'mint_retro', accentColor: '', bayCount: 1, hasSlopedTop: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Triple Open Bank', values: { colorway: 'varsity_red', accentColor: '', bayCount: 3, hasSlopedTop: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours RFID Lockers', values: { colorway: 'industrial_slate', accentColor: '#00E5FF', bayCount: 2, hasSlopedTop: false, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Retro Triple Flat-Top', values: { colorway: 'mint_retro', accentColor: '#FF9E2C', bayCount: 3, hasSlopedTop: false, openAmount: 0.25, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['gym_weight_bench', 'gym_dumbbell_rack', 'gym_treadmill', 'gym_water_cooler'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['athletic_navy', 'varsity_red', 'industrial_slate', 'mint_retro'], 'athletic_navy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bayCount = clampInt(options.bayCount, 1, 3, 2);
    const hasSlopedTop = options.hasSlopedTop !== undefined ? Boolean(options.hasSlopedTop) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bayCount, hasSlopedTop, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        athletic_navy: { body: '#2B4C7E', interior: '#4A586E', trim: '#252B34', hardware: '#C4CED8', brass: '#D4A24C', cloth: '#E8EEF5', glow: '#00E5FF' },
        varsity_red: { body: '#B83340', interior: '#4C484D', trim: '#272B33', hardware: '#C8D0D8', brass: '#D4A24C', cloth: '#FFF2DC', glow: '#FF9E2C' },
        industrial_slate: { body: '#464E59', interior: '#353B45', trim: '#20242B', hardware: '#B8C4D0', brass: '#D4A24C', cloth: '#4C8B64', glow: '#00E5FF' },
        mint_retro: { body: '#4E9A84', interior: '#5D6E6B', trim: '#2E3739', hardware: '#CFD8DF', brass: '#D4A24C', cloth: '#FFF6E5', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.athletic_navy;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bayW = 0.38 * S;
    const bayGap = 0.008 * S;
    const bayPitch = bayW + bayGap;
    const totalW = bayCount * bayW + (bayCount - 1) * bayGap;

    const L = strictLayout({
        S, bayCount, hasSlopedTop,
        bayW, bayGap, bayPitch, totalW,
        cabD: 0.48 * S,
        footH: 0.032 * S,
        plinthH: 0.11 * S,
        bodyH: 1.70 * S,
        cabTopY: 1.81 * S,
        slopeH: 0.145 * S,
        flatCapH: 0.024 * S,
        wallBorder: 0.024 * S,
        recessD: 0.442 * S,
        doorW: bayW - 0.026 * S,
        doorH: 1.70 * S - 0.028 * S,
        doorThick: 0.022 * S,
        rFoot: 0.024 * S,
        rHinge: 0.008 * S,
        rBottle: 0.036 * S,
        rWeight: 0.044 * S
    });

    const smooth = roleProfile.smoothness || 2.45;

    const matBody = makeMat('mat_locker_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.28, hdrMetalness: 0.56,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matInterior = makeMat('mat_locker_interior', 'primary_surface', {
        color: pal.interior, roughness: 0.58, metalness: 0.20, hdrMetalness: 0.42,
        microKind: 'metal', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_locker_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.54, metalness: 0.36, hdrMetalness: 0.68,
        microKind: 'metal', weathering: 'subtle'
    });
    const matRubber = makeMat('mat_locker_rubber', 'secondary_trim', {
        color: '#23262C', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matHardware = makeMat('mat_locker_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_locker_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCloth = makeMat('mat_locker_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_locker_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.athletic_navy;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_locker_body) matByName.mat_locker_body.color.set(p.body);
        if (matByName.mat_locker_interior) matByName.mat_locker_interior.color.set(p.interior);
        if (matByName.mat_locker_trim) matByName.mat_locker_trim.color.set(p.trim);
        if (matByName.mat_locker_hardware) matByName.mat_locker_hardware.color.set(p.hardware);
        if (matByName.mat_locker_cloth) matByName.mat_locker_cloth.color.set(p.cloth);
        if (matByName.mat_locker_glow) {
            matByName.mat_locker_glow.color.set(g);
            setDayEmissive(matByName.mat_locker_glow, g, 0.22);
            setNightEmissive(matByName.mat_locker_glow, g, 1.55);
        }
    });

    const staticColliderNodes = [];

    const plinthCoreH = L.plinthH - L.footH + 0.014 * S;
    const plinth = markNamedPart(makeMesh(
        'locker_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.totalW - 0.018 * S, plinthCoreH, L.cabD - 0.024 * S, 0.008 * S, 2, smooth)),
        matTrim
    ));
    plinth.position.set(0, L.footH + plinthCoreH * 0.5 - 0.006 * S, 0);
    animGroup.add(plinth);
    staticColliderNodes.push(plinth);

    const toeKick = makeMesh(
        'locker_toe_kick_strip',
        makeRoundedBox(L.totalW - 0.05 * S, 0.036 * S, 0.012 * S, 0.004 * S, 1, 2.5),
        matHardware
    );
    toeKick.position.set(0, L.footH + 0.036 * S, (L.cabD - 0.024 * S) * 0.5 + 0.004 * S);
    animGroup.add(toeKick);

    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot * 0.96, 0.016 * S],
        [L.rFoot * 0.72, L.footH + 0.010 * S], [0, L.footH + 0.010 * S]
    ], 10);
    const footXs = L.bayCount === 3
        ? [-(L.totalW * 0.5 - 0.06 * S), 0, L.totalW * 0.5 - 0.06 * S]
        : [-(L.totalW * 0.5 - 0.055 * S), L.totalW * 0.5 - 0.055 * S];
    for (const [fxIdx, fx] of footXs.entries()) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`locker_foot_${fxIdx}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(fx, 0, sz * (L.cabD * 0.5 - 0.065 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const bottleGeo = makeLatheProfile([
        [0, 0], [L.rBottle, 0], [L.rBottle, 0.14 * S],
        [L.rBottle * 0.52, 0.17 * S], [L.rBottle * 0.52, 0.20 * S], [0, 0.20 * S]
    ], 10);
    const hingeGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rHinge, -0.022 * S], [L.rHinge, 0.022 * S], [0, 0.022 * S]
    ], 8);
    const weightDiscGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rWeight, -0.016 * S], [L.rWeight, 0.016 * S], [0, 0.016 * S]
    ], 10);

    const bodyCenterY = L.plinthH + L.bodyH * 0.5;
    const innerW = L.bayW - L.wallBorder * 2 - 0.008 * S;
    const innerD = L.recessD - 0.024 * S;

    for (let i = 0; i < L.bayCount; i++) {
        const bayX = (i - (L.bayCount - 1) * 0.5) * L.bayPitch;
        const bayTag = L.bayCount === 1 ? 'l' : (i === 0 ? 'l' : (i === L.bayCount - 1 ? 'r' : 'c'));

        const bayBox = markNamedPart(makeMesh(
            `locker_bay_${bayTag}`,
            bakeConvexEdgeHighlight(makeRecessedPanel(L.bayW, L.bodyH, L.cabD, L.wallBorder, L.recessD, 0.008 * S, { upAxis: '+z' })),
            matBody
        ));
        bayBox.position.set(bayX, bodyCenterY, 0);
        animGroup.add(bayBox);
        staticColliderNodes.push(bayBox);

        if (i < L.bayCount - 1) {
            const seamStrip = makeMesh(
                `locker_seam_strip_${i}`,
                makeRoundedBox(L.bayGap + 0.010 * S, L.bodyH - 0.02 * S, L.cabD - 0.036 * S, 0.003 * S, 1, 2.5),
                matTrim
            );
            seamStrip.position.set(bayX + L.bayPitch * 0.5, bodyCenterY, 0);
            animGroup.add(seamStrip);
        }

        const shelfY = L.plinthH + L.bodyH * 0.77;
        const topShelf = makeMesh(
            `locker_shelf_${bayTag}`,
            makeRoundedBox(innerW, 0.018 * S, innerD, 0.004 * S, 1, 2.5),
            matInterior
        );
        topShelf.position.set(bayX, shelfY, -0.012 * S);
        animGroup.add(topShelf);

        const bottomMat = makeMesh(
            `locker_floor_pad_${bayTag}`,
            makeRoundedBox(innerW - 0.012 * S, 0.012 * S, innerD - 0.016 * S, 0.004 * S, 1, 2.5),
            matRubber
        );
        bottomMat.position.set(bayX, L.plinthH + L.wallBorder + 0.006 * S, -0.010 * S);
        animGroup.add(bottomMat);

        const rodY = shelfY - 0.055 * S;
        makeStrutBetween(
            `locker_coat_rod_${bayTag}`,
            [bayX - innerW * 0.48, rodY, -0.02 * S],
            [bayX + innerW * 0.48, rodY, -0.02 * S],
            0.008 * S, matHardware, { parent: animGroup, embed: 0.006 * S }
        );

        for (const hx of [-0.075 * S, 0.075 * S]) {
            const hook = makeMesh(
                `locker_hook_${bayTag}_${hx < 0 ? 'a' : 'b'}`,
                makeRoundedBox(0.014 * S, 0.042 * S, 0.026 * S, 0.005 * S, 1, 2.5),
                matHardware
            );
            hook.position.set(bayX + hx, rodY - 0.06 * S, -L.cabD * 0.5 + 0.046 * S);
            animGroup.add(hook);
        }

        if (i === 0) {
            const bottle = makeMesh(`locker_bottle_${bayTag}`, bottleGeo, matHardware);
            bottle.position.set(bayX + 0.065 * S, shelfY + 0.006 * S, -0.01 * S);
            const towel = makeMesh(
                `locker_towel_${bayTag}`,
                makeRoundedBox(0.14 * S, 0.055 * S, 0.20 * S, 0.018 * S, 2, 2.2),
                matCloth
            );
            towel.position.set(bayX - 0.05 * S, shelfY + 0.034 * S, -0.02 * S);
            towel.rotation.y = 0.06;
            animGroup.add(bottle, towel);
        } else if (i === 1) {
            const dbY = L.plinthH + L.wallBorder + L.rWeight + 0.006 * S;
            makeStrutBetween(
                `locker_dumbbell_bar_${bayTag}`,
                [bayX - 0.095 * S, dbY, 0.01 * S],
                [bayX + 0.095 * S, dbY, 0.01 * S],
                0.013 * S, matHardware, { parent: animGroup, embed: 0.005 * S }
            );
            for (const sx of [-1, 1]) {
                const disc = makeMesh(`locker_dumbbell_wt_${bayTag}_${sx < 0 ? 'a' : 'b'}`, weightDiscGeo, matRubber);
                disc.rotation.z = Math.PI * 0.5;
                disc.position.set(bayX + sx * 0.075 * S, dbY, 0.01 * S);
                animGroup.add(disc);
            }
            const foldedShirt = makeMesh(
                `locker_jersey_${bayTag}`,
                makeRoundedBox(0.19 * S, 0.048 * S, 0.22 * S, 0.016 * S, 2, 2.2),
                matCloth
            );
            foldedShirt.position.set(bayX, shelfY + 0.030 * S, -0.02 * S);
            foldedShirt.rotation.y = -0.05;
            animGroup.add(foldedShirt);
        } else {
            const kbBody = makeMesh(
                `locker_kettlebell_${bayTag}`,
                makeRoundedBox(0.12 * S, 0.12 * S, 0.12 * S, 0.048 * S, 2, 2.2),
                matRubber
            );
            kbBody.position.set(bayX, L.plinthH + L.wallBorder + 0.064 * S, 0.0);
            const kbHandle = makeMesh(
                `locker_kb_handle_${bayTag}`,
                makeRoundedBox(0.105 * S, 0.065 * S, 0.024 * S, 0.010 * S, 2, 2.4),
                matHardware
            );
            kbHandle.position.set(bayX, L.plinthH + L.wallBorder + 0.135 * S, 0.0);
            animGroup.add(kbBody, kbHandle);
        }

        const isRightHinged = (L.bayCount >= 2 && i === L.bayCount - 1);
        const hingeSideSign = isRightHinged ? 1 : -1;
        const hingeX = bayX + hingeSideSign * (L.doorW * 0.5);
        const hingeZ = L.cabD * 0.5 + 0.008 * S;
        const maxOpenRad = (bayTag === 'c' ? 1.55 : 1.75);
        const previewRad = isRightHinged ? (openAmount * maxOpenRad) : (-openAmount * maxOpenRad);
        const doorLimits = isRightHinged ? { y: [0, 110] } : { y: [-110, 0] };

        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${bayTag}_pivot`, animGroup, [hingeX, bodyCenterY, hingeZ], {
            role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: doorLimits, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${bayTag}_offset`, { rot: [0, previewRad, 0] });

        const leafCenterX = -hingeSideSign * (L.doorW * 0.5);
        const doorPanel = markNamedPart(makeMesh(
            `locker_door_panel_${bayTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.008 * S, 2, smooth)),
            matBody
        ));
        doorPanel.position.set(leafCenterX, 0, L.doorThick * 0.5);
        doorOff.add(doorPanel);

        for (const hy of [-L.doorH * 0.36, 0, L.doorH * 0.36]) {
            const knuckle = makeMesh(`locker_hinge_${bayTag}_${hy > 0 ? 't' : (hy < 0 ? 'b' : 'm')}`, hingeGeo, matHardware);
            knuckle.position.set(0, hy, 0);
            doorPivot.add(knuckle);
        }

        const louverW = L.doorW * 0.68;
        for (let lv = 0; lv < 4; lv++) {
            const slatTop = makeMesh(
                `locker_louver_top_${bayTag}_${lv}`,
                makeRoundedBox(louverW, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.5),
                matTrim
            );
            slatTop.position.set(leafCenterX, L.doorH * 0.36 - lv * 0.032 * S, L.doorThick + 0.004 * S);
            slatTop.rotation.x = 0.28;
            doorOff.add(slatTop);
        }
        for (let lv = 0; lv < 3; lv++) {
            const slatBot = makeMesh(
                `locker_louver_bot_${bayTag}_${lv}`,
                makeRoundedBox(louverW, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.5),
                matTrim
            );
            slatBot.position.set(leafCenterX, -L.doorH * 0.36 + lv * 0.032 * S, L.doorThick + 0.004 * S);
            slatBot.rotation.x = 0.28;
            doorOff.add(slatBot);
        }

        const plateW = 0.095 * S;
        const plateH = 0.044 * S;
        const plateMesh = makeMesh(
            `locker_nameplate_${bayTag}`,
            makeRoundedBox(plateW, plateH, 0.008 * S, 0.003 * S, 1, 2.6),
            matHardware
        );
        mountOnBounds(plateMesh, doorPanel, '+z', 0.002 * S, [0, L.doorH * 0.435, 0], doorOff);

        const lockerNum = String(i + 1).padStart(2, '0');
        const numDecalMat = makeCanvasDecal(`mat_decal_num_${bayTag}`, (ctx, w, h) => {
            ctx.fillStyle = '#1E242E';
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = '#C8D4E0';
            ctx.lineWidth = 8;
            ctx.strokeRect(8, 8, w - 16, h - 16);
            ctx.fillStyle = '#F2F6FA';
            ctx.font = 'bold 74px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(lockerNum, w * 0.5, h * 0.54, w * 0.78);
        }, { width: 256, height: 128, roughness: 0.38, metalness: 0.12 });
        mountSurfaceDecal(`locker_num_decal_${bayTag}`, plateMesh, numDecalMat, [plateW * 0.88, plateH * 0.80], {
            face: '+z', surfaceOffset: 0.0045
        });

        const handleX = leafCenterX - hingeSideSign * (L.doorW * 0.33);
        const handleY = 0.04 * S;
        const pocket = makeMesh(
            `locker_handle_pocket_${bayTag}`,
            makeRecessedPanel(0.068 * S, 0.145 * S, 0.016 * S, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' }),
            matTrim
        );
        pocket.position.set(handleX, handleY, L.doorThick + 0.004 * S);
        const latchBar = makeMesh(
            `locker_latch_${bayTag}`,
            makeRoundedBox(0.022 * S, 0.072 * S, 0.022 * S, 0.006 * S, 1, 2.5),
            matHardware
        );
        latchBar.position.set(handleX, handleY + 0.008 * S, L.doorThick + 0.018 * S);

        const ledDot = makeMesh(
            `locker_rfid_led_${bayTag}`,
            makeRoundedBox(0.036 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.5),
            matGlow, false
        );
        ledDot.position.set(handleX, handleY + 0.088 * S, L.doorThick + 0.006 * S);

        const lockBody = makeMesh(
            `locker_padlock_body_${bayTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.046 * S, 0.020 * S, 0.009 * S, 2, 2.4)),
            matBrass
        );
        lockBody.position.set(handleX, handleY - 0.056 * S, L.doorThick + 0.024 * S);
        const lockDial = makeMesh(
            `locker_padlock_dial_${bayTag}`,
            makeRoundedBox(0.024 * S, 0.024 * S, 0.008 * S, 0.009 * S, 1, 2.2),
            matTrim
        );
        lockDial.position.set(handleX, handleY - 0.056 * S, L.doorThick + 0.036 * S);
        const shackle = makeMesh(
            `locker_padlock_shackle_${bayTag}`,
            makeRoundedBox(0.028 * S, 0.028 * S, 0.010 * S, 0.004 * S, 1, 2.4),
            matHardware
        );
        shackle.position.set(handleX, handleY - 0.026 * S, L.doorThick + 0.022 * S);

        doorOff.add(pocket, latchBar, ledDot, lockBody, lockDial, shackle);

        const rearRib = makeMesh(
            `locker_rear_rib_${bayTag}`,
            makeRoundedBox(L.bayW * 0.72, L.bodyH * 0.84, 0.016 * S, 0.005 * S, 1, 2.5),
            matTrim
        );
        rearRib.position.set(bayX, bodyCenterY, -L.cabD * 0.5 - 0.004 * S);
        const rearVent = makeMesh(
            `locker_rear_vent_${bayTag}`,
            makeRoundedBox(L.bayW * 0.54, 0.14 * S, 0.018 * S, 0.005 * S, 1, 2.5),
            matHardware
        );
        rearVent.position.set(bayX, L.plinthH + L.bodyH * 0.80, -L.cabD * 0.5 - 0.009 * S);
        animGroup.add(rearRib, rearVent);

        const slotName = i === 0 ? 'interior_socket' : `slot_${i}`;
        addSocket(slotName, animGroup, [bayX, shelfY + 0.010 * S, 0], [0, 0, 0], {
            accepts: ['pickup', 'prop_small', 'vfx_status']
        });
    }

    bottleGeo.dispose();
    hingeGeo.dispose();
    weightDiscGeo.dispose();

    const rearAnchorRail = makeMesh(
        'locker_rear_wall_rail',
        makeRoundedBox(L.totalW - 0.06 * S, 0.055 * S, 0.022 * S, 0.006 * S, 1, 2.5),
        matHardware
    );
    rearAnchorRail.position.set(0, L.plinthH + L.bodyH * 0.18, -L.cabD * 0.5 - 0.008 * S);
    animGroup.add(rearAnchorRail);

    let topStackY = L.cabTopY;
    if (L.hasSlopedTop) {
        const slopePts = [
            [-L.cabD * 0.5, 0],
            [L.cabD * 0.5, 0],
            [L.cabD * 0.5, 0.026 * S],
            [-L.cabD * 0.5, L.slopeH]
        ];
        const slopeGeo = makeBeveledExtrude(slopePts, L.totalW + 0.012 * S, 0.008 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
        });
        const slopeMesh = markNamedPart(makeMesh('locker_sloped_hood', bakeConvexEdgeHighlight(slopeGeo), matBody));
        slopeMesh.position.set(0, L.cabTopY - 0.006 * S, 0);
        animGroup.add(slopeMesh);
        staticColliderNodes.push(slopeMesh);

        const fascia = makeMesh(
            'locker_top_fascia',
            makeRoundedBox(L.totalW + 0.016 * S, 0.032 * S, 0.018 * S, 0.005 * S, 1, 2.5),
            matTrim
        );
        fascia.position.set(0, L.cabTopY + 0.010 * S, L.cabD * 0.5 + 0.004 * S);
        animGroup.add(fascia);
        topStackY = L.cabTopY + L.slopeH;
    } else {
        const flatCap = markNamedPart(makeMesh(
            'locker_flat_top_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.014 * S, L.flatCapH, L.cabD + 0.014 * S, 0.008 * S, 2, smooth)),
            matTrim
        ));
        flatCap.position.set(0, L.cabTopY + L.flatCapH * 0.5 - 0.004 * S, 0);
        animGroup.add(flatCap);
        staticColliderNodes.push(flatCap);
        topStackY = L.cabTopY + L.flatCapH - 0.004 * S;

        const matRollGeo = makeLatheProfile([
            [0, -0.14 * S], [0.056 * S, -0.14 * S], [0.056 * S, 0.14 * S], [0, 0.14 * S]
        ], 12);
        const yogaMat = makeMesh('locker_top_yoga_mat', matRollGeo, matCloth);
        yogaMat.rotation.x = Math.PI * 0.5;
        yogaMat.rotation.z = 0.08;
        yogaMat.position.set(-L.totalW * 0.24, topStackY + 0.052 * S, 0);
        animGroup.add(yogaMat);
        matRollGeo.dispose();
    }

    addSocket('top_stack', animGroup, [0, topStackY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(staticColliderNodes, { name: 'col_locker_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}