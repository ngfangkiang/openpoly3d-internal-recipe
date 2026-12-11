// Asset: cyberpunk_neon_bench | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'cyberpunk_neon_bench',
    name: 'Cyberpunk Neon Bench',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.10, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'openable_drawer', 'charging_station', 'neon_accent'],
    sceneTags: ['cyberpunk', 'bench', 'seating', 'neon', 'scifi', 'furniture', 'street_bench', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neo_tokyo_cyan', options: ['neo_tokyo_cyan', 'arasaka_crimson', 'synthwave_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.68, min: 1.32, max: 2.04, step: 0.12 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Neo-Tokyo Smart Bench', values: { colorway: 'neo_tokyo_cyan', accentColor: '', widthSpan: 1.68, hasBackrest: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Metro Bench', values: { colorway: 'synthwave_amber', accentColor: '', widthSpan: 1.32, hasBackrest: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Plaza Terminal', values: { colorway: 'arasaka_crimson', accentColor: '', widthSpan: 2.04, hasBackrest: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Neon District', values: { colorway: 'neo_tokyo_cyan', accentColor: '#00E5FF', widthSpan: 1.80, hasBackrest: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Backless Transit Lounge', values: { colorway: 'arasaka_crimson', accentColor: '#FF3B6B', widthSpan: 1.56, hasBackrest: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cyberpunk_holo_kiosk', 'cyberpunk_street_lamp', 'cyberpunk_vending_unit', 'cyberpunk_trash_compactor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neo_tokyo_cyan', 'arasaka_crimson', 'synthwave_amber'], 'neo_tokyo_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.32, 2.04, 1.68);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasBackrest, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        neo_tokyo_cyan: { chassis: '#2D3440', cushion: '#3E4656', rubber: '#1F232A', metal: '#B8C4D0', trim: '#4F5A6E', glow: '#00E5FF', screenBg: '#0B1824' },
        arasaka_crimson: { chassis: '#25262C', cushion: '#4C2A32', rubber: '#1A1C20', metal: '#C6CED6', trim: '#6B2D38', glow: '#FF3B6B', screenBg: '#1E0B14' },
        synthwave_amber: { chassis: '#312E3B', cushion: '#4A3F55', rubber: '#211E28', metal: '#D4A24C', trim: '#5E4B66', glow: '#FF9E2C', screenBg: '#1D140B' }
    };
    const pal = PALETTES[colorway] || PALETTES.neo_tokyo_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        benchW: widthSpan * S,
        benchD: 0.60 * S,
        seatY: 0.45 * S,
        seatThick: 0.064 * S,
        cushionH: 0.032 * S,
        apronH: 0.125 * S,
        apronD: 0.46 * S,
        legInsetX: 0.18 * S,
        legThick: 0.068 * S,
        footH: 0.030 * S,
        drawerW: 0.50 * S,
        drawerH: 0.095 * S,
        drawerD: 0.40 * S,
        drawerStroke: 0.28 * S,
        backH: 0.42 * S,
        backTopY: 0.88 * S,
        backZ: -0.255 * S,
        kioskW: 0.17 * S,
        kioskH: 0.28 * S,
        kioskD: 0.24 * S,
        rBolt: 0.011 * S,
        rConduit: 0.014 * S,
        rCell: 0.022 * S
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matChassis = makeMat('mat_bench_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.72,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_bench_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.50, metalness: 0.28, hdrMetalness: 0.62,
        microKind: 'carbon_weave'
    });
    const matCushion = makeMat('mat_bench_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.76, metalness: 0.02,
        microKind: 'leather'
    });
    const matRubber = makeMat('mat_bench_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microKind: 'rubber'
    });
    const matMetal = makeMat('mat_bench_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matGlass = makeMat('mat_bench_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
    });
    const matNeon = makeMat('mat_bench_neon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matScreen = makeCanvasDecal('mat_bench_screen', (ctx, w, h) => {
        ctx.fillStyle = pal.screenBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 5;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = glowHex;
        ctx.fillRect(24, 24, w - 48, 34);
        ctx.fillStyle = '#0B1118';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('NEO-TRANSIT // NODE 07', 34, 48, w - 68);
        ctx.fillStyle = '#E6F7FF';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('CHARGE BAY: READY', 28, 96, w - 56);
        ctx.fillStyle = glowHex;
        ctx.font = '18px monospace';
        ctx.fillText('MAGLEV LINE-4  02 MIN', 28, 134, w - 56);
        ctx.fillText('WIFI 8G LINK   99.4%', 28, 166, w - 56);
        for (let i = 0; i < 6; i++) {
            ctx.fillStyle = i < 5 ? glowHex : '#2D3A48';
            ctx.fillRect(28 + i * 44, 192, 34, 28);
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.05,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
    });

    const matPlaque = makeCanvasDecal('mat_bench_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#1E242D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 6;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = glowHex;
        ctx.fillRect(18, 18, 14, h - 36);
        ctx.fillStyle = '#E4ECF5';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('MYD-CP77', 46, 54, w - 60);
        ctx.fillStyle = '#9AA8B8';
        ctx.font = '16px monospace';
        ctx.fillText('48V SMART BENCH', 46, 92, w - 60);
    }, {
        width: 256, height: 128, transparent: false, roughness: 0.35, metalness: 0.30
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neo_tokyo_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_chassis) matByName.mat_bench_chassis.color.set(p.chassis);
        if (matByName.mat_bench_trim) matByName.mat_bench_trim.color.set(p.trim);
        if (matByName.mat_bench_cushion) matByName.mat_bench_cushion.color.set(p.cushion);
        if (matByName.mat_bench_rubber) matByName.mat_bench_rubber.color.set(p.rubber);
        if (matByName.mat_bench_metal) matByName.mat_bench_metal.color.set(p.metal);
        if (matByName.mat_bench_neon) {
            matByName.mat_bench_neon.color.set(g);
            setDayEmissive(matByName.mat_bench_neon, g, 0.30);
            setNightEmissive(matByName.mat_bench_neon, g, 1.55);
        }
    });

    const seatGroup = makeGroup('bench_seat_assembly');
    animGroup.add(seatGroup);

    const legX = L.benchW * 0.5 - L.legInsetX;
    const seatBotY = L.seatY - L.seatThick;
    const legTopY = seatBotY + 0.016 * S;
    const legProfile = [
        [-L.benchD * 0.42, L.footH * 0.7],
        [L.benchD * 0.42, L.footH * 0.7],
        [L.benchD * 0.34, legTopY],
        [-L.benchD * 0.36, legTopY]
    ];
    const legHole = [
        [-L.benchD * 0.16, 0.11 * S],
        [L.benchD * 0.16, 0.11 * S],
        [L.benchD * 0.11, legTopY - 0.10 * S],
        [-L.benchD * 0.13, legTopY - 0.10 * S]
    ];
    const legGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(legProfile, L.legThick, 0.012 * S, {
        axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2, holes: [legHole]
    }));
    const boltGeo = makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt, 0.014 * S], [L.rBolt * 0.72, 0.020 * S], [0, 0.020 * S]], 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lx = sgn * legX;
        const leg = markNamedPart(makeMesh(`bench_leg_${tag}`, legGeo, matChassis));
        leg.position.set(lx, 0, 0);
        seatGroup.add(leg);

        const footPlate = markNamedPart(makeMesh(`bench_footplate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.legThick + 0.06 * S, L.footH, L.benchD * 0.90, 0.008 * S, 2, smooth)), matMetal));
        footPlate.position.set(lx, L.footH * 0.5, 0);
        seatGroup.add(footPlate);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const pad = makeMesh(`bench_footpad_${tag}_${zTag}`, makeRoundedBox(L.legThick + 0.04 * S, 0.012 * S, 0.10 * S, 0.004 * S, 1, 2.5), matRubber);
            pad.position.set(lx, 0.006 * S, sz * (L.benchD * 0.36));
            seatGroup.add(pad);

            for (const bx of [-1, 1]) {
                const bolt = makeMesh(`bench_anchor_bolt_${tag}_${zTag}_${bx > 0 ? 'o' : 'i'}`, boltGeo, matMetal);
                bolt.position.set(lx + bx * (L.legThick * 0.5 + 0.012 * S), L.footH - 0.003 * S, sz * (L.benchD * 0.34));
                seatGroup.add(bolt);
            }
        }
    }
    legGeo.dispose();
    boltGeo.dispose();

    const stretcherY = 0.13 * S;
    makeStrutBetween('bench_stretcher_front', [-legX, stretcherY, 0.13 * S], [legX, stretcherY, 0.13 * S], 0.018 * S, matMetal, { parent: seatGroup, embed: 0.02 * S });
    makeStrutBetween('bench_stretcher_rear', [-legX, stretcherY, -0.15 * S], [legX, stretcherY, -0.15 * S], 0.020 * S, matMetal, { parent: seatGroup, embed: 0.02 * S });

    const apronY = seatBotY - L.apronH * 0.5 + 0.012 * S;
    const apronSpanW = legX * 2 - L.legThick * 0.4;
    const apronCore = markNamedPart(makeMesh('bench_apron_beam', bakeConvexEdgeHighlight(makeRoundedBox(apronSpanW, L.apronH, L.apronD, 0.014 * S, 2, smooth)), matChassis));
    apronCore.position.set(0, apronY, -0.01 * S);
    seatGroup.add(apronCore);

    const bayHousing = markNamedPart(makeMesh('bench_drawer_bay', makeRecessedPanel(L.drawerW + 0.05 * S, L.drawerH + 0.032 * S, L.apronD + 0.022 * S, 0.022 * S, 0.34 * S, 0.006 * S, { upAxis: '+z' }), matTrim));
    bayHousing.position.set(0, apronY - 0.004 * S, 0.012 * S);
    seatGroup.add(bayHousing);

    const rearLouver = markNamedPart(makeMesh('bench_rear_service_bay', makeRecessedPanel(apronSpanW * 0.72, L.apronH * 0.82, 0.044 * S, 0.018 * S, 0.020 * S, 0.005 * S, { upAxis: '-z' }), matTrim));
    rearLouver.position.set(0, apronY, -L.apronD * 0.5 - 0.022 * S);
    seatGroup.add(rearLouver);

    for (let i = 0; i < 3; i++) {
        const finY = apronY + (i - 1) * 0.022 * S;
        const fin = makeMesh(`bench_rear_vent_fin_${i + 1}`, makeRoundedBox(apronSpanW * 0.62, 0.008 * S, 0.018 * S, 0.003 * S, 1, 2.5), matChassis);
        fin.position.set(0, finY, -L.apronD * 0.5 - 0.030 * S);
        fin.rotation.x = 0.28;
        seatGroup.add(fin);
    }

    const plaqueHost = makeMesh('bench_rear_plaque_plate', makeRoundedBox(0.18 * S, 0.082 * S, 0.012 * S, 0.004 * S, 1, 2.5), matMetal);
    plaqueHost.position.set(-apronSpanW * 0.32, apronY, -L.apronD * 0.5 - 0.018 * S);
    seatGroup.add(plaqueHost);
    mountSurfaceDecal('bench_rear_plaque_decal', plaqueHost, matPlaque, [0.16 * S, 0.072 * S], { face: '-z', surfaceOffset: 0.0045 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const conduitPts = [
            [sgn * (apronSpanW * 0.30), apronY - 0.02 * S, -L.apronD * 0.5 - 0.012 * S],
            [sgn * (legX * 0.74), apronY - 0.08 * S, -L.apronD * 0.5 - 0.045 * S],
            [sgn * (legX - 0.01 * S), stretcherY + 0.03 * S, -0.15 * S]
        ];
        const conduit = makeMesh(`bench_rear_conduit_${tag}`, makeTaperedTube(conduitPts, L.rConduit, 10, 8), matRubber);
        seatGroup.add(conduit);
    }

    const seatPan = markNamedPart(makeMesh('bench_seat_pan', bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.seatThick, L.benchD, 0.016 * S, 2, smooth)), matChassis));
    seatPan.position.set(0, L.seatY - L.seatThick * 0.5, 0);
    seatGroup.add(seatPan);

    const cushionCount = 3;
    const cushionGap = 0.028 * S;
    const totalCushW = L.benchW - 0.18 * S;
    const singleCushW = (totalCushW - cushionGap * (cushionCount - 1)) / cushionCount;
    for (let i = 0; i < cushionCount; i++) {
        const cx = -totalCushW * 0.5 + singleCushW * 0.5 + i * (singleCushW + cushionGap);
        const cush = markNamedPart(makeMesh(`bench_seat_cushion_${i + 1}`, makeRoundedBox(singleCushW, L.cushionH, L.benchD * 0.78, 0.014 * S, 2, 2.2), matCushion));
        cush.position.set(cx, L.seatY + L.cushionH * 0.5 - 0.008 * S, 0.024 * S);
        seatGroup.add(cush);
    }

    const frontNeon = markNamedPart(makeMesh('bench_front_neon_strip', makeRoundedBox(L.benchW - 0.14 * S, 0.014 * S, 0.014 * S, 0.005 * S, 1, 2.6), matNeon, false));
    frontNeon.position.set(0, L.seatY - L.seatThick * 0.5, L.benchD * 0.5 + 0.002 * S);
    seatGroup.add(frontNeon);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const capX = sgn * (L.benchW * 0.5 - 0.012 * S);
        const endCap = makeMesh(`bench_endcap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.seatThick + 0.034 * S, L.benchD + 0.016 * S, 0.014 * S, 2, smooth)), matTrim);
        endCap.position.set(capX, L.seatY - L.seatThick * 0.35, 0);
        const gripPad = makeMesh(`bench_endgrip_${tag}`, makeRoundedBox(0.016 * S, 0.044 * S, L.benchD * 0.62, 0.006 * S, 1, 2.5), matRubber);
        gripPad.position.set(capX + sgn * 0.028 * S, L.seatY - L.seatThick * 0.35, 0);
        seatGroup.add(endCap, gripPad);
    }

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_charge_pivot', animGroup, [0, apronY - 0.004 * S, L.apronD * 0.5 + 0.016 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('bench_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matTrim));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('bench_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.007 * S, 2, smooth)), matChassis);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerHandle = makeMesh('bench_drawer_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.018 * S, 0.026 * S, 0.005 * S, 1, 2.6)), matMetal);
    drawerHandle.position.set(0, 0.006 * S, 0.028 * S);
    const drawerLed = makeMesh('bench_drawer_status_led', makeRoundedBox(0.12 * S, 0.009 * S, 0.008 * S, 0.003 * S, 1, 2.5), matNeon, false);
    drawerLed.position.set(0, -0.024 * S, 0.020 * S);
    drawerOff.add(drawerBox, drawerFront, drawerHandle, drawerLed);

    const cellGeo = makeLatheProfile([[0, 0], [L.rCell, 0], [L.rCell, 0.14 * S], [L.rCell * 0.65, 0.15 * S], [0, 0.15 * S]], 10);
    for (const sx of [-1, 1]) {
        const cell = makeMesh(`bench_charge_cell_${sx > 0 ? 'l' : 'r'}`, cellGeo, matMetal);
        cell.rotation.x = Math.PI * 0.5;
        cell.position.set(sx * 0.11 * S, -0.006 * S, -L.drawerD * 0.55);
        drawerOff.add(cell);
    }
    cellGeo.dispose();

    const backrestGroup = makeGroup('bench_backrest_assembly');
    if (hasBackrest) {
        animGroup.add(backrestGroup);
        const stanchionProfile = [
            [-0.038 * S, 0],
            [0.038 * S, 0],
            [-0.018 * S, L.backH + 0.08 * S],
            [-0.092 * S, L.backH + 0.08 * S]
        ];
        const stanchionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stanchionProfile, 0.044 * S, 0.008 * S, {
            axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
        }));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const post = markNamedPart(makeMesh(`bench_back_stanchion_${tag}`, stanchionGeo, matMetal));
            post.position.set(sgn * legX, L.seatY - 0.045 * S, L.backZ + 0.03 * S);
            backrestGroup.add(post);

            const armRail = makeMesh(`bench_armrest_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.036 * S, L.benchD * 0.72, 0.012 * S, 2, smooth)), matTrim);
            armRail.position.set(sgn * (L.benchW * 0.5 - 0.036 * S), L.seatY + 0.19 * S, -0.02 * S);
            backrestGroup.add(armRail);
            makeStrutBetween(`bench_arm_post_${tag}`, [sgn * (L.benchW * 0.5 - 0.036 * S), L.seatY - 0.01 * S, 0.15 * S], [sgn * (L.benchW * 0.5 - 0.036 * S), L.seatY + 0.19 * S, 0.15 * S], 0.018 * S, matMetal, { parent: backrestGroup, embed: 0.016 * S });
        }
        stanchionGeo.dispose();

        const backCenterY = L.backTopY - L.backH * 0.42;
        const backShellW = L.benchW - 0.16 * S;
        const backShell = markNamedPart(makeMesh('bench_backrest_shell', bakeConvexEdgeHighlight(makeRoundedBox(backShellW, L.backH * 0.74, 0.052 * S, 0.016 * S, 2, smooth)), matChassis));
        backShell.position.set(0, backCenterY, L.backZ - 0.028 * S);
        backShell.rotation.x = -0.14;
        backrestGroup.add(backShell);

        const backRearPlate = makeMesh('bench_backrest_rear_panel', makeRecessedPanel(backShellW * 0.84, L.backH * 0.52, 0.024 * S, 0.020 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' }), matTrim);
        backRearPlate.position.set(0, backCenterY, L.backZ - 0.056 * S);
        backRearPlate.rotation.x = -0.14;
        backrestGroup.add(backRearPlate);

        const lumbarW = (backShellW - 0.10 * S) * 0.5;
        for (const sgn of [-1, 1]) {
            const lum = markNamedPart(makeMesh(`bench_lumbar_pad_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(lumbarW, L.backH * 0.54, 0.034 * S, 0.014 * S, 2, 2.2), matCushion));
            lum.position.set(sgn * (lumbarW * 0.5 + 0.018 * S), backCenterY, L.backZ + 0.004 * S);
            lum.rotation.x = -0.14;
            backrestGroup.add(lum);
        }

        const backNeon = markNamedPart(makeMesh('bench_backrest_neon_bar', makeRoundedBox(backShellW - 0.12 * S, 0.015 * S, 0.014 * S, 0.005 * S, 1, 2.6), matNeon, false));
        backNeon.position.set(0, backCenterY + L.backH * 0.37, L.backZ - 0.044 * S);
        backNeon.rotation.x = -0.14;
        backrestGroup.add(backNeon);

        const kioskX = -(L.benchW * 0.5 - 0.036 * S);
        const kioskY = L.seatY + 0.21 * S + L.kioskH * 0.5;
        const kioskZ = -0.10 * S;
        const kioskBody = markNamedPart(makeMesh('bench_kiosk_tower', bakeConvexEdgeHighlight(makeRoundedBox(L.kioskW, L.kioskH, L.kioskD, 0.016 * S, 2, smooth)), matChassis));
        kioskBody.position.set(kioskX, kioskY, kioskZ);
        backrestGroup.add(kioskBody);

        const screenBezel = markNamedPart(makeMesh('bench_kiosk_bezel', makeRecessedPanel(L.kioskW * 0.86, L.kioskH * 0.62, 0.026 * S, 0.014 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' }), matMetal));
        screenBezel.position.set(kioskX, kioskY + 0.02 * S, kioskZ + L.kioskD * 0.5 + 0.006 * S);
        backrestGroup.add(screenBezel);

        const screenBacking = makeMesh('bench_kiosk_screen_plate', makeRoundedBox(L.kioskW * 0.72, L.kioskH * 0.48, 0.008 * S, 0.002 * S, 1, 2.5), matRubber);
        screenBacking.position.set(kioskX, kioskY + 0.02 * S, kioskZ + L.kioskD * 0.5 + 0.010 * S);
        backrestGroup.add(screenBacking);
        mountSurfaceDecal('bench_kiosk_screen_decal', screenBacking, matScreen, [L.kioskW * 0.68, L.kioskH * 0.44], { face: '+z', surfaceOffset: 0.0045 });

        const screenGlass = makeMesh('bench_kiosk_glass', makeRoundedBox(L.kioskW * 0.74, L.kioskH * 0.50, 0.006 * S, 0.002 * S, 1, 2.5), matGlass, false);
        screenGlass.position.set(kioskX, kioskY + 0.02 * S, kioskZ + L.kioskD * 0.5 + 0.019 * S);
        backrestGroup.add(screenGlass);

        const antennaPts = [
            [kioskX - 0.04 * S, kioskY + L.kioskH * 0.5 - 0.01 * S, kioskZ - 0.05 * S],
            [kioskX - 0.05 * S, kioskY + L.kioskH * 0.5 + 0.14 * S, kioskZ - 0.07 * S],
            [kioskX - 0.06 * S, kioskY + L.kioskH * 0.5 + 0.24 * S, kioskZ - 0.09 * S]
        ];
        const antenna = makeMesh('bench_kiosk_antenna', makeTaperedTube(antennaPts, [0.009 * S, 0.006 * S, 0.003 * S], 8, 6), matMetal);
        const antennaTip = makeMesh('bench_kiosk_antenna_tip', new THREE.SphereGeometry(0.010 * S, 8, 6), matNeon, false);
        antennaTip.position.set(kioskX - 0.06 * S, kioskY + L.kioskH * 0.5 + 0.24 * S, kioskZ - 0.09 * S);
        backrestGroup.add(antenna, antennaTip);
    }

    addSocket('seat_point', animGroup, [0, L.seatY + L.cushionH - 0.008 * S, 0.024 * S], [0, 0, 0], { accepts: ['character_driver', 'character_rider', 'prop_small'] });
    addSocket('seat_point_1', animGroup, [-L.benchW * 0.26, L.seatY + L.cushionH - 0.008 * S, 0.024 * S], [0, 0, 0], { accepts: ['character_driver', 'character_rider', 'prop_small'] });
    addSocket('seat_point_2', animGroup, [L.benchW * 0.26, L.seatY + L.cushionH - 0.008 * S, 0.024 * S], [0, 0, 0], { accepts: ['character_driver', 'character_rider', 'prop_small'] });
    addSocket('interior_socket', drawerOff, [0, 0.004 * S, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(seatGroup, { name: 'col_bench_seat', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (hasBackrest) {
        addAutoCollider(backrestGroup, { name: 'col_bench_backrest', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}