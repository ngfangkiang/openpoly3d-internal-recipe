// Asset: laboratory_work_bench | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'laboratory_work_bench',
    name: 'Laboratory Work Bench',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'openable_cabinet', 'surface_placement'],
    sceneTags: ['laboratory', 'workbench', 'science', 'chemistry', 'clinical', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_white', options: ['clinical_white', 'slate_chemistry', 'cleanroom_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.60, min: 1.30, max: 1.90, step: 0.15 },
        hasReagentRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Lab Bench', values: { colorway: 'clinical_white', accentColor: '', widthSpan: 1.60, hasReagentRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Prep Table', values: { colorway: 'cleanroom_mint', accentColor: '', widthSpan: 1.30, hasReagentRack: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Full Chemistry Bay', values: { colorway: 'slate_chemistry', accentColor: '', widthSpan: 1.90, hasReagentRack: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Shift Analysis', values: { colorway: 'clinical_white', accentColor: '#00E5FF', widthSpan: 1.75, hasReagentRack: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Open Bench', values: { colorway: 'cleanroom_mint', accentColor: '#FF9E2C', widthSpan: 1.60, hasReagentRack: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['laboratory_fume_hood', 'medical_centrifuge_station', 'clinical_rolling_cart', 'ergonomic_lab_stool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_white', 'slate_chemistry', 'cleanroom_mint'], 'clinical_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.30, 1.90, 1.60);
    const hasReagentRack = options.hasReagentRack !== undefined ? Boolean(options.hasReagentRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasReagentRack, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = roleProfile.smoothness || 2.55;

    const PALETTES = {
        clinical_white: { shell: '#E8EEF2', top: '#2E353F', steel: '#C0CCD6', dark: '#3A424D', accent: '#2F6FD6', liquid: '#00C8D7', amber: '#8C4E1B', glow: '#00E5FF' },
        slate_chemistry: { shell: '#4E5866', top: '#232830', steel: '#B6C2CE', dark: '#2E343E', accent: '#D4A24C', liquid: '#45D06A', amber: '#7A3E14', glow: '#FF9E2C' },
        cleanroom_mint: { shell: '#D3E5E0', top: '#313B42', steel: '#C4D0DA', dark: '#3E4A52', accent: '#2C8C7C', liquid: '#FF5E7E', amber: '#8A4F1E', glow: '#4AF2C5' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const benchW = widthSpan * S;
    const benchD = 0.78 * S;
    const benchH = 0.78 * S;
    const topThick = 0.052 * S;
    const apronH = 0.135 * S;
    const legInsetX = 0.08 * S;
    const legInsetZ = 0.08 * S;
    const cabW = 0.48 * S;
    const cabH = 0.56 * S;
    const cabD = benchD - 0.18 * S;
    const cabX = -benchW * 0.5 + legInsetX + cabW * 0.5 + 0.015 * S;
    const cabBottomY = 0.065 * S;
    const cabZ = 0.015 * S;
    const drawerW = Math.min(0.56 * S, benchW - cabW - 0.34 * S);
    const drawerH = 0.105 * S;
    const drawerD = 0.54 * S;
    const drawerX = benchW * 0.5 - legInsetX - drawerW * 0.5 - 0.04 * S;
    const rackPostH = 0.72 * S;
    const rackShelf1Y = benchH + 0.36 * S;
    const rackShelf2Y = benchH + 0.64 * S;

    const L = strictLayout({
        S, benchW, benchD, benchH, topThick, apronH,
        legH: benchH - topThick,
        legInsetX, legInsetZ,
        cabW, cabH, cabD, cabX, cabBottomY, cabZ,
        drawerW, drawerH, drawerD, drawerX,
        drawerStroke: 0.30 * S,
        rackPostH, rackShelf1Y, rackShelf2Y,
        rackPostX: benchW * 0.5 - 0.14 * S,
        rackPostZ: -benchD * 0.5 + 0.085 * S,
        hasReagentRack: hasReagentRack ? 1 : 0
    });

    const matShell = makeMat('mat_bench_shell', 'primary_surface', { color: pal.shell, roughness: 0.42, metalness: 0.12 });
    const matTop = makeMat('mat_bench_top', 'secondary_trim', { color: pal.top, roughness: 0.78, metalness: 0.03, microKind: 'rubber' });
    const matSteel = makeMat('mat_bench_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matDark = makeMat('mat_bench_dark', 'metal_hardware', { color: pal.dark, roughness: 0.38, metalness: 0.46, hdrMetalness: 0.80, microKind: 'knurled_grip' });
    const matRubber = makeMat('mat_bench_rubber', 'secondary_trim', { color: '#242930', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matAccent = makeMat('mat_bench_accent', 'cloth_accent', { color: pal.accent, roughness: 0.46, metalness: 0.08 });
    const matGlass = makeMat('mat_bench_glass', 'glass_clear', {
        color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
    });
    const matLiquid = makeMat('mat_bench_liquid', 'cloth_accent', { color: pal.liquid, roughness: 0.16, metalness: 0.05 });
    const matAmber = makeMat('mat_bench_amber', 'wood_natural', { color: pal.amber, roughness: 0.20, metalness: 0.06 });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matScreenDecal = makeCanvasDecal('mat_lab_screen_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0B1722';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1D3B52';
        ctx.lineWidth = 2;
        for (let x = 32; x < w; x += 48) { ctx.beginPath(); ctx.moveTo(x, 44); ctx.lineTo(x, h - 56); ctx.stroke(); }
        for (let y = 44; y < h - 44; y += 40) { ctx.beginPath(); ctx.moveTo(20, y); ctx.lineTo(w - 20, y); ctx.stroke(); }
        ctx.fillStyle = '#102A3E';
        ctx.fillRect(0, 0, w, 40);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('SPECTRO-LAB v4.2  |  NOMINAL', 18, 27, w - 36);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 5;
        ctx.beginPath();
        for (let i = 0; i <= 40; i++) {
            const px = 22 + (i / 40) * (w - 44);
            const peak1 = Math.exp(-Math.pow((i - 14) / 3.2, 2)) * 120;
            const peak2 = Math.exp(-Math.pow((i - 27) / 4.0, 2)) * 84;
            const py = h - 78 - peak1 - peak2 - Math.sin(i * 0.9) * 8;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.fillStyle = '#CFE8F7';
        ctx.font = 'bold 19px monospace';
        ctx.fillText('pH 7.04   TEMP 22.4C   FLOW 1.8L/m', 20, h - 18, w - 40);
    }, {
        width: 512, height: 320, transparent: false, roughness: 0.14, metalness: 0.08,
        dayEmissive: '#58C4E0', dayEmissiveIntensity: 0.35,
        nightEmissive: '#8CE8FF', nightEmissiveIntensity: 1.05
    });

    const matPlacardDecal = makeCanvasDecal('mat_lab_placard_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F7F9FB';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#2B3440';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#E8A825';
        ctx.fillRect(14, 14, w - 28, 46);
        ctx.fillStyle = '#1E242B';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CHEM STORAGE', w * 0.5, 46, w - 40);
        ctx.fillStyle = '#2B3440';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('CLASS B - SEALED', w * 0.5, 94, w - 40);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(28, 110, w - 56, 10);
    }, { width: 256, height: 144, transparent: true, roughness: 0.45, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_shell) matByName.mat_bench_shell.color.set(p.shell);
        if (matByName.mat_bench_top) matByName.mat_bench_top.color.set(p.top);
        if (matByName.mat_bench_steel) matByName.mat_bench_steel.color.set(p.steel);
        if (matByName.mat_bench_dark) matByName.mat_bench_dark.color.set(p.dark);
        if (matByName.mat_bench_accent) matByName.mat_bench_accent.color.set(p.accent);
        if (matByName.mat_bench_liquid) matByName.mat_bench_liquid.color.set(p.liquid);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_glow, g, 0.28);
            setNightEmissive(matByName.mat_bench_glow, g, 1.45);
        }
    });

    const tabletop = markNamedPart(makeMesh(
        'bench_tabletop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.topThick, L.benchD, 0.014 * S, 2, smooth)),
        matTop
    ));
    tabletop.position.set(0, L.benchH - L.topThick * 0.5, 0);
    animGroup.add(tabletop);

    const splashBack = makeMesh(
        'bench_backsplash_lip',
        makeRoundedBox(L.benchW - 0.02 * S, 0.048 * S, 0.026 * S, 0.006 * S, 2, smooth),
        matTop
    );
    splashBack.position.set(0, L.benchH + 0.020 * S, -L.benchD * 0.5 + 0.015 * S);
    animGroup.add(splashBack);

    const workPad = makeMesh(
        'bench_antistatic_pad',
        makeRoundedBox(L.benchW * 0.42, 0.008 * S, L.benchD * 0.50, 0.004 * S, 1, 2.6),
        matAccent
    );
    workPad.position.set(L.benchW * 0.04, L.benchH + 0.004 * S, 0.07 * S);
    animGroup.add(workPad);

    const apronY = L.benchH - L.topThick - L.apronH * 0.5 + 0.008 * S;
    const apronBack = markNamedPart(makeMesh(
        'bench_apron_back',
        makeRecessedPanel(L.benchW - L.legInsetX * 2, L.apronH, 0.042 * S, 0.022 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' }),
        matShell
    ));
    apronBack.position.set(0, apronY, -L.benchD * 0.5 + L.legInsetZ);
    animGroup.add(apronBack);

    const cableTray = markNamedPart(makeMesh(
        'bench_rear_cable_tray',
        makeRecessedPanel(L.benchW * 0.66, 0.085 * S, 0.11 * S, 0.014 * S, 0.068 * S, 0.005 * S, { upAxis: '+y' }),
        matDark
    ));
    cableTray.position.set(0.06 * S, apronY - 0.065 * S, -L.benchD * 0.5 + 0.13 * S);
    animGroup.add(cableTray);

    const conduitPts = [
        [-L.benchW * 0.34, 0.24 * S, -L.benchD * 0.5 + 0.11 * S],
        [-L.benchW * 0.10, 0.24 * S, -L.benchD * 0.5 + 0.10 * S],
        [L.benchW * 0.26, 0.24 * S, -L.benchD * 0.5 + 0.10 * S],
        [L.benchW * 0.34, apronY - 0.04 * S, -L.benchD * 0.5 + 0.12 * S]
    ];
    const conduitPipe = makeMesh('bench_rear_conduit', makeTaperedTube(conduitPts, 0.014 * S, 16, 8), matSteel);
    animGroup.add(conduitPipe);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = makeMesh(
            `bench_apron_side_${tag}`,
            makeRoundedBox(0.036 * S, L.apronH, L.benchD - L.legInsetZ * 2, 0.008 * S, 1, 2.5),
            matShell
        );
        sideApron.position.set(sgn * (L.benchW * 0.5 - L.legInsetX), apronY, 0);
        animGroup.add(sideApron);
    }

    const rLegTop = 0.028 * S;
    const rFootPad = 0.034 * S;
    const legGeo = makeLatheProfile([
        [0, 0], [rFootPad, 0], [rFootPad, 0.022 * S],
        [0.018 * S, 0.028 * S], [0.024 * S, 0.055 * S],
        [rLegTop, L.legH + 0.012 * S], [0, L.legH + 0.012 * S]
    ], 12);
    const footRingGeo = makeLatheProfile([
        [0, 0], [rFootPad + 0.002 * S, 0], [rFootPad + 0.002 * S, 0.024 * S], [0, 0.024 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const lx = sx * (L.benchW * 0.5 - L.legInsetX);
        for (const sz of [-1, 1]) {
            const lz = sz * (L.benchD * 0.5 - L.legInsetZ);
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`bench_leg_${tag}`, legGeo, matDark));
            leg.position.set(lx, 0, lz);
            const foot = makeMesh(`bench_foot_${tag}`, footRingGeo, matRubber);
            foot.position.set(lx, 0, lz);
            animGroup.add(leg, foot);
        }
        makeStrutBetween(
            `bench_stretcher_side_${sx > 0 ? 'l' : 'r'}`,
            [lx, 0.16 * S, -L.benchD * 0.5 + L.legInsetZ],
            [lx, 0.16 * S, L.benchD * 0.5 - L.legInsetZ],
            0.017 * S, matDark, { parent: animGroup, embed: 0.015 * S }
        );
    }
    makeStrutBetween(
        'bench_stretcher_rear',
        [-L.benchW * 0.5 + L.legInsetX, 0.16 * S, -L.benchD * 0.5 + L.legInsetZ],
        [L.benchW * 0.5 - L.legInsetX, 0.16 * S, -L.benchD * 0.5 + L.legInsetZ],
        0.018 * S, matDark, { parent: animGroup, embed: 0.015 * S }
    );
    legGeo.dispose();
    footRingGeo.dispose();

    const cabBody = markNamedPart(makeMesh(
        'bench_cabinet_body',
        makeRecessedPanel(L.cabW, L.cabH, L.cabD, 0.026 * S, L.cabD * 0.78, 0.008 * S, { upAxis: '+z' }),
        matShell
    ));
    cabBody.position.set(L.cabX, L.cabBottomY + L.cabH * 0.5, L.cabZ);
    const cabPlinth = makeMesh(
        'bench_cabinet_plinth',
        makeRoundedBox(L.cabW - 0.024 * S, L.cabBottomY + 0.012 * S, L.cabD - 0.03 * S, 0.006 * S, 1, 2.5),
        matDark
    );
    cabPlinth.position.set(L.cabX, (L.cabBottomY + 0.012 * S) * 0.5, L.cabZ);
    const cabShelf = makeMesh(
        'bench_cabinet_shelf',
        makeRoundedBox(L.cabW - 0.064 * S, 0.018 * S, L.cabD * 0.70, 0.004 * S, 1, 2.6),
        matSteel
    );
    cabShelf.position.set(L.cabX, L.cabBottomY + L.cabH * 0.50, L.cabZ - 0.01 * S);
    animGroup.add(cabBody, cabPlinth, cabShelf);

    for (let v = 0; v < 4; v++) {
        const vent = makeMesh(
            `bench_cab_rear_vent_${v + 1}`,
            makeRoundedBox(L.cabW * 0.62, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.5),
            matDark
        );
        vent.position.set(L.cabX, L.cabBottomY + L.cabH * (0.30 + v * 0.12), L.cabZ - L.cabD * 0.5 - 0.004 * S);
        animGroup.add(vent);
    }

    const innerBottleGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.036 * S, 0.095 * S], [0.016 * S, 0.118 * S],
        [0.018 * S, 0.145 * S], [0, 0.145 * S]
    ], 10);
    for (const bx of [-0.08 * S, 0.05 * S]) {
        const b = makeMesh(`bench_cab_bottle_${bx < 0 ? 'a' : 'b'}`, innerBottleGeo, bx < 0 ? matAmber : matAccent);
        b.position.set(L.cabX + bx, L.cabBottomY + L.cabH * 0.50 + 0.009 * S, L.cabZ - 0.04 * S);
        animGroup.add(b);
    }
    innerBottleGeo.dispose();

    const cabDoorHingeX = L.cabX - L.cabW * 0.5 + 0.014 * S;
    const cabDoorPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [cabDoorHingeX, L.cabBottomY + L.cabH * 0.5, L.cabZ + L.cabD * 0.5 + 0.006 * S], {
        role: 'cabinet_door', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const cabDoorOff = makeOffsetGroup(cabDoorPivot, 'door_r_open_offset', { rot: [0, -openAmount * 1.48, 0] });
    const cabDoorPanel = markNamedPart(makeMesh(
        'bench_cabinet_door',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.014 * S, L.cabH - 0.018 * S, 0.024 * S, 0.007 * S, 2, smooth)),
        matShell
    ));
    cabDoorPanel.position.set(L.cabW * 0.5 - 0.014 * S, 0, 0.010 * S);
    const cabHandle = makeMesh(
        'bench_cabinet_handle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.16 * S, 0.026 * S, 0.006 * S, 1, 2.6)),
        matSteel
    );
    cabHandle.position.set(L.cabW - 0.068 * S, 0.08 * S, 0.030 * S);
    cabDoorOff.add(cabDoorPanel, cabHandle);
    mountSurfaceDecal('bench_cab_placard', cabDoorPanel, matPlacardDecal, [L.cabW * 0.54, L.cabH * 0.24], {
        face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.06 * S]
    });

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [L.drawerX, apronY, L.benchD * 0.5 - 0.065 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'bench_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }),
        matShell
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'bench_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.007 * S, 2, smooth)),
        matShell
    );
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh(
        'bench_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.6)),
        matSteel
    );
    drawerPull.position.set(0, 0, 0.028 * S);
    const drawerTray = makeMesh(
        'bench_drawer_pipette_tray',
        makeRoundedBox(L.drawerW * 0.62, 0.018 * S, L.drawerD * 0.45, 0.005 * S, 1, 2.5),
        matAccent
    );
    drawerTray.position.set(-0.04 * S, -L.drawerH * 0.25, -L.drawerD * 0.44);
    drawerOff.add(drawerBox, drawerFront, drawerPull, drawerTray);

    const sinkX = L.cabX;
    const sinkZ = -0.05 * S;
    const sinkBasin = markNamedPart(makeMesh(
        'bench_lab_sink',
        makeRecessedPanel(0.34 * S, 0.036 * S, 0.30 * S, 0.024 * S, 0.026 * S, 0.006 * S, { upAxis: '+y' }),
        matSteel
    ));
    sinkBasin.position.set(sinkX, L.benchH + 0.008 * S, sinkZ);
    const faucetBase = makeMesh('bench_faucet_base', makeLatheProfile([[0, 0], [0.024 * S, 0], [0.020 * S, 0.032 * S], [0, 0.032 * S]], 10), matSteel);
    faucetBase.position.set(sinkX, L.benchH, sinkZ - 0.18 * S);
    const faucetPts = [
        [sinkX, L.benchH + 0.02 * S, sinkZ - 0.18 * S],
        [sinkX, L.benchH + 0.22 * S, sinkZ - 0.18 * S],
        [sinkX, L.benchH + 0.27 * S, sinkZ - 0.11 * S],
        [sinkX, L.benchH + 0.21 * S, sinkZ - 0.05 * S]
    ];
    const faucetSpout = markNamedPart(makeMesh('bench_faucet_spout', makeTaperedTube(faucetPts, 0.011 * S, 14, 8), matSteel));
    const faucetKnob = makeMesh('bench_faucet_valve', makeRoundedBox(0.052 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.5), matAccent);
    faucetKnob.position.set(sinkX + 0.042 * S, L.benchH + 0.036 * S, sinkZ - 0.18 * S);
    animGroup.add(sinkBasin, faucetBase, faucetSpout, faucetKnob);

    const monX = L.benchW * 0.5 - 0.26 * S;
    const monZ = -0.10 * S;
    const monBody = markNamedPart(makeMesh(
        'bench_analyzer_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.20 * S, 0.18 * S, 0.016 * S, 2, smooth)),
        matShell
    ));
    monBody.position.set(monX, L.benchH + 0.10 * S, monZ);
    monBody.rotation.y = -0.22;
    const monBezel = makeMesh(
        'bench_analyzer_bezel',
        makeRoundedBox(0.25 * S, 0.15 * S, 0.016 * S, 0.006 * S, 2, smooth),
        matDark
    );
    monBezel.position.set(0, 0.012 * S, 0.088 * S);
    monBody.add(monBezel);
    mountSurfaceDecal('bench_analyzer_screen', monBezel, matScreenDecal, [0.225 * S, 0.130 * S], {
        face: '+z', surfaceOffset: 0.0045 * S
    });
    const statusLed = makeMesh('bench_analyzer_led', makeRoundedBox(0.048 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.5), matGlow, false);
    statusLed.position.set(-0.08 * S, -0.078 * S, 0.090 * S);
    const dialKnob = makeMesh('bench_analyzer_dial', makeLatheProfile([[0, 0], [0.014 * S, 0], [0.012 * S, 0.018 * S], [0, 0.018 * S]], 10), matSteel);
    dialKnob.rotation.x = Math.PI * 0.5;
    dialKnob.position.set(0.09 * S, -0.076 * S, 0.092 * S);
    monBody.add(statusLed, dialKnob);
    animGroup.add(monBody);

    const micX = 0.04 * S;
    const micZ = 0.02 * S;
    const micBase = markNamedPart(makeMesh('bench_microscope_base', makeRoundedBox(0.14 * S, 0.028 * S, 0.18 * S, 0.010 * S, 2, smooth), matShell));
    micBase.position.set(micX, L.benchH + 0.014 * S, micZ);
    micBase.rotation.y = 0.18 + (rand() - 0.5) * 0.06;
    const micArmPts = [
        [0, 0.010 * S, -0.055 * S],
        [0, 0.11 * S, -0.072 * S],
        [0, 0.21 * S, -0.048 * S],
        [0, 0.24 * S, 0.005 * S]
    ];
    const micArm = makeMesh('bench_microscope_arm', makeTaperedTube(micArmPts, [0.018 * S, 0.015 * S, 0.014 * S, 0.016 * S], 12, 8), matDark);
    const micStage = makeMesh('bench_microscope_stage', makeRoundedBox(0.10 * S, 0.012 * S, 0.10 * S, 0.004 * S, 1, 2.5), matDark);
    micStage.position.set(0, 0.11 * S, 0.008 * S);
    const micTube = makeMesh('bench_microscope_eyepiece', makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.022 * S, 0.055 * S], [0.014 * S, 0.068 * S], [0.016 * S, 0.115 * S], [0, 0.115 * S]
    ], 10), matSteel);
    micTube.position.set(0, 0.195 * S, 0.012 * S);
    micTube.rotation.x = 0.42;
    const micLight = makeMesh('bench_microscope_lamp', makeLatheProfile([[0, 0], [0.016 * S, 0], [0.014 * S, 0.012 * S], [0, 0.012 * S]], 10), matGlow, false);
    micLight.position.set(0, 0.026 * S, 0.012 * S);
    micBase.add(micArm, micStage, micTube, micLight);
    animGroup.add(micBase);

    const flaskGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.048 * S, 0.018 * S], [0.016 * S, 0.098 * S],
        [0.016 * S, 0.132 * S], [0.020 * S, 0.138 * S], [0, 0.138 * S]
    ], 14);
    const flaskLiqGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.040 * S, 0.016 * S], [0.026 * S, 0.054 * S], [0, 0.054 * S]
    ], 12);
    const benchFlask = markNamedPart(makeMesh('bench_erlenmeyer_flask', flaskGeo, matGlass, false));
    benchFlask.position.set(0.24 * S, L.benchH, 0.14 * S);
    const benchLiquid = makeMesh('bench_flask_liquid', flaskLiqGeo, matLiquid);
    benchLiquid.position.set(0, 0.004 * S, 0);
    benchFlask.add(benchLiquid);
    animGroup.add(benchFlask);

    if (hasReagentRack) {
        const rackGroup = markNamedPart(new THREE.Group());
        rackGroup.name = 'bench_reagent_rack';
        animGroup.add(rackGroup);

        for (const sgn of [-1, 1]) {
            const px = sgn * L.rackPostX;
            const tag = sgn > 0 ? 'l' : 'r';
            const post = markNamedPart(makeMesh(
                `rack_upright_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.rackPostH, 0.062 * S, 0.008 * S, 2, smooth)),
                matDark
            ));
            post.position.set(px, L.benchH + L.rackPostH * 0.5 - 0.012 * S, L.rackPostZ);
            const flange = makeMesh(
                `rack_flange_${tag}`,
                makeRoundedBox(0.095 * S, 0.022 * S, 0.105 * S, 0.006 * S, 1, 2.5),
                matSteel
            );
            flange.position.set(px, L.benchH + 0.008 * S, L.rackPostZ);
            rackGroup.add(post, flange);
        }

        const racewayW = L.rackPostX * 2 - 0.04 * S;
        const raceway = markNamedPart(makeMesh(
            'rack_utility_raceway',
            makeRecessedPanel(racewayW, 0.11 * S, 0.075 * S, 0.016 * S, 0.024 * S, 0.006 * S, { upAxis: '+z' }),
            matShell
        ));
        raceway.position.set(0, L.benchH + 0.13 * S, L.rackPostZ + 0.012 * S);
        rackGroup.add(raceway);

        for (let i = 0; i < 4; i++) {
            const ox = -racewayW * 0.34 + i * (racewayW * 0.22);
            const outlet = makeMesh(`rack_power_outlet_${i + 1}`, makeRoundedBox(0.052 * S, 0.044 * S, 0.018 * S, 0.004 * S, 1, 2.5), matDark);
            outlet.position.set(ox, L.benchH + 0.13 * S, L.rackPostZ + 0.036 * S);
            rackGroup.add(outlet);
        }

        const shelfW = L.rackPostX * 2 + 0.06 * S;
        const shelfD = 0.24 * S;
        for (const [idx, sy] of [L.rackShelf1Y, L.rackShelf2Y].entries()) {
            const shelf = markNamedPart(makeMesh(
                `rack_reagent_shelf_${idx + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(shelfW, 0.026 * S, shelfD, 0.007 * S, 2, smooth)),
                matTop
            ));
            shelf.position.set(0, sy, L.rackPostZ + 0.065 * S);
            rackGroup.add(shelf);
            makeStrutBetween(
                `rack_guard_rail_${idx + 1}`,
                [-shelfW * 0.47, sy + 0.042 * S, L.rackPostZ + 0.065 * S + shelfD * 0.44],
                [shelfW * 0.47, sy + 0.042 * S, L.rackPostZ + 0.065 * S + shelfD * 0.44],
                0.007 * S, matSteel, { parent: rackGroup }
            );
            for (const rs of [-1, 1]) {
                makeStrutBetween(
                    `rack_guard_post_${idx + 1}_${rs > 0 ? 'l' : 'r'}`,
                    [rs * shelfW * 0.47, sy + 0.005 * S, L.rackPostZ + 0.065 * S + shelfD * 0.44],
                    [rs * shelfW * 0.47, sy + 0.044 * S, L.rackPostZ + 0.065 * S + shelfD * 0.44],
                    0.006 * S, matSteel, { parent: rackGroup }
                );
            }
        }

        const ledStrip = markNamedPart(makeMesh(
            'rack_led_task_light',
            makeRoundedBox(shelfW * 0.72, 0.014 * S, 0.024 * S, 0.004 * S, 1, 2.5),
            matGlow, false
        ));
        ledStrip.position.set(0, L.rackShelf1Y - 0.018 * S, L.rackPostZ + 0.11 * S);
        rackGroup.add(ledStrip);

        const bottleGeo = makeLatheProfile([
            [0, 0], [0.030 * S, 0], [0.032 * S, 0.088 * S], [0.014 * S, 0.112 * S],
            [0.016 * S, 0.136 * S], [0, 0.136 * S]
        ], 12);
        const capGeo = makeLatheProfile([[0, 0], [0.019 * S, 0], [0.019 * S, 0.022 * S], [0, 0.022 * S]], 10);
        for (let i = 0; i < 4; i++) {
            const bx = -shelfW * 0.34 + i * (0.095 * S);
            const bz = L.rackPostZ + 0.065 * S + (rand() - 0.5) * 0.02 * S;
            const bot = makeMesh(`rack_reagent_bottle_${i + 1}`, bottleGeo, i % 2 === 0 ? matAmber : matGlass, i % 2 === 0);
            bot.position.set(bx, L.rackShelf1Y + 0.013 * S, bz);
            const cap = makeMesh(`rack_bottle_cap_${i + 1}`, capGeo, i % 2 === 0 ? matDark : matAccent);
            cap.position.set(0, 0.122 * S, 0);
            bot.add(cap);
            rackGroup.add(bot);
        }

        const tubeRack = makeMesh('rack_test_tube_holder', makeRoundedBox(0.18 * S, 0.055 * S, 0.065 * S, 0.006 * S, 1, 2.5), matShell);
        tubeRack.position.set(shelfW * 0.24, L.rackShelf1Y + 0.040 * S, L.rackPostZ + 0.065 * S);
        const tubeGeo = makeLatheProfile([[0, 0], [0.009 * S, 0.006 * S], [0.010 * S, 0.11 * S], [0, 0.11 * S]], 8);
        for (let t = 0; t < 4; t++) {
            const tube = makeMesh(`rack_test_tube_${t + 1}`, tubeGeo, t === 1 ? matGlow : matLiquid, false);
            tube.position.set(-0.054 * S + t * 0.036 * S, -0.012 * S, 0);
            tubeRack.add(tube);
        }
        rackGroup.add(tubeRack);

        const topFlask = makeMesh('rack_top_flask', flaskGeo, matGlass, false);
        topFlask.position.set(-shelfW * 0.16, L.rackShelf2Y + 0.013 * S, L.rackPostZ + 0.065 * S);
        const topLiq = makeMesh('rack_top_flask_liquid', flaskLiqGeo, matAccent);
        topLiq.position.set(0, 0.004 * S, 0);
        topFlask.add(topLiq);
        const supplyBox = makeMesh('rack_supply_box', makeRoundedBox(0.22 * S, 0.10 * S, 0.16 * S, 0.010 * S, 2, smooth), matShell);
        supplyBox.position.set(shelfW * 0.22, L.rackShelf2Y + 0.063 * S, L.rackPostZ + 0.065 * S);
        supplyBox.rotation.y = -0.08;
        rackGroup.add(topFlask, supplyBox);

        bottleGeo.dispose();
        capGeo.dispose();
        tubeGeo.dispose();

        addSocket('slot_2', animGroup, [0, L.rackShelf1Y + 0.013 * S, L.rackPostZ + 0.065 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
        addAutoCollider(rackGroup, { name: 'col_bench_reagent_rack', type: 'box', parentNode: animGroup, layer: 'prop' });
    }
    flaskGeo.dispose();
    flaskLiqGeo.dispose();

    addSocket('tabletop_center', animGroup, [0.04 * S, L.benchH, 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tool'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tool'] });
    addSocket('slot_1', animGroup, [L.cabX, L.cabBottomY + L.cabH * 0.52, L.cabZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider([tabletop, cabBody], { name: 'col_bench_base', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}