// Asset: modular_glass_door | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m seamless modular commercial double glass entrance with transom, canopy, and RFID access hardware.
// Archetype: modular_2m_kit | Rig: hinge_mechanism | Align: locked (2.000m grid)

export const meta = {
    id: 'modular_glass_door',
    name: 'Modular Glass Door',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_glass_door', 'tiling_wall'],
    sceneTags: ['modern', 'glass', 'door', 'modular', 'architectural', 'building', 'storefront'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'anodized_graphite', options: ['anodized_graphite', 'brushed_silver', 'warm_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasTransomAndCanopy: { type: 'boolean', group: 'structure', default: true },
        hasAccessKeypad: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Graphite Storefront Entry',
            values: { colorway: 'anodized_graphite', accentColor: '', wallHeight: 3.0, hasTransomAndCanopy: true, hasAccessKeypad: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Compact Minimal Glass Door',
            values: { colorway: 'brushed_silver', accentColor: '', wallHeight: 2.6, hasTransomAndCanopy: false, hasAccessKeypad: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Bronze Open Entry',
            values: { colorway: 'warm_bronze', accentColor: '', wallHeight: 3.4, hasTransomAndCanopy: true, hasAccessKeypad: true, openAmount: 0.7, nightMode: false }
        },
        night_or_state: {
            label: 'Night Illuminated Entry',
            values: { colorway: 'anodized_graphite', accentColor: '#00E5FF', wallHeight: 3.0, hasTransomAndCanopy: true, hasAccessKeypad: false, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Silver Security Corridor Door',
            values: { colorway: 'brushed_silver', accentColor: '#FF9E2C', wallHeight: 3.2, hasTransomAndCanopy: false, hasAccessKeypad: true, openAmount: 0.5, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_glass_curtain_wall',
        'modular_corner_pillar_panel',
        'modular_recessed_window_wall',
        'modular_lobby_reception_desk'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['anodized_graphite', 'brushed_silver', 'warm_bronze'], 'anodized_graphite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasTransomAndCanopy = options.hasTransomAndCanopy !== undefined ? Boolean(options.hasTransomAndCanopy) : true;
    const hasAccessKeypad = options.hasAccessKeypad !== undefined ? Boolean(options.hasAccessKeypad) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasTransomAndCanopy, hasAccessKeypad, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        anodized_graphite: {
            wall: '#D8DDE4',
            frame: '#323842',
            steel: '#B8C4D0',
            gasket: '#232830',
            glass: '#8FD3F4',
            led: '#00E5FF'
        },
        brushed_silver: {
            wall: '#E6EAEF',
            frame: '#7D8794',
            steel: '#CBD4DE',
            gasket: '#2D333C',
            glass: '#A4DCF8',
            led: '#4DD0E1'
        },
        warm_bronze: {
            wall: '#DFD7CC',
            frame: '#5C4636',
            steel: '#D4A24C',
            gasket: '#2B241E',
            glass: '#99D2E8',
            led: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.anodized_graphite;
    const ledHex = resolveHex(accentColor, pal.led);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.28,
        corniceH: 0.16,
        dadoH: 0.30,
        doorW: 1.24,
        doorH: 2.12,
        pierW: 0.38,
        headerH: wallHeight - 0.16 - 2.12,
        jambW: 0.048,
        leafW: 0.562,
        leafH: 2.052,
        leafD: 0.048,
        stileW: 0.056,
        topRailH: 0.072,
        botRailH: 0.165,
        midRailH: 0.046,
        midRailY: 0.96,
        canopyW: 1.62,
        canopyProj: 0.54,
        canopyY: 2.18,
        smooth: roleProfile.smoothness || 2.5
    });

    const matWall = makeMat('mat_door_wall', 'primary_surface', {
        color: pal.wall,
        roughness: 0.86,
        metalness: 0.02,
        microTexture: true,
        microKind: 'panel_lines',
        aoYRange: [0, L.wallH]
    });
    const matFrame = makeMat('mat_door_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.86,
        aoYRange: [0, L.wallH]
    });
    const matSteel = makeMat('mat_door_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matGasket = makeMat('mat_door_gasket', 'secondary_trim', {
        color: pal.gasket,
        roughness: 0.82,
        metalness: 0.02,
        microTexture: true,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_door_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.36,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matLed = makeMat('mat_door_led', 'emissive_core', {
        color: ledHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: ledHex,
        emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: ledHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: ledHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matHeaderSign = makeCanvasDecal('mat_entry_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E242D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#B8C4D0';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ENTRANCE  01', w * 0.5, h * 0.52, w - 48);
    }, {
        width: 512,
        height: 128,
        roughness: 0.38,
        metalness: 0.18,
        transparent: false,
        dayEmissive: '#000000',
        dayEmissiveIntensity: 0.0,
        nightEmissive: ledHex,
        nightEmissiveIntensity: 0.35,
        nightUseAccent: true
    });

    const matKeypadFace = makeCanvasDecal('mat_keypad_decal', (ctx, w, h) => {
        ctx.fillStyle = '#191E26';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#0D2A36';
        ctx.fillRect(28, 26, w - 56, 86);
        ctx.fillStyle = '#8FD3F4';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ACCESS', w * 0.5, 69, w - 72);
        const cols = 3;
        const rows = 4;
        const bw = 48;
        const bh = 38;
        const gx = (w - cols * bw) / (cols + 1);
        const startY = 136;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                ctx.fillStyle = r === 3 && c === 2 ? '#3FB950' : '#3C4552';
                ctx.fillRect(gx + c * (bw + gx), startY + r * (bh + 14), bw, bh);
            }
        }
    }, {
        width: 256,
        height: 384,
        roughness: 0.28,
        metalness: 0.12,
        transparent: false,
        dayEmissive: ledHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: ledHex,
        nightEmissiveIntensity: 0.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.anodized_graphite;
        const lHex = rHex(applied.accentColor, p.led);
        if (matByName.mat_door_wall) matByName.mat_door_wall.color.set(p.wall);
        if (matByName.mat_door_frame) matByName.mat_door_frame.color.set(p.frame);
        if (matByName.mat_door_steel) matByName.mat_door_steel.color.set(p.steel);
        if (matByName.mat_door_gasket) matByName.mat_door_gasket.color.set(p.gasket);
        if (matByName.mat_door_glass) matByName.mat_door_glass.color.set(p.glass);
        if (matByName.mat_door_led) {
            matByName.mat_door_led.color.set(lHex);
            setDayEmissive(matByName.mat_door_led, lHex, 0.28);
            setNightEmissive(matByName.mat_door_led, lHex, 1.45);
        }
        if (matByName.mat_entry_sign_decal) {
            setNightEmissive(matByName.mat_entry_sign_decal, lHex, 0.35);
        }
        if (matByName.mat_keypad_decal) {
            setDayEmissive(matByName.mat_keypad_decal, lHex, 0.12);
            setNightEmissive(matByName.mat_keypad_decal, lHex, 0.55);
        }
    });

    // 1. Primary Structural Piers, Dado Kickplates, Reveals & Cornice (Locked 2.000m Grid)
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.pierW, pierH, L.wallD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.pierW - 0.02, L.dadoH, L.wallD + 0.024, 0.008, 1, L.smooth);
    const revealGeo = makeRoundedBox(0.024, pierH - L.dadoH - 0.04, 0.012, 0.004, 1, L.smooth);

    const pierMeshes = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const px = sgn * (L.wallW * 0.5 - L.pierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matWall));
        pier.position.set(px, pierH * 0.5, 0);
        animGroup.add(pier);
        pierMeshes[tag] = pier;

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matFrame);
        dado.position.set(px, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        for (const zSgn of [-1, 1]) {
            const sideTag = zSgn > 0 ? 'front' : 'back';
            const rev = makeMesh(`wall_reveal_${sideTag}_${tag}`, revealGeo, matFrame);
            rev.position.set(px + sgn * 0.04, L.dadoH + (pierH - L.dadoH) * 0.5, zSgn * (L.wallD * 0.5 + 0.006));
            animGroup.add(rev);
        }
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    revealGeo.dispose();

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.04, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] })),
        matFrame
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    // 2. Transom Header Assembly (Hollow Glazed Upper Transom between Piers)
    const transomBotBeamH = 0.08;
    const transomTopBeamH = 0.10;
    const transomGlassH = Math.max(0.10, L.headerH - transomBotBeamH - transomTopBeamH);

    const headerSill = markNamedPart(makeMesh(
        'transom_sill_beam',
        makeRoundedBox(L.doorW, transomBotBeamH, L.wallD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matFrame
    ));
    headerSill.position.set(0, L.doorH + transomBotBeamH * 0.5, 0);
    animGroup.add(headerSill);

    const headerTop = markNamedPart(makeMesh(
        'transom_top_beam',
        makeRoundedBox(L.doorW, transomTopBeamH, L.wallD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matWall
    ));
    headerTop.position.set(0, pierH - transomTopBeamH * 0.5, 0);
    animGroup.add(headerTop);

    const transomCenterY = L.doorH + transomBotBeamH + transomGlassH * 0.5;
    const transomGlass = markNamedPart(makeMesh(
        'transom_glass_pane',
        makeRoundedBox(L.doorW - 0.06, transomGlassH - 0.016, 0.022, 0.004, 1, 2.2),
        matGlass,
        false
    ));
    transomGlass.position.set(0, transomCenterY, 0);
    animGroup.add(transomGlass);

    const tJambGeo = makeRoundedBox(0.036, transomGlassH, L.wallD * 0.68, 0.006, 1, L.smooth);
    for (const sgn of [-1, 1]) {
        const tj = makeMesh(`transom_side_frame_${sgn < 0 ? 'l' : 'r'}`, tJambGeo, matFrame);
        tj.position.set(sgn * (L.doorW * 0.5 - 0.018), transomCenterY, 0);
        animGroup.add(tj);
    }
    tJambGeo.dispose();

    const signPlate = makeMesh('entry_sign_plate', makeRoundedBox(0.56, 0.12, 0.018, 0.005, 1, L.smooth), matFrame);
    signPlate.position.set(0, L.doorH + transomBotBeamH * 0.5, L.wallD * 0.5 + 0.012);
    animGroup.add(signPlate);
    mountSurfaceDecal('entry_sign_decal', signPlate, matHeaderSign, [0.52, 0.10], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // 3. Doorway Jamb Surround & Ribbed Stainless Threshold Sill
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jambW, L.doorH, L.wallD + 0.016, 0.006, 1, L.smooth));
    for (const sgn of [-1, 1]) {
        const jamb = markNamedPart(makeMesh(`door_jamb_${sgn < 0 ? 'l' : 'r'}`, jambGeo, matFrame));
        jamb.position.set(sgn * (L.doorW * 0.5 - L.jambW * 0.5), L.doorH * 0.5, 0);
        animGroup.add(jamb);
    }
    jambGeo.dispose();

    const headJamb = makeMesh(
        'door_jamb_head',
        makeRoundedBox(L.doorW - L.jambW * 2, 0.044, L.wallD + 0.016, 0.006, 1, L.smooth),
        matFrame
    );
    headJamb.position.set(0, L.doorH - 0.022, 0);
    animGroup.add(headJamb);

    const thresholdSill = markNamedPart(makeMesh(
        'door_threshold_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.012, 0.022, L.wallD + 0.044, 0.005, 1, L.smooth)),
        matSteel
    ));
    thresholdSill.position.set(0, 0.011, 0);
    animGroup.add(thresholdSill);

    const ribGeo = makeRoundedBox(L.doorW - 0.12, 0.006, 0.016, 0.002, 1, 2.2);
    for (const [ri, rz] of [-0.075, 0, 0.075].entries()) {
        const rib = makeMesh(`threshold_rib_${ri + 1}`, ribGeo, matGasket);
        rib.position.set(0, 0.024, rz);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 4. Articulated Double Glass Door Leaves (Zeroed Pivots + Offset Groups + Dual-Side Handles & Closers)
    const leafCenterY = 0.032 + L.leafH * 0.5;
    const innerGlassW = L.leafW - L.stileW * 2;
    const lowerGlassH = L.midRailY - L.midRailH * 0.5 - (0.032 + L.botRailH);
    const upperGlassH = (0.032 + L.leafH - L.topRailH) - (L.midRailY + L.midRailH * 0.5);

    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW, L.leafH, L.leafD, 0.006, 1, L.smooth));
    const topRailGeo = makeRoundedBox(innerGlassW + 0.008, L.topRailH, L.leafD, 0.006, 1, L.smooth);
    const botRailGeo = makeRoundedBox(innerGlassW + 0.008, L.botRailH, L.leafD + 0.006, 0.006, 1, L.smooth);
    const midRailGeo = makeRoundedBox(innerGlassW + 0.008, L.midRailH, L.leafD + 0.008, 0.005, 1, L.smooth);
    const upperGlassGeo = makeRoundedBox(innerGlassW + 0.004, upperGlassH + 0.006, 0.018, 0.003, 1, 2.2);
    const lowerGlassGeo = makeRoundedBox(innerGlassW + 0.004, lowerGlassH + 0.006, 0.018, 0.003, 1, 2.2);
    const gasketGeo = makeRoundedBox(0.010, L.leafH - 0.02, L.leafD * 0.72, 0.003, 1, 2.2);
    const hingeGeo = makeRoundedBox(0.028, 0.095, 0.028, 0.006, 1, 2.4);
    const closerBodyGeo = makeRoundedBox(0.18, 0.048, 0.044, 0.006, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const dir = -sgn;
        const pivotX = sgn * (L.doorW * 0.5 - L.jambW - 0.006);
        const pivotZ = L.wallD * 0.5 - 0.042;
        const openRad = sgn < 0 ? -openAmount * 1.45 : openAmount * 1.45;

        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [pivotX, 0, pivotZ], {
            role: 'door_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: sgn < 0 ? { y: [-100, 0] } : { y: [0, 100] },
            defaultOpenRatio: openAmount
        }));

        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, openRad, 0] });

        const hingeStile = markNamedPart(makeMesh(`door_stile_hinge_${tag}`, stileGeo, matFrame));
        hingeStile.position.set(dir * (L.stileW * 0.5), leafCenterY, 0);
        doorOff.add(hingeStile);

        const lockStile = makeMesh(`door_stile_lock_${tag}`, stileGeo, matFrame);
        lockStile.position.set(dir * (L.leafW - L.stileW * 0.5), leafCenterY, 0);
        doorOff.add(lockStile);

        const topRail = makeMesh(`door_rail_top_${tag}`, topRailGeo, matFrame);
        topRail.position.set(dir * (L.leafW * 0.5), 0.032 + L.leafH - L.topRailH * 0.5, 0);
        doorOff.add(topRail);

        const botRail = makeMesh(`door_rail_bot_${tag}`, botRailGeo, matSteel);
        botRail.position.set(dir * (L.leafW * 0.5), 0.032 + L.botRailH * 0.5, 0);
        doorOff.add(botRail);

        const midRail = makeMesh(`door_rail_mid_${tag}`, midRailGeo, matFrame);
        midRail.position.set(dir * (L.leafW * 0.5), L.midRailY, 0);
        doorOff.add(midRail);

        const upperGlass = markNamedPart(makeMesh(`door_glass_upper_${tag}`, upperGlassGeo, matGlass, false));
        upperGlass.position.set(dir * (L.leafW * 0.5), L.midRailY + L.midRailH * 0.5 + upperGlassH * 0.5, 0);
        doorOff.add(upperGlass);

        const lowerGlass = makeMesh(`door_glass_lower_${tag}`, lowerGlassGeo, matGlass, false);
        lowerGlass.position.set(dir * (L.leafW * 0.5), 0.032 + L.botRailH + lowerGlassH * 0.5, 0);
        doorOff.add(lowerGlass);

        const meetGasket = makeMesh(`door_gasket_${tag}`, gasketGeo, matGasket);
        meetGasket.position.set(dir * (L.leafW + 0.002), leafCenterY, 0);
        doorOff.add(meetGasket);

        // Front & Back Sculpted Commercial Tubular Pull Handles
        const handleX = dir * (L.leafW - L.stileW * 0.55);
        for (const zSgn of [-1, 1]) {
            const hTag = zSgn > 0 ? 'front' : 'back';
            const zBase = zSgn * (L.leafD * 0.5 - 0.006);
            const zOut = zSgn * (L.leafD * 0.5 + 0.058);
            const handleGeo = makeTaperedTube([
                [handleX, 0.78, zBase],
                [handleX, 0.78, zOut],
                [handleX, 0.82, zOut],
                [handleX, 1.24, zOut],
                [handleX, 1.28, zOut],
                [handleX, 1.28, zBase]
            ], 0.013, 18, 10, { profile: 'round', capEnds: true });
            const handleMesh = markNamedPart(makeMesh(`door_handle_${hTag}_${tag}`, handleGeo, matSteel));
            doorOff.add(handleMesh);
            handleGeo.dispose();
        }

        // Exposed Butt Hinge Knuckles
        for (const [hi, hy] of [0.34, 1.76].entries()) {
            const hinge = makeMesh(`door_hinge_${hi + 1}_${tag}`, hingeGeo, matSteel);
            hinge.position.set(0, hy, L.leafD * 0.5 + 0.004);
            doorOff.add(hinge);
        }

        // Back-Side Overhead Hydraulic Door Closer
        const closer = makeMesh(`door_closer_${tag}`, closerBodyGeo, matSteel);
        closer.position.set(dir * 0.16, 0.032 + L.leafH - 0.045, -(L.leafD * 0.5 + 0.022));
        doorOff.add(closer);
    }

    stileGeo.dispose();
    topRailGeo.dispose();
    botRailGeo.dispose();
    midRailGeo.dispose();
    upperGlassGeo.dispose();
    lowerGlassGeo.dispose();
    gasketGeo.dispose();
    hingeGeo.dispose();
    closerBodyGeo.dispose();

    // 5. Optional Structure Group A: Glass Eyebrow Canopy, Tension Rods & Transom Mullions
    if (hasTransomAndCanopy) {
        const canopyLedger = markNamedPart(makeMesh(
            'canopy_wall_ledger',
            bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW, 0.072, 0.056, 0.008, 1, L.smooth)),
            matFrame
        ));
        canopyLedger.position.set(0, L.canopyY, L.wallD * 0.5 + 0.024);
        animGroup.add(canopyLedger);

        const canopyGlass = markNamedPart(makeMesh(
            'canopy_glass_awning',
            makeRoundedBox(L.canopyW - 0.04, 0.022, L.canopyProj, 0.005, 1, 2.2),
            matGlass,
            false
        ));
        canopyGlass.position.set(0, L.canopyY - 0.018, L.wallD * 0.5 + 0.036 + L.canopyProj * 0.5);
        canopyGlass.rotation.x = 0.07;
        animGroup.add(canopyGlass);

        const canopyLedBar = makeMesh(
            'canopy_downlight_led',
            makeRoundedBox(L.doorW - 0.12, 0.016, 0.024, 0.004, 1, 2.2),
            matLed,
            false
        );
        canopyLedBar.position.set(0, L.canopyY - 0.038, L.wallD * 0.5 + 0.034);
        animGroup.add(canopyLedBar);

        const armGeo = makeRoundedBox(0.034, 0.042, L.canopyProj + 0.02, 0.006, 1, L.smooth);
        const cleatGeo = makeRoundedBox(0.056, 0.056, 0.036, 0.006, 1, L.smooth);
        const anchorY = Math.min(L.canopyY + 0.34, pierH - 0.045);

        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const ax = sgn * (L.canopyW * 0.5 - 0.08);
            const arm = makeMesh(`canopy_side_arm_${tag}`, armGeo, matFrame);
            arm.position.set(ax, L.canopyY - 0.032, L.wallD * 0.5 + 0.026 + L.canopyProj * 0.5);
            arm.rotation.x = 0.07;
            animGroup.add(arm);

            const cleat = makeMesh(`canopy_rod_cleat_${tag}`, cleatGeo, matSteel);
            cleat.position.set(ax, anchorY, L.wallD * 0.5 + 0.014);
            animGroup.add(cleat);

            makeStrutBetween(
                `canopy_tension_rod_${tag}`,
                [ax, anchorY, L.wallD * 0.5 + 0.022],
                [ax, L.canopyY - 0.036, L.wallD * 0.5 + L.canopyProj * 0.82],
                0.009,
                matSteel,
                { embed: 0.014, radialSeg: 8, parent: animGroup }
            );
        }
        armGeo.dispose();
        cleatGeo.dispose();

        const mullionGeo = makeRoundedBox(0.026, transomGlassH, 0.042, 0.005, 1, L.smooth);
        for (const [mi, mx] of [-0.30, 0.30].entries()) {
            const mullion = makeMesh(`transom_mullion_${mi + 1}`, mullionGeo, matFrame);
            mullion.position.set(mx, transomCenterY, 0);
            animGroup.add(mullion);
        }
        mullionGeo.dispose();
    }

    // 6. Optional Structure Group B: Front RFID Access Keypad & Back Exit Switch
    if (hasAccessKeypad) {
        const keypadX = L.doorW * 0.5 + L.pierW * 0.42;
        const keypadY = 1.24;
        const keypadBody = markNamedPart(makeMesh(
            'access_keypad_body',
            bakeConvexEdgeHighlight(makeRoundedBox(0.115, 0.175, 0.038, 0.008, 1, L.smooth)),
            matGasket
        ));
        keypadBody.position.set(keypadX, keypadY, L.wallD * 0.5 + 0.016);
        animGroup.add(keypadBody);

        const keypadLed = makeMesh(
            'access_keypad_led',
            makeRoundedBox(0.088, 0.014, 0.012, 0.003, 1, 2.2),
            matLed,
            false
        );
        keypadLed.position.set(keypadX, keypadY + 0.072, L.wallD * 0.5 + 0.034);
        animGroup.add(keypadLed);

        mountSurfaceDecal('access_keypad_decal', keypadBody, matKeypadFace, [0.092, 0.132], {
            face: '+z',
            surfaceOffset: 0.0045,
            offsetUV: [0, -0.010],
            conformToSurface: 'auto'
        });

        const exitBox = makeMesh(
            'interior_exit_switch',
            makeRoundedBox(0.086, 0.125, 0.030, 0.006, 1, L.smooth),
            matSteel
        );
        exitBox.position.set(keypadX, keypadY, -(L.wallD * 0.5 + 0.012));
        animGroup.add(exitBox);

        const exitLed = makeMesh(
            'interior_exit_led',
            makeRoundedBox(0.044, 0.044, 0.014, 0.004, 1, 2.2),
            matLed,
            false
        );
        exitLed.position.set(keypadX, keypadY, -(L.wallD * 0.5 + 0.026));
        animGroup.add(exitLed);
    }

    // 7. Standard 2m Modular Snap Sockets, Wall Mount Socket & Walk-Through Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [-(L.doorW * 0.5 + L.pierW * 0.45), 1.56, L.wallD * 0.5 + 0.008], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(pierMeshes.l, { name: 'col_pier_left', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes.r, { name: 'col_pier_right', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerSill, headerTop, cornice], { name: 'col_header_lintel', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}