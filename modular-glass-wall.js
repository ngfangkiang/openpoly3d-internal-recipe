// Asset: modular_glass_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m seamless architectural curtain wall | 3-tier dado-glazing-cornice | static_diorama
// Grid-locked (alignMode: 'locked', gridSnap: 2.0), flat x=±1.0m mating faces, shared aoYRange.

export const meta = {
    id: 'modular_glass_wall',
    name: 'Modular Glass Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'transparent_glazing', 'tiling_wall'],
    sceneTags: ['modern', 'glass', 'wall', 'modular', 'curtain_wall', 'architecture', 'office', 'clean'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_silver', options: ['alpine_silver', 'obsidian_steel', 'warm_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        mullionCols: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasTopTransom: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Alpine Curtain Wall', values: { colorway: 'alpine_silver', accentColor: '', wallHeight: 3.0, mullionCols: 2, hasTopTransom: true, nightMode: false } },
        compact_min: { label: 'Low Panoramic Bay', values: { colorway: 'alpine_silver', accentColor: '', wallHeight: 2.6, mullionCols: 1, hasTopTransom: false, nightMode: false } },
        grand_max: { label: 'Tall Obsidian Triple', values: { colorway: 'obsidian_steel', accentColor: '', wallHeight: 3.4, mullionCols: 3, hasTopTransom: true, nightMode: false } },
        night_or_state: { label: 'Lit Night Corridor', values: { colorway: 'obsidian_steel', accentColor: '#00E5FF', wallHeight: 3.0, mullionCols: 2, hasTopTransom: false, nightMode: true } },
        alt_silhouette: { label: 'Warm Bronze Atrium', values: { colorway: 'warm_bronze', accentColor: '#FF9E2C', wallHeight: 3.2, mullionCols: 1, hasTopTransom: true, nightMode: false } }
    },
    relatedAssets: ['modular_glass_door_wall', 'modular_glass_corner_post', 'modular_solid_concrete_wall', 'modular_skylight_ceiling'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_silver', 'obsidian_steel', 'warm_bronze'], 'alpine_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const mullionCols = clampInt(options.mullionCols, 1, 3, 2);
    const hasTopTransom = options.hasTopTransom !== undefined ? Boolean(options.hasTopTransom) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, mullionCols, hasTopTransom, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        alpine_silver: { concrete: '#D8DEE6', frame: '#7B8794', hardware: '#C4CFD9', gasket: '#2B3038', glass: '#9AD8F5', led: '#00E5FF' },
        obsidian_steel: { concrete: '#545B66', frame: '#2E343D', hardware: '#A5B2C0', gasket: '#1D2128', glass: '#7BC4E8', led: '#00E5FF' },
        warm_bronze: { concrete: '#C8B9A6', frame: '#6E533B', hardware: '#D4A24C', gasket: '#2E2620', glass: '#A7D7E8', led: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_silver;
    const ledHex = resolveHex(accentColor, pal.led);

    const dadoH = 0.44;
    const sillH = 0.06;
    const corniceH = 0.24;
    const postW = 0.12;
    const dadoTopY = dadoH + sillH;
    const corniceBotY = wallHeight - corniceH;
    const bayW = 2.0 - postW * 2;
    const transomBeamH = 0.09;
    const transomY = corniceBotY - 0.40;
    const glazeTopY = hasTopTransom ? (transomY - transomBeamH * 0.5) : corniceBotY;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.28,
        dadoH,
        sillH,
        dadoTopY,
        corniceH,
        corniceBotY,
        corniceCapH: 0.028,
        postW,
        postD: 0.26,
        bayW,
        transomBeamH,
        transomY,
        glazeTopY,
        glazeH: glazeTopY - dadoTopY,
        glassThick: 0.024,
        gasketH: 0.028,
        gasketD: 0.064,
        railY: 1.06,
        rRail: 0.018,
        rStandoff: 0.013,
        rBolt: 0.016,
        mullionCols,
        hasTopTransom
    });

    const smoothVal = roleProfile.smoothness || 2.5;

    const matConcrete = makeMat('mat_gw_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.86, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matFrame = makeMat('mat_gw_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
        microKind: 'panel_lines', aoYRange: [0, L.wallH]
    });
    const matHardware = makeMat('mat_gw_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGasket = makeMat('mat_gw_gasket', 'primary_surface', {
        color: pal.gasket, roughness: 0.78, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_gw_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matLed = makeMat('mat_gw_led', 'emissive_core', {
        color: ledHex, roughness: 0.16, metalness: 0.05,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.25,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const decalBadgeMat = makeCanvasDecal('mat_gw_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#242A33';
        ctx.beginPath();
        ctx.roundRect(12, 12, w - 24, h - 24, 18);
        ctx.fill();
        ctx.strokeStyle = '#9AD8F5';
        ctx.lineWidth = 6;
        ctx.stroke();
        ctx.fillStyle = '#00E5FF';
        ctx.fillRect(30, 32, 16, h - 64);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('MOD-G02', 64, h * 0.42, w - 92);
        ctx.fillStyle = '#9FB0C2';
        ctx.font = '600 22px sans-serif';
        ctx.fillText('TEMPERED 2.0M', 64, h * 0.74, w - 92);
    }, { width: 384, height: 160, roughness: 0.38, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_silver;
        const lHex = rHex(applied.accentColor, p.led);
        if (matByName.mat_gw_concrete) matByName.mat_gw_concrete.color.set(p.concrete);
        if (matByName.mat_gw_frame) matByName.mat_gw_frame.color.set(p.frame);
        if (matByName.mat_gw_hardware) matByName.mat_gw_hardware.color.set(p.hardware);
        if (matByName.mat_gw_gasket) matByName.mat_gw_gasket.color.set(p.gasket);
        if (matByName.mat_gw_glass) matByName.mat_gw_glass.color.set(p.glass);
        if (matByName.mat_gw_led) {
            matByName.mat_gw_led.color.set(lHex);
            setDayEmissive(matByName.mat_gw_led, lHex, 0.25);
            setNightEmissive(matByName.mat_gw_led, lHex, 1.50);
        }
    });

    // Tier 1: Dado Base, Kickplates & Sill Ledge
    const dadoCore = markNamedPart(makeMesh(
        'wall_dado_core',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matConcrete
    ));
    dadoCore.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoCore);

    const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, 0.11, 0.016, 0.005, 1, smoothVal));
    for (const zSgn of [-1, 1]) {
        const tag = zSgn > 0 ? 'f' : 'b';
        const kick = makeMesh(`wall_kickplate_${tag}`, kickGeo, matHardware);
        kick.position.set(0, 0.055, zSgn * (L.wallD * 0.5 + 0.008));
        animGroup.add(kick);
    }
    kickGeo.dispose();

    const dadoSill = markNamedPart(makeMesh(
        'wall_dado_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, L.sillH, L.wallD + 0.044, 0.010, 1, smoothVal)),
        matFrame
    ));
    dadoSill.position.set(0, L.dadoH + L.sillH * 0.5, 0);
    animGroup.add(dadoSill);

    mountSurfaceDecal('decal_wall_badge', dadoCore, decalBadgeMat, [0.34, 0.14], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, offsetUV: [0.58, 0.06], conformToSurface: 'auto'
    });

    // Tier 3: Top Cornice Core, Weather Cap & Fascia Bands
    const corniceCoreH = L.corniceH - L.corniceCapH;
    const corniceCore = markNamedPart(makeMesh(
        'wall_cornice_core',
        makeRoundedBox(L.wallW, corniceCoreH, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matConcrete
    ));
    corniceCore.position.set(0, L.corniceBotY + corniceCoreH * 0.5, 0);
    animGroup.add(corniceCore);

    const corniceCap = markNamedPart(makeMesh(
        'wall_cornice_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.corniceCapH, L.wallD + 0.036, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] })),
        matFrame
    ));
    corniceCap.position.set(0, L.wallH - L.corniceCapH * 0.5, 0);
    animGroup.add(corniceCap);

    const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, 0.14, 0.018, 0.006, 1, smoothVal));
    for (const zSgn of [-1, 1]) {
        const tag = zSgn > 0 ? 'f' : 'b';
        const fascia = makeMesh(`wall_cornice_fascia_${tag}`, fasciaGeo, matFrame);
        fascia.position.set(0, L.corniceBotY + corniceCoreH * 0.5, zSgn * (L.wallD * 0.5 + 0.009));
        animGroup.add(fascia);
    }
    fasciaGeo.dispose();

    // Side Structural End-Posts (Flush at x = ±1.000m) + Reveal Caps
    const postH = L.corniceBotY - L.dadoTopY;
    const postGeo = makeRoundedBox(L.postW, postH, L.postD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, postH - 0.016, 0.018, 0.006, 1, smoothVal));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const post = markNamedPart(makeMesh(`wall_post_${tag}`, postGeo, matFrame));
        post.position.set(sgn * (L.wallW * 0.5 - L.postW * 0.5), L.dadoTopY + postH * 0.5, 0);
        animGroup.add(post);

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const cap = makeMesh(`wall_post_cap_${tag}_${zTag}`, postCapGeo, matHardware);
            cap.position.set(sgn * (L.wallW * 0.5 - L.postW * 0.5 - 0.006), L.dadoTopY + postH * 0.5, zSgn * (L.postD * 0.5 + 0.009));
            animGroup.add(cap);
        }
    }
    postGeo.dispose();
    postCapGeo.dispose();

    // Optional Upper Transom Beam & Louver Bay
    if (L.hasTopTransom) {
        const transomBeam = markNamedPart(makeMesh(
            'wall_transom_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(L.bayW, L.transomBeamH, 0.22, 0.008, 1, smoothVal)),
            matFrame
        ));
        transomBeam.position.set(0, L.transomY, 0);
        animGroup.add(transomBeam);

        const transomTopY = L.corniceBotY;
        const transomBotY = L.transomY + L.transomBeamH * 0.5;
        const transomClearH = transomTopY - transomBotY;

        const transomGlass = markNamedPart(makeMesh(
            'transom_glass_pane',
            makeRoundedBox(L.bayW - 0.012, transomClearH - 0.016, L.glassThick, 0.004, 1, 2.2),
            matGlass, false
        ));
        transomGlass.position.set(0, transomBotY + transomClearH * 0.5, 0);
        animGroup.add(transomGlass);

        const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.024, 0.022, 0.14, 0.005, 1, smoothVal));
        const louverCount = 3;
        for (let i = 0; i < louverCount; i++) {
            const ly = transomBotY + transomClearH * ((i + 1) / (louverCount + 1));
            const louver = makeMesh(`transom_louver_${i + 1}`, louverGeo, matHardware);
            louver.position.set(0, ly, 0);
            louver.rotation.x = 0.34;
            animGroup.add(louver);
        }
        louverGeo.dispose();
    }

    // Glazing Perimeter Gaskets & Main Tempered Glass Bay
    const gasketGeo = makeRoundedBox(L.bayW - 0.008, L.gasketH, L.gasketD, 0.005, 1, 2.4);
    const gasketBot = makeMesh('glaze_gasket_bot', gasketGeo, matGasket);
    gasketBot.position.set(0, L.dadoTopY + L.gasketH * 0.5, 0);
    const gasketTop = makeMesh('glaze_gasket_top', gasketGeo, matGasket);
    gasketTop.position.set(0, L.glazeTopY - L.gasketH * 0.5, 0);
    animGroup.add(gasketBot, gasketTop);
    gasketGeo.dispose();

    const innerGlazeH = L.glazeH - L.gasketH * 2;
    const innerGlazeMidY = L.dadoTopY + L.glazeH * 0.5;
    const mullionW = 0.068;
    const paneW = (L.bayW - (L.mullionCols - 1) * mullionW) / L.mullionCols;

    const paneGeo = makeRoundedBox(paneW - 0.006, innerGlazeH + 0.010, L.glassThick, 0.004, 1, 2.2);
    for (let c = 0; c < L.mullionCols; c++) {
        const px = -L.bayW * 0.5 + paneW * 0.5 + c * (paneW + mullionW);
        const pane = markNamedPart(makeMesh(`glass_pane_${c + 1}`, paneGeo, matGlass, false));
        pane.position.set(px, innerGlazeMidY, 0);
        animGroup.add(pane);
    }
    paneGeo.dispose();

    // Interior Vertical Mullions (when mullionCols >= 2)
    const mullionXs = [];
    if (L.mullionCols > 1) {
        const mulCoreGeo = makeRoundedBox(mullionW, L.glazeH, 0.16, 0.008, 1, smoothVal);
        const mulCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, L.glazeH - 0.012, 0.20, 0.006, 1, smoothVal));
        for (let m = 1; m < L.mullionCols; m++) {
            const mx = -L.bayW * 0.5 + m * paneW + (m - 0.5) * mullionW;
            mullionXs.push(mx);
            const mCore = markNamedPart(makeMesh(`wall_mullion_${m}`, mulCoreGeo, matFrame));
            mCore.position.set(mx, innerGlazeMidY, 0);
            const mCap = makeMesh(`wall_mullion_cap_${m}`, mulCapGeo, matHardware);
            mCap.position.set(mx, innerGlazeMidY, 0);
            animGroup.add(mCore, mCap);
        }
        mulCoreGeo.dispose();
        mulCapGeo.dispose();
    }

    // Stainless Spider Clamps gripping glass corners (Front & Back)
    const clampPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.052, 0.048, 0.008, 1, smoothVal));
    const clampBoltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.058, 8);
    clampBoltGeo.rotateX(Math.PI * 0.5);
    const clampYs = [L.dadoTopY + 0.16, L.glazeTopY - 0.16];
    let clampIdx = 0;
    for (const sgn of [-1, 1]) {
        const cx = sgn * (L.bayW * 0.5 - 0.055);
        for (const cy of clampYs) {
            clampIdx++;
            const plate = makeMesh(`spider_clamp_${clampIdx}`, clampPlateGeo, matHardware);
            plate.position.set(cx, cy, 0);
            const bolt = makeMesh(`spider_bolt_${clampIdx}`, clampBoltGeo, matFrame);
            bolt.position.set(cx - sgn * 0.018, cy, 0);
            animGroup.add(plate, bolt);
        }
    }
    clampPlateGeo.dispose();
    clampBoltGeo.dispose();

    // Front & Back Horizontal Safety Grab Rails + Machined Standoffs
    const railLen = L.wallW - 0.10;
    const railGeo = new THREE.CylinderGeometry(L.rRail, L.rRail, railLen, 10);
    railGeo.rotateZ(Math.PI * 0.5);
    const standoffXs = [-(L.wallW * 0.5 - L.postW * 0.5), ...mullionXs, (L.wallW * 0.5 - L.postW * 0.5)];
    const standoffGeo = new THREE.CylinderGeometry(L.rStandoff, L.rStandoff, 0.085, 8);
    standoffGeo.rotateX(Math.PI * 0.5);

    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'f' : 'b';
        const railZ = zSgn * (L.postD * 0.5 + 0.052);
        const rail = markNamedPart(makeMesh(`safety_rail_${zTag}`, railGeo, matHardware));
        rail.position.set(0, L.railY, railZ);
        animGroup.add(rail);

        for (let si = 0; si < standoffXs.length; si++) {
            const st = makeMesh(`rail_standoff_${zTag}_${si + 1}`, standoffGeo, matFrame);
            st.position.set(standoffXs[si], L.railY, zSgn * (L.postD * 0.5 + 0.018));
            animGroup.add(st);
        }
    }
    railGeo.dispose();
    standoffGeo.dispose();

    // Localized Architectural LED Reveal Strips (<= 10% Accent Rule)
    const ledGeo = makeRoundedBox(L.bayW - 0.04, 0.020, 0.014, 0.004, 1, 2.2);
    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'f' : 'b';
        const ledTop = makeMesh(`led_strip_top_${zTag}`, ledGeo, matLed, false);
        ledTop.position.set(0, L.corniceBotY + 0.014, zSgn * (L.wallD * 0.5 + 0.008));
        const ledBot = makeMesh(`led_strip_dado_${zTag}`, ledGeo, matLed, false);
        ledBot.position.set(0, L.dadoH - 0.016, zSgn * (L.wallD * 0.5 + 0.008));
        animGroup.add(ledTop, ledBot);
    }
    ledGeo.dispose();

    // Seamless 2m Snap Sockets & Analytical Architecture Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_glass_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}