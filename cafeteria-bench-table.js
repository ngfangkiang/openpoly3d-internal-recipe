// Asset: cafeteria_bench_table | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy-duty campus cafeteria bench table with folding sled-frame benches, under-table sliding utility tray, lunch trays, and condiment caddy.
// Rig: hinge_mechanism (bench_front_pivot, bench_rear_pivot, drawer_tray_pivot) | Align: bottom-only

export const meta = {
    id: 'cafeteria_bench_table',
    name: 'Cafeteria Bench Table',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'dining_table', 'foldable_benches', 'openable_drawer', 'surface_placement'],
    sceneTags: ['cafeteria', 'bench', 'table', 'school', 'campus', 'dining', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'campus_maple', options: ['campus_maple', 'retro_diner', 'modern_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.80, min: 1.40, max: 2.20, step: 0.20 },
        hasLunchTrays: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Campus Maple Dining', values: { colorway: 'campus_maple', accentColor: '', widthSpan: 1.80, hasLunchTrays: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 4-Seat Table', values: { colorway: 'modern_slate', accentColor: '', widthSpan: 1.40, hasLunchTrays: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Diner Fold-Up', values: { colorway: 'retro_diner', accentColor: '', widthSpan: 2.20, hasLunchTrays: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late-Night Commons', values: { colorway: 'campus_maple', accentColor: '#FF9E2C', widthSpan: 2.00, hasLunchTrays: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Folded Cleaning Mode', values: { colorway: 'retro_diner', accentColor: '#00E5FF', widthSpan: 1.60, hasLunchTrays: false, openAmount: 1.0, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['school_lunch_tray_set', 'campus_vending_machine', 'cafeteria_serving_counter', 'school_locker_bank'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['campus_maple', 'retro_diner', 'modern_slate'], 'campus_maple');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.40, 2.20, 1.80);
    const hasLunchTrays = options.hasLunchTrays !== undefined ? Boolean(options.hasLunchTrays) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasLunchTrays, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        campus_maple: {
            wood: '#C89B65', benchWood: '#B98A52', frame: '#363E4A', trim: '#C2CDD8',
            trayA: '#2F6FD6', trayB: '#3B8C5A', caddy: '#4A5260', rubber: '#262A30', glow: '#FF9E2C'
        },
        retro_diner: {
            wood: '#E8DFCF', benchWood: '#C93B4B', frame: '#2E343E', trim: '#D4A24C',
            trayA: '#D97B29', trayB: '#2E8B8B', caddy: '#3A414A', rubber: '#22262C', glow: '#FFF0A8'
        },
        modern_slate: {
            wood: '#5A6370', benchWood: '#464E5A', frame: '#252A32', trim: '#B8C4D0',
            trayA: '#C93B4B', trayB: '#2F6FD6', caddy: '#333A44', rubber: '#1F2329', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.campus_maple;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasCenterFrame = widthSpan >= 1.95;
    const benchFoldRad = openAmount * (78 * Math.PI / 180);

    const L = strictLayout({
        S,
        tableW: widthSpan * S,
        tableH: 0.75 * S,
        tableD: 0.76 * S,
        topThick: 0.048 * S,
        benchW: (widthSpan - 0.06) * S,
        benchH: 0.45 * S,
        benchD: 0.28 * S,
        benchThick: 0.042 * S,
        benchZ: 0.58 * S,
        benchHingeZ: 0.482 * S,
        benchSeatOffsetZ: 0.098 * S,
        glideH: 0.022 * S,
        sledH: 0.036 * S,
        sledW: 0.044 * S,
        sledD: 1.28 * S,
        legInsetX: 0.22 * S,
        spineH: 0.072 * S,
        spineD: 0.14 * S,
        drawerW: 0.40 * S,
        drawerH: 0.082 * S,
        drawerD: 0.34 * S,
        drawerStroke: 0.24 * S,
        rLegTube: 0.022 * S,
        rBraceTube: 0.014 * S,
        rGlide: 0.030 * S,
        rBolt: 0.011 * S
    });

    const smoothVal = roleProfile.smoothness || 2.45;
    const matTopWood = makeMat('mat_cafe_top', 'wood_natural', { color: pal.wood, roughness: 0.62, metalness: 0.02 });
    const matBenchWood = makeMat('mat_cafe_bench', 'wood_natural', { color: pal.benchWood, roughness: 0.66, metalness: 0.02 });
    const matFrame = makeMat('mat_cafe_frame', 'metal_hardware', { color: pal.frame, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84 });
    const matChrome = makeMat('mat_cafe_chrome', 'metal_hardware', { color: pal.trim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90 });
    const matRubber = makeMat('mat_cafe_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matTrayA = makeMat('mat_cafe_tray_a', 'primary_surface', { color: pal.trayA, roughness: 0.20, metalness: 0.04 });
    const matTrayB = makeMat('mat_cafe_tray_b', 'cloth_accent', { color: pal.trayB, roughness: 0.22, metalness: 0.04 });
    const matCaddy = makeMat('mat_cafe_caddy', 'metal_hardware', { color: pal.caddy, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.86 });
    const matCeramic = makeMat('mat_cafe_ceramic', 'primary_surface', { color: '#F5EFE2', roughness: 0.18, metalness: 0.04 });
    const matRedBottle = makeMat('mat_cafe_ketchup', 'secondary_trim', { color: '#C93B4B', roughness: 0.24, metalness: 0.03 });
    const matYellowBottle = makeMat('mat_cafe_mustard', 'secondary_trim', { color: '#E2A832', roughness: 0.24, metalness: 0.03 });
    const matGlass = makeMat('mat_cafe_tumbler', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.62, depthWrite: false });
    const matGlow = makeMat('mat_cafe_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const placardDecal = makeCanvasDecal('decal_table_number', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#363E4A';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(22, 22, w - 44, 52);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAMPUS DINING', w * 0.5, 48, w - 56);
        ctx.fillStyle = '#262A30';
        ctx.font = 'bold 88px sans-serif';
        ctx.fillText('04', w * 0.5, h * 0.62, w - 48);
        ctx.fillStyle = '#6E4726';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('KEEP CLEAR WHEN FOLDED', w * 0.5, h - 32, w - 56);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.campus_maple;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cafe_top) matByName.mat_cafe_top.color.set(p.wood);
        if (matByName.mat_cafe_bench) matByName.mat_cafe_bench.color.set(p.benchWood);
        if (matByName.mat_cafe_frame) matByName.mat_cafe_frame.color.set(p.frame);
        if (matByName.mat_cafe_chrome) matByName.mat_cafe_chrome.color.set(p.trim);
        if (matByName.mat_cafe_tray_a) matByName.mat_cafe_tray_a.color.set(p.trayA);
        if (matByName.mat_cafe_tray_b) matByName.mat_cafe_tray_b.color.set(p.trayB);
        if (matByName.mat_cafe_caddy) matByName.mat_cafe_caddy.color.set(p.caddy);
        if (matByName.mat_cafe_led) {
            matByName.mat_cafe_led.color.set(g);
            setDayEmissive(matByName.mat_cafe_led, g, 0.18);
            setNightEmissive(matByName.mat_cafe_led, g, 1.55);
        }
    });

    // --- 1. Primary Tabletop, Edge Molding & Under-Table Structural Spine ---
    const topY = L.tableH - L.topThick * 0.5;
    const tabletop = markNamedPart(makeMesh(
        'table_top_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.020 * S, 2, smoothVal)),
        matTopWood
    ));
    tabletop.position.set(0, topY, 0);
    animGroup.add(tabletop);

    const edgeTrim = makeMesh(
        'table_edge_trim',
        makeRoundedBox(L.tableW + 0.012 * S, L.topThick - 0.012 * S, L.tableD + 0.012 * S, 0.014 * S, 2, 2.5),
        matChrome
    );
    edgeTrim.position.set(0, topY, 0);
    animGroup.add(edgeTrim);

    const spineY = L.tableH - L.topThick - L.spineH * 0.5 + 0.008 * S;
    const spineBeam = markNamedPart(makeMesh(
        'table_spine_beam',
        makeRoundedBox(L.tableW - 0.24 * S, L.spineH, L.spineD, 0.012 * S, 2, 2.55),
        matFrame
    ));
    spineBeam.position.set(0, spineY, 0);
    animGroup.add(spineBeam);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const ledStrip = makeMesh(
            `table_led_strip_${tag}`,
            makeRoundedBox(L.tableW * 0.56, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5),
            matGlow,
            false
        );
        ledStrip.position.set(0, spineY - L.spineH * 0.32, sgn * (L.spineD * 0.5 + 0.006 * S));
        animGroup.add(ledStrip);
    }

    const rearApron = makeMesh(
        'table_rear_apron_panel',
        makeRecessedPanel(L.tableW - 0.42 * S, L.spineH * 0.92, 0.028 * S, 0.016 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' }),
        matFrame
    );
    rearApron.position.set(0, spineY, -L.tableD * 0.34);
    animGroup.add(rearApron);

    // --- 2. Continuous Sled Leg Frames, Diagonal Braces & Rubber Glides ---
    const frameXs = hasCenterFrame
        ? [-(L.tableW * 0.5 - L.legInsetX), 0, (L.tableW * 0.5 - L.legInsetX)]
        : [-(L.tableW * 0.5 - L.legInsetX), (L.tableW * 0.5 - L.legInsetX)];
    const sledCenterY = L.glideH + L.sledH * 0.5;
    const hingeY = L.benchH - L.benchThick;

    const glideGeo = makeLatheProfile([
        [0, 0], [L.rGlide, 0], [L.rGlide * 0.92, L.glideH * 0.65],
        [L.rGlide * 0.72, L.glideH + 0.006 * S], [0, L.glideH + 0.006 * S]
    ], 10);
    const boltGeo = makeLatheProfile([
        [0, 0], [L.rBolt, 0], [L.rBolt, 0.014 * S], [L.rBolt * 0.72, 0.018 * S], [0, 0.018 * S]
    ], 6);

    for (const [idx, fx] of frameXs.entries()) {
        const fTag = hasCenterFrame ? (idx === 0 ? 'r' : idx === 1 ? 'c' : 'l') : (idx === 0 ? 'r' : 'l');
        const sled = markNamedPart(makeMesh(
            `sled_runner_${fTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.sledW, L.sledH, L.sledD, 0.010 * S, 2, 2.55)),
            matFrame
        ));
        sled.position.set(fx, sledCenterY, 0);
        animGroup.add(sled);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const glide = makeMesh(`floor_glide_${fTag}_${zTag}`, glideGeo, matRubber);
            glide.position.set(fx, 0, sz * (L.sledD * 0.5 - 0.07 * S));
            animGroup.add(glide);

            const cap = makeMesh(`sled_endcap_${fTag}_${zTag}`, makeRoundedBox(L.sledW * 0.88, L.sledH * 0.82, 0.018 * S, 0.006 * S, 1, 2.5), matChrome);
            cap.position.set(fx, sledCenterY, sz * (L.sledD * 0.5 + 0.006 * S));
            animGroup.add(cap);

            // Inner A-frame table stanchion (sled -> under-table spine)
            makeStrutBetween(
                `table_stanchion_${fTag}_${zTag}`,
                [fx, sledCenterY, sz * 0.24 * S],
                [fx, spineY, sz * 0.05 * S],
                L.rLegTube, matFrame, { parent: animGroup, embed: 0.022 * S }
            );

            // Outer bench support upright (sled -> bench hinge knuckle)
            makeStrutBetween(
                `bench_upright_${fTag}_${zTag}`,
                [fx, sledCenterY, sz * L.benchHingeZ],
                [fx, hingeY, sz * L.benchHingeZ],
                L.rLegTube * 0.92, matFrame, { parent: animGroup, embed: 0.022 * S }
            );

            // Angled gusset strut tying bench upright to main table stanchion
            makeStrutBetween(
                `bench_brace_${fTag}_${zTag}`,
                [fx, 0.22 * S, sz * L.benchHingeZ],
                [fx, 0.36 * S, sz * 0.16 * S],
                L.rBraceTube, matChrome, { parent: animGroup, embed: 0.018 * S }
            );

            // Sculpted hinge bracket collar at bench pivot height
            const bracket = makeMesh(
                `hinge_bracket_${fTag}_${zTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.056 * S, 0.008 * S, 1, 2.5)),
                matChrome
            );
            bracket.position.set(fx, hingeY - 0.008 * S, sz * L.benchHingeZ);
            animGroup.add(bracket);

            const bolt = makeMesh(`frame_bolt_${fTag}_${zTag}`, boltGeo, matChrome);
            bolt.rotation.z = fx >= 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            bolt.position.set(fx + (fx >= 0 ? 0.032 * S : -0.032 * S), hingeY - 0.008 * S, sz * L.benchHingeZ);
            animGroup.add(bolt);
        }

        // Cross-bar under tabletop connecting stanchions transversely
        const mountPlate = makeMesh(
            `top_mount_plate_${fTag}`,
            makeRoundedBox(0.08 * S, 0.022 * S, L.tableD - 0.20 * S, 0.006 * S, 1, 2.5),
            matFrame
        );
        mountPlate.position.set(fx, L.tableH - L.topThick - 0.010 * S, 0);
        animGroup.add(mountPlate);
    }

    // Longitudinal lower stretcher rail linking all leg frames
    const leftLegX = frameXs[frameXs.length - 1];
    const rightLegX = frameXs[0];
    makeStrutBetween('table_lower_stretcher', [rightLegX, 0.26 * S, 0], [leftLegX, 0.26 * S, 0], L.rBraceTube * 1.15, matFrame, { parent: animGroup, embed: 0.024 * S });

    glideGeo.dispose();
    boltGeo.dispose();

    // --- 3. Articulated Folding Benches (Front +Z & Rear -Z) ---
    const benchFrontPivot = markNamedPart(mountPivotAtLocal('bench_front_pivot', animGroup, [0, hingeY, L.benchHingeZ], {
        role: 'bench_fold', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-82, 0] }, defaultOpenRatio: openAmount
    }));
    const benchFrontOff = makeOffsetGroup(benchFrontPivot, 'bench_front_offset', { rot: [-benchFoldRad, 0, 0] });

    const benchRearPivot = markNamedPart(mountPivotAtLocal('bench_rear_pivot', animGroup, [0, hingeY, -L.benchHingeZ], {
        role: 'bench_fold', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 82] }, defaultOpenRatio: openAmount
    }));
    const benchRearOff = makeOffsetGroup(benchRearPivot, 'bench_rear_offset', { rot: [benchFoldRad, 0, 0] });

    const hingeBarrelGeo = makeLatheProfile([
        [0, -0.042 * S], [0.018 * S, -0.042 * S], [0.018 * S, 0.042 * S], [0, 0.042 * S]
    ], 10);

    const buildBenchAssembly = (tag, host, zDir) => {
        const seatCenterZ = zDir * L.benchSeatOffsetZ;
        const plank = markNamedPart(makeMesh(
            `bench_plank_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.benchThick, L.benchD, 0.016 * S, 2, smoothVal)),
            matBenchWood
        ));
        plank.position.set(0, L.benchThick * 0.5, seatCenterZ);
        host.add(plank);

        const trim = makeMesh(
            `bench_trim_${tag}`,
            makeRoundedBox(L.benchW + 0.010 * S, L.benchThick - 0.012 * S, L.benchD + 0.010 * S, 0.012 * S, 2, 2.5),
            matChrome
        );
        trim.position.set(0, L.benchThick * 0.5, seatCenterZ);
        host.add(trim);

        const rail = makeMesh(
            `bench_stiffener_${tag}`,
            makeRoundedBox(L.benchW - 0.18 * S, 0.022 * S, 0.044 * S, 0.005 * S, 1, 2.5),
            matFrame
        );
        rail.position.set(0, -0.008 * S, seatCenterZ);
        host.add(rail);

        for (const [bIdx, fx] of frameXs.entries()) {
            const arm = makeMesh(
                `bench_hinge_arm_${tag}_${bIdx}`,
                makeRoundedBox(0.038 * S, 0.022 * S, L.benchD * 0.72, 0.005 * S, 1, 2.5),
                matFrame
            );
            arm.position.set(fx, -0.006 * S, seatCenterZ);
            host.add(arm);

            const barrel = makeMesh(`bench_hinge_barrel_${tag}_${bIdx}`, hingeBarrelGeo, matChrome);
            barrel.rotation.z = Math.PI * 0.5;
            barrel.position.set(fx, 0, 0);
            host.add(barrel);
        }
    };

    buildBenchAssembly('front', benchFrontOff, 1);
    buildBenchAssembly('rear', benchRearOff, -1);
    hingeBarrelGeo.dispose();

    // --- 4. Under-Table Slide-Out Napkin & Cutlery Utility Tray (prismatic_slide) ---
    const drawerY = L.tableH - L.topThick - L.drawerH * 0.5 - 0.006 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, drawerY, L.tableD * 0.5 - 0.05 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_tray_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'drawer_tray_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matFrame
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'drawer_tray_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.008 * S, 0.020 * S, 0.006 * S, 2, 2.5)),
        matCaddy
    );
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh(
        'drawer_tray_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.5)),
        matChrome
    );
    drawerPull.position.set(0, 0, 0.024 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // --- 5. Always-On Campus Table Number Placard (Asymmetric Focal Anchor) ---
    const placardX = -L.tableW * 0.36;
    const placardZ = -L.tableD * 0.24;
    const placardBase = makeMesh(
        'table_placard_base',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.016 * S, 0.068 * S, 0.005 * S, 1, 2.5)),
        matChrome
    );
    placardBase.position.set(placardX, L.tableH + 0.008 * S, placardZ);
    placardBase.rotation.y = 0.14;
    animGroup.add(placardBase);

    const placardBody = markNamedPart(makeMesh(
        'table_number_placard',
        bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.125 * S, 0.018 * S, 0.005 * S, 1, 2.5)),
        matCaddy
    ));
    placardBody.position.set(placardX, L.tableH + 0.072 * S, placardZ);
    placardBody.rotation.set(-0.12, 0.14, 0);
    animGroup.add(placardBody);
    mountSurfaceDecal('table_number_decal', placardBody, placardDecal, [0.084 * S, 0.108 * S], { face: '+z', surfaceOffset: 0.0045 * S });

    // --- 6. Optional Lunch Trays, Bowls, Tumblers & Condiment Caddy (Structure Knob) ---
    if (hasLunchTrays) {
        const caddyX = 0.06 * S;
        const caddyZ = -0.03 * S;
        const caddyBasket = markNamedPart(makeMesh(
            'condiment_caddy',
            makeRecessedPanel(0.20 * S, 0.082 * S, 0.14 * S, 0.012 * S, 0.064 * S, 0.005 * S, { upAxis: '+y' }),
            matCaddy
        ));
        caddyBasket.position.set(caddyX, L.tableH + 0.041 * S, caddyZ);
        caddyBasket.rotation.y = -0.06;
        animGroup.add(caddyBasket);

        const bottleGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.028 * S, 0.095 * S], [0.018 * S, 0.125 * S],
            [0.014 * S, 0.140 * S], [0.005 * S, 0.172 * S], [0, 0.172 * S]
        ], 10);
        const ketchup = makeMesh('caddy_ketchup_bottle', bottleGeo, matRedBottle);
        ketchup.position.set(caddyX - 0.048 * S, L.tableH + 0.018 * S, caddyZ - 0.015 * S);
        const mustard = makeMesh('caddy_mustard_bottle', bottleGeo, matYellowBottle);
        mustard.position.set(caddyX + 0.006 * S, L.tableH + 0.018 * S, caddyZ + 0.018 * S);
        const napkinStack = makeMesh(
            'caddy_napkin_stack',
            makeRoundedBox(0.056 * S, 0.095 * S, 0.072 * S, 0.008 * S, 1, 2.5),
            matCeramic
        );
        napkinStack.position.set(caddyX + 0.056 * S, L.tableH + 0.064 * S, caddyZ - 0.006 * S);
        animGroup.add(ketchup, mustard, napkinStack);
        bottleGeo.dispose();

        const bowlGeo = makeLatheProfile([
            [0, 0], [0.046 * S, 0], [0.068 * S, 0.048 * S], [0.062 * S, 0.052 * S],
            [0.042 * S, 0.012 * S], [0, 0.012 * S]
        ], 12);
        const tumblerGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.036 * S, 0.098 * S], [0.032 * S, 0.100 * S],
            [0.025 * S, 0.012 * S], [0, 0.012 * S]
        ], 10);

        const trayConfigs = [
            { tag: '1', x: L.tableW * 0.25, z: L.tableD * 0.21, rotY: -0.05, mat: matTrayA },
            { tag: '2', x: -L.tableW * 0.20, z: -L.tableD * 0.19, rotY: Math.PI + 0.06, mat: matTrayB }
        ];
        for (const tc of trayConfigs) {
            const tray = markNamedPart(makeMesh(
                `lunch_tray_${tc.tag}`,
                makeRecessedPanel(0.38 * S, 0.024 * S, 0.26 * S, 0.018 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' }),
                tc.mat
            ));
            tray.position.set(tc.x, L.tableH + 0.012 * S, tc.z);
            tray.rotation.y = tc.rotY;
            animGroup.add(tray);

            const bowl = makeMesh(`tray_bowl_${tc.tag}`, bowlGeo, matCeramic);
            bowl.position.set(-0.075 * S, 0.002 * S, -0.025 * S);
            const mealBox = makeMesh(
                `tray_meal_${tc.tag}`,
                makeRoundedBox(0.115 * S, 0.034 * S, 0.088 * S, 0.010 * S, 1, 2.4),
                matTopWood
            );
            mealBox.position.set(0.068 * S, 0.018 * S, 0.026 * S);
            const tumbler = makeMesh(`tray_tumbler_${tc.tag}`, tumblerGeo, matGlass);
            tumbler.position.set(0.115 * S, 0.002 * S, -0.058 * S);
            tray.add(bowl, mealBox, tumbler);
        }
        bowlGeo.dispose();
        tumblerGeo.dispose();
    }

    // --- 7. Sockets & Analytical Colliders ---
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('seat_point', benchFrontOff, [0, L.benchThick, L.benchSeatOffsetZ], [0, Math.PI, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_1', benchFrontOff, [-L.benchW * 0.28, L.benchThick, L.benchSeatOffsetZ], [0, Math.PI, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_2', benchFrontOff, [L.benchW * 0.28, L.benchThick, L.benchSeatOffsetZ], [0, Math.PI, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_3', benchRearOff, [-L.benchW * 0.28, L.benchThick, -L.benchSeatOffsetZ], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_4', benchRearOff, [L.benchW * 0.28, L.benchThick, -L.benchSeatOffsetZ], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('interior_socket', drawerOff, [0, 0, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([tabletop, spineBeam], { name: 'col_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(benchFrontOff, { name: 'col_bench_front', type: 'box', parentNode: benchFrontOff, layer: 'prop' });
    addAutoCollider(benchRearOff, { name: 'col_bench_rear', type: 'box', parentNode: benchRearOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}