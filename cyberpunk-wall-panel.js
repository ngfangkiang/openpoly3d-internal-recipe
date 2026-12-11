// Asset: cyberpunk_wall_panel | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m grid-locked modular cyberpunk corridor wall with articulated service hatch, conduits & neon sign bar.
export const meta = {
    id: 'cyberpunk_wall_panel',
    name: 'Cyberpunk Wall Panel',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_hatch', 'tiling_wall', 'wall_mount_surface'],
    sceneTags: ['cyberpunk', 'scifi', 'wall', 'panel', 'modular', 'corridor', 'neon', 'tech'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neo_slate', options: ['neo_slate', 'corp_titanium', 'rust_alley'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasConduitPipes: { type: 'boolean', group: 'structure', default: true },
        hasNeonBanner: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Neo Slate Tech Wall',
            values: { colorway: 'neo_slate', accentColor: '', wallHeight: 3.0, hasConduitPipes: true, hasNeonBanner: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Bulkhead',
            values: { colorway: 'neo_slate', accentColor: '', wallHeight: 2.6, hasConduitPipes: false, hasNeonBanner: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Corp Service Bay',
            values: { colorway: 'corp_titanium', accentColor: '', wallHeight: 3.4, hasConduitPipes: true, hasNeonBanner: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Neon Night Corridor',
            values: { colorway: 'neo_slate', accentColor: '#00E5FF', wallHeight: 3.0, hasConduitPipes: true, hasNeonBanner: false, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Rust Alley Sign Wall',
            values: { colorway: 'rust_alley', accentColor: '#FF3B6B', wallHeight: 3.2, hasConduitPipes: false, hasNeonBanner: true, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['cyberpunk_corner_pillar', 'cyberpunk_airlock_door', 'cyberpunk_floor_grate', 'cyberpunk_neon_kiosk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neo_slate', 'corp_titanium', 'rust_alley'], 'neo_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasConduitPipes = options.hasConduitPipes !== undefined ? Boolean(options.hasConduitPipes) : true;
    const hasNeonBanner = options.hasNeonBanner !== undefined ? Boolean(options.hasNeonBanner) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasConduitPipes, hasNeonBanner, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        neo_slate: { armor: '#38414F', dado: '#252B35', trim: '#525C6E', metal: '#A8B6C6', hazard: '#E8A828', glow: '#00E5FF', glass: '#6FD8F5' },
        corp_titanium: { armor: '#C8D1DC', dado: '#46505E', trim: '#6B7788', metal: '#B8C4D0', hazard: '#FF6B2B', glow: '#2F8CFF', glass: '#8FD3F4' },
        rust_alley: { armor: '#4B4543', dado: '#2F2C2B', trim: '#6E503E', metal: '#8C8078', hazard: '#D97B29', glow: '#FF3B6B', glass: '#A0B8C8' }
    };
    const pal = PALETTES[colorway] || PALETTES.neo_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bayBotY = 0.82;
    const bayH = 1.04;
    const dadoH = 0.44;
    const corniceH = 0.26;
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.30,
        dadoH,
        corniceH,
        bayW: 0.92,
        bayH,
        bayBotY,
        bayTopY: bayBotY + bayH,
        bayCenterY: bayBotY + bayH * 0.5,
        pierW: (2.0 - 0.92) * 0.5,
        rPipe: 0.036,
        rHinge: 0.022,
        rRivet: 0.015,
        smooth: roleProfile.smoothness || 2.4
    });

    const matArmor = makeMat('mat_cp_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.66, metalness: 0.14,
        microTexture: true, microKind: 'panel_lines', aoYRange: [0, L.wallH]
    });
    const matDado = makeMat('mat_cp_dado', 'stone_mineral', {
        color: pal.dado, roughness: 0.86, metalness: 0.04,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_cp_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.38, hdrMetalness: 0.72,
        aoYRange: [0, L.wallH]
    });
    const matMetal = makeMat('mat_cp_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matHazard = makeMat('mat_cp_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.72, metalness: 0.05
    });
    const matGlass = makeMat('mat_cp_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.46, depthWrite: false
    });
    const matGlow = makeMat('mat_cp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matHatchDecal = makeCanvasDecal('mat_cp_hatch_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(220, 238, 255, 0.82)';
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(28, 28, w - 56, 36);
        ctx.fillStyle = '#181C24';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('CAUTION // HV-BUS 480V', 42, 54, w - 84);
        ctx.fillStyle = 'rgba(235, 245, 255, 0.92)';
        ctx.font = 'bold 54px monospace';
        ctx.fillText('SEC-09', 42, 134, w - 84);
        ctx.fillStyle = glowHex;
        ctx.fillRect(42, 154, w - 84, 8);
        ctx.fillStyle = 'rgba(210, 226, 242, 0.78)';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('AUX RELAY // NODE 04-B', 42, 198, w - 84);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.10, transparent: true, polygonOffset: true });

    const matBannerDecal = makeCanvasDecal('mat_cp_banner_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'cyber_neon_grid', {
            bgColor: '#121822', primaryColor: glowHex, accentColor: pal.hazard, transparentBg: false
        });
        ctx.fillStyle = '#EAF7FF';
        ctx.font = 'bold 42px monospace';
        ctx.fillText('SECTOR 09 // TRANSIT', 36, h * 0.60, w - 72);
    }, {
        width: 512, height: 128, roughness: 0.22, metalness: 0.08, transparent: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neo_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cp_armor) matByName.mat_cp_armor.color.set(p.armor);
        if (matByName.mat_cp_dado) matByName.mat_cp_dado.color.set(p.dado);
        if (matByName.mat_cp_trim) matByName.mat_cp_trim.color.set(p.trim);
        if (matByName.mat_cp_metal) matByName.mat_cp_metal.color.set(p.metal);
        if (matByName.mat_cp_hazard) matByName.mat_cp_hazard.color.set(p.hazard);
        if (matByName.mat_cp_glow) {
            matByName.mat_cp_glow.color.set(g);
            setDayEmissive(matByName.mat_cp_glow, g, 0.35);
            setNightEmissive(matByName.mat_cp_glow, g, 1.55);
        }
        if (matByName.mat_cp_banner_decal) {
            setDayEmissive(matByName.mat_cp_banner_decal, g, 0.28);
            setNightEmissive(matByName.mat_cp_banner_decal, g, 0.95);
        }
    });

    // 1. Primary 2.000m Grid-Locked Structural Tiers (flatAxes: ['x'] for seamless tiling)
    const dadoMesh = markNamedPart(makeMesh(
        'wall_dado_base',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.04, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matDado
    ));
    dadoMesh.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);

    const corniceMesh = markNamedPart(makeMesh(
        'wall_cornice_beam',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.06, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceMesh);

    const midH = L.wallH - L.dadoH - L.corniceH;
    const pierGeo = makeRoundedBox(L.pierW, midH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const armorPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.08, midH - 0.14, 0.032, 0.010, 2, L.smooth));
    const dadoBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.08, 0.18, 0.032, 0.010, 1, L.smooth));
    const rearBraceGeo = makeRoundedBox(0.09, midH - 0.08, 0.045, 0.010, 1, L.smooth);
    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.016, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.wallW * 0.5 - L.pierW * 0.5);

        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matArmor));
        pier.position.set(px, L.dadoH + midH * 0.5, 0);
        animGroup.add(pier);

        const armorPlate = makeMesh(`pier_armor_plate_${tag}`, armorPlateGeo, matTrim);
        armorPlate.position.set(px, L.dadoH + midH * 0.5, L.wallD * 0.5 + 0.014);
        animGroup.add(armorPlate);

        const bumper = makeMesh(`dado_bumper_${tag}`, dadoBumperGeo, matTrim);
        bumper.position.set(px, 0.18, (L.wallD + 0.04) * 0.5 + 0.014);
        animGroup.add(bumper);

        const rearBrace = makeMesh(`rear_structural_brace_${tag}`, rearBraceGeo, matTrim);
        rearBrace.position.set(px, L.dadoH + midH * 0.5, -L.wallD * 0.5 - 0.018);
        animGroup.add(rearBrace);

        for (const [ri, ry] of [[1, L.dadoH + 0.24], [2, L.wallH - L.corniceH - 0.24]]) {
            const rivet = makeMesh(`pier_rivet_${tag}_${ri}`, rivetGeo, matMetal);
            rivet.rotation.x = Math.PI * 0.5;
            rivet.position.set(px, ry, L.wallD * 0.5 + 0.032);
            animGroup.add(rivet);
        }
    }
    pierGeo.dispose();
    armorPlateGeo.dispose();
    dadoBumperGeo.dispose();
    rearBraceGeo.dispose();
    rivetGeo.dispose();

    // Central apron (below bay) & header (above bay) cleanly framing the recessed service bay
    const apronH = L.bayBotY - L.dadoH;
    const apronMesh = markNamedPart(makeMesh(
        'wall_center_apron',
        makeRoundedBox(L.bayW, apronH, L.wallD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matArmor
    ));
    apronMesh.position.set(0, L.dadoH + apronH * 0.5, 0);
    animGroup.add(apronMesh);

    const headerH = L.wallH - L.corniceH - L.bayTopY;
    const headerMesh = markNamedPart(makeMesh(
        'wall_center_header',
        makeRoundedBox(L.bayW, headerH, L.wallD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matArmor
    ));
    headerMesh.position.set(0, L.bayTopY + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const hazardStrip = markNamedPart(makeMesh(
        'dado_hazard_band',
        makeRoundedBox(L.bayW - 0.04, 0.068, 0.022, 0.006, 1, L.smooth),
        matHazard
    ));
    hazardStrip.position.set(0, L.dadoH - 0.09, (L.wallD + 0.04) * 0.5 + 0.009);
    animGroup.add(hazardStrip);

    // Top-down cornice detail (strictly inset within |x| <= 0.96)
    const topTrough = markNamedPart(makeMesh(
        'cornice_cable_trough',
        makeRecessedPanel(1.76, 0.055, 0.18, 0.028, 0.036, 0.006, { upAxis: '+y' }),
        matDado
    ));
    topTrough.position.set(0, L.wallH + 0.022, 0);
    animGroup.add(topTrough);

    const topBracketGeo = makeRoundedBox(0.08, 0.044, 0.22, 0.008, 1, L.smooth);
    for (const sgn of [-1, 1]) {
        const tb = makeMesh(`cornice_tie_bracket_${sgn > 0 ? 'l' : 'r'}`, topBracketGeo, matMetal);
        tb.position.set(sgn * 0.64, L.wallH + 0.026, 0);
        animGroup.add(tb);
    }
    topBracketGeo.dispose();

    // 2. Recessed Service Bay (recessDepth = 0.20m >= 0.18m) & Internal Tech Modules
    const serviceBay = markNamedPart(makeMesh(
        'service_bay_alcove',
        makeRecessedPanel(L.bayW - 0.012, L.bayH - 0.012, 0.26, 0.052, 0.20, 0.010),
        matDado
    ));
    serviceBay.position.set(0, L.bayCenterY, 0.015);
    serviceBay.userData.aoOccluder = false;
    animGroup.add(serviceBay);

    const busBar = makeMesh('bay_power_busbar', makeRoundedBox(L.bayW - 0.16, 0.06, 0.05, 0.008, 1, L.smooth), matMetal);
    busBar.position.set(0, L.bayCenterY + 0.34, -0.01);
    animGroup.add(busBar);

    const capGeo = makeRoundedBox(0.18, 0.52, 0.08, 0.012, 2, L.smooth);
    const coreGeo = makeRoundedBox(0.05, 0.34, 0.024, 0.006, 1, L.smooth);
    for (const [ci, cx] of [[1, -0.24], [2, 0.0], [3, 0.24]]) {
        const cap = makeMesh(`bay_capacitor_${ci}`, capGeo, matTrim);
        cap.position.set(cx, L.bayCenterY - 0.06, -0.015);
        const core = makeMesh(`bay_core_led_${ci}`, coreGeo, matGlow, false);
        core.position.set(cx, L.bayCenterY - 0.06, 0.032);
        animGroup.add(cap, core);
    }
    capGeo.dispose();
    coreGeo.dispose();

    const bayGlass = makeMesh('bay_glass_shield', makeRoundedBox(L.bayW - 0.16, 0.18, 0.014, 0.004, 1, L.smooth), matGlass, false);
    bayGlass.position.set(0, L.bayCenterY - 0.36, 0.06);
    animGroup.add(bayGlass);

    // 3. Back-3/4 Rear Facade Detail (Ventilation Louvers & Cable Tray)
    const rearLouverFrame = markNamedPart(makeMesh(
        'rear_vent_housing',
        makeRecessedPanel(L.bayW - 0.08, L.bayH - 0.12, 0.06, 0.045, 0.038, 0.008, { upAxis: '-z' }),
        matTrim
    ));
    rearLouverFrame.position.set(0, L.bayCenterY, -L.wallD * 0.5 - 0.024);
    animGroup.add(rearLouverFrame);

    const slatGeo = makeRoundedBox(L.bayW - 0.20, 0.042, 0.036, 0.006, 1, L.smooth);
    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`rear_vent_slat_${i + 1}`, slatGeo, matMetal);
        slat.rotation.x = 0.28;
        slat.position.set(0, L.bayCenterY - 0.27 + i * 0.18, -L.wallD * 0.5 - 0.032);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    const rearTray = makeMesh('rear_cable_tray', makeRoundedBox(1.86, 0.08, 0.05, 0.008, 1, L.smooth), matDado);
    rearTray.position.set(0, L.dadoH + 0.18, -L.wallD * 0.5 - 0.02);
    animGroup.add(rearTray);

    // 4. Hinged Armored Service Hatch (Zeroed Rest Pose + Offset Group)
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.bayW * 0.5 + 0.032, L.bayCenterY, L.wallD * 0.5 + 0.012], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'hatch_open_offset', { rot: [0, -openAmount * 1.65, 0] });

    const leafW = L.bayW - 0.064;
    const leafH = L.bayH - 0.064;
    const hatchLeaf = markNamedPart(makeMesh(
        'hatch_door_leaf',
        makeRoundedBox(leafW, leafH, 0.046, 0.012, 2, L.smooth),
        matArmor
    ));
    hatchLeaf.position.set(leafW * 0.5, 0, 0.022);
    doorOff.add(hatchLeaf);

    const hatchArmor = makeMesh(
        'hatch_armor_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(leafW - 0.10, leafH - 0.12, 0.022, 0.008, 2, L.smooth)),
        matTrim
    );
    hatchArmor.position.set(leafW * 0.5, 0, 0.052);
    doorOff.add(hatchArmor);

    const hingeGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.11, 8);
    for (const [hi, hy] of [[1, -0.30], [2, 0.30]]) {
        const hinge = makeMesh(`hatch_hinge_knuckle_${hi}`, hingeGeo, matMetal);
        hinge.position.set(0, hy, 0.016);
        doorOff.add(hinge);
    }
    hingeGeo.dispose();

    const handleBar = makeMesh('hatch_pull_handle', makeRoundedBox(0.036, 0.24, 0.048, 0.008, 1, L.smooth), matMetal);
    handleBar.position.set(leafW - 0.09, 0, 0.078);
    doorOff.add(handleBar);

    const latchBlock = makeMesh('hatch_lock_latch', makeRoundedBox(0.065, 0.085, 0.028, 0.006, 1, L.smooth), matHazard);
    latchBlock.position.set(leafW - 0.09, -0.18, 0.068);
    doorOff.add(latchBlock);

    const hatchVisor = makeMesh('hatch_visor_slit', makeRoundedBox(leafW * 0.56, 0.08, 0.016, 0.005, 1, L.smooth), matGlass, false);
    hatchVisor.position.set(leafW * 0.44, 0.31, 0.066);
    doorOff.add(hatchVisor);

    const hatchLed = makeMesh('hatch_status_led', makeRoundedBox(0.14, 0.022, 0.016, 0.004, 1, L.smooth), matGlow, false);
    hatchLed.position.set(leafW * 0.44, -0.34, 0.068);
    doorOff.add(hatchLed);

    mountSurfaceDecal('decal_hatch_stencil', hatchArmor, matHatchDecal, [leafW * 0.66, 0.32], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: doorOff
    });

    // 5. Structure Knob A: Vertical Industrial Power Conduits & Clamps
    if (hasConduitPipes) {
        const clampGeo = makeRoundedBox(0.11, 0.044, 0.09, 0.008, 1, L.smooth);
        const topY = L.wallH - L.corniceH - 0.04;
        const botY = L.dadoH + 0.04;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cx = sgn * 0.78;
            const pipeGeo = makeTaperedTube(
                [[cx, botY, L.wallD * 0.5 + 0.015], [cx, botY + 0.08, L.wallD * 0.5 + 0.068], [cx, topY - 0.08, L.wallD * 0.5 + 0.068], [cx, topY, L.wallD * 0.5 + 0.015]],
                L.rPipe, 18, 8
            );
            const pipeMesh = markNamedPart(makeMesh(`conduit_pipe_${tag}`, pipeGeo, matMetal));
            animGroup.add(pipeMesh);
            pipeGeo.dispose();

            for (const [ci, cy] of [[1, botY + 0.42], [2, topY - 0.42]]) {
                const cMesh = makeMesh(`conduit_clamp_${tag}_${ci}`, clampGeo, matDado);
                cMesh.position.set(cx, cy, L.wallD * 0.5 + 0.048);
                animGroup.add(cMesh);
            }
        }
        clampGeo.dispose();

        const jBox = markNamedPart(makeMesh('conduit_junction_box', makeRoundedBox(0.18, 0.22, 0.095, 0.010, 1, L.smooth), matTrim));
        jBox.position.set(-0.78, L.bayCenterY, L.wallD * 0.5 + 0.058);
        const jLed = makeMesh('conduit_junction_led', makeRoundedBox(0.06, 0.022, 0.016, 0.004, 1, L.smooth), matGlow, false);
        jLed.position.set(-0.78, L.bayCenterY + 0.055, L.wallD * 0.5 + 0.11);
        animGroup.add(jBox, jLed);
    }

    // 6. Structure Knob B: Overhead Neon Corridor Sign Bar
    if (hasNeonBanner) {
        const bannerY = L.wallH - L.corniceH - 0.20;
        const bannerHousing = markNamedPart(makeMesh(
            'neon_banner_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(1.48, 0.22, 0.09, 0.012, 2, L.smooth)),
            matDado
        ));
        bannerHousing.position.set(0, bannerY, L.wallD * 0.5 + 0.075);
        animGroup.add(bannerHousing);

        const bannerNeonBar = makeMesh('neon_banner_strip', makeRoundedBox(1.36, 0.026, 0.022, 0.005, 1, L.smooth), matGlow, false);
        bannerNeonBar.position.set(0, bannerY - 0.115, L.wallD * 0.5 + 0.105);
        animGroup.add(bannerNeonBar);

        const brkGeo = makeRoundedBox(0.06, 0.08, 0.10, 0.008, 1, L.smooth);
        for (const sgn of [-1, 1]) {
            const brk = makeMesh(`neon_banner_bracket_${sgn > 0 ? 'l' : 'r'}`, brkGeo, matMetal);
            brk.position.set(sgn * 0.58, bannerY, L.wallD * 0.5 + 0.025);
            animGroup.add(brk);
        }
        brkGeo.dispose();

        mountSurfaceDecal('decal_neon_banner', bannerHousing, matBannerDecal, [1.34, 0.16], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    // 7. Standard 2m Modular Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.bayTopY + 0.28, L.wallD * 0.5 + 0.01], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, L.bayCenterY, 0.02], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_wall_panel', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}