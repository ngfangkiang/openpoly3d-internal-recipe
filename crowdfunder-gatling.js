// Asset: crowdfunder_gatling | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi rotary coin-fed heavy gatling gun with spinning barrel cluster, recoil slide, and credit hopper.

export const meta = {
    id: 'crowdfunder_gatling',
    name: 'Crowdfunder Gatling',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_heavy', 'rotary_barrel', 'energy_core'],
    sceneTags: ['weapon', 'gatling', 'minigun', 'firearm', 'scifi', 'steampunk', 'coin', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.62, step: 0.04 },
        barrelCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasCoinHopper: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Gilded Crowdfunder', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.48, barrelCount: 6, hasCoinHopper: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Coin-Shredder', values: { rarity: 'rare', accentColor: '', barrelLength: 0.36, barrelCount: 4, hasCoinHopper: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Tycoon Vulcan MK-VIII', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.62, barrelCount: 8, hasCoinHopper: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Neon Crypto-Gatling', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.52, barrelCount: 6, hasCoinHopper: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Vault-Breaker Quad', values: { rarity: 'epic', accentColor: '#FF9E2C', barrelLength: 0.44, barrelCount: 4, hasCoinHopper: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['gilded_coin_ammo_crate', 'golden_vinyl_ranger', 'merchant_mech_backpack', 'coin_burst_muzzle_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.36, 0.62, 0.48);
    const rawBarrels = clampInt(options.barrelCount, 4, 8, 6);
    const barrelCount = rawBarrels <= 5 ? 4 : rawBarrels >= 7 ? 8 : 6;
    const hasCoinHopper = options.hasCoinHopper !== undefined ? Boolean(options.hasCoinHopper) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, barrelCount, hasCoinHopper, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { body: '#355876', brass: '#C2A068', steel: '#8B98A8', core: '#2E3440', grip: '#4A3628', wood: '#7D5535', coin: '#E8C456', glow: '#2F81F7' },
        epic: { body: '#4A386A', brass: '#D6947E', steel: '#9AA4B8', core: '#242733', grip: '#3A2838', wood: '#694238', coin: '#F2C94C', glow: '#A371F7' },
        legendary: { body: '#275952', brass: '#D4A24C', steel: '#9BA8B4', core: '#323842', grip: '#5A3A22', wood: '#8C5B32', coin: '#F6C844', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        barrelCount,
        hasCoinHopper: hasCoinHopper ? 1 : 0,
        recW: 0.158 * S,
        recH: 0.132 * S,
        recD: 0.31 * S,
        recY: 0.145 * S,
        recZ: 0.13 * S,
        stockEndZ: -0.23 * S,
        barrelY: 0.148 * S,
        breechZ: 0.275 * S,
        barrelLen: barrelLength * S,
        rCluster: (barrelCount === 8 ? 0.048 : barrelCount === 4 ? 0.038 : 0.044) * S,
        rBarrel: (barrelCount === 8 ? 0.0115 : 0.0135) * S,
        rSpindle: 0.018 * S,
        rHopper: 0.092 * S,
        hopperW: 0.098 * S,
        hopperX: -0.148 * S,
        hopperY: 0.125 * S,
        hopperZ: 0.145 * S,
        bailY: 0.282 * S,
        bailZ: 0.135 * S,
        railTopY: 0.224 * S,
        railZ: 0.065 * S,
        recoilStroke: 0.042 * S,
        muzzleZ: 0.295 * S + barrelLength * S + 0.015 * S
    });

    const matBody = makeMat('mat_wpn_body', 'primary_surface', { color: pal.body, roughness: 0.44, metalness: 0.08 });
    const matBrass = makeMat('mat_wpn_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_wpn_steel', 'metal_hardware', { color: pal.steel, roughness: 0.29, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', { color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80 });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', { color: pal.grip, roughness: 0.76, metalness: 0.04, microKind: 'knurled_grip' });
    const matWood = makeMat('mat_wpn_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood' });
    const matCoin = makeMat('mat_wpn_coin', 'metal_hardware', { color: pal.coin, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94 });
    const matGlass = makeMat('mat_wpn_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_body) matByName.mat_wpn_body.color.set(p.body);
        if (matByName.mat_wpn_brass) matByName.mat_wpn_brass.color.set(p.brass);
        if (matByName.mat_wpn_steel) matByName.mat_wpn_steel.color.set(p.steel);
        if (matByName.mat_wpn_wood) matByName.mat_wpn_wood.color.set(p.wood);
        if (matByName.mat_wpn_coin) matByName.mat_wpn_coin.color.set(p.coin);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.35);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.45);
        }
    });

    // 1. Sculpted Pistol Grip (locked at [0, 0, 0]) & Trigger Assembly
    const gripCollarGeo = makeLatheProfile([
        [0, -0.075 * S], [0.024 * S, -0.075 * S], [0.029 * S, -0.060 * S],
        [0.023 * S, -0.020 * S], [0.025 * S, 0.025 * S], [0.028 * S, 0.068 * S], [0, 0.068 * S]
    ], 14, [0.88, 1.0, 1.24]);
    const gripMesh = markNamedPart(makeMesh('gatling_pistol_grip', gripCollarGeo, matGrip));
    gripMesh.rotation.x = 0.22;
    gripMesh.position.set(0, 0, 0);
    animGroup.add(gripMesh);
    gripCollarGeo.dispose();

    const gripCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.024 * S, 0.068 * S, 0.008 * S, 2, 2.4));
    const gripCap = makeMesh('gatling_grip_pommel', gripCapGeo, matBrass);
    gripCap.rotation.x = 0.22;
    gripCap.position.set(0, -0.074 * S, -0.016 * S);
    animGroup.add(gripCap);
    gripCapGeo.dispose();

    const guardLoopGeo = makeTaperedTube([
        [0, -0.028 * S, 0.024 * S],
        [0, -0.032 * S, 0.088 * S],
        [0, 0.018 * S, 0.104 * S],
        [0, 0.072 * S, 0.095 * S]
    ], 0.0085 * S, 14, 8, { profile: 'rect', aspect: 1.4, normalHint: [1, 0, 0] });
    animGroup.add(makeMesh('gatling_trigger_guard', guardLoopGeo, matBrass));
    guardLoopGeo.dispose();

    const triggerGeo = makeBeveledExtrude([
        [-0.008 * S, 0.026 * S], [0.010 * S, 0.026 * S], [0.016 * S, -0.014 * S], [0.002 * S, -0.018 * S], [-0.004 * S, 0.006 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 });
    const triggerMesh = makeMesh('gatling_trigger', triggerGeo, matCoin);
    triggerMesh.position.set(0, 0.024 * S, 0.056 * S);
    animGroup.add(triggerMesh);
    triggerGeo.dispose();

    // 2. Heavy Rear Stock & Counterweight (stock.z < 0)
    const stockBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.22 * S, 0.018 * S], [-0.03 * S, 0.068 * S], [0.02 * S, 0.075 * S],
        [0.02 * S, 0.168 * S], [-0.14 * S, 0.162 * S], [-0.22 * S, 0.146 * S]
    ], 0.068 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.12);
    const stockBody = markNamedPart(makeMesh('gatling_rear_stock', stockBodyGeo, matWood));
    stockBody.position.set(0, 0, 0);
    animGroup.add(stockBody);
    stockBodyGeo.dispose();

    const buttpadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.142 * S, 0.038 * S, 0.012 * S, 2, 2.4));
    const buttpad = makeMesh('gatling_buttpad', buttpadGeo, matGrip);
    buttpad.position.set(0, 0.082 * S, L.stockEndZ);
    animGroup.add(buttpad);
    buttpadGeo.dispose();

    const stockCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.118 * S, 0.044 * S, 0.010 * S, 2, 2.5));
    const stockCollar = makeMesh('gatling_stock_collar', stockCollarGeo, matBrass);
    stockCollar.position.set(0, 0.124 * S, -0.028 * S);
    animGroup.add(stockCollar);
    stockCollarGeo.dispose();

    // 3. Five-Layer Receiver Housing (Tang Core + Armored Shroud + Side Recesses + Brass Collars)
    const lowerTangGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.116 * S, 0.078 * S, 0.295 * S, 0.014 * S, 2, 2.5));
    const lowerTang = markNamedPart(makeMesh('gatling_lower_receiver', lowerTangGeo, matCore));
    lowerTang.position.set(0, 0.086 * S, L.recZ);
    animGroup.add(lowerTang);
    lowerTangGeo.dispose();

    const upperShroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH, L.recD, 0.022 * S, 2, 2.55), 0.12);
    const upperShroud = markNamedPart(makeMesh('gatling_upper_receiver', upperShroudGeo, matBody));
    upperShroud.position.set(0, L.recY, L.recZ);
    animGroup.add(upperShroud);
    upperShroudGeo.dispose();

    const frontBulkheadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 1.07, L.recH * 1.08, 0.046 * S, 0.014 * S, 2, 2.5));
    const frontBulkhead = makeMesh('gatling_front_bulkhead', frontBulkheadGeo, matBrass);
    frontBulkhead.position.set(0, L.recY, L.breechZ - 0.012 * S);
    animGroup.add(frontBulkhead);
    frontBulkheadGeo.dispose();

    const rearCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.94, L.recH * 0.96, 0.036 * S, 0.012 * S, 2, 2.5));
    const rearCap = makeMesh('gatling_rear_bulkhead', rearCapGeo, matCore);
    rearCap.position.set(0, L.recY, L.recZ - L.recD * 0.5 - 0.008 * S);
    animGroup.add(rearCap);
    rearCapGeo.dispose();

    // Side recessed vent panels (strictly proud of receiver outer X)
    for (const sx of [-1, 1]) {
        const panelGeo = makeRecessedPanel(0.020 * S, 0.074 * S, 0.165 * S, 0.014 * S, 0.010 * S, 0.004 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const panelMesh = makeMesh(`gatling_side_panel_${sx > 0 ? 'l' : 'r'}`, panelGeo, matCore);
        panelMesh.position.set(sx * (L.recW * 0.5 + 0.004 * S), L.recY - 0.004 * S, L.recZ + 0.018 * S);
        animGroup.add(panelMesh);
        panelGeo.dispose();
    }

    // Top Picatinny / Optic Rail & Chainsaw Offhand Bail Handle
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.24 * S, 0.006 * S, 2, 2.6));
    const railMesh = markNamedPart(makeMesh('gatling_top_rail', railGeo, matCore));
    railMesh.position.set(0, L.recY + L.recH * 0.5 + 0.008 * S, L.recZ - 0.01 * S);
    animGroup.add(railMesh);
    railGeo.dispose();

    const bailGeo = makeTaperedTube([
        [0, L.recY + L.recH * 0.5 - 0.012 * S, 0.032 * S],
        [0, L.bailY, 0.056 * S],
        [0, L.bailY, 0.228 * S],
        [0, L.recY + L.recH * 0.5 - 0.012 * S, 0.252 * S]
    ], 0.013 * S, 18, 10, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('gatling_carry_bail', bailGeo, matBrass)));
    bailGeo.dispose();

    const bailGripGeo = makeLatheProfile([
        [0, -0.062 * S], [0.018 * S, -0.062 * S], [0.021 * S, -0.045 * S],
        [0.021 * S, 0.045 * S], [0.018 * S, 0.062 * S], [0, 0.062 * S]
    ], 12);
    const bailGrip = makeMesh('gatling_offhand_grip', bailGripGeo, matGrip);
    bailGrip.rotation.x = Math.PI * 0.5;
    bailGrip.position.set(0, L.bailY, L.bailZ + 0.008 * S);
    animGroup.add(bailGrip);
    bailGripGeo.dispose();

    // 4. Right-Side (+X) Holographic Credit Ledger Decal & Windowed Coin-Capacitor Core
    const ledgerHostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.062 * S, 0.118 * S, 0.005 * S, 2, 2.5));
    const ledgerHost = makeMesh('gatling_ledger_screen_bezel', ledgerHostGeo, matBrass);
    ledgerHost.position.set(L.recW * 0.5 + 0.012 * S, L.recY + 0.012 * S, L.recZ + 0.022 * S);
    animGroup.add(ledgerHost);
    ledgerHostGeo.dispose();

    const ledgerDecalMat = makeCanvasDecal('mat_wpn_ledger', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1821';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 54px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('FUND: 9999', w * 0.5, h * 0.38, w - 48);
        ctx2d.fillStyle = pal.coin;
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.fillText('$ ACTIVE $', w * 0.5, h * 0.72, w - 48);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('gatling_ledger_decal', ledgerHost, ledgerDecalMat, [0.098 * S, 0.048 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Core Pivot (Glowing Credit Capacitor Crystal + Protective Glass Dome on +X rear flank)
    const coreBayGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, 0.016 * S], [0.028 * S, 0.024 * S], [0, 0.024 * S]
    ], 14);
    const coreBay = makeMesh('gatling_core_socket', coreBayGeo, matBrass);
    coreBay.rotation.z = -Math.PI * 0.5;
    coreBay.position.set(L.recW * 0.5 - 0.004 * S, L.recY + 0.004 * S, L.recZ - 0.088 * S);
    animGroup.add(coreBay);
    coreBayGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.recW * 0.5 + 0.022 * S, L.recY + 0.004 * S, L.recZ - 0.088 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    corePivot.add(makeMesh('gatling_credit_core', coreGemGeo, matGem, false));
    coreGemGeo.dispose();

    const coreDomeGeo = new THREE.SphereGeometry(0.030 * S, 12, 10);
    const coreDome = makeMesh('gatling_core_dome', coreDomeGeo, matGlass, false);
    coreDome.position.set(L.recW * 0.5 + 0.020 * S, L.recY + 0.004 * S, L.recZ - 0.088 * S);
    animGroup.add(coreDome);
    coreDomeGeo.dispose();

    // 5. Structure Branch: Asymmetric Side Coin-Hopper Drum (-X) OR Compact Underbarrel Credit Cell
    if (hasCoinHopper) {
        const drumBodyGeo = makeLatheProfile([
            [0, -L.hopperW * 0.5], [L.rHopper * 0.90, -L.hopperW * 0.5],
            [L.rHopper, -L.hopperW * 0.40], [L.rHopper, -L.hopperW * 0.24],
            [L.rHopper * 0.84, -L.hopperW * 0.22], [L.rHopper * 0.84, L.hopperW * 0.22],
            [L.rHopper, L.hopperW * 0.24], [L.rHopper, L.hopperW * 0.40],
            [L.rHopper * 0.90, L.hopperW * 0.5], [0, L.hopperW * 0.5]
        ], 20);
        const drumBody = markNamedPart(makeMesh('gatling_coin_hopper', drumBodyGeo, matBrass));
        drumBody.rotation.z = Math.PI * 0.5;
        drumBody.position.set(L.hopperX, L.hopperY, L.hopperZ);
        animGroup.add(drumBody);
        drumBodyGeo.dispose();

        const glassSleeveGeo = makeLatheProfile([
            [0, -L.hopperW * 0.23], [L.rHopper * 0.96, -L.hopperW * 0.23],
            [L.rHopper * 0.96, L.hopperW * 0.23], [0, L.hopperW * 0.23]
        ], 18);
        const glassSleeve = makeMesh('gatling_hopper_glass', glassSleeveGeo, matGlass, false);
        glassSleeve.rotation.z = Math.PI * 0.5;
        glassSleeve.position.set(L.hopperX, L.hopperY, L.hopperZ);
        animGroup.add(glassSleeve);
        glassSleeveGeo.dispose();

        // Visible gold coin stacks inside the windowed hopper
        const coinGeo = makeLatheProfile([
            [0, -0.005 * S], [0.022 * S, -0.005 * S], [0.022 * S, 0.005 * S], [0, 0.005 * S]
        ], 10);
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            const cMesh = makeMesh(`gatling_hopper_coin_${i + 1}`, coinGeo, matCoin);
            cMesh.position.set(
                L.hopperX + ((i % 2) * 0.016 - 0.008) * S,
                L.hopperY + Math.sin(ang) * L.rHopper * 0.56,
                L.hopperZ + Math.cos(ang) * L.rHopper * 0.56
            );
            cMesh.rotation.set(ang * 0.7, 0.4, Math.PI * 0.5);
            animGroup.add(cMesh);
        }
        coinGeo.dispose();

        // Solid sculpted brass feed chute bridging hopper into receiver
        const chuteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.064 * S, 0.084 * S, 0.010 * S, 2, 2.4));
        const chute = makeMesh('gatling_feed_chute', chuteGeo, matCore);
        chute.position.set(L.hopperX + 0.072 * S, L.hopperY + 0.010 * S, L.hopperZ);
        animGroup.add(chute);
        chuteGeo.dispose();

        // Circular Vault Medallion Decal on outer -X cap of the coin hopper
        const vaultMedallionMat = makeCanvasDecal('mat_wpn_vault_crest', (ctx2d, w, h) => {
            const cx = w * 0.5;
            const cy = h * 0.5;
            ctx2d.fillStyle = pal.core;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = pal.coin;
            ctx2d.lineWidth = 14;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = pal.coin;
            ctx2d.font = 'bold 124px serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('$', cx, cy + 6, w * 0.65);
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.42 });
        mountSurfaceDecal('gatling_hopper_medallion', drumBody, vaultMedallionMat, [L.rHopper * 1.48, L.rHopper * 1.48], {
            face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    } else {
        const cellGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.115 * S, 0.110 * S, 0.014 * S, 2, 2.4));
        const cell = markNamedPart(makeMesh('gatling_credit_cell', cellGeo, matBrass));
        cell.position.set(0, 0.018 * S, 0.185 * S);
        cell.rotation.x = 0.16;
        animGroup.add(cell);
        cellGeo.dispose();

        const cellGlowGeo = makeRoundedBox(0.098 * S, 0.022 * S, 0.068 * S, 0.006 * S, 2, 2.5);
        const cellGlow = makeMesh('gatling_credit_cell_strip', cellGlowGeo, matGem, false);
        cellGlow.position.set(0, 0.014 * S, 0.188 * S);
        cellGlow.rotation.x = 0.16;
        animGroup.add(cellGlow);
        cellGlowGeo.dispose();
    }

    // Chunky Domed Brass Rivets on Receiver & Bulkhead
    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-0.11, 0.12]) {
            const riv = makeMesh(`gatling_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.recW * 0.5), L.recY + 0.044 * S, L.recZ + sz * S);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 6. Prismatic Recoil Slide (-Z backward) & Spinning Rotary Barrel Cluster (+Z)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.breechZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));
    const recoilOffset = makeOffsetGroup(recoilPivot, 'recoil_slide_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const breechRingGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rCluster + 0.030 * S, -0.018 * S],
        [L.rCluster + 0.034 * S, 0.008 * S], [L.rCluster + 0.024 * S, 0.032 * S], [0, 0.032 * S]
    ], 18);
    const breechRing = makeMesh('gatling_breech_collar', breechRingGeo, matCore);
    breechRing.rotation.x = Math.PI * 0.5;
    recoilOffset.add(breechRing);
    breechRingGeo.dispose();

    const barrelClusterPivot = markNamedPart(mountPivotAtLocal('barrel_cluster_pivot', recoilOffset, [0, 0, 0.020 * S], {
        role: 'rotary_barrel', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 48, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    // Central drive spindle
    const spindleLen = L.barrelLen - 0.035 * S;
    const spindleGeo = makeLatheProfile([
        [0, -0.020 * S], [L.rSpindle * 1.15, -0.020 * S], [L.rSpindle, 0.02 * S],
        [L.rSpindle * 0.85, spindleLen - 0.02 * S], [L.rSpindle * 1.25, spindleLen], [0, spindleLen]
    ], 14);
    const spindle = makeMesh('gatling_drive_spindle', spindleGeo, matBrass);
    spindle.rotation.x = Math.PI * 0.5;
    barrelClusterPivot.add(spindle);
    spindleGeo.dispose();

    // Sculpted rotary barrels (watertight lathe rotated +90 deg X -> +Z)
    const barrelGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rBarrel * 1.18, -0.016 * S], [L.rBarrel * 1.18, 0.035 * S],
        [L.rBarrel, 0.045 * S], [L.rBarrel * 0.94, L.barrelLen - 0.045 * S],
        [L.rBarrel * 1.26, L.barrelLen - 0.036 * S], [L.rBarrel * 1.26, L.barrelLen - 0.008 * S],
        [L.rBarrel * 1.05, L.barrelLen], [0, L.barrelLen]
    ], 12);
    for (let i = 0; i < L.barrelCount; i++) {
        const ang = (i / L.barrelCount) * Math.PI * 2;
        const bMesh = makeMesh(`gatling_barrel_${i + 1}`, barrelGeo, matSteel);
        bMesh.rotation.x = Math.PI * 0.5;
        bMesh.position.set(Math.cos(ang) * L.rCluster, Math.sin(ang) * L.rCluster, 0);
        barrelClusterPivot.add(bMesh);
    }
    barrelGeo.dispose();

    // Twin cooling clamp discs locking the barrels
    const clampR = L.rCluster + L.rBarrel * 1.48;
    const clampGeo = makeLatheProfile([
        [0, -0.016 * S], [clampR * 0.92, -0.016 * S], [clampR, -0.010 * S],
        [clampR, 0.010 * S], [clampR * 0.92, 0.016 * S], [0, 0.016 * S]
    ], 18);
    for (const [idx, zFrac] of [0.36, 0.80].entries()) {
        const clampMesh = makeMesh(`gatling_barrel_clamp_${idx + 1}`, clampGeo, idx === 1 ? matBrass : matCore);
        clampMesh.rotation.x = Math.PI * 0.5;
        clampMesh.position.set(0, 0, L.barrelLen * zFrac);
        barrelClusterPivot.add(clampMesh);
    }
    clampGeo.dispose();

    // Lower forward stabilizer strut under breech (strictly below barrel sweep radius)
    const underStrut = makeStrutBetween(
        'gatling_under_stabilizer',
        [0, 0.068 * S, 0.24 * S],
        [0, L.barrelY - clampR - 0.016 * S, 0.30 * S],
        0.012 * S,
        matBrass,
        { embed: 0.015 * S, parent: animGroup }
    );
    markNamedPart(underStrut);

    // 7. Standard Hardware Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.bailY, L.bailZ + 0.008 * S], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('optic_rail', animGroup, [0, L.railTopY, L.railZ], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_gatling_body', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(barrelClusterPivot, { name: 'col_gatling_barrels', type: 'capsule', axis: 'z', parentNode: barrelClusterPivot, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}