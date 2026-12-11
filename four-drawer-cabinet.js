// Asset: four_drawer_cabinet | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)
// 4-Drawer Artisan-Office Storage Cabinet with Prismatic Slides, Label Decals & Top Organizer

export const meta = {
    id: 'four_drawer_cabinet',
    name: 'Four Drawer Cabinet',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['cabinet', 'drawers', 'filing', 'office', 'furniture', 'storage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sage_brass', options: ['sage_brass', 'walnut_bronze', 'slate_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.58, min: 0.48, max: 0.76, step: 0.04 },
        hasTopOrganizer: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sage Studio Cabinet', values: { colorway: 'sage_brass', accentColor: '', widthSpan: 0.58, hasTopOrganizer: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Slate File', values: { colorway: 'slate_steel', accentColor: '', widthSpan: 0.48, hasTopOrganizer: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Walnut Open', values: { colorway: 'walnut_bronze', accentColor: '', widthSpan: 0.76, hasTopOrganizer: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Night Archive', values: { colorway: 'sage_brass', accentColor: '#FF9E2C', widthSpan: 0.62, hasTopOrganizer: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Lateral Chest', values: { colorway: 'walnut_bronze', accentColor: '#00E5FF', widthSpan: 0.72, hasTopOrganizer: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ergonomic_office_chair', 'modular_office_desk', 'desktop_monitor_stand', 'rolling_file_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sage_brass', 'walnut_bronze', 'slate_steel'], 'sage_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.48, 0.76, 0.58);
    const hasTopOrganizer = options.hasTopOrganizer !== undefined ? Boolean(options.hasTopOrganizer) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasTopOrganizer, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sage_brass: {
            body: '#5E7A6E', wood: '#9C6B3F', hardware: '#D4A24C',
            frame: '#343B44', leather: '#46544D', folderA: '#E2C285',
            folderB: '#C93B4B', folderC: '#2F6FD6', glow: '#FF9E2C'
        },
        walnut_bronze: {
            body: '#6E4726', wood: '#9C6B3F', hardware: '#C89646',
            frame: '#2B2F36', leather: '#3D4C44', folderA: '#FFF6E5',
            folderB: '#3B8C5A', folderC: '#C93B4B', glow: '#FFB84D'
        },
        slate_steel: {
            body: '#4A5260', wood: '#D8B98E', hardware: '#B8C4D0',
            frame: '#2A2F38', leather: '#333A46', folderA: '#8FD3F4',
            folderB: '#E2C285', folderC: '#C93B4B', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sage_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
    const legH = 0.14 * S;
    const plinthH = 0.044 * S;
    const topThick = 0.044 * S;
    const bodyH = 1.12 * S;
    const cabW = widthSpan * S;
    const cabD = 0.56 * S;
    const wallT = 0.036 * S;
    const backT = 0.034 * S;
    const lockBandH = 0.056 * S;
    const innerW = cabW - wallT * 2;
    const innerH = bodyH - wallT * 2 - lockBandH;
    const drawerGap = 0.012 * S;
    const slotH = (innerH - drawerGap * 3) / 4;

    const L = strictLayout({
        S, cabW, cabD, legH, plinthH, topThick, bodyH, wallT, backT, lockBandH,
        cabH: legH + plinthH + bodyH + topThick,
        innerW, innerH, drawerGap, slotH,
        drawerBoxW: innerW - 0.022 * S,
        drawerBoxH: slotH - 0.022 * S,
        drawerBoxD: cabD - backT - 0.036 * S,
        drawerFrontW: innerW - 0.006 * S,
        drawerFrontH: slotH - 0.004 * S,
        drawerFrontT: 0.024 * S,
        drawerStroke: 0.34 * S,
        rLegBot: 0.016 * S,
        rLegTop: 0.028 * S,
        rLock: 0.016 * S
    });

    const matBody = makeMat('mat_cab_body', 'primary_surface', {
        color: pal.body, roughness: 0.52, metalness: 0.06,
        microKind: roleProfile.primaryMicroKind || 'panel_lines', weathering: 'subtle'
    });
    const matWood = makeMat('mat_cab_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matHardware = makeMat('mat_cab_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFrame = makeMat('mat_cab_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82
    });
    const matLeather = makeMat('mat_cab_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.84, metalness: 0.02, microKind: 'leather'
    });
    const matFolderA = makeMat('mat_cab_folder_a', 'cloth_accent', { color: pal.folderA, roughness: 0.82, metalness: 0.02 });
    const matFolderB = makeMat('mat_cab_folder_b', 'cloth_accent', { color: pal.folderB, roughness: 0.82, metalness: 0.02 });
    const matFolderC = makeMat('mat_cab_folder_c', 'cloth_accent', { color: pal.folderC, roughness: 0.82, metalness: 0.02 });
    const matGlass = makeMat('mat_cab_glass', 'glass_clear', {
        color: '#E8F6FF', roughness: 0.12, metalness: 0.08,
        transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_cab_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const DRAWER_LABELS = ['01 FILES', '02 DOCS', '03 ARCHIVE', '04 SUPPLY'];
    const labelMats = DRAWER_LABELS.map((text, idx) => makeCanvasDecal(`mat_drawer_label_${idx + 1}`, (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3A414A';
        ctx.lineWidth = Math.max(3, Math.round(h * 0.06));
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#2B2F36';
        ctx.font = `bold ${Math.round(h * 0.46)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, w * 0.5, h * 0.54, w * 0.84);
    }, { width: 256, height: 96, roughness: 0.78, metalness: 0.02, transparent: false }));

    const specPlateMat = makeCanvasDecal('mat_cab_spec_plate', (ctx, w, h) => {
        ctx.fillStyle = '#2E333B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#B8C4D0';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OP3D-CAB-04', w * 0.5, h * 0.38, w * 0.82);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('MAX LOAD 45KG', w * 0.5, h * 0.70, w * 0.82);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.42, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sage_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cab_body) matByName.mat_cab_body.color.set(p.body);
        if (matByName.mat_cab_wood) matByName.mat_cab_wood.color.set(p.wood);
        if (matByName.mat_cab_hardware) matByName.mat_cab_hardware.color.set(p.hardware);
        if (matByName.mat_cab_frame) matByName.mat_cab_frame.color.set(p.frame);
        if (matByName.mat_cab_leather) matByName.mat_cab_leather.color.set(p.leather);
        if (matByName.mat_cab_folder_a) matByName.mat_cab_folder_a.color.set(p.folderA);
        if (matByName.mat_cab_folder_b) matByName.mat_cab_folder_b.color.set(p.folderB);
        if (matByName.mat_cab_folder_c) matByName.mat_cab_folder_c.color.set(p.folderC);
        if (matByName.mat_cab_glow) {
            matByName.mat_cab_glow.color.set(g);
            setDayEmissive(matByName.mat_cab_glow, g, 0.20);
            setNightEmissive(matByName.mat_cab_glow, g, 1.55);
        }
    });

    // Primary Carcase, Plinth & Crown Top
    const bodyBaseY = L.legH + L.plinthH;
    const bodyCenterY = bodyBaseY + L.bodyH * 0.5;
    const carcase = markNamedPart(makeMesh(
        'cabinet_carcase',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.cabW, L.bodyH, L.cabD, L.wallT, L.cabD - L.backT, 0.012 * S, { upAxis: '+z' })),
        matBody
    ));
    carcase.position.set(0, bodyCenterY, 0);
    animGroup.add(carcase);

    const plinth = markNamedPart(makeMesh(
        'cabinet_plinth',
        makeRoundedBox(L.cabW + 0.018 * S, L.plinthH, L.cabD + 0.018 * S, 0.010 * S, 2, smooth),
        matFrame
    ));
    plinth.position.set(0, L.legH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const topSlab = markNamedPart(makeMesh(
        'cabinet_top_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.032 * S, L.topThick, L.cabD + 0.032 * S, 0.014 * S, 2, smooth)),
        matWood
    ));
    topSlab.position.set(0, bodyBaseY + L.bodyH + L.topThick * 0.5, 0);
    animGroup.add(topSlab);

    // Upper Lock Band & Cylinder
    const lockBandY = bodyBaseY + L.bodyH - L.wallT - L.lockBandH * 0.5;
    const lockBand = makeMesh(
        'cabinet_lock_band',
        makeRoundedBox(L.innerW + 0.008 * S, L.lockBandH, 0.030 * S, 0.006 * S, 1, 2.5),
        matBody
    );
    lockBand.position.set(0, lockBandY, L.cabD * 0.5 - 0.018 * S);
    animGroup.add(lockBand);

    const lockX = L.innerW * 0.36;
    const lockBezelGeo = makeLatheProfile([[0, 0], [L.rLock * 1.25, 0], [L.rLock * 1.25, 0.010 * S], [L.rLock * 0.92, 0.016 * S], [0, 0.016 * S]], lodSeg(12, 8));
    const lockBezel = markNamedPart(makeMesh('cabinet_lock_bezel', lockBezelGeo, matHardware));
    lockBezel.rotation.x = Math.PI * 0.5;
    lockBezel.position.set(lockX, lockBandY, L.cabD * 0.5 - 0.004 * S);
    const lockKeyway = makeMesh('cabinet_lock_keyway', makeRoundedBox(0.004 * S, 0.014 * S, 0.006 * S, 0.001 * S, 1, 2.4), matFrame);
    lockKeyway.position.set(lockX, lockBandY, L.cabD * 0.5 + 0.012 * S);
    const lockLed = makeMesh('cabinet_lock_led', new THREE.SphereGeometry(0.006 * S, 8, 6), matGlow, false);
    lockLed.position.set(lockX - 0.034 * S, lockBandY, L.cabD * 0.5 - 0.001 * S);
    animGroup.add(lockBezel, lockKeyway, lockLed);
    lockBezelGeo.dispose();

    // Recessed Decorative Side Panels (+X / -X)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = makeMesh(
            `cabinet_side_panel_${tag}`,
            makeRecessedPanel(0.018 * S, L.bodyH - 0.14 * S, L.cabD - 0.12 * S, 0.026 * S, 0.010 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matBody
        );
        sidePanel.position.set(sgn * (L.cabW * 0.5 + 0.007 * S), bodyCenterY, 0);
        animGroup.add(sidePanel);
    }

    // Back 3/4 Detail: Recessed Rear Panel, Ventilation Louvers, Anti-Tip Bracket & Spec Plate
    const rearPanel = markNamedPart(makeMesh(
        'cabinet_rear_panel',
        makeRecessedPanel(L.cabW - 0.10 * S, L.bodyH - 0.12 * S, 0.020 * S, 0.028 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' }),
        matBody
    ));
    rearPanel.position.set(0, bodyCenterY, -L.cabD * 0.5 - 0.008 * S);
    animGroup.add(rearPanel);

    const louverW = L.cabW * 0.54;
    for (let k = 0; k < 3; k++) {
        const slat = makeMesh(`cabinet_rear_louver_${k + 1}`, makeRoundedBox(louverW, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.4), matFrame);
        slat.position.set(0, bodyBaseY + L.bodyH - 0.18 * S - k * 0.032 * S, -L.cabD * 0.5 - 0.014 * S);
        slat.rotation.x = 0.28;
        animGroup.add(slat);
    }

    const wallBracket = makeMesh('cabinet_antitip_bracket', makeRoundedBox(0.08 * S, 0.036 * S, 0.024 * S, 0.005 * S, 1, 2.5), matHardware);
    wallBracket.position.set(0, bodyBaseY + L.bodyH - 0.032 * S, -L.cabD * 0.5 - 0.012 * S);
    const cableClip = makeMesh('cabinet_rear_cable_clip', makeRoundedBox(0.09 * S, 0.024 * S, 0.028 * S, 0.006 * S, 1, 2.5), matFrame);
    cableClip.position.set(0, bodyBaseY + 0.12 * S, -L.cabD * 0.5 - 0.016 * S);
    const specHost = makeMesh('cabinet_spec_plate', makeRoundedBox(0.14 * S, 0.072 * S, 0.010 * S, 0.003 * S, 1, 2.5), matFrame);
    specHost.position.set(0, bodyBaseY + 0.24 * S, -L.cabD * 0.5 - 0.014 * S);
    animGroup.add(wallBracket, cableClip, specHost);
    mountSurfaceDecal('cabinet_spec_decal', specHost, specPlateMat, [0.126 * S, 0.062 * S], { face: '-z', surfaceOffset: 0.0045 });

    // 4 Turned Legs with Brass Ferrules & Stretchers (Embedded into Plinth)
    const legGeo = makeLatheProfile([
        [0, 0], [L.rLegBot, 0], [L.rLegBot * 1.12, 0.035 * S],
        [L.rLegTop, L.legH + 0.018 * S], [0, L.legH + 0.018 * S]
    ], lodSeg(12, 8));
    const ferruleGeo = makeLatheProfile([
        [0, 0], [L.rLegBot * 1.08, 0], [L.rLegBot * 1.24, 0.044 * S], [0, 0.044 * S]
    ], lodSeg(12, 8));

    const legX = L.cabW * 0.5 - 0.062 * S;
    const legZ = L.cabD * 0.5 - 0.062 * S;
    const legNodes = [];
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`cabinet_leg_${tag}`, legGeo, matWood));
            leg.position.set(sx * legX, 0, sz * legZ);
            const fer = makeMesh(`cabinet_ferrule_${tag}`, ferruleGeo, matHardware);
            fer.position.set(sx * legX, 0, sz * legZ);
            animGroup.add(leg, fer);
            legNodes.push(leg);
        }
        makeStrutBetween(`cabinet_stretcher_side_${sx > 0 ? 'l' : 'r'}`, [sx * legX, 0.065 * S, -legZ], [sx * legX, 0.065 * S, legZ], 0.011 * S, matFrame, { parent: animGroup, embed: 0.012 * S });
    }
    makeStrutBetween('cabinet_stretcher_front', [-legX, 0.065 * S, legZ], [legX, 0.065 * S, legZ], 0.011 * S, matFrame, { parent: animGroup, embed: 0.012 * S });
    makeStrutBetween('cabinet_stretcher_back', [-legX, 0.065 * S, -legZ], [legX, 0.065 * S, -legZ], 0.011 * S, matFrame, { parent: animGroup, embed: 0.012 * S });
    legGeo.dispose();
    ferruleGeo.dispose();

    // 4 Articulated Prismatic-Slide Drawers (Top = 1 to Bottom = 4)
    const slideMultipliers = [1.0, 0.45, 0.15, 0.0];
    const folderMats = [matFolderA, matFolderB, matFolderC];
    const drawerOffsets = [];
    const drawerFrontZ = L.cabD * 0.5 - 0.008 * S;
    const handlePostGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.022 * S, 8);
    handlePostGeo.rotateX(Math.PI * 0.5);

    for (let i = 0; i < 4; i++) {
        const idx = i + 1;
        const slotTopY = bodyBaseY + L.bodyH - L.wallT - L.lockBandH - i * (L.slotH + L.drawerGap);
        const drawerY = slotTopY - L.slotH * 0.5;

        // Interior Horizontal Divider & Side Slide Tracks
        if (i < 3) {
            const divRail = makeMesh(`cabinet_divider_${idx}`, makeRoundedBox(L.innerW + 0.008 * S, 0.010 * S, 0.044 * S, 0.002 * S, 1, 2.4), matFrame);
            divRail.position.set(0, slotTopY - L.slotH - L.drawerGap * 0.5, L.cabD * 0.5 - 0.032 * S);
            animGroup.add(divRail);
        }
        for (const sgn of [-1, 1]) {
            const track = makeMesh(`cabinet_slide_track_${idx}_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.010 * S, 0.018 * S, L.drawerBoxD, 0.002 * S, 1, 2.4), matHardware);
            track.position.set(sgn * (L.innerW * 0.5 - 0.006 * S), drawerY - L.drawerBoxH * 0.18, -0.012 * S);
            animGroup.add(track);
        }

        const slideRatio = openAmount * slideMultipliers[i];
        const dPivot = markNamedPart(mountPivotAtLocal(`drawer_${idx}_pivot`, animGroup, [0, drawerY, drawerFrontZ], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: slideRatio
        }));
        const dOff = makeOffsetGroup(dPivot, `drawer_${idx}_offset`, { pos: [0, 0, slideRatio * L.drawerStroke] });
        drawerOffsets.push(dOff);

        const dBox = markNamedPart(makeMesh(
            `drawer_${idx}_box`,
            makeRecessedPanel(L.drawerBoxW, L.drawerBoxH, L.drawerBoxD, 0.016 * S, L.drawerBoxH * 0.78, 0.004 * S, { upAxis: '+y' }),
            matWood
        ));
        dBox.position.set(0, -0.004 * S, -L.drawerBoxD * 0.5 - 0.006 * S);

        const dFront = markNamedPart(makeMesh(
            `drawer_${idx}_front`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.drawerFrontW, L.drawerFrontH, L.drawerFrontT, 0.010 * S, 2, smooth)),
            matBody
        ));
        dFront.position.set(0, 0, 0.006 * S);

        // Chunky Brass/Steel Bar Pull Handle
        const handleW = Math.min(0.16 * S, L.drawerFrontW * 0.36);
        const handleY = -L.drawerFrontH * 0.14;
        const handleBar = makeMesh(`drawer_${idx}_handle`, bakeConvexEdgeHighlight(makeRoundedBox(handleW, 0.018 * S, 0.016 * S, 0.006 * S, 1, 2.5)), matHardware);
        handleBar.position.set(0, handleY, L.drawerFrontT * 0.5 + 0.022 * S);
        const postL = makeMesh(`drawer_${idx}_handle_post_l`, handlePostGeo, matHardware);
        postL.position.set(handleW * 0.36, handleY, L.drawerFrontT * 0.5 + 0.010 * S);
        const postR = makeMesh(`drawer_${idx}_handle_post_r`, handlePostGeo, matHardware);
        postR.position.set(-handleW * 0.36, handleY, L.drawerFrontT * 0.5 + 0.010 * S);

        // Framed Label Holder + 256px Decal
        const labelW = Math.min(0.13 * S, L.drawerFrontW * 0.30);
        const labelH = 0.044 * S;
        const labelY = L.drawerFrontH * 0.22;
        const labelFrame = makeMesh(`drawer_${idx}_label_frame`, makeRoundedBox(labelW, labelH, 0.010 * S, 0.003 * S, 1, 2.5), matHardware);
        labelFrame.position.set(0, labelY, L.drawerFrontT * 0.5 + 0.006 * S);
        dOff.add(dBox, dFront, handleBar, postL, postR, labelFrame);
        mountSurfaceDecal(`drawer_${idx}_label_decal`, labelFrame, labelMats[i], [labelW * 0.84, labelH * 0.72], { face: '+z', surfaceOffset: 0.0045 });

        // Interior Hanging Folders inside Top 2 Drawers
        if (i < 2) {
            const folderW = L.drawerBoxW - 0.048 * S;
            const folderH = L.drawerBoxH * 0.72;
            for (let f = 0; f < 3; f++) {
                const fz = -0.09 * S - f * 0.11 * S;
                const folder = makeMesh(`drawer_${idx}_folder_${f + 1}`, makeRoundedBox(folderW, folderH, 0.016 * S, 0.004 * S, 1, 2.4), folderMats[(i + f) % 3]);
                folder.position.set(0, -0.004 * S, fz);
                folder.rotation.x = (rand() - 0.5) * 0.07;
                const tab = makeMesh(`drawer_${idx}_folder_tab_${f + 1}`, makeRoundedBox(0.08 * S, 0.022 * S, 0.012 * S, 0.003 * S, 1, 2.4), folderMats[(i + f) % 3]);
                tab.position.set((f - 1) * folderW * 0.28, folderH * 0.5 + 0.006 * S, fz);
                dOff.add(folder, tab);
            }
        }
    }
    handlePostGeo.dispose();

    // Optional Top Organizer (Asymmetric Book Stack + Valet Tray + Frosted Night Accent Lamp)
    if (hasTopOrganizer) {
        const topY = L.cabH;
        const trayW = L.cabW * 0.42;
        const trayD = L.cabD * 0.46;
        const trayX = L.cabW * 0.22;
        const trayZ = -L.cabD * 0.08;
        const tray = markNamedPart(makeMesh('cabinet_top_tray', makeRecessedPanel(trayW, 0.028 * S, trayD, 0.014 * S, 0.018 * S, 0.005 * S, { upAxis: '+y' }), matLeather));
        tray.position.set(trayX, topY + 0.011 * S, trayZ);
        animGroup.add(tray);

        const lampX = trayX + 0.01 * S;
        const lampZ = trayZ - 0.02 * S;
        const lampBaseGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.052 * S, 0.020 * S], [0.022 * S, 0.032 * S], [0, 0.032 * S]], lodSeg(14, 10));
        const lampBase = markNamedPart(makeMesh('cabinet_lamp_base', lampBaseGeo, matHardware));
        lampBase.position.set(lampX, topY + 0.008 * S, lampZ);
        const lampStem = makeMesh('cabinet_lamp_stem', new THREE.CylinderGeometry(0.010 * S, 0.012 * S, 0.11 * S, 8), matHardware);
        lampStem.position.set(lampX, topY + 0.085 * S, lampZ);
        const lampBulb = makeMesh('cabinet_lamp_bulb', new THREE.SphereGeometry(0.028 * S, 10, 8), matGlow, false);
        lampBulb.position.set(lampX, topY + 0.155 * S, lampZ);
        const lampDome = makeMesh('cabinet_lamp_dome', new THREE.SphereGeometry(0.068 * S, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.68), matGlass, false);
        lampDome.position.set(lampX, topY + 0.152 * S, lampZ);
        animGroup.add(lampBase, lampStem, lampBulb, lampDome);
        lampBaseGeo.dispose();

        const bookX = -L.cabW * 0.24;
        const bookZ = -L.cabD * 0.06;
        const bookSpecs = [
            { dx: -0.044 * S, w: 0.032 * S, h: 0.20 * S, d: 0.16 * S, rz: 0.03, mat: matFolderB },
            { dx: -0.008 * S, w: 0.028 * S, h: 0.18 * S, d: 0.15 * S, rz: 0.01, mat: matFolderC },
            { dx: 0.028 * S, w: 0.030 * S, h: 0.21 * S, d: 0.16 * S, rz: -0.04, mat: matFolderA }
        ];
        for (let b = 0; b < bookSpecs.length; b++) {
            const bs = bookSpecs[b];
            const book = makeMesh(`cabinet_top_book_${b + 1}`, makeRoundedBox(bs.w, bs.h, bs.d, 0.005 * S, 1, 2.5), bs.mat);
            book.position.set(bookX + bs.dx, topY + bs.h * 0.5 - 0.003 * S, bookZ);
            book.rotation.z = bs.rz;
            animGroup.add(book);
        }
        const bookend = makeMesh('cabinet_bookend', makeRoundedBox(0.016 * S, 0.14 * S, 0.12 * S, 0.004 * S, 1, 2.5), matHardware);
        bookend.position.set(bookX + 0.056 * S, topY + 0.068 * S, bookZ);
        animGroup.add(bookend);
    }

    // Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.cabH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.cabH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOffsets[0], [0, -L.drawerBoxH * 0.20, -L.drawerBoxD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', drawerOffsets[1], [0, -L.drawerBoxH * 0.20, -L.drawerBoxD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([carcase, topSlab, plinth, ...legNodes], { name: 'col_cabinet_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOffsets[0], { name: 'col_drawer_top', type: 'box', parentNode: drawerOffsets[0], layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}