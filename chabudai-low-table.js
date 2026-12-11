// Asset: chabudai_low_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Traditional Japanese low wooden chabudai table with slide-out tea drawer, brass kanagu hardware, and optional tetsubin tea set & mini andon lantern.

export const meta = {
    id: 'chabudai_low_table',
    name: 'Low Wooden Chabudai Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['low_dining_table', 'openable_drawer', 'surface_placement'],
    sceneTags: ['chabudai', 'table', 'furniture', 'interior', 'japanese', 'wood', 'tea', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hinoki_warm', options: ['hinoki_warm', 'keyaki_lacquer', 'charred_yakisugi'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.10, min: 0.90, max: 1.35, step: 0.05 },
        hasTeaSet: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hinoki Tea Chabudai', values: { colorway: 'hinoki_warm', accentColor: '', widthSpan: 1.10, hasTeaSet: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bare Table', values: { colorway: 'hinoki_warm', accentColor: '', widthSpan: 0.90, hasTeaSet: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Keyaki Banquet Table', values: { colorway: 'keyaki_lacquer', accentColor: '', widthSpan: 1.35, hasTeaSet: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Lantern Tea', values: { colorway: 'charred_yakisugi', accentColor: '#FF9E2C', widthSpan: 1.15, hasTeaSet: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Drawer Minimal', values: { colorway: 'keyaki_lacquer', accentColor: '#FF3B6B', widthSpan: 1.25, hasTeaSet: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['zabuton_floor_cushion', 'shoji_sliding_screen', 'andon_floor_lantern', 'tatami_tea_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hinoki_warm', 'keyaki_lacquer', 'charred_yakisugi'], 'hinoki_warm');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.90, 1.35, 1.10);
    const hasTeaSet = options.hasTeaSet !== undefined ? Boolean(options.hasTeaSet) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasTeaSet, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hinoki_warm: {
            wood: '#B07B4A', trim: '#6E4726', brass: '#D4A24C', iron: '#343A42',
            ceramic: '#E8E2D2', tea: '#4E7A3E', woven: '#C8B07B', washi: '#FFF4DC', glow: '#FF9E2C'
        },
        keyaki_lacquer: {
            wood: '#7E3E26', trim: '#4A2215', brass: '#DFB054', iron: '#2A2E35',
            ceramic: '#2F5C58', tea: '#5B8B46', woven: '#B79C68', washi: '#FFF1D2', glow: '#FFB347'
        },
        charred_yakisugi: {
            wood: '#3E3632', trim: '#25201D', brass: '#C99642', iron: '#1E2228',
            ceramic: '#D8CFC0', tea: '#4C7A3D', woven: '#8E7B58', washi: '#FFEEC8', glow: '#FF8C24'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.hinoki_warm;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tableW: widthSpan * S,
        tableH: 0.34 * S,
        tableD: 0.72 * S,
        topThick: 0.044 * S,
        apronH: 0.078 * S,
        apronInset: 0.068 * S,
        legH: 0.306 * S,
        legInsetX: 0.088 * S,
        legInsetZ: 0.086 * S,
        stretcherY: 0.082 * S,
        drawerW: Math.min(0.42, widthSpan * 0.42) * S,
        drawerH: 0.064 * S,
        drawerD: 0.36 * S,
        drawerStroke: 0.22 * S,
        rLegTop: 0.028 * S,
        rLegBot: 0.017 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_chabudai_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_chabudai_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.64, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_chabudai_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_chabudai_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.85, microKind: 'metal'
    });
    const matCeramic = makeMat('mat_chabudai_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.14, metalness: 0.06, clearcoat: 0.65, clearcoatRoughness: 0.12
    });
    const matTea = makeMat('mat_chabudai_tea', 'glass_clear', {
        color: pal.tea, roughness: 0.12, metalness: 0.08
    });
    const matWoven = makeMat('mat_chabudai_woven', 'cloth_accent', {
        color: pal.woven, roughness: 0.86, metalness: 0.0, microKind: 'woven_basket'
    });
    const matWashi = makeMat('mat_chabudai_washi', 'emissive_core', {
        color: pal.washi, roughness: 0.78, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_chabudai_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#3B2512';
        ctx.lineWidth = Math.max(4, w * 0.035);
        ctx.strokeRect(w * 0.08, h * 0.14, w * 0.84, h * 0.72);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, h * 0.22, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#3B2512';
        ctx.font = `bold ${Math.round(h * 0.26)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('茶', w * 0.5, h * 0.52, w * 0.65);
    }, { width: 256, height: 128, roughness: 0.35, metalness: 0.25, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hinoki_warm;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chabudai_wood) matByName.mat_chabudai_wood.color.set(p.wood);
        if (matByName.mat_chabudai_trim) matByName.mat_chabudai_trim.color.set(p.trim);
        if (matByName.mat_chabudai_brass) matByName.mat_chabudai_brass.color.set(p.brass);
        if (matByName.mat_chabudai_iron) matByName.mat_chabudai_iron.color.set(p.iron);
        if (matByName.mat_chabudai_ceramic) matByName.mat_chabudai_ceramic.color.set(p.ceramic);
        if (matByName.mat_chabudai_tea) matByName.mat_chabudai_tea.color.set(p.tea);
        if (matByName.mat_chabudai_woven) matByName.mat_chabudai_woven.color.set(p.woven);
        if (matByName.mat_chabudai_washi) {
            matByName.mat_chabudai_washi.color.set(p.washi);
            setDayEmissive(matByName.mat_chabudai_washi, g, 0.22);
            setNightEmissive(matByName.mat_chabudai_washi, g, 1.45);
        }
    });

    // Primary: Tabletop & Woven Runner
    const topGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.018 * S, 2, L.smooth));
    const topMesh = markNamedPart(makeMesh('chabudai_tabletop', topGeo, matWood));
    topMesh.position.set(0, L.tableH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);

    const runnerMesh = markNamedPart(makeMesh('chabudai_runner', makeRoundedBox(L.tableW * 0.78, 0.008 * S, L.tableD * 0.44, 0.003 * S, 1, 2.6), matWoven));
    runnerMesh.position.set(0, L.tableH + 0.003 * S, 0);
    animGroup.add(runnerMesh);

    // Corner Brass Kanagu Brackets
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const brk = makeMesh(`chabudai_corner_brass_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.topThick + 0.008 * S, 0.068 * S, 0.008 * S, 1, 2.5)), matBrass);
            brk.position.set(sx * (L.tableW * 0.5 - 0.029 * S), L.tableH - L.topThick * 0.5, sz * (L.tableD * 0.5 - 0.029 * S));
            animGroup.add(brk);
        }
    }

    // Secondary: Continuous Recessed Apron Frame & Rear Detail
    const apronY = L.tableH - L.topThick - L.apronH * 0.5 + 0.008 * S;
    const innerSpanX = L.tableW - L.apronInset * 2;
    const innerSpanZ = L.tableD - L.apronInset * 2;

    const apronBack = markNamedPart(makeMesh('chabudai_apron_back', makeRecessedPanel(innerSpanX, L.apronH, 0.032 * S, 0.018 * S, 0.012 * S, 0.005 * S), matTrim));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, apronY, -L.tableD * 0.5 + L.apronInset);
    animGroup.add(apronBack);

    const rearPlaque = makeMesh('chabudai_rear_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.046 * S, 0.010 * S, 0.003 * S, 1, 2.6)), matBrass);
    mountOnBounds(rearPlaque, apronBack, '-z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('chabudai_rear_crest_decal', rearPlaque, matPlaqueDecal, [0.095 * S, 0.038 * S], { face: '-z', surfaceOffset: 0.0045 });

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideApron = markNamedPart(makeMesh(`chabudai_apron_side_${tag}`, makeRecessedPanel(0.032 * S, L.apronH, innerSpanZ, 0.018 * S, 0.012 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' }), matTrim));
        sideApron.position.set(sx * (L.tableW * 0.5 - L.apronInset), apronY, 0);
        animGroup.add(sideApron);

        const flankW = Math.max(0.08 * S, (innerSpanX - L.drawerW - 0.024 * S) * 0.5);
        const frontFlank = makeMesh(`chabudai_apron_front_${tag}`, makeRoundedBox(flankW, L.apronH, 0.030 * S, 0.006 * S, 1, 2.5), matTrim);
        frontFlank.position.set(sx * (L.drawerW * 0.5 + 0.012 * S + flankW * 0.5), apronY, L.tableD * 0.5 - L.apronInset);
        animGroup.add(frontFlank);
    }

    const drawerPocket = makeMesh('chabudai_drawer_pocket', makeRoundedBox(L.drawerW + 0.024 * S, L.apronH - 0.008 * S, L.drawerD + 0.03 * S, 0.006 * S, 1, 2.6), matTrim);
    drawerPocket.position.set(0, apronY + 0.004 * S, L.tableD * 0.5 - L.apronInset - L.drawerD * 0.5 - 0.018 * S);
    animGroup.add(drawerPocket);

    // Turned Legs, Brass Ferrules, Stretchers & Corner Braces
    const legGeo = makeLatheProfile([
        [0, 0], [L.rLegBot, 0], [L.rLegBot * 1.12, 0.045 * S], [L.rLegTop * 0.92, L.legH * 0.55],
        [L.rLegTop * 1.08, L.legH * 0.86], [L.rLegTop, L.legH], [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [L.rLegBot + 0.002 * S, 0], [L.rLegBot * 1.15 + 0.002 * S, 0.044 * S], [0, 0.044 * S]
    ], 12);

    const legX = L.tableW * 0.5 - L.legInsetX;
    const legZ = L.tableD * 0.5 - L.legInsetZ;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * legX;
            const lz = sz * legZ;
            const leg = markNamedPart(makeMesh(`chabudai_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const ferrule = makeMesh(`chabudai_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(lx, 0, lz);
            animGroup.add(leg, ferrule);

            makeStrutBetween(
                `chabudai_brace_${tag}`,
                [lx, L.legH - 0.075 * S, lz],
                [lx - sx * 0.068 * S, apronY - 0.012 * S, lz - sz * 0.065 * S],
                0.011 * S, matTrim, { parent: animGroup, embed: 0.014 * S }
            );
        }
        makeStrutBetween(
            `chabudai_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * legX, L.stretcherY, -legZ],
            [sx * legX, L.stretcherY, legZ],
            0.013 * S, matTrim, { parent: animGroup, embed: 0.016 * S }
        );
    }
    makeStrutBetween(
        'chabudai_stretcher_back',
        [-legX, L.stretcherY, -legZ],
        [legX, L.stretcherY, -legZ],
        0.013 * S, matTrim, { parent: animGroup, embed: 0.016 * S }
    );
    legGeo.dispose();
    ferruleGeo.dispose();

    // Articulated Slide-Out Tea Drawer (Prismatic Slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, apronY - 0.002 * S, L.tableD * 0.5 - L.apronInset], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh('chabudai_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.74, 0.004 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh('chabudai_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.010 * S, 0.020 * S, 0.006 * S, 2, 2.5)), matWood);
    drawerFront.position.set(0, 0, 0.008 * S);

    const drawerPlate = makeMesh('chabudai_drawer_backplate', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.030 * S, 0.008 * S, 0.003 * S, 1, 2.6)), matBrass);
    drawerPlate.position.set(0, 0, 0.021 * S);

    const drawerPull = makeMesh('chabudai_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.6)), matBrass);
    drawerPull.position.set(0, -0.004 * S, 0.031 * S);

    const drawerDivider = makeMesh('chabudai_drawer_divider', makeRoundedBox(0.010 * S, L.drawerH * 0.62, L.drawerD - 0.04 * S, 0.002 * S, 1, 2.6), matTrim);
    drawerDivider.position.set(-0.04 * S, -0.004 * S, -L.drawerD * 0.5);

    const tinGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.025 * S, 0.042 * S], [0.022 * S, 0.046 * S], [0, 0.046 * S]], 10);
    const teaTin = makeMesh('chabudai_drawer_tea_tin', tinGeo, matBrass);
    teaTin.position.set(0.085 * S, -L.drawerH * 0.36, -L.drawerD * 0.36);
    tinGeo.dispose();

    drawerOff.add(drawerBox, drawerFront, drawerPlate, drawerPull, drawerDivider, teaTin);

    // Optional Hero Props: Tetsubin Tea Set & Mini Tabletop Andon Lantern
    if (hasTeaSet) {
        const trayX = -L.tableW * 0.14;
        const trayZ = 0.03 * S;
        const trayY = L.tableH + 0.015 * S;
        const trayW = 0.38 * S;
        const trayD = 0.28 * S;

        const teaTray = markNamedPart(makeMesh('chabudai_tea_tray', makeRecessedPanel(trayW, 0.022 * S, trayD, 0.016 * S, 0.013 * S, 0.004 * S, { upAxis: '+y' }), matTrim));
        teaTray.position.set(trayX, trayY, trayZ);
        teaTray.rotation.y = (rand() - 0.5) * 0.06;
        animGroup.add(teaTray);

        for (const sx of [-1, 1]) {
            const hdl = makeMesh(`chabudai_tray_handle_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.014 * S, 0.014 * S, 0.085 * S, 0.004 * S, 1, 2.5), matBrass);
            hdl.position.set(trayX + sx * (trayW * 0.5 + 0.005 * S), trayY + 0.006 * S, trayZ);
            animGroup.add(hdl);
        }

        // Tetsubin Cast-Iron Teapot
        const potX = trayX - 0.065 * S;
        const potZ = trayZ - 0.02 * S;
        const potBaseY = trayY + 0.003 * S;

        const trivetGeo = makeLatheProfile([[0, 0], [0.064 * S, 0], [0.062 * S, 0.008 * S], [0, 0.008 * S]], 12);
        const trivet = makeMesh('chabudai_teapot_trivet', trivetGeo, matWoven);
        trivet.position.set(potX, potBaseY - 0.002 * S, potZ);
        trivetGeo.dispose();

        const potGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.068 * S, 0.024 * S], [0.072 * S, 0.056 * S],
            [0.054 * S, 0.084 * S], [0.036 * S, 0.092 * S], [0, 0.092 * S]
        ], 14);
        const teapotBody = markNamedPart(makeMesh('chabudai_teapot_body', potGeo, matIron));
        teapotBody.position.set(potX, potBaseY + 0.004 * S, potZ);
        potGeo.dispose();

        const lidGeo = makeLatheProfile([
            [0, 0], [0.034 * S, 0], [0.030 * S, 0.010 * S], [0.012 * S, 0.014 * S],
            [0.014 * S, 0.024 * S], [0, 0.026 * S]
        ], 12);
        const teapotLid = makeMesh('chabudai_teapot_lid', lidGeo, matBrass);
        teapotLid.position.set(potX, potBaseY + 0.092 * S, potZ);
        lidGeo.dispose();

        const spoutGeo = makeTaperedTube([
            [0.050 * S, 0.042 * S, 0], [0.082 * S, 0.062 * S, 0], [0.096 * S, 0.088 * S, 0]
        ], [0.014 * S, 0.011 * S, 0.008 * S], 8, 8);
        const teapotSpout = makeMesh('chabudai_teapot_spout', spoutGeo, matIron);
        teapotSpout.position.set(potX, potBaseY + 0.004 * S, potZ);
        teapotSpout.rotation.y = -0.35;
        spoutGeo.dispose();

        const bailGeo = makeTaperedTube([
            [0, 0.082 * S, -0.058 * S], [0, 0.138 * S, -0.044 * S],
            [0, 0.156 * S, 0], [0, 0.138 * S, 0.044 * S], [0, 0.082 * S, 0.058 * S]
        ], 0.0055 * S, 12, 6);
        const teapotHandle = makeMesh('chabudai_teapot_handle', bailGeo, matIron);
        teapotHandle.position.set(potX, potBaseY + 0.004 * S, potZ);
        teapotHandle.rotation.y = -0.35;
        bailGeo.dispose();

        animGroup.add(trivet, teapotBody, teapotLid, teapotSpout, teapotHandle);

        // Two Glazed Ceramic Yunomi Teacups
        const cupGeo = makeLatheProfile([
            [0, 0], [0.020 * S, 0], [0.028 * S, 0.016 * S], [0.031 * S, 0.048 * S],
            [0.028 * S, 0.056 * S], [0.023 * S, 0.056 * S], [0.022 * S, 0.044 * S], [0, 0.044 * S]
        ], 12);
        const teaDiscGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.004 * S], [0, 0.004 * S]], 10);

        const cupCoords = [
            [trayX + 0.095 * S, trayZ - 0.042 * S],
            [trayX + 0.082 * S, trayZ + 0.058 * S]
        ];
        for (const [idx, [cx, cz]] of cupCoords.entries()) {
            const cup = makeMesh(`chabudai_cup_${idx + 1}`, cupGeo, matCeramic);
            cup.position.set(cx, potBaseY, cz);
            cup.rotation.y = rand() * Math.PI * 2;
            const teaLiq = makeMesh(`chabudai_tea_liquid_${idx + 1}`, teaDiscGeo, matTea, false);
            teaLiq.position.set(cx, potBaseY + 0.042 * S, cz);
            animGroup.add(cup, teaLiq);
        }
        cupGeo.dispose();
        teaDiscGeo.dispose();

        // Mini Tabletop Andon Paper Lantern (Back-Right Accent)
        const lanX = L.tableW * 0.34;
        const lanZ = -L.tableD * 0.24;
        const lanBaseY = L.tableH;
        const lanW = 0.115 * S;
        const lanH = 0.175 * S;

        const lanBase = markNamedPart(makeMesh('chabudai_lantern_base', bakeConvexEdgeHighlight(makeRoundedBox(lanW + 0.016 * S, 0.020 * S, lanW + 0.016 * S, 0.006 * S, 1, 2.5)), matTrim));
        lanBase.position.set(lanX, lanBaseY + 0.008 * S, lanZ);

        const lanCore = markNamedPart(makeMesh('chabudai_lantern_core', makeRoundedBox(lanW - 0.016 * S, lanH - 0.024 * S, lanW - 0.016 * S, 0.008 * S, 1, 2.6), matWashi, false));
        lanCore.position.set(lanX, lanBaseY + 0.016 * S + (lanH - 0.024 * S) * 0.5, lanZ);

        const lanCap = makeMesh('chabudai_lantern_cap', bakeConvexEdgeHighlight(makeRoundedBox(lanW + 0.014 * S, 0.016 * S, lanW + 0.014 * S, 0.005 * S, 1, 2.5)), matTrim);
        lanCap.position.set(lanX, lanBaseY + lanH + 0.004 * S, lanZ);

        const lanBail = makeMesh('chabudai_lantern_bail', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.018 * S, 0.008 * S, 0.003 * S, 1, 2.6)), matBrass);
        lanBail.position.set(lanX, lanBaseY + lanH + 0.018 * S, lanZ);

        animGroup.add(lanBase, lanCore, lanCap, lanBail);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const pTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const post = makeMesh(`chabudai_lantern_post_${pTag}`, makeRoundedBox(0.012 * S, lanH, 0.012 * S, 0.003 * S, 1, 2.6), matTrim);
                post.position.set(lanX + sx * (lanW * 0.5 - 0.004 * S), lanBaseY + 0.014 * S + lanH * 0.5 - 0.004 * S, lanZ + sz * (lanW * 0.5 - 0.004 * S));
                animGroup.add(post);
            }
        }
    }

    // Standard Sockets & Analytical Collider
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('cup_slot', animGroup, [L.tableW * 0.22, L.tableH, L.tableD * 0.18], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_chabudai_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}