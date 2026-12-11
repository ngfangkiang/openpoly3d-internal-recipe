// Asset: water_purification_tablet_tin | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'water_purification_tablet_tin',
    name: 'Water Purification Tablet Tin',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_supply', 'openable_container'],
    sceneTags: ['survival', 'camping', 'medical', 'water', 'tin', 'loot', 'pickup', 'consumable', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'expedition_teal', options: ['expedition_teal', 'military_olive', 'rescue_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        openAmount: { type: 'number', group: 'state', default: 0.38, min: 0.0, max: 1.0, step: 0.05 },
        tabletCount: { type: 'integer', group: 'structure', default: 6, min: 2, max: 8, step: 2 },
        hasCarabinerLoop: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Expedition Tin (Cracked Open)',
            values: { colorway: 'expedition_teal', accentColor: '', openAmount: 0.38, tabletCount: 6, hasCarabinerLoop: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Sealed Ration Tin',
            values: { colorway: 'military_olive', accentColor: '', openAmount: 0.0, tabletCount: 2, hasCarabinerLoop: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Full Rescue Supply Tin',
            values: { colorway: 'rescue_amber', accentColor: '', openAmount: 0.88, tabletCount: 8, hasCarabinerLoop: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Night-Glow Emergency Tin',
            values: { colorway: 'expedition_teal', accentColor: '#00E5FF', openAmount: 0.55, tabletCount: 6, hasCarabinerLoop: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Field Olive Open Kit',
            values: { colorway: 'military_olive', accentColor: '#FF9E2C', openAmount: 0.72, tabletCount: 4, hasCarabinerLoop: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['survival_canteen_flask', 'field_first_aid_tin', 'compact_water_filter_straw', 'emergency_ration_pack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        mountPivotAtLocal, makeOffsetGroup, registerJoint, markNamedPart,
        inferPropVfxRoleProfile, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['expedition_teal', 'military_olive', 'rescue_amber'], 'expedition_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.38);
    const rawCount = clampInt(options.tabletCount, 2, 8, 6);
    const tabletCount = Math.max(2, Math.min(8, Math.round(rawCount / 2) * 2));
    const hasCarabinerLoop = options.hasCarabinerLoop !== undefined ? Boolean(options.hasCarabinerLoop) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, openAmount, tabletCount, hasCarabinerLoop, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: 'rare'
    });

    const PALETTES = {
        expedition_teal: { body: '#2E7D8A', trim: '#1F5661', liner: '#42505E', glow: '#00E5FF', strap: '#2D343D' },
        military_olive: { body: '#53684B', trim: '#394933', liner: '#5F5646', glow: '#8CE84B', strap: '#353A32' },
        rescue_amber: { body: '#D47A2A', trim: '#9D4F18', liner: '#494E58', glow: '#FF9E2C', strap: '#2F333B' }
    };
    const pal = PALETTES[colorway] || PALETTES.expedition_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tinW = 0.42 * S;
    const tinD = 0.30 * S;
    const baseH = 0.115 * S;
    const lidH = 0.038 * S;
    const wallT = 0.022 * S;
    const recessD = 0.078 * S;
    const L = strictLayout({
        S, tinW, tinD, baseH, lidH, wallT, recessD,
        innerW: tinW - wallT * 2 - 0.010 * S,
        innerD: tinD - wallT * 2 - 0.010 * S,
        floorY: baseH - recessD,
        rTablet: 0.022 * S,
        rHinge: 0.012 * S,
        rRivet: 0.007 * S,
        rLoop: 0.008 * S,
        openAngleRad: openAmount * (102 * Math.PI / 180),
        tabletCount,
        hasCarabinerLoop
    });

    const matTin = makeMat('mat_tin_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.28, hdrMetalness: 0.64,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTinAccent = makeMat('mat_tin_emboss', 'primary_surface', {
        color: pal.trim, roughness: 0.38, metalness: 0.32, hdrMetalness: 0.68,
        weathering: 'subtle'
    });
    const matSteel = makeMat('mat_tin_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_tin_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_rubber_gasket', 'secondary_trim', {
        color: pal.strap, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matLiner = makeMat('mat_tray_liner', 'cloth_accent', {
        color: pal.liner, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matTablet = makeMat('mat_tablet_chalk', 'stone_mineral', {
        color: '#F2F7FB', roughness: 0.86, metalness: 0.0
    });
    const matBlister = makeMat('mat_blister_clear', 'glass_clear', {
        color: '#DCF5FF', roughness: 0.10, metalness: 0.08,
        transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
    });
    const matParchment = makeMat('mat_desiccant_paper', 'wood_natural', {
        color: '#E7DAC0', roughness: 0.82, metalness: 0.0, microKind: 'cloth'
    });
    const matGlow = makeMat('mat_glow_strip', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matTopDecal = makeCanvasDecal('mat_lid_top_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F7F3E8';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = '#1E2D36';
        ctx.lineWidth = 10;
        ctx.strokeRect(26, 26, w - 52, h - 52);

        ctx.fillStyle = '#1F6D8C';
        ctx.fillRect(36, 36, w - 72, 74);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AQUA-SAFE H2O', w * 0.5, 73, w - 96);

        ctx.fillStyle = '#0097C7';
        ctx.beginPath();
        ctx.moveTo(116, 136);
        ctx.bezierCurveTo(160, 200, 166, 250, 116, 258);
        ctx.bezierCurveTo(66, 250, 72, 200, 116, 136);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(109, 198, 14, 38);
        ctx.fillRect(97, 210, 38, 14);

        ctx.fillStyle = '#1C262E';
        ctx.textAlign = 'left';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('PURIFICATION', 188, 168, w - 230);
        ctx.font = 'bold 32px sans-serif';
        ctx.fillText('TABLETS', 188, 210, w - 230);
        ctx.fillStyle = '#4A5B68';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('1 TAB = 1 LITER · 30 MIN', 188, 250, w - 230);

        ctx.fillStyle = '#D96B27';
        ctx.fillRect(36, h - 84, w - 72, 46);
        ctx.fillStyle = '#FFF7EB';
        ctx.textAlign = 'center';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('WATERPROOF · FIELD GRADE', w * 0.5, h - 61, w - 96);
    }, { width: 512, height: 384, roughness: 0.48, metalness: 0.04, transparent: true });

    const matInnerDecal = makeCanvasDecal('mat_lid_inner_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FAF5E6';
        ctx.fillRect(12, 12, w - 24, h - 24);
        ctx.strokeStyle = '#2B3A42';
        ctx.lineWidth = 8;
        ctx.strokeRect(20, 20, w - 40, h - 40);

        ctx.fillStyle = '#2B3A42';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FIELD DOSAGE GUIDE', w * 0.5, 62, w - 70);

        ctx.fillStyle = '#1E2830';
        ctx.textAlign = 'left';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('1. FILTER DEBRIS FIRST', 44, 126, w - 88);
        ctx.fillText('2. DROP 1 TAB PER 1L', 44, 174, w - 88);
        ctx.fillText('3. SHAKE & WAIT 30M', 44, 222, w - 88);
        ctx.fillStyle = '#1F6D8C';
        ctx.fillText('CLEAR WATER: SAFE TO DRINK', 44, 286, w - 88);
    }, { width: 512, height: 356, roughness: 0.72, metalness: 0.0, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.expedition_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tin_body) matByName.mat_tin_body.color.set(p.body);
        if (matByName.mat_tin_emboss) matByName.mat_tin_emboss.color.set(p.trim);
        if (matByName.mat_tray_liner) matByName.mat_tray_liner.color.set(p.liner);
        if (matByName.mat_rubber_gasket) matByName.mat_rubber_gasket.color.set(p.strap);
        if (matByName.mat_glow_strip) {
            matByName.mat_glow_strip.color.set(g);
            setDayEmissive(matByName.mat_glow_strip, g, 0.22);
            setNightEmissive(matByName.mat_glow_strip, g, 1.35);
        }
    });

    // Primary: Lower Tin Body with Recessed Cavity + Rolled Plinth + Corner Feet
    const baseGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.tinW, L.baseH, L.tinD, L.wallT, L.recessD, 0.010 * S, { upAxis: '+y' }));
    const baseMesh = markNamedPart(makeMesh('tin_base_shell', baseGeo, matTin));
    baseMesh.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseMesh);
    baseGeo.dispose();

    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tinW + 0.012 * S, 0.020 * S, L.tinD + 0.012 * S, 0.007 * S, 2, 2.35));
    const plinthMesh = makeMesh('tin_base_plinth', plinthGeo, matSteel);
    plinthMesh.position.set(0, 0.010 * S, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const footGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.015 * S, 0.007 * S], [0, 0.007 * S]], 10);
    for (const [fi, fx, fz] of [
        [1, -L.tinW * 0.38, -L.tinD * 0.35],
        [2, L.tinW * 0.38, -L.tinD * 0.35],
        [3, -L.tinW * 0.38, L.tinD * 0.35],
        [4, L.tinW * 0.38, L.tinD * 0.35]
    ]) {
        const foot = makeMesh(`tin_foot_${fi}`, footGeo, matRubber);
        foot.position.set(fx, -0.003 * S, fz);
        animGroup.add(foot);
    }
    footGeo.dispose();

    // Waterproof Perimeter Rubber Gasket on Top Rim
    const gx = L.tinW * 0.5 - L.wallT * 0.5;
    const gz = L.tinD * 0.5 - L.wallT * 0.5;
    const gasketPts = [
        [-gx, L.baseH + 0.003 * S, -gz],
        [gx, L.baseH + 0.003 * S, -gz],
        [gx, L.baseH + 0.003 * S, gz],
        [-gx, L.baseH + 0.003 * S, gz]
    ];
    const gasketGeo = makeTaperedTube(gasketPts, 0.0055 * S, 28, 8, { closed: true });
    animGroup.add(markNamedPart(makeMesh('tin_rubber_gasket', gasketGeo, matRubber)));
    gasketGeo.dispose();

    // Side Gripping Ribs (Left & Right)
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, L.baseH * 0.52, 0.018 * S, 0.003 * S, 1, 2.2));
    for (const [sideTag, sgn] of [['l', -1], ['r', 1]]) {
        for (const [ri, rz] of [[1, -0.055 * S], [2, 0.055 * S]]) {
            const rib = makeMesh(`tin_side_rib_${sideTag}_${ri}`, ribGeo, matTinAccent);
            rib.position.set(sgn * (L.tinW * 0.5 + 0.002 * S), L.baseH * 0.52, rz);
            animGroup.add(rib);
        }
    }
    ribGeo.dispose();

    // Interior Cavity Contents: Foam Liner + Blister Pack + Purification Tablets + Desiccant + Test Strip
    const linerH = 0.010 * S;
    const linerGeo = makeRoundedBox(L.innerW, linerH, L.innerD, 0.004 * S, 1, 2.2);
    const linerMesh = markNamedPart(makeMesh('tin_foam_liner', linerGeo, matLiner));
    linerMesh.position.set(0, L.floorY + linerH * 0.5, 0);
    animGroup.add(linerMesh);
    linerGeo.dispose();

    const trayTopY = L.floorY + linerH;
    const blisterW = L.innerW * 0.68;
    const blisterD = L.innerD * 0.86;
    const blisterH = 0.006 * S;
    const blisterX = -L.innerW * 0.14;
    const foilGeo = bakeConvexEdgeHighlight(makeRoundedBox(blisterW, blisterH, blisterD, 0.003 * S, 1, 2.4));
    const foilMesh = markNamedPart(makeMesh('blister_foil_card', foilGeo, matSteel));
    foilMesh.position.set(blisterX, trayTopY + blisterH * 0.5, 0);
    animGroup.add(foilMesh);
    foilGeo.dispose();

    const cols = Math.max(1, L.tabletCount / 2);
    const colSpan = cols > 1 ? blisterW * 0.72 : 0;
    const rowSpan = blisterD * 0.50;
    const tabGeo = makeLatheProfile([
        [0, 0], [L.rTablet * 0.92, 0], [L.rTablet, 0.003 * S],
        [L.rTablet, 0.011 * S], [L.rTablet * 0.88, 0.014 * S], [0, 0.014 * S]
    ], 14);
    const domeGeo = makeLatheProfile([
        [0, 0], [L.rTablet * 1.24, 0], [L.rTablet * 1.18, 0.016 * S],
        [L.rTablet * 0.86, 0.021 * S], [0, 0.022 * S]
    ], 14);

    for (let i = 0; i < L.tabletCount; i++) {
        const cIdx = i % cols;
        const rIdx = Math.floor(i / cols);
        const tx = blisterX + (cols > 1 ? (-colSpan * 0.5 + (cIdx / (cols - 1)) * colSpan) : 0);
        const tz = -rowSpan * 0.5 + rIdx * rowSpan;

        const tab = makeMesh(`purification_tablet_${i + 1}`, tabGeo, matTablet);
        tab.position.set(tx, trayTopY + blisterH, tz);
        animGroup.add(tab);

        const dome = makeMesh(`blister_dome_${i + 1}`, domeGeo, matBlister, false);
        dome.position.set(tx, trayTopY + blisterH - 0.001 * S, tz);
        animGroup.add(dome);
    }

    // Right Interior Zone: Silica Desiccant Packet + Chlorine Test Strip
    const rightZoneX = L.innerW * 0.34;
    const desW = L.innerW * 0.24;
    const desD = L.innerD * 0.56;
    const desH = 0.022 * S;
    const desGeo = makeRoundedBox(desW, desH, desD, 0.007 * S, 2, 2.6);
    const desMesh = markNamedPart(makeMesh('silica_desiccant_packet', desGeo, matParchment));
    desMesh.position.set(rightZoneX, trayTopY + desH * 0.5 - 0.001 * S, -L.innerD * 0.14);
    desMesh.rotation.y = (rand() - 0.5) * 0.09;
    animGroup.add(desMesh);
    desGeo.dispose();

    const stripGeo = makeRoundedBox(desW * 0.84, 0.008 * S, L.innerD * 0.18, 0.002 * S, 1, 2.2);
    const stripMesh = makeMesh('chlorine_test_strip', stripGeo, matTinAccent);
    stripMesh.position.set(rightZoneX, trayTopY + 0.004 * S, L.innerD * 0.30);
    animGroup.add(stripMesh);
    stripGeo.dispose();

    const stripTipGeo = makeRoundedBox(desW * 0.32, 0.009 * S, L.innerD * 0.14, 0.002 * S, 1, 2.2);
    const stripTip = makeMesh('test_strip_indicator', stripTipGeo, matGlow);
    stripTip.position.set(rightZoneX + desW * 0.22, trayTopY + 0.005 * S, L.innerD * 0.30);
    animGroup.add(stripTip);
    stripTipGeo.dispose();

    // Loose extra tablet resting near test strip when tabletCount >= 6
    if (L.tabletCount >= 6) {
        const looseTab = makeMesh('loose_tablet_ready', tabGeo, matTablet);
        looseTab.position.set(rightZoneX - desW * 0.16, trayTopY + 0.008 * S, L.innerD * 0.30);
        looseTab.rotation.z = 0.12;
        animGroup.add(looseTab);
    }
    tabGeo.dispose();
    domeGeo.dispose();

    // Rear Barrel Hinges + Rivets (Back-3/4 Polish)
    const hingeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.028 * S], [L.rHinge, -0.028 * S], [L.rHinge, 0.028 * S], [0, 0.028 * S]
    ], 12));
    const hingePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.036 * S, 0.010 * S, 0.003 * S, 1, 2.2));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const [hi, hx] of [[1, -L.tinW * 0.28], [2, L.tinW * 0.28]]) {
        const knuckle = makeMesh(`hinge_knuckle_${hi}`, hingeGeo, matSteel);
        knuckle.rotation.z = -Math.PI * 0.5;
        knuckle.position.set(hx, L.baseH + 0.004 * S, -L.tinD * 0.5 - 0.005 * S);
        animGroup.add(knuckle);

        const plate = makeMesh(`hinge_plate_${hi}`, hingePlateGeo, matSteel);
        plate.position.set(hx, L.baseH - 0.020 * S, -L.tinD * 0.5 - 0.002 * S);
        animGroup.add(plate);

        for (const [ri, rxOff] of [[1, -0.018 * S], [2, 0.018 * S]]) {
            const riv = makeMesh(`hinge_rivet_${hi}_${ri}`, rivetGeo, matBrass);
            riv.position.set(hx + rxOff, L.baseH - 0.020 * S, -L.tinD * 0.5 - 0.007 * S);
            animGroup.add(riv);
        }
    }
    hingeGeo.dispose();
    hingePlateGeo.dispose();

    // Front Toggle Clasp + Night-Finder Glow Dot (Front-3/4 Polish)
    const claspPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.056 * S, 0.014 * S, 0.004 * S, 1, 2.2));
    const claspPlate = markNamedPart(makeMesh('front_clasp_plate', claspPlateGeo, matSteel));
    claspPlate.position.set(0, L.baseH * 0.56, L.tinD * 0.5 + 0.004 * S);
    animGroup.add(claspPlate);
    claspPlateGeo.dispose();

    const claspBailPts = [
        [-0.026 * S, L.baseH * 0.62, L.tinD * 0.5 + 0.010 * S],
        [-0.026 * S, L.baseH * 0.94, L.tinD * 0.5 + 0.016 * S],
        [0.026 * S, L.baseH * 0.94, L.tinD * 0.5 + 0.016 * S],
        [0.026 * S, L.baseH * 0.62, L.tinD * 0.5 + 0.010 * S]
    ];
    const claspBailGeo = makeTaperedTube(claspBailPts, 0.0045 * S, 16, 6);
    animGroup.add(makeMesh('front_clasp_bail', claspBailGeo, matBrass));
    claspBailGeo.dispose();

    const claspDotGeo = makeRoundedBox(0.036 * S, 0.014 * S, 0.008 * S, 0.003 * S, 1, 2.4);
    const claspDot = makeMesh('clasp_glow_badge', claspDotGeo, matGlow);
    claspDot.position.set(0, L.baseH * 0.44, L.tinD * 0.5 + 0.010 * S);
    animGroup.add(claspDot);
    claspDotGeo.dispose();

    // Optional Side Carabiner Bail & Silicone Retention Strap (Structure Knob)
    if (L.hasCarabinerLoop) {
        const brkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.048 * S, 0.056 * S, 0.004 * S, 1, 2.2));
        const brk = markNamedPart(makeMesh('carabiner_anchor_bracket', brkGeo, matSteel));
        brk.position.set(L.tinW * 0.5 + 0.005 * S, L.baseH * 0.54, 0);
        animGroup.add(brk);
        brkGeo.dispose();

        for (const [bi, bz] of [[1, -0.016 * S], [2, 0.016 * S]]) {
            const riv = makeMesh(`carabiner_rivet_${bi}`, rivetGeo, matBrass);
            riv.position.set(L.tinW * 0.5 + 0.013 * S, L.baseH * 0.54, bz);
            animGroup.add(riv);
        }

        const loopPts = [
            [L.tinW * 0.5 + 0.012 * S, L.baseH * 0.54, -0.026 * S],
            [L.tinW * 0.5 + 0.068 * S, L.baseH * 0.48, -0.034 * S],
            [L.tinW * 0.5 + 0.084 * S, L.baseH * 0.44, 0],
            [L.tinW * 0.5 + 0.068 * S, L.baseH * 0.48, 0.034 * S],
            [L.tinW * 0.5 + 0.012 * S, L.baseH * 0.54, 0.026 * S]
        ];
        const loopGeo = makeTaperedTube(loopPts, L.rLoop, 24, 8, { closed: true });
        animGroup.add(markNamedPart(makeMesh('carabiner_d_ring', loopGeo, matBrass)));
        loopGeo.dispose();

        const bandGeo = makeRoundedBox(0.032 * S, L.baseH + 0.006 * S, L.tinD + 0.016 * S, 0.005 * S, 1, 2.3);
        const band = makeMesh('silicone_keeper_band', bandGeo, matRubber);
        band.position.set(-L.tinW * 0.34, L.baseH * 0.5, 0);
        animGroup.add(band);
        bandGeo.dispose();
    }
    rivetGeo.dispose();

    // Articulated Hinged Lid (Zeroed Rest Pose lid_pivot -> lid_offset)
    const lidPivot = mountPivotAtLocal('lid_pivot', animGroup, [0, L.baseH + 0.004 * S, -L.tinD * 0.5], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-115, 0] }, defaultOpenRatio: openAmount
    });
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [-L.openAngleRad, 0, 0] });

    const lidShellW = L.tinW + 0.008 * S;
    const lidShellD = L.tinD + 0.008 * S;
    const lidGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        lidShellW, L.lidH, lidShellD, 0.018 * S, L.lidH * 0.60, 0.009 * S, { upAxis: '-y' }
    ));
    const lidMesh = markNamedPart(makeMesh('tin_lid_shell', lidGeo, matTin));
    lidMesh.position.set(0, L.lidH * 0.5, L.tinD * 0.5);
    lidOffset.add(lidMesh);
    lidGeo.dispose();

    const embossW = L.tinW * 0.84;
    const embossD = L.tinD * 0.78;
    const embossGeo = bakeConvexEdgeHighlight(makeRoundedBox(embossW, 0.010 * S, embossD, 0.004 * S, 2, 2.4));
    const embossMesh = markNamedPart(makeMesh('tin_lid_emboss_plate', embossGeo, matTinAccent));
    embossMesh.position.set(0, L.lidH + 0.003 * S, L.tinD * 0.5);
    lidOffset.add(embossMesh);
    embossGeo.dispose();

    mountSurfaceDecal('lid_top_label_decal', embossMesh, matTopDecal, [embossW * 0.90, embossD * 0.88], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: lidOffset
    });

    const cardW = L.tinW * 0.78;
    const cardD = L.tinD * 0.72;
    const cardGeo = makeRoundedBox(cardW, 0.006 * S, cardD, 0.002 * S, 1, 2.2);
    const cardMesh = makeMesh('lid_inner_card_plate', cardGeo, matParchment);
    cardMesh.position.set(0, L.lidH * 0.60 - 0.003 * S, L.tinD * 0.5);
    lidOffset.add(cardMesh);
    cardGeo.dispose();

    mountSurfaceDecal('lid_inner_guide_decal', cardMesh, matInnerDecal, [cardW * 0.90, cardD * 0.86], {
        face: '-y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: lidOffset
    });

    const tabLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.3));
    const tabLip = makeMesh('lid_front_thumb_tab', tabLipGeo, matSteel);
    tabLip.position.set(0, L.lidH * 0.42, L.tinD + 0.008 * S);
    lidOffset.add(tabLip);
    tabLipGeo.dispose();

    // Sockets & Colliders
    addSocket('pickup_center', animGroup, [0, L.baseH * 0.55, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_tin_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}