// Asset: holographic_stock_vault | Pack: fintech_business | OpenPoly3D V1.0 Recipe
// Multi-Layered Holographic Stock Vault — Armored Fintech Safe + 3-Tier Volumetric Stock Projection + Dual Orbital Ticker Rings
export const meta = {
    id: 'holographic_stock_vault',
    name: 'Multi-Layered Holographic Stock Vault',
    pack: 'fintech_business',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.74, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'dataviz_telemetry'],
    sceneTags: ['fintech', 'vault', 'holographic', 'stock', 'trading', 'dataviz', 'showcase', 'saas'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fintech_cobalt', options: ['fintech_cobalt', 'bullion_gold', 'emerald_bull'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        vaultDepth: { type: 'number', group: 'proportion', default: 0.48, min: 0.38, max: 0.62, step: 0.04 },
        holoLayers: { type: 'number', group: 'structure', default: 3, min: 1, max: 3, step: 1 },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cobalt Quantum Vault',
            values: { colorway: 'fintech_cobalt', accentColor: '', vaultDepth: 0.48, holoLayers: 3, hasOrbitRings: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Ledger Safe',
            values: { colorway: 'emerald_bull', accentColor: '', vaultDepth: 0.38, holoLayers: 1, hasOrbitRings: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Bullion Exchange',
            values: { colorway: 'bullion_gold', accentColor: '', vaultDepth: 0.62, holoLayers: 3, hasOrbitRings: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'After-Hours Trading Glow',
            values: { colorway: 'fintech_cobalt', accentColor: '#00E5FF', vaultDepth: 0.52, holoLayers: 3, hasOrbitRings: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Dual-Pane Gold Terminal',
            values: { colorway: 'bullion_gold', accentColor: '#FF9E2C', vaultDepth: 0.44, holoLayers: 2, hasOrbitRings: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['holographic_portfolio_globe', 'quantum_bull_bear_totem', 'biometric_cold_wallet_dock', 'realtime_ticker_totem'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fintech_cobalt', 'bullion_gold', 'emerald_bull'], 'fintech_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const vaultDepth = clamp(options.vaultDepth, 0.38, 0.62, 0.48);
    const holoLayers = clampInt(options.holoLayers, 1, 3, 3);
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, vaultDepth, holoLayers, hasOrbitRings, nightMode, scale: S });

    const PALETTES = {
        fintech_cobalt: { primary: '#DCE5F0', metal: '#2F6FD6', plinth: '#232934', glass: '#8FD3F4', glow: '#00E5FF', bull: '#3FB950' },
        bullion_gold: { primary: '#EFE7DA', metal: '#D4A24C', plinth: '#272320', glass: '#FFE3A8', glow: '#FF9E2C', bull: '#00E5FF' },
        emerald_bull: { primary: '#E2EFEA', metal: '#3B8C5A', plinth: '#202B2B', glass: '#9AF0CF', glow: '#3FB950', bull: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.fintech_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = 0.14 * S;
    const collarH = 0.045 * S;
    const vaultW = 0.74 * S;
    const vaultH = 0.68 * S;
    const vaultD = vaultDepth * S;
    const vaultCenterY = plinthH + collarH + vaultH * 0.5 - 0.012 * S;
    const crownTopY = vaultCenterY + vaultH * 0.5 + 0.055 * S;
    const coreY = crownTopY + 0.19 * S;

    const L = strictLayout({
        S,
        plinthW: 0.88 * S,
        plinthH,
        plinthD: vaultD + 0.16 * S,
        collarH,
        vaultW,
        vaultH,
        vaultD,
        vaultCenterY,
        crownTopY,
        coreY,
        rVaultBezel: 0.255 * S,
        rCore: 0.095 * S,
        rOrbit1: 0.49 * S,
        rOrbit2: 0.30 * S,
        labelY: (holoLayers >= 3 ? coreY + 0.20 * S : crownTopY + 0.16 * S)
    });

    const matPrimary = makeMat('mat_vault_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.30, metalness: 0.12, hdrClearcoat: 0.65
    });
    const matMetal = makeMat('mat_vault_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_vault_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_vault_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_vault_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matBull = makeMat('mat_vault_bull', 'emissive_core', {
        color: pal.bull, roughness: 0.14, metalness: 0.10,
        emissive: pal.bull, emissiveIntensity: nightMode ? 1.25 : 0.32,
        dayEmissive: pal.bull, dayEmissiveIntensity: 0.32,
        nightEmissive: pal.bull, nightEmissiveIntensity: 1.25
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fintech_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vault_primary) matByName.mat_vault_primary.color.set(p.primary);
        if (matByName.mat_vault_metal) matByName.mat_vault_metal.color.set(p.metal);
        if (matByName.mat_vault_plinth) matByName.mat_vault_plinth.color.set(p.plinth);
        if (matByName.mat_vault_glass) matByName.mat_vault_glass.color.set(p.glass);
        if (matByName.mat_vault_glow) {
            matByName.mat_vault_glow.color.set(g);
            setDayEmissive(matByName.mat_vault_glow, g, 0.38);
            setNightEmissive(matByName.mat_vault_glow, g, 1.45);
        }
        if (matByName.mat_vault_bull) {
            matByName.mat_vault_bull.color.set(p.bull);
            setDayEmissive(matByName.mat_vault_bull, p.bull, 0.32);
            setNightEmissive(matByName.mat_vault_bull, p.bull, 1.25);
        }
    });

    // ---- Tier 0: Grounded Plinth Base, Feet, Trim Collar & Front Ticker Console ----
    const plinth = markNamedPart(makeMesh('vault_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.12 * S, 0.026 * S, 0.12 * S, 0.008 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`vault_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthCollar = markNamedPart(makeMesh('vault_plinth_collar', makeRoundedBox(L.plinthW - 0.09 * S, L.collarH, L.plinthD - 0.09 * S, 0.016 * S, 2, 2.6), matMetal));
    plinthCollar.position.set(0, L.plinthH + L.collarH * 0.5 - 0.006 * S, 0);
    animGroup.add(plinthCollar);

    const consoleBezel = markNamedPart(makeMesh('vault_console_bezel', makeRoundedBox(0.36 * S, 0.096 * S, 0.044 * S, 0.012 * S, 2, 2.6), matMetal));
    mountOnBounds(consoleBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matConsoleDecal = makeCanvasDecal('mat_vault_console_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D131C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E8F4FF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('VAULT IDX  +18.4%', 28, 66, w - 56);
        ctx2d.fillStyle = pal.bull;
        ctx2d.fillRect(28, 92, 165, 22);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(208, 92, 118, 22);
        ctx2d.fillStyle = '#8FA4BC';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('L3-HOLO', 344, 111, 140);
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });
    mountSurfaceDecal('vault_console_screen', consoleBezel, matConsoleDecal, [0.31 * S, 0.072 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- Tier 1: Armored Vault Chassis, Recessed Chambers, Circular Lock Bezel & Back-3/4 Cooling ----
    const vaultShell = markNamedPart(makeMesh('vault_chassis_shell', makeRoundedBox(L.vaultW, L.vaultH, L.vaultD, 0.075 * S, 3, 2.6), matPrimary));
    vaultShell.position.set(0, L.vaultCenterY, 0);
    animGroup.add(vaultShell);

    const frontCavity = markNamedPart(makeMesh('vault_front_cavity', makeRecessedPanel(L.vaultW * 0.80, L.vaultH * 0.78, 0.068 * S, 0.042 * S, 0.046 * S, 0.008 * S), matPlinth));
    frontCavity.position.set(0, L.vaultCenterY, L.vaultD * 0.5 - 0.018 * S);
    animGroup.add(frontCavity);

    const rearCavity = markNamedPart(makeMesh('vault_rear_cavity', makeRecessedPanel(L.vaultW * 0.66, L.vaultH * 0.58, 0.050 * S, 0.036 * S, 0.032 * S, 0.006 * S), matPlinth));
    rearCavity.rotation.y = Math.PI;
    rearCavity.position.set(0, L.vaultCenterY, -L.vaultD * 0.5 + 0.014 * S);
    animGroup.add(rearCavity);

    const louverGeo = makeRoundedBox(L.vaultW * 0.50, 0.026 * S, 0.024 * S, 0.006 * S, 2, 2.5);
    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`vault_rear_louver_${i + 1}`, louverGeo, matMetal);
        louver.position.set(0, L.vaultCenterY + (i - 1) * 0.105 * S, -L.vaultD * 0.5 - 0.004 * S);
        animGroup.add(louver);
    }
    louverGeo.dispose();

    const rearStatusLed = makeMesh('vault_rear_status_led', makeRoundedBox(0.24 * S, 0.018 * S, 0.018 * S, 0.005 * S, 2, 2.4), matGlow, false);
    rearStatusLed.position.set(0, L.vaultCenterY - L.vaultH * 0.34, -L.vaultD * 0.5 - 0.005 * S);
    animGroup.add(rearStatusLed);

    const vaultBezelGeo = new THREE.TorusGeometry(L.rVaultBezel, 0.024 * S, 10, 28);
    const vaultBezel = markNamedPart(makeMesh('vault_lock_bezel', vaultBezelGeo, matMetal));
    vaultBezel.position.set(0, L.vaultCenterY, L.vaultD * 0.5 + 0.018 * S);
    animGroup.add(vaultBezel);
    vaultBezelGeo.dispose();

    const lugGeo = makeRoundedBox(0.048 * S, 0.030 * S, 0.034 * S, 0.008 * S, 2, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const lug = makeMesh(`vault_lock_lug_${i + 1}`, lugGeo, matPrimary);
        lug.position.set(Math.cos(ang) * L.rVaultBezel, L.vaultCenterY + Math.sin(ang) * L.rVaultBezel, L.vaultD * 0.5 + 0.024 * S);
        lug.rotation.z = ang;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.022 * S, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const bolt = makeMesh(`vault_corner_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matMetal);
            bolt.rotation.x = Math.PI * 0.5;
            bolt.position.set(sx * (L.vaultW * 0.43), L.vaultCenterY + sy * (L.vaultH * 0.42), L.vaultD * 0.5 + 0.006 * S);
            animGroup.add(bolt);
        }
        const sideClamp = makeMesh(`vault_side_clamp_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.044 * S, L.vaultH * 0.56, L.vaultD * 0.58, 0.012 * S, 2, roleProfile.smoothness), matMetal);
        sideClamp.position.set(sx * (L.vaultW * 0.5 + 0.012 * S), L.vaultCenterY, 0);
        animGroup.add(sideClamp);
    }
    boltGeo.dispose();

    // Hero Asymmetry: Heavy Vault Hinges on -X (Right) + Biometric Keycard Scanner Module on +X (Left)
    const hingeGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.11 * S, 10);
    for (const sy of [-1, 1]) {
        const hinge = makeMesh(`vault_hinge_barrel_${sy > 0 ? 'top' : 'bot'}`, hingeGeo, matMetal);
        hinge.position.set(-L.vaultW * 0.5 - 0.022 * S, L.vaultCenterY + sy * (L.vaultH * 0.25), L.vaultD * 0.36);
        animGroup.add(hinge);
    }
    hingeGeo.dispose();

    const sideScanner = markNamedPart(makeMesh('vault_bio_scanner', makeRoundedBox(0.062 * S, 0.18 * S, 0.11 * S, 0.014 * S, 2, 2.5), matPlinth));
    sideScanner.position.set(L.vaultW * 0.5 + 0.030 * S, L.vaultCenterY + 0.04 * S, L.vaultD * 0.20);
    const scannerStrip = makeMesh('vault_bio_scanner_led', makeRoundedBox(0.014 * S, 0.11 * S, 0.024 * S, 0.004 * S, 2, 2.4), matGlow, false);
    scannerStrip.position.set(L.vaultW * 0.5 + 0.060 * S, L.vaultCenterY + 0.04 * S, L.vaultD * 0.20);
    animGroup.add(sideScanner, scannerStrip);

    // Top Armored Crown & Holographic Emitter Well (Top-Down Polish)
    const topCrown = markNamedPart(makeMesh('vault_top_crown', makeRoundedBox(L.vaultW * 0.72, 0.056 * S, L.vaultD * 0.72, 0.018 * S, 2, 2.6), matMetal));
    topCrown.position.set(0, L.vaultCenterY + L.vaultH * 0.5 + 0.020 * S, 0);
    const emitterWell = makeMesh('vault_emitter_well', makeRecessedPanel(L.vaultW * 0.44, 0.036 * S, L.vaultD * 0.44, 0.026 * S, 0.022 * S, 0.006 * S, { upAxis: '+y' }), matPlinth);
    emitterWell.position.set(0, L.crownTopY - 0.010 * S, 0);
    const emitterLens = makeMesh('vault_emitter_lens', new THREE.CylinderGeometry(0.095 * S, 0.11 * S, 0.018 * S, 16), matGlow, false);
    emitterLens.position.set(0, L.crownTopY - 0.014 * S, 0);
    animGroup.add(topCrown, emitterWell, emitterLens);

    // ---- Tier 2: Multi-Layered Holographic Stock Projection ----
    // Layer 1 (Always Active): Grounded Chamber Projector Stage + 5 Ascending 3D Stock Bars + Bullish Trend Arrow
    const holoStage = markNamedPart(makeMesh('vault_holo_stage', makeRoundedBox(0.38 * S, 0.032 * S, 0.088 * S, 0.008 * S, 2, 2.5), matMetal));
    holoStage.position.set(0, L.vaultCenterY - 0.145 * S, L.vaultD * 0.5 + 0.004 * S);
    animGroup.add(holoStage);

    const barHeights = [0.095, 0.145, 0.125, 0.195, 0.255];
    const barBaseY = L.vaultCenterY - 0.132 * S;
    const trendPts = [];
    for (let i = 0; i < barHeights.length; i++) {
        const bh = barHeights[i] * S;
        const bx = (i - 2) * 0.068 * S;
        const bz = L.vaultD * 0.5 + 0.012 * S;
        const bMat = i >= 3 ? matBull : matGlow;
        const bar = makeMesh(`holo_stock_bar_${i + 1}`, makeRoundedBox(0.042 * S, bh, 0.040 * S, 0.008 * S, 2, 2.4), bMat, false);
        bar.position.set(bx, barBaseY + bh * 0.5, bz);
        animGroup.add(bar);
        trendPts.push([bx, barBaseY + bh + 0.034 * S, bz + 0.022 * S]);
    }

    const trendGeo = makeTaperedTube(trendPts, [0.011 * S, 0.013 * S, 0.014 * S, 0.015 * S, 0.016 * S], 18, 8, { profile: 'round' });
    const trendLine = markNamedPart(makeMesh('holo_trend_curve', trendGeo, matBull, false));
    trendLine.userData.allowFloat = true;
    animGroup.add(trendLine);

    const lastPt = trendPts[trendPts.length - 1];
    const arrowGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.028 * S, 0.068 * S, 4)));
    const trendArrow = makeMesh('holo_trend_arrow', arrowGeo, matBull, false);
    trendArrow.position.set(lastPt[0] + 0.016 * S, lastPt[1] + 0.022 * S, lastPt[2]);
    trendArrow.rotation.z = -0.58;
    trendArrow.userData.allowFloat = true;
    animGroup.add(trendArrow);

    // Layer 2 (holoLayers >= 2): Floating Dual Optical Glass Panes + Crisp 512x256 Holographic Market Chart Overlay
    if (holoLayers >= 2) {
        const frontPane = markNamedPart(makeMesh('holo_glass_pane_front', makeRoundedBox(0.56 * S, 0.34 * S, 0.016 * S, 0.014 * S, 2, 2.6), matGlass, false));
        frontPane.position.set(0, L.vaultCenterY + 0.02 * S, L.vaultD * 0.5 + 0.088 * S);
        frontPane.userData.allowFloat = true;
        animGroup.add(frontPane);

        const rearPane = makeMesh('holo_glass_pane_rear', makeRoundedBox(0.48 * S, 0.28 * S, 0.014 * S, 0.012 * S, 2, 2.6), matGlass, false);
        rearPane.position.set(0, L.vaultCenterY + 0.06 * S, -L.vaultD * 0.5 - 0.068 * S);
        rearPane.userData.allowFloat = true;
        animGroup.add(rearPane);

        const clipGeo = makeRoundedBox(0.044 * S, 0.016 * S, 0.022 * S, 0.004 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                const clip = makeMesh(`holo_pane_clip_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, clipGeo, matMetal, false);
                clip.position.set(sx * 0.26 * S, L.vaultCenterY + 0.02 * S + sy * 0.165 * S, L.vaultD * 0.5 + 0.088 * S);
                clip.userData.allowFloat = true;
                animGroup.add(clip);
            }
        }
        clipGeo.dispose();

        const matHoloChart = makeCanvasDecal('mat_holo_chart_decal', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 4;
            ctx2d.strokeRect(14, 14, w - 28, h - 28);
            ctx2d.strokeStyle = 'rgba(255,255,255,0.28)';
            ctx2d.lineWidth = 2;
            for (let gx = 80; gx < w - 40; gx += 72) {
                ctx2d.beginPath();
                ctx2d.moveTo(gx, 28);
                ctx2d.lineTo(gx, h - 28);
                ctx2d.stroke();
            }
            for (let gy = 64; gy < h - 30; gy += 56) {
                ctx2d.beginPath();
                ctx2d.moveTo(28, gy);
                ctx2d.lineTo(w - 28, gy);
                ctx2d.stroke();
            }
            ctx2d.strokeStyle = pal.bull;
            ctx2d.lineWidth = 7;
            ctx2d.beginPath();
            ctx2d.moveTo(42, h - 54);
            ctx2d.lineTo(138, h - 98);
            ctx2d.lineTo(222, h - 78);
            ctx2d.lineTo(334, h - 154);
            ctx2d.lineTo(456, 46);
            ctx2d.stroke();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('HOLO-STK  +24.8%', 34, 54, 340);
        }, {
            width: 512, height: 256, transparent: true, alphaTest: 0.15,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
        });
        const chartDecal = mountSurfaceDecal('holo_chart_overlay', frontPane, matHoloChart, [0.50 * S, 0.28 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
        if (chartDecal) chartDecal.userData.allowFloat = true;
    }

    // Layer 3 (holoLayers >= 3): Hovering Quantum Ledger Core (core_pivot) + Halo Ring + 4 Floating Index Shards
    if (holoLayers >= 3) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
            role: 'energy_core', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 0.8 }
        }));
        const coreCrystal = makeMesh('holo_ledger_crystal', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0))), matGlow, false);
        coreCrystal.userData.allowFloat = true;
        corePivot.add(coreCrystal);

        const innerHaloGeo = new THREE.TorusGeometry(L.rCore * 1.65, 0.012 * S, 8, 24);
        const innerHalo = makeMesh('holo_core_halo', innerHaloGeo, matBull, false);
        innerHalo.rotation.x = Math.PI * 0.5;
        innerHalo.userData.allowFloat = true;
        corePivot.add(innerHalo);
        innerHaloGeo.dispose();

        const shardGeo = makeRoundedBox(0.036 * S, 0.052 * S, 0.016 * S, 0.005 * S, 2, 2.4);
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
            const shard = makeMesh(`holo_index_shard_${i + 1}`, shardGeo, i % 2 === 0 ? matGlow : matBull, false);
            shard.position.set(Math.cos(ang) * 0.22 * S, (i % 2 === 0 ? 0.035 : -0.025) * S, Math.sin(ang) * 0.22 * S);
            shard.rotation.y = -ang;
            shard.userData.allowFloat = true;
            corePivot.add(shard);
        }
        shardGeo.dispose();
    }

    // ---- Dual Counter-Rotating Orbital Telemetry Rings ----
    if (hasOrbitRings) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.vaultCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Geo = new THREE.TorusGeometry(L.rOrbit1, 0.018 * S, 8, 32);
        const ring1Mesh = makeMesh('holo_orbit_ring_outer', ring1Geo, matMetal, false);
        ring1Mesh.rotation.set(0.48, 0, 0.24);
        ring1Mesh.userData.allowFloat = true;
        ring1Pivot.add(ring1Mesh);
        ring1Geo.dispose();

        const orbGeo = new THREE.SphereGeometry(0.028 * S, 10, 8);
        for (const sx of [-1, 1]) {
            const orb = makeMesh(`orb_outer_${sx > 0 ? 'l' : 'r'}`, orbGeo, matGlow, false);
            orb.position.set(sx * L.rOrbit1 * 0.96, sx * 0.11 * S, 0);
            orb.userData.allowFloat = true;
            ring1Pivot.add(orb);
        }

        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, holoLayers >= 3 ? L.coreY : L.crownTopY + 0.09 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -11, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.65 }
        }));
        const ring2Geo = new THREE.TorusGeometry(L.rOrbit2, 0.012 * S, 8, 28);
        const ring2Mesh = makeMesh('holo_orbit_ring_crown', ring2Geo, matGlow, false);
        ring2Mesh.rotation.set(Math.PI * 0.44, 0, -0.22);
        ring2Mesh.userData.allowFloat = true;
        ring2Pivot.add(ring2Mesh);
        ring2Geo.dispose();

        for (const sz of [-1, 1]) {
            const orbTop = makeMesh(`orb_crown_${sz > 0 ? 'f' : 'b'}`, orbGeo, matBull, false);
            orbTop.position.set(0, sz * 0.05 * S, sz * L.rOrbit2 * 0.96);
            orbTop.userData.allowFloat = true;
            ring2Pivot.add(orbTop);
        }
        orbGeo.dispose();
    }

    // ---- Standard Sockets & Analytical Colliders ----
    addSocket('label_anchor', animGroup, [0, L.labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider([plinth, vaultShell, topCrown], { name: 'col_vault_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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