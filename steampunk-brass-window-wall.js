// Asset: steampunk_brass_window_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m Modular Steampunk Brass Window Wall with Articulated Casement Shutters, Steam Pipes & Clockwork Awning
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot, valve_wheel_pivot, gear_l_pivot, gear_r_pivot)

export const meta = {
    id: 'steampunk_brass_window_wall',
    name: 'Steampunk Brass Window Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_casement', 'tiling_wall', 'steampunk_window'],
    sceneTags: ['steampunk', 'window', 'wall', 'modular', 'brass', 'victorian', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brass_foundry', options: ['brass_foundry', 'copper_observatory', 'iron_airship'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasSteamPipes: { type: 'boolean', group: 'structure', default: true },
        hasGearAwning: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Foundry Brass Window', values: { colorway: 'brass_foundry', accentColor: '', wallHeight: 3.0, hasSteamPipes: true, hasGearAwning: true, openAmount: 0.35, nightMode: false } },
        compact_min: { label: 'Low Bare Casement', values: { colorway: 'brass_foundry', accentColor: '', wallHeight: 2.6, hasSteamPipes: false, hasGearAwning: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Observatory Bay', values: { colorway: 'copper_observatory', accentColor: '', wallHeight: 3.4, hasSteamPipes: true, hasGearAwning: true, openAmount: 0.85, nightMode: false } },
        night_or_state: { label: 'Lantern Lit Night', values: { colorway: 'brass_foundry', accentColor: '#FF9E2C', wallHeight: 3.0, hasSteamPipes: true, hasGearAwning: false, openAmount: 0.55, nightMode: true } },
        alt_silhouette: { label: 'Airship Iron Awning', values: { colorway: 'iron_airship', accentColor: '#00E5FF', wallHeight: 3.2, hasSteamPipes: false, hasGearAwning: true, openAmount: 0.25, nightMode: false } }
    },
    relatedAssets: ['steampunk_pressure_door_wall', 'steampunk_clockwork_boiler', 'steampunk_brass_lantern', 'steampunk_airship_dock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brass_foundry', 'copper_observatory', 'iron_airship'], 'brass_foundry');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasSteamPipes = options.hasSteamPipes !== undefined ? Boolean(options.hasSteamPipes) : true;
    const hasGearAwning = options.hasGearAwning !== undefined ? Boolean(options.hasGearAwning) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasSteamPipes, hasGearAwning, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        brass_foundry: { stone: '#6D655E', trim: '#4F4944', iron: '#353A42', brass: '#D4A24C', copper: '#B86B43', glass: '#8FD3F4', glow: '#FF9E2C' },
        copper_observatory: { stone: '#5E6870', trim: '#434C54', iron: '#2F363E', brass: '#C99748', copper: '#C8734A', glass: '#9CE0E8', glow: '#FFB347' },
        iron_airship: { stone: '#4E545E', trim: '#383D46', iron: '#2B3038', brass: '#C49A52', copper: '#8E5840', glass: '#7CC6EE', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.brass_foundry;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.78,
        corniceH: 0.22,
        winW: 1.08,
        winH: 1.16,
        winBotY: 0.90,
        winTopY: 2.06,
        winCenterY: 1.48,
        sidePierW: 0.46,
        headerH: wallHeight - 0.22 - 2.06,
        shutterW: 0.48,
        shutterH: 1.08,
        shutterD: 0.044,
        rPorthole: 0.27,
        rPipe: 0.028,
        rGauge: 0.088,
        rValve: 0.078,
        rGearL: 0.145,
        rGearR: 0.105
    });

    const matStone = makeMat('mat_sp_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH],
        microTexture: true, microKind: 'stone'
    });
    const matTrim = makeMat('mat_sp_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_sp_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
        microTexture: true, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_sp_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCopper = makeMat('mat_sp_copper', 'secondary_trim', {
        color: pal.copper, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_sp_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_sp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const gaugeDecalMat = makeCanvasDecal('mat_sp_gauge_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#F6ECD8';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3B2F23';
        ctx.lineWidth = 6;
        ctx.stroke();

        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.78, -Math.PI * 0.15, Math.PI * 0.28);
        ctx.stroke();

        for (let i = 0; i <= 12; i++) {
            const a = Math.PI * 0.75 + (i / 12) * Math.PI * 1.5;
            const r0 = i % 3 === 0 ? rad * 0.64 : rad * 0.74;
            ctx.strokeStyle = '#2B241E';
            ctx.lineWidth = i % 3 === 0 ? 5 : 2.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
            ctx.stroke();
        }
        ctx.fillStyle = '#2B241E';
        ctx.font = 'bold 28px serif';
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + rad * 0.52, rad * 1.1);

        ctx.strokeStyle = '#B22222';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(cx - 10, cy + 12);
        ctx.lineTo(cx + rad * 0.55, cy - rad * 0.42);
        ctx.stroke();

        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.20, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brass_foundry;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sp_stone) matByName.mat_sp_stone.color.set(p.stone);
        if (matByName.mat_sp_trim) matByName.mat_sp_trim.color.set(p.trim);
        if (matByName.mat_sp_iron) matByName.mat_sp_iron.color.set(p.iron);
        if (matByName.mat_sp_brass) matByName.mat_sp_brass.color.set(p.brass);
        if (matByName.mat_sp_copper) matByName.mat_sp_copper.color.set(p.copper);
        if (matByName.mat_sp_glass) matByName.mat_sp_glass.color.set(p.glass);
        if (matByName.mat_sp_glow) {
            matByName.mat_sp_glow.color.set(g);
            setDayEmissive(matByName.mat_sp_glow, g, 0.18);
            setNightEmissive(matByName.mat_sp_glow, g, 1.35);
        }
    });

    const smooth = roleProfile.smoothness || 2.5;
    const pierGeo = makeRoundedBox(L.sidePierW, L.wallH - L.corniceH, L.wallD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(sgn * (L.wallW * 0.5 - L.sidePierW * 0.5), (L.wallH - L.corniceH) * 0.5, 0);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    const apronWall = markNamedPart(makeMesh('wall_apron', makeRoundedBox(L.winW, L.winBotY, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }), matStone));
    apronWall.position.set(0, L.winBotY * 0.5, 0);
    animGroup.add(apronWall);

    const headerWall = markNamedPart(makeMesh('wall_header', makeRoundedBox(L.winW, L.headerH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }), matStone));
    headerWall.position.set(0, L.winTopY + L.headerH * 0.5, 0);
    animGroup.add(headerWall);

    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.08, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const corniceBand = makeMesh('wall_cornice_brass_band', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.012, 0.044, L.wallD + 0.105, 0.008, 1, 2.5)), matBrass);
    corniceBand.position.set(0, L.wallH - L.corniceH + 0.022, 0);
    animGroup.add(corniceBand);

    const plinth = markNamedPart(makeMesh('wall_plinth_base', makeRoundedBox(L.wallW - 0.008, 0.24, L.wallD + 0.05, 0.012, 1, 2.6), matTrim));
    plinth.position.set(0, 0.12, 0);
    animGroup.add(plinth);

    const dadoRail = makeMesh('wall_dado_rail', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, 0.064, L.wallD + 0.068, 0.010, 1, 2.5)), matIron);
    dadoRail.position.set(0, L.dadoH - 0.032, 0);
    animGroup.add(dadoRail);

    const wainscotGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.92, 0.40, 0.036, 0.055, 0.018, 0.006));
    for (const sgnZ of [1, -1]) {
        const tag = sgnZ > 0 ? 'front' : 'back';
        const panel = makeMesh(`apron_wainscot_${tag}`, wainscotGeo, matIron);
        panel.position.set(0, 0.49, sgnZ * (L.wallD * 0.5 + 0.014));
        if (sgnZ < 0) panel.rotation.y = Math.PI;
        animGroup.add(panel);
    }
    wainscotGeo.dispose();

    const ashlarCoords = [
        [-0.76, 1.15, 0.176], [0.74, 1.78, 0.176], [-0.74, 2.24, 0.176],
        [0.76, 1.06, -0.176], [-0.75, 1.66, -0.176], [0.74, 2.18, -0.176]
    ];
    const ashlarGeo = makeRoundedBox(0.22, 0.13, 0.022, 0.006, 1, 2.4);
    for (let i = 0; i < ashlarCoords.length; i++) {
        const block = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        block.position.set(ashlarCoords[i][0], ashlarCoords[i][1], ashlarCoords[i][2]);
        animGroup.add(block);
    }
    ashlarGeo.dispose();

    const winRecess = markNamedPart(makeMesh('window_recess_frame', makeRecessedPanel(L.winW - 0.016, L.winH - 0.016, L.wallD + 0.04, 0.072, 0.20, 0.012), matIron));
    winRecess.position.set(0, L.winCenterY, 0);
    winRecess.userData.aoOccluder = false;
    animGroup.add(winRecess);

    const rearWinTrim = makeMesh('window_rear_trim', makeRecessedPanel(L.winW - 0.02, L.winH - 0.02, 0.042, 0.068, 0.024, 0.008), matBrass);
    rearWinTrim.position.set(0, L.winCenterY, -(L.wallD * 0.5 + 0.014));
    rearWinTrim.rotation.y = Math.PI;
    animGroup.add(rearWinTrim);

    const winSill = markNamedPart(makeMesh('window_sill_ledge', bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.16, 0.074, L.wallD + 0.14, 0.012, 2, 2.4)), matBrass));
    winSill.position.set(0, L.winBotY - 0.026, 0.012);
    animGroup.add(winSill);

    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[0, 0.12], [0.10, 0.12], [0.10, 0.04], [0.03, -0.06], [0, -0.06]], 0.07, 0.008, { axis: 'x', cornerRadius: 0.008 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const corbel = makeMesh(`sill_corbel_${tag}`, corbelGeo, matIron);
        corbel.position.set(sgn * (L.winW * 0.5 - 0.08), L.winBotY - 0.14, L.wallD * 0.5 + 0.02);
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    const glowCore = markNamedPart(makeMesh('window_lantern_core', makeRoundedBox(0.54, 0.54, 0.016, 0.006, 1, 2.5), matGlow, false));
    glowCore.position.set(0, L.winCenterY, -0.002);
    animGroup.add(glowCore);

    const innerBackMatte = makeMesh('window_inner_surround', makeRecessedPanel(L.winW - 0.15, L.winH - 0.15, 0.022, 0.20, 0.014, 0.004), matIron);
    innerBackMatte.position.set(0, L.winCenterY, 0.008);
    animGroup.add(innerBackMatte);

    const glassPane = markNamedPart(makeMesh('window_glass_pane', makeRoundedBox(L.winW - 0.16, L.winH - 0.16, 0.012, 0.004, 1, 2.2), matGlass, false));
    glassPane.position.set(0, L.winCenterY, 0.034);
    animGroup.add(glassPane);

    const mullionV = makeMesh('window_mullion_v', bakeConvexEdgeHighlight(makeRoundedBox(0.036, L.winH - 0.14, 0.024, 0.005, 1, 2.5)), matBrass);
    mullionV.position.set(0, L.winCenterY, 0.052);
    const mullionH = makeMesh('window_mullion_h', bakeConvexEdgeHighlight(makeRoundedBox(L.winW - 0.14, 0.036, 0.028, 0.005, 1, 2.5)), matBrass);
    mullionH.position.set(0, L.winCenterY, 0.058);
    animGroup.add(mullionV, mullionH);

    const portholeGeo = new THREE.TorusGeometry(L.rPorthole, 0.026, 8, 24);
    const portholeRing = markNamedPart(makeMesh('window_porthole_ring', portholeGeo, matBrass));
    portholeRing.position.set(0, L.winCenterY, 0.068);
    animGroup.add(portholeRing);
    portholeGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.013, 8, 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const riv = makeMesh(`porthole_rivet_${i + 1}`, rivetGeo, matCopper);
        riv.position.set(Math.cos(ang) * L.rPorthole, L.winCenterY + Math.sin(ang) * L.rPorthole, 0.092);
        animGroup.add(riv);
    }

    const shutterFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.shutterW, L.shutterH, L.shutterD, 0.058, 0.022, 0.006));
    const louverGeo = makeRoundedBox(L.shutterW - 0.11, 0.055, 0.014, 0.004, 1, 2.2);
    const hingeKnuckleGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.075, 8);
    const handleGeo = makeRoundedBox(0.024, 0.11, 0.036, 0.006, 1, 2.4);

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const limitsY = sgn > 0 ? [0, 100] : [-100, 0];
        const pivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [sgn * (L.winW * 0.5 - 0.025), L.winCenterY, L.wallD * 0.5 + 0.024], {
            role: 'shutter_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: limitsY }, defaultOpenRatio: openAmount
        }));
        const off = makeOffsetGroup(pivot, `door_${tag}_open_offset`, { rot: [0, sgn * openAmount * 1.62, 0] });

        const leaf = markNamedPart(makeMesh(`shutter_leaf_${tag}`, shutterFrameGeo, matIron));
        leaf.position.set(-sgn * (L.shutterW * 0.5 + 0.012), 0, 0);
        off.add(leaf);

        for (let k = 0; k < 5; k++) {
            const ly = -0.34 + k * 0.17;
            const slat = makeMesh(`shutter_louver_${tag}_${k + 1}`, louverGeo, matBrass);
            slat.position.set(-sgn * (L.shutterW * 0.5 + 0.012), ly, 0.004);
            slat.rotation.x = 0.42;
            off.add(slat);
        }

        const handle = makeMesh(`shutter_handle_${tag}`, handleGeo, matCopper);
        handle.position.set(-sgn * (L.shutterW - 0.045), -0.02, L.shutterD * 0.5 + 0.014);
        off.add(handle);

        for (const [hi, hy] of [[1, 0.34], [2, -0.34]]) {
            const knuckle = makeMesh(`shutter_hinge_${tag}_${hi}`, hingeKnuckleGeo, matBrass);
            knuckle.position.set(0, hy, 0);
            off.add(knuckle);
        }
    }
    shutterFrameGeo.dispose();
    louverGeo.dispose();
    hingeKnuckleGeo.dispose();
    handleGeo.dispose();

    const rearPipePts = [[-0.78, 0.62, -(L.wallD * 0.5 - 0.02)], [-0.78, 0.62, -(L.wallD * 0.5 + 0.045)], [0.78, 0.62, -(L.wallD * 0.5 + 0.045)], [0.78, 0.62, -(L.wallD * 0.5 - 0.02)]];
    const rearPipe = makeMesh('rear_steam_tie_pipe', makeTaperedTube(rearPipePts, L.rPipe * 0.85, 18, 8), matCopper);
    animGroup.add(rearPipe);

    const collarGeo = makeLatheProfile([[0, -0.022], [L.rPipe * 1.48, -0.022], [L.rPipe * 1.48, 0.022], [0, 0.022]], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rCollar = makeMesh(`rear_pipe_flange_${tag}`, collarGeo, matBrass);
        rCollar.position.set(sgn * 0.52, 0.62, -(L.wallD * 0.5 + 0.045));
        rCollar.rotation.z = Math.PI * 0.5;
        animGroup.add(rCollar);
    }

    if (hasSteamPipes) {
        const topPipeY = L.wallH - L.corniceH - 0.14;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * 0.80;
            const pz = L.wallD * 0.5 + 0.048;
            const riserPts = [[px, 0.34, L.wallD * 0.5 - 0.02], [px, 0.38, pz], [px, topPipeY - 0.04, pz], [px, topPipeY, L.wallD * 0.5 - 0.02]];
            const riser = markNamedPart(makeMesh(`steam_pipe_${tag}`, makeTaperedTube(riserPts, L.rPipe, 20, 10), matCopper));
            animGroup.add(riser);

            for (const [ci, cy] of [[1, 0.82], [2, 1.98]]) {
                const cMesh = makeMesh(`pipe_collar_${tag}_${ci}`, collarGeo, matBrass);
                cMesh.position.set(px, cy, pz);
                animGroup.add(cMesh);
            }
        }

        const gaugeBodyGeo = makeLatheProfile([
            [0, -0.032], [L.rGauge * 0.86, -0.032], [L.rGauge, -0.018],
            [L.rGauge, 0.028], [L.rGauge * 0.90, 0.032], [0, 0.032]
        ], 18);
        const gaugeHousing = markNamedPart(makeMesh('steam_pressure_gauge', gaugeBodyGeo, matBrass));
        gaugeHousing.position.set(-0.80, 1.54, L.wallD * 0.5 + 0.088);
        gaugeHousing.rotation.x = Math.PI * 0.5;
        animGroup.add(gaugeHousing);
        gaugeBodyGeo.dispose();

        const dialDisc = mountSurfaceDecal('gauge_dial_face', gaugeHousing, gaugeDecalMat, [L.rGauge * 1.62, L.rGauge * 1.62], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });
        if (dialDisc) markNamedPart(dialDisc);

        const valvePivot = markNamedPart(mountPivotAtLocal('valve_wheel_pivot', animGroup, [0.80, 1.38, L.wallD * 0.5 + 0.095], {
            role: 'valve_wheel', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
        }));
        const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.014, 8, 16);
        const valveRim = makeMesh('valve_wheel_rim', valveRimGeo, matCopper);
        const valveHubGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.065, 8);
        const valveHub = makeMesh('valve_wheel_hub', valveHubGeo, matBrass);
        valveHub.rotation.x = Math.PI * 0.5;
        valveHub.position.z = -0.022;
        valvePivot.add(valveRim, valveHub);
        valveRimGeo.dispose();
        valveHubGeo.dispose();

        const spokeGeo = makeRoundedBox(L.rValve * 1.88, 0.014, 0.014, 0.004, 1, 2.2);
        for (const [si, rotZ] of [[1, 0], [2, Math.PI * 0.5]]) {
            const spoke = makeMesh(`valve_spoke_${si}`, spokeGeo, matIron);
            spoke.rotation.z = rotZ;
            valvePivot.add(spoke);
        }
        spokeGeo.dispose();
    }
    collarGeo.dispose();

    if (hasGearAwning) {
        const awningPts = [[0, 0.14], [0.24, 0.02], [0.24, -0.03], [0, 0.08]];
        const awningGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(awningPts, L.winW + 0.18, 0.010, { axis: 'x', cornerRadius: 0.008 }));
        const awningHood = markNamedPart(makeMesh('window_brass_awning', awningGeo, matCopper));
        awningHood.position.set(0, L.winTopY + 0.09, L.wallD * 0.5 + 0.01);
        animGroup.add(awningHood);
        awningGeo.dispose();

        for (let r = 0; r < 5; r++) {
            const rx = -0.44 + r * 0.22;
            const hoodRiv = makeMesh(`awning_rivet_${r + 1}`, rivetGeo, matBrass);
            hoodRiv.position.set(rx, L.winTopY + 0.125, L.wallD * 0.5 + 0.235);
            animGroup.add(hoodRiv);
        }

        const gearY = Math.min(L.winTopY + 0.30, L.wallH - L.corniceH - 0.14);
        const gearLPivot = markNamedPart(mountPivotAtLocal('gear_l_pivot', animGroup, [0.11, gearY, L.wallD * 0.5 + 0.032], {
            role: 'clockwork_gear', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
        }));
        const gearLGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGearL, L.rGearL * 0.78, 0.48), 0.032, 0.006, { axis: 'z', cornerRadius: 0.004 }));
        const gearLMesh = makeMesh('clockwork_gear_l', gearLGeo, matBrass);
        gearLPivot.add(gearLMesh);
        gearLGeo.dispose();

        const gearRPivot = markNamedPart(mountPivotAtLocal('gear_r_pivot', animGroup, [-0.11, gearY - 0.03, L.wallD * 0.5 + 0.044], {
            role: 'clockwork_gear', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
        }));
        const gearRGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(9, L.rGearR, L.rGearR * 0.76, 0.48), 0.028, 0.006, { axis: 'z', cornerRadius: 0.004 }));
        const gearRMesh = makeMesh('clockwork_gear_r', gearRGeo, matCopper);
        gearRPivot.add(gearRMesh);
        gearRGeo.dispose();
    }
    rivetGeo.dispose();

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.winBotY + 0.014, L.wallD * 0.5 + 0.055], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}