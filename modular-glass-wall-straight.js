// Asset: modular_glass_wall_straight | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Straight 2.0m modular architectural curtain glass wall with 3-tier dado-glazing-cornice massing
// Rigid static_diorama kit with seamless x=±1.0m mating faces, stepped mullions, and night cove LEDs

export const meta = {
    id: 'modular_glass_wall_straight',
    name: 'Modular Glass Wall Straight',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'transparent_window', 'tiling_wall'],
    sceneTags: ['modular', 'glass', 'wall', 'straight', 'curtain_wall', 'modern', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'architect_slate', options: ['architect_slate', 'frost_titanium', 'bronze_atrium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        mullionCols: { type: 'integer', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'sleek_fascia', options: ['sleek_fascia', 'louvre_canopy', 'minimal_cap'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Architect Glass Wall', values: { colorway: 'architect_slate', accentColor: '', wallHeight: 3.0, mullionCols: 2, topTrimStyle: 'sleek_fascia', nightMode: false } },
        compact_min: { label: 'Low Panoramic Bay', values: { colorway: 'frost_titanium', accentColor: '', wallHeight: 2.6, mullionCols: 1, topTrimStyle: 'minimal_cap', nightMode: false } },
        grand_max: { label: 'Tall Atrium Canopy', values: { colorway: 'bronze_atrium', accentColor: '', wallHeight: 3.4, mullionCols: 3, topTrimStyle: 'louvre_canopy', nightMode: false } },
        night_or_state: { label: 'Lit Night Corridor', values: { colorway: 'architect_slate', accentColor: '#00E5FF', wallHeight: 3.0, mullionCols: 2, topTrimStyle: 'louvre_canopy', nightMode: true } },
        alt_silhouette: { label: 'Bronze Gallery Wall', values: { colorway: 'bronze_atrium', accentColor: '#FF9E2C', wallHeight: 3.2, mullionCols: 1, topTrimStyle: 'sleek_fascia', nightMode: false } }
    },
    relatedAssets: ['modular_glass_wall_corner', 'modular_glass_door_frame', 'modular_glass_wall_t_junction', 'modular_glass_railing_straight'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['architect_slate', 'frost_titanium', 'bronze_atrium'], 'architect_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const mullionCols = clampInt(options.mullionCols, 1, 3, 2);
    const topTrimStyle = pick(options.topTrimStyle, ['sleek_fascia', 'louvre_canopy', 'minimal_cap'], 'sleek_fascia');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, mullionCols, topTrimStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        architect_slate: { plinth: '#727A86', frame: '#3C4450', hardware: '#C4CED8', glass: '#8FD3F4', gasket: '#252A30', led: '#00E5FF', band: '#DCE8F2' },
        frost_titanium: { plinth: '#B5BDC6', frame: '#7F8A96', hardware: '#DCE4EC', glass: '#AEE4FA', gasket: '#2E343C', led: '#38BDF8', band: '#F0F6FC' },
        bronze_atrium: { plinth: '#8C7E70', frame: '#4E3F33', hardware: '#D4A24C', glass: '#9BCFE0', gasket: '#26221E', led: '#FF9E2C', band: '#EFE4D4' }
    };
    const pal = PALETTES[colorway] || PALETTES.architect_slate;
    const ledHex = resolveHex(accentColor, pal.led);
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

    const plinthH = 0.44;
    const sillH = 0.052;
    const headerH = 0.28;
    const capH = 0.036;
    const bayBotY = plinthH + sillH;
    const bayTopY = wallHeight - headerH;
    const bayH = bayTopY - bayBotY;
    const jambW = 0.092;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.28,
        plinthH,
        sillH,
        headerH,
        capH,
        jambW,
        jambD: 0.22,
        mullionW: 0.064,
        mullionD: 0.18,
        transomH: 0.072,
        transomD: 0.16,
        transomY: bayTopY - 0.50,
        bayBotY,
        bayTopY,
        bayH,
        innerSpanW: 2.0 - jambW * 2,
        gasketD: 0.068,
        glassD: 0.024,
        mullionCols
    });

    const matPlinth = makeMat('mat_wall_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matFrame = makeMat('mat_wall_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.78,
        microTexture: true, microKind: 'panel_lines', aoYRange: [0, L.wallH]
    });
    const matHardware = makeMat('mat_wall_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matGasket = makeMat('mat_wall_gasket', 'primary_surface', {
        color: pal.gasket, roughness: 0.84, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matBand = makeMat('mat_wall_frost_band', 'secondary_trim', {
        color: pal.band, roughness: 0.36, metalness: 0.08, transparent: true, opacity: 0.72, depthWrite: false, side: THREE.FrontSide
    });
    const matGlass = makeMat('mat_wall_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matLed = makeMat('mat_wall_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.06,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.25,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_wall_plaque', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B323C';
        ctx.beginPath();
        ctx.roundRect(6, 6, w - 12, h - 12, 14);
        ctx.fill();
        ctx.strokeStyle = '#B8C4D0';
        ctx.lineWidth = 4;
        ctx.stroke();
        ctx.fillStyle = ledHex;
        ctx.fillRect(24, 24, 14, h - 48);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('MOD-G2 // BAY 01', 56, h * 0.40, w - 84);
        ctx.fillStyle = '#9FB0C2';
        ctx.font = '600 20px sans-serif';
        ctx.fillText('TEMPERED SAFETY GLAZING · 2000MM', 56, h * 0.72, w - 84);
    }, { width: 512, height: 128, roughness: 0.38, metalness: 0.25, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.architect_slate;
        const lHex = rHex(applied.accentColor, p.led);
        if (matByName.mat_wall_plinth) matByName.mat_wall_plinth.color.set(p.plinth);
        if (matByName.mat_wall_frame) matByName.mat_wall_frame.color.set(p.frame);
        if (matByName.mat_wall_hardware) matByName.mat_wall_hardware.color.set(p.hardware);
        if (matByName.mat_wall_gasket) matByName.mat_wall_gasket.color.set(p.gasket);
        if (matByName.mat_wall_frost_band) matByName.mat_wall_frost_band.color.set(p.band);
        if (matByName.mat_wall_glass) matByName.mat_wall_glass.color.set(p.glass);
        if (matByName.mat_wall_led) {
            matByName.mat_wall_led.color.set(lHex);
            setDayEmissive(matByName.mat_wall_led, lHex, 0.25);
            setNightEmissive(matByName.mat_wall_led, lHex, 1.55);
        }
    });

    // 1. Base Plinth Dado (flush x=±1.0m mating faces)
    const plinthMesh = markNamedPart(makeMesh(
        'wall_plinth_base',
        makeRoundedBox(L.wallW, L.plinthH, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matPlinth
    ));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, 0.095, 0.016, 0.004, 1, 2.5));
    const revealGeo = makeRoundedBox(L.wallW - 0.016, 0.022, 0.014, 0.003, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'f' : 'b';
        const kick = makeMesh(`wall_kickplate_${sideTag}`, kickGeo, matHardware);
        kick.position.set(0, 0.048, sgn * (L.wallD * 0.5 + 0.005));
        animGroup.add(kick);

        const rev = makeMesh(`wall_plinth_reveal_${sideTag}`, revealGeo, matFrame);
        rev.position.set(0, L.plinthH - 0.055, sgn * (L.wallD * 0.5 + 0.004));
        animGroup.add(rev);
    }
    kickGeo.dispose();
    revealGeo.dispose();

    const sillMesh = markNamedPart(makeMesh(
        'wall_plinth_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.012, L.sillH, L.wallD + 0.036, 0.010, 1, smoothVal)),
        matFrame
    ));
    sillMesh.position.set(0, L.plinthH + L.sillH * 0.5, 0);
    animGroup.add(sillMesh);

    mountSurfaceDecal('wall_plinth_decal', plinthMesh, matPlaque, [0.42, 0.105], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, offsetUV: [0.56, 0.02], conformToSurface: 'auto'
    });

    // 2. Upper Header Beam & Top Coping Cap
    const beamH = L.headerH - L.capH;
    const headerMesh = markNamedPart(makeMesh(
        'wall_header_beam',
        makeRoundedBox(L.wallW, beamH, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matFrame
    ));
    headerMesh.position.set(0, L.bayTopY + beamH * 0.5, 0);
    animGroup.add(headerMesh);

    const topCapMesh = markNamedPart(makeMesh(
        'wall_top_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.012, L.capH, L.wallD + 0.028, 0.008, 1, smoothVal)),
        matHardware
    ));
    topCapMesh.position.set(0, L.wallH - L.capH * 0.5, 0);
    animGroup.add(topCapMesh);

    const ledGeo = makeRoundedBox(L.wallW - 0.14, 0.016, 0.014, 0.004, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'f' : 'b';
        const led = markNamedPart(makeMesh(`wall_led_strip_${sideTag}`, ledGeo, matLed, false));
        led.position.set(0, L.bayTopY + 0.026, sgn * (L.wallD * 0.5 + 0.004));
        animGroup.add(led);
    }
    ledGeo.dispose();

    // 3. Outer Vertical Jambs (flush at x=±1.0m, inset in Z from plinth/header)
    const jambGeo = makeRoundedBox(L.jambW, L.bayH, L.jambD, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const jambRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, L.bayH - 0.04, L.jambD + 0.044, 0.006, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const jx = sgn * (L.wallW * 0.5 - L.jambW * 0.5);
        const jamb = markNamedPart(makeMesh(`wall_jamb_${tag}`, jambGeo, matFrame));
        jamb.position.set(jx, L.bayBotY + L.bayH * 0.5, 0);
        animGroup.add(jamb);

        const rib = makeMesh(`wall_jamb_rib_${tag}`, jambRibGeo, matHardware);
        rib.position.set(sgn * (L.wallW * 0.5 - L.jambW * 0.56), L.bayBotY + L.bayH * 0.5, 0);
        animGroup.add(rib);
    }
    jambGeo.dispose();
    jambRibGeo.dispose();

    // 4. Horizontal Transom Bar & Continuous Glazing Gaskets
    const transomMesh = markNamedPart(makeMesh(
        'wall_transom_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpanW, L.transomH, L.transomD, 0.008, 1, smoothVal)),
        matFrame
    ));
    transomMesh.position.set(0, L.transomY, 0);
    animGroup.add(transomMesh);

    const gasketSpanW = L.innerSpanW - 0.004;
    const gasketGeo = makeRoundedBox(gasketSpanW, 0.022, L.gasketD, 0.004, 1, 2.4);
    const gasketYList = [
        ['wall_gasket_bot', L.bayBotY + 0.011],
        ['wall_gasket_transom_bot', L.transomY - L.transomH * 0.5 - 0.011],
        ['wall_gasket_transom_top', L.transomY + L.transomH * 0.5 + 0.011],
        ['wall_gasket_top', L.bayTopY - 0.011]
    ];
    for (const [gName, gy] of gasketYList) {
        const gm = makeMesh(gName, gasketGeo, matGasket);
        gm.position.set(0, gy, 0);
        animGroup.add(gm);
    }
    gasketGeo.dispose();

    // 5. Interior Vertical Mullions, Multi-Bay Glazing & Spider Point-Fixings
    const innerMulCount = L.mullionCols - 1;
    const bayW = (L.innerSpanW - innerMulCount * L.mullionW) / L.mullionCols;
    const lowerGlassH = (L.transomY - L.transomH * 0.5 - 0.020) - (L.bayBotY + 0.020);
    const lowerGlassCenterY = (L.bayBotY + 0.020) + lowerGlassH * 0.5;
    const upperGlassH = (L.bayTopY - 0.020) - (L.transomY + L.transomH * 0.5 + 0.020);
    const upperGlassCenterY = (L.transomY + L.transomH * 0.5 + 0.020) + upperGlassH * 0.5;

    if (innerMulCount > 0) {
        const mulGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mullionW, L.bayH, L.mullionD, 0.008, 1, smoothVal));
        const mulCapGeo = makeRoundedBox(0.024, L.bayH - 0.04, L.mullionD + 0.026, 0.005, 1, 2.5);
        for (let i = 0; i < innerMulCount; i++) {
            const mx = -L.innerSpanW * 0.5 + (i + 1) * bayW + (i + 0.5) * L.mullionW;
            const mul = markNamedPart(makeMesh(`wall_mullion_${i + 1}`, mulGeo, matFrame));
            mul.position.set(mx, L.bayBotY + L.bayH * 0.5, 0);
            animGroup.add(mul);

            const mCap = makeMesh(`wall_mullion_fin_${i + 1}`, mulCapGeo, matHardware);
            mCap.position.set(mx, L.bayBotY + L.bayH * 0.5, 0);
            animGroup.add(mCap);
        }
        mulGeo.dispose();
        mulCapGeo.dispose();
    }

    const lowerGlassGeo = makeRoundedBox(bayW + 0.012, lowerGlassH + 0.012, L.glassD, 0.004, 1, 2.4);
    const upperGlassGeo = makeRoundedBox(bayW + 0.012, upperGlassH + 0.012, L.glassD, 0.004, 1, 2.4);
    for (let i = 0; i < L.mullionCols; i++) {
        const bx = -L.innerSpanW * 0.5 + i * (bayW + L.mullionW) + bayW * 0.5;
        const gLow = markNamedPart(makeMesh(`wall_glass_lower_${i + 1}`, lowerGlassGeo, matGlass, false));
        gLow.position.set(bx, lowerGlassCenterY, 0);
        animGroup.add(gLow);

        const gUp = makeMesh(`wall_glass_upper_${i + 1}`, upperGlassGeo, matGlass, false);
        gUp.position.set(bx, upperGlassCenterY, 0);
        animGroup.add(gUp);
    }
    lowerGlassGeo.dispose();
    upperGlassGeo.dispose();

    // Frosted Safety Manifestation Band (both front and back faces, proud of glass by 5mm)
    const bandGeo = makeRoundedBox(L.innerSpanW - 0.024, 0.068, 0.006, 0.002, 1, 2.4);
    const bandY = Math.min(L.transomY - 0.34, 1.32);
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'f' : 'b';
        const band = makeMesh(`wall_safety_band_${sideTag}`, bandGeo, matBand, false);
        band.position.set(0, bandY, sgn * (L.glassD * 0.5 + 0.007));
        animGroup.add(band);
    }
    bandGeo.dispose();

    // Chunky Spider Glazing Clamps on Outer Jambs (embedded into jambs, gripping glass)
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082, 0.044, 0.066, 0.008, 1, 2.6));
    const clampYPositions = [L.bayBotY + 0.16, L.transomY - 0.18];
    let clampIdx = 0;
    for (const sgn of [-1, 1]) {
        for (const cy of clampYPositions) {
            clampIdx++;
            const clampMesh = makeMesh(`wall_spider_clamp_${clampIdx}`, clampGeo, matHardware);
            clampMesh.position.set(sgn * (L.innerSpanW * 0.5 - 0.022), cy, 0);
            animGroup.add(clampMesh);
        }
    }
    clampGeo.dispose();

    // 6. Top Trim Style Structure Variants (strictly inside |x| <= 0.992m)
    if (topTrimStyle === 'sleek_fascia') {
        const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.020, 0.115, 0.026, 0.008, 1, smoothVal));
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'f' : 'b';
            const fascia = markNamedPart(makeMesh(`wall_fascia_${sideTag}`, fasciaGeo, matHardware));
            fascia.position.set(0, L.wallH - L.capH - 0.088, sgn * (L.wallD * 0.5 + 0.010));
            animGroup.add(fascia);
        }
        fasciaGeo.dispose();

        const endTabGeo = makeRoundedBox(0.056, 0.135, L.wallD + 0.048, 0.008, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const tab = makeMesh(`wall_fascia_collar_${tag}`, endTabGeo, matFrame);
            tab.position.set(sgn * 0.945, L.wallH - L.capH - 0.088, 0);
            animGroup.add(tab);
        }
        endTabGeo.dispose();
    } else if (topTrimStyle === 'louvre_canopy') {
        const armProfile = [[0, 0.05], [0.36, 0.02], [0.36, -0.02], [0, -0.06]];
        const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armProfile, 0.042, 0.006, { axis: 'x', cornerRadius: 0.006 }));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const arm = markNamedPart(makeMesh(`wall_canopy_arm_${tag}`, armGeo, matHardware));
            arm.position.set(sgn * 0.84, L.wallH - 0.12, L.wallD * 0.5 - 0.02);
            animGroup.add(arm);
        }
        armGeo.dispose();

        const louvreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.06, 0.020, 0.062, 0.004, 1, 2.5));
        for (let i = 0; i < 4; i++) {
            const lz = L.wallD * 0.5 + 0.075 + i * 0.078;
            const ly = L.wallH - 0.105 - i * 0.008;
            const blade = makeMesh(`wall_louvre_blade_${i + 1}`, louvreGeo, matFrame);
            blade.position.set(0, ly, lz);
            blade.rotation.x = 0.28;
            animGroup.add(blade);
        }
        louvreGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['modular_wall'] });

    addAutoCollider(animGroup, { name: 'col_glass_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}