// Asset: leather_billfold_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi leather billfold 3D showcase icon with brass clasp, fanned banknotes, NFC cards, and orbiting fintech coins.

export const meta = {
    id: 'leather_billfold_icon',
    name: 'Leather Billfold Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'fintech_wallet'],
    sceneTags: ['ui', 'icon', 'wallet', 'billfold', 'leather', 'fintech', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saddle_cognac', options: ['saddle_cognac', 'espresso_gold', 'obsidian_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        billfoldDepth: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.34, step: 0.04 },
        cardCount: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        hasOrbitCoins: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Saddle Cognac Billfold',
            values: { colorway: 'saddle_cognac', accentColor: '', billfoldDepth: 0.24, cardCount: 2, hasOrbitCoins: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Slim Obsidian Wallet',
            values: { colorway: 'obsidian_teal', accentColor: '', billfoldDepth: 0.18, cardCount: 1, hasOrbitCoins: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Loaded Espresso Executive',
            values: { colorway: 'espresso_gold', accentColor: '', billfoldDepth: 0.34, cardCount: 3, hasOrbitCoins: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night NFC Pay Glow',
            values: { colorway: 'obsidian_teal', accentColor: '#00E5FF', billfoldDepth: 0.26, cardCount: 2, hasOrbitCoins: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Classic Cash-Only Bifold',
            values: { colorway: 'espresso_gold', accentColor: '#FF9E2C', billfoldDepth: 0.22, cardCount: 0, hasOrbitCoins: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['contactless_payment_card_icon', 'brass_piggy_bank_icon', 'fintech_vault_shield_icon', 'stacked_gold_coins_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saddle_cognac', 'espresso_gold', 'obsidian_teal'], 'saddle_cognac');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const billfoldDepth = clamp(options.billfoldDepth, 0.18, 0.34, 0.24);
    const cardCount = clampInt(options.cardCount, 0, 3, 2);
    const hasOrbitCoins = options.hasOrbitCoins !== undefined ? Boolean(options.hasOrbitCoins) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, billfoldDepth, cardCount, hasOrbitCoins, nightMode, scale: S });

    const PALETTES = {
        saddle_cognac: {
            leather: '#9A5B32',
            suede: '#4E2E1A',
            stitch: '#F2DEC0',
            brass: '#D4A24C',
            plinth: '#262A32',
            cash: '#4C9A63',
            cardA: '#2F6FD6',
            cardB: '#C93B4B',
            cardC: '#3B8C5A',
            glow: '#FF9E2C'
        },
        espresso_gold: {
            leather: '#5A3A22',
            suede: '#312014',
            stitch: '#E8CFA2',
            brass: '#E0AE52',
            plinth: '#231F1D',
            cash: '#3F8E58',
            cardA: '#2C3E50',
            cardB: '#B8862E',
            cardC: '#2F6FD6',
            glow: '#FF9E2C'
        },
        obsidian_teal: {
            leather: '#2E3440',
            suede: '#1C2028',
            stitch: '#98D8D8',
            brass: '#B8C4D0',
            plinth: '#1D222B',
            cash: '#3B9C78',
            cardA: '#1E88A8',
            cardB: '#4A5568',
            cardC: '#2F6FD6',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.saddle_cognac;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const wD = billfoldDepth * S;
    const wW = 0.84 * S;
    const wH = 0.56 * S;
    const plinthH = 0.14 * S;
    const cradleLift = 0.14 * S;
    const walletY = plinthH + cradleLift + wH * 0.5;

    const L = strictLayout({
        S,
        plinthW: 0.90 * S,
        plinthH,
        plinthD: Math.max(0.56 * S, wD + 0.28 * S),
        cradleLift,
        wW,
        wH,
        wD,
        halfD: wD * 0.5,
        coverT: 0.056 * S,
        walletY,
        rSnap: 0.044 * S,
        rOrbit: 0.62 * S,
        rCoin: 0.088 * S,
        cardCount,
        hasOrbitCoins: hasOrbitCoins ? 1 : 0
    });

    const matLeather = makeMat('mat_billfold_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather', normalScale: 0.55
    });
    const matSuede = makeMat('mat_billfold_suede', 'secondary_trim', {
        color: pal.suede, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPlinth = makeMat('mat_billfold_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matBrass = makeMat('mat_billfold_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matStitch = makeMat('mat_billfold_stitch', 'cloth_accent', {
        color: pal.stitch, roughness: 0.78, metalness: 0.02
    });
    const matCash = makeMat('mat_billfold_cash', 'cloth_accent', {
        color: pal.cash, roughness: 0.76, metalness: 0.02, microKind: 'cloth'
    });
    const matCardA = makeMat('mat_billfold_card_a', 'glass_clear', {
        color: pal.cardA, roughness: 0.14, metalness: 0.12, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.12
    });
    const matCardB = makeMat('mat_billfold_card_b', 'glass_clear', {
        color: pal.cardB, roughness: 0.16, metalness: 0.14, hdrClearcoat: 0.80, hdrClearcoatRoughness: 0.14
    });
    const matCardC = makeMat('mat_billfold_card_c', 'glass_clear', {
        color: pal.cardC, roughness: 0.15, metalness: 0.12, hdrClearcoat: 0.82, hdrClearcoatRoughness: 0.12
    });
    const matGlow = makeMat('mat_billfold_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_billfold_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BILLFOLD', 34, h * 0.42, w * 0.62);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(34, h * 0.70, w * 0.44, 14);
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.arc(w - 64, h * 0.5, 28, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matMonogram = makeCanvasDecal('mat_billfold_monogram_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = 'rgba(42, 24, 14, 0.72)';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 120px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('$', w * 0.5, h * 0.52, w * 0.55);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.45 });

    const matCashDecal = makeCanvasDecal('mat_billfold_cash_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.cash;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6F5E9';
        ctx2d.lineWidth = 16;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.fillStyle = '#E6F5E9';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, h * 0.28, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#2B6B42';
        ctx2d.font = 'bold 74px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('100', w * 0.5, h * 0.52, w * 0.42);
    }, { width: 512, height: 256, roughness: 0.76, metalness: 0.02 });

    const matCardDecal = makeCanvasDecal('mat_billfold_card_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = 'rgba(255, 255, 255, 0.85)';
        ctx2d.fillRect(36, h * 0.58, w * 0.46, 18);
        ctx2d.fillStyle = 'rgba(255, 255, 255, 0.48)';
        ctx2d.fillRect(36, h * 0.74, w * 0.30, 14);
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 10;
        for (let i = 0; i < 3; i++) {
            ctx2d.beginPath();
            ctx2d.arc(w - 78, h * 0.38, 18 + i * 16, -0.7, 0.7);
            ctx2d.stroke();
        }
    }, { width: 512, height: 256, roughness: 0.20, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saddle_cognac;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_billfold_leather) matByName.mat_billfold_leather.color.set(p.leather);
        if (matByName.mat_billfold_suede) matByName.mat_billfold_suede.color.set(p.suede);
        if (matByName.mat_billfold_plinth) matByName.mat_billfold_plinth.color.set(p.plinth);
        if (matByName.mat_billfold_brass) matByName.mat_billfold_brass.color.set(p.brass);
        if (matByName.mat_billfold_stitch) matByName.mat_billfold_stitch.color.set(p.stitch);
        if (matByName.mat_billfold_cash) matByName.mat_billfold_cash.color.set(p.cash);
        if (matByName.mat_billfold_card_a) matByName.mat_billfold_card_a.color.set(p.cardA);
        if (matByName.mat_billfold_card_b) matByName.mat_billfold_card_b.color.set(p.cardB);
        if (matByName.mat_billfold_card_c) matByName.mat_billfold_card_c.color.set(p.cardC);
        if (matByName.mat_billfold_glow) {
            matByName.mat_billfold_glow.color.set(g);
            setDayEmissive(matByName.mat_billfold_glow, g, 0.32);
            setNightEmissive(matByName.mat_billfold_glow, g, 1.55);
        }
    });

    // ---- Plinth, Feet, Spec Plaque & Brass Cradle ----
    const plinth = markNamedPart(makeMesh(
        'billfold_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.034 * S, 3, 2.55),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`billfold_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
            foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
        'billfold_plaque_bezel',
        makeRoundedBox(0.36 * S, 0.092 * S, 0.040 * S, 0.012 * S, 2, 2.6),
        matBrass
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('billfold_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.066 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const cradleBar = makeMesh(
        'billfold_cradle_bar',
        makeRoundedBox(L.wW * 0.62, 0.042 * S, 0.12 * S, 0.014 * S, 2, 2.5),
        matBrass
    );
    cradleBar.position.set(0, L.plinthH + 0.014 * S, 0);
    animGroup.add(cradleBar);

    const riserGeo = makeRoundedBox(0.075 * S, L.cradleLift + 0.05 * S, Math.min(L.wD * 0.72, 0.18 * S), 0.018 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const riser = makeMesh(`billfold_cradle_post_${sx > 0 ? 'l' : 'r'}`, riserGeo, matBrass);
        riser.position.set(sx * (L.wW * 0.24), L.plinthH + L.cradleLift * 0.5 + 0.005 * S, 0);
        animGroup.add(riser);
    }
    riserGeo.dispose();

    // ---- Main Leather Billfold Assembly ----
    const walletGroup = makeGroup('billfold_body_group');
    animGroup.add(walletGroup);

    const frontCover = markNamedPart(makeMesh(
        'billfold_front_cover',
        makeRoundedBox(L.wW, L.wH, L.coverT, 0.026 * S, 3, 2.5),
        matLeather
    ));
    frontCover.position.set(0, L.walletY, L.halfD - L.coverT * 0.5);

    const rearCover = markNamedPart(makeMesh(
        'billfold_rear_cover',
        makeRoundedBox(L.wW, L.wH, L.coverT, 0.026 * S, 3, 2.5),
        matLeather
    ));
    rearCover.position.set(0, L.walletY, -L.halfD + L.coverT * 0.5);

    const innerLining = markNamedPart(makeMesh(
        'billfold_inner_lining',
        makeRoundedBox(L.wW - 0.056 * S, L.wH - 0.044 * S, Math.max(0.05 * S, L.wD - L.coverT * 1.45), 0.018 * S, 2, 2.4),
        matSuede
    ));
    innerLining.position.set(0, L.walletY - 0.006 * S, 0);

    const leftSpine = markNamedPart(makeMesh(
        'billfold_spine_left',
        makeRoundedBox(0.068 * S, L.wH - 0.016 * S, L.wD - 0.016 * S, 0.026 * S, 3, 2.45),
        matLeather
    ));
    leftSpine.position.set(-L.wW * 0.5 + 0.014 * S, L.walletY, 0);

    const bottomGusset = makeMesh(
        'billfold_bottom_gusset',
        makeRoundedBox(L.wW - 0.020 * S, 0.058 * S, L.wD - 0.020 * S, 0.022 * S, 2, 2.45),
        matLeather
    );
    bottomGusset.position.set(0, L.walletY - L.wH * 0.5 + 0.014 * S, 0);

    walletGroup.add(frontCover, rearCover, innerLining, leftSpine, bottomGusset);

    // Front embossed monogram medallion (lower-left, clear of clasp)
    mountSurfaceDecal('billfold_front_monogram', frontCover, matMonogram, [0.21 * S, 0.21 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S,
        offsetUV: [-0.19 * S, -0.04 * S], parent: walletGroup
    });

    // Rear 3/4 detail: recessed quick-access card pocket + brass pull bar
    const rearPocket = markNamedPart(makeMesh(
        'billfold_rear_pocket',
        makeRecessedPanel(L.wW * 0.72, L.wH * 0.58, 0.032 * S, 0.028 * S, 0.016 * S, 0.006 * S),
        matSuede
    ));
    rearPocket.rotation.y = Math.PI;
    rearPocket.position.set(-0.02 * S, L.walletY - 0.02 * S, -L.halfD - 0.008 * S);

    const rearPullBar = makeMesh(
        'billfold_rear_trim_bar',
        makeRoundedBox(L.wW * 0.44, 0.028 * S, 0.022 * S, 0.008 * S, 2, 2.5),
        matBrass
    );
    rearPullBar.position.set(-0.02 * S, L.walletY + L.wH * 0.34, -L.halfD - 0.006 * S);
    walletGroup.add(rearPocket, rearPullBar);

    // Contrasting saddle-stitch dashes on front & rear covers
    const stitchGeo = makeRoundedBox(0.064 * S, 0.014 * S, 0.014 * S, 0.005 * S, 2, 2.3);
    for (let i = 0; i < 4; i++) {
        const sx = (-0.28 + i * 0.185) * S;
        const stFrontTop = makeMesh(`billfold_stitch_ft_${i}`, stitchGeo, matStitch);
        stFrontTop.position.set(sx, L.walletY + L.wH * 0.41, L.halfD + 0.004 * S);
        const stFrontBot = makeMesh(`billfold_stitch_fb_${i}`, stitchGeo, matStitch);
        stFrontBot.position.set(sx, L.walletY - L.wH * 0.41, L.halfD + 0.004 * S);
        walletGroup.add(stFrontTop, stFrontBot);
    }
    for (let i = 0; i < 2; i++) {
        const sx = (-0.22 + i * 0.40) * S;
        const stRearBot = makeMesh(`billfold_stitch_rb_${i}`, stitchGeo, matStitch);
        stRearBot.position.set(sx, L.walletY - L.wH * 0.41, -L.halfD - 0.004 * S);
        walletGroup.add(stRearBot);
    }
    stitchGeo.dispose();

    // ---- Magnetic Leather Clasp Strap + Brass Snap + Core NFC Jewel ----
    const claspSideBridge = markNamedPart(makeMesh(
        'billfold_clasp_bridge',
        makeRoundedBox(0.048 * S, 0.148 * S, L.wD + 0.056 * S, 0.016 * S, 2, 2.45),
        matLeather
    ));
    claspSideBridge.position.set(L.wW * 0.5 + 0.016 * S, L.walletY, 0);

    const claspFrontTab = markNamedPart(makeMesh(
        'billfold_clasp_front_tab',
        makeRoundedBox(0.24 * S, 0.148 * S, 0.036 * S, 0.014 * S, 2, 2.45),
        matLeather
    ));
    claspFrontTab.position.set(L.wW * 0.5 - 0.088 * S, L.walletY, L.halfD + 0.022 * S);

    const claspRearTab = makeMesh(
        'billfold_clasp_rear_tab',
        makeRoundedBox(0.16 * S, 0.148 * S, 0.036 * S, 0.014 * S, 2, 2.45),
        matLeather
    );
    claspRearTab.position.set(L.wW * 0.5 - 0.048 * S, L.walletY, -L.halfD - 0.022 * S);

    const snapProfile = [
        [0, -0.008 * S],
        [L.rSnap * 1.12, -0.008 * S],
        [L.rSnap * 1.12, 0.006 * S],
        [L.rSnap * 0.94, 0.016 * S],
        [L.rSnap * 0.62, 0.022 * S],
        [0, 0.024 * S]
    ];
    const snapCollar = markNamedPart(makeMesh(
        'billfold_clasp_snap',
        makeLatheProfile(snapProfile, 18),
        matBrass
    ));
    snapCollar.rotation.x = Math.PI * 0.5;
    snapCollar.position.set(L.wW * 0.5 - 0.135 * S, L.walletY, L.halfD + 0.040 * S);
    walletGroup.add(claspSideBridge, claspFrontTab, claspRearTab, snapCollar);

    const corePivot = markNamedPart(mountPivotAtLocal(
        'core_pivot',
        animGroup,
        [L.wW * 0.5 - 0.135 * S, L.walletY, L.halfD + 0.064 * S],
        { role: 'energy_core', order: 'XYZ', axes: ['y'], idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 } }
    ));
    const coreGem = makeMesh(
        'billfold_nfc_gem',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0))),
        matGlow,
        false
    );
    corePivot.add(coreGem);

    // ---- Crisp Fanned Banknotes Peeking Out Top Slot ----
    const cashTopY = L.walletY + L.wH * 0.5;
    const cashBill1 = markNamedPart(makeMesh(
        'billfold_cash_note_front',
        makeRoundedBox(0.56 * S, 0.28 * S, 0.016 * S, 0.006 * S, 2, 2.3),
        matCash
    ));
    cashBill1.position.set(-0.07 * S, cashTopY + 0.03 * S, -0.018 * S);
    cashBill1.rotation.z = 0.11;
    walletGroup.add(cashBill1);

    mountSurfaceDecal('billfold_cash_face', cashBill1, matCashDecal, [0.46 * S, 0.21 * S], {
        face: '+z', surfaceOffset: 0.004 * S, parent: walletGroup
    });

    const cashBill2 = makeMesh(
        'billfold_cash_note_back',
        makeRoundedBox(0.54 * S, 0.28 * S, 0.016 * S, 0.006 * S, 2, 2.3),
        matCash
    );
    cashBill2.position.set(-0.12 * S, cashTopY + 0.055 * S, -0.042 * S);
    cashBill2.rotation.z = 0.19;
    walletGroup.add(cashBill2);

    // ---- Fanned NFC / Credit Cards (Structure Knob: cardCount 0..3) ----
    const cardMats = [matCardA, matCardB, matCardC];
    const chipGeo = makeRoundedBox(0.058 * S, 0.044 * S, 0.010 * S, 0.004 * S, 2, 2.4);
    for (let i = 0; i < cardCount; i++) {
        const cardH = 0.30 * S;
        const cardW = 0.46 * S;
        const cardX = (0.06 + i * 0.055) * S;
        const cardY = cashTopY + (0.025 + i * 0.032) * S;
        const cardZ = (0.032 - i * 0.024) * S;
        const cardTilt = -0.05 - i * 0.065;

        const cardMesh = markNamedPart(makeMesh(
            `billfold_nfc_card_${i + 1}`,
            makeRoundedBox(cardW, cardH, 0.016 * S, 0.007 * S, 2, 2.55),
            cardMats[i % cardMats.length]
        ));
        cardMesh.position.set(cardX, cardY, cardZ);
        cardMesh.rotation.z = cardTilt;
        walletGroup.add(cardMesh);

        const chip = makeMesh(`billfold_card_chip_${i + 1}`, chipGeo, matBrass);
        chip.position.set(-cardW * 0.26, cardH * 0.14, 0.008 * S);
        cardMesh.add(chip);

        if (i === 0) {
            mountSurfaceDecal('billfold_card_front_decal', cardMesh, matCardDecal, [cardW * 0.84, cardH * 0.72], {
                face: '+z', surfaceOffset: 0.004 * S, parent: walletGroup
            });
        }
    }
    chipGeo.dispose();

    // ---- Orbiting Fintech Ring & Gold Coins (Structure Knob: hasOrbitCoins) ----
    if (hasOrbitCoins) {
        const ringPivot = markNamedPart(mountPivotAtLocal(
            'ring_1_pivot',
            animGroup,
            [0, L.walletY + 0.04 * S, 0],
            { role: 'vfx_spinner', order: 'XYZ', axes: ['y'], idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 0.8 } }
        ));
        const orbitOffset = makeOffsetGroup(ringPivot, 'orbit_ring_offset', [0.34, 0, 0.20], [0, 0, 0]);

        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.016 * S, 8, 28);
        const orbitRing = makeMesh('billfold_orbit_ring', ringGeo, matBrass);
        orbitRing.rotation.x = Math.PI * 0.5;
        orbitOffset.add(orbitRing);
        ringGeo.dispose();

        const coinProfile = [
            [0, -0.018 * S],
            [L.rCoin * 0.88, -0.018 * S],
            [L.rCoin, -0.012 * S],
            [L.rCoin, 0.012 * S],
            [L.rCoin * 0.88, 0.018 * S],
            [0, 0.018 * S]
        ];
        const coinGeo = makeLatheProfile(coinProfile, 18);
        for (const [idx, ang] of [0.35, Math.PI + 0.35].entries()) {
            const coin = markNamedPart(makeMesh(`billfold_orbit_coin_${idx + 1}`, coinGeo, matBrass));
            coin.position.set(Math.cos(ang) * L.rOrbit, 0, Math.sin(ang) * L.rOrbit);
            coin.rotation.set(Math.PI * 0.5, ang, 0);
            orbitOffset.add(coin);
        }
        coinGeo.dispose();
    }

    // ---- Standard Socket & Analytical Colliders ----
    addSocket('label_anchor', animGroup, [0, L.walletY + L.wH * 0.5 + 0.26 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(plinth, { name: 'col_billfold_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(walletGroup, { name: 'col_billfold_body', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}