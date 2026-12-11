// Asset: chabudai_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Traditional Japanese low dining & tea table with sliding tea drawer and optional Kyusu tea set & Andon lantern.
export const meta = {
    id: 'chabudai_table',
    name: 'Chabudai Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['low_dining_table', 'openable_drawer', 'surface_placement'],
    sceneTags: ['chabudai', 'japanese', 'table', 'furniture', 'interior', 'wood', 'tea', 'vinyl_chibi'],
    region: ['east_asia', 'japan'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'keyaki_amber', options: ['keyaki_amber', 'urushi_vermilion', 'hinoki_natural'] },
        tableShape: { type: 'select', group: 'structure', default: 'round', options: ['round', 'rectangular'] },
        widthSpan: { type: 'number', group: 'proportion', default: 0.94, min: 0.78, max: 1.14, step: 0.06 },
        hasTeaSet: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Keyaki Round Chabudai', values: { colorway: 'keyaki_amber', tableShape: 'round', widthSpan: 0.94, hasTeaSet: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Hinoki Tea Table', values: { colorway: 'hinoki_natural', tableShape: 'round', widthSpan: 0.78, hasTeaSet: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Urushi Banquet', values: { colorway: 'urushi_vermilion', tableShape: 'rectangular', widthSpan: 1.14, hasTeaSet: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Lantern Tea', values: { colorway: 'keyaki_amber', tableShape: 'round', widthSpan: 1.00, hasTeaSet: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Rectangular Hinoki', values: { colorway: 'hinoki_natural', tableShape: 'rectangular', widthSpan: 0.96, hasTeaSet: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['zabuton_floor_cushion', 'tatami_floor_mat', 'shoji_folding_screen', 'andon_floor_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['keyaki_amber', 'urushi_vermilion', 'hinoki_natural'], 'keyaki_amber');
    const tableShape = pick(options.tableShape, ['round', 'rectangular'], 'round');
    const widthSpan = clamp(options.widthSpan, 0.78, 1.14, 0.94);
    const hasTeaSet = options.hasTeaSet !== undefined ? Boolean(options.hasTeaSet) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, tableShape, widthSpan, hasTeaSet, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        keyaki_amber: {
            wood: '#8C522B', darkWood: '#5A3219', lacquer: '#3B2316',
            brass: '#D4A24C', ceramic: '#E8DFD1', cloth: '#6E7F5E',
            tea: '#4D7C3E', paper: '#FFF4DC', glow: '#FF9E2C'
        },
        urushi_vermilion: {
            wood: '#7A231E', darkWood: '#3A1715', lacquer: '#241818',
            brass: '#DFB054', ceramic: '#2D343B', cloth: '#B89B6A',
            tea: '#5A8B45', paper: '#FFF1D4', glow: '#FFAA3B'
        },
        hinoki_natural: {
            wood: '#CFA97A', darkWood: '#9B7549', lacquer: '#5C4630',
            brass: '#C99E52', ceramic: '#DDE3DF', cloth: '#4C6473',
            tea: '#548542', paper: '#FFF8E8', glow: '#FFB854'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.keyaki_amber;

    const tableW = widthSpan * S;
    const tableD = (tableShape === 'round' ? widthSpan : widthSpan * 0.72) * S;
    const frameW = tableShape === 'round' ? tableW * 0.62 : tableW - 0.14 * S;
    const frameD = tableShape === 'round' ? tableW * 0.62 : tableD - 0.14 * S;
    const drawerW = Math.min(0.32 * S, frameW * 0.50);

    const L = strictLayout({
        S,
        tableW,
        tableD,
        rTop: tableW * 0.5,
        tableH: 0.34 * S,
        topThick: 0.042 * S,
        apronH: 0.056 * S,
        legH: 0.298 * S,
        frameW,
        frameD,
        apronThick: 0.026 * S,
        drawerW,
        drawerH: 0.046 * S,
        drawerD: Math.min(0.28 * S, frameD * 0.54),
        drawerStroke: 0.16 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_chabudai_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matDarkWood = makeMat('mat_chabudai_dark_wood', 'wood_natural', {
        color: pal.darkWood, roughness: 0.76, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matLacquer = makeMat('mat_chabudai_lacquer', 'primary_surface', {
        color: pal.lacquer, roughness: 0.34, metalness: 0.06, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_chabudai_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCeramic = makeMat('mat_chabudai_ceramic', 'secondary_trim', {
        color: pal.ceramic, roughness: 0.22, metalness: 0.05
    });
    const matCloth = makeMat('mat_chabudai_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
    });
    const matTea = makeMat('mat_chabudai_tea', 'secondary_trim', {
        color: pal.tea, roughness: 0.10, metalness: 0.08
    });
    const matPaperGlow = makeMat('mat_chabudai_glow', 'emissive_core', {
        color: pal.paper, roughness: 0.74, metalness: 0.0,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.16,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.16,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45,
        nightUseAccent: false
    });

    const matLanternMotif = makeCanvasDecal('mat_chabudai_lantern_motif', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        drawCivilizationMotif(ctx, w, h, 'east_asian_wadang', {
            bgColor: 'rgba(0,0,0,0)',
            primaryColor: '#5A3219',
            accentColor: '#C97A3B',
            transparentBg: true
        });
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.72, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.keyaki_amber;
        if (matByName.mat_chabudai_wood) matByName.mat_chabudai_wood.color.set(p.wood);
        if (matByName.mat_chabudai_dark_wood) matByName.mat_chabudai_dark_wood.color.set(p.darkWood);
        if (matByName.mat_chabudai_lacquer) matByName.mat_chabudai_lacquer.color.set(p.lacquer);
        if (matByName.mat_chabudai_brass) matByName.mat_chabudai_brass.color.set(p.brass);
        if (matByName.mat_chabudai_ceramic) matByName.mat_chabudai_ceramic.color.set(p.ceramic);
        if (matByName.mat_chabudai_cloth) matByName.mat_chabudai_cloth.color.set(p.cloth);
        if (matByName.mat_chabudai_glow) {
            matByName.mat_chabudai_glow.color.set(p.paper);
            setDayEmissive(matByName.mat_chabudai_glow, p.glow, 0.16);
            setNightEmissive(matByName.mat_chabudai_glow, p.glow, 1.45);
        }
    });

    // ---- 1. Tabletop (Round vs Rectangular) ----
    if (tableShape === 'round') {
        const topProfile = [
            [0, 0],
            [L.rTop - 0.024 * S, 0],
            [L.rTop - 0.008 * S, 0.008 * S],
            [L.rTop, L.topThick * 0.44],
            [L.rTop, L.topThick * 0.70],
            [L.rTop - 0.009 * S, L.topThick - 0.004 * S],
            [L.rTop - 0.024 * S, L.topThick],
            [0, L.topThick]
        ];
        const topGeo = makeLatheProfile(topProfile, 28);
        const topMesh = markNamedPart(makeMesh('chabudai_tabletop', topGeo, matWood));
        topMesh.position.set(0, L.legH, 0);
        animGroup.add(topMesh);
        topGeo.dispose();

        const rimGeo = makeLatheProfile([
            [0, 0],
            [L.rTop * 0.84, 0],
            [L.rTop * 0.85, 0.012 * S],
            [0, 0.012 * S]
        ], 24);
        const underCollar = makeMesh('chabudai_under_collar', rimGeo, matDarkWood);
        underCollar.position.set(0, L.legH - 0.010 * S, 0);
        animGroup.add(underCollar);
        rimGeo.dispose();
    } else {
        const topMesh = markNamedPart(makeMesh(
            'chabudai_tabletop',
            makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.016 * S, 2, L.smooth),
            matWood
        ));
        topMesh.position.set(0, L.tableH - L.topThick * 0.5, 0);
        animGroup.add(topMesh);

        const underTrim = makeMesh(
            'chabudai_under_collar',
            makeRoundedBox(L.tableW - 0.06 * S, 0.014 * S, L.tableD - 0.06 * S, 0.006 * S, 1, 2.5),
            matDarkWood
        );
        underTrim.position.set(0, L.legH - 0.004 * S, 0);
        animGroup.add(underTrim);

        const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.topThick + 0.006 * S, 0.056 * S, 0.008 * S, 1, 2.5));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const cap = makeMesh(`chabudai_corner_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerCapGeo, matBrass);
                cap.position.set(sx * (L.tableW * 0.5 - 0.022 * S), L.tableH - L.topThick * 0.5, sz * (L.tableD * 0.5 - 0.022 * S));
                animGroup.add(cap);
            }
        }
        cornerCapGeo.dispose();
    }

    // ---- 2. Under-Table Apron Frame & Rear Detail ----
    const apronY = L.legH - L.apronH * 0.5 + 0.008 * S;
    const rearApron = markNamedPart(makeMesh(
        'chabudai_apron_back',
        makeRecessedPanel(L.frameW - 0.04 * S, L.apronH, L.apronThick, 0.012 * S, 0.012 * S, 0.004 * S),
        matDarkWood
    ));
    rearApron.rotation.y = Math.PI;
    rearApron.position.set(0, apronY, -L.frameD * 0.5 + 0.020 * S);
    animGroup.add(rearApron);

    const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.028 * S, 0.008 * S, 0.003 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        const rearPlate = makeMesh(`chabudai_rear_kanagu_${sx > 0 ? 'l' : 'r'}`, rearPlateGeo, matBrass);
        rearPlate.position.set(sx * (L.frameW * 0.30), apronY, -L.frameD * 0.5 + 0.005 * S);
        animGroup.add(rearPlate);

        const sideApron = makeMesh(
            `chabudai_apron_side_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(L.apronThick, L.apronH, L.frameD - 0.048 * S, 0.006 * S, 1, 2.5),
            matDarkWood
        );
        sideApron.position.set(sx * (L.frameW * 0.5 - 0.020 * S), apronY, 0);
        animGroup.add(sideApron);
    }
    rearPlateGeo.dispose();

    const frontRailW = Math.max(0.04 * S, (L.frameW - L.drawerW - 0.068 * S) * 0.5);
    for (const sx of [-1, 1]) {
        const frontRail = makeMesh(
            `chabudai_apron_front_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(frontRailW, L.apronH, L.apronThick, 0.006 * S, 1, 2.5),
            matDarkWood
        );
        frontRail.position.set(
            sx * (L.drawerW * 0.5 + 0.012 * S + frontRailW * 0.5),
            apronY,
            L.frameD * 0.5 - 0.020 * S
        );
        animGroup.add(frontRail);
    }

    // ---- 3. Four Turned Legs, Brass Ferrules, Folding-Stay Brackets & Stretchers ----
    const legGeo = makeLatheProfile([
        [0, 0],
        [0.019 * S, 0],
        [0.021 * S, 0.045 * S],
        [0.026 * S, 0.14 * S],
        [0.031 * S, 0.24 * S],
        [0.028 * S, L.legH + 0.010 * S],
        [0, L.legH + 0.010 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [0.022 * S, 0],
        [0.0235 * S, 0.042 * S],
        [0.020 * S, 0.048 * S],
        [0, 0.048 * S]
    ], 12);
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.042 * S, 0.034 * S, 0.006 * S, 1, 2.5));

    const legX = L.frameW * 0.5 - 0.028 * S;
    const legZ = L.frameD * 0.5 - 0.028 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * legX;
            const lz = sz * legZ;
            const leg = markNamedPart(makeMesh(`chabudai_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const ferrule = makeMesh(`chabudai_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(lx, 0, lz);
            const bracket = makeMesh(`chabudai_hinge_bracket_${tag}`, bracketGeo, matBrass);
            bracket.position.set(lx - sx * 0.010 * S, apronY - 0.006 * S, lz - sz * 0.010 * S);
            animGroup.add(leg, ferrule, bracket);

            makeStrutBetween(
                `chabudai_folding_stay_${tag}`,
                [lx, L.legH - 0.105 * S, lz],
                [lx, apronY, lz - sz * 0.095 * S],
                0.007 * S,
                matBrass,
                { parent: animGroup, embed: 0.012 * S }
            );
        }
        makeStrutBetween(
            `chabudai_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * legX, 0.082 * S, -legZ],
            [sx * legX, 0.082 * S, legZ],
            0.012 * S,
            matDarkWood,
            { parent: animGroup, embed: 0.015 * S }
        );
    }
    legGeo.dispose();
    ferruleGeo.dispose();
    bracketGeo.dispose();

    // ---- 4. Articulated Under-Table Tea Utensil Drawer (prismatic_slide) ----
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, apronY, L.frameD * 0.5 - 0.014 * S], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] },
        defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'chabudai_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.014 * S, L.drawerH * 0.76, 0.004 * S, { upAxis: '+y' }),
        matDarkWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'chabudai_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.drawerH + 0.008 * S, 0.018 * S, 0.005 * S, 2, 2.5)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.006 * S);

    const drawerEscutcheon = makeMesh(
        'chabudai_drawer_escutcheon',
        bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.026 * S, 0.006 * S, 0.003 * S, 1, 2.5)),
        matBrass
    );
    drawerEscutcheon.position.set(0, 0, 0.016 * S);

    const drawerPull = makeMesh(
        'chabudai_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.010 * S, 0.014 * S, 0.004 * S, 1, 2.5)),
        matBrass
    );
    drawerPull.position.set(0, -0.002 * S, 0.022 * S);

    const drawerCloth = makeMesh(
        'chabudai_drawer_cloth',
        makeRoundedBox(L.drawerW * 0.42, 0.014 * S, L.drawerD * 0.56, 0.005 * S, 1, 2.3),
        matCloth
    );
    drawerCloth.position.set(-L.drawerW * 0.20, -L.drawerH * 0.16, -L.drawerD * 0.50);

    const teaScoop = makeMesh(
        'chabudai_tea_scoop',
        makeTaperedTube([[0.04 * S, -L.drawerH * 0.18, -L.drawerD * 0.72], [0.06 * S, -L.drawerH * 0.16, -L.drawerD * 0.34], [0.055 * S, -L.drawerH * 0.12, -L.drawerD * 0.24]], [0.005 * S, 0.006 * S, 0.010 * S], 10, 6),
        matWood
    );
    drawerOff.add(drawerBox, drawerFront, drawerEscutcheon, drawerPull, drawerCloth, teaScoop);

    // ---- 5. Tabletop Storytelling: Kyusu Tea Set & Andon Lantern vs Minimal Runner ----
    if (hasTeaSet) {
        const trayX = 0.07 * S;
        const trayZ = 0.04 * S;
        const trayGroup = K.makeGroup('chabudai_tea_set_group');
        trayGroup.position.set(trayX, L.tableH, trayZ);
        trayGroup.rotation.y = 0.08;
        animGroup.add(trayGroup);

        const teaTray = markNamedPart(makeMesh(
            'chabudai_tea_tray',
            makeRecessedPanel(0.34 * S, 0.022 * S, 0.23 * S, 0.015 * S, 0.012 * S, 0.005 * S, { upAxis: '+y' }),
            matLacquer
        ));
        teaTray.position.set(0, 0.011 * S - 0.002 * S, 0);
        trayGroup.add(teaTray);

        const trayFloorY = 0.008 * S;

        // Kyusu Teapot
        const potX = -0.068 * S;
        const potZ = -0.012 * S;
        const potGeo = makeLatheProfile([
            [0, 0],
            [0.036 * S, 0],
            [0.056 * S, 0.026 * S],
            [0.058 * S, 0.052 * S],
            [0.044 * S, 0.076 * S],
            [0.030 * S, 0.084 * S],
            [0, 0.084 * S]
        ], 16);
        const potBody = markNamedPart(makeMesh('chabudai_teapot_body', potGeo, matCeramic));
        potBody.position.set(potX, trayFloorY, potZ);

        const lidGeo = makeLatheProfile([
            [0, 0],
            [0.032 * S, 0],
            [0.028 * S, 0.012 * S],
            [0.008 * S, 0.016 * S],
            [0.012 * S, 0.024 * S],
            [0, 0.028 * S]
        ], 14);
        const potLid = makeMesh('chabudai_teapot_lid', lidGeo, matCeramic);
        potLid.position.set(potX, trayFloorY + 0.080 * S, potZ);

        const potSpout = makeMesh(
            'chabudai_teapot_spout',
            makeTaperedTube(
                [[potX + 0.042 * S, trayFloorY + 0.042 * S, potZ + 0.012 * S], [potX + 0.074 * S, trayFloorY + 0.066 * S, potZ + 0.022 * S], [potX + 0.088 * S, trayFloorY + 0.082 * S, potZ + 0.026 * S]],
                [0.014 * S, 0.009 * S, 0.006 * S], 10, 8
            ),
            matCeramic
        );
        const potHandle = makeMesh(
            'chabudai_teapot_handle',
            makeTaperedTube(
                [[potX - 0.016 * S, trayFloorY + 0.054 * S, potZ - 0.042 * S], [potX - 0.036 * S, trayFloorY + 0.062 * S, potZ - 0.092 * S], [potX - 0.044 * S, trayFloorY + 0.066 * S, potZ - 0.118 * S]],
                [0.011 * S, 0.009 * S, 0.011 * S], 10, 8
            ),
            matDarkWood
        );
        trayGroup.add(potBody, potLid, potSpout, potHandle);
        potGeo.dispose();
        lidGeo.dispose();

        // Two Yunomi Teacups + Coasters + Matcha Liquid
        const cupGeo = makeLatheProfile([
            [0, 0],
            [0.020 * S, 0],
            [0.028 * S, 0.018 * S],
            [0.030 * S, 0.048 * S],
            [0.028 * S, 0.056 * S],
            [0.024 * S, 0.056 * S],
            [0.023 * S, 0.044 * S],
            [0, 0.044 * S]
        ], 14);
        const teaDiskGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.004 * S], [0, 0.004 * S]], 12);
        const coasterGeo = makeRoundedBox(0.076 * S, 0.008 * S, 0.076 * S, 0.004 * S, 1, 2.4);

        const cupSpots = [
            { tag: '1', x: 0.078 * S, z: -0.042 * S },
            { tag: '2', x: 0.072 * S, z: 0.046 * S }
        ];
        for (const spot of cupSpots) {
            const coaster = makeMesh(`chabudai_coaster_${spot.tag}`, coasterGeo, matDarkWood);
            coaster.position.set(spot.x, trayFloorY + 0.004 * S, spot.z);
            const cup = makeMesh(`chabudai_teacup_${spot.tag}`, cupGeo, matCeramic);
            cup.position.set(spot.x, trayFloorY + 0.007 * S, spot.z);
            const tea = makeMesh(`chabudai_tea_liquid_${spot.tag}`, teaDiskGeo, matTea);
            tea.position.set(spot.x, trayFloorY + 0.052 * S, spot.z);
            trayGroup.add(coaster, cup, tea);
        }
        cupGeo.dispose();
        teaDiskGeo.dispose();
        coasterGeo.dispose();

        // Compact Andon Tabletop Lantern (localized warm emissive in nightMode)
        const lanX = -L.tableW * 0.24;
        const lanZ = -L.frameD * 0.22;
        const lanW = 0.115 * S;
        const lanH = 0.195 * S;
        const lanBase = markNamedPart(makeMesh('chabudai_andon_base', makeRoundedBox(lanW + 0.022 * S, 0.020 * S, lanW + 0.022 * S, 0.006 * S, 1, 2.5), matDarkWood));
        lanBase.position.set(lanX, L.tableH + 0.010 * S - 0.002 * S, lanZ);
        const lanCap = makeMesh('chabudai_andon_cap', makeRoundedBox(lanW + 0.026 * S, 0.018 * S, lanW + 0.026 * S, 0.006 * S, 1, 2.5), matDarkWood);
        lanCap.position.set(lanX, L.tableH + lanH + 0.016 * S, lanZ);
        const lanShade = markNamedPart(makeMesh('chabudai_andon_shade', makeRoundedBox(lanW - 0.010 * S, lanH - 0.012 * S, lanW - 0.010 * S, 0.008 * S, 1, 2.5), matPaperGlow, false));
        lanShade.position.set(lanX, L.tableH + 0.016 * S + lanH * 0.5, lanZ);
        const lanHandle = makeMesh('chabudai_andon_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.5)), matBrass);
        lanHandle.position.set(lanX, L.tableH + lanH + 0.030 * S, lanZ);
        animGroup.add(lanBase, lanCap, lanShade, lanHandle);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const px = lanX + sx * (lanW * 0.5);
                const pz = lanZ + sz * (lanW * 0.5);
                makeStrutBetween(
                    `chabudai_andon_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [px, L.tableH + 0.014 * S, pz],
                    [px, L.tableH + lanH + 0.016 * S, pz],
                    0.007 * S,
                    matDarkWood,
                    { parent: animGroup, embed: 0.008 * S }
                );
            }
        }

        mountSurfaceDecal('chabudai_andon_crest', lanShade, matLanternMotif, [0.072 * S, 0.072 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    } else {
        const runnerLen = tableShape === 'round' ? L.tableW * 0.78 : L.tableW * 0.84;
        const runner = markNamedPart(makeMesh(
            'chabudai_runner',
            makeRoundedBox(runnerLen, 0.006 * S, 0.22 * S, 0.003 * S, 1, 2.4),
            matCloth
        ));
        runner.position.set(0, L.tableH + 0.003 * S - 0.001 * S, 0);
        animGroup.add(runner);

        const cX = -0.14 * S;
        const cZ = -0.04 * S;
        const holderGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.038 * S, 0.014 * S], [0.026 * S, 0.022 * S], [0, 0.022 * S]], 14);
        const holder = makeMesh('chabudai_candle_holder', holderGeo, matCeramic);
        holder.position.set(cX, L.tableH + 0.004 * S, cZ);
        const waxGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.017 * S, 0.056 * S], [0, 0.056 * S]], 12);
        const wax = makeMesh('chabudai_candle_wax', waxGeo, matCeramic);
        wax.position.set(cX, L.tableH + 0.022 * S, cZ);
        const flameGeo = makeLatheProfile([[0, 0], [0.007 * S, 0.008 * S], [0.005 * S, 0.020 * S], [0, 0.028 * S]], 8);
        const flame = makeMesh('chabudai_candle_flame', flameGeo, matPaperGlow, false);
        flame.position.set(cX, L.tableH + 0.076 * S, cZ);
        animGroup.add(holder, wax, flame);
        holderGeo.dispose();
        waxGeo.dispose();
        flameGeo.dispose();
    }

    // ---- 6. Hardware Sockets & Analytical Physics Collider ----
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot', animGroup, [L.tableW * 0.22, L.tableH, L.frameD * 0.22], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.010 * S, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_chabudai_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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