// Asset: office_file_cabinet | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism (prismatic_slide drawers)
// Features: Recessed cabinet cavity, articulated hanging-file drawers, rear louvers & top organizer

export const meta = {
    id: 'office_file_cabinet',
    name: 'Office File Cabinet',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.65,
        canStackOnTop: true,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['storage_cabinet', 'openable_drawer', 'surface_placement', 'lockable'],
    sceneTags: ['cabinet', 'file_cabinet', 'office', 'storage', 'furniture', 'drawer', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'steel_grey',
            options: ['steel_grey', 'vintage_sage', 'executive_charcoal']
        },
        widthSpan: {
            type: 'number',
            group: 'proportion',
            default: 0.54,
            min: 0.46,
            max: 0.74,
            step: 0.04
        },
        drawerCount: {
            type: 'number',
            group: 'structure',
            default: 3,
            min: 2,
            max: 4,
            step: 1
        },
        hasTopOrganizer: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        openAmount: {
            type: 'number',
            group: 'state',
            default: 0.0,
            min: 0.0,
            max: 1.0,
            step: 0.2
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
            min: 0.85,
            max: 1.15,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Classic 3-Drawer Steel',
            values: {
                colorway: 'steel_grey',
                widthSpan: 0.54,
                drawerCount: 3,
                hasTopOrganizer: true,
                openAmount: 0.0,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Under-Desk 2-Drawer',
            values: {
                colorway: 'vintage_sage',
                widthSpan: 0.46,
                drawerCount: 2,
                hasTopOrganizer: false,
                openAmount: 0.0,
                nightMode: false,
                scale: 0.90
            }
        },
        grand_max: {
            label: 'Wide 4-Drawer Open Archive',
            values: {
                colorway: 'executive_charcoal',
                widthSpan: 0.74,
                drawerCount: 4,
                hasTopOrganizer: true,
                openAmount: 0.8,
                nightMode: false,
                scale: 1.10
            }
        },
        night_or_state: {
            label: 'After-Hours Smart Lock',
            values: {
                colorway: 'executive_charcoal',
                widthSpan: 0.54,
                drawerCount: 3,
                hasTopOrganizer: false,
                openAmount: 0.4,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Lateral Sage Cabinet',
            values: {
                colorway: 'vintage_sage',
                widthSpan: 0.66,
                drawerCount: 3,
                hasTopOrganizer: true,
                openAmount: 0.6,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: [
        'office_standing_desk',
        'ergonomic_mesh_chair',
        'office_bookshelf_unit',
        'desktop_printer_station'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['steel_grey', 'vintage_sage', 'executive_charcoal'], 'steel_grey');
    const widthSpan = clamp(options.widthSpan, 0.46, 0.74, 0.54);
    const drawerCount = clampInt(options.drawerCount, 2, 4, 3);
    const hasTopOrganizer = options.hasTopOrganizer !== undefined ? Boolean(options.hasTopOrganizer) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, drawerCount, hasTopOrganizer, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        steel_grey: {
            body: '#8B96A4',
            drawerFace: '#9AA5B2',
            interior: '#424954',
            plinth: '#363C46',
            hardware: '#C4CFD9',
            topInlay: '#A4754B',
            mug: '#C93B4B',
            glow: '#00E5FF',
            folders: ['#E5C47D', '#5B9BD5', '#68B684', '#E07A5F']
        },
        vintage_sage: {
            body: '#6F8B78',
            drawerFace: '#7D9A86',
            interior: '#3A4740',
            plinth: '#323A36',
            hardware: '#D4A24C',
            topInlay: '#8F623B',
            mug: '#FFF6E5',
            glow: '#FF9E2C',
            folders: ['#E8D19A', '#D97B59', '#6799B2', '#8CB369']
        },
        executive_charcoal: {
            body: '#3C424D',
            drawerFace: '#484F5C',
            interior: '#252930',
            plinth: '#20242B',
            hardware: '#BCC7D4',
            topInlay: '#6E4726',
            mug: '#2F6FD6',
            glow: '#00E5FF',
            folders: ['#E2C285', '#4E89AE', '#D95D5D', '#56A846']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.steel_grey;

    const footH = 0.024 * S;
    const plinthH = 0.068 * S;
    const tierH = 0.34 * S;
    const headerH = 0.078 * S;
    const topCapH = 0.032 * S;
    const bodyH = drawerCount * tierH + headerH;
    const baseTopY = footH + plinthH;
    const cabH = baseTopY + bodyH + topCapH;
    const cabW = widthSpan * S;
    const cabD = 0.62 * S;
    const wallT = 0.032 * S;

    const L = strictLayout({
        S,
        cabW,
        cabD,
        cabH,
        footH,
        plinthH,
        baseTopY,
        bodyH,
        tierH,
        headerH,
        topCapH,
        wallT,
        drawerCount,
        drawerW: cabW - wallT * 2 - 0.016 * S,
        drawerH: tierH - 0.034 * S,
        drawerD: cabD - 0.092 * S,
        drawerStroke: 0.36 * S,
        rFoot: 0.022 * S,
        rLock: 0.015 * S,
        rCup: 0.038 * S,
        rPen: 0.005 * S
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
    const matBody = makeMat('mat_cab_body', 'primary_surface', {
        color: pal.body,
        roughness: 0.44,
        metalness: 0.28,
        hdrMetalness: 0.56,
        microKind: 'panel_lines'
    });
    const matDrawerFace = makeMat('mat_cab_drawer_face', 'primary_surface', {
        color: pal.drawerFace,
        roughness: 0.42,
        metalness: 0.26,
        hdrMetalness: 0.54,
        microKind: 'metal'
    });
    const matInterior = makeMat('mat_cab_interior', 'secondary_trim', {
        color: pal.interior,
        roughness: 0.74,
        metalness: 0.14
    });
    const matPlinth = makeMat('mat_cab_plinth', 'secondary_trim', {
        color: pal.plinth,
        roughness: 0.86,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matHardware = makeMat('mat_cab_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.22,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matTopInlay = makeMat('mat_cab_top_inlay', 'wood_natural', {
        color: pal.topInlay,
        roughness: 0.72,
        metalness: 0.02
    });
    const matMug = makeMat('mat_cab_mug', 'cloth_accent', {
        color: pal.mug,
        roughness: 0.38,
        metalness: 0.04
    });
    const matPaper = makeMat('mat_cab_paper', 'cloth_accent', {
        color: '#F5EFE2',
        roughness: 0.84,
        metalness: 0.0
    });
    const matGlow = makeMat('mat_cab_lock_led', 'emissive_core', {
        color: pal.glow,
        roughness: 0.14,
        metalness: 0.05,
        emissive: pal.glow,
        emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: pal.glow,
        dayEmissiveIntensity: 0.24,
        nightEmissive: pal.glow,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const folderMats = pal.folders.map((hex, idx) =>
        makeMat(`mat_cab_folder_${idx}`, 'cloth_accent', {
            color: hex,
            roughness: 0.80,
            metalness: 0.0
        })
    );

    const drawerLabels = [
        { code: 'A - F', sub: 'CONTRACTS' },
        { code: 'G - M', sub: 'FINANCE' },
        { code: 'N - S', sub: 'PROJECTS' },
        { code: 'T - Z', sub: 'ARCHIVES' }
    ];

    const labelDecalMats = drawerLabels.map((item, idx) =>
        makeCanvasDecal(`decal_drawer_label_${idx}`, (ctx2d, w, h) => {
            ctx2d.fillStyle = '#FAF5E8';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#C9BFA8';
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(8, 8, w - 16, h - 16);
            ctx2d.fillStyle = '#2A3038';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText(item.code, w * 0.5, h * 0.40, w * 0.82);
            ctx2d.fillStyle = '#6A737F';
            ctx2d.font = 'bold 24px sans-serif';
            ctx2d.fillText(item.sub, w * 0.5, h * 0.74, w * 0.84);
        }, { width: 256, height: 128, roughness: 0.78, metalness: 0.0 })
    );

    const rearPlateDecal = makeCanvasDecal('decal_cab_spec_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#262C34';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#9BA7B4';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OP3D ARCHIVE SERIES', w * 0.5, h * 0.34, w * 0.86);
        ctx2d.fillStyle = '#8FA0B2';
        ctx2d.font = '20px monospace';
        ctx2d.fillText('LOAD MAX 45KG / TIER', w * 0.5, h * 0.68, w * 0.86);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.steel_grey;
        if (matByName.mat_cab_body) matByName.mat_cab_body.color.set(p.body);
        if (matByName.mat_cab_drawer_face) matByName.mat_cab_drawer_face.color.set(p.drawerFace);
        if (matByName.mat_cab_interior) matByName.mat_cab_interior.color.set(p.interior);
        if (matByName.mat_cab_plinth) matByName.mat_cab_plinth.color.set(p.plinth);
        if (matByName.mat_cab_hardware) matByName.mat_cab_hardware.color.set(p.hardware);
        if (matByName.mat_cab_top_inlay) matByName.mat_cab_top_inlay.color.set(p.topInlay);
        if (matByName.mat_cab_mug) matByName.mat_cab_mug.color.set(p.mug);
        p.folders.forEach((hex, idx) => {
            const fm = matByName[`mat_cab_folder_${idx}`];
            if (fm) fm.color.set(hex);
        });
        if (matByName.mat_cab_lock_led) {
            matByName.mat_cab_lock_led.color.set(p.glow);
            setDayEmissive(matByName.mat_cab_lock_led, p.glow, 0.24);
            setNightEmissive(matByName.mat_cab_lock_led, p.glow, 1.55);
        }
    });

    // ---- Base Plinth & Leveling Feet ----
    const plinth = markNamedPart(makeMesh(
        'cabinet_plinth',
        makeRoundedBox(L.cabW - 0.024 * S, L.plinthH + 0.012 * S, L.cabD - 0.036 * S, 0.008 * S, 2, smooth),
        matPlinth
    ));
    plinth.position.set(0, L.footH + L.plinthH * 0.5, -0.008 * S);
    animGroup.add(plinth);

    const footGeo = makeLatheProfile([
        [0, 0],
        [L.rFoot, 0],
        [L.rFoot * 0.92, L.footH * 0.65],
        [L.rFoot * 0.68, L.footH + 0.012 * S],
        [0, L.footH + 0.012 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`cabinet_foot_${tag}`, footGeo, matPlinth);
            foot.position.set(
                sx * (L.cabW * 0.5 - 0.065 * S),
                0,
                sz * (L.cabD * 0.5 - 0.075 * S)
            );
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // ---- Hollow Recessed Cabinet Shell (+Z Cavity) ----
    const shellBody = markNamedPart(makeMesh(
        'cabinet_shell_body',
        makeRecessedPanel(L.cabW, L.bodyH, L.cabD, L.wallT, L.cabD - 0.048 * S, 0.010 * S, { upAxis: '+z' }),
        matBody
    ));
    shellBody.position.set(0, L.baseTopY + L.bodyH * 0.5, 0);
    animGroup.add(shellBody);

    // Interior back liner to deepen cavity contrast
    const cavityBack = makeMesh(
        'cabinet_cavity_liner',
        makeRoundedBox(L.cabW - L.wallT * 2.1, L.bodyH - L.wallT * 2.1, 0.014 * S, 0.003 * S, 1, 2.5),
        matInterior
    );
    cavityBack.position.set(0, L.baseTopY + L.bodyH * 0.5, -L.cabD * 0.5 + 0.052 * S);
    animGroup.add(cavityBack);

    // Subtle side stiffener ribs for profile interest
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideRib = makeMesh(
            `cabinet_side_trim_${tag}`,
            makeRoundedBox(0.012 * S, L.bodyH - 0.08 * S, L.cabD - 0.12 * S, 0.004 * S, 1, 2.5),
            matDrawerFace
        );
        sideRib.position.set(sgn * (L.cabW * 0.5 + 0.002 * S), L.baseTopY + L.bodyH * 0.5, 0);
        animGroup.add(sideRib);
    }

    // ---- Top Header Lock Bar & Overhanging Top Cap ----
    const headerY = L.baseTopY + L.drawerCount * L.tierH + L.headerH * 0.5;
    const headerBar = markNamedPart(makeMesh(
        'cabinet_header_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.012 * S, L.headerH - 0.008 * S, 0.026 * S, 0.006 * S, 2, smooth)),
        matBody
    ));
    headerBar.position.set(0, headerY, L.cabD * 0.5 - 0.004 * S);
    animGroup.add(headerBar);

    const lockBezelGeo = makeLatheProfile([
        [0, 0],
        [L.rLock * 1.25, 0],
        [L.rLock * 1.15, 0.012 * S],
        [L.rLock * 0.85, 0.016 * S],
        [0, 0.016 * S]
    ], 12);
    const lockCyl = markNamedPart(makeMesh('cabinet_central_lock', lockBezelGeo, matHardware));
    lockCyl.rotation.x = Math.PI * 0.5;
    lockCyl.position.set(L.cabW * 0.5 - 0.075 * S, headerY, L.cabD * 0.5 + 0.005 * S);
    animGroup.add(lockCyl);
    lockBezelGeo.dispose();

    const lockSlot = makeMesh(
        'cabinet_lock_keyhole',
        makeRoundedBox(0.004 * S, 0.013 * S, 0.006 * S, 0.001 * S, 1, 2.4),
        matPlinth
    );
    lockSlot.position.set(L.cabW * 0.5 - 0.075 * S, headerY, L.cabD * 0.5 + 0.020 * S);
    animGroup.add(lockSlot);

    const lockLed = makeMesh(
        'cabinet_lock_status_led',
        makeRoundedBox(0.036 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.5),
        matGlow,
        false
    );
    lockLed.position.set(L.cabW * 0.5 - 0.132 * S, headerY, L.cabD * 0.5 + 0.009 * S);
    animGroup.add(lockLed);

    const topCap = markNamedPart(makeMesh(
        'cabinet_top_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.016 * S, L.topCapH, L.cabD + 0.016 * S, 0.010 * S, 2, smooth)),
        matBody
    ));
    topCap.position.set(0, L.cabH - L.topCapH * 0.5, 0);
    animGroup.add(topCap);

    const topInlay = makeMesh(
        'cabinet_top_wood_inlay',
        makeRoundedBox(L.cabW - 0.044 * S, 0.008 * S, L.cabD - 0.044 * S, 0.004 * S, 1, 2.5),
        matTopInlay
    );
    topInlay.position.set(0, L.cabH + 0.002 * S, 0);
    animGroup.add(topInlay);

    // ---- Rear Service Panel, Louvers & Anti-Tip Bracket (-Z Polish) ----
    const rearPanel = markNamedPart(makeMesh(
        'cabinet_rear_panel',
        makeRecessedPanel(L.cabW - 0.06 * S, L.bodyH - 0.08 * S, 0.022 * S, 0.024 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' }),
        matDrawerFace
    ));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, L.baseTopY + L.bodyH * 0.5, -L.cabD * 0.5 - 0.005 * S);
    animGroup.add(rearPanel);

    const rearVentY = L.baseTopY + L.bodyH - 0.11 * S;
    for (let v = 0; v < 3; v++) {
        const louver = makeMesh(
            `cabinet_rear_louver_${v + 1}`,
            makeRoundedBox(L.cabW * 0.52, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.4),
            matInterior
        );
        louver.rotation.x = 0.28;
        louver.position.set(0, rearVentY - v * 0.026 * S, -L.cabD * 0.5 - 0.012 * S);
        animGroup.add(louver);
    }

    const rearBracket = makeMesh(
        'cabinet_rear_antitip_bracket',
        makeRoundedBox(0.085 * S, 0.028 * S, 0.036 * S, 0.005 * S, 1, 2.5),
        matHardware
    );
    rearBracket.position.set(0, L.cabH - L.topCapH - 0.024 * S, -L.cabD * 0.5 - 0.012 * S);
    animGroup.add(rearBracket);

    mountSurfaceDecal(
        'cabinet_rear_spec_decal',
        rearPanel,
        rearPlateDecal,
        [0.16 * S, 0.08 * S],
        { face: '-z', surfaceOffset: 0.0045, offsetUV: [0, -0.10 * S], parent: animGroup }
    );

    // ---- Articulated Sliding Drawers (Top = 1 -> Bottom = drawerCount) ----
    let topDrawerOffset = null;
    const openRatios = [1.0, 0.42, 0.14, 0.0];

    for (let i = 0; i < L.drawerCount; i++) {
        const tierIndexFromBottom = L.drawerCount - 1 - i;
        const drawerY = L.baseTopY + (tierIndexFromBottom + 0.5) * L.tierH;
        const slideRatio = openAmount * (openRatios[i] ?? 0.0);
        const slideZ = slideRatio * L.drawerStroke;

        // Horizontal divider bar between drawers
        if (tierIndexFromBottom > 0) {
            const divBar = makeMesh(
                `cabinet_divider_bar_${i}`,
                makeRoundedBox(L.cabW - L.wallT * 1.6, 0.014 * S, 0.028 * S, 0.003 * S, 1, 2.5),
                matInterior
            );
            divBar.position.set(0, L.baseTopY + tierIndexFromBottom * L.tierH, L.cabD * 0.5 - 0.024 * S);
            animGroup.add(divBar);
        }

        const drawerPivot = markNamedPart(mountPivotAtLocal(
            `drawer_${i + 1}_pivot`,
            animGroup,
            [0, drawerY, L.cabD * 0.5 - 0.010 * S],
            {
                role: 'drawer_slide',
                kind: 'prismatic_slide',
                axes: ['z'],
                limitsMeters: { z: [0, L.drawerStroke] },
                defaultOpenRatio: slideRatio
            }
        ));

        const drawerOff = makeOffsetGroup(drawerPivot, `drawer_${i + 1}_offset`, { pos: [0, 0, slideZ] });
        if (i === 0) topDrawerOffset = drawerOff;

        // Upward-opening recessed drawer tub
        const tubH = L.drawerH - 0.036 * S;
        const drawerTub = markNamedPart(makeMesh(
            `drawer_${i + 1}_box`,
            makeRecessedPanel(L.drawerW, tubH, L.drawerD, 0.016 * S, tubH * 0.84, 0.005 * S, { upAxis: '+y' }),
            matInterior
        ));
        drawerTub.position.set(0, -0.014 * S, -L.drawerD * 0.5 - 0.004 * S);
        drawerOff.add(drawerTub);

        // Twin telescopic steel side rails
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const rail = makeMesh(
                `drawer_${i + 1}_rail_${sideTag}`,
                makeRoundedBox(0.010 * S, 0.028 * S, L.drawerD - 0.02 * S, 0.003 * S, 1, 2.5),
                matHardware
            );
            rail.position.set(sgn * (L.drawerW * 0.5 + 0.004 * S), -0.012 * S, -L.drawerD * 0.5 - 0.004 * S);
            drawerOff.add(rail);
        }

        // Front fascia panel
        const fascia = markNamedPart(makeMesh(
            `drawer_${i + 1}_front`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.032 * S, L.drawerH, 0.026 * S, 0.008 * S, 2, smooth)),
            matDrawerFace
        ));
        fascia.position.set(0, 0, 0.012 * S);
        drawerOff.add(fascia);

        // Sculpted metal D-pull handle + standoffs
        const handleW = Math.min(0.16 * S, L.drawerW * 0.36);
        const handleY = -0.022 * S;
        const handleBar = makeMesh(
            `drawer_${i + 1}_handle`,
            bakeConvexEdgeHighlight(makeRoundedBox(handleW, 0.016 * S, 0.016 * S, 0.006 * S, 2, 2.5)),
            matHardware
        );
        handleBar.position.set(0, handleY, 0.048 * S);
        drawerOff.add(handleBar);

        for (const sgn of [-1, 1]) {
            const standTag = sgn > 0 ? 'l' : 'r';
            const standoff = makeMesh(
                `drawer_${i + 1}_handle_post_${standTag}`,
                makeRoundedBox(0.014 * S, 0.014 * S, 0.028 * S, 0.004 * S, 1, 2.4),
                matHardware
            );
            standoff.position.set(sgn * (handleW * 0.5 - 0.014 * S), handleY, 0.032 * S);
            drawerOff.add(standoff);
        }

        // Label holder frame + crisp index card decal
        const labelW = 0.115 * S;
        const labelH = 0.056 * S;
        const labelY = 0.056 * S;
        const labelFrame = makeMesh(
            `drawer_${i + 1}_label_frame`,
            makeRecessedPanel(labelW, labelH, 0.012 * S, 0.009 * S, 0.005 * S, 0.003 * S, { upAxis: '+z' }),
            matHardware
        );
        labelFrame.position.set(0, labelY, 0.027 * S);
        drawerOff.add(labelFrame);

        mountSurfaceDecal(
            `drawer_${i + 1}_label_decal`,
            labelFrame,
            labelDecalMats[i % labelDecalMats.length],
            [labelW - 0.018 * S, labelH - 0.018 * S],
            { face: '+z', insideRecess: true, recessDepth: 0.005 * S, surfaceOffset: 0.002, parent: drawerOff }
        );

        // Hanging file folders inside the drawer cavity
        const folderW = L.drawerW - 0.048 * S;
        const folderH = tubH * 0.78;
        const folderCount = 4;
        for (let f = 0; f < folderCount; f++) {
            const fz = -0.09 * S - f * ((L.drawerD - 0.16 * S) / Math.max(1, folderCount - 1));
            const fMat = folderMats[(i + f) % folderMats.length];
            const folder = makeMesh(
                `drawer_${i + 1}_folder_${f + 1}`,
                makeRoundedBox(folderW, folderH, 0.014 * S, 0.003 * S, 1, 2.5),
                fMat
            );
            folder.position.set(0, -0.018 * S, fz);
            folder.rotation.x = -0.06 + (rand() - 0.5) * 0.03;
            drawerOff.add(folder);

            const tabX = ((f % 3) - 1) * (folderW * 0.28);
            const tab = makeMesh(
                `drawer_${i + 1}_folder_tab_${f + 1}`,
                makeRoundedBox(0.064 * S, 0.022 * S, 0.008 * S, 0.002 * S, 1, 2.5),
                matPaper
            );
            tab.position.set(tabX, -0.018 * S + folderH * 0.5 + 0.006 * S, fz);
            drawerOff.add(tab);
        }
    }

    // ---- Optional Asymmetric Top Organizer Ensemble ----
    if (hasTopOrganizer) {
        const trayW = Math.min(0.28 * S, L.cabW * 0.54);
        const trayD = 0.34 * S;
        const trayH = 0.056 * S;
        const trayX = -L.cabW * 0.16;
        const trayZ = -0.03 * S;

        const inboxTray = markNamedPart(makeMesh(
            'cabinet_top_inbox_tray',
            makeRecessedPanel(trayW, trayH, trayD, 0.014 * S, trayH * 0.78, 0.005 * S, { upAxis: '+y' }),
            matPlinth
        ));
        inboxTray.position.set(trayX, L.cabH + trayH * 0.5 - 0.002 * S, trayZ);
        inboxTray.rotation.y = 0.04;
        animGroup.add(inboxTray);

        for (let p = 0; p < 2; p++) {
            const stack = makeMesh(
                `cabinet_top_paper_stack_${p + 1}`,
                makeRoundedBox(trayW - 0.045 * S, 0.018 * S, trayD - 0.055 * S, 0.003 * S, 1, 2.5),
                p === 0 ? matPaper : folderMats[0]
            );
            stack.position.set(trayX + (p - 0.5) * 0.008 * S, L.cabH + 0.018 * S + p * 0.019 * S, trayZ);
            stack.rotation.y = 0.04 + (p === 0 ? -0.04 : 0.05);
            animGroup.add(stack);
        }

        const cupX = L.cabW * 0.28;
        const cupZ = 0.11 * S;
        const cupH = 0.096 * S;
        const cupGeo = makeLatheProfile([
            [0, 0],
            [L.rCup * 0.88, 0],
            [L.rCup, cupH * 0.15],
            [L.rCup * 1.04, cupH],
            [L.rCup * 0.88, cupH],
            [L.rCup * 0.82, 0.014 * S],
            [0, 0.014 * S]
        ], 12);
        const penCup = markNamedPart(makeMesh('cabinet_top_pen_cup', cupGeo, matMug));
        penCup.position.set(cupX, L.cabH - 0.002 * S, cupZ);
        animGroup.add(penCup);
        cupGeo.dispose();

        makeStrutBetween(
            'cabinet_top_pen_1',
            [cupX - 0.008 * S, L.cabH + 0.014 * S, cupZ - 0.004 * S],
            [cupX + 0.022 * S, L.cabH + cupH + 0.052 * S, cupZ + 0.018 * S],
            L.rPen,
            matHardware,
            { parent: animGroup, embed: 0.004 * S }
        );
        makeStrutBetween(
            'cabinet_top_pen_2',
            [cupX + 0.008 * S, L.cabH + 0.014 * S, cupZ + 0.006 * S],
            [cupX - 0.024 * S, L.cabH + cupH + 0.044 * S, cupZ - 0.014 * S],
            L.rPen,
            folderMats[1],
            { parent: animGroup, embed: 0.004 * S }
        );
    }

    // ---- Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.cabH, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('top_stack', animGroup, [0, L.cabH, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    if (topDrawerOffset) {
        addSocket('interior_socket', topDrawerOffset, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], {
            accepts: ['pickup', 'prop_small']
        });
    }

    addAutoCollider([plinth, shellBody, topCap], {
        name: 'col_cabinet_body',
        type: 'box',
        parentNode: animGroup,
        layer: 'prop'
    });
    if (topDrawerOffset) {
        addAutoCollider(topDrawerOffset, {
            name: 'col_drawer_top',
            type: 'box',
            parentNode: topDrawerOffset,
            layer: 'prop'
        });
    }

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