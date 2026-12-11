// Asset: campus_metal_locker | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Modular 1-to-3 bay vinyl-chibi school/gym steel locker with recessed cavities, hinged doors, louvers, padlock & smart-lock LED.
// Rig: hinge_mechanism (door_l_pivot / door_r_pivot outward +Z swing) | Align: bottom-only.

export const meta = {
    id: 'campus_metal_locker',
    name: 'Campus Metal Locker',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.75, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_locker', 'openable_door', 'surface_placement'],
    sceneTags: ['locker', 'school', 'campus', 'gym', 'cabinet', 'furniture', 'storage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'campus_cobalt', options: ['campus_cobalt', 'varsity_crimson', 'gym_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lockerUnits: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        hasSlopedTop: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Twin Campus Cobalt', values: { colorway: 'campus_cobalt', accentColor: '', lockerUnits: 2, hasSlopedTop: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Single Flat-Top Gym', values: { colorway: 'gym_slate', accentColor: '', lockerUnits: 1, hasSlopedTop: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Triple Varsity Open', values: { colorway: 'varsity_crimson', accentColor: '', lockerUnits: 3, hasSlopedTop: true, openAmount: 0.7, nightMode: false, scale: 1.05 } },
        night_or_state: { label: 'After-Hours Smart Lock', values: { colorway: 'campus_cobalt', accentColor: '#00E5FF', lockerUnits: 2, hasSlopedTop: true, openAmount: 0.4, nightMode: true, scale: 0.95 } },
        alt_silhouette: { label: 'Flat-Top Varsity Stack', values: { colorway: 'varsity_crimson', accentColor: '#FF9E2C', lockerUnits: 2, hasSlopedTop: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['campus_study_desk', 'locker_room_bench', 'varsity_gym_bag', 'school_hallway_clock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['campus_cobalt', 'varsity_crimson', 'gym_slate'], 'campus_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lockerUnits = clampInt(options.lockerUnits, 1, 3, 2);
    const hasSlopedTop = options.hasSlopedTop !== undefined ? Boolean(options.hasSlopedTop) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, lockerUnits, hasSlopedTop, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        campus_cobalt: { body: '#2F6FD6', interior: '#C6D0DC', plinth: '#2E333B', chrome: '#B8C4D0', brass: '#D4A24C', cloth: '#C93B4B', book2: '#3B8C5A', glow: '#00E5FF' },
        varsity_crimson: { body: '#C93B4B', interior: '#D6D2CA', plinth: '#2A2D34', chrome: '#C0CCD8', brass: '#E0AE52', cloth: '#2F6FD6', book2: '#D4A24C', glow: '#FF9E2C' },
        gym_slate: { body: '#525964', interior: '#BFC7D0', plinth: '#252930', chrome: '#BCC8D4', brass: '#D4A24C', cloth: '#3B8C5A', book2: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.campus_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const unitW = 0.42 * S;
    const totalW = unitW * lockerUnits;
    const plinthH = 0.12 * S;
    const bodyH = 1.66 * S;
    const bodyD = 0.48 * S;
    const wallT = 0.028 * S;
    const capH = hasSlopedTop ? 0.14 * S : 0.036 * S;

    const L = strictLayout({
        S, lockerUnits, unitW, totalW, plinthH, bodyH, bodyD, wallT, capH,
        bodyTopY: plinthH + bodyH,
        totalTopY: plinthH + bodyH + capH,
        doorW: unitW - 0.018 * S,
        doorH: bodyH - 0.024 * S,
        doorT: 0.022 * S,
        recessD: bodyD - 0.036 * S,
        rHinge: 0.0085 * S,
        rRod: 0.009 * S,
        rShackle: 0.0045 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matBody = makeMat('mat_locker_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.24, hdrMetalness: 0.42,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matInterior = makeMat('mat_locker_interior', 'secondary_trim', {
        color: pal.interior, roughness: 0.72, metalness: 0.12
    });
    const matPlinth = makeMat('mat_locker_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matChrome = makeMat('mat_locker_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_locker_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCloth = makeMat('mat_locker_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBook2 = makeMat('mat_locker_book2', 'cloth_accent', {
        color: pal.book2, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPaper = makeMat('mat_locker_paper', 'secondary_trim', {
        color: '#FFF6E5', roughness: 0.88, metalness: 0.0
    });
    const matGlow = makeMat('mat_locker_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.campus_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_locker_body) matByName.mat_locker_body.color.set(p.body);
        if (matByName.mat_locker_interior) matByName.mat_locker_interior.color.set(p.interior);
        if (matByName.mat_locker_plinth) matByName.mat_locker_plinth.color.set(p.plinth);
        if (matByName.mat_locker_chrome) matByName.mat_locker_chrome.color.set(p.chrome);
        if (matByName.mat_locker_brass) matByName.mat_locker_brass.color.set(p.brass);
        if (matByName.mat_locker_cloth) matByName.mat_locker_cloth.color.set(p.cloth);
        if (matByName.mat_locker_book2) matByName.mat_locker_book2.color.set(p.book2);
        if (matByName.mat_locker_led) {
            matByName.mat_locker_led.color.set(g);
            setDayEmissive(matByName.mat_locker_led, g, 0.25);
            setNightEmissive(matByName.mat_locker_led, g, 1.55);
        }
    });

    // Plinth kickplate & 4 corner leveling feet
    const footH = 0.022 * S;
    const plinthBodyH = L.plinthH - footH + 0.010 * S;
    const plinthMesh = markNamedPart(makeMesh(
        'locker_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.totalW - 0.012 * S, plinthBodyH, L.bodyD - 0.032 * S, 0.010 * S, 2, L.smooth)),
        matPlinth
    ));
    plinthMesh.position.set(0, footH + plinthBodyH * 0.5 - 0.005 * S, -0.008 * S);
    animGroup.add(plinthMesh);

    const footGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.024 * S, footH * 0.55], [0.016 * S, footH + 0.012 * S], [0, footH + 0.012 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const ft = makeMesh(`locker_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matChrome);
            ft.position.set(sx * (L.totalW * 0.5 - 0.048 * S), 0, sz * (L.bodyD * 0.5 - 0.056 * S));
            animGroup.add(ft);
        }
    }
    footGeo.dispose();

    // Shared hinge barrel & padlock shackle geometries
    const hingeGeo = makeLatheProfile([
        [0, -0.024 * S], [L.rHinge, -0.024 * S], [L.rHinge * 1.15, -0.018 * S],
        [L.rHinge, 0], [L.rHinge * 1.15, 0.018 * S], [L.rHinge, 0.024 * S], [0, 0.024 * S]
    ], 10);

    const shackleGeo = new THREE.TorusGeometry(0.014 * S, L.rShackle, 6, 12, Math.PI);
    const doorPivotNames = lockerUnits === 1 ? ['door_l_pivot'] : (lockerUnits === 2 ? ['door_l_pivot', 'door_r_pivot'] : ['door_l_pivot', 'door_mid_pivot', 'door_r_pivot']);

    let heroBayX = 0;

    for (let i = 0; i < lockerUnits; i++) {
        const bayX = -L.totalW * 0.5 + (i + 0.5) * L.unitW;
        if (i === 0) heroBayX = bayX;
        const bayNum = `${101 + i}`;

        // True recessed cabinet bay (+Z cavity)
        const bayShell = markNamedPart(makeMesh(
            `locker_bay_${i + 1}`,
            makeRecessedPanel(L.unitW - 0.004 * S, L.bodyH, L.bodyD, L.wallT, L.recessD, 0.006 * S, { upAxis: '+z' }),
            matBody
        ));
        bayShell.position.set(bayX, L.plinthH + L.bodyH * 0.5, 0);
        animGroup.add(bayShell);

        // Interior back liner plate for crisp two-tone interior contrast
        const innerW = L.unitW - L.wallT * 2 - 0.006 * S;
        const innerD = L.recessD - 0.018 * S;
        const liner = makeMesh(
            `locker_inner_liner_${i + 1}`,
            makeRoundedBox(innerW, L.bodyH - L.wallT * 2 - 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.5),
            matInterior
        );
        liner.position.set(bayX, L.plinthH + L.bodyH * 0.5, -L.bodyD * 0.5 + 0.044 * S);
        animGroup.add(liner);

        // Upper hat/book shelf + chrome coat rod
        const shelfY = L.plinthH + L.bodyH * 0.77;
        const shelf = makeMesh(
            `locker_shelf_${i + 1}`,
            makeRoundedBox(innerW + 0.012 * S, 0.020 * S, innerD, 0.005 * S, 1, 2.5),
            matInterior
        );
        shelf.position.set(bayX, shelfY, -0.010 * S);
        animGroup.add(shelf);

        makeStrutBetween(
            `locker_coat_rod_${i + 1}`,
            [bayX - innerW * 0.5, shelfY - 0.065 * S, -0.02 * S],
            [bayX + innerW * 0.5, shelfY - 0.065 * S, -0.02 * S],
            L.rRod, matChrome, { parent: animGroup, embed: 0.012 * S }
        );

        // Interior lived-in props: stacked textbooks on upper shelf & gym box on floor
        const book1 = makeMesh(
            `locker_book_a_${i + 1}`,
            makeRoundedBox(0.18 * S, 0.036 * S, 0.24 * S, 0.006 * S, 1, 2.5),
            i % 2 === 0 ? matCloth : matBook2
        );
        book1.position.set(bayX - 0.03 * S, shelfY + 0.028 * S, -0.02 * S);
        book1.rotation.y = (rand() - 0.5) * 0.14;
        const book2 = makeMesh(
            `locker_book_b_${i + 1}`,
            makeRoundedBox(0.16 * S, 0.030 * S, 0.22 * S, 0.005 * S, 1, 2.5),
            i % 2 === 0 ? matBook2 : matCloth
        );
        book2.position.set(bayX - 0.02 * S, shelfY + 0.061 * S, -0.01 * S);
        book2.rotation.y = (rand() - 0.5) * 0.18;
        const floorCrate = makeMesh(
            `locker_gym_box_${i + 1}`,
            makeRoundedBox(innerW * 0.74, 0.16 * S, innerD * 0.68, 0.012 * S, 2, L.smooth),
            matPlinth
        );
        floorCrate.position.set(bayX + 0.015 * S, L.plinthH + L.wallT + 0.075 * S, -0.02 * S);
        floorCrate.rotation.y = (rand() - 0.5) * 0.10;
        animGroup.add(book1, book2, floorCrate);

        // Articulated front door hinged at -X edge (swings outward toward +Z via negative Y rotation)
        const doorOpenFactor = i === 0 ? openAmount : (i === lockerUnits - 1 && lockerUnits > 1 ? openAmount * 0.35 : 0);
        const hingeX = bayX - L.doorW * 0.5;
        const hingeZ = L.bodyD * 0.5 + 0.006 * S;
        const doorPivot = markNamedPart(mountPivotAtLocal(doorPivotNames[i], animGroup, [hingeX, L.plinthH + L.bodyH * 0.5, hingeZ], {
            role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-110, 0] }, defaultOpenRatio: doorOpenFactor
        }));

        const doorOff = makeOffsetGroup(doorPivot, `door_${i + 1}_offset`, {
            rot: [0, -doorOpenFactor * 1.45, 0]
        });

        // Main beveled door leaf
        const doorPanel = markNamedPart(makeMesh(
            `locker_door_panel_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorT, 0.009 * S, 2, L.smooth)),
            matBody
        ));
        doorPanel.position.set(L.doorW * 0.5, 0, L.doorT * 0.5);
        doorOff.add(doorPanel);

        // Barrel hinges along x = 0 seam
        for (const hy of [-L.doorH * 0.34, L.doorH * 0.34]) {
            const hMesh = makeMesh(`locker_hinge_${i + 1}_${hy > 0 ? 't' : 'b'}`, hingeGeo, matChrome);
            hMesh.position.set(0.002 * S, hy, L.doorT * 0.45);
            doorOff.add(hMesh);
        }

        // Upper & lower chunky louver vents (protruding >= 0.007 * S, zero Z-fighting)
        const louverW = L.doorW * 0.62;
        const louverYOffsets = [L.doorH * 0.38, L.doorH * 0.34, L.doorH * 0.30, -L.doorH * 0.34, -L.doorH * 0.38];
        for (let lv = 0; lv < louverYOffsets.length; lv++) {
            const slat = makeMesh(
                `locker_louver_${i + 1}_${lv + 1}`,
                makeRoundedBox(louverW, 0.015 * S, 0.012 * S, 0.004 * S, 1, 2.5),
                matPlinth
            );
            slat.position.set(L.doorW * 0.5, louverYOffsets[lv], L.doorT + 0.004 * S);
            slat.rotation.x = 0.22;
            doorOff.add(slat);
        }

        // Number plate + 256px canvas decal + localized smart-lock LED bar
        const plateW = 0.092 * S;
        const plateH = 0.044 * S;
        const plateMesh = makeMesh(
            `locker_num_plate_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, 0.010 * S, 0.003 * S, 1, 2.5)),
            matBrass
        );
        plateMesh.position.set(L.doorW * 0.5, L.doorH * 0.21, L.doorT + 0.005 * S);
        doorOff.add(plateMesh);

        const numDecalMat = makeCanvasDecal(`mat_decal_num_${i + 1}`, (ctx, w, h) => {
            ctx.clearRect(0, 0, w, h);
            ctx.fillStyle = '#22262E';
            ctx.fillRect(10, 10, w - 20, h - 20);
            ctx.strokeStyle = '#E6B85C';
            ctx.lineWidth = 6;
            ctx.strokeRect(16, 16, w - 32, h - 32);
            ctx.fillStyle = '#FFF6E5';
            ctx.font = 'bold 74px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(bayNum, w * 0.5, h * 0.52, w - 48);
        }, { width: 256, height: 128, roughness: 0.35, metalness: 0.15 });
        mountSurfaceDecal(`locker_num_decal_${i + 1}`, plateMesh, numDecalMat, [plateW * 0.88, plateH * 0.82], {
            face: '+z', surfaceOffset: 0.0045, parent: doorOff
        });

        const ledStrip = makeMesh(
            `locker_led_${i + 1}`,
            makeRoundedBox(0.056 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.5),
            matGlow, false
        );
        ledStrip.position.set(L.doorW * 0.5, L.doorH * 0.155, L.doorT + 0.004 * S);
        doorOff.add(ledStrip);

        // Recessed handle bezel, chrome pull handle & hanging brass padlock (near +X free edge of door)
        const handleX = L.doorW - 0.056 * S;
        const handleY = 0.02 * S;
        const bezel = makeMesh(
            `locker_handle_bezel_${i + 1}`,
            makeRecessedPanel(0.058 * S, 0.145 * S, 0.018 * S, 0.010 * S, 0.010 * S, 0.003 * S, { upAxis: '+z' }),
            matPlinth
        );
        bezel.position.set(handleX, handleY, L.doorT + 0.006 * S);
        const grip = makeMesh(
            `locker_handle_grip_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.088 * S, 0.022 * S, 0.006 * S, 1, 2.5)),
            matChrome
        );
        grip.position.set(handleX, handleY + 0.008 * S, L.doorT + 0.020 * S);
        const padlockBody = makeMesh(
            `locker_padlock_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.044 * S, 0.018 * S, 0.006 * S, 1, 2.5)),
            matBrass
        );
        padlockBody.position.set(handleX, handleY - 0.058 * S, L.doorT + 0.024 * S);
        const padlockShackle = makeMesh(`locker_shackle_${i + 1}`, shackleGeo, matChrome);
        padlockShackle.position.set(handleX, handleY - 0.036 * S, L.doorT + 0.024 * S);
        doorOff.add(bezel, grip, padlockBody, padlockShackle);
    }

    hingeGeo.dispose();
    shackleGeo.dispose();

    // Top silhouette: sloped dust-cap hood OR flat top crown with stacked varsity crate & books
    if (hasSlopedTop) {
        const halfD = L.bodyD * 0.5;
        const slopePts = [
            [-halfD, 0],
            [halfD + 0.014 * S, 0],
            [halfD + 0.014 * S, 0.022 * S],
            [-halfD, L.capH]
        ];
        const slopeGeo = makeBeveledExtrude(slopePts, L.totalW + 0.008 * S, 0.008 * S, {
            axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
        });
        const slopeCap = markNamedPart(makeMesh('locker_sloped_top', slopeGeo, matBody));
        slopeCap.position.set(0, L.bodyTopY - 0.004 * S, 0);
        animGroup.add(slopeCap);

        const capTrim = makeMesh(
            'locker_sloped_lip',
            makeRoundedBox(L.totalW + 0.014 * S, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.5),
            matPlinth
        );
        capTrim.position.set(0, L.bodyTopY + 0.006 * S, halfD + 0.010 * S);
        animGroup.add(capTrim);
    } else {
        const flatCap = markNamedPart(makeMesh(
            'locker_flat_top',
            bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.012 * S, L.capH, L.bodyD + 0.014 * S, 0.008 * S, 2, L.smooth)),
            matPlinth
        ));
        flatCap.position.set(0, L.bodyTopY + L.capH * 0.5 - 0.004 * S, 0.002 * S);
        animGroup.add(flatCap);

        // Stacked storage box & tilted notebook on flat top
        const topBoxW = Math.min(L.totalW * 0.58, 0.36 * S);
        const topBox = makeMesh(
            'locker_top_crate',
            makeRecessedPanel(topBoxW, 0.14 * S, 0.30 * S, 0.018 * S, 0.10 * S, 0.006 * S, { upAxis: '+y' }),
            matCloth
        );
        topBox.position.set(-L.totalW * 0.14, L.totalTopY + 0.066 * S, -0.02 * S);
        topBox.rotation.y = 0.08;
        const topBook = makeMesh(
            'locker_top_binder',
            makeRoundedBox(0.22 * S, 0.042 * S, 0.26 * S, 0.007 * S, 1, 2.5),
            matBook2
        );
        topBook.position.set(L.totalW * 0.18, L.totalTopY + 0.018 * S, 0.02 * S);
        topBook.rotation.y = -0.14;
        const topPages = makeMesh(
            'locker_top_pages',
            makeRoundedBox(0.20 * S, 0.028 * S, 0.24 * S, 0.003 * S, 1, 2.5),
            matPaper
        );
        topPages.position.set(L.totalW * 0.186, L.totalTopY + 0.018 * S, 0.02 * S);
        topPages.rotation.y = -0.14;
        animGroup.add(topBox, topBook, topPages);
    }

    // Back 3/4 polish: recessed rear stiffening panel, exhaust vents & wall-anchor bar
    const rearPanel = markNamedPart(makeMesh(
        'locker_rear_panel',
        makeRecessedPanel(L.totalW - 0.04 * S, L.bodyH - 0.12 * S, 0.024 * S, 0.032 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }),
        matBody
    ));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, L.plinthH + L.bodyH * 0.5, -L.bodyD * 0.5 - 0.004 * S);
    const rearAnchorBar = makeMesh(
        'locker_rear_anchor_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.totalW - 0.06 * S, 0.044 * S, 0.026 * S, 0.006 * S, 1, 2.5)),
        matPlinth
    );
    rearAnchorBar.position.set(0, L.plinthH + L.bodyH * 0.86, -L.bodyD * 0.5 - 0.014 * S);
    animGroup.add(rearPanel, rearAnchorBar);

    for (let rv = 0; rv < 3; rv++) {
        const rVent = makeMesh(
            `locker_rear_vent_${rv + 1}`,
            makeRoundedBox(L.totalW * 0.56, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.5),
            matPlinth
        );
        rVent.position.set(0, L.plinthH + L.bodyH * 0.72 - rv * 0.042 * S, -L.bodyD * 0.5 - 0.010 * S);
        animGroup.add(rVent);
    }

    // Hero asymmetric side accent: heavy-duty coat hook rail on +X outer wall
    const sideRail = makeMesh(
        'locker_side_hook_rail',
        makeRoundedBox(0.018 * S, 0.056 * S, L.bodyD * 0.56, 0.005 * S, 1, 2.5),
        matPlinth
    );
    sideRail.position.set(L.totalW * 0.5 + 0.006 * S, L.plinthH + L.bodyH * 0.68, 0);
    animGroup.add(sideRail);
    for (const hz of [-0.08 * S, 0.08 * S]) {
        const peg = makeMesh(
            `locker_side_hook_${hz > 0 ? 'f' : 'b'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.020 * S, 0.018 * S, 0.005 * S, 1, 2.5)),
            matChrome
        );
        peg.position.set(L.totalW * 0.5 + 0.022 * S, L.plinthH + L.bodyH * 0.68, hz);
        animGroup.add(peg);
    }

    // Standard sockets & analytical collider
    addSocket('interior_socket', animGroup, [heroBayX, L.plinthH + L.wallT, -0.02 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'vfx_status']
    });
    addSocket('slot_1', animGroup, [heroBayX, L.plinthH + L.bodyH * 0.77 + 0.012 * S, -0.01 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('top_stack', animGroup, [0, L.totalTopY, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(animGroup, { name: 'col_locker_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}