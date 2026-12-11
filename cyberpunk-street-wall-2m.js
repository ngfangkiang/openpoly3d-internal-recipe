// Asset: cyberpunk_street_wall_2m | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Seamless 2.000m grid-locked cyberpunk street wall with recessed armored utility bay, hinged hatch,
// cantilevered neon street sign, vertical power conduits, and 4-view architectural detailing.

export const meta = {
    id: 'cyberpunk_street_wall_2m',
    name: 'Modular Cyberpunk Street Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_hatch', 'tiling_wall', 'neon_signage'],
    sceneTags: ['cyberpunk', 'street', 'wall', 'modular', 'neon', 'scifi', 'urban', 'alley'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neo_tokyo_slate', options: ['neo_tokyo_slate', 'chrome_corp', 'rust_underbelly'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasNeonSign: { type: 'boolean', group: 'structure', default: true },
        hasConduitBank: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Neo-Tokyo Street Wall',
            values: { colorway: 'neo_tokyo_slate', accentColor: '', wallHeight: 3.0, hasNeonSign: true, hasConduitBank: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Corp Wall',
            values: { colorway: 'chrome_corp', accentColor: '', wallHeight: 2.6, hasNeonSign: false, hasConduitBank: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Open Service Wall',
            values: { colorway: 'neo_tokyo_slate', accentColor: '#FF3B6B', wallHeight: 3.4, hasNeonSign: true, hasConduitBank: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Neon Alley Night',
            values: { colorway: 'neo_tokyo_slate', accentColor: '#00E5FF', wallHeight: 3.0, hasNeonSign: true, hasConduitBank: false, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Underbelly Conduit Wall',
            values: { colorway: 'rust_underbelly', accentColor: '#FF9E2C', wallHeight: 3.2, hasNeonSign: false, hasConduitBank: true, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['cyberpunk_vending_kiosk', 'cyberpunk_street_lamp', 'modular_cyber_corner_pillar', 'cyberpunk_alley_dumpster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neo_tokyo_slate', 'chrome_corp', 'rust_underbelly'], 'neo_tokyo_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasNeonSign = options.hasNeonSign !== undefined ? Boolean(options.hasNeonSign) : true;
    const hasConduitBank = options.hasConduitBank !== undefined ? Boolean(options.hasConduitBank) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasNeonSign, hasConduitBank, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        neo_tokyo_slate: {
            concrete: '#565F6D', panel: '#3A4250', trim: '#2A303B',
            metal: '#8A96A6', accentMetal: '#D49A3A', neon: '#00E5FF', neonSec: '#FF3B6B'
        },
        chrome_corp: {
            concrete: '#7D8694', panel: '#C8D1DC', trim: '#46505E',
            metal: '#B4C0CE', accentMetal: '#2F6FD6', neon: '#00E5FF', neonSec: '#38BDF8'
        },
        rust_underbelly: {
            concrete: '#615B57', panel: '#494542', trim: '#342F2C',
            metal: '#7B7772', accentMetal: '#C96A2B', neon: '#FF9E2C', neonSec: '#FF4B3E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.neo_tokyo_slate;
    const neonHex = resolveHex(accentColor, pal.neon);
    const neonSecHex = pal.neonSec;

    const dadoH = 0.46;
    const corniceH = 0.24;
    const coreH = wallHeight - dadoH - corniceH;
    const wallD = 0.34;
    const bayW = 0.72;
    const bayH = 0.96;
    const bayD = 0.24;
    const bayRecess = 0.18;
    const bayX = -0.34;
    const bayY = dadoH + 0.68;
    const bayCenterZ = wallD * 0.5 + bayD * 0.5 - 0.04;
    const bayFrontZ = bayCenterZ + bayD * 0.5;
    const bayBackZ = bayFrontZ - bayRecess;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD,
        dadoH,
        corniceH,
        coreH,
        bayW,
        bayH,
        bayD,
        bayRecess,
        bayX,
        bayY,
        bayCenterZ,
        bayFrontZ,
        bayBackZ,
        rPipe: 0.034,
        rHinge: 0.018
    });

    const matConcrete = makeMat('mat_cp_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: Math.max(0.86, roleProfile.roughnessLadder.primary || 0.88),
        metalness: 0.03,
        microTexture: true,
        microKind: 'stone',
        weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matPanel = makeMat('mat_cp_panel', 'primary_surface', {
        color: pal.panel,
        roughness: 0.56,
        metalness: 0.18,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_cp_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.44,
        metalness: 0.34,
        hdrMetalness: 0.74,
        aoYRange: [0, L.wallH]
    });
    const matMetal = makeMat('mat_cp_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal'
    });
    const matAccentMetal = makeMat('mat_cp_accent_metal', 'metal_hardware', {
        color: pal.accentMetal,
        roughness: 0.32,
        metalness: 0.52,
        hdrMetalness: 0.84
    });
    const matGlass = makeMat('mat_cp_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.34,
        depthWrite: false
    });
    const matNeon = makeMat('mat_cp_neon', 'emissive_core', {
        color: neonHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: neonHex,
        emissiveIntensity: nightMode ? 1.85 : 0.42,
        dayEmissive: neonHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: neonHex,
        nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });
    const matNeonSec = makeMat('mat_cp_neon_sec', 'emissive_core', {
        color: neonSecHex,
        roughness: 0.16,
        metalness: 0.05,
        emissive: neonSecHex,
        emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: neonSecHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: neonSecHex,
        nightEmissiveIntensity: 1.45
    });

    const decalHatchMat = makeCanvasDecal('mat_cp_decal_hatch', (ctx, w, h) => {
        ctx.fillStyle = '#262C36';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#EAB308';
        ctx.fillRect(20, 20, w - 40, 52);
        ctx.fillStyle = '#14181F';
        for (let sx = -40; sx < w; sx += 44) {
            ctx.beginPath();
            ctx.moveTo(sx, 20);
            ctx.lineTo(sx + 22, 20);
            ctx.lineTo(sx + 4, 72);
            ctx.lineTo(sx - 18, 72);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 6;
        ctx.strokeRect(20, 92, w - 40, h - 116);
        ctx.fillStyle = '#F8FAFC';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SEC-09', w * 0.5, 178, w - 72);
        ctx.fillStyle = '#FACC15';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('HV-440V AUX', w * 0.5, 232, w - 72);
        ctx.fillStyle = '#38BDF8';
        ctx.fillRect(58, 266, w - 116, 12);
        ctx.fillStyle = '#CBD5E1';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('AUTHORIZED TECH ONLY', w * 0.5, 326, w - 72);
    }, { width: 384, height: 384, roughness: 0.48, metalness: 0.12 });

    const decalSignMat = makeCanvasDecal('mat_cp_decal_sign', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'cyber_neon_grid', {
            bgColor: '#0E1420',
            primaryColor: neonHex,
            accentColor: neonSecHex
        });
        ctx.strokeStyle = neonHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('NEO-SECTOR', w * 0.5, 118, w - 64);
        ctx.fillStyle = neonSecHex;
        ctx.font = 'bold 42px monospace';
        ctx.fillText('BLOCK 09 // NET', w * 0.5, 184, w - 64);
    }, {
        width: 512,
        height: 256,
        transparent: false,
        roughness: 0.24,
        metalness: 0.08,
        emissive: neonHex,
        emissiveIntensity: nightMode ? 1.15 : 0.28,
        dayEmissive: neonHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: neonHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neo_tokyo_slate;
        const nHex = rHex(applied.accentColor, p.neon);
        if (matByName.mat_cp_concrete) matByName.mat_cp_concrete.color.set(p.concrete);
        if (matByName.mat_cp_panel) matByName.mat_cp_panel.color.set(p.panel);
        if (matByName.mat_cp_trim) matByName.mat_cp_trim.color.set(p.trim);
        if (matByName.mat_cp_metal) matByName.mat_cp_metal.color.set(p.metal);
        if (matByName.mat_cp_accent_metal) matByName.mat_cp_accent_metal.color.set(p.accentMetal);
        if (matByName.mat_cp_neon) {
            matByName.mat_cp_neon.color.set(nHex);
            setDayEmissive(matByName.mat_cp_neon, nHex, 0.42);
            setNightEmissive(matByName.mat_cp_neon, nHex, 1.85);
        }
        if (matByName.mat_cp_neon_sec) {
            matByName.mat_cp_neon_sec.color.set(p.neonSec);
            setDayEmissive(matByName.mat_cp_neon_sec, p.neonSec, 0.32);
            setNightEmissive(matByName.mat_cp_neon_sec, p.neonSec, 1.45);
        }
        if (matByName.mat_cp_decal_sign) {
            setDayEmissive(matByName.mat_cp_decal_sign, nHex, 0.28);
            setNightEmissive(matByName.mat_cp_decal_sign, nHex, 1.15);
        }
    });

    // ---- 1. Primary 3-Tier Seamless 2.000m Structural Wall ----
    const dadoGeo = makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.04, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const dadoBase = markNamedPart(makeMesh('wall_dado_base', dadoGeo, matConcrete));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);
    dadoGeo.dispose();

    const kickGeo = makeRoundedBox(L.wallW - 0.016, 0.12, 0.022, 0.006, 1, 2.5);
    const kickF = makeMesh('wall_kickplate_f', kickGeo, matTrim);
    kickF.position.set(0, 0.08, (L.wallD + 0.04) * 0.5 + 0.008);
    const kickB = makeMesh('wall_kickplate_b', kickGeo, matTrim);
    kickB.position.set(0, 0.08, -(L.wallD + 0.04) * 0.5 - 0.008);
    animGroup.add(kickF, kickB);
    kickGeo.dispose();

    const coreGeo = makeRoundedBox(L.wallW, L.coreH, L.wallD, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
    const coreBody = markNamedPart(makeMesh('wall_core_body', coreGeo, matConcrete));
    coreBody.position.set(0, L.dadoH + L.coreH * 0.5, 0);
    animGroup.add(coreBody);
    coreGeo.dispose();

    const corniceGeo = makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.08, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const corniceCap = markNamedPart(makeMesh('wall_cornice_cap', corniceGeo, matTrim));
    corniceCap.position.set(0, L.wallH - L.corniceH * 0.5, 0.01);
    animGroup.add(corniceCap);
    corniceGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.24, 0.07, 0.014, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bumper = makeMesh(`wall_curb_guard_${tag}`, bumperGeo, matAccentMetal);
        bumper.position.set(sgn * 0.72, 0.22, (L.wallD + 0.04) * 0.5 + 0.022);
        animGroup.add(bumper);
    }
    bumperGeo.dispose();

    // ---- 2. Secondary Facade Cladding, Reveal Strips, Back-3/4 & Top-Down Detail ----
    const cladLowerH = Math.min(0.92, L.coreH * 0.42);
    const cladUpperH = Math.max(0.56, L.coreH - cladLowerH - 0.22);
    const cladLower = markNamedPart(makeMesh(
        'wall_cladding_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(0.84, cladLowerH, 0.036, 0.010, 2, 2.5)),
        matPanel
    ));
    cladLower.position.set(0.46, L.dadoH + 0.08 + cladLowerH * 0.5, L.wallD * 0.5 + 0.014);
    animGroup.add(cladLower);

    const cladUpper = markNamedPart(makeMesh(
        'wall_cladding_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(0.84, cladUpperH, 0.036, 0.010, 2, 2.5)),
        matPanel
    ));
    cladUpper.position.set(0.46, L.dadoH + 0.14 + cladLowerH + cladUpperH * 0.5, L.wallD * 0.5 + 0.014);
    animGroup.add(cladUpper);

    const revealStrip = makeMesh('wall_reveal_strip', makeRoundedBox(1.88, 0.044, 0.026, 0.006, 1, 2.4), matTrim);
    revealStrip.position.set(0, L.dadoH + 0.11 + cladLowerH, L.wallD * 0.5 + 0.010);
    animGroup.add(revealStrip);

    const neonUnderstrip = markNamedPart(makeMesh(
        'wall_neon_understrip',
        makeRoundedBox(1.84, 0.026, 0.024, 0.006, 1, 2.2),
        matNeon,
        false
    ));
    neonUnderstrip.position.set(0, L.wallH - L.corniceH - 0.018, L.wallD * 0.5 + 0.024);
    animGroup.add(neonUnderstrip);

    // Back-3/4 structural ribs & service plate
    const backRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, L.coreH - 0.06, 0.064, 0.012, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rib = makeMesh(`wall_back_rib_${tag}`, backRibGeo, matTrim);
        rib.position.set(sgn * 0.68, L.dadoH + L.coreH * 0.5, -L.wallD * 0.5 - 0.022);
        animGroup.add(rib);
    }
    backRibGeo.dispose();

    const backPlate = markNamedPart(makeMesh(
        'wall_back_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.86, 0.92, 0.036, 0.010, 2, 2.5)),
        matPanel
    ));
    backPlate.position.set(0, L.dadoH + L.coreH * 0.5, -L.wallD * 0.5 - 0.014);
    animGroup.add(backPlate);

    // Top-down rooftop cable tray & parapet caps (strictly inside |x| <= 0.90)
    const roofTray = markNamedPart(makeMesh(
        'wall_roof_tray',
        makeRecessedPanel(1.72, 0.072, 0.22, 0.032, 0.044, 0.008, { upAxis: '+y' }),
        matMetal
    ));
    roofTray.position.set(0, L.wallH + 0.026, 0.01);
    animGroup.add(roofTray);

    const roofCapGeo = makeRoundedBox(0.18, 0.056, 0.24, 0.010, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rCap = makeMesh(`wall_roof_cap_${tag}`, roofCapGeo, matAccentMetal);
        rCap.position.set(sgn * 0.72, L.wallH + 0.032, 0.01);
        animGroup.add(rCap);
    }
    roofCapGeo.dispose();

    // ---- 3. Recessed Armored Utility Cabinet & Hinged Maintenance Hatch ----
    const bayHousing = markNamedPart(makeMesh(
        'utility_bay_housing',
        makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.056, L.bayRecess, 0.012),
        matTrim
    ));
    bayHousing.position.set(L.bayX, L.bayY, L.bayCenterZ);
    bayHousing.userData.aoOccluder = false;
    animGroup.add(bayHousing);

    // Interior breakers & glowing power bus bar inside the 0.18m recess
    const busBar = makeMesh('utility_bus_bar', makeRoundedBox(L.bayW - 0.18, 0.054, 0.032, 0.008, 1, 2.2), matNeon, false);
    busBar.position.set(L.bayX, L.bayY + 0.24, L.bayBackZ + 0.028);
    animGroup.add(busBar);

    const breakerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.24, 0.068, 0.008, 1, 2.4));
    for (let bi = 0; bi < 3; bi++) {
        const brk = makeMesh(`utility_breaker_${bi + 1}`, breakerGeo, bi === 1 ? matAccentMetal : matMetal);
        brk.position.set(L.bayX - 0.16 + bi * 0.16, L.bayY - 0.02, L.bayBackZ + 0.044);
        animGroup.add(brk);
    }
    breakerGeo.dispose();

    const statusLed = makeMesh('utility_status_led', makeRoundedBox(0.18, 0.032, 0.024, 0.006, 1, 2.2), matNeonSec, false);
    statusLed.position.set(L.bayX, L.bayY - 0.28, L.bayBackZ + 0.024);
    animGroup.add(statusLed);

    // Hinged door pivot at left jamb of utility bay (zeroed rest pose; preview sunk into doorOff)
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.bayX - L.bayW * 0.5 + 0.04, L.bayY, L.bayFrontZ + 0.012], {
        role: 'door_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-110, 0] },
        defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

    const leafW = L.bayW - 0.08;
    const leafH = L.bayH - 0.08;
    const doorLeaf = markNamedPart(makeMesh(
        'utility_door_leaf',
        bakeConvexEdgeHighlight(makeRoundedBox(leafW, leafH, 0.048, 0.010, 2, 2.5)),
        matPanel
    ));
    doorLeaf.position.set(leafW * 0.5, 0, 0.018);
    doorOff.add(doorLeaf);

    const doorTrim = makeMesh(
        'utility_door_frame_trim',
        makeRoundedBox(leafW - 0.06, leafH - 0.06, 0.016, 0.006, 1, 2.4),
        matTrim
    );
    doorTrim.position.set(leafW * 0.5, 0, 0.040);
    doorOff.add(doorTrim);

    const doorLatch = markNamedPart(makeMesh(
        'utility_door_latch',
        bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.22, 0.052, 0.010, 1, 2.4)),
        matAccentMetal
    ));
    doorLatch.position.set(leafW - 0.075, 0, 0.056);
    doorOff.add(doorLatch);

    const hingeGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.095, 8);
    for (const [hi, hy] of [['top', leafH * 0.32], ['bot', -leafH * 0.32]]) {
        const hinge = makeMesh(`utility_hinge_${hi}`, hingeGeo, matMetal);
        hinge.position.set(0.004, hy, 0.018);
        doorOff.add(hinge);
    }
    hingeGeo.dispose();

    mountSurfaceDecal('utility_hatch_decal', doorTrim, decalHatchMat, [leafW * 0.68, leafH * 0.68], {
        face: '+z',
        surfaceOffset: 0.0045,
        offsetUV: [-0.03, 0],
        parent: doorOff
    });

    // ---- 4. Optional Structure Knob A: External Conduit Bank & Exhaust Louver ----
    if (hasConduitBank) {
        const pipeTopY = L.wallH - L.corniceH + 0.02;
        const pipeBotY = L.dadoH - 0.02;
        const pipeZ = L.wallD * 0.5 + 0.068;

        for (const [ci, px, rVal, pMat] of [
            [1, 0.68, L.rPipe, matMetal],
            [2, 0.80, L.rPipe * 0.78, matAccentMetal]
        ]) {
            const pts = [
                [px, pipeBotY, L.wallD * 0.5 - 0.02],
                [px, pipeBotY + 0.08, pipeZ],
                [px, pipeTopY - 0.08, pipeZ],
                [px, pipeTopY, L.wallD * 0.5 - 0.02]
            ];
            const pipeGeo = makeTaperedTube(pts, rVal, 18, 10, { profile: 'round' });
            const pipe = markNamedPart(makeMesh(`conduit_pipe_${ci}`, pipeGeo, pMat));
            animGroup.add(pipe);
            pipeGeo.dispose();
        }

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.056, 0.092, 0.008, 1, 2.4));
        for (let k = 0; k < 3; k++) {
            const cy = L.dadoH + 0.36 + k * ((L.coreH - 0.72) * 0.5);
            const cl = makeMesh(`conduit_clamp_${k + 1}`, clampGeo, matTrim);
            cl.position.set(0.74, cy, L.wallD * 0.5 + 0.048);
            animGroup.add(cl);
        }
        clampGeo.dispose();

        const splitter = makeMesh('conduit_splitter_box', bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.20, 0.11, 0.012, 2, 2.4)), matTrim);
        splitter.position.set(0.74, L.dadoH + L.coreH * 0.52, L.wallD * 0.5 + 0.054);
        animGroup.add(splitter);

        const ventY = L.wallH - L.corniceH - 0.38;
        const ventHousing = markNamedPart(makeMesh(
            'exhaust_vent_housing',
            makeRecessedPanel(0.46, 0.34, 0.08, 0.036, 0.055, 0.008),
            matTrim
        ));
        ventHousing.position.set(0.32, ventY, L.wallD * 0.5 + 0.046);
        animGroup.add(ventHousing);

        const slatGeo = makeRoundedBox(0.36, 0.022, 0.044, 0.004, 1, 2.2);
        for (let si = 0; si < 3; si++) {
            const slat = makeMesh(`exhaust_vent_slat_${si + 1}`, slatGeo, matMetal);
            slat.position.set(0.32, ventY - 0.075 + si * 0.075, L.wallD * 0.5 + 0.062);
            slat.rotation.x = 0.42;
            animGroup.add(slat);
        }
        slatGeo.dispose();
    }

    // ---- 5. Optional Structure Knob B: Cantilevered Cyberpunk Neon Street Sign ----
    if (hasNeonSign) {
        const signX = -0.34;
        const signY = L.wallH - L.corniceH - 0.38;
        const signZ = L.wallD * 0.5 + 0.16;
        const signW = 0.86;
        const signH = 0.42;

        const signCase = markNamedPart(makeMesh(
            'neon_sign_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.088, 0.014, 2, 2.4)),
            matTrim
        ));
        signCase.position.set(signX, signY, signZ);
        animGroup.add(signCase);

        const signGlass = makeMesh('neon_sign_glass', makeRoundedBox(signW - 0.06, signH - 0.06, 0.012, 0.004, 1, 2.2), matGlass, false);
        signGlass.position.set(signX, signY, signZ + 0.052);
        animGroup.add(signGlass);

        const neonBarTop = makeMesh('neon_sign_bar_top', makeRoundedBox(signW - 0.04, 0.024, 0.024, 0.006, 1, 2.2), matNeon, false);
        neonBarTop.position.set(signX, signY + signH * 0.5 + 0.012, signZ + 0.024);
        const neonBarBot = makeMesh('neon_sign_bar_bot', makeRoundedBox(signW - 0.04, 0.024, 0.024, 0.006, 1, 2.2), matNeonSec, false);
        neonBarBot.position.set(signX, signY - signH * 0.5 - 0.012, signZ + 0.024);
        animGroup.add(neonBarTop, neonBarBot);

        for (const [mi, mx] of [['l', signX + 0.28], ['r', signX - 0.28]]) {
            makeStrutBetween(
                `neon_sign_strut_${mi}`,
                [mx, signY, L.wallD * 0.5 - 0.02],
                [mx, signY, signZ - 0.02],
                0.022,
                matMetal,
                { embed: 0.018, radialSeg: 8, parent: animGroup }
            );
        }

        mountSurfaceDecal('neon_sign_graphic', signCase, decalSignMat, [signW - 0.08, signH - 0.08], {
            face: '+z',
            surfaceOffset: 0.0045,
            parent: animGroup
        });
    }

    // ---- 6. Modular 2m Snap Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [L.bayX, L.bayY - 0.16, L.bayBackZ + 0.06], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0.46, L.dadoH + 1.15, L.wallD * 0.5 + 0.04], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorOff, { name: 'col_utility_door', type: 'box', parentNode: doorOff, layer: 'mechanism' });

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