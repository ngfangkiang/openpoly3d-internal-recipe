// Asset: icing_turret_castle | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center (+Z front)
// Whimsical vinyl_chibi confectionery keep with scalloped icing turrets, spiral spires & skinned pennant

export const meta = {
    id: 'icing_turret_castle',
    name: 'Icing Turret Castle',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['castle', 'candy', 'icing', 'turret', 'fairytale', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'strawberry_cream', options: ['strawberry_cream', 'mint_chocolate', 'blueberry_lavender'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        keepWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.3 },
        turretHeight: { type: 'number', group: 'proportion', default: 4.6, min: 3.8, max: 5.4, step: 0.4 },
        hasGrandSpireAndBanners: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Strawberry Cream Castle',
            values: { colorway: 'strawberry_cream', accentColor: '', keepWidth: 4.2, turretHeight: 4.6, hasGrandSpireAndBanners: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Petite Cupcake Keep',
            values: { colorway: 'strawberry_cream', accentColor: '', keepWidth: 3.6, turretHeight: 3.8, hasGrandSpireAndBanners: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Sugar Citadel',
            values: { colorway: 'blueberry_lavender', accentColor: '', keepWidth: 4.8, turretHeight: 5.4, hasGrandSpireAndBanners: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Mint Lantern Fortress',
            values: { colorway: 'mint_chocolate', accentColor: '#FF9E2C', keepWidth: 4.2, turretHeight: 5.0, hasGrandSpireAndBanners: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Frosted Bastion',
            values: { colorway: 'blueberry_lavender', accentColor: '#FF3B6B', keepWidth: 4.5, turretHeight: 4.2, hasGrandSpireAndBanners: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['candy_cane_gate_arch', 'gingerbread_guard_tower', 'gumdrop_fountain_plaza', 'wafer_bridge_span'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeSubdividedSheet, makeStrutBetween,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        makeBonePivot, bindAutoSkinByAxis, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['strawberry_cream', 'mint_chocolate', 'blueberry_lavender'], 'strawberry_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const keepWidth = clamp(options.keepWidth, 3.6, 4.8, 4.2);
    const turretHeight = clamp(options.turretHeight, 3.8, 5.4, 4.6);
    const hasGrandSpireAndBanners = options.hasGrandSpireAndBanners !== undefined ? Boolean(options.hasGrandSpireAndBanners) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, keepWidth, turretHeight, hasGrandSpireAndBanners, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        strawberry_cream: {
            biscuit: '#C98A55', wafer: '#8C5835', icing: '#FFF5EB',
            roof: '#F26D8E', glaze: '#FF3B6B', banner: '#E84A74',
            foliage: '#7ED6A2', brass: '#E2B44F', glow: '#FFBE42'
        },
        mint_chocolate: {
            biscuit: '#6E4632', wafer: '#4B2E21', icing: '#DFF9EE',
            roof: '#4CC9A0', glaze: '#FF6B8A', banner: '#2E9E7B',
            foliage: '#A5E8C8', brass: '#D8AD52', glow: '#FF9E2C'
        },
        blueberry_lavender: {
            biscuit: '#B98C62', wafer: '#73503C', icing: '#F6F0FF',
            roof: '#7B6CE6', glaze: '#FF5C93', banner: '#5A4BC4',
            foliage: '#89D2DC', brass: '#E8C05A', glow: '#FFD166'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.strawberry_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        wallTaper: roleProfile.wallTaper || 0.93,
        plinthW: (keepWidth + 1.55) * S,
        plinthH: 0.28 * S,
        plinthD: 5.1 * S,
        terraceW: (keepWidth + 1.15) * S,
        terraceH: 0.14 * S,
        terraceD: 4.65 * S,
        keepW: keepWidth * S,
        keepH: 2.75 * S,
        keepD: 3.35 * S,
        turretH: turretHeight * S,
        rTurret: 0.62 * S,
        spireConeH: 1.55 * S,
        rGrandTurret: 0.78 * S,
        grandKeepH: (turretHeight + 1.25) * S,
        grandSpireH: 1.95 * S,
        rCherry: 0.14 * S,
        hasGrandSpireAndBanners: hasGrandSpireAndBanners ? 1 : 0
    });

    const matWafer = makeMat('mat_castle_wafer', 'stone_mineral', { color: pal.wafer, roughness: 0.88, metalness: 0.02, aoMode: 'warm' });
    const matBiscuit = makeMat('mat_castle_biscuit', 'wood_natural', { color: pal.biscuit, roughness: 0.80, metalness: 0.02, microKind: 'cork', aoMode: 'warm' });
    const matIcing = makeMat('mat_castle_icing', 'primary_surface', { color: pal.icing, roughness: 0.44, metalness: 0.03, aoMode: 'warm' });
    const matRoof = makeMat('mat_castle_roof', 'secondary_trim', { color: pal.roof, roughness: 0.26, metalness: 0.08, aoMode: 'warm' });
    const matGlaze = makeMat('mat_castle_candy_gloss', 'organic_skin', { color: pal.glaze, roughness: 0.16, metalness: 0.08, aoMode: 'warm' });
    const matBanner = makeMat('mat_castle_banner', 'cloth_accent', { color: pal.banner, roughness: 0.68, metalness: 0.02, microKind: 'cloth_fold' });
    const matFoliage = makeMat('mat_castle_gumdrop', 'primary_surface', { color: pal.foliage, roughness: 0.48, metalness: 0.04, aoMode: 'warm' });
    const matBrass = makeMat('mat_castle_sugar_gold', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_castle_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.strawberry_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_castle_wafer) matByName.mat_castle_wafer.color.set(p.wafer);
        if (matByName.mat_castle_biscuit) matByName.mat_castle_biscuit.color.set(p.biscuit);
        if (matByName.mat_castle_icing) matByName.mat_castle_icing.color.set(p.icing);
        if (matByName.mat_castle_roof) matByName.mat_castle_roof.color.set(p.roof);
        if (matByName.mat_castle_candy_gloss) matByName.mat_castle_candy_gloss.color.set(p.glaze);
        if (matByName.mat_castle_banner) matByName.mat_castle_banner.color.set(p.banner);
        if (matByName.mat_castle_gumdrop) matByName.mat_castle_gumdrop.color.set(p.foliage);
        if (matByName.mat_castle_sugar_gold) matByName.mat_castle_sugar_gold.color.set(p.brass);
        if (matByName.mat_castle_window_glow) {
            matByName.mat_castle_window_glow.color.set(g);
            setDayEmissive(matByName.mat_castle_window_glow, g, 0.24);
            setNightEmissive(matByName.mat_castle_window_glow, g, 1.45);
        }
    });

    const segRadial = lodSeg(16, 10);

    // 1. Tiered Cookie Plinth & Frosted Meadow Terrace
    const plinth = markNamedPart(makeMesh('castle_wafer_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.4), matWafer));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const terraceY = L.plinthH - 0.02 * S;
    const terrace = markNamedPart(makeMesh('castle_icing_terrace', makeRoundedBox(L.terraceW, L.terraceH, L.terraceD, 0.08 * S, 2, 2.35), matIcing));
    terrace.position.set(0, terraceY + L.terraceH * 0.5, 0);
    animGroup.add(terrace);

    const groundTopY = terraceY + L.terraceH;
    const wallBaseY = groundTopY - 0.03 * S;

    // 2. Main Biscuit Keep, Stepped Wafer Dado & Scalloped Icing Parapet
    const keepBody = markNamedPart(makeMesh('castle_keep_body', makeRoundedBox(L.keepW, L.keepH, L.keepD, 0.10 * S, 2, 2.45, L.wallTaper), matBiscuit));
    keepBody.position.set(0, wallBaseY + L.keepH * 0.5, 0);
    animGroup.add(keepBody);

    const keepDado = makeMesh('castle_wafer_dado', makeRoundedBox(L.keepW + 0.14 * S, 0.56 * S, L.keepD + 0.14 * S, 0.06 * S, 2, 2.5), matWafer);
    keepDado.position.set(0, wallBaseY + 0.28 * S, 0);
    animGroup.add(keepDado);

    const keepTopY = wallBaseY + L.keepH;
    const topW = L.keepW * L.wallTaper;
    const topD = L.keepD * L.wallTaper;

    const icingParapet = markNamedPart(makeMesh('castle_icing_parapet', makeRoundedBox(topW + 0.28 * S, 0.26 * S, topD + 0.28 * S, 0.09 * S, 2, 2.3), matIcing));
    icingParapet.position.set(0, keepTopY + 0.06 * S, 0);
    animGroup.add(icingParapet);

    const roofDeck = makeMesh('castle_roof_deck', makeRoundedBox(topW - 0.12 * S, 0.14 * S, topD - 0.12 * S, 0.04 * S, 2, 2.4), matRoof);
    roofDeck.position.set(0, keepTopY + 0.18 * S, 0);
    animGroup.add(roofDeck);

    // Chunky Sugar-Cube Battlement Merlons (front & back + sides)
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.30 * S, 0.24 * S, 0.06 * S, 2, 2.35));
    const merlonY = keepTopY + 0.30 * S;
    for (const sz of [-1, 1]) {
        for (const frac of [-0.26, 0, 0.26]) {
            const m = makeMesh(`keep_merlon_${sz > 0 ? 'f' : 'b'}_${Math.round((frac + 0.5) * 10)}`, merlonGeo, matIcing);
            m.position.set(frac * topW, merlonY, sz * (topD * 0.5 + 0.01 * S));
            animGroup.add(m);
        }
    }
    for (const sx of [-1, 1]) {
        for (const frac of [-0.18, 0.18]) {
            const m = makeMesh(`keep_merlon_${sx > 0 ? 'l' : 'r'}_${frac > 0 ? 'f' : 'b'}`, merlonGeo, matIcing);
            m.position.set(sx * (topW * 0.5 + 0.01 * S), merlonY, frac * topD);
            m.rotation.y = Math.PI * 0.5;
            animGroup.add(m);
        }
    }
    merlonGeo.dispose();

    // 3. Recessed Chocolate-Wafer Front Gatehouse, Candy-Arch & Royal Crest Decal
    const gateH = 1.72 * S;
    const gateW = 1.24 * S;
    const gateZ = L.keepD * 0.5 + 0.06 * S;
    const gateFrame = markNamedPart(makeMesh('castle_front_gate', makeRecessedPanel(gateW, gateH, 0.28 * S, 0.14 * S, 0.20 * S, 0.03 * S), matIcing));
    gateFrame.position.set(0, wallBaseY + gateH * 0.5, gateZ);
    animGroup.add(gateFrame);

    const doorPanel = makeMesh('castle_chocolate_door', makeRoundedBox(gateW - 0.30 * S, gateH - 0.24 * S, 0.08 * S, 0.02 * S, 1, 2.5), matWafer);
    doorPanel.position.set(0, wallBaseY + gateH * 0.5 - 0.02 * S, gateZ + 0.01 * S);
    animGroup.add(doorPanel);

    const knobGeo = makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.04 });
    for (const sx of [-1, 1]) {
        const knob = makeMesh(`gate_knocker_${sx > 0 ? 'l' : 'r'}`, knobGeo, matBrass);
        knob.position.set(sx * 0.14 * S, wallBaseY + 0.82 * S, gateZ + 0.065 * S);
        animGroup.add(knob);
    }
    knobGeo.dispose();

    const gateCanopy = makeMesh('castle_gate_awning', makeRoundedBox(1.56 * S, 0.16 * S, 0.68 * S, 0.05 * S, 2, 2.35), matRoof);
    gateCanopy.position.set(0, wallBaseY + gateH + 0.12 * S, gateZ + 0.24 * S);
    gateCanopy.rotation.x = 0.24;
    animGroup.add(gateCanopy);

    for (const sx of [-1, 1]) {
        makeStrutBetween(`gate_strut_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.58 * S, wallBaseY + gateH - 0.34 * S, gateZ + 0.02 * S],
            [sx * 0.58 * S, wallBaseY + gateH + 0.06 * S, gateZ + 0.48 * S],
            0.042 * S, matBrass, { parent: animGroup, embed: 0.03 * S });
    }

    const crestPlaque = markNamedPart(makeMesh('castle_crest_plaque', makeLatheProfile([
        [0, -0.04 * S], [0.28 * S, -0.04 * S], [0.30 * S, 0], [0.28 * S, 0.04 * S], [0, 0.04 * S]
    ], lodSeg(16, 10)), matBrass));
    crestPlaque.rotation.x = Math.PI * 0.5;
    crestPlaque.position.set(0, wallBaseY + gateH + 0.48 * S, gateZ - 0.03 * S);
    animGroup.add(crestPlaque);

    const crestMat = makeCanvasDecal('mat_castle_candy_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.roof;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FFF5EB';
        ctx2d.lineWidth = w * 0.06;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFE082';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.26, h * 0.62);
        ctx2d.lineTo(w * 0.24, h * 0.36);
        ctx2d.lineTo(w * 0.38, h * 0.46);
        ctx2d.lineTo(w * 0.50, h * 0.26);
        ctx2d.lineTo(w * 0.62, h * 0.46);
        ctx2d.lineTo(w * 0.76, h * 0.36);
        ctx2d.lineTo(w * 0.74, h * 0.62);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF5EB';
        ctx2d.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ROYAL', w * 0.5, h * 0.78, w * 0.68);
    }, { width: 512, height: 512, roughness: 0.32, metalness: 0.14, clipCircle: true });
    mountSurfaceDecal('castle_crest_decal', crestPlaque, crestMat, [0.48 * S, 0.48 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 4. Glowing Candy-Glass Windows (4-View Detail including Rear Balcony Rose Window)
    const winFrameGeo = makeRecessedPanel(0.68 * S, 0.84 * S, 0.16 * S, 0.08 * S, 0.09 * S, 0.018 * S);
    const winGlassGeo = makeRoundedBox(0.48 * S, 0.64 * S, 0.04 * S, 0.012 * S, 1, 2.5);
    const winSillGeo = makeRoundedBox(0.80 * S, 0.09 * S, 0.22 * S, 0.025 * S, 1, 2.4);
    const winY = wallBaseY + 1.62 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.keepH);
    const slopeZ = Math.atan2(L.keepD * 0.5 * (1 - L.wallTaper), L.keepH);
    const slopeX = Math.atan2(L.keepW * 0.5 * (1 - L.wallTaper), L.keepH);

    for (const [wi, wx, wz, ry, tilt] of [
        [1, -L.keepW * 0.27, L.keepD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [2, L.keepW * 0.27, L.keepD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [3, 0, -(L.keepD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [4, L.keepW * 0.5 * taperAtWin + 0.02 * S, 0, Math.PI * 0.5, -slopeX],
        [5, -(L.keepW * 0.5 * taperAtWin + 0.02 * S), 0, -Math.PI * 0.5, -slopeX]
    ]) {
        const wf = makeMesh(`castle_win_frame_${wi}`, winFrameGeo, matIcing);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`castle_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`castle_win_sill_${wi}`, winSillGeo, matRoof);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.42 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); winSillGeo.dispose();

    // Rear Juliet Candy Balcony for Back-3/4 Polish
    const rearBalcony = makeMesh('castle_rear_balcony', makeRoundedBox(1.32 * S, 0.16 * S, 0.48 * S, 0.04 * S, 2, 2.4), matIcing);
    rearBalcony.position.set(0, wallBaseY + 1.06 * S, -(L.keepD * 0.5 * taperAtWin + 0.18 * S));
    animGroup.add(rearBalcony);
    for (const sx of [-1, 1]) {
        makeStrutBetween(`rear_balcony_corbel_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.48 * S, wallBaseY + 0.62 * S, -(L.keepD * 0.5)],
            [sx * 0.48 * S, wallBaseY + 1.02 * S, -(L.keepD * 0.5 * taperAtWin + 0.34 * S)],
            0.05 * S, matWafer, { parent: animGroup, embed: 0.03 * S });
    }

    // 5. Four Corner Icing Turrets (Watertight Lathe Shafts, Whipped-Cream Collars, Swirl Cones & Ribbons)
    const cornerOffX = L.keepW * 0.49;
    const cornerOffZ = L.keepD * 0.49;
    const turretCorners = [
        { tag: 'fl', x: cornerOffX, z: cornerOffZ, hScale: 0.88 },
        { tag: 'fr', x: -cornerOffX, z: cornerOffZ, hScale: 0.84 },
        { tag: 'bl', x: cornerOffX, z: -cornerOffZ, hScale: 1.00 },
        { tag: 'br', x: -cornerOffX, z: -cornerOffZ, hScale: 0.92 }
    ];

    const cherryGeo = makeSmoothBlob(L.rCherry, { wSeg: 10, hSeg: 8, amp: 0.05, scaleY: 0.92 });
    const dripGeo = makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85 });

    for (const tc of turretCorners) {
        const tH = L.turretH * tc.hScale;
        const rBase = L.rTurret;
        const rTop = L.rTurret * 0.88;
        const shaftGeo = makeLatheProfile([
            [0, 0],
            [rBase * 1.12, 0],
            [rBase * 1.12, 0.24 * S],
            [rBase, 0.34 * S],
            [rTop, tH - 0.18 * S],
            [rTop * 1.08, tH],
            [0, tH]
        ], segRadial);
        const shaft = markNamedPart(makeMesh(`turret_shaft_${tc.tag}`, shaftGeo, matBiscuit));
        shaft.position.set(tc.x, wallBaseY, tc.z);
        animGroup.add(shaft);

        const collarY = wallBaseY + tH - 0.06 * S;
        const collarGeo = makeLatheProfile([
            [0, 0],
            [rTop * 1.24, 0.02 * S],
            [rTop * 1.32, 0.14 * S],
            [rTop * 1.22, 0.26 * S],
            [rTop * 1.06, 0.30 * S],
            [0, 0.30 * S]
        ], segRadial);
        const collar = makeMesh(`turret_icing_collar_${tc.tag}`, collarGeo, matIcing);
        collar.position.set(tc.x, collarY, tc.z);
        animGroup.add(collar);

        // Whipped-cream icing drips hanging cleanly from collar outer rim
        for (let di = 0; di < 4; di++) {
            const ang = (di / 4) * Math.PI * 2 + (tc.x > 0 ? 0.35 : 0.8);
            const drip = makeMesh(`turret_drip_${tc.tag}_${di}`, dripGeo, matIcing);
            drip.position.set(
                tc.x + Math.cos(ang) * (rTop * 1.18),
                collarY - 0.05 * S - (di % 2) * 0.08 * S,
                tc.z + Math.sin(ang) * (rTop * 1.18)
            );
            animGroup.add(drip);
        }

        // Conical Glazed Sugar-Cone Roof
        const coneBaseY = collarY + 0.24 * S;
        const coneH = L.spireConeH * (0.9 + 0.12 * tc.hScale);
        const rConeBot = rTop * 1.22;
        const coneGeo = makeLatheProfile([
            [0, 0],
            [rConeBot, 0],
            [rConeBot * 0.78, coneH * 0.32],
            [rConeBot * 0.44, coneH * 0.68],
            [rConeBot * 0.14, coneH * 0.94],
            [0, coneH]
        ], segRadial);
        const cone = markNamedPart(makeMesh(`turret_spire_${tc.tag}`, coneGeo, matRoof));
        cone.position.set(tc.x, coneBaseY, tc.z);
        animGroup.add(cone);

        // Surface-hugging spiral icing ribbon around each spire cone
        const ribbonGeo = wrapRibbonOnSurface(
            (_y, t) => rConeBot * (1 - 0.86 * t),
            0.08 * S, coneH * 0.86,
            { turns: 2.0, samples: 24, thickness: 0.045 * S, width: 0.095 * S, embed: 0.014 * S, startDeg: tc.x > 0 ? 0 : 90, profile: 'round' }
        );
        const ribbon = makeMesh(`turret_icing_swirl_${tc.tag}`, ribbonGeo, matIcing);
        ribbon.position.set(tc.x, coneBaseY, tc.z);
        animGroup.add(ribbon);

        // Glossy Cherry / Candy Pearl Finial
        const finial = makeMesh(`turret_cherry_${tc.tag}`, cherryGeo, matGlaze);
        finial.position.set(tc.x, coneBaseY + coneH + L.rCherry * 0.55, tc.z);
        animGroup.add(finial);

        // Glowing turret loophole window facing outward
        const outAng = Math.atan2(tc.x, tc.z);
        const slitY = wallBaseY + tH * 0.56;
        const slit = makeMesh(`turret_window_${tc.tag}`, makeRoundedBox(0.24 * S, 0.44 * S, 0.10 * S, 0.04 * S, 1, 2.5), matGlow, false);
        slit.position.set(tc.x + Math.sin(outAng) * (rTop + 0.02 * S), slitY, tc.z + Math.cos(outAng) * (rTop + 0.02 * S));
        slit.rotation.y = outAng;
        animGroup.add(slit);
    }
    cherryGeo.dispose();
    dripGeo.dispose();

    // 6. Hero Asymmetric Side Icing Chimney & Sugar-Wafer Buttress (Always Active for Asymmetry)
    const chimX = L.keepW * 0.34;
    const chimZ = -L.keepD * 0.18;
    const chimH = L.keepH + 1.05 * S;
    const chimney = markNamedPart(makeMesh('castle_wafer_chimney', makeRoundedBox(0.56 * S, chimH, 0.56 * S, 0.07 * S, 2, 2.4, 0.90), matWafer));
    chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
    const chimFrost = makeMesh('castle_chimney_icing', makeRoundedBox(0.72 * S, 0.22 * S, 0.72 * S, 0.08 * S, 2, 2.3), matIcing);
    chimFrost.position.set(chimX, wallBaseY + chimH + 0.06 * S, chimZ);
    animGroup.add(chimney, chimFrost);

    // 7. Structure Knob Toggle: Grand Central Icing Spire, Skinned Pennant & Front Lollipop Guards
    let roofMountY = keepTopY + 0.36 * S;
    if (hasGrandSpireAndBanners) {
        const grandBaseY = keepTopY + 0.12 * S;
        const grandDrumH = Math.max(1.35 * S, L.grandKeepH - L.keepH);
        const rG = L.rGrandTurret;
        const grandDrumGeo = makeLatheProfile([
            [0, 0],
            [rG * 1.12, 0],
            [rG * 1.02, 0.22 * S],
            [rG * 0.90, grandDrumH - 0.12 * S],
            [rG * 1.08, grandDrumH],
            [0, grandDrumH]
        ], segRadial);
        const grandDrum = markNamedPart(makeMesh('castle_grand_keep_tower', grandDrumGeo, matBiscuit));
        grandDrum.position.set(-0.18 * S, grandBaseY, -0.10 * S);
        animGroup.add(grandDrum);

        const grandCollarY = grandBaseY + grandDrumH - 0.04 * S;
        const grandCollar = makeMesh('castle_grand_icing_collar', makeLatheProfile([
            [0, 0],
            [rG * 1.24, 0.04 * S],
            [rG * 1.32, 0.16 * S],
            [rG * 1.16, 0.30 * S],
            [0, 0.30 * S]
        ], segRadial), matIcing);
        grandCollar.position.set(-0.18 * S, grandCollarY, -0.10 * S);
        animGroup.add(grandCollar);

        const grandConeY = grandCollarY + 0.24 * S;
        const rGCone = rG * 1.22;
        const grandCone = markNamedPart(makeMesh('castle_grand_spire', makeLatheProfile([
            [0, 0],
            [rGCone, 0],
            [rGCone * 0.72, L.grandSpireH * 0.34],
            [rGCone * 0.38, L.grandSpireH * 0.68],
            [rGCone * 0.12, L.grandSpireH * 0.94],
            [0, L.grandSpireH]
        ], segRadial), matRoof));
        grandCone.position.set(-0.18 * S, grandConeY, -0.10 * S);
        animGroup.add(grandCone);

        const grandRibbon = makeMesh('castle_grand_spire_swirl', wrapRibbonOnSurface(
            (_y, t) => rGCone * (1 - 0.88 * t),
            0.08 * S, L.grandSpireH * 0.88,
            { turns: 2.5, samples: 28, thickness: 0.055 * S, width: 0.11 * S, embed: 0.016 * S, profile: 'round' }
        ), matIcing);
        grandRibbon.position.set(-0.18 * S, grandConeY, -0.10 * S);
        animGroup.add(grandRibbon);

        // Glowing upper belfry window on front of grand tower
        const grandWin = makeMesh('castle_grand_window', makeRoundedBox(0.38 * S, 0.56 * S, 0.12 * S, 0.05 * S, 1, 2.5), matGlow, false);
        grandWin.position.set(-0.18 * S, grandBaseY + grandDrumH * 0.54, -0.10 * S + rG * 0.94);
        animGroup.add(grandWin);

        // Flagpole & Skinned Fluttering Candy Pennant (static_diorama flag_* contract)
        const poleBaseY = grandConeY + L.grandSpireH - 0.08 * S;
        const poleH = 0.86 * S;
        makeStrutBetween('grand_spire_flagpole',
            [-0.18 * S, poleBaseY, -0.10 * S],
            [-0.18 * S, poleBaseY + poleH, -0.10 * S],
            0.032 * S, matBrass, { parent: animGroup, embed: 0.04 * S });

        const flagPivot = makeBonePivot('flag_pivot', animGroup, [-0.18 * S, poleBaseY + poleH - 0.18 * S, -0.10 * S], {
            role: 'banner_sway', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-24, 24], z: [-10, 10] },
            idleMotion: { swayAmpDeg: 10, swayHz: 0.65 }
        });
        const flagGeo = makeSubdividedSheet(0.76 * S, 0.34 * S, 0.022 * S, {
            segX: 8, segY: 3, topWidthRatio: 1.0, bottomWidthRatio: 0.55,
            curveZ: 0.08 * S, pleatAmp: 0.02 * S, pleatCount: 2, centered: false
        });
        flagGeo.translate(0.38 * S, -0.17 * S, 0);
        bindAutoSkinByAxis('castle_royal_pennant', flagGeo, matBanner, {
            boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagPivot
        });

        roofMountY = poleBaseY + poleH + 0.04 * S;

        // Flanking Lollipop Sentinels clamped strictly inside plinth bounds
        const lolliX = Math.min(L.plinthW * 0.5 - 0.42 * S, L.keepW * 0.34);
        const lolliZ = Math.min(L.plinthD * 0.5 - 0.42 * S, L.keepD * 0.5 + 0.62 * S);
        const lolliDiscGeo = makeLatheProfile([
            [0, -0.07 * S], [0.24 * S, -0.07 * S], [0.27 * S, 0], [0.24 * S, 0.07 * S], [0, 0.07 * S]
        ], lodSeg(14, 10));
        for (const sx of [-1, 1]) {
            const lx = sx * lolliX;
            makeStrutBetween(`lollipop_stick_${sx > 0 ? 'l' : 'r'}`,
                [lx, groundTopY - 0.04 * S, lolliZ],
                [lx, groundTopY + 0.82 * S, lolliZ],
                0.036 * S, matIcing, { parent: animGroup, embed: 0.02 * S });
            const head = makeMesh(`lollipop_head_${sx > 0 ? 'l' : 'r'}`, lolliDiscGeo, matGlaze);
            head.rotation.x = Math.PI * 0.5;
            head.position.set(lx, groundTopY + 0.96 * S, lolliZ);
            animGroup.add(head);
        }
        lolliDiscGeo.dispose();
    }

    // 8. Plinth-Clamped Gumdrop Bushes & Wafer Stepping Stones
    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.22, scaleY: 0.84, scaleZ: 1.12 });
    const maxPropX = L.plinthW * 0.5 - 0.44 * S;
    const maxPropZ = L.plinthD * 0.5 - 0.44 * S;
    const bushSpots = [
        [Math.min(maxPropX, L.keepW * 0.5 + 0.12 * S), Math.min(maxPropZ, 0.35 * S)],
        [-Math.min(maxPropX, L.keepW * 0.5 + 0.10 * S), -Math.min(maxPropZ, 0.25 * S)],
        [Math.min(maxPropX, 1.38 * S), Math.min(maxPropZ, L.keepD * 0.5 + 0.44 * S)],
        [-Math.min(maxPropX, 1.38 * S), Math.min(maxPropZ, L.keepD * 0.5 + 0.44 * S)]
    ];
    for (let bi = 0; bi < bushSpots.length; bi++) {
        const [bx, bz] = bushSpots[bi];
        const bush = makeMesh(`castle_gumdrop_bush_${bi + 1}`, bushGeo, matFoliage);
        bush.position.set(bx, groundTopY + 0.16 * S, bz);
        bush.rotation.y = (rand() - 0.5) * 0.4;
        animGroup.add(bush);
    }
    bushGeo.dispose();

    const stepGeo = makeRoundedBox(0.76 * S, 0.07 * S, 0.34 * S, 0.025 * S, 1, 2.4);
    for (let si = 0; si < 2; si++) {
        const sz = Math.min(maxPropZ, gateZ + 0.34 * S + si * 0.40 * S);
        const step = makeMesh(`castle_wafer_step_${si + 1}`, stepGeo, matBiscuit);
        step.position.set(0, groundTopY + 0.025 * S, sz);
        animGroup.add(step);
    }
    stepGeo.dispose();

    // 9. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, groundTopY, Math.min(L.plinthD * 0.5, gateZ + 0.38 * S)], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [hasGrandSpireAndBanners ? -0.18 * S : 0, roofMountY, hasGrandSpireAndBanners ? -0.10 * S : 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider([plinth, terrace], { name: 'col_castle_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([keepBody, icingParapet], { name: 'col_castle_keep', type: 'box', parentNode: animGroup, layer: 'architecture' });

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