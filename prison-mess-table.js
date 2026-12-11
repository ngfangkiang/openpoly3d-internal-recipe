// Asset: prison_mess_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Institutional bolted-down steel prison mess table with benches/cantilever stools, mess trays, and stenciled ID plaques.

export const meta = {
    id: 'prison_mess_table',
    name: 'Prison Mess Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['dining_table', 'multi_seat_bench', 'surface_placement'],
    sceneTags: ['prison', 'mess_hall', 'cafeteria', 'table', 'bench', 'steel', 'industrial', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'stainless_steel', options: ['stainless_steel', 'cellblock_olive', 'corrections_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.80, min: 1.50, max: 2.10, step: 0.15 },
        seatingStyle: { type: 'select', group: 'structure', default: 'attached_benches', options: ['attached_benches', 'cantilever_stools'] },
        hasMessTrays: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cellblock Mess Table', values: { colorway: 'stainless_steel', accentColor: '', widthSpan: 1.80, seatingStyle: 'attached_benches', hasMessTrays: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 4-Stool Table', values: { colorway: 'cellblock_olive', accentColor: '', widthSpan: 1.50, seatingStyle: 'cantilever_stools', hasMessTrays: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Full Cafeteria Bench', values: { colorway: 'corrections_blue', accentColor: '', widthSpan: 2.10, seatingStyle: 'attached_benches', hasMessTrays: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Lockdown Hall', values: { colorway: 'stainless_steel', accentColor: '#FF9E2C', widthSpan: 1.80, seatingStyle: 'attached_benches', hasMessTrays: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stool Mess Station', values: { colorway: 'cellblock_olive', accentColor: '#00E5FF', widthSpan: 1.80, seatingStyle: 'cantilever_stools', hasMessTrays: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['prison_cell_bunk', 'prison_cafeteria_tray_rack', 'prison_guard_desk', 'prison_cell_door_2m'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['stainless_steel', 'cellblock_olive', 'corrections_blue'], 'stainless_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.50, 2.10, 1.80);
    const seatingStyle = pick(options.seatingStyle, ['attached_benches', 'cantilever_stools'], 'attached_benches');
    const hasMessTrays = options.hasMessTrays !== undefined ? Boolean(options.hasMessTrays) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, seatingStyle, hasMessTrays, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        stainless_steel: {
            steel: '#B4C0CC', frame: '#3C434D', bolt: '#CFD8E2', rubber: '#262A30',
            tray: '#D97B29', cup: '#4B6B8A', stew: '#9C5B34', bread: '#D8B47C', peas: '#588F4A',
            plaqueBg: '#2A3038', plaqueInk: '#F0D060', glow: '#FF9E2C'
        },
        cellblock_olive: {
            steel: '#7E8C7A', frame: '#353C34', bolt: '#C4CCD4', rubber: '#252926',
            tray: '#C8A858', cup: '#5A6358', stew: '#8E4E2E', bread: '#D4B074', peas: '#639452',
            plaqueBg: '#272E26', plaqueInk: '#E8E2C8', glow: '#FFB84D'
        },
        corrections_blue: {
            steel: '#68829E', frame: '#2B3645', bolt: '#C8D4E0', rubber: '#22262E',
            tray: '#D6692B', cup: '#C6CED8', stew: '#965432', bread: '#D6B680', peas: '#548C4C',
            plaqueBg: '#1F2A38', plaqueInk: '#F2C94C', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.stainless_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tableW: widthSpan * S,
        tableH: 0.75 * S,
        tableD: 0.78 * S,
        topThick: 0.052 * S,
        apronH: 0.085 * S,
        seatH: 0.45 * S,
        benchD: 0.28 * S,
        benchThick: 0.042 * S,
        rStool: 0.155 * S,
        seatZ: 0.65 * S,
        pedX: widthSpan * 0.34 * S,
        seatX: widthSpan * 0.27 * S,
        basePlateH: 0.022 * S,
        rPed: 0.042 * S,
        rArm: 0.022 * S,
        rBolt: 0.013 * S
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.5);
    const matSteel = makeMat('mat_table_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_table_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.48, metalness: 0.48, hdrMetalness: 0.80,
        microKind: 'metal', weathering: 'subtle'
    });
    const matBolt = makeMat('mat_table_bolt', 'metal_hardware', {
        color: pal.bolt, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_table_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matTray = makeMat('mat_mess_tray', 'secondary_trim', {
        color: pal.tray, roughness: 0.52, metalness: 0.04
    });
    const matCup = makeMat('mat_mess_cup', 'secondary_trim', {
        color: pal.cup, roughness: 0.46, metalness: 0.06
    });
    const matStew = makeMat('mat_food_stew', 'organic_skin', {
        color: pal.stew, roughness: 0.72, metalness: 0.02
    });
    const matBread = makeMat('mat_food_bread', 'organic_skin', {
        color: pal.bread, roughness: 0.84, metalness: 0.01
    });
    const matPeas = makeMat('mat_food_peas', 'organic_skin', {
        color: pal.peas, roughness: 0.74, metalness: 0.02
    });
    const matGlow = makeMat('mat_table_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_table_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.plaqueInk;
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = pal.plaqueInk;
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BLOCK C · T-04', w * 0.5, h * 0.40, w - 32);
        ctx.font = 'bold 20px monospace';
        ctx.fillStyle = '#CFD8E2';
        ctx.fillText('BOLTED SPEC-09', w * 0.5, h * 0.72, w - 36);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.25, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.stainless_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_table_steel) matByName.mat_table_steel.color.set(p.steel);
        if (matByName.mat_table_frame) matByName.mat_table_frame.color.set(p.frame);
        if (matByName.mat_table_bolt) matByName.mat_table_bolt.color.set(p.bolt);
        if (matByName.mat_table_rubber) matByName.mat_table_rubber.color.set(p.rubber);
        if (matByName.mat_mess_tray) matByName.mat_mess_tray.color.set(p.tray);
        if (matByName.mat_mess_cup) matByName.mat_mess_cup.color.set(p.cup);
        if (matByName.mat_table_beacon) {
            matByName.mat_table_beacon.color.set(g);
            setDayEmissive(matByName.mat_table_beacon, g, 0.18);
            setNightEmissive(matByName.mat_table_beacon, g, 1.55);
        }
    });

    const tableGroup = makeGroup('table_structure_group');
    animGroup.add(tableGroup);

    // 1. Primary Tabletop & Heavy Edge Bumper
    const topY = L.tableH - L.topThick * 0.5;
    const tabletop = markNamedPart(makeMesh(
        'mess_tabletop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.018 * S, 2, smooth)),
        matSteel
    ));
    tabletop.position.set(0, topY, 0);
    tableGroup.add(tabletop);

    const edgeBumper = makeMesh(
        'mess_tabletop_bumper',
        makeRoundedBox(L.tableW + 0.012 * S, L.topThick * 0.42, L.tableD + 0.012 * S, 0.010 * S, 2, 2.5),
        matRubber
    );
    edgeBumper.position.set(0, topY - 0.004 * S, 0);
    tableGroup.add(edgeBumper);

    // Subtle tabletop alignment ribs for top-down industrial detail
    for (const sgn of [-1, 1]) {
        const rib = makeMesh(
            `tabletop_seam_rib_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.014 * S, 0.005 * S, L.tableD - 0.10 * S, 0.002 * S, 1, 2.5),
            matBolt
        );
        rib.position.set(sgn * (L.tableW * 0.5 - 0.065 * S), L.tableH + 0.0015 * S, 0);
        tableGroup.add(rib);
    }

    // 2. Under-Table Apron, Spine Beam & Recessed Front/Back Panels
    const apronY = L.tableH - L.topThick - L.apronH * 0.5 + 0.006 * S;
    const underCore = markNamedPart(makeMesh(
        'mess_under_apron',
        makeRoundedBox(L.tableW - 0.14 * S, L.apronH, L.tableD - 0.16 * S, 0.010 * S, 1, 2.6),
        matFrame
    ));
    underCore.position.set(0, apronY, 0);
    tableGroup.add(underCore);

    const spineBeam = markNamedPart(makeMesh(
        'mess_center_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedX * 2 + 0.12 * S, 0.075 * S, 0.095 * S, 0.010 * S, 2, 2.5)),
        matFrame
    ));
    spineBeam.position.set(0, apronY - L.apronH * 0.5 - 0.025 * S, 0);
    tableGroup.add(spineBeam);

    // Front (+Z) and Rear (-Z) stenciled ID plaques mounted cleanly proud of the apron
    for (const sz of [1, -1]) {
        const faceTag = sz > 0 ? 'front' : 'back';
        const plaqueHost = markNamedPart(makeMesh(
            `mess_id_plaque_${faceTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.105 * S, 0.016 * S, 0.005 * S, 1, 2.5)),
            matBolt
        ));
        mountOnBounds(plaqueHost, underCore, sz > 0 ? '+z' : '-z', 0.002 * S, [0, -0.008 * S, 0], tableGroup);
        mountSurfaceDecal(
            `mess_id_decal_${faceTag}`,
            plaqueHost,
            plaqueDecalMat,
            [0.24 * S, 0.088 * S],
            { face: sz > 0 ? '+z' : '-z', surfaceOffset: 0.0045 * S }
        );
    }

    // Under-table welded utility rack bars (visible from low & back-3/4 views)
    const rackY = apronY - L.apronH * 0.5 - 0.055 * S;
    for (const rz of [-0.14 * S, 0, 0.14 * S]) {
        makeStrutBetween(
            `under_rack_bar_${rz < 0 ? 'b' : rz > 0 ? 'f' : 'c'}`,
            [-L.pedX + 0.03 * S, rackY, rz],
            [L.pedX - 0.03 * S, rackY, rz],
            0.009 * S, matBolt, { parent: tableGroup, embed: 0.012 * S }
        );
    }

    // 3. Twin Bolted Steel Pedestal Legs & Floor Anchor Plates
    const pedTopY = apronY - L.apronH * 0.25;
    const pedGeo = makeLatheProfile([
        [0, 0], [L.rPed * 1.45, 0], [L.rPed * 1.45, 0.032 * S],
        [L.rPed * 1.08, 0.048 * S], [L.rPed, 0.09 * S],
        [L.rPed, pedTopY - 0.06 * S], [L.rPed * 1.32, pedTopY - 0.02 * S],
        [L.rPed * 1.32, pedTopY], [0, pedTopY]
    ], 12);
    const boltGeo = makeLatheProfile([
        [0, 0], [L.rBolt * 1.25, 0], [L.rBolt * 1.25, 0.007 * S],
        [L.rBolt, 0.008 * S], [L.rBolt, 0.020 * S], [L.rBolt * 0.85, 0.024 * S], [0, 0.024 * S]
    ], 6);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * L.pedX;

        const basePlate = markNamedPart(makeMesh(
            `pedestal_floor_plate_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.basePlateH, 0.64 * S, 0.007 * S, 2, 2.5)),
            matFrame
        ));
        basePlate.position.set(px, L.basePlateH * 0.5, 0);
        tableGroup.add(basePlate);

        const padStrip = makeMesh(
            `pedestal_rubber_pad_${tag}`,
            makeRoundedBox(0.21 * S, 0.006 * S, 0.65 * S, 0.003 * S, 1, 2.5),
            matRubber
        );
        padStrip.position.set(px, 0.003 * S, 0);
        tableGroup.add(padStrip);

        const pedCol = markNamedPart(makeMesh(`pedestal_column_${tag}`, pedGeo, matFrame));
        pedCol.position.set(px, L.basePlateH - 0.006 * S, 0);
        tableGroup.add(pedCol);

        // 4 chunky hex anchor bolts per floor plate
        for (const bx of [-0.065 * S, 0.065 * S]) {
            for (const bz of [-0.25 * S, 0.25 * S]) {
                const bolt = makeMesh(
                    `anchor_bolt_${tag}_${bx > 0 ? 'o' : 'i'}_${bz > 0 ? 'f' : 'b'}`,
                    boltGeo, matBolt
                );
                bolt.position.set(px + bx, L.basePlateH - 0.002 * S, bz);
                tableGroup.add(bolt);
            }
        }

        // Diagonal gusset brace to central spine
        makeStrutBetween(
            `pedestal_gusset_${tag}`,
            [px, 0.36 * S, 0],
            [px - sx * 0.24 * S, apronY - L.apronH * 0.5, 0],
            0.018 * S, matFrame, { parent: tableGroup, embed: 0.018 * S }
        );
    }

    // Horizontal lower tie-bar connecting left and right pedestals
    makeStrutBetween(
        'pedestal_lower_tie_bar',
        [-L.pedX, 0.16 * S, 0],
        [L.pedX, 0.16 * S, 0],
        0.022 * S, matFrame, { parent: tableGroup, embed: 0.020 * S }
    );

    // 4. End-Mounted Table Beacon Stanchion (Micro-Asymmetry + Night Lockdown LED)
    const stX = -L.tableW * 0.5 + 0.08 * S;
    const stanchionBase = markNamedPart(makeMesh(
        'table_beacon_stanchion',
        bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.062 * S, 0.11 * S, 0.008 * S, 2, 2.5)),
        matFrame
    ));
    stanchionBase.position.set(stX, L.tableH + 0.028 * S, -L.tableD * 0.26);
    tableGroup.add(stanchionBase);

    const beaconCap = makeMesh(
        'table_beacon_housing',
        makeRoundedBox(0.056 * S, 0.016 * S, 0.088 * S, 0.005 * S, 1, 2.5),
        matBolt
    );
    beaconCap.position.set(stX, L.tableH + 0.062 * S, -L.tableD * 0.26);
    tableGroup.add(beaconCap);

    const beaconLed = markNamedPart(makeMesh(
        'table_beacon_led',
        makeRoundedBox(0.042 * S, 0.012 * S, 0.026 * S, 0.004 * S, 1, 2.4),
        matGlow, false
    ));
    beaconLed.position.set(stX, L.tableH + 0.072 * S, -L.tableD * 0.26);
    tableGroup.add(beaconLed);

    // 5. Seating Assembly (Structure Knob: attached_benches vs cantilever_stools)
    const seatFrontGroup = makeGroup('seating_front_group');
    const seatBackGroup = makeGroup('seating_back_group');
    animGroup.add(seatFrontGroup, seatBackGroup);

    if (seatingStyle === 'attached_benches') {
        const benchW = L.tableW - 0.08 * S;
        const benchY = L.seatH - L.benchThick * 0.5;
        for (const sz of [1, -1]) {
            const sideTag = sz > 0 ? 'front' : 'back';
            const host = sz > 0 ? seatFrontGroup : seatBackGroup;
            const bz = sz * L.seatZ;

            const benchMesh = markNamedPart(makeMesh(
                `mess_bench_${sideTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(benchW, L.benchThick, L.benchD, 0.014 * S, 2, smooth)),
                matSteel
            ));
            benchMesh.position.set(0, benchY, bz);
            host.add(benchMesh);

            // Twin anti-slip rubber grip pads on bench top
            for (const sx of [-1, 1]) {
                const gripPad = makeMesh(
                    `bench_grip_${sideTag}_${sx > 0 ? 'l' : 'r'}`,
                    makeRoundedBox(benchW * 0.36, 0.007 * S, L.benchD * 0.56, 0.003 * S, 1, 2.5),
                    matRubber
                );
                gripPad.position.set(sx * benchW * 0.23, L.seatH + 0.002 * S, bz);
                host.add(gripPad);
            }

            // Cantilevered steel C-arms & mounting saddles from twin pedestals
            for (const sx of [-1, 1]) {
                const armTag = `${sideTag}_${sx > 0 ? 'l' : 'r'}`;
                const px = sx * L.pedX;
                makeStrutBetween(
                    `bench_arm_horiz_${armTag}`,
                    [px, 0.21 * S, 0],
                    [px, 0.21 * S, bz],
                    L.rArm, matFrame, { parent: host, embed: 0.018 * S }
                );
                makeStrutBetween(
                    `bench_arm_riser_${armTag}`,
                    [px, 0.20 * S, bz],
                    [px, L.seatH - L.benchThick * 0.5, bz],
                    L.rArm * 0.95, matFrame, { parent: host, embed: 0.018 * S }
                );
                makeStrutBetween(
                    `bench_arm_brace_${armTag}`,
                    [px, 0.36 * S, sz * 0.14 * S],
                    [px, 0.21 * S, bz - sz * 0.14 * S],
                    L.rArm * 0.72, matFrame, { parent: host, embed: 0.016 * S }
                );
                const saddle = makeMesh(
                    `bench_saddle_${armTag}`,
                    makeRoundedBox(0.11 * S, 0.022 * S, L.benchD * 0.78, 0.005 * S, 1, 2.5),
                    matBolt
                );
                saddle.position.set(px, L.seatH - L.benchThick - 0.006 * S, bz);
                host.add(saddle);
            }
        }
    } else {
        // 4 Cantilevered Round Institutional Steel Stools
        const stoolGeo = makeLatheProfile([
            [0, 0], [L.rStool * 0.38, 0], [L.rStool * 0.44, 0.018 * S],
            [L.rStool, 0.026 * S], [L.rStool, 0.044 * S],
            [L.rStool * 0.92, 0.048 * S], [L.rStool * 0.65, 0.042 * S], [0, 0.040 * S]
        ], 16);
        const padGeo = makeLatheProfile([
            [0, 0], [L.rStool * 0.72, 0], [L.rStool * 0.72, 0.006 * S],
            [L.rStool * 0.66, 0.009 * S], [0, 0.009 * S]
        ], 14);
        const collarGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.036 * S, 0.042 * S], [0, 0.042 * S]
        ], 10);

        for (const sz of [1, -1]) {
            const sideTag = sz > 0 ? 'f' : 'b';
            const host = sz > 0 ? seatFrontGroup : seatBackGroup;
            for (const sx of [-1, 1]) {
                const tag = `${sideTag}_${sx > 0 ? 'l' : 'r'}`;
                const px = sx * L.pedX;
                const sxPos = sx * L.seatX;
                const szPos = sz * L.seatZ;

                const stool = markNamedPart(makeMesh(`mess_stool_${tag}`, stoolGeo, matSteel));
                stool.position.set(sxPos, L.seatH - 0.045 * S, szPos);
                host.add(stool);

                const pad = makeMesh(`mess_stool_pad_${tag}`, padGeo, matRubber);
                pad.position.set(sxPos, L.seatH - 0.004 * S, szPos);
                host.add(pad);

                const collar = makeMesh(`mess_stool_collar_${tag}`, collarGeo, matBolt);
                collar.position.set(sxPos, L.seatH - 0.082 * S, szPos);
                host.add(collar);

                makeStrutBetween(
                    `stool_arm_${tag}`,
                    [px, 0.22 * S, 0],
                    [sxPos, 0.22 * S, szPos],
                    L.rArm, matFrame, { parent: host, embed: 0.018 * S }
                );
                makeStrutBetween(
                    `stool_riser_${tag}`,
                    [sxPos, 0.21 * S, szPos],
                    [sxPos, L.seatH - 0.042 * S, szPos],
                    L.rArm * 0.95, matFrame, { parent: host, embed: 0.016 * S }
                );
            }
        }
        stoolGeo.dispose();
        padGeo.dispose();
        collarGeo.dispose();
    }

    // 6. Tertiary Storytelling Props: Institutional Cafeteria Trays, Tumblers & Sporks
    if (hasMessTrays) {
        const cupGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.040 * S, 0.102 * S],
            [0.036 * S, 0.106 * S], [0.033 * S, 0.102 * S],
            [0.026 * S, 0.014 * S], [0, 0.014 * S]
        ], 12);
        const traySpecs = [
            { tag: 'l', x: L.seatX * 0.92, z: L.tableD * 0.18, yaw: (rand() - 0.5) * 0.10 },
            { tag: 'r', x: -L.seatX * 0.85, z: -L.tableD * 0.16, yaw: Math.PI + (rand() - 0.5) * 0.12 }
        ];
        for (const ts of traySpecs) {
            const trayGrp = makeGroup(`mess_tray_set_${ts.tag}`);
            trayGrp.position.set(ts.x, L.tableH - 0.002 * S, ts.z);
            trayGrp.rotation.y = ts.yaw;
            tableGroup.add(trayGrp);

            const tW = 0.38 * S, tH = 0.024 * S, tD = 0.26 * S;
            const trayDish = markNamedPart(makeMesh(
                `cafeteria_tray_${ts.tag}`,
                makeRecessedPanel(tW, tH, tD, 0.018 * S, 0.017 * S, 0.005 * S, { upAxis: '+y' }),
                matTray
            ));
            trayDish.position.set(0, tH * 0.5, 0);
            trayGrp.add(trayDish);

            // Compartment dividers
            const divH = makeMesh(`tray_div_h_${ts.tag}`, makeRoundedBox(tW - 0.04 * S, 0.015 * S, 0.010 * S, 0.002 * S, 1, 2.4), matTray);
            divH.position.set(0, 0.012 * S, -0.015 * S);
            const divV1 = makeMesh(`tray_div_v1_${ts.tag}`, makeRoundedBox(0.010 * S, 0.015 * S, tD * 0.44, 0.002 * S, 1, 2.4), matTray);
            divV1.position.set(-0.045 * S, 0.012 * S, -0.068 * S);
            const divV2 = makeMesh(`tray_div_v2_${ts.tag}`, makeRoundedBox(0.010 * S, 0.015 * S, tD * 0.44, 0.002 * S, 1, 2.4), matTray);
            divV2.position.set(0.068 * S, 0.012 * S, -0.068 * S);
            trayGrp.add(divH, divV1, divV2);

            // Stylized cafeteria meal portions
            const stewMound = makeMesh(`tray_stew_${ts.tag}`, makeSmoothBlob(0.048 * S, { scaleX: 1.55, scaleY: 0.42, scaleZ: 0.92, amp: 0.08, seed: ts.tag === 'l' ? 11 : 23 }), matStew);
            stewMound.position.set(-0.04 * S, 0.016 * S, 0.052 * S);
            const breadRoll = makeMesh(`tray_bread_${ts.tag}`, makeRoundedBox(0.082 * S, 0.032 * S, 0.058 * S, 0.014 * S, 2, 2.2), matBread);
            breadRoll.position.set(0.105 * S, 0.022 * S, 0.050 * S);
            breadRoll.rotation.y = 0.14;
            const peasMound = makeMesh(`tray_peas_${ts.tag}`, makeSmoothBlob(0.034 * S, { scaleX: 1.15, scaleY: 0.45, scaleZ: 0.95, amp: 0.12, seed: ts.tag === 'l' ? 37 : 41 }), matPeas);
            peasMound.position.set(0.012 * S, 0.015 * S, -0.068 * S);
            trayGrp.add(stewMound, breadRoll, peasMound);

            // Insulated institutional tumbler & spork
            const cup = markNamedPart(makeMesh(`mess_tumbler_${ts.tag}`, cupGeo, matCup));
            cup.position.set(tW * 0.5 + 0.055 * S, 0, -0.04 * S);
            const spork = makeMesh(`mess_spork_${ts.tag}`, makeRoundedBox(0.018 * S, 0.007 * S, 0.155 * S, 0.003 * S, 1, 2.5), matBolt);
            spork.position.set(tW * 0.5 + 0.052 * S, 0.005 * S, 0.055 * S);
            spork.rotation.y = 0.12;
            trayGrp.add(cup, spork);
        }
        cupGeo.dispose();
    }

    pedGeo.dispose();
    boltGeo.dispose();

    // 7. Standard Blind-Plug Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('seat_point_1', animGroup, [L.seatX, L.seatH, L.seatZ], [0, Math.PI, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_2', animGroup, [-L.seatX, L.seatH, L.seatZ], [0, Math.PI, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_3', animGroup, [L.seatX, L.seatH, -L.seatZ], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_4', animGroup, [-L.seatX, L.seatH, -L.seatZ], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(tableGroup, { name: 'col_mess_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(seatFrontGroup, { name: 'col_mess_seat_front', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(seatBackGroup, { name: 'col_mess_seat_back', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}