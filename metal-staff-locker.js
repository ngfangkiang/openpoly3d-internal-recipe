// Asset: metal_staff_locker | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Commercial multi-bay steel staff locker with recessed cavities, hinged louvered doors, keypad LEDs & optional slatted bench base.

export const meta = {
    id: 'metal_staff_locker',
    name: 'Metal Staff Locker',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_door', 'surface_placement', 'seating_bench'],
    sceneTags: ['locker', 'staff', 'metal', 'cabinet', 'office', 'breakroom', 'storage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_slate', options: ['industrial_slate', 'clinic_sage', 'workshop_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lockerColumns: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        hasBenchBase: { type: 'boolean', group: 'structure', default: false },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Twin Staff Locker', values: { colorway: 'industrial_slate', accentColor: '', lockerColumns: 2, hasBenchBase: false, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Single Compact Bay', values: { colorway: 'clinic_sage', accentColor: '', lockerColumns: 1, hasBenchBase: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Triple Locker Bench', values: { colorway: 'workshop_cobalt', accentColor: '', lockerColumns: 3, hasBenchBase: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Shift Keypad', values: { colorway: 'industrial_slate', accentColor: '#00E5FF', lockerColumns: 2, hasBenchBase: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Triple Clinic Bank', values: { colorway: 'clinic_sage', accentColor: '#FF9E2C', lockerColumns: 3, hasBenchBase: false, openAmount: 0.2, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['ergonomic_office_chair', 'steel_filing_cabinet', 'breakroom_coffee_station', 'wall_keycard_terminal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_slate', 'clinic_sage', 'workshop_cobalt'], 'industrial_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lockerColumns = clampInt(options.lockerColumns, 1, 3, 2);
    const hasBenchBase = Boolean(options.hasBenchBase);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, lockerColumns, hasBenchBase, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_slate: { body: '#5C6775', door: '#6C7888', frame: '#2E343E', hardware: '#C4CFD9', wood: '#9C6B3F', badgeBg: '#232830', glow: '#00E5FF' },
        clinic_sage: { body: '#7C968D', door: '#91ABA2', frame: '#323E3B', hardware: '#D0D9DF', wood: '#B98A58', badgeBg: '#24312E', glow: '#38F29A' },
        workshop_cobalt: { body: '#3B5E8C', door: '#4A72A6', frame: '#252C36', hardware: '#D4A24C', wood: '#8A5A32', badgeBg: '#1D2532', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseHVal = hasBenchBase ? 0.46 : 0.14;
    const bodyHVal = hasBenchBase ? 1.50 : 1.72;
    const bayWVal = 0.38;
    const totalWVal = lockerColumns * bayWVal + 0.04;

    const L = strictLayout({
        S,
        lockerColumns,
        hasBenchBase,
        bayW: bayWVal * S,
        totalW: totalWVal * S,
        baseH: baseHVal * S,
        bodyH: bodyHVal * S,
        topCapH: 0.036 * S,
        cabD: 0.48 * S,
        wallT: 0.022 * S,
        backWallT: 0.028 * S,
        doorT: 0.026 * S,
        doorGap: 0.012 * S,
        footH: 0.052 * S,
        rFoot: 0.024 * S,
        benchD: 0.34 * S,
        seatY: 0.45 * S,
        rHinge: 0.009 * S,
        rRod: 0.010 * S,
        rBolt: 0.009 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matBody = makeMat('mat_locker_body', 'primary_surface', {
        color: pal.body, roughness: 0.46, metalness: 0.34, hdrMetalness: 0.58,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matDoor = makeMat('mat_locker_door', 'primary_surface', {
        color: pal.door, roughness: 0.42, metalness: 0.36, hdrMetalness: 0.62,
        microKind: 'metal', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_locker_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.56, metalness: 0.42, hdrMetalness: 0.68,
        weathering: 'subtle'
    });
    const matHardware = makeMat('mat_locker_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_locker_rubber', 'secondary_trim', {
        color: '#22262C', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matWood = makeMat('mat_bench_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matGlass = makeMat('mat_keypad_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_status_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const rearSpecDecal = makeCanvasDecal('mat_rear_spec_plate', (ctx, w, h) => {
        ctx.fillStyle = '#20262E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9BA7B4';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#D8E2EC';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('STAFF LOCKER UNIT', w * 0.5, 62, w - 40);
        ctx.fillStyle = '#9BA7B4';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('MODEL SL-400 · STEEL', w * 0.5, 106, w - 40);
        ctx.fillStyle = glowHex;
        ctx.fillRect(36, 132, w - 72, 12);
        ctx.fillStyle = '#C4CFD9';
        ctx.font = '18px monospace';
        ctx.fillText('MAX LOAD: 45 KG / BAY', w * 0.5, 184, w - 40);
    }, { width: 256, height: 224, roughness: 0.36, metalness: 0.30, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_locker_body) matByName.mat_locker_body.color.set(p.body);
        if (matByName.mat_locker_door) matByName.mat_locker_door.color.set(p.door);
        if (matByName.mat_locker_frame) matByName.mat_locker_frame.color.set(p.frame);
        if (matByName.mat_locker_hardware) matByName.mat_locker_hardware.color.set(p.hardware);
        if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
        if (matByName.mat_status_led) {
            matByName.mat_status_led.color.set(g);
            setDayEmissive(matByName.mat_status_led, g, 0.25);
            setNightEmissive(matByName.mat_status_led, g, 1.55);
        }
    });

    const bodyBotY = L.baseH;
    const bodyCenterY = bodyBotY + L.bodyH * 0.5;
    const bodyTopY = bodyBotY + L.bodyH;
    const topCapCenterY = bodyTopY + L.topCapH * 0.5 - 0.004 * S;

    // 1. Base Plinth, Leveling Feet & Optional Integrated Bench
    const footPadGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot, 0.016 * S], [L.rFoot * 0.72, 0.022 * S], [0, 0.022 * S]], 10);
    const footStemGeo = makeLatheProfile([[0, 0.016 * S], [L.rFoot * 0.55, 0.016 * S], [L.rFoot * 0.55, L.footH + 0.018 * S], [0, L.footH + 0.018 * S]], 10);

    const plinthH = hasBenchBase ? (L.baseH - L.footH) : (L.baseH - L.footH + 0.010 * S);
    const plinth = markNamedPart(makeMesh('locker_plinth_base', makeRoundedBox(L.totalW - 0.018 * S, plinthH, L.cabD - 0.022 * S, 0.010 * S, 2, L.smooth), matFrame));
    plinth.position.set(0, L.footH + plinthH * 0.5 - 0.004 * S, -0.004 * S);
    animGroup.add(plinth);

    const footX = L.totalW * 0.5 - 0.06 * S;
    const footZ = L.cabD * 0.5 - 0.06 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`locker_foot_pad_${tag}`, footPadGeo, matRubber);
            pad.position.set(sx * footX, 0, sz * footZ);
            const stem = makeMesh(`locker_foot_stem_${tag}`, footStemGeo, matHardware);
            stem.position.set(sx * footX, 0, sz * footZ);
            animGroup.add(pad, stem);
        }
    }

    if (hasBenchBase) {
        const benchFrontZ = L.cabD * 0.5 + L.benchD;
        const benchBeamY = L.seatY - 0.052 * S;
        const benchLegX = L.totalW * 0.5 - 0.055 * S;
        const benchLegZ = benchFrontZ - 0.045 * S;
        const slatCount = 3;
        const slatD = (L.benchD - 0.045 * S) / slatCount - 0.010 * S;

        const frontApron = markNamedPart(makeMesh('bench_front_beam', makeRoundedBox(L.totalW - 0.02 * S, 0.044 * S, 0.044 * S, 0.008 * S, 2, L.smooth), matFrame));
        frontApron.position.set(0, benchBeamY, benchLegZ);
        animGroup.add(frontApron);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const bx = sx * benchLegX;
            const bLeg = markNamedPart(makeMesh(`bench_leg_${tag}`, makeRoundedBox(0.042 * S, benchBeamY - 0.008 * S, 0.042 * S, 0.008 * S, 2, L.smooth), matFrame));
            bLeg.position.set(bx, (benchBeamY + 0.012 * S) * 0.5, benchLegZ);
            const bPad = makeMesh(`bench_foot_pad_${tag}`, footPadGeo, matRubber);
            bPad.position.set(bx, 0, benchLegZ);
            animGroup.add(bLeg, bPad);

            makeStrutBetween(`bench_side_rail_${tag}`, [bx, benchBeamY, L.cabD * 0.5 - 0.04 * S], [bx, benchBeamY, benchLegZ], 0.020 * S, matFrame, { parent: animGroup, embed: 0.016 * S });
            makeStrutBetween(`bench_lower_stretcher_${tag}`, [bx, 0.14 * S, L.cabD * 0.5 - 0.04 * S], [bx, 0.14 * S, benchLegZ], 0.014 * S, matFrame, { parent: animGroup, embed: 0.016 * S });
        }
        makeStrutBetween('bench_shoe_bar', [-benchLegX, 0.14 * S, benchLegZ - 0.04 * S], [benchLegX, 0.14 * S, benchLegZ - 0.04 * S], 0.013 * S, matHardware, { parent: animGroup, embed: 0.015 * S });

        const boltGeo = makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt, 0.008 * S], [0, 0.011 * S]], 8);
        for (let s = 0; s < slatCount; s++) {
            const sz = L.cabD * 0.5 + 0.024 * S + (s + 0.5) * ((L.benchD - 0.036 * S) / slatCount);
            const slat = markNamedPart(makeMesh(`bench_slat_${s + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(L.totalW - 0.012 * S, 0.034 * S, slatD, 0.009 * S, 2, L.smooth)), matWood));
            slat.position.set(0, L.seatY - 0.017 * S, sz);
            animGroup.add(slat);
            for (const sx of [-1, 1]) {
                const bolt = makeMesh(`bench_slat_bolt_${s + 1}_${sx > 0 ? 'l' : 'r'}`, boltGeo, matHardware);
                bolt.position.set(sx * benchLegX, L.seatY - 0.002 * S, sz);
                animGroup.add(bolt);
            }
        }
        boltGeo.dispose();

        addSocket('seat_point', animGroup, [0, L.seatY, L.cabD * 0.5 + L.benchD * 0.52], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }
    footPadGeo.dispose();
    footStemGeo.dispose();

    // 2. Crowned Top Cap & Corner Bumpers (Top-Down Polish)
    const topCap = markNamedPart(makeMesh('locker_top_cap', bakeConvexEdgeHighlight(makeRecessedPanel(L.totalW + 0.014 * S, L.topCapH, L.cabD + 0.014 * S, 0.036 * S, 0.014 * S, 0.007 * S, { upAxis: '+y' })), matFrame));
    topCap.position.set(0, topCapCenterY, 0);
    animGroup.add(topCap);

    for (const sx of [-1, 1]) {
        const cornerCap = makeMesh(`locker_top_corner_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.055 * S, 0.018 * S, L.cabD - 0.04 * S, 0.006 * S, 1, 2.5), matHardware);
        cornerCap.position.set(sx * (L.totalW * 0.5 - 0.024 * S), topCapCenterY + L.topCapH * 0.5 - 0.004 * S, 0);
        animGroup.add(cornerCap);
    }

    // 3. Outer Side Walls & Rear Service Detailing (Back 3/4 Polish)
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sidePanel = makeMesh(`locker_side_panel_${tag}`, makeRoundedBox(0.022 * S, L.bodyH, L.cabD, 0.007 * S, 2, L.smooth), matBody);
        sidePanel.position.set(sx * (L.totalW * 0.5 - 0.011 * S), bodyCenterY, 0);
        animGroup.add(sidePanel);
    }

    const rearPanel = markNamedPart(makeMesh('locker_rear_service_panel', makeRecessedPanel(L.totalW - 0.06 * S, L.bodyH - 0.14 * S, 0.024 * S, 0.042 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }), matBody));
    rearPanel.position.set(0, bodyCenterY, -L.cabD * 0.5 - 0.004 * S);
    animGroup.add(rearPanel);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const rx = sx * (L.totalW * 0.5 - 0.10 * S);
        const rib = makeMesh(`locker_rear_rib_${tag}`, makeRoundedBox(0.026 * S, L.bodyH - 0.24 * S, 0.016 * S, 0.005 * S, 1, 2.5), matFrame);
        rib.position.set(rx, bodyCenterY, -L.cabD * 0.5 - 0.006 * S);
        const wallBracket = makeMesh(`locker_wall_bracket_${tag}`, makeRoundedBox(0.048 * S, 0.042 * S, 0.032 * S, 0.006 * S, 1, 2.5), matHardware);
        wallBracket.position.set(sx * (L.totalW * 0.5 - 0.07 * S), bodyTopY - 0.04 * S, -L.cabD * 0.5 - 0.012 * S);
        animGroup.add(rib, wallBracket);
    }
    mountSurfaceDecal('locker_rear_spec_decal', rearPanel, rearSpecDecal, [0.16 * S, 0.14 * S], { face: '-z', surfaceOffset: 0.0045, offsetUV: [0, 0.22 * S] });

    // 4. Multi-Bay Recessed Cavities, Interior Shelving & Articulated Hinged Doors
    const hingeGeo = makeLatheProfile([[0, -0.024 * S], [L.rHinge, -0.024 * S], [L.rHinge, 0.024 * S], [0, 0.024 * S]], 8);
    const doorPivotNames = ['door_l_pivot', 'door_r_pivot', 'door_c_pivot'];

    for (let i = 0; i < lockerColumns; i++) {
        const bayIdx = i + 1;
        const bayCenterX = (i - (lockerColumns - 1) * 0.5) * L.bayW;
        const bayInnerW = L.bayW - L.wallT * 2;
        const bayInnerD = L.cabD - L.backWallT - 0.02 * S;

        // True hollow recessed cabinet bay (+Z opening)
        const bayCavity = markNamedPart(makeMesh(`locker_bay_cavity_${bayIdx}`, makeRecessedPanel(L.bayW + 0.002 * S, L.bodyH, L.cabD, L.wallT, L.cabD - L.backWallT, 0.006 * S, { upAxis: '+z' }), matBody));
        bayCavity.position.set(bayCenterX, bodyCenterY, 0);
        animGroup.add(bayCavity);

        // Interior Hat Shelf, Coat Rod, Hooks & Lower Boot Shelf
        const upperShelfY = bodyTopY - 0.30 * S;
        const lowerShelfY = bodyBotY + 0.24 * S;
        const upperShelf = makeMesh(`locker_upper_shelf_${bayIdx}`, makeRoundedBox(bayInnerW - 0.004 * S, 0.018 * S, bayInnerD - 0.02 * S, 0.004 * S, 1, 2.5), matFrame);
        upperShelf.position.set(bayCenterX, upperShelfY, -0.012 * S);
        const lowerShelf = makeMesh(`locker_lower_shelf_${bayIdx}`, makeRoundedBox(bayInnerW - 0.004 * S, 0.018 * S, bayInnerD - 0.02 * S, 0.004 * S, 1, 2.5), matFrame);
        lowerShelf.position.set(bayCenterX, lowerShelfY, -0.012 * S);
        animGroup.add(upperShelf, lowerShelf);

        const rodY = upperShelfY - 0.065 * S;
        makeStrutBetween(`locker_coat_rod_${bayIdx}`, [bayCenterX - bayInnerW * 0.5 + 0.004 * S, rodY, -0.02 * S], [bayCenterX + bayInnerW * 0.5 - 0.004 * S, rodY, -0.02 * S], L.rRod, matHardware, { parent: animGroup, embed: 0.014 * S });

        for (const hSgn of [-1, 1]) {
            const hook = makeMesh(`locker_coat_hook_${bayIdx}_${hSgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.016 * S, 0.044 * S, 0.032 * S, 0.005 * S, 1, 2.5), matHardware);
            hook.position.set(bayCenterX + hSgn * (bayInnerW * 0.24), rodY - 0.08 * S, -L.cabD * 0.5 + L.backWallT + 0.014 * S);
            animGroup.add(hook);
        }

        // Articulated Hinged Front Door (hinged on viewer-left -X edge; negative Y opens outward +Z)
        const doorW = L.bayW - L.doorGap;
        const doorH = L.bodyH - 0.032 * S;
        const hingeX = bayCenterX - doorW * 0.5;
        const hingeZ = L.cabD * 0.5 + 0.004 * S;
        const bayOpenFactor = i === 0 ? 1.0 : (i === 1 ? 0.35 : 0.0);
        const doorOpenRad = openAmount * bayOpenFactor * 1.65;

        const doorPivot = markNamedPart(mountPivotAtLocal(doorPivotNames[i] || `door_${bayIdx}_pivot`, animGroup, [hingeX, bodyCenterY, hingeZ], {
            role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-115, 0] }, defaultOpenRatio: openAmount * bayOpenFactor
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_open_offset_${bayIdx}`, { rot: [0, -doorOpenRad, 0] });

        const doorLeaf = markNamedPart(makeMesh(`locker_door_panel_${bayIdx}`, bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, L.doorT, 0.009 * S, 2, L.smooth)), matDoor));
        doorLeaf.position.set(doorW * 0.5, 0, L.doorT * 0.5);
        doorOff.add(doorLeaf);

        // Barrel Hinge Knuckles along the -X pivot axis
        for (const hy of [doorH * 0.32, -doorH * 0.32]) {
            const knuckle = makeMesh(`locker_hinge_${bayIdx}_${hy > 0 ? 'top' : 'bot'}`, hingeGeo, matHardware);
            knuckle.position.set(0.002 * S, hy, 0.002 * S);
            doorOff.add(knuckle);
        }

        // Upper & Lower Stamped Ventilation Louver Ribs
        const louverW = doorW * 0.64;
        for (let lv = 0; lv < 3; lv++) {
            const topLv = makeMesh(`locker_louver_top_${bayIdx}_${lv + 1}`, makeRoundedBox(louverW, 0.015 * S, 0.012 * S, 0.004 * S, 1, 2.5), matFrame);
            topLv.position.set(doorW * 0.5, doorH * 0.38 - lv * 0.032 * S, L.doorT + 0.004 * S);
            const botLv = makeMesh(`locker_louver_bot_${bayIdx}_${lv + 1}`, makeRoundedBox(louverW, 0.015 * S, 0.012 * S, 0.004 * S, 1, 2.5), matFrame);
            botLv.position.set(doorW * 0.5, -doorH * 0.36 - lv * 0.032 * S, L.doorT + 0.004 * S);
            doorOff.add(topLv, botLv);
        }

        // Recessed Handle Pocket, Brushed Pull Bar & Smart Keypad Lock Module
        const handleX = doorW - 0.062 * S;
        const handlePocket = makeMesh(`locker_handle_pocket_${bayIdx}`, makeRecessedPanel(0.064 * S, 0.14 * S, 0.016 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' }), matFrame);
        handlePocket.position.set(handleX, -0.02 * S, L.doorT + 0.006 * S);
        const handleBar = makeMesh(`locker_handle_bar_${bayIdx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.105 * S, 0.022 * S, 0.006 * S, 1, 2.6)), matHardware);
        handleBar.position.set(handleX, -0.02 * S, L.doorT + 0.022 * S);

        const keypadBody = makeMesh(`locker_keypad_body_${bayIdx}`, makeRoundedBox(0.066 * S, 0.095 * S, 0.018 * S, 0.007 * S, 2, L.smooth), matFrame);
        keypadBody.position.set(handleX, 0.125 * S, L.doorT + 0.008 * S);
        const keypadLens = makeMesh(`locker_keypad_lens_${bayIdx}`, makeRoundedBox(0.048 * S, 0.052 * S, 0.006 * S, 0.002 * S, 1, 2.5), matGlass, false);
        keypadLens.position.set(handleX, 0.115 * S, L.doorT + 0.017 * S);
        const statusLed = makeMesh(`locker_status_led_${bayIdx}`, makeRoundedBox(0.042 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.5), matGlow, false);
        statusLed.position.set(handleX, 0.156 * S, L.doorT + 0.016 * S);
        doorOff.add(handlePocket, handleBar, keypadBody, keypadLens, statusLed);

        // Staff Number Badge Frame + Crisp Canvas Decal (Unobstructed above Handle, below Top Louvers)
        const badgeFrame = makeMesh(`locker_nameplate_${bayIdx}`, makeRoundedBox(0.115 * S, 0.056 * S, 0.012 * S, 0.004 * S, 1, 2.6), matHardware);
        badgeFrame.position.set(doorW * 0.5, doorH * 0.22, L.doorT + 0.005 * S);
        doorOff.add(badgeFrame);

        const bayLabel = `0${bayIdx}`;
        const badgeDecal = makeCanvasDecal(`mat_badge_decal_${bayIdx}`, (ctx, w, h) => {
            ctx.fillStyle = pal.badgeBg;
            ctx.fillRect(0, 0, w, h);
            ctx.fillStyle = glowHex;
            ctx.fillRect(0, 0, 26, h);
            ctx.fillStyle = '#F0F4F8';
            ctx.font = 'bold 64px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(bayLabel, w * 0.60, h * 0.62, w - 50);
            ctx.fillStyle = '#AAB6C4';
            ctx.font = 'bold 24px monospace';
            ctx.fillText('STAFF', w * 0.60, h * 0.88, w - 50);
        }, { width: 256, height: 128, roughness: 0.34, metalness: 0.20, transparent: false });
        mountSurfaceDecal(`locker_badge_decal_${bayIdx}`, badgeFrame, badgeDecal, [0.102 * S, 0.044 * S], { face: '+z', surfaceOffset: 0.0045 });

        // Interior Sockets
        addSocket(`slot_${bayIdx}`, animGroup, [bayCenterX, lowerShelfY + 0.012 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
        if (i === 0) {
            addSocket('interior_socket', animGroup, [bayCenterX, upperShelfY + 0.012 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
        }
    }
    hingeGeo.dispose();

    // 5. Top Stack Socket & Analytical Colliders
    addSocket('top_stack', animGroup, [0, topCapCenterY + L.topCapH * 0.5 - 0.012 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_locker_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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