// Asset: modular_glass_door_frame | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m grid-locked architectural glass door module with glazed sidelights, articulated door leaf, and optional transom/canopy.

export const meta = {
    id: 'modular_glass_door_frame',
    name: 'Modular Glass Door Frame',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_door', 'tiling_wall', 'glass_partition'],
    sceneTags: ['modular', 'building', 'glass', 'door', 'frame', 'modern', 'office', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'anodized_slate', options: ['anodized_slate', 'brushed_silver', 'warm_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasTransomAndCanopy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Slate Glass Entry', values: { colorway: 'anodized_slate', accentColor: '', wallHeight: 3.0, hasTransomAndCanopy: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Compact Bare Frame', values: { colorway: 'anodized_slate', accentColor: '', wallHeight: 2.6, hasTransomAndCanopy: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Silver Open Entry', values: { colorway: 'brushed_silver', accentColor: '', wallHeight: 3.4, hasTransomAndCanopy: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Night Access Lit', values: { colorway: 'anodized_slate', accentColor: '#00E5FF', wallHeight: 3.2, hasTransomAndCanopy: true, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Warm Bronze Suite Door', values: { colorway: 'warm_bronze', accentColor: '#FF9E2C', wallHeight: 2.8, hasTransomAndCanopy: false, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['modular_glass_window_wall', 'modular_solid_corner_wall', 'modular_glass_partition_panel', 'modular_ceiling_beam_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['anodized_slate', 'brushed_silver', 'warm_bronze'], 'anodized_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasTransomAndCanopy = options.hasTransomAndCanopy !== undefined ? Boolean(options.hasTransomAndCanopy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasTransomAndCanopy, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        anodized_slate: { wall: '#DCE1E8', frame: '#3A424D', hardware: '#C4CDD8', rubber: '#262B32', glass: '#9AD6F2', led: '#00E5FF' },
        brushed_silver: { wall: '#E8ECEF', frame: '#7A8594', hardware: '#D6DEE6', rubber: '#2C3138', glass: '#A8DEF5', led: '#00E5FF' },
        warm_bronze: { wall: '#E4DDD3', frame: '#5E4B3C', hardware: '#D4A24C', rubber: '#2B2520', glass: '#9FD3E8', led: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.anodized_slate;
    const ledHex = resolveHex(accentColor, pal.led);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.26,
        corniceH: 0.16,
        headerBeamH: 0.10,
        dadoH: 0.42,
        outerPostW: 0.12,
        jambW: 0.08,
        doorW: 1.04,
        doorH: 2.12,
        thresholdH: 0.018,
        leafThick: 0.056,
        stileW: 0.088,
        topRailH: 0.095,
        midRailH: 0.085,
        botRailH: 0.22,
        rHandle: 0.015,
        rHinge: 0.014,
        rRod: 0.008,
        smoothness: roleProfile.smoothness || 2.5
    });

    const matWall = makeMat('mat_mod_wall', 'primary_surface', {
        color: pal.wall, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_mod_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.42, metalness: 0.36, hdrMetalness: 0.72,
        aoYRange: [0, L.wallH]
    });
    const matHardware = makeMat('mat_mod_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_mod_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.76, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_mod_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.34, side: THREE.FrontSide,
        depthWrite: false, transparentLayer: 'outer'
    });
    const matLed = makeMat('mat_mod_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.05,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.30,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_mod_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#232931';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9AD6F2';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ZONE 04', w * 0.5, h * 0.38, w - 40);
        ctx.fillStyle = '#8FD3F4';
        ctx.font = '600 24px sans-serif';
        ctx.fillText('ACCESS', w * 0.5, h * 0.68, w - 40);
    }, { width: 256, height: 128, roughness: 0.35, metalness: 0.15, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.anodized_slate;
        const lHex = rHex(applied.accentColor, p.led);
        if (matByName.mat_mod_wall) matByName.mat_mod_wall.color.set(p.wall);
        if (matByName.mat_mod_frame) matByName.mat_mod_frame.color.set(p.frame);
        if (matByName.mat_mod_hardware) matByName.mat_mod_hardware.color.set(p.hardware);
        if (matByName.mat_mod_rubber) matByName.mat_mod_rubber.color.set(p.rubber);
        if (matByName.mat_mod_glass) matByName.mat_mod_glass.color.set(p.glass);
        if (matByName.mat_mod_led) {
            matByName.mat_mod_led.color.set(lHex);
            setDayEmissive(matByName.mat_mod_led, lHex, 0.30);
            setNightEmissive(matByName.mat_mod_led, lHex, 1.50);
        }
    });

    const shaftH = L.wallH - L.corniceH;
    const sidelightW = (L.wallW * 0.5) - L.outerPostW - (L.doorW * 0.5 + L.jambW);
    const sidelightCenterX = L.doorW * 0.5 + L.jambW + sidelightW * 0.5;
    const outerPostCenterX = L.wallW * 0.5 - L.outerPostW * 0.5;
    const jambCenterX = L.doorW * 0.5 + L.jambW * 0.5;
    const innerSpanW = L.wallW - L.outerPostW * 2;

    const outerPostGeo = makeRoundedBox(L.outerPostW, shaftH, L.wallD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jambW, L.doorH, L.wallD + 0.024, 0.010, 1, L.smoothness));
    const dadoGeo = makeRoundedBox(sidelightW, L.dadoH, L.wallD - 0.02, 0.008, 1, L.smoothness);
    const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(sidelightW - 0.004, 0.036, L.wallD + 0.016, 0.007, 1, L.smoothness));
    const sideGlassH = L.doorH - L.dadoH - 0.036;
    const sideGlassGeo = new THREE.BoxGeometry(sidelightW - 0.012, sideGlassH - 0.012, 0.016);
    const sideMidRailGeo = makeRoundedBox(sidelightW - 0.004, 0.034, 0.044, 0.006, 1, L.smoothness);
    const sideBeadGeo = makeRoundedBox(sidelightW - 0.006, 0.022, 0.018, 0.004, 1, L.smoothness);
    const kickW = L.outerPostW + sidelightW - 0.008;
    const kickGeo = makeRoundedBox(kickW, 0.11, 0.014, 0.004, 1, L.smoothness);

    const pierLNodes = [];
    const pierRNodes = [];
    let signHostMesh = null;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bucket = sgn > 0 ? pierLNodes : pierRNodes;

        const outerPost = markNamedPart(makeMesh(`wall_outer_post_${tag}`, outerPostGeo, matWall));
        outerPost.position.set(sgn * outerPostCenterX, shaftH * 0.5, 0);
        animGroup.add(outerPost);
        bucket.push(outerPost);

        const jamb = markNamedPart(makeMesh(`door_jamb_${tag}`, jambGeo, matFrame));
        jamb.position.set(sgn * jambCenterX, L.doorH * 0.5, 0);
        animGroup.add(jamb);
        bucket.push(jamb);

        const dado = markNamedPart(makeMesh(`sidelight_dado_${tag}`, dadoGeo, matWall));
        dado.position.set(sgn * sidelightCenterX, L.dadoH * 0.5, 0);
        animGroup.add(dado);
        bucket.push(dado);
        if (sgn > 0) signHostMesh = dado;

        const sill = makeMesh(`sidelight_sill_${tag}`, sillGeo, matFrame);
        sill.position.set(sgn * sidelightCenterX, L.dadoH + 0.018, 0);
        animGroup.add(sill);

        const sideGlass = markNamedPart(makeMesh(`sidelight_glass_${tag}`, sideGlassGeo, matGlass, false));
        sideGlass.position.set(sgn * sidelightCenterX, L.dadoH + 0.036 + sideGlassH * 0.5, 0);
        animGroup.add(sideGlass);

        const sideMid = makeMesh(`sidelight_midrail_${tag}`, sideMidRailGeo, matFrame);
        sideMid.position.set(sgn * sidelightCenterX, L.dadoH + 0.036 + sideGlassH * 0.52, 0);
        animGroup.add(sideMid);

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'front' : 'back';
            const kick = makeMesh(`kickplate_${zTag}_${tag}`, kickGeo, matHardware);
            kick.position.set(sgn * (L.wallW * 0.5 - 0.004 - kickW * 0.5), 0.055, zSgn * (L.wallD * 0.5 + 0.005));
            animGroup.add(kick);

            const bead = makeMesh(`sidelight_bead_${zTag}_${tag}`, sideBeadGeo, matRubber);
            bead.position.set(sgn * sidelightCenterX, L.dadoH + 0.048, zSgn * 0.017);
            animGroup.add(bead);
        }
    }
    outerPostGeo.dispose();
    jambGeo.dispose();
    dadoGeo.dispose();
    sillGeo.dispose();
    sideGlassGeo.dispose();
    sideMidRailGeo.dispose();
    sideBeadGeo.dispose();
    kickGeo.dispose();

    const threshold = markNamedPart(makeMesh('door_threshold', makeRoundedBox(L.doorW + 0.02, L.thresholdH, L.wallD + 0.032, 0.004, 1, L.smoothness), matHardware));
    threshold.position.set(0, L.thresholdH * 0.5, 0);
    animGroup.add(threshold);

    const headerBeam = markNamedPart(makeMesh('wall_header_beam', bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW, L.headerBeamH, L.wallD + 0.024, 0.010, 1, L.smoothness)), matFrame));
    headerBeam.position.set(0, L.doorH + L.headerBeamH * 0.5, 0);
    animGroup.add(headerBeam);

    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.044, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }), matWall));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const corniceTrim = makeMesh('wall_cornice_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.012, 0.026, L.wallD + 0.064, 0.006, 1, L.smoothness)), matFrame);
    corniceTrim.position.set(0, L.wallH - L.corniceH + 0.016, 0);
    animGroup.add(corniceTrim);

    const headerLedStrip = markNamedPart(makeMesh('header_led_strip', makeRoundedBox(L.doorW - 0.08, 0.014, 0.018, 0.003, 1, 2.4), matLed, false));
    headerLedStrip.position.set(0, L.doorH + 0.006, L.wallD * 0.5 + 0.010);
    animGroup.add(headerLedStrip);

    const upperBayBotY = L.doorH + L.headerBeamH;
    const upperBayTopY = L.wallH - L.corniceH;
    const upperBayH = Math.max(0.18, upperBayTopY - upperBayBotY);
    const upperBayNodes = [headerBeam, cornice];

    if (hasTransomAndCanopy) {
        const transomGlass = markNamedPart(makeMesh('transom_glass', new THREE.BoxGeometry(innerSpanW - 0.02, upperBayH - 0.02, 0.016), matGlass, false));
        transomGlass.position.set(0, upperBayBotY + upperBayH * 0.5, 0);
        animGroup.add(transomGlass);

        const mullionGeo = makeRoundedBox(0.052, upperBayH, L.wallD * 0.45, 0.006, 1, L.smoothness);
        for (const [mi, mx] of [[1, -jambCenterX], [2, 0], [3, jambCenterX]]) {
            const mull = makeMesh(`transom_mullion_${mi}`, mullionGeo, matFrame);
            mull.position.set(mx, upperBayBotY + upperBayH * 0.5, 0);
            animGroup.add(mull);
        }
        mullionGeo.dispose();

        const canopyW = L.doorW + 0.34;
        const canopyD = 0.42;
        const canopyY = L.doorH + L.headerBeamH * 0.55;
        const canopyBrow = markNamedPart(makeMesh('entry_canopy_brow', bakeConvexEdgeHighlight(makeRoundedBox(canopyW, 0.036, canopyD, 0.008, 1, L.smoothness)), matFrame));
        canopyBrow.position.set(0, canopyY, L.wallD * 0.5 + canopyD * 0.5 - 0.01);
        animGroup.add(canopyBrow);

        const canopyGlass = makeMesh('entry_canopy_glass', new THREE.BoxGeometry(canopyW - 0.08, 0.014, canopyD - 0.08), matGlass, false);
        canopyGlass.position.set(0, canopyY + 0.016, L.wallD * 0.5 + canopyD * 0.5 - 0.01);
        animGroup.add(canopyGlass);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * (canopyW * 0.42);
            makeStrutBetween(`canopy_tie_rod_${tag}`, [rx, Math.min(L.wallH - L.corniceH - 0.04, canopyY + 0.28), L.wallD * 0.5], [rx, canopyY + 0.015, L.wallD * 0.5 + canopyD * 0.78], L.rRod, matHardware, { embed: 0.012, radialSeg: 8, parent: animGroup });
        }

        const readerBox = markNamedPart(makeMesh('rfid_reader_box', makeRoundedBox(0.082, 0.14, 0.034, 0.008, 1, L.smoothness), matFrame));
        readerBox.position.set(jambCenterX, 1.24, L.wallD * 0.5 + 0.022);
        const readerLed = makeMesh('rfid_reader_led', makeRoundedBox(0.048, 0.014, 0.008, 0.002, 1, 2.4), matLed, false);
        readerLed.position.set(jambCenterX, 1.28, L.wallD * 0.5 + 0.040);
        animGroup.add(readerBox, readerLed);
    } else {
        const spandrelFront = markNamedPart(makeMesh('upper_spandrel_front', makeRecessedPanel(innerSpanW, upperBayH, L.wallD * 0.5, 0.07, 0.032, 0.008, { upAxis: '+z' }), matWall));
        spandrelFront.position.set(0, upperBayBotY + upperBayH * 0.5, L.wallD * 0.25);
        const spandrelBack = markNamedPart(makeMesh('upper_spandrel_back', makeRecessedPanel(innerSpanW, upperBayH, L.wallD * 0.5, 0.07, 0.032, 0.008, { upAxis: '-z' }), matWall));
        spandrelBack.position.set(0, upperBayBotY + upperBayH * 0.5, -L.wallD * 0.25);
        animGroup.add(spandrelFront, spandrelBack);
        upperBayNodes.push(spandrelFront, spandrelBack);
    }

    const exitBox = makeMesh('exit_switch_box', makeRoundedBox(0.076, 0.11, 0.028, 0.006, 1, L.smoothness), matHardware);
    exitBox.position.set(jambCenterX, 1.20, -(L.wallD * 0.5 + 0.020));
    const exitLed = makeMesh('exit_switch_led', makeRoundedBox(0.034, 0.034, 0.008, 0.003, 1, 2.4), matLed, false);
    exitLed.position.set(jambCenterX, 1.20, -(L.wallD * 0.5 + 0.035));
    animGroup.add(exitBox, exitLed);

    if (signHostMesh) {
        mountSurfaceDecal('sign_plate_decal', signHostMesh, matSignDecal, [0.22, 0.11], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.02]
        });
    }

    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5 + 0.012, L.thresholdH + 0.006, L.wallD * 0.5 - 0.032], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

    const leafW = L.doorW - 0.024;
    const leafH = L.doorH - L.thresholdH - 0.016;
    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW, leafH, L.leafThick, 0.008, 1, L.smoothness));
    const stileL = markNamedPart(makeMesh('door_stile_l', stileGeo, matFrame));
    stileL.position.set(L.stileW * 0.5, leafH * 0.5, 0);
    const stileR = markNamedPart(makeMesh('door_stile_r', stileGeo, matFrame));
    stileR.position.set(leafW - L.stileW * 0.5, leafH * 0.5, 0);
    stileGeo.dispose();

    const innerLeafW = leafW - L.stileW * 2;
    const railTop = makeMesh('door_rail_top', makeRoundedBox(innerLeafW + 0.008, L.topRailH, L.leafThick, 0.007, 1, L.smoothness), matFrame);
    railTop.position.set(leafW * 0.5, leafH - L.topRailH * 0.5, 0);
    const railBot = makeMesh('door_rail_bot', makeRoundedBox(innerLeafW + 0.008, L.botRailH, L.leafThick, 0.007, 1, L.smoothness), matFrame);
    railBot.position.set(leafW * 0.5, L.botRailH * 0.5, 0);
    const railMid = makeMesh('door_rail_mid', makeRoundedBox(innerLeafW + 0.008, L.midRailH, L.leafThick + 0.008, 0.006, 1, L.smoothness), matFrame);
    railMid.position.set(leafW * 0.5, leafH * 0.47, 0);

    const doorGlassH = leafH - L.topRailH - L.botRailH + 0.012;
    const doorGlass = markNamedPart(makeMesh('door_glass_pane', new THREE.BoxGeometry(innerLeafW + 0.012, doorGlassH, 0.016), matGlass, false));
    doorGlass.position.set(leafW * 0.5, L.botRailH + (leafH - L.topRailH - L.botRailH) * 0.5, 0);
    doorOff.add(stileL, stileR, railTop, railBot, railMid, doorGlass);

    const doorKickGeo = makeRoundedBox(leafW - 0.016, L.botRailH - 0.036, 0.008, 0.003, 1, L.smoothness);
    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'front' : 'back';
        const dKick = makeMesh(`door_kickplate_${zTag}`, doorKickGeo, matHardware);
        dKick.position.set(leafW * 0.5, L.botRailH * 0.5, zSgn * (L.leafThick * 0.5 + 0.003));
        doorOff.add(dKick);
    }
    doorKickGeo.dispose();

    const handleX = leafW - L.stileW * 0.55;
    const handleY = leafH * 0.48;
    const handleLen = 0.46;
    const handleBarGeo = new THREE.CylinderGeometry(L.rHandle, L.rHandle, handleLen, 10);
    const standoffGeo = new THREE.CylinderGeometry(L.rHandle * 0.72, L.rHandle * 0.72, 0.056, 8);
    standoffGeo.rotateX(Math.PI * 0.5);

    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'front' : 'back';
        const bar = markNamedPart(makeMesh(`door_pull_handle_${zTag}`, handleBarGeo, matHardware));
        bar.position.set(handleX, handleY, zSgn * (L.leafThick * 0.5 + 0.048));
        doorOff.add(bar);
        for (const [si, sy] of [[1, handleY - 0.16], [2, handleY + 0.16]]) {
            const st = makeMesh(`door_handle_standoff_${zTag}_${si}`, standoffGeo, matHardware);
            st.position.set(handleX, sy, zSgn * (L.leafThick * 0.5 + 0.022));
            doorOff.add(st);
        }
    }
    handleBarGeo.dispose();
    standoffGeo.dispose();

    const hingeGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.088, 8);
    for (const [hi, hy] of [[1, 0.28], [2, leafH * 0.5], [3, leafH - 0.26]]) {
        const hMesh = makeMesh(`door_hinge_${hi}`, hingeGeo, matHardware);
        hMesh.position.set(0.0, hy, L.leafThick * 0.45);
        doorOff.add(hMesh);
    }
    hingeGeo.dispose();

    const closerBody = makeMesh('door_closer_body', makeRoundedBox(0.22, 0.048, 0.046, 0.006, 1, L.smoothness), matHardware);
    closerBody.position.set(0.24, leafH - L.topRailH * 0.5, -(L.leafThick * 0.5 + 0.022));
    doorOff.add(closerBody);

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [sidelightCenterX, 1.48, L.wallD * 0.5 + 0.005], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pierLNodes, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierRNodes, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(upperBayNodes, { name: 'col_header_beam', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([stileL, stileR, railTop, railBot], { name: 'col_door_leaf', type: 'box', parentNode: doorOff, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}