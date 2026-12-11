// Asset: modular_clean_lab_window | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'modular_clean_lab_window',
    name: 'Modular Clean Laboratory Window',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'observation_window', 'cleanroom_fixture'],
    sceneTags: ['laboratory', 'cleanroom', 'window', 'modular', 'wall', 'sci_fi', 'clinical'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iso_white', options: ['iso_white', 'titanium_lab', 'biohazard_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        mullionCount: { type: 'integer', group: 'structure', default: 1, min: 0, max: 2, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'hepa_duct', options: ['hepa_duct', 'flush_clean', 'status_header'] },
        hasLabConsole: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'ISO-5 HEPA Lab Window', values: { colorway: 'iso_white', accentColor: '', wallHeight: 3.0, mullionCount: 1, topTrimStyle: 'hepa_duct', hasLabConsole: true, nightMode: false } },
        compact_min: { label: 'Low Panoramic Clean Wall', values: { colorway: 'iso_white', accentColor: '', wallHeight: 2.6, mullionCount: 0, topTrimStyle: 'flush_clean', hasLabConsole: false, nightMode: false } },
        grand_max: { label: 'Tall Triple-Bay Lab Window', values: { colorway: 'titanium_lab', accentColor: '', wallHeight: 3.4, mullionCount: 2, topTrimStyle: 'hepa_duct', hasLabConsole: true, nightMode: false } },
        night_or_state: { label: 'Night Shift Cleanroom', values: { colorway: 'iso_white', accentColor: '#00E5FF', wallHeight: 3.0, mullionCount: 1, topTrimStyle: 'status_header', hasLabConsole: true, nightMode: true } },
        alt_silhouette: { label: 'Biohazard Containment Bay', values: { colorway: 'biohazard_slate', accentColor: '#FF9E2C', wallHeight: 3.2, mullionCount: 2, topTrimStyle: 'status_header', hasLabConsole: true, nightMode: false } }
    },
    relatedAssets: ['modular_clean_lab_door', 'modular_clean_lab_wall', 'cleanroom_biosafety_cabinet', 'lab_airlock_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iso_white', 'titanium_lab', 'biohazard_slate'], 'iso_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const mullionCount = clampInt(options.mullionCount, 0, 2, 1);
    const topTrimStyle = pick(options.topTrimStyle, ['hepa_duct', 'flush_clean', 'status_header'], 'hepa_duct');
    const hasLabConsole = options.hasLabConsole !== undefined ? Boolean(options.hasLabConsole) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, mullionCount, topTrimStyle, hasLabConsole, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        iso_white: { panel: '#E8EEF2', trim: '#8F9BA8', steel: '#C2CDD6', gasket: '#2D343C', glass: '#9CE0F8', accent: '#00E5FF', signBg: '#1D2733' },
        titanium_lab: { panel: '#B8C3CE', trim: '#5B6775', steel: '#D0D9E2', gasket: '#252B33', glass: '#8FD3F4', accent: '#2F9BFF', signBg: '#1C242E' },
        biohazard_slate: { panel: '#5A6470', trim: '#3B434D', steel: '#A8B4C0', gasket: '#1E2329', glass: '#A4D8D0', accent: '#FF9E2C', signBg: '#23201C' }
    };
    const pal = PALETTES[colorway] || PALETTES.iso_white;
    const ledHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.30,
        sillY: 0.96,
        winW: 1.44,
        winH: 1.16,
        corniceH: 0.18,
        kickH: 0.14,
        frameThick: 0.056,
        frameDepth: 0.348,
        rGauge: 0.072,
        rBolt: 0.011,
        rRail: 0.018,
        rFlange: 0.11
    });

    const headerBotY = L.sillY + L.winH;
    const headerTopY = L.wallH - L.corniceH;
    const headerH = headerTopY - headerBotY;
    const sidePierW = (L.wallW - L.winW) * 0.5;
    const sm = roleProfile.smoothness || 2.4;

    const matWall = makeMat('mat_lab_panel', 'primary_surface', {
        color: pal.panel, roughness: 0.82, metalness: 0.02,
        microTexture: true, microKind: 'panel_lines', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_lab_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.54, metalness: 0.16,
        aoYRange: [0, L.wallH]
    });
    const matSteel = makeMat('mat_lab_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
        aoYRange: [0, L.wallH]
    });
    const matGasket = makeMat('mat_lab_gasket', 'secondary_trim', {
        color: pal.gasket, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_lab_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
    });
    const matLed = makeMat('mat_lab_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.05,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.6 : 0.45,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.45,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_lab_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = ledHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = ledHex;
        ctx.fillRect(24, 24, w - 48, 54);
        ctx.fillStyle = '#0E141B';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ISO CLASS 5 CLEANROOM', w * 0.5, 52, w - 64);
        ctx.fillStyle = '#E8EEF2';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('POSITIVE PRESSURE +18 Pa', w * 0.5, 134, w - 64);
        ctx.fillStyle = '#9FB0C2';
        ctx.font = '22px monospace';
        ctx.fillText('HEPA H14 · OBSERVATION BAY', w * 0.5, 196, w - 64);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.08, transparent: false });

    const matRearDecal = makeCanvasDecal('mat_lab_rear_decal', (ctx, w, h) => {
        ctx.fillStyle = '#20262E';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(0, 0, w, 34);
        ctx.fillRect(0, h - 34, w, 34);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 32px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CONTROLLED ZONE', w * 0.5, h * 0.42, w - 48);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = '22px monospace';
        ctx.fillText('KEEP GLASS CLEAR · MOD-2M', w * 0.5, h * 0.68, w - 48);
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.06, transparent: false });

    const matGaugeDecal = makeCanvasDecal('mat_lab_gauge_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#F5F8FA';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2C3540';
        ctx.lineWidth = 8;
        ctx.stroke();
        for (let i = 0; i <= 10; i++) {
            const ang = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5;
            const r0 = rad * (i % 2 === 0 ? 0.70 : 0.78);
            ctx.strokeStyle = i >= 8 ? '#D94343' : '#26303B';
            ctx.lineWidth = i % 2 === 0 ? 5 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx.lineTo(cx + Math.cos(ang) * rad * 0.88, cy + Math.sin(ang) * rad * 0.88);
            ctx.stroke();
        }
        ctx.fillStyle = '#1E2730';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Pa', cx, cy + rad * 0.44, w * 0.5);
        const nAng = Math.PI * 0.75 + 0.62 * Math.PI * 1.5;
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(nAng) * rad * 0.68, cy + Math.sin(nAng) * rad * 0.68);
        ctx.stroke();
        ctx.fillStyle = '#2C3540';
        ctx.beginPath();
        ctx.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, roughness: 0.24, metalness: 0.06, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iso_white;
        const glow = rHex(applied.accentColor, p.accent);
        if (matByName.mat_lab_panel) matByName.mat_lab_panel.color.set(p.panel);
        if (matByName.mat_lab_trim) matByName.mat_lab_trim.color.set(p.trim);
        if (matByName.mat_lab_steel) matByName.mat_lab_steel.color.set(p.steel);
        if (matByName.mat_lab_gasket) matByName.mat_lab_gasket.color.set(p.gasket);
        if (matByName.mat_lab_glass) matByName.mat_lab_glass.color.set(p.glass);
        if (matByName.mat_lab_led) {
            matByName.mat_lab_led.color.set(glow);
            setDayEmissive(matByName.mat_lab_led, glow, 0.45);
            setNightEmissive(matByName.mat_lab_led, glow, 1.6);
        }
    });

    // Primary 2.000m flush structural wall courses (zero overlap, flat X mating ends)
    const dadoGeo = makeRoundedBox(L.wallW, L.sillY, L.wallD, 0.010, { segments: 1, smoothness: sm, flatAxes: ['x'] });
    const dadoMesh = markNamedPart(makeMesh('wall_dado_base', dadoGeo, matWall));
    dadoMesh.position.set(0, L.sillY * 0.5, 0);
    animGroup.add(dadoMesh);
    dadoGeo.dispose();

    const pierGeo = makeRoundedBox(sidePierW, L.winH, L.wallD, 0.010, { segments: 1, smoothness: sm, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matWall));
        pier.position.set(sgn * (L.wallW * 0.5 - sidePierW * 0.5), L.sillY + L.winH * 0.5, 0);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    const headerGeo = makeRoundedBox(L.wallW, headerH, L.wallD, 0.010, { segments: 1, smoothness: sm, flatAxes: ['x'] });
    const headerMesh = markNamedPart(makeMesh('wall_upper_header', headerGeo, matWall));
    headerMesh.position.set(0, headerBotY + headerH * 0.5, 0);
    animGroup.add(headerMesh);
    headerGeo.dispose();

    const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.044, 0.014, { segments: 1, smoothness: sm, flatAxes: ['x'] }));
    const corniceMesh = markNamedPart(makeMesh('wall_top_cornice', corniceGeo, matTrim));
    corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceMesh);
    corniceGeo.dispose();

    // Brushed stainless kickplates & cove base trims (inset to |x| <= 0.992m)
    const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, L.kickH, 0.020, 0.006, 1, sm));
    for (const [tag, zSgn] of [['front', 1], ['back', -1]]) {
        const kick = makeMesh(`clean_kickplate_${tag}`, kickGeo, matSteel);
        kick.position.set(0, L.kickH * 0.5, zSgn * (L.wallD * 0.5 + 0.008));
        animGroup.add(kick);
    }
    kickGeo.dispose();

    // Vertical cleanroom seam reveal strips on dado & piers (both sides)
    const revealGeo = makeRoundedBox(0.016, L.sillY - L.kickH - 0.02, 0.014, 0.004, 1, 2.5);
    for (const zSgn of [1, -1]) {
        const sideTag = zSgn > 0 ? 'f' : 'b';
        for (const [idx, rx] of [[1, -0.62], [2, 0.62]]) {
            const strip = makeMesh(`dado_reveal_${sideTag}_${idx}`, revealGeo, matTrim);
            strip.position.set(rx, L.kickH + (L.sillY - L.kickH) * 0.5, zSgn * (L.wallD * 0.5 + 0.005));
            animGroup.add(strip);
        }
    }
    revealGeo.dispose();

    // Recessed cleanroom stainless steel observation window frame (4 separate perimeter bars)
    const frameHBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.winW + L.frameThick * 2, L.frameThick, L.frameDepth, 0.010, 2, sm));
    const frameBot = markNamedPart(makeMesh('window_frame_sill', frameHBarGeo, matSteel));
    frameBot.position.set(0, L.sillY + L.frameThick * 0.5, 0);
    const frameTop = markNamedPart(makeMesh('window_frame_head', frameHBarGeo, matSteel));
    frameTop.position.set(0, headerBotY - L.frameThick * 0.5, 0);
    animGroup.add(frameBot, frameTop);
    frameHBarGeo.dispose();

    const frameVBarH = L.winH - L.frameThick * 2;
    const frameVBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameThick, frameVBarH, L.frameDepth - 0.008, 0.010, 2, sm));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const jamb = markNamedPart(makeMesh(`window_frame_jamb_${tag}`, frameVBarGeo, matSteel));
        jamb.position.set(sgn * (L.winW * 0.5 + L.frameThick * 0.5 - 0.012), L.sillY + L.winH * 0.5, 0);
        animGroup.add(jamb);
    }
    frameVBarGeo.dispose();

    // Dust-free sloped cleanroom sills on front and back
    const slopedSillGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.036, -0.022], [0.036, -0.022], [0.036, 0.006], [-0.036, 0.022]
    ], L.winW + 0.04, 0.006, { axis: 'x', cornerRadius: 0.006 }));
    for (const [tag, zSgn] of [['front', 1], ['back', -1]]) {
        const sillLedge = makeMesh(`window_sloped_sill_${tag}`, slopedSillGeo, matTrim);
        sillLedge.position.set(0, L.sillY - 0.008, zSgn * (L.wallD * 0.5 + 0.032));
        if (zSgn < 0) sillLedge.rotation.y = Math.PI;
        animGroup.add(sillLedge);
    }
    slopedSillGeo.dispose();

    // Inner EPDM rubber seal perimeter gasket
    const innerW = L.winW - 0.024;
    const innerH = L.winH - L.frameThick * 2;
    const gaskHGeo = makeRoundedBox(innerW, 0.022, 0.14, 0.005, 1, 2.4);
    const gaskBot = makeMesh('window_gasket_bot', gaskHGeo, matGasket);
    gaskBot.position.set(0, L.sillY + L.frameThick + 0.010, 0);
    const gaskTop = makeMesh('window_gasket_top', gaskHGeo, matGasket);
    gaskTop.position.set(0, headerBotY - L.frameThick - 0.010, 0);
    animGroup.add(gaskBot, gaskTop);
    gaskHGeo.dispose();

    const gaskVGeo = makeRoundedBox(0.022, innerH - 0.04, 0.132, 0.005, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gaskSide = makeMesh(`window_gasket_${tag}`, gaskVGeo, matGasket);
        gaskSide.position.set(sgn * (innerW * 0.5 - 0.010), L.sillY + L.winH * 0.5, 0);
        animGroup.add(gaskSide);
    }
    gaskVGeo.dispose();

    // Double-pane cleanroom glass sheets + internal aluminum desiccant spacer
    const glassW = innerW - 0.028;
    const glassH = innerH - 0.028;
    const glassGeo = new THREE.BoxGeometry(glassW, glassH, 0.008);
    const glassFront = markNamedPart(makeMesh('window_glass_front', glassGeo, matGlass, false));
    glassFront.position.set(0, L.sillY + L.winH * 0.5, 0.036);
    const glassBack = makeMesh('window_glass_back', glassGeo, matGlass, false);
    glassBack.position.set(0, L.sillY + L.winH * 0.5, -0.036);
    animGroup.add(glassFront, glassBack);
    glassGeo.dispose();

    const spacerGeo = makeRoundedBox(glassW - 0.01, 0.014, 0.056, 0.003, 1, 2.4);
    const spacerBot = makeMesh('glass_desiccant_spacer_bot', spacerGeo, matSteel, false);
    spacerBot.position.set(0, L.sillY + L.frameThick + 0.026, 0);
    animGroup.add(spacerBot);
    spacerGeo.dispose();

    // Dynamic vertical mullions (0, 1, or 2 bays)
    if (mullionCount > 0) {
        const mulGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, innerH + 0.016, 0.172, 0.008, 1, sm));
        const mulGaskGeo = makeRoundedBox(0.054, innerH - 0.008, 0.116, 0.004, 1, 2.4);
        for (let i = 0; i < mullionCount; i++) {
            const frac = (i + 1) / (mullionCount + 1);
            const mx = -innerW * 0.5 + frac * innerW;
            const mul = markNamedPart(makeMesh(`window_mullion_${i + 1}`, mulGeo, matSteel));
            mul.position.set(mx, L.sillY + L.winH * 0.5, 0);
            const mulGask = makeMesh(`window_mullion_gasket_${i + 1}`, mulGaskGeo, matGasket);
            mulGask.position.set(mx, L.sillY + L.winH * 0.5, 0);
            animGroup.add(mul, mulGask);
        }
        mulGeo.dispose();
        mulGaskGeo.dispose();
    }

    // Corner stainless fasteners on window bezel (front & back)
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.016, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    const boltXs = [-(L.winW * 0.5 + 0.018), L.winW * 0.5 + 0.018];
    const boltYs = [L.sillY + 0.028, headerBotY - 0.028];
    let boltIdx = 1;
    for (const zSgn of [1, -1]) {
        for (const bx of boltXs) {
            for (const by of boltYs) {
                const bolt = makeMesh(`frame_bolt_${boltIdx++}`, boltGeo, matTrim);
                bolt.position.set(bx, by, zSgn * (L.frameDepth * 0.5 + 0.004));
                animGroup.add(bolt);
            }
        }
    }
    boltGeo.dispose();

    // Header architecture controlled by topTrimStyle
    const headerMidY = headerBotY + headerH * 0.5;
    if (topTrimStyle === 'hepa_duct') {
        const ductW = 1.36;
        const ductH = Math.min(0.26, headerH - 0.08);
        const ductGeo = makeRecessedPanel(ductW, ductH, 0.056, 0.028, 0.036, 0.006);
        const louverGeo = makeRoundedBox(ductW - 0.072, 0.012, 0.028, 0.003, 1, 2.4);
        for (const [tag, zSgn] of [['front', 1], ['back', -1]]) {
            const duct = markNamedPart(makeMesh(`hepa_grille_${tag}`, ductGeo, matSteel));
            duct.position.set(0, headerMidY, zSgn * (L.wallD * 0.5 + 0.022));
            if (zSgn < 0) duct.rotation.y = Math.PI;
            animGroup.add(duct);

            for (let li = 0; li < 3; li++) {
                const ly = headerMidY + (li - 1) * (ductH * 0.24);
                const blade = makeMesh(`hepa_louver_${tag}_${li + 1}`, louverGeo, matTrim);
                blade.position.set(0, ly, zSgn * (L.wallD * 0.5 + 0.034));
                blade.rotation.x = zSgn * 0.32;
                animGroup.add(blade);
            }
        }
        ductGeo.dispose();
        louverGeo.dispose();

        // Top-down HEPA flange collars on cornice roof
        const flangeGeo = new THREE.CylinderGeometry(L.rFlange, L.rFlange * 1.12, 0.064, 14);
        const flangeCapGeo = new THREE.CylinderGeometry(L.rFlange * 0.78, L.rFlange * 0.78, 0.024, 12);
        for (const [idx, fx] of [[1, -0.46], [2, 0.46]]) {
            const collar = makeMesh(`hepa_roof_flange_${idx}`, flangeGeo, matSteel);
            collar.position.set(fx, L.wallH + 0.022, 0);
            const cap = makeMesh(`hepa_roof_cap_${idx}`, flangeCapGeo, matGasket);
            cap.position.set(fx, L.wallH + 0.048, 0);
            animGroup.add(collar, cap);
        }
        flangeGeo.dispose();
        flangeCapGeo.dispose();

        // Compact status LED pill beside HEPA duct
        const pillBezel = makeMesh('hepa_led_bezel', makeRoundedBox(0.14, 0.044, 0.026, 0.008, 1, 2.5), matGasket);
        pillBezel.position.set(0.80, headerMidY, L.wallD * 0.5 + 0.008);
        const pillGlow = markNamedPart(makeMesh('hepa_status_led', makeRoundedBox(0.10, 0.020, 0.016, 0.005, 1, 2.5), matLed, false));
        pillGlow.position.set(0.80, headerMidY, L.wallD * 0.5 + 0.018);
        animGroup.add(pillBezel, pillGlow);
    } else if (topTrimStyle === 'status_header') {
        const barW = 1.54;
        const barH = 0.088;
        const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(barW, barH, 0.042, 0.010, 1, sm));
        const stripGeo = makeRoundedBox(barW - 0.10, 0.032, 0.018, 0.006, 1, 2.4);
        for (const [tag, zSgn] of [['front', 1], ['back', -1]]) {
            const box = markNamedPart(makeMesh(`status_header_housing_${tag}`, housingGeo, matGasket));
            box.position.set(0, headerMidY, zSgn * (L.wallD * 0.5 + 0.016));
            const led = markNamedPart(makeMesh(`status_header_led_${tag}`, stripGeo, matLed, false));
            led.position.set(0, headerMidY, zSgn * (L.wallD * 0.5 + 0.034));
            animGroup.add(box, led);
        }
        housingGeo.dispose();
        stripGeo.dispose();

        // Top-mounted sensor beacon ridge
        const ridge = makeMesh('status_roof_sensor_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.056, 0.14, 0.012, 1, sm)), matSteel);
        ridge.position.set(0, L.wallH + 0.020, 0);
        animGroup.add(ridge);
    } else {
        // flush_clean: twin recessed inspection hatches + clean reveal strip
        const hatchGeo = makeRecessedPanel(0.56, Math.min(0.20, headerH - 0.10), 0.026, 0.022, 0.014, 0.005);
        for (const [idx, hx] of [[1, -0.44], [2, 0.44]]) {
            const hatch = makeMesh(`clean_service_hatch_${idx}`, hatchGeo, matTrim);
            hatch.position.set(hx, headerMidY, L.wallD * 0.5 + 0.009);
            animGroup.add(hatch);
        }
        hatchGeo.dispose();

        const miniLed = markNamedPart(makeMesh('clean_status_dot', makeRoundedBox(0.08, 0.020, 0.016, 0.005, 1, 2.4), matLed, false));
        miniLed.position.set(0, headerMidY, L.wallD * 0.5 + 0.010);
        animGroup.add(miniLed);
    }

    // Top-down seismic tie-down brackets (present on all presets, strictly inside |x| <= 0.88m)
    const tieGeo = makeRoundedBox(0.14, 0.044, 0.22, 0.008, 1, sm);
    for (const [idx, tx] of [[1, -0.80], [2, 0.80]]) {
        const tie = makeMesh(`roof_seismic_bracket_${idx}`, tieGeo, matTrim);
        tie.position.set(tx, L.wallH + 0.014, 0);
        animGroup.add(tie);
    }
    tieGeo.dispose();

    // Under-window cleanroom bumper rails, differential pressure gauge, intercom & rear conduit
    if (hasLabConsole) {
        const railY = 0.74;
        const railSpan = 1.66;
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railSpan, L.rRail * 2, L.rRail * 2, 0.008, 2, sm));
        for (const [tag, zSgn] of [['front', 1], ['back', -1]]) {
            const rail = markNamedPart(makeMesh(`clean_bumper_rail_${tag}`, railGeo, matSteel));
            rail.position.set(0, railY, zSgn * (L.wallD * 0.5 + 0.058));
            animGroup.add(rail);
            for (const [bi, bx] of [[1, -0.72], [2, 0], [3, 0.72]]) {
                const strut = makeStrutBetween(
                    `bumper_standoff_${tag}_${bi}`,
                    [bx, railY, zSgn * (L.wallD * 0.5 - 0.010)],
                    [bx, railY, zSgn * (L.wallD * 0.5 + 0.052)],
                    0.013, matTrim, { embed: 0.008, radialSeg: 8, parent: animGroup }
                );
                strut.name = `bumper_standoff_${tag}_${bi}`;
            }
        }
        railGeo.dispose();

        // Front-left cleanroom intercom & airlock status pod
        const podW = 0.24;
        const podH = 0.30;
        const podPos = [-0.62, 0.44, L.wallD * 0.5 + 0.022];
        const podBody = markNamedPart(makeMesh('lab_intercom_pod', makeRecessedPanel(podW, podH, 0.044, 0.022, 0.018, 0.006), matSteel));
        podBody.position.set(podPos[0], podPos[1], podPos[2]);
        const podLed = makeMesh('lab_intercom_led', makeRoundedBox(0.14, 0.022, 0.012, 0.004, 1, 2.4), matLed, false);
        podLed.position.set(podPos[0], podPos[1] + 0.085, L.wallD * 0.5 + 0.036);
        const podSpeaker = makeMesh('lab_intercom_grille', makeRoundedBox(0.14, 0.088, 0.014, 0.004, 1, 2.4), matGasket);
        podSpeaker.position.set(podPos[0], podPos[1] - 0.032, L.wallD * 0.5 + 0.034);
        animGroup.add(podBody, podLed, podSpeaker);

        // Front-right Magnehelic differential pressure gauge (circular beveled extrude along +Z)
        const dialPts = [];
        for (let i = 0; i < 20; i++) {
            const a = (i / 20) * Math.PI * 2;
            dialPts.push([Math.cos(a) * L.rGauge, Math.sin(a) * L.rGauge]);
        }
        const gaugeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(dialPts, 0.048, 0.008, { axis: 'z', bevelSegments: 2 }));
        const gaugeMesh = markNamedPart(makeMesh('pressure_gauge_housing', gaugeGeo, matSteel));
        gaugeMesh.position.set(0.76, 1.54, L.wallD * 0.5 + 0.020);
        animGroup.add(gaugeMesh);
        gaugeGeo.dispose();

        const gaugeCapDiameter = L.rGauge * 2 * 0.86;
        mountSurfaceDecal('pressure_gauge_dial_decal', gaugeMesh, matGaugeDecal, [gaugeCapDiameter, gaugeCapDiameter], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });

        // Rear service utility conduit & sealed junction box for back_34 detail
        const jbox = markNamedPart(makeMesh('rear_junction_box', bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.22, 0.064, 0.010, 1, sm)), matTrim));
        jbox.position.set(-0.68, 0.44, -(L.wallD * 0.5 + 0.028));
        animGroup.add(jbox);

        makeStrutBetween(
            'rear_utility_conduit',
            [-0.68, 0.52, -(L.wallD * 0.5 + 0.032)],
            [-0.68, L.sillY - 0.02, -(L.wallD * 0.5 + 0.032)],
            0.018, matSteel, { embed: 0.015, radialSeg: 10, parent: animGroup }
        );
    }

    // Front ISO-5 cleanroom placard & rear controlled-zone placard on unobstructed dado faces
    mountSurfaceDecal('front_cleanroom_sign', dadoMesh, matSignDecal, [0.56, 0.28], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0.34, -0.04]
    });
    mountSurfaceDecal('rear_controlled_sign', dadoMesh, matRearDecal, [0.54, 0.27], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [-0.30, -0.04]
    });

    // Standard 2m modular snap sockets + cleanroom window sill socket
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.sillY + 0.026, L.wallD * 0.5 + 0.038], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}