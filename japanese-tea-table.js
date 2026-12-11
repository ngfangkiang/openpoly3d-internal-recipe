// Asset: japanese_tea_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Traditional Japanese timber tea & dining table with breadboard joinery, Kumiko side recesses,
// sliding tea-utensil drawer (prismatic_slide), woven runner decal, and optional Tetsubin tea set + Washi Andon lantern.

export const meta = {
    id: 'japanese_tea_table',
    name: 'Japanese Tea Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['dining_table', 'openable_drawer', 'surface_placement'],
    sceneTags: ['japanese', 'table', 'tea_table', 'ryokan', 'furniture', 'wood', 'kumiko', 'interior', 'vinyl_chibi'],
    region: ['east_asia', 'japan'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'keyaki_amber', options: ['keyaki_amber', 'urushi_lacquer', 'hinoki_zen'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.44, min: 1.16, max: 1.72, step: 0.08 },
        hasTeaSet: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.08, step: 0.04 }
    },
    presets: {
        default_hero: { label: 'Keyaki Tea Table', values: { colorway: 'keyaki_amber', accentColor: '', widthSpan: 1.44, hasTeaSet: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Hinoki Table', values: { colorway: 'hinoki_zen', accentColor: '', widthSpan: 1.16, hasTeaSet: false, openAmount: 0.0, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Grand Urushi Banquet', values: { colorway: 'urushi_lacquer', accentColor: '', widthSpan: 1.72, hasTeaSet: true, openAmount: 0.8, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Evening Lantern Tea', values: { colorway: 'keyaki_amber', accentColor: '#FF9E2C', widthSpan: 1.36, hasTeaSet: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Zen Dining', values: { colorway: 'hinoki_zen', accentColor: '#3B8C5A', widthSpan: 1.56, hasTeaSet: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['zabuton_floor_cushion', 'shoji_folding_screen', 'tatami_tea_cabinet', 'andon_floor_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['keyaki_amber', 'urushi_lacquer', 'hinoki_zen'], 'keyaki_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.16, 1.72, 1.44);
    const hasTeaSet = options.hasTeaSet !== undefined ? Boolean(options.hasTeaSet) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.92, 1.08, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasTeaSet, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        keyaki_amber: {
            wood: '#8B562E', trimWood: '#4E2F18', brass: '#D4A24C', iron: '#31363E',
            woven: '#C8B478', ceramic: '#4B7A57', tea: '#6CA048', washi: '#FFF4DC', glow: '#FF9E2C',
            runnerBg: '#C8B478', runnerInk: '#5E3A1E', runnerAccent: '#D4A24C'
        },
        urushi_lacquer: {
            wood: '#2B2224', trimWood: '#9A2B2E', brass: '#E0B44C', iron: '#252930',
            woven: '#8E9C6A', ceramic: '#EFE7D8', tea: '#79A852', washi: '#FFF2D6', glow: '#FF9E2C',
            runnerBg: '#8E9C6A', runnerInk: '#2B2224', runnerAccent: '#E0B44C'
        },
        hinoki_zen: {
            wood: '#D5B588', trimWood: '#8A5D38', brass: '#A68854', iron: '#3A414A',
            woven: '#354F70', ceramic: '#7EA692', tea: '#65994C', washi: '#FFF8EA', glow: '#FFE08A',
            runnerBg: '#354F70', runnerInk: '#E8DFC8', runnerAccent: '#D5B588'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.keyaki_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tableW: widthSpan * S,
        tableH: 0.74 * S,
        tableD: 0.80 * S,
        topThick: 0.056 * S,
        cleatW: 0.068 * S,
        apronH: 0.135 * S,
        legInsetX: 0.11 * S,
        legInsetZ: 0.10 * S,
        legH: 0.695 * S,
        stretcherY: 0.175 * S,
        drawerW: 0.44 * S,
        drawerH: 0.105 * S,
        drawerD: 0.54 * S,
        drawerStroke: 0.30 * S,
        hasTeaSet: hasTeaSet ? 1 : 0,
        smooth: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_table_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matTrimWood = makeMat('mat_table_trim_wood', 'secondary_trim', {
        color: pal.trimWood, roughness: 0.75, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_table_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_table_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matWoven = makeMat('mat_table_woven', 'cloth_accent', {
        color: pal.woven, roughness: 0.86, metalness: 0.01, microKind: 'woven_basket'
    });
    const matCeramic = makeMat('mat_table_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.16, metalness: 0.06
    });
    const matTeaLiquid = makeMat('mat_table_tea', 'glass_clear', {
        color: pal.tea, roughness: 0.12, metalness: 0.04
    });
    const matWashi = makeMat('mat_table_washi', 'emissive_core', {
        color: pal.washi, roughness: 0.48, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matRunnerDecal = makeCanvasDecal('mat_runner_seigaiha', (ctx, w, h) => {
        ctx.fillStyle = pal.runnerBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.runnerInk;
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = pal.runnerAccent;
        ctx.lineWidth = 3;
        ctx.strokeRect(24, 24, w - 48, h - 48);

        ctx.strokeStyle = pal.runnerInk;
        ctx.globalAlpha = 0.42;
        ctx.lineWidth = 2.5;
        const rWave = 26;
        for (let row = 0; row < 10; row++) {
            const cy = 44 + row * 24;
            const offset = (row % 2) * rWave;
            for (let cx = 36 - offset; cx < w - 20; cx += rWave * 2) {
                for (let k = 1; k <= 3; k++) {
                    ctx.beginPath();
                    ctx.arc(cx, cy, (rWave * k) / 3, Math.PI, 0);
                    ctx.stroke();
                }
            }
        }
        ctx.globalAlpha = 1.0;
        ctx.fillStyle = pal.runnerAccent;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.runnerInk;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
        ctx.stroke();
    }, { width: 512, height: 256, roughness: 0.84, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.keyaki_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_table_wood) matByName.mat_table_wood.color.set(p.wood);
        if (matByName.mat_table_trim_wood) matByName.mat_table_trim_wood.color.set(p.trimWood);
        if (matByName.mat_table_brass) matByName.mat_table_brass.color.set(p.brass);
        if (matByName.mat_table_iron) matByName.mat_table_iron.color.set(p.iron);
        if (matByName.mat_table_woven) matByName.mat_table_woven.color.set(p.woven);
        if (matByName.mat_table_ceramic) matByName.mat_table_ceramic.color.set(p.ceramic);
        if (matByName.mat_table_washi) {
            matByName.mat_table_washi.color.set(p.washi);
            setDayEmissive(matByName.mat_table_washi, g, 0.20);
            setNightEmissive(matByName.mat_table_washi, g, 1.45);
        }
    });

    // 1. Primary Tabletop & Breadboard End-Cleats
    const centerSlabW = L.tableW - L.cleatW * 1.92;
    const topCenterY = L.tableH - L.topThick * 0.5;
    const topSlab = markNamedPart(makeMesh('table_top_slab', makeRoundedBox(centerSlabW, L.topThick, L.tableD, 0.016 * S, 2, L.smooth), matWood));
    topSlab.position.set(0, topCenterY, 0);
    animGroup.add(topSlab);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cleatX = sgn * (L.tableW * 0.5 - L.cleatW * 0.5);
        const cleat = markNamedPart(makeMesh(
            `table_end_cleat_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.cleatW, L.topThick + 0.010 * S, L.tableD + 0.012 * S, 0.014 * S, 2, 2.4)),
            matTrimWood
        ));
        cleat.position.set(cleatX, topCenterY, 0);
        animGroup.add(cleat);

        for (const sz of [-1, 1]) {
            const cTag = `${tag}_${sz > 0 ? 'f' : 'b'}`;
            const clasp = makeMesh(
                `table_corner_clasp_${cTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.topThick + 0.018 * S, 0.056 * S, 0.008 * S, 1, 2.6)),
                matBrass
            );
            clasp.position.set(
                sgn * (L.tableW * 0.5 - 0.022 * S),
                topCenterY,
                sz * (L.tableD * 0.5 - 0.018 * S)
            );
            animGroup.add(clasp);
        }
    }

    const runnerMesh = markNamedPart(makeMesh('table_runner_mat', makeRoundedBox(L.tableW * 0.54, 0.009 * S, L.tableD * 0.44, 0.004 * S, 1, 2.6), matWoven));
    runnerMesh.position.set(0, L.tableH + 0.0045 * S, 0);
    animGroup.add(runnerMesh);
    mountSurfaceDecal('table_runner_decal', runnerMesh, matRunnerDecal, [L.tableW * 0.50, L.tableD * 0.38], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 2. Apron Frame, Back Recessed Louver Panel & Side Kumiko Recesses
    const apronY = L.tableH - L.topThick - L.apronH * 0.5 + 0.008 * S;
    const apronBackW = L.tableW - L.legInsetX * 2 + 0.03 * S;
    const apronBackZ = -L.tableD * 0.5 + L.legInsetZ;
    const apronBack = markNamedPart(makeMesh(
        'table_apron_back',
        makeRecessedPanel(apronBackW, L.apronH, 0.042 * S, 0.024 * S, 0.018 * S, 0.005 * S),
        matWood
    ));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, apronY, apronBackZ);
    animGroup.add(apronBack);

    for (let i = -2; i <= 2; i++) {
        const louver = makeMesh(`table_back_louver_${i + 3}`, makeRoundedBox(0.016 * S, L.apronH - 0.046 * S, 0.014 * S, 0.004 * S, 1, 2.5), matTrimWood);
        louver.position.set(i * (apronBackW * 0.16), apronY, apronBackZ - 0.012 * S);
        animGroup.add(louver);
    }

    const frontSideSpan = Math.max(0.14 * S, (apronBackW - L.drawerW - 0.024 * S) * 0.5);
    const apronFrontZ = L.tableD * 0.5 - L.legInsetZ;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const frontRail = makeMesh(
            `table_apron_front_${tag}`,
            makeRoundedBox(frontSideSpan, L.apronH, 0.038 * S, 0.007 * S, 1, 2.5),
            matWood
        );
        frontRail.position.set(sgn * (L.drawerW * 0.5 + 0.012 * S + frontSideSpan * 0.5), apronY, apronFrontZ);
        animGroup.add(frontRail);

        const sideX = sgn * (L.tableW * 0.5 - L.legInsetX);
        const sideApronD = L.tableD - L.legInsetZ * 2 + 0.02 * S;
        const sideApron = markNamedPart(makeMesh(
            `table_apron_side_${tag}`,
            makeRecessedPanel(0.040 * S, L.apronH, sideApronD, 0.022 * S, 0.016 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWood
        ));
        sideApron.position.set(sideX, apronY, 0);
        animGroup.add(sideApron);

        for (const kz of [-0.14 * S, 0, 0.14 * S]) {
            const kBar = makeMesh(`table_kumiko_bar_${tag}_${kz > 0 ? 'f' : kz < 0 ? 'b' : 'c'}`, makeRoundedBox(0.012 * S, L.apronH - 0.042 * S, 0.016 * S, 0.004 * S, 1, 2.5), matTrimWood);
            kBar.position.set(sideX + sgn * 0.010 * S, apronY, kz);
            animGroup.add(kBar);
        }
        const sideStud = makeMesh(`table_side_stud_${tag}`, makeRoundedBox(0.014 * S, 0.028 * S, 0.028 * S, 0.005 * S, 1, 2.5), matBrass);
        sideStud.position.set(sideX + sgn * 0.015 * S, apronY, 0);
        animGroup.add(sideStud);
    }

    // 3. Sculpted Japanese Joinery Legs, Brass Ferrules & Continuous Stretchers
    const legGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.026 * S, 0.05 * S], [0.032 * S, L.stretcherY],
        [0.038 * S, L.legH - 0.12 * S], [0.042 * S, L.legH], [0, L.legH]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.025 * S, 0], [0.029 * S, 0.062 * S], [0, 0.062 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        const lx = sx * (L.tableW * 0.5 - L.legInsetX);
        const sideTag = sx > 0 ? 'l' : 'r';
        for (const sz of [-1, 1]) {
            const lz = sz * (L.tableD * 0.5 - L.legInsetZ);
            const tag = `${sideTag}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`table_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const ferrule = makeMesh(`table_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(lx, 0, lz);
            animGroup.add(leg, ferrule);
        }
        makeStrutBetween(
            `table_stretcher_side_${sideTag}`,
            [lx, L.stretcherY, -L.tableD * 0.5 + L.legInsetZ],
            [lx, L.stretcherY, L.tableD * 0.5 - L.legInsetZ],
            0.018 * S,
            matTrimWood,
            { parent: animGroup, embed: 0.018 * S }
        );
        const peg = makeMesh(`table_joinery_peg_${sideTag}`, makeRoundedBox(0.022 * S, 0.024 * S, 0.024 * S, 0.005 * S, 1, 2.5), matBrass);
        peg.position.set(lx + sx * 0.018 * S, L.stretcherY, -0.02 * S);
        animGroup.add(peg);
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    const crossStretcher = markNamedPart(makeMesh(
        'table_stretcher_cross',
        makeRoundedBox(L.tableW - L.legInsetX * 2 + 0.01 * S, 0.030 * S, 0.044 * S, 0.008 * S, 1, 2.5),
        matTrimWood
    ));
    crossStretcher.position.set(0, L.stretcherY + 0.004 * S, -0.02 * S);
    animGroup.add(crossStretcher);

    // 4. Articulated Sliding Tea-Utensil Drawer (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, apronY - 0.004 * S, apronFrontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'table_drawer_box',
        makeRecessedPanel(L.drawerW - 0.010 * S, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'table_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.007 * S, 2, 2.5)),
        matTrimWood
    );
    drawerFront.position.set(0, 0, 0.012 * S);

    const drawerPlate = makeMesh('table_drawer_backplate', makeRoundedBox(0.11 * S, 0.046 * S, 0.008 * S, 0.004 * S, 1, 2.6), matBrass);
    drawerPlate.position.set(0, 0, 0.026 * S);
    const drawerPull = makeMesh('table_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.6)), matBrass);
    drawerPull.position.set(0, 0, 0.036 * S);

    const scrollGeo = makeLatheProfile([[0, -0.11 * S], [0.016 * S, -0.11 * S], [0.016 * S, 0.11 * S], [0, 0.11 * S]], 10);
    const drawerScroll = makeMesh('table_drawer_scroll', scrollGeo, matWashi);
    drawerScroll.rotation.z = Math.PI * 0.5;
    drawerScroll.rotation.y = 0.08;
    drawerScroll.position.set(-0.04 * S, -0.018 * S, -L.drawerD * 0.36);
    scrollGeo.dispose();

    drawerOff.add(drawerBox, drawerFront, drawerPlate, drawerPull, drawerScroll);

    // 5. Optional Tetsubin Cast-Iron Tea Set & Glowing Washi Andon Table Lantern
    if (hasTeaSet) {
        const potX = -0.18 * S;
        const potZ = -0.03 * S;
        const potY = L.tableH + 0.009 * S;

        const potBodyGeo = makeLatheProfile([
            [0, 0], [0.056 * S, 0], [0.086 * S, 0.032 * S], [0.092 * S, 0.068 * S],
            [0.072 * S, 0.105 * S], [0.048 * S, 0.114 * S], [0, 0.114 * S]
        ], 12);
        const potLidGeo = makeLatheProfile([
            [0, 0], [0.046 * S, 0], [0.038 * S, 0.014 * S], [0.010 * S, 0.018 * S],
            [0.015 * S, 0.030 * S], [0, 0.034 * S]
        ], 10);

        const potGroup = new THREE.Group();
        potGroup.name = 'tetsubin_teapot_group';
        potGroup.position.set(potX, potY, potZ);
        potGroup.rotation.y = 0.35 + (rand() - 0.5) * 0.08;

        const potBody = markNamedPart(makeMesh('tea_pot_body', potBodyGeo, matIron));
        const potLid = makeMesh('tea_pot_lid', potLidGeo, matBrass);
        potLid.position.set(0, 0.110 * S, 0);

        const spoutGeo = makeTaperedTube(
            [[0.065 * S, 0.058 * S, 0], [0.105 * S, 0.078 * S, 0], [0.130 * S, 0.110 * S, 0]],
            [0.018 * S, 0.014 * S, 0.010 * S], 10, 7
        );
        const potSpout = makeMesh('tea_pot_spout', spoutGeo, matIron);

        const handleGeo = makeTaperedTube(
            [[0, 0.096 * S, -0.064 * S], [0, 0.175 * S, -0.054 * S], [0, 0.205 * S, 0], [0, 0.175 * S, 0.054 * S], [0, 0.096 * S, 0.064 * S]],
            0.008 * S, 14, 7
        );
        const potHandle = makeMesh('tea_pot_handle', handleGeo, matIron);

        potGroup.add(potBody, potLid, potSpout, potHandle);
        animGroup.add(potGroup);
        potBodyGeo.dispose();
        potLidGeo.dispose();

        const saucerGeo = makeLatheProfile([
            [0, 0], [0.042 * S, 0], [0.052 * S, 0.010 * S], [0.044 * S, 0.012 * S], [0, 0.008 * S]
        ], 10);
        const cupGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.036 * S, 0.024 * S], [0.038 * S, 0.052 * S],
            [0.033 * S, 0.052 * S], [0.028 * S, 0.012 * S], [0, 0.010 * S]
        ], 10);
        const liquidGeo = makeLatheProfile([
            [0, 0], [0.031 * S, 0], [0.031 * S, 0.006 * S], [0, 0.006 * S]
        ], 10);

        const cupSpots = [
            { tag: '1', x: 0.10 * S, z: 0.10 * S, onRunner: true },
            { tag: '2', x: 0.23 * S, z: -0.05 * S, onRunner: true }
        ];
        for (const spot of cupSpots) {
            const baseY = L.tableH + (spot.onRunner ? 0.009 * S : 0);
            const saucer = makeMesh(`tea_saucer_${spot.tag}`, saucerGeo, matTrimWood);
            saucer.position.set(spot.x, baseY, spot.z);
            const cup = markNamedPart(makeMesh(`tea_cup_${spot.tag}`, cupGeo, matCeramic));
            cup.position.set(spot.x, baseY + 0.007 * S, spot.z);
            const liquid = makeMesh(`tea_liquid_${spot.tag}`, liquidGeo, matTeaLiquid);
            liquid.position.set(spot.x, baseY + 0.044 * S, spot.z);
            animGroup.add(saucer, cup, liquid);
        }
        saucerGeo.dispose();
        cupGeo.dispose();
        liquidGeo.dispose();

        // Miniature Washi Andon Table Lantern (asymmetric focal accent)
        const lx = L.tableW * 0.34;
        const lz = -L.tableD * 0.24;
        const lanternW = 0.115 * S;
        const lanternH = 0.21 * S;
        const andonBase = markNamedPart(makeMesh('andon_base', makeRoundedBox(lanternW + 0.028 * S, 0.026 * S, lanternW + 0.028 * S, 0.008 * S, 2, 2.5), matTrimWood));
        andonBase.position.set(lx, L.tableH + 0.013 * S, lz);

        const andonCore = markNamedPart(makeMesh('andon_washi_core', makeRoundedBox(lanternW, lanternH, lanternW, 0.010 * S, 1, 2.6), matWashi, false));
        andonCore.position.set(lx, L.tableH + 0.026 * S + lanternH * 0.5, lz);

        const andonCap = makeMesh('andon_cap', makeRoundedBox(lanternW + 0.032 * S, 0.022 * S, lanternW + 0.032 * S, 0.008 * S, 2, 2.5), matTrimWood);
        andonCap.position.set(lx, L.tableH + 0.026 * S + lanternH + 0.011 * S, lz);

        const finialGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.009 * S, 0.022 * S], [0, 0.028 * S]], 8);
        const andonFinial = makeMesh('andon_finial', finialGeo, matBrass);
        andonFinial.position.set(lx, L.tableH + 0.026 * S + lanternH + 0.020 * S, lz);
        finialGeo.dispose();

        animGroup.add(andonBase, andonCore, andonCap, andonFinial);

        const postOff = lanternW * 0.5 + 0.005 * S;
        for (const px of [-1, 1]) {
            for (const pz of [-1, 1]) {
                makeStrutBetween(
                    `andon_post_${px > 0 ? 'l' : 'r'}_${pz > 0 ? 'f' : 'b'}`,
                    [lx + px * postOff, L.tableH + 0.020 * S, lz + pz * postOff],
                    [lx + px * postOff, L.tableH + 0.030 * S + lanternH, lz + pz * postOff],
                    0.007 * S,
                    matTrimWood,
                    { parent: animGroup, embed: 0.006 * S }
                );
            }
        }
    }

    // 6. Standard Sockets & Analytical Collider
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.012 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('cup_slot', animGroup, [-L.tableW * 0.28, L.tableH, L.tableD * 0.22], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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