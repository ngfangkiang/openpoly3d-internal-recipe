// Asset: school_locker_bank | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'school_locker_bank',
    name: 'School Locker Bank',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_door', 'school_fixture', 'surface_placement'],
    sceneTags: ['school', 'locker', 'campus', 'hallway', 'storage', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'campus_blue', options: ['campus_blue', 'crimson_varsity', 'sage_retro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lockerColumns: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasSideBulletin: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Campus Blue 3-Bay',
            values: { colorway: 'campus_blue', accentColor: '', lockerColumns: 3, hasSideBulletin: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Sage 2-Bay',
            values: { colorway: 'sage_retro', accentColor: '', lockerColumns: 2, hasSideBulletin: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Varsity 4-Bay Open',
            values: { colorway: 'crimson_varsity', accentColor: '', lockerColumns: 4, hasSideBulletin: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'After-Hours Hallway',
            values: { colorway: 'campus_blue', accentColor: '#FF9E2C', lockerColumns: 3, hasSideBulletin: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Clean Retro 4-Bay',
            values: { colorway: 'sage_retro', accentColor: '#00E5FF', lockerColumns: 4, hasSideBulletin: false, openAmount: 0.6, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['campus_classroom_desk', 'school_trophy_cabinet', 'hallway_water_fountain', 'campus_chalkboard_easel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['campus_blue', 'crimson_varsity', 'sage_retro'], 'campus_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lockerColumns = clampInt(options.lockerColumns, 2, 4, 3);
    const hasSideBulletin = options.hasSideBulletin !== undefined ? Boolean(options.hasSideBulletin) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, lockerColumns, hasSideBulletin, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        campus_blue: { body: '#2F6FD6', inner: '#DCE4EE', frame: '#3A414A', hardware: '#D4A24C', wood: '#9C6B3F', bookA: '#C93B4B', bookB: '#3B8C5A', glow: '#FF9E2C' },
        crimson_varsity: { body: '#B83642', inner: '#E5DFD6', frame: '#2E333B', hardware: '#D4A24C', wood: '#7A4F2B', bookA: '#2F6FD6', bookB: '#D4A24C', glow: '#FFF2A6' },
        sage_retro: { body: '#4D8B6F', inner: '#E6EAE2', frame: '#3E4644', hardware: '#B8C4D0', wood: '#A87948', bookA: '#D48A3B', bookB: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.campus_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bayW = 0.38 * S;
    const bayGap = 0.004 * S;
    const bankInnerW = lockerColumns * bayW + (lockerColumns - 1) * bayGap;
    const sideWallW = 0.026 * S;
    const totalW = bankInnerW + sideWallW * 2;
    const plinthH = 0.12 * S;
    const bodyH = 1.64 * S;
    const crownH = 0.10 * S;
    const totalH = plinthH + bodyH + crownH;
    const bodyD = 0.48 * S;

    const L = strictLayout({
        S,
        lockerColumns,
        bayW,
        bayGap,
        bankInnerW,
        sideWallW,
        totalW,
        plinthH,
        bodyH,
        crownH,
        totalH,
        bodyD,
        bayCenterY: plinthH + bodyH * 0.5,
        frontZ: bodyD * 0.5,
        backZ: -bodyD * 0.5,
        doorW: bayW - 0.022 * S,
        doorH: bodyH - 0.026 * S,
        doorThick: 0.022 * S,
        recessBorder: 0.020 * S,
        recessDepth: bodyD - 0.048 * S,
        rLockBody: 0.022 * S,
        rLampDome: 0.036 * S
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matPrimary = makeMat('mat_locker_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.16, hdrMetalness: 0.35, weathering: 'subtle'
    });
    const matInner = makeMat('mat_locker_inner', 'secondary_trim', {
        color: pal.inner, roughness: 0.56, metalness: 0.10, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_locker_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.52, metalness: 0.24, hdrMetalness: 0.50
    });
    const matHardware = makeMat('mat_locker_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_locker_chrome', 'metal_hardware', {
        color: '#C6D0DC', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matWood = makeMat('mat_bulletin_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matCork = makeMat('mat_bulletin_cork', 'wood_natural', {
        color: '#C49A6C', roughness: 0.88, metalness: 0.0, microKind: 'cork'
    });
    const matBookA = makeMat('mat_book_a', 'cloth_accent', {
        color: pal.bookA, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBookB = makeMat('mat_book_b', 'cloth_accent', {
        color: pal.bookB, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPaper = makeMat('mat_book_pages', 'secondary_trim', {
        color: '#F5EEDB', roughness: 0.86, metalness: 0.0
    });
    const matGlow = makeMat('mat_hall_lamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const bulletinDecalMat = makeCanvasDecal('mat_bulletin_notices', (ctx, w, h) => {
        ctx.fillStyle = '#C49A6C';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#2A3544';
        ctx.fillRect(22, 22, w - 44, 58);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CAMPUS NOTICES', w * 0.5, 61, w - 64);

        const drawNote = (x, y, nw, nh, bg, title, line1, pinColor) => {
            ctx.fillStyle = 'rgba(0,0,0,0.16)';
            ctx.fillRect(x + 5, y + 6, nw, nh);
            ctx.fillStyle = bg;
            ctx.fillRect(x, y, nw, nh);
            ctx.fillStyle = '#2E333B';
            ctx.font = 'bold 20px sans-serif';
            ctx.textAlign = 'left';
            ctx.fillText(title, x + 14, y + 36, nw - 28);
            ctx.fillStyle = '#525964';
            ctx.font = '16px sans-serif';
            ctx.fillText(line1, x + 14, y + 64, nw - 28);
            ctx.fillRect(x + 14, y + 82, nw - 44, 5);
            ctx.fillRect(x + 14, y + 96, nw - 68, 5);
            ctx.fillStyle = pinColor;
            ctx.beginPath();
            ctx.arc(x + nw * 0.5, y + 12, 8, 0, Math.PI * 2);
            ctx.fill();
        };

        drawNote(28, 102, 165, 148, '#FFF6E5', 'CLUB FAIR', 'Fri 3:00 PM', '#C93B4B');
        drawNote(210, 108, 152, 134, '#FFE680', 'LAB PASS', 'Room 204', '#2F6FD6');
        drawNote(34, 272, 180, 160, '#E3F2FD', 'VARSITY CUP', 'Gym Court A', '#3B8C5A');
        drawNote(228, 266, 136, 150, '#FCE4EC', 'LOCKERS', 'Keep Tidy!', '#D4A24C');
    }, { width: 384, height: 460, roughness: 0.82, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.campus_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_locker_body) matByName.mat_locker_body.color.set(p.body);
        if (matByName.mat_locker_inner) matByName.mat_locker_inner.color.set(p.inner);
        if (matByName.mat_locker_frame) matByName.mat_locker_frame.color.set(p.frame);
        if (matByName.mat_locker_hardware) matByName.mat_locker_hardware.color.set(p.hardware);
        if (matByName.mat_bulletin_wood) matByName.mat_bulletin_wood.color.set(p.wood);
        if (matByName.mat_book_a) matByName.mat_book_a.color.set(p.bookA);
        if (matByName.mat_book_b) matByName.mat_book_b.color.set(p.bookB);
        if (matByName.mat_hall_lamp_glow) {
            matByName.mat_hall_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_hall_lamp_glow, g, 0.25);
            setNightEmissive(matByName.mat_hall_lamp_glow, g, 1.55);
        }
    });

    // 1. Plinth & Base Leveling Feet
    const plinth = markNamedPart(makeMesh(
        'locker_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.totalW - 0.016 * S, L.plinthH, L.bodyD - 0.036 * S, 0.012 * S, 2, smooth)),
        matFrame
    ));
    plinth.position.set(0, L.plinthH * 0.5, -0.010 * S);
    animGroup.add(plinth);

    const toeKickStrip = makeMesh(
        'locker_toekick_trim',
        makeRoundedBox(L.totalW - 0.04 * S, 0.026 * S, 0.018 * S, 0.005 * S, 1, 2.5),
        matHardware
    );
    toeKickStrip.position.set(0, 0.022 * S, L.frontZ - 0.028 * S);
    animGroup.add(toeKickStrip);

    // 2. Outer Side Cheek Panels & Stepped Top Crown
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const sidePanel = markNamedPart(makeMesh(
            `locker_side_panel_${sideTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.sideWallW, L.bodyH + 0.016 * S, L.bodyD, 0.009 * S, 2, smooth)),
            matPrimary
        ));
        sidePanel.position.set(sgn * (L.bankInnerW * 0.5 + L.sideWallW * 0.5), L.bayCenterY, 0);
        animGroup.add(sidePanel);
    }

    const crownMain = markNamedPart(makeMesh(
        'locker_top_crown',
        bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.024 * S, L.crownH * 0.62, L.bodyD + 0.024 * S, 0.014 * S, 2, smooth)),
        matPrimary
    ));
    crownMain.position.set(0, L.plinthH + L.bodyH + L.crownH * 0.31, 0);
    animGroup.add(crownMain);

    const crownTray = makeMesh(
        'locker_top_cap_tray',
        makeRecessedPanel(L.totalW - 0.03 * S, L.crownH * 0.44, L.bodyD - 0.03 * S, 0.024 * S, L.crownH * 0.22, 0.008 * S, { upAxis: '+y' }),
        matFrame
    );
    crownTray.position.set(0, L.plinthH + L.bodyH + L.crownH * 0.78, 0);
    animGroup.add(crownTray);

    // Top-down asymmetrical props (tilted textbooks + brass cup)
    const topBook1 = makeMesh('top_textbook_lower', makeRoundedBox(0.24 * S, 0.036 * S, 0.18 * S, 0.007 * S, 2, 2.4), matBookA);
    topBook1.position.set(-L.totalW * 0.28, L.totalH - 0.004 * S + 0.018 * S, -0.02 * S);
    topBook1.rotation.y = 0.14;
    const topBook2 = makeMesh('top_textbook_upper', makeRoundedBox(0.21 * S, 0.030 * S, 0.16 * S, 0.006 * S, 2, 2.4), matBookB);
    topBook2.position.set(-L.totalW * 0.27, L.totalH - 0.004 * S + 0.048 * S, -0.01 * S);
    topBook2.rotation.y = -0.18;
    const cupGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.026 * S, 0.022 * S], [0.016 * S, 0.045 * S], [0.042 * S, 0.105 * S], [0.036 * S, 0.112 * S], [0, 0.100 * S]], 12);
    const topTrophy = makeMesh('top_varsity_cup', cupGeo, matHardware);
    topTrophy.position.set(-L.totalW * 0.08, L.totalH - 0.008 * S, -0.04 * S);
    cupGeo.dispose();
    animGroup.add(topBook1, topBook2, topTrophy);

    // 3. Rear Service Back Panel, Ribs & Wall-Anchor Brackets (Back 3/4 Polish)
    const rearPanel = markNamedPart(makeMesh(
        'locker_rear_service_panel',
        makeRecessedPanel(L.totalW - 0.08 * S, L.bodyH - 0.08 * S, 0.028 * S, 0.035 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }),
        matFrame
    ));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, L.bayCenterY, L.backZ - 0.014 * S);
    animGroup.add(rearPanel);

    const rearConduit = makeMesh(
        'locker_rear_cable_channel',
        makeRoundedBox(L.totalW - 0.16 * S, 0.044 * S, 0.032 * S, 0.008 * S, 1, 2.5),
        matHardware
    );
    rearConduit.position.set(0, L.plinthH + 0.18 * S, L.backZ - 0.022 * S);
    animGroup.add(rearConduit);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rearRib = makeMesh(`locker_rear_rib_${tag}`, makeRoundedBox(0.036 * S, L.bodyH - 0.14 * S, 0.024 * S, 0.006 * S, 1, 2.5), matFrame);
        rearRib.position.set(sgn * (L.totalW * 0.28), L.bayCenterY, L.backZ - 0.020 * S);
        const wallBracket = makeMesh(`locker_wall_bracket_${tag}`, makeRoundedBox(0.072 * S, 0.048 * S, 0.036 * S, 0.008 * S, 1, 2.5), matChrome);
        wallBracket.position.set(sgn * (L.totalW * 0.38), L.plinthH + L.bodyH - 0.10 * S, L.backZ - 0.024 * S);
        animGroup.add(rearRib, wallBracket);
    }

    // 4. Recessed Locker Bays, Interior Shelves/Gear & Doors
    const startBayX = -L.bankInnerW * 0.5 + L.bayW * 0.5;
    const bayCentersX = [];

    const buildDoorAssembly = (bayIdx, hostGroup, doorCenterXLocal, hingeSide) => {
        const bayNum = 101 + bayIdx;
        const doorMesh = markNamedPart(makeMesh(
            `locker_door_${bayIdx + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.009 * S, 2, smooth)),
            matPrimary
        ));
        doorMesh.position.set(doorCenterXLocal, 0, L.doorThick * 0.5);
        hostGroup.add(doorMesh);

        // Upper & lower louver vents
        for (const vIdx of [0, 1, 2]) {
            const topLouver = makeMesh(
                `locker_louver_top_${bayIdx + 1}_${vIdx + 1}`,
                makeRoundedBox(L.doorW * 0.62, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4),
                matFrame
            );
            topLouver.position.set(doorCenterXLocal, L.doorH * 0.34 - vIdx * 0.030 * S, L.doorThick + 0.004 * S);
            topLouver.rotation.x = 0.28;
            const botLouver = makeMesh(
                `locker_louver_bot_${bayIdx + 1}_${vIdx + 1}`,
                makeRoundedBox(L.doorW * 0.62, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4),
                matFrame
            );
            botLouver.position.set(doorCenterXLocal, -L.doorH * 0.34 + vIdx * 0.030 * S, L.doorThick + 0.004 * S);
            botLouver.rotation.x = 0.28;
            hostGroup.add(topLouver, botLouver);
        }

        // Number plate + crisp canvas decal
        const plateFrame = makeMesh(
            `locker_plate_${bayIdx + 1}`,
            makeRoundedBox(0.088 * S, 0.044 * S, 0.010 * S, 0.004 * S, 1, 2.5),
            matHardware
        );
        mountOnBounds(plateFrame, doorMesh, '+z', 0.002 * S, [0, L.doorH * 0.43, 0], hostGroup);
        const numDecalMat = makeCanvasDecal(`mat_locker_num_${bayNum}`, (ctx, w, h) => {
            ctx.fillStyle = '#2A3038';
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = '#D4A24C';
            ctx.lineWidth = 8;
            ctx.strokeRect(8, 8, w - 16, h - 16);
            ctx.fillStyle = '#FFF6E5';
            ctx.font = 'bold 64px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(String(bayNum), w * 0.5, h * 0.52, w - 28);
        }, { width: 192, height: 96, roughness: 0.38, transparent: false });
        mountSurfaceDecal(`locker_num_decal_${bayNum}`, plateFrame, numDecalMat, [0.078 * S, 0.036 * S], {
            face: '+z', surfaceOffset: 0.0035, parent: hostGroup
        });

        // Handle cup, pull & combination padlock on the latch side (opposite hingeSide)
        const latchDir = hingeSide === 'l' ? 1 : -1;
        const latchX = doorCenterXLocal + latchDir * (L.doorW * 0.34);
        const handleCup = makeMesh(
            `locker_handle_cup_${bayIdx + 1}`,
            makeRoundedBox(0.048 * S, 0.135 * S, 0.014 * S, 0.006 * S, 1, 2.5),
            matFrame
        );
        handleCup.position.set(latchX, 0.05 * S, L.doorThick + 0.005 * S);
        const handlePull = makeMesh(
            `locker_handle_pull_${bayIdx + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.088 * S, 0.028 * S, 0.006 * S, 1, 2.5)),
            matChrome
        );
        handlePull.position.set(latchX, 0.05 * S, L.doorThick + 0.020 * S);

        const dialGeo = makeLatheProfile([[0, 0], [L.rLockBody, 0], [L.rLockBody, 0.016 * S], [L.rLockBody * 0.78, 0.022 * S], [0, 0.022 * S]], 12);
        const padlockBody = makeMesh(`locker_padlock_${bayIdx + 1}`, dialGeo, matHardware);
        padlockBody.rotation.x = Math.PI * 0.5;
        padlockBody.position.set(latchX, -0.048 * S, L.doorThick + 0.012 * S);
        dialGeo.dispose();

        hostGroup.add(handleCup, handlePull, padlockBody);

        // Twin barrel hinge knuckles along the hinge edge
        const hingeEdgeX = doorCenterXLocal - latchDir * (L.doorW * 0.49);
        for (const hy of [-L.doorH * 0.32, L.doorH * 0.32]) {
            const knuckle = makeMesh(
                `locker_hinge_${bayIdx + 1}_${hy > 0 ? 'top' : 'bot'}`,
                makeRoundedBox(0.016 * S, 0.056 * S, 0.022 * S, 0.005 * S, 1, 2.4),
                matChrome
            );
            knuckle.position.set(hingeEdgeX, hy, L.doorThick * 0.45);
            hostGroup.add(knuckle);
        }
    };

    for (let i = 0; i < L.lockerColumns; i++) {
        const bx = startBayX + i * (L.bayW + L.bayGap);
        bayCentersX.push(bx);

        // True recessed cabinet bay cavity
        const bayCavity = markNamedPart(makeMesh(
            `locker_bay_${i + 1}`,
            makeRecessedPanel(L.bayW, L.bodyH, L.bodyD, L.recessBorder, L.recessDepth, 0.007 * S, { upAxis: '+z' }),
            matInner
        ));
        bayCavity.position.set(bx, L.bayCenterY, 0);
        animGroup.add(bayCavity);

        // Interior upper shelf & coat hook rail
        const shelfW = L.bayW - L.recessBorder * 2 - 0.012 * S;
        const shelfD = L.recessDepth - 0.04 * S;
        const shelfY = L.plinthH + L.bodyH * 0.72;
        const shelf = makeMesh(
            `locker_shelf_${i + 1}`,
            makeRoundedBox(shelfW, 0.018 * S, shelfD, 0.004 * S, 1, 2.5),
            matFrame
        );
        shelf.position.set(bx, shelfY, -0.01 * S);
        animGroup.add(shelf);

        const hookBarY = shelfY - 0.065 * S;
        makeStrutBetween(
            `locker_hook_bar_${i + 1}`,
            [bx - shelfW * 0.44, hookBarY, -0.04 * S],
            [bx + shelfW * 0.44, hookBarY, -0.04 * S],
            0.007 * S,
            matChrome,
            { parent: animGroup, embed: 0.008 * S }
        );

        // Populate outer openable bays with school books & gym gear
        if (i === 0 || i === L.lockerColumns - 1) {
            const tilt = (rand() - 0.5) * 0.10;
            const shelfBook = makeMesh(`locker_interior_book_${i + 1}`, makeRoundedBox(0.20 * S, 0.038 * S, 0.16 * S, 0.006 * S, 1, 2.4), i === 0 ? matBookA : matBookB);
            shelfBook.position.set(bx, shelfY + 0.028 * S, -0.01 * S);
            shelfBook.rotation.y = tilt;
            const floorBinder = makeMesh(`locker_interior_binder_${i + 1}`, makeRoundedBox(0.22 * S, 0.044 * S, 0.24 * S, 0.007 * S, 1, 2.4), i === 0 ? matBookB : matBookA);
            floorBinder.position.set(bx, L.plinthH + L.recessBorder + 0.022 * S, -0.02 * S);
            floorBinder.rotation.y = -tilt * 1.2;
            const pageStack = makeMesh(`locker_interior_pages_${i + 1}`, makeRoundedBox(0.18 * S, 0.024 * S, 0.20 * S, 0.004 * S, 1, 2.4), matPaper);
            pageStack.position.set(bx, L.plinthH + L.recessBorder + 0.056 * S, -0.02 * S);
            pageStack.rotation.y = tilt * 0.8;
            animGroup.add(shelfBook, floorBinder, pageStack);
        }

        // Articulated left & right hero doors; middle bays remain flush-closed
        if (i === 0) {
            const hingeX = bx - L.doorW * 0.5;
            const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [hingeX, L.bayCenterY, L.frontZ + 0.004 * S], {
                role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
                limitsDeg: { y: [-92, 0] }, defaultOpenRatio: openAmount
            }));
            const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.38, 0] });
            buildDoorAssembly(i, doorLOff, L.doorW * 0.5, 'l');
        } else if (i === L.lockerColumns - 1) {
            const hingeX = bx + L.doorW * 0.5;
            const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [hingeX, L.bayCenterY, L.frontZ + 0.004 * S], {
                role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
                limitsDeg: { y: [0, 92] }, defaultOpenRatio: openAmount
            }));
            const doorROff = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, openAmount * 1.08, 0] });
            buildDoorAssembly(i, doorROff, -L.doorW * 0.5, 'r');
        } else {
            const staticDoorGroup = makeOffsetGroup(animGroup, `locker_door_static_${i + 1}`, { pos: [bx, L.bayCenterY, L.frontZ + 0.004 * S] });
            buildDoorAssembly(i, staticDoorGroup, 0, 'l');
        }
    }

    // 5. Optional Side Bulletin Board & Hallway Bell Indicator Lamp (+X side, clear of door sweep)
    if (hasSideBulletin) {
        const sideX = L.totalW * 0.5;
        const boardW = 0.032 * S;
        const boardH = 0.64 * S;
        const boardD = 0.36 * S;
        const boardY = L.plinthH + L.bodyH * 0.58;
        const boardZ = -0.02 * S;

        const boardFrame = markNamedPart(makeMesh(
            'side_bulletin_frame',
            makeRecessedPanel(boardW, boardH, boardD, 0.026 * S, 0.016 * S, 0.006 * S, { upAxis: '+x' }),
            matWood
        ));
        boardFrame.position.set(sideX + boardW * 0.5 - 0.006 * S, boardY, boardZ);
        animGroup.add(boardFrame);

        const corkBacking = makeMesh(
            'side_bulletin_cork',
            makeRoundedBox(0.010 * S, boardH - 0.056 * S, boardD - 0.056 * S, 0.003 * S, 1, 2.5),
            matCork
        );
        corkBacking.position.set(sideX + 0.012 * S, boardY, boardZ);
        animGroup.add(corkBacking);

        mountSurfaceDecal('side_bulletin_decal', corkBacking, bulletinDecalMat, [boardD - 0.068 * S, boardH - 0.068 * S], {
            face: '+x', surfaceOffset: 0.004, parent: animGroup
        });

        // Hallway indicator sconce lamp above bulletin board
        const lampY = boardY + boardH * 0.5 + 0.11 * S;
        const lampMount = markNamedPart(makeMesh(
            'hallway_lamp_mount',
            makeRoundedBox(0.028 * S, 0.088 * S, 0.088 * S, 0.008 * S, 2, 2.5),
            matFrame
        ));
        lampMount.position.set(sideX + 0.010 * S, lampY, boardZ);
        const lampRing = makeMesh(
            'hallway_lamp_bezel',
            makeRoundedBox(0.020 * S, 0.094 * S, 0.094 * S, 0.010 * S, 2, 2.5),
            matHardware
        );
        lampRing.position.set(sideX + 0.024 * S, lampY, boardZ);
        const domeGeo = new THREE.SphereGeometry(L.rLampDome, 12, 8);
        const lampDome = makeMesh('hallway_lamp_dome', domeGeo, matGlow, false);
        lampDome.scale.set(0.65, 1.0, 1.0);
        lampDome.position.set(sideX + 0.036 * S, lampY, boardZ);
        domeGeo.dispose();
        animGroup.add(lampMount, lampRing, lampDome);
    }

    // 6. Standard Sockets & Colliders
    const firstBayX = bayCentersX[0];
    const lastBayX = bayCentersX[bayCentersX.length - 1];
    addSocket('interior_socket', animGroup, [firstBayX, L.plinthH + L.recessBorder + 0.01 * S, 0], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('slot_1', animGroup, [firstBayX, L.plinthH + L.bodyH * 0.72 + 0.012 * S, 0], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'tome']
    });
    addSocket('slot_2', animGroup, [lastBayX, L.plinthH + L.bodyH * 0.72 + 0.012 * S, 0], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'tome']
    });
    addSocket('top_stack', animGroup, [L.totalW * 0.18, L.totalH, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('wall_mount', animGroup, [0, L.bayCenterY, L.backZ], [0, Math.PI, 0], {
        accepts: ['prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_locker_bank_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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