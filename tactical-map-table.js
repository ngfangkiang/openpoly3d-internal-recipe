// Asset: tactical_map_table | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Ergonomic holographic/topographic tactical briefing table with recessed map well,
// prismatic intel drawer, hinged rear telemetry HUD hood, and modular command kit.

export const meta = {
    id: 'tactical_map_table',
    name: 'Tactical Map Table',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'hinged_console', 'surface_placement'],
    sceneTags: ['tactical', 'map_table', 'command_center', 'furniture', 'workstation', 'office_tech', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'command_olive', options: ['command_olive', 'naval_slate', 'walnut_warroom'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.56, min: 1.28, max: 1.84, step: 0.14 },
        tacticalKit: { type: 'select', group: 'structure', default: 'full_command', options: ['full_command', 'tokens_only', 'clean_table'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.04 }
    },
    presets: {
        default_hero: {
            label: 'Command Center Table',
            values: { colorway: 'command_olive', accentColor: '', widthSpan: 1.56, tacticalKit: 'full_command', openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Briefing Table',
            values: { colorway: 'naval_slate', accentColor: '', widthSpan: 1.28, tacticalKit: 'clean_table', openAmount: 0.0, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Grand War Room Deployed',
            values: { colorway: 'walnut_warroom', accentColor: '', widthSpan: 1.84, tacticalKit: 'full_command', openAmount: 0.85, nightMode: false, scale: 1.12 }
        },
        night_or_state: {
            label: 'Night Ops Holo Mode',
            values: { colorway: 'naval_slate', accentColor: '#00E5FF', widthSpan: 1.56, tacticalKit: 'tokens_only', openAmount: 0.70, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Strategic Planning Desk',
            values: { colorway: 'walnut_warroom', accentColor: '#FF9E2C', widthSpan: 1.70, tacticalKit: 'tokens_only', openAmount: 0.35, nightMode: false, scale: 0.96 }
        }
    },
    relatedAssets: ['command_swivel_chair', 'tactical_wall_monitor', 'field_radio_console', 'armored_intel_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeSmoothBlob, makeFaceted, makeStrutBetween, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['command_olive', 'naval_slate', 'walnut_warroom'], 'command_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.28, 1.84, 1.56);
    const tacticalKit = pick(options.tacticalKit, ['full_command', 'tokens_only', 'clean_table'], 'full_command');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.12, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, tacticalKit, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        command_olive: {
            body: '#4B5849', wood: '#7D5A38', frame: '#2E343B', hardware: '#D4A24C',
            rubber: '#252930', mapBg: '#16282A', glow: '#00E5FF', red: '#C93B4B', blue: '#2F6FD6'
        },
        naval_slate: {
            body: '#434E5E', wood: '#5B4B3E', frame: '#232933', hardware: '#B8C4D0',
            rubber: '#1E232B', mapBg: '#122133', glow: '#00E5FF', red: '#E04858', blue: '#3B8CFF'
        },
        walnut_warroom: {
            body: '#6E4726', wood: '#9C6B3F', frame: '#32363E', hardware: '#D4A24C',
            rubber: '#282522', mapBg: '#27231C', glow: '#FF9E2C', red: '#C93B4B', blue: '#2F6FD6'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.command_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasTokens = tacticalKit === 'full_command' || tacticalKit === 'tokens_only';
    const hasSideConsole = tacticalKit === 'full_command';

    const tableW = widthSpan * S;
    const tableH = 0.80 * S;
    const tableD = 1.00 * S;
    const topH = 0.088 * S;
    const bezelW = 0.115 * S;
    const wellDepth = 0.048 * S;
    const apronH = 0.135 * S;
    const apronY = tableH - topH - apronH * 0.5 + 0.008 * S;
    const pedX = tableW * 0.5 - 0.19 * S;
    const pedH = tableH - topH - 0.03 * S;

    const L = strictLayout({
        S,
        tableW,
        tableH,
        tableD,
        topH,
        bezelW,
        wellDepth,
        wellW: tableW - bezelW * 2,
        wellD: tableD - bezelW * 2,
        apronH,
        apronY,
        pedX,
        pedH,
        footD: tableD - 0.14 * S,
        drawerW: Math.min(0.56 * S, tableW * 0.42),
        drawerH: 0.105 * S,
        drawerD: 0.44 * S,
        drawerStroke: 0.28 * S,
        hudW: Math.min(0.68 * S, tableW * 0.52),
        hudD: 0.165 * S,
        hudThick: 0.028 * S,
        hasTokens: hasTokens ? 1 : 0,
        hasSideConsole: hasSideConsole ? 1 : 0
    });

    const sm = roleProfile.smoothness || 2.45;
    const matBody = makeMat('mat_table_body', 'primary_surface', {
        color: pal.body, roughness: 0.56, metalness: 0.14, microKind: 'panel_lines'
    });
    const matWood = makeMat('mat_table_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matFrame = makeMat('mat_table_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.84
    });
    const matHardware = makeMat('mat_table_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_table_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_table_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_table_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matTokenRed = makeMat('mat_token_red', 'cloth_accent', {
        color: pal.red, roughness: 0.42, metalness: 0.06
    });
    const matTokenBlue = makeMat('mat_token_blue', 'secondary_trim', {
        color: pal.blue, roughness: 0.42, metalness: 0.06
    });
    const matTopo = makeMat('mat_topo_acrylic', 'secondary_trim', {
        color: glowHex, roughness: 0.34, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    const matMapDecal = makeCanvasDecal('decal_tactical_map', (ctx, w, h) => {
        ctx.fillStyle = pal.mapBg;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = 'rgba(0, 229, 255, 0.20)';
        ctx.lineWidth = 1.5;
        const cols = 8, rows = 6;
        for (let i = 1; i < cols; i++) {
            ctx.beginPath(); ctx.moveTo((w / cols) * i, 0); ctx.lineTo((w / cols) * i, h); ctx.stroke();
        }
        for (let j = 1; j < rows; j++) {
            ctx.beginPath(); ctx.moveTo(0, (h / rows) * j); ctx.lineTo(w, (h / rows) * j); ctx.stroke();
        }

        ctx.strokeStyle = 'rgba(212, 162, 76, 0.55)';
        ctx.lineWidth = 2.5;
        const contours = [
            [w * 0.28, h * 0.46, 96, 62],
            [w * 0.28, h * 0.46, 64, 42],
            [w * 0.72, h * 0.56, 108, 68],
            [w * 0.72, h * 0.56, 70, 44],
            [w * 0.52, h * 0.28, 76, 38]
        ];
        for (const [cx, cy, rx, ry] of contours) {
            ctx.beginPath();
            ctx.ellipse(cx, cy, rx, ry, 0.22, 0, Math.PI * 2);
            ctx.stroke();
        }

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 3;
        ctx.setLineDash([10, 6]);
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.72);
        ctx.quadraticCurveTo(w * 0.46, h * 0.42, w * 0.76, h * 0.30);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = 'rgba(0, 229, 255, 0.42)';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(w * 0.50, h * 0.52, 82, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(w * 0.50, h * 0.52, 134, 0, Math.PI * 2); ctx.stroke();

        ctx.fillStyle = '#FF3B6B';
        ctx.beginPath(); ctx.arc(w * 0.76, h * 0.30, 8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#00E5FF';
        ctx.beginPath(); ctx.arc(w * 0.18, h * 0.72, 8, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = 'rgba(220, 246, 255, 0.85)';
        ctx.font = 'bold 16px monospace';
        ctx.fillText('SECTOR 04 // TACTICAL OPS', 18, 28, w * 0.58);
        ctx.fillText('GRID N-42.8  E-101.7', w - 215, h - 18, 200);
    }, {
        width: 512, height: 512, transparent: false, roughness: 0.22, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.65 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    const matHudDecal = makeCanvasDecal('decal_hud_telemetry', (ctx, w, h) => {
        ctx.fillStyle = '#101B24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);

        ctx.fillStyle = glowHex;
        ctx.font = 'bold 26px monospace';
        ctx.fillText('COMMAND TELEMETRY // ONLINE', 26, 50, w - 52);

        const bars = [0.82, 0.64, 0.91, 0.48];
        const labels = ['ALPHA', 'BRAVO', 'RECON', 'SAT-U'];
        for (let i = 0; i < bars.length; i++) {
            const by = 82 + i * 38;
            ctx.fillStyle = '#D6ECF5';
            ctx.font = 'bold 18px monospace';
            ctx.fillText(labels[i], 26, by + 16, 90);
            ctx.fillStyle = 'rgba(255,255,255,0.12)';
            ctx.fillRect(124, by, w - 160, 20);
            ctx.fillStyle = i === 3 ? '#FF9E2C' : glowHex;
            ctx.fillRect(124, by, (w - 160) * bars[i], 20);
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('decal_rear_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#242930';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#E8C67A';
        ctx.font = 'bold 30px monospace';
        ctx.fillText('OPS-MK IV // TAC-TABLE', 24, 62, w - 48);
        ctx.fillStyle = '#9FB0C2';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('UNIT 04-A  24V DC  SERVICE BAY', 24, 102, w - 48);
    }, { width: 512, height: 128, transparent: false, roughness: 0.34, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.command_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_table_body) matByName.mat_table_body.color.set(p.body);
        if (matByName.mat_table_wood) matByName.mat_table_wood.color.set(p.wood);
        if (matByName.mat_table_frame) matByName.mat_table_frame.color.set(p.frame);
        if (matByName.mat_table_hardware) matByName.mat_table_hardware.color.set(p.hardware);
        if (matByName.mat_token_red) matByName.mat_token_red.color.set(p.red);
        if (matByName.mat_token_blue) matByName.mat_token_blue.color.set(p.blue);
        if (matByName.mat_table_glow) {
            matByName.mat_table_glow.color.set(g);
            setDayEmissive(matByName.mat_table_glow, g, 0.32);
            setNightEmissive(matByName.mat_table_glow, g, 1.45);
        }
        if (matByName.mat_topo_acrylic) {
            matByName.mat_topo_acrylic.color.set(g);
            setDayEmissive(matByName.mat_topo_acrylic, g, 0.12);
            setNightEmissive(matByName.mat_topo_acrylic, g, 0.55);
        }
    });

    // ---- 1. Primary Tabletop Frame & Recessed Map Well ----
    const tabletopFrame = markNamedPart(makeMesh(
        'tabletop_frame',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.tableW, L.topH, L.tableD, L.bezelW, L.wellDepth, 0.012 * S, { upAxis: '+y' })),
        matBody
    ));
    tabletopFrame.position.set(0, L.tableH - L.topH * 0.5, 0);
    animGroup.add(tabletopFrame);

    // Warm tactile wood rail inlays along left and right outer bezels
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`bezel_wood_rail_${tag}`, makeRoundedBox(0.056 * S, 0.014 * S, L.tableD - 0.18 * S, 0.005 * S, 2, sm), matWood);
        rail.position.set(sgn * (L.tableW * 0.5 - L.bezelW * 0.5), L.tableH + 0.003 * S, 0);
        animGroup.add(rail);
    }
    const frontRail = makeMesh('bezel_wood_rail_f', makeRoundedBox(L.tableW - 0.24 * S, 0.014 * S, 0.056 * S, 0.005 * S, 2, sm), matWood);
    frontRail.position.set(0, L.tableH + 0.003 * S, L.tableD * 0.5 - L.bezelW * 0.5);
    animGroup.add(frontRail);

    // Corner armored bumpers + chunky brass hex bolts
    const boltGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.008 * S], [0.008 * S, 0.012 * S], [0, 0.012 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bx = sx * (L.tableW * 0.5 - 0.032 * S);
            const bz = sz * (L.tableD * 0.5 - 0.032 * S);
            const bumper = makeMesh(`corner_bumper_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.topH + 0.016 * S, 0.11 * S, 0.014 * S, 2, sm)), matFrame);
            bumper.position.set(bx, L.tableH - L.topH * 0.5, bz);
            const bolt = makeMesh(`corner_bolt_${tag}`, boltGeo, matHardware);
            bolt.position.set(bx - sx * 0.012 * S, L.tableH + 0.006 * S, bz - sz * 0.012 * S);
            animGroup.add(bumper, bolt);
        }
    }
    boltGeo.dispose();

    // Recessed map screen substrate + 512px tactical map decal + clear glass cover
    const wellFloorY = L.tableH - L.wellDepth;
    const mapScreen = markNamedPart(makeMesh(
        'map_screen_plate',
        makeRoundedBox(L.wellW - 0.016 * S, 0.016 * S, L.wellD - 0.016 * S, 0.004 * S, 1, 2.5),
        matFrame
    ));
    mapScreen.position.set(0, wellFloorY + 0.008 * S, 0);
    animGroup.add(mapScreen);
    mountSurfaceDecal('tactical_map_decal', mapScreen, matMapDecal, [L.wellW * 0.94, L.wellD * 0.94], {
        face: '+y', surfaceOffset: 0.0045, strictOffset: true
    });

    // Recessed perimeter LED strip inside the map well
    for (const sz of [-1, 1]) {
        const led = makeMesh(`well_led_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(L.wellW - 0.06 * S, 0.009 * S, 0.010 * S, 0.003 * S, 1, 2.4), matGlow, false);
        led.position.set(0, wellFloorY + 0.022 * S, sz * (L.wellD * 0.5 - 0.010 * S));
        animGroup.add(led);
    }

    const mapGlass = markNamedPart(makeMesh(
        'map_glass_cover',
        makeRoundedBox(L.wellW - 0.012 * S, 0.008 * S, L.wellD - 0.012 * S, 0.002 * S, 1, 2.5),
        matGlass,
        false
    ));
    mapGlass.position.set(0, L.tableH - 0.012 * S, 0);
    animGroup.add(mapGlass);

    // ---- 2. Armored Apron Chassis & Rear Detail (Back 3/4 Polish) ----
    const apronW = L.tableW - 0.16 * S;
    const apronD = L.tableD - 0.16 * S;
    const apronBody = markNamedPart(makeMesh(
        'table_apron_chassis',
        makeRoundedBox(apronW, L.apronH, apronD, 0.014 * S, 2, sm),
        matFrame
    ));
    apronBody.position.set(0, L.apronY, 0);
    animGroup.add(apronBody);

    // Rear service louver panel, cable channel, and specification plaque on -Z
    const rearPanel = markNamedPart(makeMesh(
        'rear_service_panel',
        makeRecessedPanel(apronW * 0.68, L.apronH * 0.82, 0.032 * S, 0.020 * S, 0.016 * S, 0.005 * S),
        matBody
    ));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, L.apronY, -apronD * 0.5 - 0.008 * S);
    animGroup.add(rearPanel);

    const rearPlaque = makeMesh('rear_spec_plaque', makeRoundedBox(0.30 * S, 0.072 * S, 0.014 * S, 0.004 * S, 1, 2.5), matHardware);
    mountOnBounds(rearPlaque, rearPanel, '-z', -0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('rear_plaque_decal', rearPlaque, matPlaqueDecal, [0.27 * S, 0.060 * S], {
        face: '-z', surfaceOffset: 0.0045, strictOffset: true
    });

    const rearCableTray = makeMesh(
        'rear_cable_channel',
        makeRecessedPanel(apronW * 0.56, 0.072 * S, 0.088 * S, 0.012 * S, 0.056 * S, 0.005 * S, { upAxis: '+y' }),
        matFrame
    );
    rearCableTray.position.set(0, L.apronY - L.apronH * 0.5 - 0.026 * S, -apronD * 0.5 + 0.06 * S);
    animGroup.add(rearCableTray);

    // ---- 3. Twin Heavy Pedestal Legs, Stretchers & Central Power Server Rack ----
    const padGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.038 * S, 0.024 * S], [0.030 * S, 0.030 * S], [0, 0.030 * S]], 10);
    const legColProfile = [
        [-0.055 * S, 0], [0.055 * S, 0], [0.072 * S, L.pedH * 0.55], [0.064 * S, L.pedH],
        [-0.064 * S, L.pedH], [-0.072 * S, L.pedH * 0.55]
    ];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pedX;

        const footPlinth = markNamedPart(makeMesh(
            `pedestal_foot_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.072 * S, L.footD, 0.016 * S, 2, sm)),
            matFrame
        ));
        footPlinth.position.set(px, 0.052 * S, 0);
        animGroup.add(footPlinth);

        for (const sz of [-1, 1]) {
            const pad = makeMesh(`leveling_pad_${tag}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
            pad.position.set(px, 0, sz * (L.footD * 0.5 - 0.08 * S));
            animGroup.add(pad);
        }

        const legCol = markNamedPart(makeMesh(
            `pedestal_column_${tag}`,
            bakeConvexEdgeHighlight(makeBeveledExtrude(legColProfile, 0.14 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.014 * S })),
            matBody
        ));
        legCol.position.set(px, 0.065 * S, 0);
        animGroup.add(legCol);

        // Twin diagonal structural struts bracing each pedestal to the upper apron
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `pedestal_brace_${tag}_${sz > 0 ? 'f' : 'b'}`,
                [px, 0.12 * S, sz * (L.footD * 0.36)],
                [px, L.apronY - 0.02 * S, sz * (apronD * 0.38)],
                0.020 * S,
                matHardware,
                { parent: animGroup, embed: 0.020 * S }
            );
        }
    }
    padGeo.dispose();

    // Continuous lower H-stretcher beam + central under-table tactical server core
    makeStrutBetween('lower_stretcher_main', [-L.pedX, 0.22 * S, 0], [L.pedX, 0.22 * S, 0], 0.032 * S, matFrame, { parent: animGroup, embed: 0.025 * S });
    makeStrutBetween('lower_stretcher_rear', [-L.pedX, 0.22 * S, -0.20 * S], [L.pedX, 0.22 * S, -0.20 * S], 0.022 * S, matHardware, { parent: animGroup, embed: 0.025 * S });

    const serverW = Math.min(0.46 * S, L.pedX * 0.85);
    const serverCore = markNamedPart(makeMesh(
        'core_server_bay',
        bakeConvexEdgeHighlight(makeRoundedBox(serverW, 0.26 * S, 0.36 * S, 0.014 * S, 2, sm)),
        matFrame
    ));
    serverCore.position.set(0, 0.28 * S, -0.04 * S);
    animGroup.add(serverCore);

    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const vent = makeMesh(
            `server_vent_${tag}`,
            makeRecessedPanel(serverW - 0.08 * S, 0.16 * S, 0.024 * S, 0.016 * S, 0.012 * S, 0.004 * S),
            matBody
        );
        if (sz < 0) vent.rotation.y = Math.PI;
        vent.position.set(0, 0.28 * S, -0.04 * S + sz * 0.178 * S);
        animGroup.add(vent);
    }
    const serverLed = makeMesh('server_status_led', makeRoundedBox(0.14 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.4), matGlow, false);
    serverLed.position.set(0, 0.38 * S, 0.138 * S);
    animGroup.add(serverLed);

    // ---- 4. Articulated Front Intel Drawer (prismatic_slide) ----
    const drawerPivot = markNamedPart(mountPivotAtLocal(
        'drawer_intel_pivot',
        animGroup,
        [0, L.apronY, apronD * 0.5 - 0.01 * S],
        {
            role: 'drawer_slide',
            kind: 'prismatic_slide',
            axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] },
            defaultOpenRatio: openAmount
        }
    ));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_intel_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'drawer_intel_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.74, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = markNamedPart(makeMesh(
        'drawer_intel_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.028 * S, L.drawerH + 0.018 * S, 0.028 * S, 0.008 * S, 2, sm)),
        matBody
    ));
    drawerFront.position.set(0, 0, 0.012 * S);

    const drawerPull = makeMesh(
        'drawer_intel_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.022 * S, 0.028 * S, 0.006 * S, 2, sm)),
        matHardware
    );
    drawerPull.position.set(0, 0, 0.032 * S);

    // Interior tactical datapad resting inside the drawer cavity
    const datapad = makeMesh('drawer_intel_datapad', makeRoundedBox(0.18 * S, 0.014 * S, 0.24 * S, 0.005 * S, 1, 2.5), matFrame);
    datapad.position.set(-0.06 * S, -L.drawerH * 0.26, -L.drawerD * 0.45);
    datapad.rotation.y = 0.08;
    const datapadScreen = makeMesh('drawer_datapad_led', makeRoundedBox(0.13 * S, 0.006 * S, 0.17 * S, 0.002 * S, 1, 2.5), matGlow, false);
    datapadScreen.position.set(-0.06 * S, -L.drawerH * 0.26 + 0.008 * S, -L.drawerD * 0.45);
    datapadScreen.rotation.y = 0.08;
    drawerOff.add(drawerBox, drawerFront, drawerPull, datapad, datapadScreen);

    // ---- 5. Hinged Rear Tactical Telemetry HUD Hood (lid_pivot, opens upward -X) ----
    const lidPivot = markNamedPart(mountPivotAtLocal(
        'lid_pivot',
        animGroup,
        [0, L.tableH + 0.008 * S, -L.tableD * 0.5 + 0.048 * S],
        {
            role: 'hinge_lid',
            kind: 'rigid_pivot',
            axes: ['x'],
            limitsDeg: { x: [-85, 0] },
            defaultOpenRatio: openAmount
        }
    ));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * (74 * Math.PI / 180), 0, 0] });

    // Twin hinge knuckles anchored on rear bezel
    const knuckleGeo = makeLatheProfile([[0, -0.026 * S], [0.016 * S, -0.026 * S], [0.016 * S, 0.026 * S], [0, 0.026 * S]], 10);
    for (const sgn of [-1, 1]) {
        const kn = makeMesh(`lid_hinge_knuckle_${sgn > 0 ? 'l' : 'r'}`, knuckleGeo, matHardware);
        kn.rotation.z = Math.PI * 0.5;
        kn.position.set(sgn * (L.hudW * 0.36), L.tableH + 0.008 * S, -L.tableD * 0.5 + 0.048 * S);
        animGroup.add(kn);
    }
    knuckleGeo.dispose();

    const hudShell = markNamedPart(makeMesh(
        'hud_hood_shell',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hudW, L.hudThick, L.hudD, 0.008 * S, 2, sm)),
        matFrame
    ));
    hudShell.position.set(0, L.hudThick * 0.5 + 0.002 * S, L.hudD * 0.5 - 0.012 * S);
    lidOff.add(hudShell);

    // Outer armor ribs on top face (+Y when closed, visible on back when flipped open)
    for (const rx of [-0.22, 0, 0.22]) {
        const rib = makeMesh(`hud_armor_rib_${rx < 0 ? 'r' : rx > 0 ? 'l' : 'c'}`, makeRoundedBox(0.05 * S, 0.010 * S, L.hudD * 0.72, 0.003 * S, 1, 2.5), matBody);
        rib.position.set(rx * L.hudW, L.hudThick + 0.006 * S, L.hudD * 0.5 - 0.012 * S);
        lidOff.add(rib);
    }

    // Inner telemetry screen mounted on -Y face (faces +Z toward commander when lid flips open -74 deg)
    const hudScreen = markNamedPart(makeMesh(
        'hud_telemetry_screen',
        makeRoundedBox(L.hudW - 0.05 * S, 0.008 * S, L.hudD - 0.04 * S, 0.002 * S, 1, 2.5),
        matFrame
    ));
    hudScreen.position.set(0, 0.001 * S, L.hudD * 0.5 - 0.012 * S);
    lidOff.add(hudScreen);
    mountSurfaceDecal('hud_telemetry_decal', hudScreen, matHudDecal, [(L.hudW - 0.06 * S), (L.hudD - 0.05 * S)], {
        face: '-y', surfaceOffset: 0.0045, strictOffset: true
    });

    // ---- 6. Structure Knob: 3D Tactical Tokens, Topographic Ridges & Rim Tools ----
    if (hasTokens) {
        const tokenSurfaceY = L.tableH - 0.008 * S;
        // Low-profile 3D holographic/acrylic topographic contour hills
        const ridgeA = makeMesh('topo_ridge_a', makeFaceted(makeSmoothBlob(0.085 * S, { scaleX: 1.45, scaleY: 0.34, scaleZ: 0.95, amp: 0.16, seed: 11 })), matTopo);
        ridgeA.position.set(-L.wellW * 0.22, tokenSurfaceY + 0.008 * S, -L.wellD * 0.05);
        const ridgeB = makeMesh('topo_ridge_b', makeFaceted(makeSmoothBlob(0.095 * S, { scaleX: 1.35, scaleY: 0.42, scaleZ: 1.05, amp: 0.18, seed: 29 })), matTopo);
        ridgeB.position.set(L.wellW * 0.21, tokenSurfaceY + 0.010 * S, L.wellD * 0.08);
        animGroup.add(ridgeA, ridgeB);

        // 4 sculpted war-room command tokens
        const pawnGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.024 * S, 0.012 * S], [0.014 * S, 0.022 * S],
            [0.012 * S, 0.052 * S], [0.020 * S, 0.068 * S], [0.014 * S, 0.080 * S], [0, 0.082 * S]
        ], 10);
        const ringGeo = makeLatheProfile([[0.024 * S, 0], [0.030 * S, 0], [0.030 * S, 0.008 * S], [0.024 * S, 0.008 * S]], 10);
        const tokenSpecs = [
            { name: 'token_hq_blue', x: -L.wellW * 0.28, z: L.wellD * 0.22, mat: matTokenBlue, s: 1.15 },
            { name: 'token_unit_blue', x: -L.wellW * 0.06, z: L.wellD * 0.12, mat: matTokenBlue, s: 0.92 },
            { name: 'token_hq_red', x: L.wellW * 0.26, z: -L.wellD * 0.20, mat: matTokenRed, s: 1.15 },
            { name: 'token_unit_red', x: L.wellW * 0.08, z: -L.wellD * 0.06, mat: matTokenRed, s: 0.92 }
        ];
        for (const tk of tokenSpecs) {
            const pMesh = makeMesh(tk.name, pawnGeo, tk.mat);
            pMesh.position.set(tk.x, tokenSurfaceY, tk.z);
            pMesh.scale.set(tk.s, tk.s, tk.s);
            const rMesh = makeMesh(`${tk.name}_ring`, ringGeo, matGlow, false);
            rMesh.position.set(tk.x, tokenSurfaceY + 0.001 * S, tk.z);
            rMesh.scale.set(tk.s, 1, tk.s);
            animGroup.add(pMesh, rMesh);
        }
        pawnGeo.dispose();
        ringGeo.dispose();

        // Asymmetric rolled map scroll resting on front-left wood rail
        const scrollGeo = makeLatheProfile([[0, -0.14 * S], [0.020 * S, -0.14 * S], [0.020 * S, 0.14 * S], [0, 0.14 * S]], 10);
        const scroll = makeMesh('rim_map_scroll', scrollGeo, matWood);
        scroll.rotation.set(0, 0.18, Math.PI * 0.5);
        scroll.position.set(-L.tableW * 0.30, L.tableH + 0.026 * S, L.tableD * 0.5 - L.bezelW * 0.5);
        const scrollBand = makeMesh('rim_map_scroll_band', makeRoundedBox(0.022 * S, 0.044 * S, 0.044 * S, 0.006 * S, 1, 2.5), matHardware);
        scrollBand.rotation.y = 0.18;
        scrollBand.position.set(-L.tableW * 0.30, L.tableH + 0.026 * S, L.tableD * 0.5 - L.bezelW * 0.5);
        animGroup.add(scroll, scrollBand);
        scrollGeo.dispose();
    }

    // ---- 7. Structure Knob: Cantilevered Right-Side (+X) Tactical Comms Console ----
    if (hasSideConsole) {
        const consoleGrp = makeGroup('side_comms_console');
        const cx = L.tableW * 0.5 + 0.115 * S;
        const cy = L.tableH - 0.018 * S;
        const cz = -0.06 * S;

        const podBody = markNamedPart(makeMesh(
            'comms_console_body',
            bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.068 * S, 0.42 * S, 0.012 * S, 2, sm)),
            matFrame
        ));
        podBody.position.set(cx, cy, cz);
        podBody.rotation.z = -0.14;
        consoleGrp.add(podBody);

        // Twin structural mounting arms bridging pod to tabletop outer bezel
        for (const sz of [-0.12 * S, 0.12 * S]) {
            makeStrutBetween(
                `comms_mount_arm_${sz > 0 ? 'f' : 'b'}`,
                [L.tableW * 0.5 - 0.02 * S, L.tableH - 0.045 * S, cz + sz],
                [cx - 0.02 * S, cy - 0.018 * S, cz + sz],
                0.016 * S,
                matHardware,
                { parent: consoleGrp, embed: 0.018 * S }
            );
        }

        // Tactile rotary encoder dials + status bar on angled pod deck
        const dialGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.016 * S], [0.014 * S, 0.020 * S], [0, 0.020 * S]], 10);
        for (let i = 0; i < 3; i++) {
            const dial = makeMesh(`comms_dial_${i + 1}`, dialGeo, matHardware);
            dial.position.set(cx - 0.015 * S, cy + 0.032 * S, cz - 0.11 * S + i * 0.065 * S);
            dial.rotation.z = -0.14;
            consoleGrp.add(dial);
        }
        dialGeo.dispose();

        const keypadBar = makeMesh('comms_status_bar', makeRoundedBox(0.055 * S, 0.014 * S, 0.14 * S, 0.004 * S, 1, 2.5), matGlow, false);
        keypadBar.position.set(cx + 0.022 * S, cy + 0.028 * S, cz + 0.095 * S);
        keypadBar.rotation.z = -0.14;
        consoleGrp.add(keypadBar);

        // Stubby whip comms antenna at rear corner of console pod
        const antBase = makeMesh('comms_antenna_base', makeRoundedBox(0.036 * S, 0.036 * S, 0.036 * S, 0.006 * S, 1, 2.5), matHardware);
        antBase.position.set(cx + 0.045 * S, cy + 0.026 * S, cz - 0.175 * S);
        const antWhip = makeMesh(
            'comms_antenna_whip',
            makeTaperedTube(
                [[cx + 0.045 * S, cy + 0.035 * S, cz - 0.175 * S], [cx + 0.062 * S, cy + 0.19 * S, cz - 0.19 * S], [cx + 0.072 * S, cy + 0.33 * S, cz - 0.20 * S]],
                [0.009 * S, 0.006 * S, 0.004 * S],
                8,
                6
            ),
            matFrame
        );
        const antTip = makeMesh('comms_antenna_tip', makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.0 }), matGlow, false);
        antTip.position.set(cx + 0.072 * S, cy + 0.33 * S, cz - 0.20 * S);
        consoleGrp.add(antBase, antWhip, antTip);

        animGroup.add(consoleGrp);
    }

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.012 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', lidOff, [0, L.hudThick + 0.012 * S, L.hudD * 0.5 - 0.012 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [L.tableW * 0.36, L.tableH + 0.010 * S, L.tableD * 0.5 - L.bezelW * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_drawer_intel', type: 'box', parentNode: drawerOff, layer: 'prop' });
    addAutoCollider(lidOff, { name: 'col_lid_hud', type: 'box', parentNode: lidOff, layer: 'prop' });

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