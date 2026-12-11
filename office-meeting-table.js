// Asset: office_meeting_table | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Executive boat-shaped conference table with hinged tabletop power/media hub,
// sliding under-table AV service tray, splayed A-frame legs, and meeting tech props.

export const meta = {
    id: 'office_meeting_table',
    name: 'Executive Office Meeting Table',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['conference_table', 'openable_media_hub', 'openable_drawer', 'surface_placement', 'cable_management'],
    sceneTags: ['meeting_table', 'conference', 'office', 'furniture', 'workstation', 'tech', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_aluminum', options: ['walnut_aluminum', 'nordic_oak', 'obsidian_tech'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tableLength: { type: 'number', group: 'proportion', default: 2.40, min: 1.80, max: 3.00, step: 0.20 },
        hasConferencePod: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Boardroom', values: { colorway: 'walnut_aluminum', accentColor: '', tableLength: 2.40, hasConferencePod: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Huddle Table', values: { colorway: 'nordic_oak', accentColor: '', tableLength: 1.80, hasConferencePod: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Open Conference', values: { colorway: 'obsidian_tech', accentColor: '', tableLength: 3.00, hasConferencePod: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Night Briefing', values: { colorway: 'obsidian_tech', accentColor: '#00E5FF', tableLength: 2.60, hasConferencePod: true, openAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Nordic Table', values: { colorway: 'nordic_oak', accentColor: '#FF9E2C', tableLength: 2.20, hasConferencePod: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ergonomic_office_chair', 'conference_display_stand', 'office_credenza_cabinet', 'smart_whiteboard_easel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_aluminum', 'nordic_oak', 'obsidian_tech'], 'walnut_aluminum');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableLength = clamp(options.tableLength, 1.80, 3.00, 2.40);
    const hasConferencePod = options.hasConferencePod !== undefined ? Boolean(options.hasConferencePod) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tableLength, hasConferencePod, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_aluminum: {
            wood: '#825532', frame: '#343A44', trim: '#C4CDD8',
            leather: '#43352B', felt: '#56616E', rubber: '#282C33',
            paper: '#F7F2E8', glow: '#00E5FF'
        },
        nordic_oak: {
            wood: '#D6B68B', frame: '#4A5260', trim: '#D4A24C',
            leather: '#5D4735', felt: '#7E8A96', rubber: '#333840',
            paper: '#FAF6EE', glow: '#FF9E2C'
        },
        obsidian_tech: {
            wood: '#3A404B', frame: '#22262E', trim: '#B8C4D0',
            leather: '#2C313A', felt: '#3D4654', rubber: '#1C2026',
            paper: '#EEF3F8', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_aluminum;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tableW: tableLength * S,
        tableD: 1.12 * S,
        tableEndD: 0.94 * S,
        tableH: 0.75 * S,
        topThick: 0.048 * S,
        underApronH: 0.042 * S,
        underY: (0.75 - 0.048 - 0.021) * S,
        legX: tableLength * 0.355 * S,
        legFootH: 0.036 * S,
        legTopZ: 0.25 * S,
        legFootZ: 0.39 * S,
        beamZ: 0.17 * S,
        hubW: 0.48 * S,
        hubD: 0.18 * S,
        hubH: 0.056 * S,
        trayW: 0.42 * S,
        trayH: 0.068 * S,
        trayD: 0.30 * S,
        trayStroke: 0.22 * S,
        spineW: 0.28 * S,
        spineD: 0.16 * S,
        rGlide: 0.024 * S,
        rSpeaker: 0.088 * S,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.65, 2.55)
    });

    const matWood = makeMat('mat_table_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
    });
    const matFrame = makeMat('mat_table_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matTrim = makeMat('mat_table_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matLeather = makeMat('mat_table_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.80, metalness: 0.02, microKind: 'leather'
    });
    const matFelt = makeMat('mat_table_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matRubber = makeMat('mat_table_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matPaper = makeMat('mat_table_paper', 'primary_surface', {
        color: pal.paper, roughness: 0.84, metalness: 0.0
    });
    const matGlow = makeMat('mat_table_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matHubDecal = makeCanvasDecal('mat_hub_panel_decal', (ctx, w, h) => {
        ctx.fillStyle = '#232830';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5B6778';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#E6EEF8';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('MEDIA HUB · AC / USB-C / HDMI', w * 0.5, 38, w - 32);
        ctx.fillStyle = '#151920';
        for (let i = 0; i < 4; i++) {
            ctx.fillRect(26 + i * 56, 54, 42, 46);
            ctx.strokeStyle = '#7A889B';
            ctx.lineWidth = 2;
            ctx.strokeRect(26 + i * 56, 54, 42, 46);
        }
        ctx.fillStyle = '#00E5FF';
        ctx.fillRect(26, 108, w - 52, 6);
    }, { width: 256, height: 128, roughness: 0.35, metalness: 0.15, transparent: false });

    const matSpeakerDial = makeCanvasDecal('mat_speaker_dial_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx.fillStyle = '#1F242C';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#6C7A8E';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#D6E2F0';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('MIC', cx, cy + 9, r * 1.1);
        const dots = [[0, -0.58], [0, 0.58], [-0.58, 0], [0.58, 0]];
        ctx.fillStyle = '#00E5FF';
        for (const [dx, dy] of dots) {
            ctx.beginPath();
            ctx.arc(cx + dx * r, cy + dy * r, 7, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { width: 256, height: 256, roughness: 0.25, metalness: 0.2, clipCircle: true });

    const matTabletScreen = makeCanvasDecal('mat_tablet_screen_decal', (ctx, w, h) => {
        ctx.fillStyle = '#141B26';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E2A3B';
        ctx.fillRect(14, 14, w - 28, 54);
        ctx.fillStyle = '#00E5FF';
        ctx.fillRect(14, 14, 10, 54);
        ctx.fillStyle = '#F0F6FC';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('BOARDROOM A · SYNC', 36, 49, w - 64);
        ctx.fillStyle = '#8FA4BC';
        ctx.font = '18px sans-serif';
        ctx.fillText('10:30 - 11:30 · Q4 ROADMAP', 24, 104, w - 48);
        ctx.fillStyle = '#243447';
        ctx.fillRect(22, 126, w * 0.44, 72);
        ctx.fillRect(w * 0.52, 126, w * 0.42, 72);
        ctx.fillStyle = '#4ADE80';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('CALL ACTIVE', 34, 168, w * 0.38);
        ctx.fillStyle = '#38BDF8';
        ctx.fillText('SHARE HDMI', w * 0.55, 168, w * 0.36);
    }, {
        width: 512, height: 256, roughness: 0.14, metalness: 0.08, transparent: false,
        dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.22,
        nightEmissive: '#38BDF8', nightEmissiveIntensity: 0.95
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_aluminum;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_table_wood) matByName.mat_table_wood.color.set(p.wood);
        if (matByName.mat_table_frame) matByName.mat_table_frame.color.set(p.frame);
        if (matByName.mat_table_trim) matByName.mat_table_trim.color.set(p.trim);
        if (matByName.mat_table_leather) matByName.mat_table_leather.color.set(p.leather);
        if (matByName.mat_table_felt) matByName.mat_table_felt.color.set(p.felt);
        if (matByName.mat_table_rubber) matByName.mat_table_rubber.color.set(p.rubber);
        if (matByName.mat_table_paper) matByName.mat_table_paper.color.set(p.paper);
        if (matByName.mat_table_glow) {
            matByName.mat_table_glow.color.set(g);
            setDayEmissive(matByName.mat_table_glow, g, 0.22);
            setNightEmissive(matByName.mat_table_glow, g, 1.45);
        }
    });

    // 1. Primary Boat-Shaped Tabletop & Architectural Under-Frame
    const halfW = L.tableW * 0.5;
    const halfMidD = L.tableD * 0.5;
    const halfEndD = L.tableEndD * 0.5;
    const boatPts = [
        [-halfW, -halfEndD],
        [-halfW * 0.55, -halfMidD],
        [halfW * 0.55, -halfMidD],
        [halfW, -halfEndD],
        [halfW, halfEndD],
        [halfW * 0.55, halfMidD],
        [-halfW * 0.55, halfMidD],
        [-halfW, halfEndD]
    ];
    const topGeo = makeBeveledExtrude(boatPts, L.topThick - 0.012 * S, 0.008 * S, {
        axis: 'y', cornerRadius: 0.14 * S, cornerSegments: 5, bevelDepth: 0.006 * S, bevelSegments: 2
    });
    topGeo.computeBoundingBox();
    const topMesh = markNamedPart(makeMesh('table_top_slab', topGeo, matWood));
    topMesh.position.set(0, L.tableH - topGeo.boundingBox.max.y, 0);
    animGroup.add(topMesh);

    const underApron = markNamedPart(makeMesh(
        'table_under_apron',
        makeRoundedBox(L.tableW - 0.18 * S, L.underApronH, L.tableEndD - 0.18 * S, 0.014 * S, 2, L.smoothness),
        matFrame
    ));
    underApron.position.set(0, L.underY + 0.008 * S, 0);
    animGroup.add(underApron);

    for (const sz of [-1, 1]) {
        const beam = makeMesh(
            `table_beam_${sz > 0 ? 'front' : 'rear'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.legX * 2 + 0.10 * S, 0.056 * S, 0.052 * S, 0.010 * S, 2, L.smoothness)),
            matFrame
        );
        beam.position.set(0, L.underY - 0.022 * S, sz * L.beamZ);
        animGroup.add(beam);
    }

    // 2. Splayed A-Frame Cast-Aluminum Pedestal Legs & Floor Glides
    const glideGeo = makeLatheProfile([
        [0, 0], [L.rGlide, 0], [L.rGlide * 1.05, 0.012 * S], [L.rGlide * 0.72, 0.024 * S], [0, 0.024 * S]
    ], 10);
    const legGroups = [];
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const lx = sx * L.legX;
        const pedGrp = makeGroup(`table_pedestal_${sideTag}`);
        animGroup.add(pedGrp);
        legGroups.push(pedGrp);

        const saddle = markNamedPart(makeMesh(
            `table_leg_saddle_${sideTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.068 * S, L.legTopZ * 2 + 0.10 * S, 0.014 * S, 2, L.smoothness)),
            matFrame
        ));
        saddle.position.set(lx, L.underY - 0.020 * S, 0);
        pedGrp.add(saddle);

        const footBar = markNamedPart(makeMesh(
            `table_foot_bar_${sideTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.legFootH, L.legFootZ * 2 + 0.12 * S, 0.012 * S, 2, L.smoothness)),
            matTrim
        ));
        footBar.position.set(lx, L.legFootH * 0.5 + 0.012 * S, 0);
        pedGrp.add(footBar);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            makeStrutBetween(
                `table_leg_col_${sideTag}_${zTag}`,
                [lx, L.underY - 0.028 * S, sz * L.legTopZ],
                [lx, L.legFootH + 0.004 * S, sz * L.legFootZ],
                [0.032 * S, 0.025 * S],
                matFrame,
                { parent: pedGrp, embed: 0.018 * S, radialSeg: 10 }
            );
            const glide = makeMesh(`table_glide_${sideTag}_${zTag}`, glideGeo, matRubber);
            glide.position.set(lx, 0, sz * (L.legFootZ + 0.02 * S));
            pedGrp.add(glide);
        }

        makeStrutBetween(
            `table_leg_brace_${sideTag}`,
            [lx, 0.24 * S, -L.legFootZ * 0.84],
            [lx, 0.24 * S, L.legFootZ * 0.84],
            0.018 * S,
            matTrim,
            { parent: pedGrp, embed: 0.018 * S, radialSeg: 8 }
        );
    }
    glideGeo.dispose();

    // 3. Central Sculpted Cable Raceway Spine (Detail on Both Front & Back 3/4)
    const spineGroup = makeGroup('table_cable_spine_group');
    animGroup.add(spineGroup);

    const spineBase = markNamedPart(makeMesh(
        'table_spine_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.spineW + 0.08 * S, 0.026 * S, L.spineD + 0.08 * S, 0.010 * S, 2, L.smoothness)),
        matTrim
    ));
    spineBase.position.set(0, 0.013 * S, 0);
    spineGroup.add(spineBase);

    const spineH = L.underY - 0.012 * S;
    const spineCol = markNamedPart(makeMesh(
        'table_spine_column',
        makeRoundedBox(L.spineW, spineH, L.spineD, 0.045 * S, 2, 2.6),
        matFrame
    ));
    spineCol.position.set(0, spineH * 0.5 + 0.016 * S, 0);
    spineGroup.add(spineCol);

    for (const sz of [-1, 1]) {
        const louverPanel = makeMesh(
            `table_spine_service_${sz > 0 ? 'front' : 'rear'}`,
            makeRecessedPanel(L.spineW * 0.68, spineH * 0.66, 0.022 * S, 0.018 * S, 0.012 * S, 0.005 * S, { upAxis: sz > 0 ? '+z' : '-z' }),
            matTrim
        );
        louverPanel.position.set(0, spineH * 0.50, sz * (L.spineD * 0.5 + 0.002 * S));
        spineGroup.add(louverPanel);
    }

    // 4. Hinged Tabletop Media & Power Hub (lid_pivot — Hinge Mechanism Contract)
    const hubBezel = markNamedPart(makeMesh(
        'table_hub_bezel',
        makeRecessedPanel(L.hubW, L.hubH, L.hubD, 0.024 * S, L.hubH * 0.72, 0.006 * S, { upAxis: '+y' }),
        matFrame
    ));
    hubBezel.position.set(0, L.tableH - L.hubH * 0.5 + 0.008 * S, 0);
    animGroup.add(hubBezel);

    const hubInnerPlate = makeMesh(
        'table_hub_socket_plate',
        makeRoundedBox(L.hubW - 0.056 * S, 0.014 * S, L.hubD - 0.056 * S, 0.004 * S, 1, 2.5),
        matTrim
    );
    hubInnerPlate.position.set(0, L.tableH - 0.024 * S, 0);
    animGroup.add(hubInnerPlate);

    mountSurfaceDecal('table_hub_port_decal', hubInnerPlate, matHubDecal, [L.hubW - 0.08 * S, L.hubD - 0.075 * S], {
        face: '+y', surfaceOffset: 0.0045, parent: animGroup
    });

    const hubLed = makeMesh(
        'table_hub_status_led',
        makeRoundedBox(L.hubW * 0.44, 0.006 * S, 0.010 * S, 0.003 * S, 1, 2.4),
        matGlow,
        false
    );
    hubLed.position.set(0, L.tableH - 0.014 * S, L.hubD * 0.5 - 0.036 * S);
    animGroup.add(hubLed);

    const lidPivot = markNamedPart(mountPivotAtLocal(
        'lid_pivot',
        animGroup,
        [0, L.tableH + 0.009 * S, -L.hubD * 0.5 + 0.014 * S],
        {
            role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ',
            axes: ['x'], limitsDeg: { x: [-92, 0] }, defaultOpenRatio: openAmount
        }
    ));
    const lidOpenOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * (Math.PI * 0.47), 0, 0] });

    const lidPanel = markNamedPart(makeMesh(
        'table_hub_lid_panel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hubW - 0.022 * S, 0.014 * S, L.hubD - 0.024 * S, 0.005 * S, 2, L.smoothness)),
        matTrim
    ));
    lidPanel.position.set(0, 0.005 * S, (L.hubD - 0.024 * S) * 0.5);
    const lidBrush = makeMesh(
        'table_hub_lid_brush',
        makeRoundedBox(L.hubW - 0.06 * S, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.4),
        matRubber
    );
    lidBrush.position.set(0, 0.001 * S, L.hubD - 0.032 * S);
    const lidTab = makeMesh(
        'table_hub_lid_tab',
        bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.009 * S, 0.020 * S, 0.004 * S, 1, 2.5)),
        matFrame
    );
    lidTab.position.set(0, 0.014 * S, L.hubD - 0.044 * S);
    lidOpenOff.add(lidPanel, lidBrush, lidTab);

    // 5. Sliding Under-Table AV / Cable Service Drawer (prismatic_slide contract)
    const drawerAvPivot = markNamedPart(mountPivotAtLocal(
        'drawer_av_pivot',
        animGroup,
        [0, L.underY - 0.056 * S, L.beamZ + 0.02 * S],
        {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.trayStroke] }, defaultOpenRatio: openAmount
        }
    ));
    const drawerAvOff = makeOffsetGroup(drawerAvPivot, 'drawer_av_offset', { pos: [0, 0, openAmount * L.trayStroke] });

    const drawerAvBox = markNamedPart(makeMesh(
        'table_av_tray_box',
        makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.018 * S, L.trayH * 0.74, 0.005 * S, { upAxis: '+y' }),
        matFrame
    ));
    drawerAvBox.position.set(0, 0, -L.trayD * 0.5);
    const drawerAvPull = makeMesh(
        'table_av_tray_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.016 * S, 0.020 * S, 0.005 * S, 1, 2.5)),
        matTrim
    );
    drawerAvPull.position.set(0, 0, 0.010 * S);
    const cablePuckGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.052 * S, 0.022 * S], [0.036 * S, 0.026 * S], [0, 0.026 * S]
    ], 12);
    const cablePuck = makeMesh('table_av_cable_puck', cablePuckGeo, matRubber);
    cablePuck.position.set(0.06 * S, -L.trayH * 0.28, -L.trayD * 0.46);
    cablePuckGeo.dispose();
    drawerAvOff.add(drawerAvBox, drawerAvPull, cablePuck);

    // 6. Structure Toggle: Conference Tech Pod, Executive Blotter, Control Tablet & Acoustic Wing
    if (hasConferencePod) {
        // Acoustic felt modesty wing suspended cleanly between twin aluminum beams
        const feltWing = markNamedPart(makeMesh(
            'table_acoustic_wing',
            makeRoundedBox(L.legX * 1.56, 0.16 * S, 0.024 * S, 0.010 * S, 2, 2.4),
            matFelt
        ));
        feltWing.position.set(0, L.underY - 0.12 * S, -L.beamZ + 0.014 * S);
        animGroup.add(feltWing);

        // 360-degree Conference Speakerphone Puck (asymmetric focal accent)
        const spkX = L.tableW * 0.22;
        const spkZ = -0.04 * S;
        const spkBaseGeo = makeLatheProfile([
            [0, 0], [L.rSpeaker * 0.96, 0], [L.rSpeaker, 0.014 * S],
            [L.rSpeaker * 0.94, 0.034 * S], [L.rSpeaker * 0.78, 0.040 * S], [0, 0.040 * S]
        ], 16);
        const spkBase = markNamedPart(makeMesh('table_conference_speaker', spkBaseGeo, matFrame));
        spkBase.position.set(spkX, L.tableH - 0.002 * S, spkZ);
        spkBaseGeo.dispose();
        const spkRingGeo = makeLatheProfile([
            [L.rSpeaker * 0.74, 0.036 * S], [L.rSpeaker * 0.84, 0.036 * S],
            [L.rSpeaker * 0.84, 0.042 * S], [L.rSpeaker * 0.74, 0.042 * S]
        ], 16);
        const spkRing = makeMesh('table_speaker_led_ring', spkRingGeo, matGlow, false);
        spkRing.position.set(spkX, L.tableH - 0.002 * S, spkZ);
        spkRingGeo.dispose();
        animGroup.add(spkBase, spkRing);

        mountSurfaceDecal('table_speaker_dial', spkBase, matSpeakerDial, [L.rSpeaker * 1.42, L.rSpeaker * 1.42], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
        });

        // Executive Leather Blotter + Notepad + Stylus (left-front seat)
        const blotterX = -L.tableW * 0.28;
        const blotterZ = L.tableD * 0.24;
        const blotter = markNamedPart(makeMesh(
            'table_leather_blotter',
            makeRoundedBox(0.46 * S, 0.008 * S, 0.28 * S, 0.004 * S, 1, 2.5),
            matLeather
        ));
        blotter.position.set(blotterX, L.tableH + 0.003 * S, blotterZ);
        const notepad = makeMesh(
            'table_exec_notepad',
            makeRoundedBox(0.18 * S, 0.012 * S, 0.23 * S, 0.004 * S, 1, 2.4),
            matPaper
        );
        notepad.position.set(blotterX - 0.06 * S, L.tableH + 0.012 * S, blotterZ);
        notepad.rotation.y = (rand() - 0.5) * 0.07;
        const stylus = makeMesh(
            'table_exec_stylus',
            makeRoundedBox(0.012 * S, 0.012 * S, 0.16 * S, 0.005 * S, 1, 2.6),
            matTrim
        );
        stylus.position.set(blotterX + 0.08 * S, L.tableH + 0.012 * S, blotterZ + 0.01 * S);
        stylus.rotation.y = 0.14;
        animGroup.add(blotter, notepad, stylus);

        // Tabletop Meeting Control Tablet Dock (right-front)
        const tabX = L.tableW * 0.31;
        const tabZ = L.tableD * 0.22;
        const tabGrp = makeGroup('table_control_tablet_group');
        tabGrp.position.set(tabX, L.tableH - 0.002 * S, tabZ);
        tabGrp.rotation.y = -0.32;
        animGroup.add(tabGrp);

        const dockBase = makeMesh(
            'table_tablet_dock',
            bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.022 * S, 0.11 * S, 0.008 * S, 2, L.smoothness)),
            matTrim
        );
        dockBase.position.set(0, 0.011 * S, 0);
        const tabBody = markNamedPart(makeMesh(
            'table_control_tablet',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.145 * S, 0.016 * S, 0.007 * S, 2, L.smoothness)),
            matFrame
        ));
        tabBody.position.set(0, 0.074 * S, -0.012 * S);
        tabBody.rotation.x = -0.58;
        tabGrp.add(dockBase, tabBody);

        mountSurfaceDecal('table_tablet_ui_decal', tabBody, matTabletScreen, [0.214 * S, 0.118 * S], {
            face: '+z', surfaceOffset: 0.0045, parent: tabGrp
        });
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', lidOpenOff, [0, 0.016 * S, (L.hubD - 0.024 * S) * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerAvOff, [0, -0.012 * S, -L.trayD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [-L.tableW * 0.30, L.tableH, -L.tableD * 0.24], [0, Math.PI, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [L.tableW * 0.30, L.tableH, -L.tableD * 0.24], [0, Math.PI, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(topMesh, { name: 'col_table_top', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(spineGroup, { name: 'col_table_spine', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(legGroups[0], { name: 'col_table_pedestal_r', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(legGroups[1], { name: 'col_table_pedestal_l', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}