// Asset: lab_reagent_shelf | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical laboratory reagent shelving tower with openable safety cabinet, sliding prep drawer, and glassware.
export const meta = {
    id: 'lab_reagent_shelf',
    name: 'Laboratory Reagent Shelf',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_doors', 'openable_drawer', 'surface_placement'],
    sceneTags: ['laboratory', 'reagent', 'shelf', 'chemistry', 'hospital_clinic', 'cabinet', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_white', options: ['clinical_white', 'cobalt_lab', 'industrial_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.20, min: 0.95, max: 1.45, step: 0.10 },
        shelfTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Reagent Tower', values: { colorway: 'clinical_white', accentColor: '', widthSpan: 1.20, shelfTiers: 3, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bench Rack', values: { colorway: 'cobalt_lab', accentColor: '', widthSpan: 0.95, shelfTiers: 2, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Full Bio-Chem Wall', values: { colorway: 'industrial_slate', accentColor: '', widthSpan: 1.45, shelfTiers: 4, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Shift Lab', values: { colorway: 'clinical_white', accentColor: '#00E5FF', widthSpan: 1.20, shelfTiers: 3, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Top Prep Shelf', values: { colorway: 'cobalt_lab', accentColor: '#FF9E2C', widthSpan: 1.35, shelfTiers: 2, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['lab_centrifuge_bench', 'clinical_fume_hood', 'medical_supply_cart', 'bio_sample_freezer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_white', 'cobalt_lab', 'industrial_slate'], 'clinical_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.95, 1.45, 1.20);
    const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, shelfTiers, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_white: { body: '#E8EEF3', epoxy: '#2E343D', frame: '#3D4652', steel: '#BCC8D4', glow: '#00E5FF', accent: '#2F6FD6', amber: '#D97B29', magenta: '#D63864', emerald: '#2FA36B' },
        cobalt_lab: { body: '#D9E4F0', epoxy: '#252D38', frame: '#294978', steel: '#C2CDD8', glow: '#38E8FF', accent: '#E07A2E', amber: '#D4882A', magenta: '#C93B4B', emerald: '#3B8C5A' },
        industrial_slate: { body: '#636D7A', epoxy: '#262A30', frame: '#343A42', steel: '#B8C4D0', glow: '#FF9E2C', accent: '#D4A24C', amber: '#CC6E22', magenta: '#D4426C', emerald: '#3EA874' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasCanopy = shelfTiers >= 3;
    const L = strictLayout({
        S,
        shelfW: widthSpan * S,
        shelfD: 0.48 * S,
        plinthH: 0.08 * S,
        cabH: 0.56 * S,
        drawerH: 0.13 * S,
        topThick: 0.05 * S,
        worktopY: 0.82 * S,
        wallT: 0.036 * S,
        upperD: 0.34 * S,
        upperH: (shelfTiers === 2 ? 0.68 : shelfTiers === 3 ? 1.02 : 1.24) * S,
        canopyH: hasCanopy ? 0.09 * S : 0.03 * S,
        totalH: (0.82 + (shelfTiers === 2 ? 0.68 : shelfTiers === 3 ? 1.02 : 1.24) + (hasCanopy ? 0.09 : 0.03)) * S,
        drawerStroke: 0.28 * S,
        drawerD: 0.40 * S,
        shelfTiers,
        hasCanopy: hasCanopy ? 1 : 0,
        smooth: roleProfile.smoothness || 2.5
    });

    const matBody = makeMat('mat_shelf_body', 'primary_surface', { color: pal.body, roughness: 0.42, metalness: 0.05 });
    const matEpoxy = makeMat('mat_epoxy_top', 'stone_mineral', { color: pal.epoxy, roughness: 0.84, metalness: 0.04 });
    const matFrame = makeMat('mat_dark_frame', 'secondary_trim', { color: pal.frame, roughness: 0.68, metalness: 0.12, microKind: 'rubber' });
    const matSteel = makeMat('mat_steel_trim', 'metal_hardware', { color: pal.steel, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matAccent = makeMat('mat_lab_accent', 'secondary_trim', { color: pal.accent, roughness: 0.44, metalness: 0.08 });
    const matGlass = makeMat('mat_glass_bottle', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matAmber = makeMat('mat_reagent_amber', 'primary_surface', { color: pal.amber, roughness: 0.15, metalness: 0.06 });
    const matMagenta = makeMat('mat_reagent_magenta', 'cloth_accent', { color: pal.magenta, roughness: 0.16, metalness: 0.04 });
    const matEmerald = makeMat('mat_reagent_emerald', 'organic_skin', { color: pal.emerald, roughness: 0.16, metalness: 0.04 });
    const matGlow = makeMat('mat_led_strip', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalHeader = makeCanvasDecal('decal_header_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#1E2631';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#38E8FF';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#38E8FF';
        ctx.fillRect(20, 24, 14, h - 48);
        ctx.fillStyle = '#F2F7FA';
        ctx.font = 'bold 42px sans-serif';
        ctx.textBaseline = 'middle';
        ctx.fillText('LAB REAGENTS', 52, h * 0.38, w - 72);
        ctx.fillStyle = '#9FB6C8';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('CHEM STORAGE · ZONE B2', 52, h * 0.72, w - 72);
    }, { width: 512, height: 128, roughness: 0.32, metalness: 0.12, transparent: false });

    const decalHazard = makeCanvasDecal('decal_hazard_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.save();
        ctx.translate(w * 0.5, h * 0.5);
        ctx.rotate(Math.PI * 0.25);
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(-74, -74, 148, 148);
        ctx.strokeStyle = '#D93829';
        ctx.lineWidth = 14;
        ctx.strokeRect(-74, -74, 148, 148);
        ctx.restore();
        ctx.fillStyle = '#1E242B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.44, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#D93829';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('GHS-05', w * 0.5, h * 0.72, 110);
    }, { width: 256, height: 256, roughness: 0.40, metalness: 0.04, transparent: true });

    const decalScreen = makeCanvasDecal('decal_telemetry_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0D1721';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('TEMP 20.4C', 24, 58, w - 48);
        ctx.fillStyle = '#4FFFB0';
        ctx.fillText('RH   42.0%', 24, 108, w - 48);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillText('VENT: OK', 24, 158, w - 48);
        for (let i = 0; i < 6; i++) {
            ctx.fillStyle = i < 4 ? '#00E5FF' : '#26394A';
            ctx.fillRect(24 + i * 34, 192, 26, 36);
        }
    }, {
        width: 256, height: 256, roughness: 0.14, metalness: 0.10, transparent: false,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.95 : 0.28,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.28,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shelf_body) matByName.mat_shelf_body.color.set(p.body);
        if (matByName.mat_epoxy_top) matByName.mat_epoxy_top.color.set(p.epoxy);
        if (matByName.mat_dark_frame) matByName.mat_dark_frame.color.set(p.frame);
        if (matByName.mat_steel_trim) matByName.mat_steel_trim.color.set(p.steel);
        if (matByName.mat_lab_accent) matByName.mat_lab_accent.color.set(p.accent);
        if (matByName.mat_led_strip) {
            matByName.mat_led_strip.color.set(g);
            setDayEmissive(matByName.mat_led_strip, g, 0.25);
            setNightEmissive(matByName.mat_led_strip, g, 1.45);
        }
        if (matByName.decal_telemetry_screen) {
            setDayEmissive(matByName.decal_telemetry_screen, g, 0.28);
            setNightEmissive(matByName.decal_telemetry_screen, g, 0.95);
        }
    });

    // 1. Base Plinth & Leveling Feet
    const plinth = markNamedPart(makeMesh('shelf_base_plinth', makeRoundedBox(L.shelfW - 0.06 * S, L.plinthH - 0.015 * S, L.shelfD - 0.06 * S, 0.010 * S, 2, L.smooth), matEpoxy));
    plinth.position.set(0, L.plinthH * 0.5 + 0.008 * S, -0.01 * S);
    animGroup.add(plinth);

    const footGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.028 * S, 0.018 * S], [0.016 * S, 0.032 * S], [0.016 * S, 0.050 * S], [0, 0.050 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`shelf_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSteel);
            foot.position.set(sx * (L.shelfW * 0.5 - 0.07 * S), 0, sz * (L.shelfD * 0.5 - 0.07 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // 2. Lower Chemical Safety Cabinet (Recessed Cavity + Interior Carboys)
    const cabCenterY = L.plinthH + L.cabH * 0.5;
    const cabCarcass = markNamedPart(makeMesh('cabinet_lower_carcass', makeRecessedPanel(L.shelfW, L.cabH, L.shelfD, L.wallT, L.shelfD - 0.05 * S, 0.010 * S, { upAxis: '+z' }), matBody));
    cabCarcass.position.set(0, cabCenterY, 0);
    animGroup.add(cabCarcass);

    const cabIntShelf = makeMesh('cabinet_interior_shelf', makeRoundedBox(L.shelfW - L.wallT * 2.1, 0.020 * S, L.shelfD - 0.12 * S, 0.005 * S, 1, L.smooth), matSteel);
    cabIntShelf.position.set(0, L.plinthH + L.cabH * 0.48, -0.02 * S);
    animGroup.add(cabIntShelf);

    const carboyGeo = makeLatheProfile([
        [0, 0], [0.075 * S, 0], [0.082 * S, 0.02 * S], [0.082 * S, 0.16 * S],
        [0.032 * S, 0.21 * S], [0.032 * S, 0.24 * S], [0, 0.24 * S]
    ], 12);
    const carboyCapGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.038 * S, 0.028 * S], [0, 0.028 * S]], 10);
    for (const [idx, cx] of [-0.22 * S, 0.22 * S].entries()) {
        const cb = makeMesh(`cabinet_carboy_${idx + 1}`, carboyGeo, idx === 0 ? matAmber : matAccent);
        cb.position.set(cx, L.plinthH + 0.036 * S, -0.02 * S);
        const cap = makeMesh(`cabinet_carboy_cap_${idx + 1}`, carboyCapGeo, matFrame);
        cap.position.set(cx, L.plinthH + 0.270 * S, -0.02 * S);
        animGroup.add(cb, cap);
    }
    carboyGeo.dispose();
    carboyCapGeo.dispose();

    // 3. Outward-Swinging Safety Cabinet Doors (Zeroed Pivots + Offset Groups)
    const cabInnerW = L.shelfW - L.wallT * 2;
    const doorW = cabInnerW * 0.5 - 0.006 * S;
    const doorH = L.cabH - 0.020 * S;
    const doorT = 0.028 * S;
    const doorHingeX = cabInnerW * 0.5;
    const cabFrontZ = L.shelfD * 0.5;

    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, cabCenterY, cabFrontZ], {
        role: 'cabinet_door_l', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [0, 110] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, openAmount * 1.35, 0] });
    const doorLPanel = markNamedPart(makeMesh('cabinet_door_l', bakeConvexEdgeHighlight(makeRecessedPanel(doorW, doorH, doorT, 0.026 * S, 0.009 * S, 0.005 * S, { upAxis: '+z' })), matBody));
    doorLPanel.position.set(-doorW * 0.5, 0, doorT * 0.5);
    doorLOff.add(doorLPanel);
    const doorLHandle = makeMesh('cabinet_handle_l', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.14 * S, 0.020 * S, 0.006 * S, 1, L.smooth)), matSteel);
    doorLHandle.position.set(-doorW + 0.045 * S, 0.04 * S, doorT + 0.022 * S);
    doorLOff.add(doorLHandle);
    for (const sy of [-0.048 * S, 0.048 * S]) {
        const post = makeMesh(`cabinet_handle_l_post_${sy > 0 ? 't' : 'b'}`, makeRoundedBox(0.014 * S, 0.014 * S, 0.024 * S, 0.003 * S, 1, 2.4), matSteel);
        post.position.set(-doorW + 0.045 * S, 0.04 * S + sy, doorT + 0.008 * S);
        doorLOff.add(post);
    }
    mountSurfaceDecal('decal_door_l_hazard', doorLPanel, decalHazard, [0.14 * S, 0.14 * S], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.02 * S], parent: doorLOff
    });

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-doorHingeX, cabCenterY, cabFrontZ], {
        role: 'cabinet_door_r', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, -openAmount * 1.35, 0] });
    const doorRPanel = markNamedPart(makeMesh('cabinet_door_r', bakeConvexEdgeHighlight(makeRecessedPanel(doorW, doorH, doorT, 0.026 * S, 0.009 * S, 0.005 * S, { upAxis: '+z' })), matBody));
    doorRPanel.position.set(doorW * 0.5, 0, doorT * 0.5);
    doorROff.add(doorRPanel);
    const doorRHandle = makeMesh('cabinet_handle_r', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.14 * S, 0.020 * S, 0.006 * S, 1, L.smooth)), matSteel);
    doorRHandle.position.set(doorW - 0.045 * S, 0.04 * S, doorT + 0.022 * S);
    doorROff.add(doorRHandle);
    for (const sy of [-0.048 * S, 0.048 * S]) {
        const post = makeMesh(`cabinet_handle_r_post_${sy > 0 ? 't' : 'b'}`, makeRoundedBox(0.014 * S, 0.014 * S, 0.024 * S, 0.003 * S, 1, 2.4), matSteel);
        post.position.set(doorW - 0.045 * S, 0.04 * S + sy, doorT + 0.008 * S);
        doorROff.add(post);
    }

    // 4. Drawer Housing & Sliding Sample Prep Drawer (Prismatic Slide)
    const drawerCenterY = L.plinthH + L.cabH + L.drawerH * 0.5;
    const drawerHousing = makeMesh('drawer_bay_housing', makeRecessedPanel(L.shelfW, L.drawerH, L.shelfD, L.wallT, L.shelfD - 0.04 * S, 0.008 * S, { upAxis: '+z' }), matBody);
    drawerHousing.position.set(0, drawerCenterY, 0);
    animGroup.add(drawerHousing);

    const drawerW = cabInnerW - 0.016 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_prep_pivot', animGroup, [0, drawerCenterY, cabFrontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_prep_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('drawer_prep_box', makeRecessedPanel(drawerW, L.drawerH - 0.018 * S, L.drawerD, 0.016 * S, (L.drawerH - 0.018 * S) * 0.75, 0.004 * S, { upAxis: '+y' }), matSteel));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('drawer_prep_front', bakeConvexEdgeHighlight(makeRoundedBox(drawerW + 0.012 * S, L.drawerH - 0.012 * S, 0.024 * S, 0.007 * S, 2, L.smooth)), matBody);
    drawerFront.position.set(0, 0, 0.012 * S);
    const drawerPull = makeMesh('drawer_prep_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.018 * S, 0.020 * S, 0.006 * S, 1, L.smooth)), matSteel);
    drawerPull.position.set(0, 0, 0.036 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    const vialGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.013 * S, 0.062 * S], [0, 0.062 * S]], 8);
    const vialMats = [matGlow, matMagenta, matEmerald, matAmber];
    for (let i = 0; i < 6; i++) {
        const vx = (-0.20 + i * 0.08) * S;
        const vial = makeMesh(`drawer_vial_${i + 1}`, vialGeo, vialMats[i % vialMats.length]);
        vial.position.set(vx, -0.026 * S, -0.14 * S);
        drawerOff.add(vial);
    }
    vialGeo.dispose();

    // 5. Chemical-Resistant Epoxy Worktop Deck
    const worktop = markNamedPart(makeMesh('shelf_epoxy_worktop', bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW + 0.03 * S, L.topThick, L.shelfD + 0.03 * S, 0.014 * S, 2, L.smooth)), matEpoxy));
    worktop.position.set(0, L.worktopY - L.topThick * 0.5, 0.008 * S);
    animGroup.add(worktop);

    // Mini Test-Tube Rack on Worktop (Asymmetric Lab Focal Accent)
    const rackX = -L.shelfW * 0.30;
    const rackZ = 0.06 * S;
    const rackBase = makeMesh('worktop_tube_rack_base', makeRoundedBox(0.18 * S, 0.014 * S, 0.065 * S, 0.004 * S, 1, L.smooth), matFrame);
    rackBase.position.set(rackX, L.worktopY + 0.007 * S, rackZ);
    const rackTop = makeMesh('worktop_tube_rack_top', makeRoundedBox(0.18 * S, 0.010 * S, 0.060 * S, 0.003 * S, 1, L.smooth), matSteel);
    rackTop.position.set(rackX, L.worktopY + 0.072 * S, rackZ);
    animGroup.add(rackBase, rackTop);
    for (const sx of [-1, 1]) {
        makeStrutBetween(`worktop_rack_post_${sx > 0 ? 'l' : 'r'}`, [rackX + sx * 0.076 * S, L.worktopY + 0.008 * S, rackZ], [rackX + sx * 0.076 * S, L.worktopY + 0.072 * S, rackZ], 0.005 * S, matSteel, { parent: animGroup, embed: 0.006 * S });
    }
    const tubeGeo = makeLatheProfile([[0, 0], [0.008 * S, 0.008 * S], [0.008 * S, 0.095 * S], [0, 0.095 * S]], 8);
    for (let t = 0; t < 4; t++) {
        const tx = rackX + (-0.048 + t * 0.032) * S;
        const tube = makeMesh(`worktop_test_tube_${t + 1}`, tubeGeo, vialMats[t % vialMats.length]);
        tube.position.set(tx, L.worktopY + 0.012 * S, rackZ);
        animGroup.add(tube);
    }
    tubeGeo.dispose();

    // 6. Upper Reagent Tower (Side Uprights, Back Panel, Rear Service Detail)
    const upperZ = -L.shelfD * 0.5 + L.upperD * 0.5;
    const upperCenterY = L.worktopY + L.upperH * 0.5;
    const uprightW = 0.044 * S;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const upright = markNamedPart(makeMesh(`tower_upright_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(uprightW, L.upperH + 0.016 * S, L.upperD, 0.010 * S, 2, L.smooth)), matBody));
        upright.position.set(sgn * (L.shelfW * 0.5 - uprightW * 0.5), upperCenterY - 0.008 * S, upperZ);
        animGroup.add(upright);

        const railTrack = makeMesh(`tower_slot_track_${tag}`, makeRoundedBox(0.010 * S, L.upperH - 0.08 * S, 0.036 * S, 0.003 * S, 1, 2.4), matSteel);
        railTrack.position.set(sgn * (L.shelfW * 0.5 - uprightW - 0.003 * S), upperCenterY, upperZ - 0.04 * S);
        animGroup.add(railTrack);
    }

    const backBoard = markNamedPart(makeMesh('tower_back_panel', makeRecessedPanel(L.shelfW - uprightW * 1.6, L.upperH, 0.038 * S, 0.030 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }), matBody));
    backBoard.position.set(0, upperCenterY, -L.shelfD * 0.5 + 0.024 * S);
    animGroup.add(backBoard);

    // Rear Service Panel, Louvered Vent & Vacuum Conduit (BACK 3/4 Polish)
    const rearServicePanel = markNamedPart(makeMesh('rear_service_panel', makeRecessedPanel(L.shelfW * 0.68, L.cabH * 0.78, 0.024 * S, 0.024 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }), matFrame));
    rearServicePanel.position.set(0, cabCenterY, -L.shelfD * 0.5 - 0.006 * S);
    animGroup.add(rearServicePanel);

    for (let v = 0; v < 4; v++) {
        const louver = makeMesh(`rear_vent_louver_${v + 1}`, makeRoundedBox(L.shelfW * 0.42, 0.014 * S, 0.018 * S, 0.003 * S, 1, 2.4), matSteel);
        louver.position.set(0, L.worktopY + 0.14 * S + v * 0.034 * S, -L.shelfD * 0.5 - 0.005 * S);
        louver.rotation.x = 0.25;
        animGroup.add(louver);
    }
    makeStrutBetween('rear_vacuum_conduit', [L.shelfW * 0.36, L.plinthH + 0.08 * S, -L.shelfD * 0.5 - 0.026 * S], [L.shelfW * 0.36, L.worktopY + L.upperH - 0.04 * S, -L.shelfD * 0.5 - 0.026 * S], 0.014 * S, matSteel, { parent: animGroup, embed: 0.010 * S });
    const rearJunctionBox = makeMesh('rear_power_box', makeRoundedBox(0.14 * S, 0.11 * S, 0.044 * S, 0.008 * S, 1, L.smooth), matFrame);
    rearJunctionBox.position.set(L.shelfW * 0.36, L.worktopY - 0.14 * S, -L.shelfD * 0.5 - 0.022 * S);
    animGroup.add(rearJunctionBox);

    // Telemetry Readout Box on Upper Right Upright
    const screenHousing = markNamedPart(makeMesh('lab_telemetry_module', makeRoundedBox(0.11 * S, 0.12 * S, 0.040 * S, 0.008 * S, 2, L.smooth), matFrame));
    screenHousing.position.set(-L.shelfW * 0.5 + uprightW + 0.056 * S, L.worktopY + L.upperH - 0.12 * S, upperZ + L.upperD * 0.5 - 0.024 * S);
    animGroup.add(screenHousing);
    mountSurfaceDecal('decal_lab_telemetry', screenHousing, decalScreen, [0.088 * S, 0.096 * S], {
        face: '+z', surfaceOffset: 0.0045, parent: animGroup
    });

    // 7. Reagent Shelf Tiers, Anti-Spill Guard Rails & Procedural Glassware
    const innerSpanW = L.shelfW - uprightW * 2;
    const tierStepY = (L.upperH - 0.12 * S) / L.shelfTiers;

    const bostonGlassGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.038 * S, 0.010 * S], [0.038 * S, 0.105 * S],
        [0.018 * S, 0.138 * S], [0.018 * S, 0.162 * S], [0, 0.162 * S]
    ], 12);
    const bostonLiqGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.032 * S, 0.078 * S], [0, 0.078 * S]
    ], 10);
    const flaskGlassGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.048 * S, 0.014 * S], [0.018 * S, 0.105 * S],
        [0.018 * S, 0.148 * S], [0.022 * S, 0.156 * S], [0, 0.156 * S]
    ], 12);
    const flaskLiqGeo = makeLatheProfile([
        [0, 0], [0.040 * S, 0], [0.042 * S, 0.012 * S], [0.026 * S, 0.062 * S], [0, 0.062 * S]
    ], 10);
    const bottleCapGeo = makeLatheProfile([[0, 0], [0.021 * S, 0], [0.021 * S, 0.022 * S], [0, 0.022 * S]], 10);

    const liquidPalette = [matAmber, matGlow, matMagenta, matEmerald, matAccent];
    const itemsPerTier = Math.max(4, Math.min(7, Math.floor(innerSpanW / (0.16 * S))));

    for (let tier = 0; tier < L.shelfTiers; tier++) {
        const sy = L.worktopY + 0.18 * S + tier * tierStepY;
        const deck = markNamedPart(makeMesh(`reagent_shelf_tier_${tier + 1}`, makeRoundedBox(innerSpanW + 0.012 * S, 0.024 * S, L.upperD - 0.04 * S, 0.006 * S, 2, L.smooth), matEpoxy));
        deck.position.set(0, sy, upperZ + 0.008 * S);
        animGroup.add(deck);

        const railZ = upperZ + L.upperD * 0.5 - 0.026 * S;
        makeStrutBetween(`shelf_guard_rail_${tier + 1}`, [-innerSpanW * 0.5, sy + 0.044 * S, railZ], [innerSpanW * 0.5, sy + 0.044 * S, railZ], 0.006 * S, matSteel, { parent: animGroup, embed: 0.010 * S });
        for (const sx of [-1, 1]) {
            makeStrutBetween(`shelf_guard_post_${tier + 1}_${sx > 0 ? 'l' : 'r'}`, [sx * (innerSpanW * 0.44), sy + 0.008 * S, railZ], [sx * (innerSpanW * 0.44), sy + 0.046 * S, railZ], 0.005 * S, matSteel, { parent: animGroup, embed: 0.006 * S });
        }

        const usableW = innerSpanW - 0.16 * S;
        for (let b = 0; b < itemsPerTier; b++) {
            const frac = itemsPerTier === 1 ? 0.5 : b / (itemsPerTier - 1);
            const bx = -usableW * 0.5 + frac * usableW + (rand() - 0.5) * 0.018 * S;
            const bz = upperZ + (rand() - 0.5) * 0.055 * S;
            const isFlask = (tier + b) % 2 === 1;
            const liqMat = liquidPalette[(tier * 3 + b) % liquidPalette.length];

            const liq = makeMesh(`reagent_liq_t${tier + 1}_${b + 1}`, isFlask ? flaskLiqGeo : bostonLiqGeo, liqMat);
            liq.position.set(bx, sy + 0.014 * S, bz);
            const glass = makeMesh(`reagent_vessel_t${tier + 1}_${b + 1}`, isFlask ? flaskGlassGeo : bostonGlassGeo, matGlass, false);
            glass.position.set(bx, sy + 0.011 * S, bz);
            animGroup.add(liq, glass);

            if (!isFlask) {
                const cap = makeMesh(`reagent_cap_t${tier + 1}_${b + 1}`, bottleCapGeo, matFrame);
                cap.position.set(bx, sy + 0.168 * S, bz);
                animGroup.add(cap);
            }
        }
    }
    bostonGlassGeo.dispose();
    bostonLiqGeo.dispose();
    flaskGlassGeo.dispose();
    flaskLiqGeo.dispose();
    bottleCapGeo.dispose();

    // 8. Top Canopy Crown, Under-Shelf LED Task Light & Fume Vent Canister
    const canopyY = L.worktopY + L.upperH + L.canopyH * 0.5;
    const canopy = markNamedPart(makeMesh('tower_top_canopy', bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW + 0.02 * S, L.canopyH, L.upperD + 0.04 * S, 0.012 * S, 2, L.smooth)), matBody));
    canopy.position.set(0, canopyY, upperZ + 0.014 * S);
    animGroup.add(canopy);

    const ledBar = markNamedPart(makeMesh('canopy_task_led', makeRoundedBox(innerSpanW * 0.78, 0.014 * S, 0.026 * S, 0.004 * S, 1, 2.4), matGlow, false));
    ledBar.position.set(0, L.worktopY + L.upperH - 0.005 * S, upperZ + L.upperD * 0.5 - 0.04 * S);
    animGroup.add(ledBar);

    if (L.hasCanopy) {
        const plaqueFrame = makeMesh('header_plaque_frame', makeRoundedBox(0.42 * S, 0.068 * S, 0.014 * S, 0.004 * S, 1, 2.4), matFrame);
        mountOnBounds(plaqueFrame, canopy, '+z', 0.002 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('decal_header_sign', plaqueFrame, decalHeader, [0.39 * S, 0.056 * S], {
            face: '+z', surfaceOffset: 0.0045, parent: animGroup
        });

        const ventGeo = makeLatheProfile([[0, 0], [0.088 * S, 0], [0.092 * S, 0.02 * S], [0.086 * S, 0.09 * S], [0.065 * S, 0.11 * S], [0, 0.11 * S]], 14);
        const ventCanister = markNamedPart(makeMesh('top_hepa_vent_unit', ventGeo, matSteel));
        ventCanister.position.set(L.shelfW * 0.28, L.totalH - 0.008 * S, upperZ);
        const beaconRing = makeMesh('top_vent_status_ring', makeLatheProfile([[0.062 * S, 0], [0.072 * S, 0], [0.072 * S, 0.014 * S], [0.062 * S, 0.014 * S]], 14), matGlow, false);
        beaconRing.position.set(L.shelfW * 0.28, L.totalH + 0.082 * S, upperZ);
        animGroup.add(ventCanister, beaconRing);
        ventGeo.dispose();
    }

    // 9. Sockets & Analytical Physics Collider
    addSocket('tabletop_center', animGroup, [0, L.worktopY, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.plinthH + 0.04 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.totalH, upperZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_reagent_shelf_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}