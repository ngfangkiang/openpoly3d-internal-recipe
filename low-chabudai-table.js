// Asset: low_chabudai_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Traditional Japanese low chabudai floor table with sliding tea-utensil drawer, kyusu tea set, and miniature andon lantern.

export const meta = {
    id: 'low_chabudai_table',
    name: 'Low Chabudai Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['low_table', 'openable_drawer', 'surface_placement', 'tea_ceremony'],
    sceneTags: ['chabudai', 'table', 'japanese', 'tatami', 'furniture', 'interior', 'wood', 'tea', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'keyaki_lacquer', options: ['keyaki_lacquer', 'hinoki_natural', 'kuro_urushi'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.16, min: 0.92, max: 1.40, step: 0.08 },
        tableProps: { type: 'select', group: 'structure', default: 'tea_and_lantern', options: ['tea_and_lantern', 'tea_only', 'lantern_only', 'bare_table'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Keyaki Tea Chabudai', values: { colorway: 'keyaki_lacquer', accentColor: '', widthSpan: 1.16, tableProps: 'tea_and_lantern', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Hinoki Table', values: { colorway: 'hinoki_natural', accentColor: '', widthSpan: 0.92, tableProps: 'bare_table', openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Urushi Banquet', values: { colorway: 'kuro_urushi', accentColor: '', widthSpan: 1.40, tableProps: 'tea_and_lantern', openAmount: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Evening Andon Glow', values: { colorway: 'kuro_urushi', accentColor: '#FF9E2C', widthSpan: 1.16, tableProps: 'lantern_only', openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Morning Matcha Setup', values: { colorway: 'hinoki_natural', accentColor: '#FF9E2C', widthSpan: 1.24, tableProps: 'tea_only', openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['zabuton_floor_cushion', 'shoji_sliding_screen', 'tatami_floor_mat', 'tokonoma_tea_shelf'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['keyaki_lacquer', 'hinoki_natural', 'kuro_urushi'], 'keyaki_lacquer');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.92, 1.40, 1.16);
    const tableProps = pick(options.tableProps, ['tea_and_lantern', 'tea_only', 'lantern_only', 'bare_table'], 'tea_and_lantern');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, tableProps, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        keyaki_lacquer: { wood: '#8B542E', darkWood: '#5A341B', metal: '#C99B49', cloth: '#D8CEBA', ceramic: '#4B6352', tray: '#3B2316', tea: '#6B8E3D', glow: '#FFAD42' },
        hinoki_natural: { wood: '#D6B68A', darkWood: '#9A784E', metal: '#585F69', cloth: '#E6DFD1', ceramic: '#6A8E8B', tray: '#6E4C2C', tea: '#7AA346', glow: '#FFE299' },
        kuro_urushi: { wood: '#2B2424', darkWood: '#4C1E1E', metal: '#D4A24C', cloth: '#C8B8A2', ceramic: '#B83932', tray: '#1F1818', tea: '#6E943F', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.keyaki_lacquer;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasTeaSet = tableProps === 'tea_and_lantern' || tableProps === 'tea_only';
    const hasAndonLantern = tableProps === 'tea_and_lantern' || tableProps === 'lantern_only';

    const L = strictLayout({
        S,
        tableW: widthSpan * S,
        tableD: 0.78 * S,
        tableH: 0.36 * S,
        topThick: 0.048 * S,
        apronH: 0.092 * S,
        legH: 0.318 * S,
        legInsetX: 0.095 * S,
        legInsetZ: 0.095 * S,
        apronInset: 0.068 * S,
        drawerW: Math.min(0.42, widthSpan * 0.40) * S,
        drawerH: 0.072 * S,
        drawerD: 0.42 * S,
        drawerStroke: 0.24 * S,
        stretcherY: 0.095 * S,
        smoothness: roleProfile.smoothness || 2.35
    });

    const apronY = L.tableH - L.topThick - L.apronH * 0.5 + 0.004 * S;

    const matWood = makeMat('mat_chabudai_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.66, metalness: 0.03, clearcoat: 0.22, clearcoatRoughness: 0.38, weathering: 'subtle'
    });
    const matDarkWood = makeMat('mat_chabudai_dark_wood', 'secondary_trim', {
        color: pal.darkWood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matMetal = makeMat('mat_chabudai_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCloth = makeMat('mat_chabudai_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matCeramic = makeMat('mat_chabudai_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.36, metalness: 0.06, clearcoat: 0.35, clearcoatRoughness: 0.24
    });
    const matTray = makeMat('mat_chabudai_tray', 'secondary_trim', {
        color: pal.tray, roughness: 0.42, metalness: 0.05, clearcoat: 0.40, clearcoatRoughness: 0.22
    });
    const matTea = makeMat('mat_chabudai_tea', 'primary_surface', {
        color: pal.tea, roughness: 0.14, metalness: 0.08
    });
    const matGlow = makeMat('mat_chabudai_glow', 'emissive_core', {
        color: '#FFF6E2', roughness: 0.46, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matTrayCrest = makeCanvasDecal('mat_chabudai_tray_crest', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.42;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.016;
        for (let i = 0; i < 3; i++) {
            const rr = r * (0.72 - i * 0.22);
            ctx.beginPath();
            ctx.arc(cx, cy + r * 0.14, rr, Math.PI * 1.15, Math.PI * 1.85);
            ctx.stroke();
        }
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy - r * 0.26, r * 0.10, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.keyaki_lacquer;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chabudai_wood) matByName.mat_chabudai_wood.color.set(p.wood);
        if (matByName.mat_chabudai_dark_wood) matByName.mat_chabudai_dark_wood.color.set(p.darkWood);
        if (matByName.mat_chabudai_metal) matByName.mat_chabudai_metal.color.set(p.metal);
        if (matByName.mat_chabudai_cloth) matByName.mat_chabudai_cloth.color.set(p.cloth);
        if (matByName.mat_chabudai_ceramic) matByName.mat_chabudai_ceramic.color.set(p.ceramic);
        if (matByName.mat_chabudai_tray) matByName.mat_chabudai_tray.color.set(p.tray);
        if (matByName.mat_chabudai_glow) {
            setDayEmissive(matByName.mat_chabudai_glow, g, 0.22);
            setNightEmissive(matByName.mat_chabudai_glow, g, 1.55);
        }
    });

    // --- Primary: Tabletop & Stepped Under-Bevel ---
    const tabletop = markNamedPart(makeMesh(
        'chabudai_tabletop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.020 * S, 2, L.smoothness)),
        matWood
    ));
    tabletop.position.set(0, L.tableH - L.topThick * 0.5, 0);
    animGroup.add(tabletop);

    const underBevel = makeMesh(
        'chabudai_under_bevel',
        makeRoundedBox(L.tableW - 0.056 * S, 0.022 * S, L.tableD - 0.056 * S, 0.008 * S, 2, 2.4),
        matDarkWood
    );
    underBevel.position.set(0, L.tableH - L.topThick - 0.006 * S, 0);
    animGroup.add(underBevel);

    // --- Secondary: Recessed Aprons (Front Wings, Side Panels, Rear Framed Panel) ---
    const apronSpanX = L.tableW - L.apronInset * 2;
    const apronSpanZ = L.tableD - L.apronInset * 2;
    const apronBack = markNamedPart(makeMesh(
        'chabudai_apron_back',
        makeRecessedPanel(apronSpanX, L.apronH, 0.032 * S, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }),
        matDarkWood
    ));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, apronY, -L.tableD * 0.5 + L.apronInset);
    animGroup.add(apronBack);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pin = makeMesh(`chabudai_rear_pin_${tag}`, makeRoundedBox(0.055 * S, 0.022 * S, 0.012 * S, 0.004 * S, 1, 2.5), matMetal);
        pin.position.set(sgn * (apronSpanX * 0.34), apronY, -L.tableD * 0.5 + L.apronInset - 0.018 * S);
        animGroup.add(pin);

        const sideApron = markNamedPart(makeMesh(
            `chabudai_apron_side_${tag}`,
            makeRecessedPanel(0.032 * S, L.apronH, apronSpanZ - 0.02 * S, 0.020 * S, 0.013 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matDarkWood
        ));
        sideApron.position.set(sgn * (L.tableW * 0.5 - L.apronInset), apronY, 0);
        animGroup.add(sideApron);

        const wingW = Math.max(0.08 * S, (apronSpanX - L.drawerW - 0.024 * S) * 0.5);
        const wingX = sgn * (L.drawerW * 0.5 + 0.012 * S + wingW * 0.5);
        const frontWing = makeMesh(
            `chabudai_apron_front_${tag}`,
            makeRoundedBox(wingW, L.apronH, 0.030 * S, 0.006 * S, 1, 2.5),
            matDarkWood
        );
        frontWing.position.set(wingX, apronY, L.tableD * 0.5 - L.apronInset);
        animGroup.add(frontWing);
    }

    // --- Legs, Brass Ferrules, Corner Hardware & Stretchers ---
    const rLegBot = 0.022 * S;
    const rLegMid = 0.033 * S;
    const rLegTop = 0.038 * S;
    const legGeo = makeLatheProfile([
        [0, 0],
        [rLegBot, 0],
        [rLegBot * 1.08, 0.035 * S],
        [rLegMid, L.legH * 0.52],
        [rLegTop, L.legH * 0.88],
        [rLegTop * 0.94, L.legH],
        [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [rLegBot + 0.0025 * S, 0],
        [rLegBot * 1.12 + 0.0025 * S, 0.044 * S],
        [0, 0.044 * S]
    ], 12);

    const legXPos = L.tableW * 0.5 - L.legInsetX;
    const legZPos = L.tableD * 0.5 - L.legInsetZ;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * legXPos;
            const lz = sz * legZPos;
            const leg = markNamedPart(makeMesh(`chabudai_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const ferrule = makeMesh(`chabudai_ferrule_${tag}`, ferruleGeo, matMetal);
            ferrule.position.set(lx, 0, lz);
            const bracket = makeMesh(
                `chabudai_corner_bracket_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.056 * S, 0.007 * S, 1, 2.5)),
                matMetal
            );
            bracket.position.set(sx * (L.tableW * 0.5 - L.apronInset), apronY, sz * (L.tableD * 0.5 - L.apronInset));
            animGroup.add(leg, ferrule, bracket);
        }
        makeStrutBetween(
            `chabudai_stretcher_side_${sx > 0 ? 'l' : 'r'}`,
            [sx * legXPos, L.stretcherY, -legZPos],
            [sx * legXPos, L.stretcherY, legZPos],
            0.015 * S, matDarkWood, { parent: animGroup, embed: 0.015 * S }
        );
    }
    makeStrutBetween(
        'chabudai_stretcher_back',
        [-legXPos, L.stretcherY + 0.012 * S, -legZPos],
        [legXPos, L.stretcherY + 0.012 * S, -legZPos],
        0.014 * S, matDarkWood, { parent: animGroup, embed: 0.015 * S }
    );
    legGeo.dispose();
    ferruleGeo.dispose();

    // --- Articulated Sliding Front Tea-Utensil Drawer (prismatic_slide) ---
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, apronY, L.tableD * 0.5 - L.apronInset], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] },
        defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'chabudai_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = markNamedPart(makeMesh(
        'chabudai_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.012 * S, 0.022 * S, 0.006 * S, 2, 2.5)),
        matWood
    ));
    drawerFront.position.set(0, 0, 0.007 * S);

    const drawerPlate = makeMesh(
        'chabudai_drawer_backplate',
        makeRoundedBox(0.115 * S, 0.036 * S, 0.008 * S, 0.003 * S, 1, 2.6),
        matMetal
    );
    drawerPlate.position.set(0, 0, 0.021 * S);

    const pullPts = [
        [-0.038 * S, 0, 0.018 * S],
        [-0.038 * S, 0, 0.036 * S],
        [0, 0, 0.039 * S],
        [0.038 * S, 0, 0.036 * S],
        [0.038 * S, 0, 0.018 * S]
    ];
    const drawerPull = makeMesh(
        'chabudai_drawer_pull',
        makeTaperedTube(pullPts, 0.006 * S, 14, 8),
        matMetal
    );

    const drawerCloth = makeMesh(
        'chabudai_drawer_cloth',
        makeRoundedBox(L.drawerW * 0.42, 0.018 * S, L.drawerD * 0.36, 0.007 * S, 2, 2.2),
        matCloth
    );
    drawerCloth.position.set(-L.drawerW * 0.18, -L.drawerH * 0.22, -L.drawerD * 0.36);
    drawerCloth.rotation.y = (rand() - 0.5) * 0.08;

    const scoopPts = [
        [L.drawerW * 0.14, -L.drawerH * 0.28, -L.drawerD * 0.62],
        [L.drawerW * 0.16, -L.drawerH * 0.25, -L.drawerD * 0.38],
        [L.drawerW * 0.18, -L.drawerH * 0.20, -L.drawerD * 0.22]
    ];
    const drawerScoop = makeMesh(
        'chabudai_drawer_scoop',
        makeTaperedTube(scoopPts, [0.004 * S, 0.005 * S, 0.008 * S], 10, 6, { profile: 'strap', aspect: 0.45 }),
        matDarkWood
    );
    drawerOff.add(drawerBox, drawerFront, drawerPlate, drawerPull, drawerCloth, drawerScoop);

    // --- Optional Structure 1: Traditional Japanese Tea Set ---
    if (hasTeaSet) {
        const runner = markNamedPart(makeMesh(
            'chabudai_linen_runner',
            makeRoundedBox(0.32 * S, 0.007 * S, L.tableD - 0.07 * S, 0.003 * S, 1, 2.5),
            matCloth
        ));
        runner.position.set(L.tableW * 0.12, L.tableH + 0.002 * S, 0);
        animGroup.add(runner);

        const trayW = 0.36 * S, trayH = 0.024 * S, trayD = 0.26 * S;
        const trayX = L.tableW * 0.10, trayZ = -0.02 * S;
        const teaTray = markNamedPart(makeMesh(
            'chabudai_tea_tray',
            makeRecessedPanel(trayW, trayH, trayD, 0.016 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' }),
            matTray
        ));
        teaTray.position.set(trayX, L.tableH + trayH * 0.5 + 0.004 * S, trayZ);
        animGroup.add(teaTray);

        mountSurfaceDecal('chabudai_tray_crest_decal', teaTray, matTrayCrest, [0.12 * S, 0.12 * S], {
            face: '+y', shape: 'circle', insideRecess: true, recessDepth: 0.014 * S, surfaceOffset: 0.0045
        });

        const trayFloorY = L.tableH + 0.014 * S;
        const potX = trayX - 0.065 * S, potZ = trayZ - 0.02 * S;
        const potGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.062 * S, 0.026 * S], [0.064 * S, 0.056 * S],
            [0.048 * S, 0.082 * S], [0.036 * S, 0.088 * S], [0, 0.088 * S]
        ], 14);
        const potMesh = markNamedPart(makeMesh('chabudai_kyusu_teapot', potGeo, matCeramic));
        potMesh.position.set(potX, trayFloorY - 0.002 * S, potZ);

        const lidGeo = makeLatheProfile([
            [0, 0], [0.038 * S, 0], [0.034 * S, 0.012 * S], [0.012 * S, 0.020 * S],
            [0.016 * S, 0.030 * S], [0, 0.034 * S]
        ], 12);
        const potLid = makeMesh('chabudai_teapot_lid', lidGeo, matMetal);
        potLid.position.set(potX, trayFloorY + 0.082 * S, potZ);

        const spoutPts = [
            [potX + 0.048 * S, trayFloorY + 0.044 * S, potZ],
            [potX + 0.078 * S, trayFloorY + 0.064 * S, potZ],
            [potX + 0.095 * S, trayFloorY + 0.086 * S, potZ]
        ];
        const potSpout = makeMesh('chabudai_teapot_spout', makeTaperedTube(spoutPts, [0.014 * S, 0.010 * S, 0.007 * S], 10, 8), matCeramic);

        const handlePts = [
            [potX, trayFloorY + 0.076 * S, potZ - 0.042 * S],
            [potX, trayFloorY + 0.132 * S, potZ - 0.034 * S],
            [potX, trayFloorY + 0.148 * S, potZ],
            [potX, trayFloorY + 0.132 * S, potZ + 0.034 * S],
            [potX, trayFloorY + 0.076 * S, potZ + 0.042 * S]
        ];
        const potHandle = makeMesh('chabudai_teapot_handle', makeTaperedTube(handlePts, 0.0055 * S, 14, 8), matMetal);
        animGroup.add(potMesh, potLid, potSpout, potHandle);
        potGeo.dispose();
        lidGeo.dispose();

        const coasterGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.044 * S, 0.008 * S], [0, 0.008 * S]], 12);
        const cupGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.032 * S, 0.028 * S], [0.034 * S, 0.062 * S],
            [0.029 * S, 0.062 * S], [0.026 * S, 0.046 * S], [0, 0.046 * S]
        ], 12);
        const teaDiscGeo = makeLatheProfile([[0, 0], [0.027 * S, 0], [0.027 * S, 0.005 * S], [0, 0.005 * S]], 12);

        const cupSpots = [
            [trayX + 0.088 * S, trayZ + 0.046 * S],
            [trayX + 0.095 * S, trayZ - 0.052 * S]
        ];
        for (const [idx, spot] of cupSpots.entries()) {
            const coaster = makeMesh(`chabudai_coaster_${idx + 1}`, coasterGeo, matDarkWood);
            coaster.position.set(spot[0], trayFloorY - 0.001 * S, spot[1]);
            const cup = markNamedPart(makeMesh(`chabudai_yunomi_cup_${idx + 1}`, cupGeo, matCeramic));
            cup.position.set(spot[0], trayFloorY + 0.006 * S, spot[1]);
            cup.rotation.y = (rand() - 0.5) * 0.25;
            const teaDisc = makeMesh(`chabudai_tea_liquid_${idx + 1}`, teaDiscGeo, matTea);
            teaDisc.position.set(spot[0], trayFloorY + 0.050 * S, spot[1]);
            animGroup.add(coaster, cup, teaDisc);
        }
        coasterGeo.dispose();
        cupGeo.dispose();
        teaDiscGeo.dispose();
    }

    // --- Optional Structure 2: Tabletop Miniature Andon Shoji Lantern ---
    if (hasAndonLantern) {
        const lanX = -L.tableW * 0.34;
        const lanZ = -L.tableD * 0.22;
        const lanW = 0.135 * S;
        const lanH = 0.23 * S;

        const lanBase = markNamedPart(makeMesh(
            'chabudai_andon_base',
            makeRoundedBox(lanW + 0.022 * S, 0.024 * S, lanW + 0.022 * S, 0.007 * S, 2, 2.5),
            matDarkWood
        ));
        lanBase.position.set(lanX, L.tableH + 0.010 * S, lanZ);
        animGroup.add(lanBase);

        const lanCore = markNamedPart(makeMesh(
            'chabudai_andon_washi_core',
            makeRoundedBox(lanW - 0.018 * S, lanH - 0.026 * S, lanW - 0.018 * S, 0.008 * S, 2, 2.4),
            matGlow,
            false
        ));
        lanCore.position.set(lanX, L.tableH + 0.020 * S + (lanH - 0.026 * S) * 0.5, lanZ);
        animGroup.add(lanCore);

        const postOff = lanW * 0.5 - 0.004 * S;
        for (const [idx, [px, pz]] of [[-postOff, -postOff], [postOff, -postOff], [-postOff, postOff], [postOff, postOff]].entries()) {
            const post = makeMesh(
                `chabudai_andon_post_${idx}`,
                makeRoundedBox(0.016 * S, lanH, 0.016 * S, 0.004 * S, 1, 2.5),
                matDarkWood
            );
            post.position.set(lanX + px, L.tableH + 0.016 * S + lanH * 0.5, lanZ + pz);
            animGroup.add(post);
        }

        const lanBand = makeMesh(
            'chabudai_andon_mid_band',
            makeRoundedBox(lanW + 0.014 * S, 0.014 * S, lanW + 0.014 * S, 0.004 * S, 1, 2.5),
            matDarkWood
        );
        lanBand.position.set(lanX, L.tableH + 0.020 * S + lanH * 0.50, lanZ);

        const lanCap = markNamedPart(makeMesh(
            'chabudai_andon_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(lanW + 0.032 * S, 0.022 * S, lanW + 0.032 * S, 0.007 * S, 2, 2.5)),
            matDarkWood
        ));
        lanCap.position.set(lanX, L.tableH + 0.018 * S + lanH, lanZ);

        const handleLoopPts = [
            [lanX - 0.034 * S, L.tableH + 0.024 * S + lanH, lanZ],
            [lanX - 0.028 * S, L.tableH + 0.056 * S + lanH, lanZ],
            [lanX, L.tableH + 0.066 * S + lanH, lanZ],
            [lanX + 0.028 * S, L.tableH + 0.056 * S + lanH, lanZ],
            [lanX + 0.034 * S, L.tableH + 0.024 * S + lanH, lanZ]
        ];
        const lanHandle = makeMesh('chabudai_andon_handle', makeTaperedTube(handleLoopPts, 0.005 * S, 12, 8), matMetal);
        animGroup.add(lanBand, lanCap, lanHandle);
    }

    // --- Sockets & Analytical Colliders ---
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot', animGroup, [L.tableW * 0.24, L.tableH, L.tableD * 0.22], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -L.drawerH * 0.16, -L.drawerD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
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