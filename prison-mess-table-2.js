// Asset: prison_mess_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Heavy-duty bolted institutional mess hall dining table with benches or cantilevered stools.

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
    affordances: ['dining_table', 'multi_seat_bench', 'surface_placement', 'industrial_fixture'],
    sceneTags: ['prison', 'mess_hall', 'cafeteria', 'table', 'bench', 'industrial', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'stainless_steel', options: ['stainless_steel', 'institution_olive', 'cellblock_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.80, min: 1.40, max: 2.20, step: 0.20 },
        seatLayout: { type: 'select', group: 'structure', default: 'benches', options: ['benches', 'stools'] },
        hasMealTrays: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Standard Steel Mess Table',
            values: { colorway: 'stainless_steel', accentColor: '', widthSpan: 1.80, seatLayout: 'benches', hasMealTrays: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Olive Four-Seater',
            values: { colorway: 'institution_olive', accentColor: '', widthSpan: 1.40, seatLayout: 'benches', hasMealTrays: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Long Eight-Seater Hall Table',
            values: { colorway: 'stainless_steel', accentColor: '', widthSpan: 2.20, seatLayout: 'benches', hasMealTrays: true, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Lockdown Night Patrol Stools',
            values: { colorway: 'cellblock_orange', accentColor: '#FF9E2C', widthSpan: 1.80, seatLayout: 'stools', hasMealTrays: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Cantilever Stool Table',
            values: { colorway: 'institution_olive', accentColor: '#00E5FF', widthSpan: 1.60, seatLayout: 'stools', hasMealTrays: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['prison_bunk_bed', 'cafeteria_serving_counter', 'cellblock_security_bench', 'institutional_water_fountain'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart, addSocket,
        addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['stainless_steel', 'institution_olive', 'cellblock_orange'], 'stainless_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.40, 2.20, 1.80);
    const seatLayout = pick(options.seatLayout, ['benches', 'stools'], 'benches');
    const hasMealTrays = options.hasMealTrays !== undefined ? Boolean(options.hasMealTrays) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, seatLayout, hasMealTrays, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        stainless_steel: {
            top: '#B6C1CC', frame: '#363D47', seat: '#7B8591', rubber: '#22262C',
            chrome: '#C8D3DE', cup: '#D96B27', glow: '#FF9E2C', plaqueBg: '#272D35', plaqueText: '#E8EEF4'
        },
        institution_olive: {
            top: '#A5AE9E', frame: '#3F4B3E', seat: '#5C6957', rubber: '#232724',
            chrome: '#BFC8CE', cup: '#C98A2E', glow: '#FFF0A0', plaqueBg: '#2B332A', plaqueText: '#E6ECE2'
        },
        cellblock_orange: {
            top: '#AEB6BE', frame: '#2E343D', seat: '#C6642B', rubber: '#1F2329',
            chrome: '#C5CFD9', cup: '#2F6FD6', glow: '#FF9E2C', plaqueBg: '#262B33', plaqueText: '#FFD29D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.stainless_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isLong = widthSpan >= 2.0;
    const stoolsPerSide = widthSpan >= 2.0 ? 4 : (widthSpan <= 1.45 ? 2 : 3);

    const L = strictLayout({
        S,
        tableW: widthSpan * S,
        tableD: 0.78 * S,
        tableH: 0.76 * S,
        topThick: 0.052 * S,
        bumperH: 0.032 * S,
        bumperPad: 0.014 * S,
        apronH: 0.11 * S,
        apronD: 0.34 * S,
        seatH: 0.45 * S,
        seatThick: 0.044 * S,
        seatD: 0.27 * S,
        seatCenterZ: 0.63 * S,
        baseRailH: 0.038 * S,
        baseRailW: 0.068 * S,
        baseRailD: 1.38 * S,
        colW: 0.062 * S,
        colD: 0.062 * S,
        legSpanX: (widthSpan * 0.5 - 0.24) * S,
        rBolt: 0.011 * S,
        rStrut: 0.022 * S,
        rStool: 0.155 * S,
        rStoolStem: 0.026 * S,
        trayW: 0.34 * S,
        trayD: 0.24 * S,
        trayH: 0.024 * S,
        rCup: 0.034 * S,
        cupH: 0.092 * S,
        smooth: roleProfile.smoothness || 2.5
    });

    const matTop = makeMat('mat_mess_top', 'primary_surface', {
        color: pal.top, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86,
        microKind: 'metal', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_mess_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.78,
        microKind: 'metal', weathering: 'subtle'
    });
    const matSeat = makeMat('mat_mess_seat', 'secondary_trim', {
        color: pal.seat, roughness: 0.62, metalness: 0.18, hdrMetalness: 0.42,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matRubber = makeMat('mat_mess_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02,
        microKind: 'rubber'
    });
    const matChrome = makeMat('mat_mess_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matCup = makeMat('mat_mess_cup', 'cloth_accent', {
        color: pal.cup, roughness: 0.44, metalness: 0.02
    });
    const matBread = makeMat('mat_mess_bread', 'organic_skin', {
        color: '#D59C58', roughness: 0.78, metalness: 0.01
    });
    const matStew = makeMat('mat_mess_stew', 'organic_skin', {
        color: '#8C4E2B', roughness: 0.56, metalness: 0.02
    });
    const matGreens = makeMat('mat_mess_greens', 'organic_skin', {
        color: '#4F8A47', roughness: 0.68, metalness: 0.01
    });
    const matLed = makeMat('mat_mess_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_mess_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.chrome;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.cup;
        ctx.fillRect(26, 26, 26, h - 52);
        ctx.fillStyle = pal.plaqueText;
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BLOCK B · 04', w * 0.55, h * 0.44, w - 110);
        ctx.font = 'bold 26px sans-serif';
        ctx.fillStyle = pal.chrome;
        ctx.fillText('MESS HALL UNIT', w * 0.55, h * 0.74, w - 110);
    }, { width: 512, height: 192, transparent: false, roughness: 0.36, metalness: 0.20 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.stainless_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mess_top) matByName.mat_mess_top.color.set(p.top);
        if (matByName.mat_mess_frame) matByName.mat_mess_frame.color.set(p.frame);
        if (matByName.mat_mess_seat) matByName.mat_mess_seat.color.set(p.seat);
        if (matByName.mat_mess_rubber) matByName.mat_mess_rubber.color.set(p.rubber);
        if (matByName.mat_mess_chrome) matByName.mat_mess_chrome.color.set(p.chrome);
        if (matByName.mat_mess_cup) matByName.mat_mess_cup.color.set(p.cup);
        if (matByName.mat_mess_led) {
            matByName.mat_mess_led.color.set(g);
            setDayEmissive(matByName.mat_mess_led, g, 0.18);
            setNightEmissive(matByName.mat_mess_led, g, 1.45);
        }
    });

    // --- 1. Primary Tabletop Slab & Wrap-Around Bumper ---
    const topY = L.tableH - L.topThick * 0.5;
    const tabletop = markNamedPart(makeMesh(
        'mess_tabletop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.016 * S, 2, L.smooth)),
        matTop
    ));
    tabletop.position.set(0, topY, 0);
    animGroup.add(tabletop);

    const bumper = markNamedPart(makeMesh(
        'mess_edge_bumper',
        makeRoundedBox(L.tableW + L.bumperPad, L.bumperH, L.tableD + L.bumperPad, 0.012 * S, 2, L.smooth),
        matRubber
    ));
    bumper.position.set(0, topY, 0);
    animGroup.add(bumper);

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.bumperH + 0.012 * S, 0.085 * S, 0.010 * S, 1, 2.5));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.016 * S, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cx = sx * (L.tableW * 0.5 - 0.032 * S);
            const cz = sz * (L.tableD * 0.5 - 0.032 * S);
            const cap = makeMesh(`mess_corner_guard_${tag}`, cornerGeo, matChrome);
            cap.position.set(cx, topY, cz);
            animGroup.add(cap);
        }
    }
    cornerGeo.dispose();

    // --- 2. Under-Table Steel Spine Apron, Side Panels & End Plaques ---
    const apronY = L.tableH - L.topThick - L.apronH * 0.5 + 0.008 * S;
    const apronSpanW = L.tableW - 0.16 * S;
    const spineCore = markNamedPart(makeMesh(
        'mess_under_spine',
        makeRoundedBox(apronSpanW, L.apronH, L.apronD, 0.010 * S, 2, 2.5),
        matFrame
    ));
    spineCore.position.set(0, apronY, 0);
    animGroup.add(spineCore);

    const sideRecessGeo = makeRecessedPanel(apronSpanW - 0.10 * S, L.apronH * 0.72, 0.024 * S, 0.014 * S, 0.012 * S, 0.004 * S);
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'front' : 'back';
        const panel = makeMesh(`mess_apron_panel_${tag}`, sideRecessGeo, matFrame);
        panel.position.set(0, apronY, sz * (L.apronD * 0.5 + 0.004 * S));
        if (sz < 0) panel.rotation.y = Math.PI;
        animGroup.add(panel);

        const ledStrip = makeMesh(`mess_under_led_${tag}`, makeRoundedBox(apronSpanW * 0.34, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.5), matLed, false);
        ledStrip.position.set(0, apronY - L.apronH * 0.5 - 0.002 * S, sz * (L.apronD * 0.5 - 0.018 * S));
        animGroup.add(ledStrip);
    }
    sideRecessGeo.dispose();

    const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.apronH * 0.78, L.apronD * 0.76, 0.004 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const plaqueHost = makeMesh(`mess_end_plaque_${tag}`, plaqueFrameGeo, matChrome);
        plaqueHost.position.set(sx * (apronSpanW * 0.5 + 0.008 * S), apronY, 0);
        animGroup.add(plaqueHost);
        mountSurfaceDecal(`mess_plaque_decal_${tag}`, plaqueHost, matPlaqueDecal, [L.apronD * 0.68, L.apronH * 0.66], {
            face: sx > 0 ? '+x' : '-x', surfaceOffset: 0.0035 * S
        });
    }
    plaqueFrameGeo.dispose();

    // --- 3. Heavy Bolted Floor Pedestals & Diagonal Outrigger Supports ---
    const legXs = isLong ? [-L.legSpanX, 0, L.legSpanX] : [-L.legSpanX, L.legSpanX];
    const colTopY = apronY + 0.012 * S;
    const colH = colTopY - L.baseRailH * 0.5;
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, colH, L.colD, 0.010 * S, 2, 2.5));
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseRailW, L.baseRailH, L.baseRailD, 0.008 * S, 2, 2.5));
    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.018 * S, 0.14 * S, 0.005 * S, 1, 2.5));
    const gasketGeo = makeRoundedBox(0.152 * S, 0.008 * S, 0.152 * S, 0.003 * S, 1, 2.5);

    for (let i = 0; i < legXs.length; i++) {
        const lx = legXs[i];
        const tag = `p${i + 1}`;

        const baseRail = markNamedPart(makeMesh(`mess_base_rail_${tag}`, railGeo, matFrame));
        baseRail.position.set(lx, L.baseRailH * 0.5 + 0.006 * S, 0);
        animGroup.add(baseRail);

        for (const pz of [-L.seatCenterZ, 0, L.seatCenterZ]) {
            const pTag = pz === 0 ? 'mid' : (pz > 0 ? 'f' : 'b');
            const gasket = makeMesh(`mess_foot_gasket_${tag}_${pTag}`, gasketGeo, matRubber);
            gasket.position.set(lx, 0.004 * S, pz);
            const pad = makeMesh(`mess_anchor_plate_${tag}_${pTag}`, footPadGeo, matFrame);
            pad.position.set(lx, 0.015 * S, pz);
            animGroup.add(gasket, pad);

            for (const bx of [-1, 1]) {
                for (const bz of [-1, 1]) {
                    const bolt = makeMesh(`mess_floor_bolt_${tag}_${pTag}_${bx > 0 ? 'l' : 'r'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
                    bolt.position.set(lx + bx * 0.048 * S, 0.026 * S, pz + bz * 0.048 * S);
                    animGroup.add(bolt);
                }
            }
        }

        for (const sz of [-1, 1]) {
            const cTag = sz > 0 ? 'f' : 'b';
            const cz = sz * (L.apronD * 0.34);
            const col = markNamedPart(makeMesh(`mess_column_${tag}_${cTag}`, colGeo, matFrame));
            col.position.set(lx, L.baseRailH * 0.5 + colH * 0.5, cz);
            animGroup.add(col);

            makeStrutBetween(
                `mess_outrigger_arm_${tag}_${cTag}`,
                [lx, 0.24 * S, cz],
                [lx, L.seatH - L.seatThick - 0.010 * S, sz * L.seatCenterZ],
                L.rStrut, matFrame, { parent: animGroup, embed: 0.018 * S }
            );
            makeStrutBetween(
                `mess_knee_brace_${tag}_${cTag}`,
                [lx, L.baseRailH + 0.005 * S, sz * (L.seatCenterZ - 0.08 * S)],
                [lx, L.seatH - L.seatThick - 0.020 * S, sz * L.seatCenterZ],
                L.rStrut * 0.82, matFrame, { parent: animGroup, embed: 0.016 * S }
            );
        }

        makeStrutBetween(
            `mess_cross_brace_${tag}`,
            [lx, 0.22 * S, -L.apronD * 0.34],
            [lx, 0.22 * S, L.apronD * 0.34],
            L.rStrut * 0.85, matFrame, { parent: animGroup, embed: 0.015 * S }
        );
    }

    makeStrutBetween(
        'mess_lower_tie_bar',
        [-L.legSpanX, 0.16 * S, 0],
        [L.legSpanX, 0.16 * S, 0],
        L.rStrut * 0.90, matFrame, { parent: animGroup, embed: 0.018 * S }
    );
    colGeo.dispose();
    railGeo.dispose();
    footPadGeo.dispose();
    gasketGeo.dispose();

    // --- 4. Seating Structure (Continuous Benches OR Cantilevered Stools) ---
    if (seatLayout === 'benches') {
        const benchW = L.tableW - 0.04 * S;
        const benchGeo = bakeConvexEdgeHighlight(makeRoundedBox(benchW, L.seatThick, L.seatD, 0.014 * S, 2, L.smooth));
        const benchRibGeo = makeRoundedBox(benchW - 0.12 * S, 0.026 * S, 0.052 * S, 0.006 * S, 1, 2.5);
        const benchCapGeo = makeRoundedBox(0.024 * S, L.seatThick - 0.010 * S, L.seatD + 0.008 * S, 0.008 * S, 1, 2.5);

        for (const sz of [-1, 1]) {
            const tag = sz > 0 ? 'front' : 'back';
            const bz = sz * L.seatCenterZ;
            const bench = markNamedPart(makeMesh(`mess_bench_${tag}`, benchGeo, matSeat));
            bench.position.set(0, L.seatH - L.seatThick * 0.5, bz);
            animGroup.add(bench);

            const rib = makeMesh(`mess_bench_rib_${tag}`, benchRibGeo, matFrame);
            rib.position.set(0, L.seatH - L.seatThick - 0.010 * S, bz);
            animGroup.add(rib);

            for (const sx of [-1, 1]) {
                const cap = makeMesh(`mess_bench_endcap_${tag}_${sx > 0 ? 'l' : 'r'}`, benchCapGeo, matRubber);
                cap.position.set(sx * (benchW * 0.5 + 0.004 * S), L.seatH - L.seatThick * 0.5, bz);
                animGroup.add(cap);
            }

            for (let i = 0; i < legXs.length; i++) {
                for (const dz of [-0.065 * S, 0.065 * S]) {
                    const rivet = makeMesh(`mess_bench_bolt_${tag}_${i}_${dz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
                    rivet.position.set(legXs[i], L.seatH + 0.004 * S, bz + dz);
                    animGroup.add(rivet);
                }
            }
        }
        benchGeo.dispose();
        benchRibGeo.dispose();
        benchCapGeo.dispose();
    } else {
        const stoolBeamW = L.tableW - 0.22 * S;
        const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(stoolBeamW, 0.042 * S, 0.046 * S, 0.008 * S, 2, 2.5));
        const stoolPanGeo = makeLatheProfile([
            [0, 0],
            [L.rStool * 0.42, 0],
            [L.rStool * 0.96, 0.014 * S],
            [L.rStool, 0.028 * S],
            [L.rStool * 0.94, 0.040 * S],
            [L.rStool * 0.52, 0.036 * S],
            [0, 0.034 * S]
        ], 14);
        const stoolStemGeo = makeLatheProfile([
            [0, 0],
            [L.rStoolStem * 1.55, 0],
            [L.rStoolStem * 1.55, 0.014 * S],
            [L.rStoolStem, 0.022 * S],
            [L.rStoolStem, 0.088 * S],
            [L.rStoolStem * 1.70, 0.098 * S],
            [0, 0.098 * S]
        ], 12);

        const beamY = L.seatH - 0.11 * S;
        for (const sz of [-1, 1]) {
            const tag = sz > 0 ? 'front' : 'back';
            const bz = sz * L.seatCenterZ;
            const beam = markNamedPart(makeMesh(`mess_stool_rail_${tag}`, beamGeo, matFrame));
            beam.position.set(0, beamY, bz);
            animGroup.add(beam);

            const span = stoolBeamW - 0.26 * S;
            for (let k = 0; k < stoolsPerSide; k++) {
                const frac = stoolsPerSide === 1 ? 0.5 : k / (stoolsPerSide - 1);
                const sx = -span * 0.5 + frac * span;
                const stem = makeMesh(`mess_stool_stem_${tag}_${k + 1}`, stoolStemGeo, matChrome);
                stem.position.set(sx, beamY + 0.010 * S, bz);
                const pan = markNamedPart(makeMesh(`mess_stool_seat_${tag}_${k + 1}`, stoolPanGeo, matSeat));
                pan.position.set(sx, L.seatH - 0.038 * S, bz);
                animGroup.add(stem, pan);
            }
        }
        beamGeo.dispose();
        stoolPanGeo.dispose();
        stoolStemGeo.dispose();
    }
    boltGeo.dispose();

    // --- 5. Meal Trays, Tumblers, Utensils & Center Condiment Caddy (Structure Knob) ---
    if (hasMealTrays) {
        const caddy = markNamedPart(makeMesh(
            'mess_condiment_caddy',
            makeRecessedPanel(0.18 * S, 0.048 * S, 0.10 * S, 0.010 * S, 0.036 * S, 0.004 * S, { upAxis: '+y' }),
            matFrame
        ));
        caddy.position.set(0.03 * S, L.tableH + 0.022 * S, -0.01 * S);
        caddy.rotation.y = 0.06;
        animGroup.add(caddy);

        const shakerGeo = makeLatheProfile([
            [0, 0], [0.020 * S, 0], [0.022 * S, 0.056 * S], [0.017 * S, 0.068 * S], [0, 0.070 * S]
        ], 10);
        const shakerL = makeMesh('mess_shaker_salt', shakerGeo, matChrome);
        shakerL.position.set(-0.015 * S, L.tableH + 0.014 * S, -0.01 * S);
        const shakerR = makeMesh('mess_shaker_pepper', shakerGeo, matRubber);
        shakerR.position.set(0.072 * S, L.tableH + 0.014 * S, -0.01 * S);
        animGroup.add(shakerL, shakerR);
        shakerGeo.dispose();

        const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.014 * S, L.trayH * 0.72, 0.004 * S, { upAxis: '+y' });
        const ribLongGeo = makeRoundedBox(L.trayW - 0.032 * S, L.trayH * 0.56, 0.008 * S, 0.002 * S, 1, 2.4);
        const ribShortGeo = makeRoundedBox(0.008 * S, L.trayH * 0.56, L.trayD * 0.44, 0.002 * S, 1, 2.4);
        const cupGeo = makeLatheProfile([
            [0, 0], [L.rCup * 0.80, 0], [L.rCup, L.cupH], [L.rCup * 0.86, L.cupH], [L.rCup * 0.70, 0.012 * S], [0, 0.012 * S]
        ], 12);
        const spoonGeo = makeRoundedBox(0.13 * S, 0.006 * S, 0.022 * S, 0.003 * S, 1, 2.5);
        const breadGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.95, seed: 11 });
        const stewGeo = makeSmoothBlob(0.038 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.45, scaleY: 0.40, scaleZ: 1.05, seed: 23 });
        const peasGeo = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.15, scaleY: 0.42, scaleZ: 0.95, seed: 37 });

        const traySpecs = [
            { x: -L.tableW * 0.28, z: L.tableD * 0.23, yaw: (rand() - 0.5) * 0.09 },
            { x: L.tableW * 0.27, z: L.tableD * 0.22, yaw: (rand() - 0.5) * 0.09 },
            { x: -L.tableW * 0.26, z: -L.tableD * 0.22, yaw: Math.PI + (rand() - 0.5) * 0.09 }
        ];
        if (widthSpan >= 1.80) {
            traySpecs.push({ x: L.tableW * 0.29, z: -L.tableD * 0.23, yaw: Math.PI + (rand() - 0.5) * 0.09 });
        }

        for (let t = 0; t < traySpecs.length; t++) {
            const sp = traySpecs[t];
            const trayGrp = new THREE.Group();
            trayGrp.name = `mess_meal_set_${t + 1}`;
            trayGrp.position.set(sp.x, L.tableH - 0.002 * S, sp.z);
            trayGrp.rotation.y = sp.yaw;

            const trayBase = makeMesh(`mess_meal_tray_${t + 1}`, trayGeo, matChrome);
            trayBase.position.set(0, L.trayH * 0.5, 0);
            const divH = makeMesh(`mess_tray_div_h_${t + 1}`, ribLongGeo, matChrome);
            divH.position.set(0, L.trayH * 0.45, 0);
            const divV = makeMesh(`mess_tray_div_v_${t + 1}`, ribShortGeo, matChrome);
            divV.position.set(0.02 * S, L.trayH * 0.45, -L.trayD * 0.22);

            const stew = makeMesh(`mess_food_stew_${t + 1}`, stewGeo, matStew);
            stew.position.set(-0.07 * S, L.trayH * 0.48, 0.052 * S);
            const bread = makeMesh(`mess_food_bread_${t + 1}`, breadGeo, matBread);
            bread.position.set(0.08 * S, L.trayH * 0.65, 0.052 * S);
            const peas = makeMesh(`mess_food_greens_${t + 1}`, peasGeo, matGreens);
            peas.position.set(-0.06 * S, L.trayH * 0.48, -0.052 * S);

            const cup = makeMesh(`mess_tumbler_${t + 1}`, cupGeo, matCup);
            cup.position.set(L.trayW * 0.5 + 0.055 * S, 0, -0.035 * S);
            const spoon = makeMesh(`mess_spoon_${t + 1}`, spoonGeo, matChrome);
            spoon.position.set(L.trayW * 0.5 + 0.045 * S, 0.003 * S, 0.065 * S);
            spoon.rotation.y = 1.48;

            trayGrp.add(trayBase, divH, divV, stew, bread, peas, cup, spoon);
            animGroup.add(trayGrp);
        }

        trayGeo.dispose();
        ribLongGeo.dispose();
        ribShortGeo.dispose();
        cupGeo.dispose();
        spoonGeo.dispose();
        breadGeo.dispose();
        stewGeo.dispose();
        peasGeo.dispose();
    }

    // --- 6. Ergonomic Sockets & Analytical Colliders ---
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot', animGroup, [L.tableW * 0.38, L.tableH, L.tableD * 0.22], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    const seatsPerSide = seatLayout === 'stools' ? stoolsPerSide : (isLong ? 4 : (widthSpan <= 1.45 ? 2 : 3));
    const seatSpanX = L.tableW - 0.44 * S;
    let seatIdx = 1;
    for (const sz of [1, -1]) {
        const yaw = sz > 0 ? Math.PI : 0;
        for (let k = 0; k < seatsPerSide; k++) {
            const frac = seatsPerSide === 1 ? 0.5 : k / (seatsPerSide - 1);
            const sx = -seatSpanX * 0.5 + frac * seatSpanX;
            addSocket(`seat_point_${seatIdx}`, animGroup, [sx, L.seatH, sz * L.seatCenterZ], [0, yaw, 0], {
                accepts: ['character_rider']
            });
            seatIdx++;
        }
    }

    addCollider({
        name: 'col_mess_table_main',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.tableH * 0.5, 0],
        halfExtents: [L.tableW * 0.5 + 0.01 * S, L.tableH * 0.5, L.tableD * 0.5 + 0.01 * S],
        layer: 'prop'
    });
    for (const sz of [1, -1]) {
        addCollider({
            name: `col_mess_seat_${sz > 0 ? 'front' : 'back'}`,
            type: 'box',
            parentNode: animGroup,
            center: [0, L.seatH * 0.5, sz * L.seatCenterZ],
            halfExtents: [L.tableW * 0.49, L.seatH * 0.5, L.seatD * 0.52],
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
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}