// Asset: woodworking_vise_bench | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy Joiner's Woodworking Bench w/ Sliding Cast-Iron Face Vise, Tommy-Bar Handle, Recessed Tool Well & Drawer
// Rig: hinge_mechanism (vise_jaw_pivot + vise_handle_pivot + drawer_main_pivot) | Alignment: bottom-only

export const meta = {
    id: 'woodworking_vise_bench',
    name: 'Woodworking Vise Bench',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'clamping_vise', 'openable_drawer', 'surface_placement'],
    sceneTags: ['workbench', 'woodworking', 'vise', 'furniture', 'workshop', 'studio', 'wood', 'artisan'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'beech_cast_iron', options: ['beech_cast_iron', 'walnut_brass', 'oak_workshop'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.20, max: 1.80, step: 0.10 },
        hasToolWellRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Beech Joiner Bench', values: { colorway: 'beech_cast_iron', accentColor: '', widthSpan: 1.50, hasToolWellRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bench', values: { colorway: 'oak_workshop', accentColor: '', widthSpan: 1.20, hasToolWellRack: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Master Shop Extended', values: { colorway: 'walnut_brass', accentColor: '', widthSpan: 1.80, hasToolWellRack: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Night Craft', values: { colorway: 'beech_cast_iron', accentColor: '#FF9E2C', widthSpan: 1.50, hasToolWellRack: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Top Island Bench', values: { colorway: 'walnut_brass', accentColor: '#00E5FF', widthSpan: 1.60, hasToolWellRack: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['woodshop_tool_cabinet', 'artisan_sawhorse_pair', 'vintage_mitre_saw_station', 'carpenter_stool_turned'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['beech_cast_iron', 'walnut_brass', 'oak_workshop'], 'beech_cast_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.20, 1.80, 1.50);
    const hasToolWellRack = options.hasToolWellRack !== undefined ? Boolean(options.hasToolWellRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasToolWellRack, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        beech_cast_iron: { top: '#C89B65', frame: '#8A5A32', iron: '#343B44', steel: '#C2CCD6', brass: '#D4A24C', leather: '#5A3A22', paint: '#2E5E4E', glow: '#FF9E2C' },
        walnut_brass: { top: '#7A4F2B', frame: '#52321A', iron: '#2A2F36', steel: '#B8C4D0', brass: '#DFB158', leather: '#6B3D24', paint: '#8C323B', glow: '#FFD27A' },
        oak_workshop: { top: '#B58954', frame: '#6E4C2C', iron: '#3C4652', steel: '#CBD4DE', brass: '#C99846', leather: '#4D3321', paint: '#2F5A88', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.beech_cast_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const benchW = widthSpan * S;
    const benchH = 0.84 * S;
    const benchD = 0.74 * S;
    const topThick = 0.086 * S;
    const wellD = 0.14 * S;
    const slabD = benchD - wellD;
    const apronH = 0.145 * S;
    const legThick = 0.082 * S;
    const footH = 0.024 * S;
    const legH = benchH - topThick - footH + 0.022 * S;
    const shelfY = 0.21 * S;
    const viseW = 0.36 * S;
    const viseH = 0.145 * S;
    const viseD = 0.056 * S;
    const viseStroke = 0.20 * S;
    const drawerW = Math.min(0.48 * S, benchW * 0.34);
    const drawerH = 0.118 * S;
    const drawerD = 0.48 * S;
    const drawerStroke = 0.30 * S;

    const L = strictLayout({
        S, benchW, benchH, benchD, topThick, wellD, slabD,
        apronH, legThick, footH, legH, shelfY,
        viseW, viseH, viseD, viseStroke,
        drawerW, drawerH, drawerD, drawerStroke,
        smooth: clamp(roleProfile.smoothness, 2.25, 2.65, 2.45),
        hasToolWellRack: hasToolWellRack ? 1 : 0
    });

    const matTop = makeMat('mat_bench_top', 'wood_natural', { color: pal.top, roughness: 0.70, metalness: 0.02, microKind: 'wood', weathering: 'subtle' });
    const matFrame = makeMat('mat_bench_frame', 'wood_natural', { color: pal.frame, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle' });
    const matIron = makeMat('mat_cast_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84, microKind: 'metal', weathering: 'subtle' });
    const matSteel = makeMat('mat_steel_bright', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matLeather = makeMat('mat_leather_pad', 'secondary_trim', { color: pal.leather, roughness: 0.84, metalness: 0.02, microKind: 'leather' });
    const matPaint = makeMat('mat_accent_paint', 'secondary_trim', { color: pal.paint, roughness: 0.48, metalness: 0.08 });
    const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_maker_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#242930';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.strokeStyle = '#9E7834';
        ctx.lineWidth = 3;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#F2DFB6';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText("JOINER'S BENCH", w * 0.5, h * 0.39, w - 80);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('NO. 04  ·  WORKSHOP', w * 0.5, h * 0.69, w - 90);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.42, transparent: false });

    const matRuler = makeCanvasDecal('mat_ruler_decal', (ctx, w, h) => {
        ctx.fillStyle = '#C99A49';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2B2114';
        ctx.lineWidth = 4;
        ctx.strokeRect(2, 2, w - 4, h - 4);
        for (let i = 0; i <= 32; i++) {
            const tx = 20 + (i / 32) * (w - 40);
            const tickH = i % 4 === 0 ? h * 0.54 : (i % 2 === 0 ? h * 0.36 : h * 0.22);
            ctx.beginPath();
            ctx.moveTo(tx, h - 4);
            ctx.lineTo(tx, h - 4 - tickH);
            ctx.stroke();
        }
        ctx.fillStyle = '#2B2114';
        ctx.font = 'bold 24px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('CM  10   20   30   40   50', w * 0.5, 34, w - 48);
    }, { width: 512, height: 128, roughness: 0.28, metalness: 0.50, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.beech_cast_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_top) matByName.mat_bench_top.color.set(p.top);
        if (matByName.mat_bench_frame) matByName.mat_bench_frame.color.set(p.frame);
        if (matByName.mat_cast_iron) matByName.mat_cast_iron.color.set(p.iron);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_leather_pad) matByName.mat_leather_pad.color.set(p.leather);
        if (matByName.mat_accent_paint) matByName.mat_accent_paint.color.set(p.paint);
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_lamp_glow, g, 0.22);
            setNightEmissive(matByName.mat_lamp_glow, g, 1.55);
        }
    });

    // ---- 1. Butcher-Block Benchtop & Recessed Rear Tool Well ----
    const slabCenterZ = L.wellD * 0.5;
    const topY = L.benchH - L.topThick * 0.5;
    const benchTop = markNamedPart(makeMesh('bench_top_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.topThick, L.slabD, 0.014 * S, 2, L.smooth)), matTop));
    benchTop.position.set(0, topY, slabCenterZ);
    animGroup.add(benchTop);

    mountSurfaceDecal('decal_bench_ruler', benchTop, matRuler, [0.54 * S, 0.042 * S], {
        face: '+y', surfaceOffset: 0.004 * S, offsetUV: [-0.08 * S, -L.slabD * 0.38]
    });

    const wellCenterZ = -L.benchD * 0.5 + L.wellD * 0.5;
    const toolWell = markNamedPart(makeMesh('bench_tool_well', makeRecessedPanel(L.benchW - 0.10 * S, L.topThick - 0.008 * S, L.wellD - 0.004 * S, 0.018 * S, L.topThick * 0.62, 0.005 * S, { upAxis: '+y' }), matFrame));
    toolWell.position.set(0, topY - 0.004 * S, wellCenterZ);
    animGroup.add(toolWell);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const endCap = makeMesh(`bench_end_cap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.topThick - 0.004 * S, L.wellD + 0.010 * S, 0.008 * S, 2, L.smooth)), matFrame);
        endCap.position.set(sgn * (L.benchW * 0.5 - 0.026 * S), topY - 0.002 * S, wellCenterZ);
        animGroup.add(endCap);
    }

    // Bench dog holes + 2 brass bench dogs along +Z front row
    const dogCollarGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.008 * S], [0.012 * S, 0.010 * S], [0, 0.010 * S]], 10);
    const dogCount = 4;
    const dogStartX = -L.benchW * 0.34;
    const dogSpanX = L.benchW * 0.68;
    for (let i = 0; i < dogCount; i++) {
        const dx = dogStartX + (i / (dogCount - 1)) * dogSpanX;
        const dz = L.benchD * 0.5 - 0.095 * S;
        const collar = makeMesh(`bench_dog_hole_${i + 1}`, dogCollarGeo, matIron);
        collar.position.set(dx, L.benchH - 0.004 * S, dz);
        animGroup.add(collar);
        if (i === 0 || i === 2) {
            const dogHead = makeMesh(`bench_dog_brass_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.036 * S, 0.028 * S, 0.004 * S, 1, 2.5)), matBrass);
            dogHead.position.set(dx, L.benchH + 0.015 * S, dz);
            animGroup.add(dogHead);
        }
    }
    dogCollarGeo.dispose();

    // ---- 2. Heavy Trestle Base, Aprons & Lower Slatted Shelf ----
    const legX = L.benchW * 0.5 - 0.13 * S;
    const legZ = L.benchD * 0.5 - 0.11 * S;
    const apronY = L.benchH - L.topThick - L.apronH * 0.5 + 0.010 * S;

    const footPadGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.050 * S, 0.014 * S], [0.044 * S, L.footH], [0, L.footH]], 12);
    const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legThick, L.legH, L.legThick, 0.010 * S, 2, L.smooth));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * legX;
            const lz = sz * legZ;
            const foot = makeMesh(`bench_foot_${tag}`, footPadGeo, matIron);
            foot.position.set(lx, 0, lz);
            const leg = markNamedPart(makeMesh(`bench_leg_${tag}`, legGeo, matFrame));
            leg.position.set(lx, L.footH + L.legH * 0.5 - 0.004 * S, lz);
            animGroup.add(foot, leg);
        }
        const sideTag = sx > 0 ? 'l' : 'r';
        const sideApron = makeMesh(`bench_apron_side_${sideTag}`, makeRoundedBox(0.044 * S, L.apronH, legZ * 2 - 0.04 * S, 0.007 * S, 1, L.smooth), matFrame);
        sideApron.position.set(sx * legX, apronY, 0);
        const lowSideRail = makeMesh(`bench_stretcher_side_${sideTag}`, makeRoundedBox(0.054 * S, 0.068 * S, legZ * 2 + 0.04 * S, 0.008 * S, 1, L.smooth), matFrame);
        lowSideRail.position.set(sx * legX, L.shelfY - 0.022 * S, 0);
        animGroup.add(sideApron, lowSideRail);
    }
    footPadGeo.dispose();
    legGeo.dispose();

    // Front & rear upper aprons + lower longitudinal stretchers
    const frontApron = markNamedPart(makeMesh('bench_apron_front', makeRoundedBox(legX * 2 - 0.04 * S, L.apronH, 0.036 * S, 0.007 * S, 1, L.smooth), matFrame));
    frontApron.position.set(0, apronY, legZ - 0.012 * S);
    const backApron = markNamedPart(makeMesh('bench_apron_back', makeRecessedPanel(legX * 2 - 0.06 * S, L.apronH + 0.02 * S, 0.042 * S, 0.026 * S, 0.018 * S, 0.006 * S), matFrame));
    backApron.rotation.y = Math.PI;
    backApron.position.set(0, apronY, -legZ + 0.010 * S);
    animGroup.add(frontApron, backApron);

    // Rear tool cleat + hanging hooks for BACK 3/4 polish
    const rearCleat = makeMesh('bench_rear_cleat', makeRoundedBox(L.benchW * 0.56, 0.046 * S, 0.024 * S, 0.006 * S, 1, L.smooth), matTop);
    rearCleat.position.set(0, apronY - 0.14 * S, -legZ - 0.012 * S);
    animGroup.add(rearCleat);
    const hookGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.008 * S, 0.034 * S], [0.014 * S, 0.042 * S], [0, 0.046 * S]], 8);
    for (const hx of [-0.24 * S, 0, 0.24 * S]) {
        const hook = makeMesh(`bench_rear_hook_${hx > 0 ? 'l' : (hx < 0 ? 'r' : 'c')}`, hookGeo, matBrass);
        hook.rotation.x = -Math.PI * 0.5;
        hook.position.set(hx, apronY - 0.14 * S, -legZ - 0.018 * S);
        animGroup.add(hook);
    }
    hookGeo.dispose();

    // Lower front & rear stretchers + wedged through-tenons
    for (const sz of [-1, 1]) {
        const rail = makeMesh(`bench_stretcher_long_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(legX * 2 + 0.05 * S, 0.064 * S, 0.046 * S, 0.008 * S, 1, L.smooth), matFrame);
        rail.position.set(0, L.shelfY - 0.022 * S, sz * (legZ - 0.02 * S));
        animGroup.add(rail);
    }

    // Slatted lower storage shelf + timber stack
    const slatCount = 4;
    const shelfW = legX * 2 - L.legThick - 0.01 * S;
    const shelfD = legZ * 2 - 0.10 * S;
    const slatD = (shelfD - (slatCount - 1) * 0.016 * S) / slatCount;
    for (let i = 0; i < slatCount; i++) {
        const sz = -shelfD * 0.5 + slatD * 0.5 + i * (slatD + 0.016 * S);
        const slat = makeMesh(`bench_shelf_slat_${i + 1}`, makeRoundedBox(shelfW, 0.024 * S, slatD, 0.005 * S, 1, L.smooth), matTop);
        slat.position.set(0, L.shelfY + 0.016 * S, sz);
        animGroup.add(slat);
    }

    // Stacked lumber boards on lower shelf
    for (let b = 0; b < 2; b++) {
        const board = makeMesh(`shelf_lumber_board_${b + 1}`, makeRoundedBox(shelfW * 0.54, 0.032 * S, 0.18 * S, 0.005 * S, 1, 2.5), b === 0 ? matTop : matFrame);
        board.position.set(0.14 * S, L.shelfY + 0.042 * S + b * 0.034 * S, -0.02 * S);
        board.rotation.y = b === 0 ? 0.03 : -0.04;
        animGroup.add(board);
    }

    // Front brass maker nameplate mounted cleanly proud of front apron
    const plaqueFrame = makeMesh('bench_maker_plaque_frame', makeRoundedBox(0.21 * S, 0.088 * S, 0.014 * S, 0.004 * S, 1, 2.6), matBrass);
    mountOnBounds(plaqueFrame, frontApron, '+z', 0.002 * S, [-L.benchW * 0.02, 0.005 * S, 0], animGroup);
    mountSurfaceDecal('decal_maker_plaque', plaqueFrame, matPlaque, [0.19 * S, 0.072 * S], { face: '+z', surfaceOffset: 0.0045 * S });

    // ---- 3. Articulated Front Face Vise (Prismatic Slide + Rotating Tommy-Bar Handle) ----
    const viseX = L.benchW * 0.25;
    const viseY = L.benchH - L.topThick * 0.62;
    const viseBaseZ = L.benchD * 0.5;

    const viseBackPlate = markNamedPart(makeMesh('vise_mount_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.viseW + 0.03 * S, L.viseH + 0.016 * S, 0.022 * S, 0.006 * S, 2, 2.5)), matIron));
    viseBackPlate.position.set(viseX, viseY, viseBaseZ - 0.004 * S);
    animGroup.add(viseBackPlate);

    const boltGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.012 * S], [0, 0.014 * S]], 6);
    for (const bx of [-L.viseW * 0.44, L.viseW * 0.44]) {
        for (const by of [-L.viseH * 0.34, L.viseH * 0.34]) {
            const bolt = makeMesh(`vise_plate_bolt_${bx > 0 ? 'l' : 'r'}_${by > 0 ? 't' : 'b'}`, boltGeo, matBrass);
            bolt.rotation.x = Math.PI * 0.5;
            bolt.position.set(viseX + bx, viseY + by, viseBaseZ + 0.006 * S);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const visePivot = markNamedPart(mountPivotAtLocal('vise_jaw_pivot', animGroup, [viseX, viseY, viseBaseZ + 0.012 * S], {
        role: 'vise_jaw_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.viseStroke] }, defaultOpenRatio: openAmount
    }));
    const viseJawOff = makeOffsetGroup(visePivot, 'vise_jaw_offset', { pos: [0, 0, openAmount * L.viseStroke] });

    const jawWood = markNamedPart(makeMesh('vise_jaw_wood', bakeConvexEdgeHighlight(makeRoundedBox(L.viseW, L.viseH, L.viseD, 0.010 * S, 2, L.smooth)), matTop));
    jawWood.position.set(0, 0, L.viseD * 0.5);
    const jawLeather = makeMesh('vise_jaw_leather', makeRoundedBox(L.viseW - 0.016 * S, L.viseH - 0.016 * S, 0.010 * S, 0.003 * S, 1, 2.5), matLeather);
    jawLeather.position.set(0, 0, -0.002 * S);
    const jawYoke = makeMesh('vise_cast_yoke', bakeConvexEdgeHighlight(makeRoundedBox(L.viseW * 0.72, L.viseH * 0.64, 0.024 * S, 0.008 * S, 2, 2.4)), matIron);
    jawYoke.position.set(0, -0.006 * S, L.viseD + 0.010 * S);
    viseJawOff.add(jawWood, jawLeather, jawYoke);

    // Twin machined steel guide rods + central lead screw anchored deep inside bench
    const rodLen = L.viseStroke + 0.24 * S;
    const rGuide = 0.012 * S;
    const rScrew = 0.015 * S;
    const guideRodGeo = makeLatheProfile([[0, 0], [rGuide, 0], [rGuide, rodLen], [0, rodLen]], 10);
    for (const sgn of [-1, 1]) {
        const rod = makeMesh(`vise_guide_rod_${sgn > 0 ? 'l' : 'r'}`, guideRodGeo, matSteel);
        rod.rotation.x = Math.PI * 0.5;
        rod.position.set(sgn * L.viseW * 0.30, -0.008 * S, -rodLen + L.viseD * 0.6);
        viseJawOff.add(rod);
    }
    const screwGeo = makeLatheProfile([[0, 0], [rScrew, 0], [rScrew, rodLen + 0.04 * S], [0, rodLen + 0.04 * S]], 12);
    const leadScrew = makeMesh('vise_lead_screw', screwGeo, matSteel);
    leadScrew.rotation.x = Math.PI * 0.5;
    leadScrew.position.set(0, -0.008 * S, -rodLen + L.viseD * 0.65);
    viseJawOff.add(leadScrew);
    guideRodGeo.dispose();
    screwGeo.dispose();

    // Rotating vise tommy-bar handle pivot
    const handlePivot = markNamedPart(mountPivotAtLocal('vise_handle_pivot', viseJawOff, [0, -0.008 * S, L.viseD + 0.044 * S], {
        role: 'vise_crank', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }
    }));
    const handleOff = makeOffsetGroup(handlePivot, 'vise_handle_offset', { rot: [0, 0, openAmount * Math.PI * 1.5] });

    const hubGeo = makeLatheProfile([[0, -0.026 * S], [0.028 * S, -0.026 * S], [0.032 * S, 0], [0.026 * S, 0.028 * S], [0, 0.032 * S]], 12);
    const hubMesh = makeMesh('vise_handle_hub', hubGeo, matIron);
    hubMesh.rotation.x = Math.PI * 0.5;
    handleOff.add(hubMesh);
    hubGeo.dispose();

    const barHalfLen = 0.145 * S;
    makeStrutBetween('vise_tommy_bar', [0, -barHalfLen, 0], [0, barHalfLen, 0], 0.010 * S, matSteel, { parent: handleOff, embed: 0.006 * S });
    const rKnob = 0.022 * S;
    const knobGeo = makeLatheProfile([[0, -0.024 * S], [rKnob * 0.72, -0.022 * S], [rKnob, 0], [rKnob * 0.76, 0.022 * S], [0, 0.026 * S]], 10);
    for (const sgn of [-1, 1]) {
        const knob = makeMesh(`vise_handle_knob_${sgn > 0 ? 'top' : 'bot'}`, knobGeo, matFrame);
        knob.position.set(0, sgn * (barHalfLen + 0.012 * S), 0);
        handleOff.add(knob);
    }
    knobGeo.dispose();

    // ---- 4. Sliding Under-Bench Tool Drawer (Prismatic Slide) ----
    const drawerX = -L.benchW * 0.19;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [drawerX, apronY, legZ + 0.008 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh('bench_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matTop));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('bench_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.007 * S, 2, L.smooth)), matFrame);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('bench_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.026 * S, 0.024 * S, 0.008 * S, 2, 2.5)), matBrass);
    drawerPull.position.set(0, 0, 0.026 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // Interior folding square inside drawer
    const drawerSquare = makeMesh('drawer_try_square', makeRoundedBox(0.16 * S, 0.012 * S, 0.036 * S, 0.003 * S, 1, 2.5), matBrass);
    drawerSquare.position.set(-0.04 * S, -L.drawerH * 0.24, -L.drawerD * 0.44);
    drawerSquare.rotation.y = 0.18;
    drawerOff.add(drawerSquare);

    // ---- 5. Tabletop Storytelling Prop: Traditional Woodworking Hand Plane ----
    const planeGrp = K.makeGroup('bench_hand_plane_grp');
    planeGrp.position.set(-L.benchW * 0.28, L.benchH + 0.014 * S, 0.08 * S);
    planeGrp.rotation.y = -0.26;
    const planeSole = makeMesh('hand_plane_sole', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.028 * S, 0.24 * S, 0.006 * S, 2, 2.5)), matIron);
    const planeIron = makeMesh('hand_plane_blade', makeRoundedBox(0.046 * S, 0.095 * S, 0.008 * S, 0.002 * S, 1, 2.5), matSteel);
    planeIron.position.set(0, 0.036 * S, -0.010 * S);
    planeIron.rotation.x = -0.58;
    const planeTote = makeMesh('hand_plane_tote', makeRoundedBox(0.026 * S, 0.082 * S, 0.044 * S, 0.009 * S, 2, 2.3), matFrame);
    planeTote.position.set(0, 0.046 * S, -0.072 * S);
    planeTote.rotation.x = -0.30;
    const planeKnobGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.022 * S, 0.026 * S], [0.016 * S, 0.044 * S], [0, 0.048 * S]], 10);
    const planeKnob = makeMesh('hand_plane_knob', planeKnobGeo, matBrass);
    planeKnob.position.set(0, 0.012 * S, 0.082 * S);
    planeGrp.add(planeSole, planeIron, planeTote, planeKnob);
    animGroup.add(planeGrp);
    planeKnobGeo.dispose();

    // ---- 6. Optional Rear Tool Rack, Hand Tools & Articulated Work Lamp ----
    if (hasToolWellRack) {
        const rackW = L.benchW * 0.84;
        const rackH = 0.36 * S;
        const rackZ = -L.benchD * 0.5 + 0.026 * S;
        const rackBaseY = L.benchH;

        for (const sgn of [-1, 1]) {
            const post = makeMesh(`rack_upright_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.044 * S, rackH + 0.05 * S, 0.042 * S, 0.007 * S, 1, L.smooth), matFrame);
            post.position.set(sgn * (rackW * 0.5 - 0.04 * S), rackBaseY + rackH * 0.5 - 0.02 * S, rackZ);
            animGroup.add(post);
        }

        const rackBoard = markNamedPart(makeMesh('tool_rack_backboard', makeRecessedPanel(rackW, rackH * 0.72, 0.032 * S, 0.024 * S, 0.014 * S, 0.005 * S), matFrame));
        rackBoard.position.set(0, rackBaseY + rackH * 0.58, rackZ);
        const chiselShelf = makeMesh('tool_rack_chisel_bar', makeRoundedBox(rackW * 0.46, 0.026 * S, 0.068 * S, 0.006 * S, 1, L.smooth), matTop);
        chiselShelf.position.set(rackW * 0.16, rackBaseY + rackH * 0.54, rackZ + 0.042 * S);
        animGroup.add(rackBoard, chiselShelf);

        // 3 Wood Chisels seated in chisel bar
        const chiselHandleGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.015 * S, 0.055 * S], [0.013 * S, 0.095 * S], [0, 0.104 * S]], 10);
        for (let c = 0; c < 3; c++) {
            const cx = rackW * 0.04 + c * 0.095 * S;
            const cy = rackBaseY + rackH * 0.54;
            const cz = rackZ + 0.052 * S;
            const cHandle = makeMesh(`chisel_handle_${c + 1}`, chiselHandleGeo, matTop);
            cHandle.position.set(cx, cy + 0.008 * S, cz);
            const cBlade = makeMesh(`chisel_blade_${c + 1}`, makeRoundedBox((0.022 - c * 0.004) * S, 0.115 * S, 0.006 * S, 0.002 * S, 1, 2.5), matSteel);
            cBlade.position.set(cx, cy - 0.055 * S, cz);
            animGroup.add(cHandle, cBlade);
        }
        chiselHandleGeo.dispose();

        // Joiner's Mallet resting on left rack pegs
        const mx = -rackW * 0.24;
        const my = rackBaseY + rackH * 0.58;
        const malletHead = makeMesh('rack_mallet_head', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.068 * S, 0.062 * S, 0.009 * S, 2, 2.4)), matTop);
        malletHead.position.set(mx, my + 0.02 * S, rackZ + 0.056 * S);
        malletHead.rotation.z = 0.06;
        const malletHandle = makeMesh('rack_mallet_handle', makeRoundedBox(0.024 * S, 0.19 * S, 0.024 * S, 0.007 * S, 1, 2.5), matFrame);
        malletHandle.position.set(mx + 0.006 * S, my - 0.075 * S, rackZ + 0.056 * S);
        malletHandle.rotation.z = 0.06;
        animGroup.add(malletHead, malletHandle);

        // Articulated Workshop Task Lamp on left upright
        const lampBaseX = rackW * 0.5 - 0.04 * S;
        const lampBaseY = rackBaseY + rackH + 0.01 * S;
        const lampCollar = makeMesh('work_lamp_mount', makeRoundedBox(0.062 * S, 0.032 * S, 0.062 * S, 0.008 * S, 1, 2.5), matIron);
        lampCollar.position.set(lampBaseX, lampBaseY, rackZ);
        animGroup.add(lampCollar);

        const elbowPos = [lampBaseX + 0.03 * S, lampBaseY + 0.22 * S, rackZ - 0.02 * S];
        const headPos = [lampBaseX - 0.14 * S, lampBaseY + 0.31 * S, rackZ + 0.20 * S];
        makeStrutBetween('work_lamp_arm_low', [lampBaseX, lampBaseY + 0.01 * S, rackZ], elbowPos, 0.010 * S, matBrass, { parent: animGroup });
        makeStrutBetween('work_lamp_arm_up', elbowPos, headPos, 0.009 * S, matBrass, { parent: animGroup });

        const shadeGeo = makeLatheProfile([[0, 0.102 * S], [0.028 * S, 0.098 * S], [0.088 * S, 0], [0.076 * S, 0], [0.022 * S, 0.086 * S], [0, 0.086 * S]], 14);
        const shade = markNamedPart(makeMesh('work_lamp_shade', shadeGeo, matPaint));
        shade.position.set(headPos[0] - 0.02 * S, headPos[1] - 0.065 * S, headPos[2] + 0.03 * S);
        shade.rotation.set(0.36, 0, 0.24);
        const rBulb = 0.030 * S;
        const bulb = makeMesh('work_lamp_bulb', new THREE.SphereGeometry(rBulb, 10, 8), matGlow, false);
        bulb.position.set(headPos[0] - 0.012 * S, headPos[1] - 0.045 * S, headPos[2] + 0.035 * S);
        animGroup.add(shade, bulb);
        shadeGeo.dispose();
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.benchH, slabCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tool'] });
    addSocket('slot_1', viseJawOff, [0, L.viseH * 0.45, -0.012 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tool'] });
    addSocket('interior_socket', drawerOff, [0, -0.018 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tool'] });
    addSocket('slot_2', animGroup, [-0.18 * S, L.shelfY + 0.028 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([benchTop, toolWell, frontApron, backApron], { name: 'col_bench_top_frame', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(animGroup, { name: 'col_bench_overall', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(viseJawOff, { name: 'col_vise_jaw', type: 'box', parentNode: viseJawOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}