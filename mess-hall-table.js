// Asset: mess_hall_table | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Communal heavy timber-and-steel mess hall dining table with integrated benches and tabletop mess kit.

export const meta = {
    id: 'mess_hall_table',
    name: 'Mess Hall Table',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['communal_dining', 'seating_bench', 'surface_placement'],
    sceneTags: ['mess_hall', 'table', 'cafeteria', 'bench', 'furniture', 'campus', 'dining', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_iron', options: ['oak_iron', 'campus_birch', 'garrison_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.10, min: 1.60, max: 2.60, step: 0.25 },
        hasBenches: { type: 'boolean', group: 'structure', default: true },
        hasTableSet: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Oak & Iron Mess Table',
            values: { colorway: 'oak_iron', accentColor: '', widthSpan: 2.10, hasBenches: true, hasTableSet: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bare Table',
            values: { colorway: 'campus_birch', accentColor: '', widthSpan: 1.60, hasBenches: false, hasTableSet: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Garrison Banquet',
            values: { colorway: 'garrison_olive', accentColor: '', widthSpan: 2.60, hasBenches: true, hasTableSet: true, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Late Night Mess Hall',
            values: { colorway: 'oak_iron', accentColor: '#FF9E2C', widthSpan: 2.35, hasBenches: true, hasTableSet: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Campus Bench Table',
            values: { colorway: 'campus_birch', accentColor: '#00E5FF', widthSpan: 1.85, hasBenches: true, hasTableSet: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['cafeteria_serving_counter', 'mess_hall_tray_rack', 'campus_water_fountain', 'barracks_locker_unit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_iron', 'campus_birch', 'garrison_olive'], 'oak_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.60, 2.60, 2.10);
    const hasBenches = options.hasBenches !== undefined ? Boolean(options.hasBenches) : true;
    const hasTableSet = options.hasTableSet !== undefined ? Boolean(options.hasTableSet) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasBenches, hasTableSet, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_iron: { wood: '#9C6B3F', woodDark: '#6E4726', steel: '#3A414A', brass: '#D4A24C', tray: '#B8C4D0', accent: '#C93B4B', glow: '#FF9E2C' },
        campus_birch: { wood: '#D2B084', woodDark: '#9A7850', steel: '#4A5260', brass: '#C8A660', tray: '#C5CFD9', accent: '#2F6FD6', glow: '#FFF0A8' },
        garrison_olive: { wood: '#7E6548', woodDark: '#52402C', steel: '#465242', brass: '#C79B44', tray: '#AAB6C2', accent: '#D47B2C', glow: '#FFB347' }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tableW: widthSpan * S,
        tableD: 0.86 * S,
        tableH: 0.75 * S,
        topThick: 0.056 * S,
        endCapW: 0.075 * S,
        apronH: 0.11 * S,
        benchH: 0.45 * S,
        benchD: 0.30 * S,
        benchThick: 0.044 * S,
        benchOffsetZ: 0.64 * S,
        padH: 0.024 * S,
        skidH: 0.048 * S,
        stretcherY: 0.21 * S,
        trestleInsetX: 0.28 * S,
        hasCenterTrestle: widthSpan >= 2.35 ? 1 : 0,
        smooth: clamp(roleProfile.smoothness, 2.25, 2.60, 2.45)
    });

    const matWood = makeMat('mat_mess_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_mess_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_mess_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_mess_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matTray = makeMat('mat_mess_tray', 'secondary_trim', {
        color: pal.tray, roughness: 0.22, metalness: 0.54, hdrMetalness: 0.88
    });
    const matAccent = makeMat('mat_mess_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.42, metalness: 0.04
    });
    const matCream = makeMat('mat_mess_cream', 'primary_surface', {
        color: '#FFF6E5', roughness: 0.74, metalness: 0.02
    });
    const matRubber = makeMat('mat_mess_rubber', 'secondary_trim', {
        color: '#2B3038', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_mess_glass', 'glass_clear', {
        color: '#CFEAF7', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_mess_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_mess_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#242A32';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MESS HALL', w * 0.5, h * 0.28, w - 44);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 92px sans-serif';
        ctx.fillText('04', w * 0.5, h * 0.68, w - 44);
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.18, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mess_wood) matByName.mat_mess_wood.color.set(p.wood);
        if (matByName.mat_mess_wood_dark) matByName.mat_mess_wood_dark.color.set(p.woodDark);
        if (matByName.mat_mess_steel) matByName.mat_mess_steel.color.set(p.steel);
        if (matByName.mat_mess_brass) matByName.mat_mess_brass.color.set(p.brass);
        if (matByName.mat_mess_tray) matByName.mat_mess_tray.color.set(p.tray);
        if (matByName.mat_mess_accent) matByName.mat_mess_accent.color.set(p.accent);
        if (matByName.mat_mess_glow) {
            matByName.mat_mess_glow.color.set(g);
            setDayEmissive(matByName.mat_mess_glow, g, 0.22);
            setNightEmissive(matByName.mat_mess_glow, g, 1.65);
        }
    });

    // --- 1. Primary Tabletop (3-Plank Butcher-Block + Breadboard End Caps + Corner Hardware) ---
    const topGroup = makeGroup('tabletop_assembly');
    animGroup.add(topGroup);
    const topCenterY = L.tableH - L.topThick * 0.5;
    const innerSpanW = L.tableW - L.endCapW * 2 - 0.008 * S;
    const plankGap = 0.009 * S;
    const plankD = (L.tableD - plankGap * 2) / 3;
    const plankNames = ['table_plank_b', 'table_plank_c', 'table_plank_f'];

    for (let i = 0; i < 3; i++) {
        const pz = (i - 1) * (plankD + plankGap);
        const pyJitter = (rand() - 0.5) * 0.002 * S;
        const plank = markNamedPart(makeMesh(
            plankNames[i],
            bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW, L.topThick, plankD, 0.012 * S, 2, L.smooth)),
            i === 1 ? matWood : matWood
        ));
        plank.position.set(0, topCenterY + pyJitter, pz);
        topGroup.add(plank);
    }

    const rRivet = 0.014 * S;
    const rivetGeo = makeLatheProfile([[0, 0], [rRivet, 0], [rRivet * 0.92, 0.008 * S], [rRivet * 0.45, 0.014 * S], [0, 0.016 * S]], 10);
    for (const sx of [-1, 1]) {
        const tagX = sx > 0 ? 'l' : 'r';
        const capX = sx * (L.tableW * 0.5 - L.endCapW * 0.5);
        const endCap = markNamedPart(makeMesh(
            `table_endcap_${tagX}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.endCapW, L.topThick + 0.003 * S, L.tableD + 0.004 * S, 0.014 * S, 2, L.smooth)),
            matWoodDark
        ));
        endCap.position.set(capX, topCenterY, 0);
        topGroup.add(endCap);

        for (const sz of [-1, 1]) {
            const tagZ = sz > 0 ? 'f' : 'b';
            const bx = sx * (L.tableW * 0.5 - 0.042 * S);
            const bz = sz * (L.tableD * 0.5 - 0.042 * S);
            const bracket = makeMesh(
                `corner_bracket_${tagX}_${tagZ}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, L.topThick + 0.014 * S, 0.105 * S, 0.010 * S, 2, 2.5)),
                matSteel
            );
            bracket.position.set(bx, topCenterY, bz);
            topGroup.add(bracket);

            const rivetTop = makeMesh(`corner_rivet_${tagX}_${tagZ}`, rivetGeo, matBrass);
            rivetTop.position.set(bx - sx * 0.012 * S, L.tableH + 0.004 * S, bz - sz * 0.012 * S);
            topGroup.add(rivetTop);
        }
    }

    // --- 2. Recessed Under-Apron Frame (Detailed on Both +Z and -Z Views) ---
    const apronY = L.tableH - L.topThick - L.apronH * 0.5 + 0.008 * S;
    const apronW = L.tableW - 0.24 * S;
    const apronOffsetZ = L.tableD * 0.5 - 0.095 * S;
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'front' : 'back';
        const apron = markNamedPart(makeMesh(
            `table_apron_${tag}`,
            makeRecessedPanel(apronW, L.apronH, 0.038 * S, 0.022 * S, 0.014 * S, 0.006 * S, { face: '+z' }),
            matWoodDark
        ));
        if (sz < 0) apron.rotation.y = Math.PI;
        apron.position.set(0, apronY, sz * apronOffsetZ);
        animGroup.add(apron);
    }
    for (const sx of [-1, 1]) {
        const sideApron = makeMesh(
            `table_apron_side_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.036 * S, L.apronH - 0.008 * S, L.tableD - 0.22 * S, 0.008 * S, 1, 2.5),
            matWoodDark
        );
        sideApron.position.set(sx * (apronW * 0.5 - 0.018 * S), apronY, 0);
        animGroup.add(sideApron);
    }

    // --- 3. Heavy Steel Trestle Legs, Rubber Feet & Continuous Stretcher ---
    const rFoot = 0.038 * S;
    const footGeo = makeLatheProfile([[0, 0], [rFoot, 0], [rFoot * 0.96, L.padH * 0.7], [rFoot * 0.80, L.padH], [0, L.padH]], 12);
    const trestleXs = L.hasCenterTrestle
        ? [-(L.tableW * 0.5 - L.trestleInsetX), 0, (L.tableW * 0.5 - L.trestleInsetX)]
        : [-(L.tableW * 0.5 - L.trestleInsetX), (L.tableW * 0.5 - L.trestleInsetX)];
    const skidLen = hasBenches ? (L.benchOffsetZ * 2 + L.benchD * 0.72) : (L.tableD - 0.08 * S);
    const skidCenterY = L.padH + L.skidH * 0.5 - 0.004 * S;
    const bolsterY = L.tableH - L.topThick - 0.028 * S;

    for (let ti = 0; ti < trestleXs.length; ti++) {
        const tx = trestleXs[ti];
        const tTag = trestleXs.length === 3 ? ['r', 'c', 'l'][ti] : (tx > 0 ? 'l' : 'r');

        const skid = markNamedPart(makeMesh(
            `trestle_skid_${tTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.skidH, skidLen, 0.012 * S, 2, 2.5)),
            matSteel
        ));
        skid.position.set(tx, skidCenterY, 0);
        animGroup.add(skid);

        const footZs = hasBenches ? [-L.benchOffsetZ, -L.tableD * 0.34, L.tableD * 0.34, L.benchOffsetZ] : [-L.tableD * 0.36, L.tableD * 0.36];
        for (let fi = 0; fi < footZs.length; fi++) {
            const foot = makeMesh(`trestle_foot_${tTag}_${fi}`, footGeo, matRubber);
            foot.position.set(tx, 0, footZs[fi]);
            animGroup.add(foot);
        }

        const bolster = makeMesh(
            `trestle_bolster_${tTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.056 * S, L.tableD - 0.14 * S, 0.010 * S, 2, 2.5)),
            matSteel
        );
        bolster.position.set(tx, bolsterY, 0);
        animGroup.add(bolster);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            makeStrutBetween(
                `trestle_leg_${tTag}_${zTag}`,
                [tx, skidCenterY + L.skidH * 0.35, sz * (L.tableD * 0.36)],
                [tx, bolsterY, sz * (L.tableD * 0.24)],
                [0.028 * S, 0.025 * S],
                matSteel,
                { parent: animGroup, embed: 0.018 * S, radialSeg: 10 }
            );
        }

        const crossBar = makeMesh(
            `trestle_crossbar_${tTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.048 * S, L.tableD * 0.64, 0.008 * S, 2, 2.5)),
            matSteel
        );
        crossBar.position.set(tx, L.stretcherY, 0);
        animGroup.add(crossBar);

        const boltL = makeMesh(`trestle_bolt_${tTag}`, rivetGeo, matBrass);
        boltL.rotation.z = tx >= 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        boltL.position.set(tx + (tx >= 0 ? 0.032 * S : -0.032 * S), L.stretcherY, 0);
        animGroup.add(boltL);
    }

    const stretcherSpan = (L.tableW * 0.5 - L.trestleInsetX) * 2;
    const stretcher = markNamedPart(makeMesh(
        'center_stretcher_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(stretcherSpan + 0.04 * S, 0.054 * S, 0.068 * S, 0.010 * S, 2, 2.5)),
        matSteel
    ));
    stretcher.position.set(0, L.stretcherY, 0);
    animGroup.add(stretcher);

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `stretcher_brace_${sx > 0 ? 'l' : 'r'}`,
            [sx * (L.tableW * 0.16), L.stretcherY + 0.01 * S, 0],
            [sx * (L.tableW * 0.30), bolsterY - 0.01 * S, 0],
            0.020 * S,
            matSteel,
            { parent: animGroup, embed: 0.018 * S, radialSeg: 8 }
        );
    }

    // --- 4. Integrated Benches (Connected Continuously to Trestle Skids & Legs) ---
    const benchGroups = [];
    if (hasBenches) {
        const bPlankGap = 0.008 * S;
        const bPlankD = (L.benchD - bPlankGap) * 0.5;
        const benchW = L.tableW - 0.08 * S;
        const benchCenterY = L.benchH - L.benchThick * 0.5;

        for (const sz of [-1, 1]) {
            const bTag = sz > 0 ? 'front' : 'back';
            const bz = sz * L.benchOffsetZ;
            const bGroup = makeGroup(`bench_${bTag}_group`);
            animGroup.add(bGroup);
            benchGroups.push(bGroup);

            for (const sub of [-1, 1]) {
                const plank = markNamedPart(makeMesh(
                    `bench_${bTag}_plank_${sub > 0 ? 'out' : 'in'}`,
                    bakeConvexEdgeHighlight(makeRoundedBox(benchW, L.benchThick, bPlankD, 0.011 * S, 2, L.smooth)),
                    matWood
                ));
                plank.position.set(0, benchCenterY, bz + sub * (bPlankD * 0.5 + bPlankGap * 0.5));
                bGroup.add(plank);
            }

            const benchSpine = makeMesh(
                `bench_${bTag}_spine`,
                makeRoundedBox(benchW - 0.14 * S, 0.036 * S, 0.056 * S, 0.008 * S, 1, 2.5),
                matWoodDark
            );
            benchSpine.position.set(0, L.benchH - L.benchThick - 0.016 * S, bz);
            bGroup.add(benchSpine);

            for (const sx of [-1, 1]) {
                const strap = makeMesh(
                    `bench_${bTag}_endstrap_${sx > 0 ? 'l' : 'r'}`,
                    bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.benchThick + 0.010 * S, L.benchD + 0.008 * S, 0.007 * S, 2, 2.5)),
                    matSteel
                );
                strap.position.set(sx * (benchW * 0.5 - 0.035 * S), benchCenterY, bz);
                bGroup.add(strap);
            }

            for (let ti = 0; ti < trestleXs.length; ti++) {
                const tx = trestleXs[ti];
                const tTag = trestleXs.length === 3 ? ['r', 'c', 'l'][ti] : (tx > 0 ? 'l' : 'r');

                const saddle = makeMesh(
                    `bench_${bTag}_saddle_${tTag}`,
                    bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.034 * S, L.benchD - 0.04 * S, 0.008 * S, 2, 2.5)),
                    matSteel
                );
                saddle.position.set(tx, L.benchH - L.benchThick - 0.014 * S, bz);
                bGroup.add(saddle);

                makeStrutBetween(
                    `bench_${bTag}_post_${tTag}`,
                    [tx, skidCenterY + L.skidH * 0.35, bz],
                    [tx, L.benchH - L.benchThick - 0.01 * S, bz],
                    0.024 * S,
                    matSteel,
                    { parent: bGroup, embed: 0.018 * S, radialSeg: 10 }
                );
                makeStrutBetween(
                    `bench_${bTag}_outrigger_${tTag}`,
                    [tx, L.stretcherY, sz * (L.tableD * 0.31)],
                    [tx, L.benchH - L.benchThick - 0.02 * S, bz - sz * 0.03 * S],
                    0.019 * S,
                    matSteel,
                    { parent: bGroup, embed: 0.018 * S, radialSeg: 8 }
                );
            }
        }
    }

    // --- 5. Tabletop Mess Hall Set (Condiment Caddy, Number Plaque, Warm Lantern & Mess Trays) ---
    if (hasTableSet) {
        const setGroup = makeGroup('mess_tabletop_set');
        animGroup.add(setGroup);

        // 5A. Central Condiment Caddy + Table Number Plaque
        const caddyX = 0.06 * S, caddyZ = 0.0;
        const caddyW = 0.24 * S, caddyH = 0.09 * S, caddyD = 0.16 * S;
        const caddyBox = markNamedPart(makeMesh(
            'mess_condiment_caddy',
            makeRecessedPanel(caddyW, caddyH, caddyD, 0.018 * S, caddyH * 0.72, 0.005 * S, { upAxis: '+y' }),
            matWoodDark
        ));
        caddyBox.position.set(caddyX, L.tableH + caddyH * 0.5 - 0.002 * S, caddyZ);
        setGroup.add(caddyBox);

        const handlePts = [
            [caddyX - caddyW * 0.36, L.tableH + caddyH * 0.78, caddyZ],
            [caddyX - caddyW * 0.34, L.tableH + caddyH + 0.075 * S, caddyZ],
            [caddyX, L.tableH + caddyH + 0.095 * S, caddyZ],
            [caddyX + caddyW * 0.34, L.tableH + caddyH + 0.075 * S, caddyZ],
            [caddyX + caddyW * 0.36, L.tableH + caddyH * 0.78, caddyZ]
        ];
        const caddyHandle = makeMesh('caddy_handle', makeTaperedTube(handlePts, 0.009 * S, 14, 8), matBrass);
        setGroup.add(caddyHandle);

        const plaqueW = 0.115 * S, plaqueH = 0.115 * S;
        const plaqueFrame = markNamedPart(makeMesh(
            'mess_table_plaque',
            bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.018 * S, 0.006 * S, 2, 2.5)),
            matBrass
        ));
        plaqueFrame.position.set(caddyX, L.tableH + caddyH + 0.145 * S, caddyZ);
        setGroup.add(plaqueFrame);
        mountSurfaceDecal('mess_plaque_front', plaqueFrame, plaqueDecalMat, [plaqueW * 0.86, plaqueH * 0.86], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: setGroup
        });
        mountSurfaceDecal('mess_plaque_back', plaqueFrame, plaqueDecalMat, [plaqueW * 0.86, plaqueH * 0.86], {
            face: '-z', surfaceOffset: 0.0045 * S, parent: setGroup
        });

        const rBottle = 0.025 * S;
        const bottleGeo = makeLatheProfile([
            [0, 0], [rBottle, 0], [rBottle, 0.095 * S], [rBottle * 0.55, 0.125 * S],
            [rBottle * 0.35, 0.155 * S], [rBottle * 0.22, 0.175 * S], [0, 0.175 * S]
        ], 10);
        const bottleA = makeMesh('condiment_bottle_red', bottleGeo, matAccent);
        bottleA.position.set(caddyX - 0.055 * S, L.tableH + 0.022 * S, caddyZ + 0.012 * S);
        bottleA.rotation.set(0.03, 0, -0.04);
        const bottleB = makeMesh('condiment_bottle_cream', bottleGeo, matCream);
        bottleB.position.set(caddyX + 0.005 * S, L.tableH + 0.022 * S, caddyZ - 0.014 * S);
        bottleB.rotation.set(-0.02, 0, 0.03);
        const napkins = makeMesh('caddy_napkin_stack', makeRoundedBox(0.068 * S, 0.095 * S, 0.095 * S, 0.008 * S, 2, 2.5), matCream);
        napkins.position.set(caddyX + 0.065 * S, L.tableH + 0.068 * S, caddyZ);
        setGroup.add(bottleA, bottleB, napkins);
        bottleGeo.dispose();

        // 5B. Warm Mess Hall Lantern (Asymmetric Focal Point + Localized Night Emissive)
        const lanX = -0.26 * S, lanZ = -0.05 * S;
        const rLantern = 0.068 * S;
        const lanBaseGeo = makeLatheProfile([
            [0, 0], [rLantern, 0], [rLantern * 0.96, 0.035 * S], [rLantern * 0.72, 0.058 * S], [0, 0.058 * S]
        ], 12);
        const lanBase = markNamedPart(makeMesh('mess_lantern_base', lanBaseGeo, matSteel));
        lanBase.position.set(lanX, L.tableH - 0.002 * S, lanZ);
        setGroup.add(lanBase);

        const lanGlassGeo = makeLatheProfile([
            [0, 0.052 * S], [rLantern * 0.64, 0.052 * S], [rLantern * 0.72, 0.115 * S],
            [rLantern * 0.62, 0.175 * S], [0, 0.175 * S]
        ], 12);
        const lanGlass = makeMesh('mess_lantern_glass', lanGlassGeo, matGlass, false);
        lanGlass.position.set(lanX, L.tableH, lanZ);

        const lanCoreGeo = makeLatheProfile([
            [0, 0.072 * S], [0.022 * S, 0.088 * S], [0.026 * S, 0.118 * S], [0.014 * S, 0.148 * S], [0, 0.156 * S]
        ], 10);
        const lanCore = markNamedPart(makeMesh('mess_lantern_core', lanCoreGeo, matGlow, false));
        lanCore.position.set(lanX, L.tableH, lanZ);

        const lanCapGeo = makeLatheProfile([
            [0, 0.170 * S], [rLantern * 0.92, 0.170 * S], [rLantern * 0.76, 0.195 * S],
            [rLantern * 0.36, 0.228 * S], [rLantern * 0.20, 0.252 * S], [0, 0.252 * S]
        ], 12);
        const lanCap = makeMesh('mess_lantern_cap', lanCapGeo, matBrass);
        lanCap.position.set(lanX, L.tableH, lanZ);
        setGroup.add(lanGlass, lanCore, lanCap);

        for (let ci = 0; ci < 4; ci++) {
            const ang = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
            const cr = rLantern * 0.76;
            makeStrutBetween(
                `lantern_cage_${ci}`,
                [lanX + Math.cos(ang) * cr, L.tableH + 0.048 * S, lanZ + Math.sin(ang) * cr],
                [lanX + Math.cos(ang) * cr, L.tableH + 0.176 * S, lanZ + Math.sin(ang) * cr],
                0.006 * S,
                matBrass,
                { parent: setGroup, embed: 0.008 * S, radialSeg: 6 }
            );
        }
        lanBaseGeo.dispose(); lanGlassGeo.dispose(); lanCoreGeo.dispose(); lanCapGeo.dispose();

        // 5C. Compartmentalized Stainless Mess Trays + Enameled Mugs
        const rMug = 0.036 * S;
        const mugGeo = makeLatheProfile([
            [0, 0], [rMug, 0], [rMug * 1.04, 0.082 * S], [rMug * 0.88, 0.082 * S],
            [rMug * 0.84, 0.014 * S], [0, 0.014 * S]
        ], 12);
        const traySpots = [
            { tag: 'l', x: L.tableW * 0.28, z: 0.21 * S, yaw: 0.05 },
            { tag: 'r', x: -L.tableW * 0.29, z: -0.20 * S, yaw: Math.PI - 0.06 }
        ];
        for (const sp of traySpots) {
            const tGrp = makeGroup(`mess_tray_set_${sp.tag}`);
            tGrp.position.set(sp.x, L.tableH, sp.z);
            tGrp.rotation.y = sp.yaw;
            setGroup.add(tGrp);

            const tray = markNamedPart(makeMesh(
                `mess_tray_${sp.tag}`,
                makeRecessedPanel(0.36 * S, 0.022 * S, 0.25 * S, 0.016 * S, 0.014 * S, 0.004 * S, { upAxis: '+y' }),
                matTray
            ));
            tray.position.set(0, 0.010 * S, 0);
            const divH = makeMesh(`tray_div_h_${sp.tag}`, makeRoundedBox(0.32 * S, 0.014 * S, 0.010 * S, 0.003 * S, 1, 2.5), matTray);
            divH.position.set(0, 0.011 * S, -0.02 * S);
            const divV = makeMesh(`tray_div_v_${sp.tag}`, makeRoundedBox(0.010 * S, 0.014 * S, 0.095 * S, 0.003 * S, 1, 2.5), matTray);
            divV.position.set(0.03 * S, 0.011 * S, -0.065 * S);

            const mug = makeMesh(`mess_mug_${sp.tag}`, mugGeo, sp.tag === 'l' ? matAccent : matCream);
            mug.position.set(0.115 * S, 0.008 * S, 0.052 * S);
            const mugHandlePts = [
                [0.115 * S + rMug * 0.9, 0.072 * S, 0.052 * S],
                [0.115 * S + rMug * 1.55, 0.062 * S, 0.052 * S],
                [0.115 * S + rMug * 1.55, 0.032 * S, 0.052 * S],
                [0.115 * S + rMug * 0.9, 0.024 * S, 0.052 * S]
            ];
            const mugHandle = makeMesh(`mess_mug_handle_${sp.tag}`, makeTaperedTube(mugHandlePts, 0.006 * S, 10, 6), matBrass);
            tGrp.add(tray, divH, divV, mug, mugHandle);
        }
        mugGeo.dispose();
    }

    rivetGeo.dispose();
    footGeo.dispose();

    // --- 6. Sockets & Analytical Colliders ---
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot', animGroup, [0.34 * S, L.tableH, 0.22 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    if (hasBenches) {
        const seatXs = [-L.tableW * 0.26, L.tableW * 0.26];
        let seatIdx = 1;
        for (const sz of [1, -1]) {
            for (const sx of seatXs) {
                addSocket(
                    `seat_point_${seatIdx++}`,
                    animGroup,
                    [sx, L.benchH, sz * L.benchOffsetZ],
                    [0, sz > 0 ? Math.PI : 0, 0],
                    { accepts: ['character_rider'] }
                );
            }
        }
    }

    addAutoCollider(topGroup, { name: 'col_mess_tabletop', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (hasBenches && benchGroups.length === 2) {
        addAutoCollider(benchGroups[0], { name: 'col_mess_bench_back', type: 'box', parentNode: animGroup, layer: 'prop' });
        addAutoCollider(benchGroups[1], { name: 'col_mess_bench_front', type: 'box', parentNode: animGroup, layer: 'prop' });
    } else {
        addAutoCollider(animGroup, { name: 'col_mess_frame', type: 'box', parentNode: animGroup, layer: 'prop' });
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