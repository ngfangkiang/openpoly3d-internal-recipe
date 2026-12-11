// Asset: gold_bar_stack | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Pyramid of beveled trapezoidal gold bullion ingots with embossed assay stamp, leather-brass treasury straps, coin stacks, and optional velvet-lined walnut vault tray.
export const meta = {
    id: 'gold_bar_stack',
    name: 'Gold Bar Stack',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'currency_treasure'],
    sceneTags: ['gold', 'bullion', 'ingot', 'treasure', 'loot', 'pickup', 'wealth', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'royal_gold', options: ['royal_gold', 'rose_bullion', 'ancient_hoard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stackTiers: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        barLengthRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasVaultTray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Bullion Pyramid', values: { finish: 'royal_gold', accentColor: '', stackTiers: 3, barLengthRatio: 1.0, hasVaultTray: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Pocket Stack', values: { finish: 'royal_gold', accentColor: '', stackTiers: 2, barLengthRatio: 0.85, hasVaultTray: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Vault Hoard', values: { finish: 'ancient_hoard', accentColor: '', stackTiers: 4, barLengthRatio: 1.15, hasVaultTray: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Enchanted Night Reserve', values: { finish: 'royal_gold', accentColor: '#FF9E2C', stackTiers: 3, barLengthRatio: 1.05, hasVaultTray: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Rose Bullion', values: { finish: 'rose_bullion', accentColor: '#00E5FF', stackTiers: 3, barLengthRatio: 1.20, hasVaultTray: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_coin_pouch', 'jeweled_royal_crown', 'golden_elixir_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['royal_gold', 'rose_bullion', 'ancient_hoard'], 'royal_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stackTiers = clampInt(options.stackTiers, 2, 4, 3);
    const barLengthRatio = clamp(options.barLengthRatio, 0.8, 1.25, 1.0);
    const hasVaultTray = options.hasVaultTray !== undefined ? Boolean(options.hasVaultTray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ finish, accentColor, stackTiers, barLengthRatio, hasVaultTray, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'legendary'
    });

    const PALETTES = {
        royal_gold: { gold: '#E8B949', coin: '#F2C95A', brass: '#B8893A', wood: '#6E4726', velvet: '#8C2332', strap: '#4E301B', gem: '#FF9E2C' },
        rose_bullion: { gold: '#E3A47B', coin: '#F0B892', brass: '#A67558', wood: '#5A3A28', velvet: '#2C4D7A', strap: '#3E2B22', gem: '#00E5FF' },
        ancient_hoard: { gold: '#CFA03E', coin: '#DFB44E', brass: '#8E6D35', wood: '#4D3521', velvet: '#2E6244', strap: '#3A281A', gem: '#FF3B6B' }
    };
    const pal = PALETTES[finish] || PALETTES.royal_gold;
    const gemHex = resolveHex(accentColor, pal.gem);

    const barW = 0.112 * S;
    const barH = 0.056 * S;
    const barD = 0.242 * S * barLengthRatio;
    const barGap = 0.012 * S;
    const bottomTierW = stackTiers * barW + (stackTiers - 1) * barGap;
    const trayBorder = 0.024 * S;
    const trayH = 0.044 * S;
    const trayRecess = 0.022 * S;
    const innerW = bottomTierW + 0.116 * S;
    const innerD = barD + 0.092 * S;
    const padH = 0.012 * S;
    const stackBaseY = hasVaultTray ? (trayH - trayRecess + padH - 0.002 * S) : 0;
    const tierStepY = barH - 0.004 * S;
    const apexBotY = stackBaseY + (stackTiers - 1) * tierStepY;

    const L = strictLayout({
        S, stackTiers, hasVaultTray, barW, barH, barD, barGap, bottomTierW,
        trayBorder, trayH, trayRecess, innerW, innerD,
        trayW: innerW + trayBorder * 2,
        trayD: innerD + trayBorder * 2,
        padH, stackBaseY, tierStepY, apexBotY,
        totalH: apexBotY + barH,
        rCoin: 0.019 * S,
        coinH: 0.0075 * S,
        rGem: 0.016 * S,
        rRivet: 0.0055 * S,
        rHandle: 0.006 * S
    });

    const matGold = makeMat('mat_bullion_gold', 'primary_surface', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        hdrClearcoat: 0.25, hdrClearcoatRoughness: 0.18,
        aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matCoin = makeMat('mat_gold_coin', 'primary_surface', {
        color: pal.coin, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.90, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, aoMode: 'warm'
    });
    const matWood = makeMat('mat_tray_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matVelvet = makeMat('mat_tray_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matStrap = makeMat('mat_cinch_leather', 'secondary_trim', {
        color: pal.strap, roughness: 0.74, metalness: 0.03, microKind: 'leather', aoMode: 'warm'
    });
    const matGem = makeMat('mat_seal_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.14,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.24,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.24,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matAssayDecal = makeCanvasDecal('decal_assay_stamp', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#B88424';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#FFF0B8';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = '#7A5212';
        ctx.lineWidth = 4;
        ctx.strokeRect(28, 28, w - 56, h - 56);
        ctx.fillStyle = '#FFE89E';
        ctx.beginPath();
        ctx.moveTo(w * 0.5 - 38, h * 0.36);
        ctx.lineTo(w * 0.5 - 26, h * 0.18);
        ctx.lineTo(w * 0.5 - 10, h * 0.30);
        ctx.lineTo(w * 0.5, h * 0.14);
        ctx.lineTo(w * 0.5 + 10, h * 0.30);
        ctx.lineTo(w * 0.5 + 26, h * 0.18);
        ctx.lineTo(w * 0.5 + 38, h * 0.36);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF4C8';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 58px Georgia, serif';
        ctx.fillText('999.9', w * 0.5, h * 0.56, w - 84);
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('FINE GOLD', w * 0.5, h * 0.77, w - 84);
    }, { width: 256, height: 384, roughness: 0.32, metalness: 0.52, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.royal_gold;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_bullion_gold) matByName.mat_bullion_gold.color.set(p.gold);
        if (matByName.mat_gold_coin) matByName.mat_gold_coin.color.set(p.coin);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
        if (matByName.mat_tray_velvet) matByName.mat_tray_velvet.color.set(p.velvet);
        if (matByName.mat_cinch_leather) matByName.mat_cinch_leather.color.set(p.strap);
        if (matByName.mat_seal_gem) {
            matByName.mat_seal_gem.color.set(g);
            setDayEmissive(matByName.mat_seal_gem, g, 0.24);
            setNightEmissive(matByName.mat_seal_gem, g, 1.35);
        }
    });

    if (L.hasVaultTray) {
        const trayGeo = bakeConvexEdgeHighlight(
            makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayBorder, L.trayRecess, 0.006 * S, { upAxis: '+y' }),
            0.14
        );
        const trayMesh = markNamedPart(makeMesh('vault_tray_base', trayGeo, matWood));
        trayMesh.position.set(0, L.trayH * 0.5, 0);
        animGroup.add(trayMesh);
        trayGeo.dispose();

        const padGeo = makeRoundedBox(L.innerW - 0.008 * S, L.padH, L.innerD - 0.008 * S, 0.005 * S, { segments: 1, smoothness: 2.2 });
        const padMesh = markNamedPart(makeMesh('vault_velvet_liner', padGeo, matVelvet));
        padMesh.position.set(0, L.trayH - L.trayRecess + L.padH * 0.5 - 0.002 * S, 0);
        animGroup.add(padMesh);
        padGeo.dispose();

        const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.trayH + 0.006 * S, 0.036 * S, 0.005 * S, { segments: 2, smoothness: 2.3 }), 0.18);
        const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
        let cIdx = 0;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                cIdx++;
                const cx = sx * (L.trayW * 0.5 - 0.014 * S);
                const cz = sz * (L.trayD * 0.5 - 0.014 * S);
                const bracket = makeMesh(`tray_corner_bracket_${cIdx}`, cornerGeo, matBrass);
                bracket.position.set(cx, L.trayH * 0.5 + 0.002 * S, cz);
                animGroup.add(bracket);

                const rivTop = makeMesh(`tray_corner_rivet_${cIdx}_a`, rivetGeo, matGold);
                rivTop.position.set(cx, L.trayH + 0.005 * S, cz);
                animGroup.add(rivTop);

                const rivSide = makeMesh(`tray_corner_rivet_${cIdx}_b`, rivetGeo, matGold);
                rivSide.position.set(cx + sx * 0.018 * S, L.trayH * 0.52, cz);
                animGroup.add(rivSide);
            }
        }
        cornerGeo.dispose();
        rivetGeo.dispose();

        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.018 * S, 0.016 * S, 0.003 * S, { segments: 1, smoothness: 2.2 }));
        for (const [hi, sx] of [-1, 1].entries()) {
            const sideTag = sx < 0 ? 'r' : 'l';
            const hx = sx * (L.trayW * 0.5 + 0.003 * S);
            for (const [li, sz] of [-1, 1].entries()) {
                const lug = makeMesh(`tray_handle_lug_${sideTag}_${li + 1}`, lugGeo, matBrass);
                lug.position.set(hx, L.trayH * 0.54, sz * 0.044 * S);
                animGroup.add(lug);
            }
            const hPts = [
                [hx, L.trayH * 0.54, -0.044 * S],
                [hx + sx * 0.022 * S, L.trayH * 0.50, -0.036 * S],
                [hx + sx * 0.026 * S, L.trayH * 0.46, 0],
                [hx + sx * 0.022 * S, L.trayH * 0.50, 0.036 * S],
                [hx, L.trayH * 0.54, 0.044 * S]
            ];
            const handleGeo = makeTaperedTube(hPts, L.rHandle, 12, 8, { profile: 'round' });
            animGroup.add(markNamedPart(makeMesh(`tray_carry_handle_${sideTag}`, handleGeo, matBrass)));
            handleGeo.dispose();
        }
        lugGeo.dispose();
    }

    const ingotGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.barW, L.barH, L.barD, 0.011 * S, { segments: 2, smoothness: 2.35, taper: 0.74, taperAnchor: 'bottom' }),
        0.22
    );
    const plaqueW = L.barW * 0.54;
    const plaqueH = 0.007 * S;
    const plaqueD = L.barD * 0.54;
    const plaqueGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.003 * S, { segments: 1, smoothness: 2.2 }),
        0.16
    );

    let apexPlaqueMesh = null;
    let barCount = 0;
    for (let tier = 0; tier < L.stackTiers; tier++) {
        const count = L.stackTiers - tier;
        const rowSpan = count * L.barW + (count - 1) * L.barGap;
        const yCenter = L.stackBaseY + tier * L.tierStepY + L.barH * 0.5;
        const isApex = tier === L.stackTiers - 1;

        for (let i = 0; i < count; i++) {
            barCount++;
            const xPos = -rowSpan * 0.5 + L.barW * 0.5 + i * (L.barW + L.barGap);
            const zJitter = isApex ? 0 : (rand() - 0.5) * 0.014 * S;
            const yawJitter = isApex ? 0 : (rand() - 0.5) * 0.052;

            const barMesh = makeMesh(`gold_ingot_t${tier + 1}_${i + 1}`, ingotGeo, matGold);
            barMesh.position.set(xPos, yCenter, zJitter);
            barMesh.rotation.y = yawJitter;
            if (isApex) markNamedPart(barMesh);
            animGroup.add(barMesh);

            const plMesh = makeMesh(`ingot_mint_plaque_t${tier + 1}_${i + 1}`, plaqueGeo, matCoin);
            plMesh.position.set(xPos, yCenter + L.barH * 0.5 - 0.0015 * S, zJitter);
            plMesh.rotation.y = yawJitter;
            animGroup.add(plMesh);
            if (isApex) apexPlaqueMesh = plMesh;
        }
    }
    ingotGeo.dispose();
    plaqueGeo.dispose();

    if (apexPlaqueMesh) {
        mountSurfaceDecal('apex_assay_stamp_decal', apexPlaqueMesh, matAssayDecal, [plaqueW * 0.86, plaqueD * 0.88], {
            face: '+y', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    const strapClr = 0.0045 * S;
    const bxBot = L.barW * 0.5 + strapClr;
    const bxTop = L.barW * 0.5 * 0.74 + strapClr;
    const byBot = L.apexBotY - 0.001 * S;
    const byTop = L.apexBotY + L.barH + strapClr;
    for (const [si, sz] of [-1, 1].entries()) {
        const zBand = sz * L.barD * 0.30;
        const strapPts = [
            [0, byTop, zBand],
            [bxTop * 0.92, byTop, zBand],
            [bxTop + 0.003 * S, byTop - 0.006 * S, zBand],
            [bxBot, byBot + 0.008 * S, zBand],
            [bxBot * 0.88, byBot, zBand],
            [-bxBot * 0.88, byBot, zBand],
            [-bxBot, byBot + 0.008 * S, zBand],
            [-bxTop - 0.003 * S, byTop - 0.006 * S, zBand],
            [-bxTop * 0.92, byTop, zBand],
            [0, byTop, zBand]
        ];
        const bandGeo = makeTaperedTube(strapPts, 0.008 * S, 20, 6, { profile: 'strap', aspect: 0.45, closed: true });
        animGroup.add(markNamedPart(makeMesh(`apex_binding_strap_${si + 1}`, bandGeo, matStrap)));
        bandGeo.dispose();
    }

    const claspZ = L.barD * 0.435;
    const claspY = L.apexBotY + L.barH * 0.52;
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.014 * S, 0.004 * S, { segments: 2, smoothness: 2.3 }), 0.20);
    const claspMesh = markNamedPart(makeMesh('treasury_seal_clasp', claspGeo, matBrass));
    claspMesh.position.set(0, claspY, claspZ);
    claspMesh.rotation.x = -0.24;
    animGroup.add(claspMesh);
    claspGeo.dispose();

    const claspRivGeo = new THREE.SphereGeometry(L.rRivet * 0.85, 8, 6);
    for (const [ri, sx] of [-1, 1].entries()) {
        const cr = makeMesh(`clasp_rivet_${ri + 1}`, claspRivGeo, matGold);
        cr.position.set(sx * 0.015 * S, claspY, claspZ + 0.006 * S);
        animGroup.add(cr);
    }
    claspRivGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, claspY, claspZ + 0.010 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z' }
    });
    const gemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0));
    const gemMesh = markNamedPart(makeMesh('treasury_seal_gem', gemGeo, matGem, false));
    gemMesh.scale.set(0.88, 1.05, 0.58);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    const coinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rCoin, 0], [L.rCoin, L.coinH], [L.rCoin * 0.82, L.coinH],
        [L.rCoin * 0.82, L.coinH * 0.78], [0, L.coinH * 0.78]
    ], 14), 0.16);
    const coinBaseY = L.stackBaseY;
    const coinXOff = L.bottomTierW * 0.5 + L.rCoin + 0.010 * S;
    const coinClusters = [
        { cx: -coinXOff, cz: L.barD * 0.28, count: 3 },
        { cx: coinXOff, cz: -L.barD * 0.24, count: 2 },
        { cx: -coinXOff + 0.016 * S, cz: L.barD * 0.44, count: 1 }
    ];
    let coinIdx = 0;
    for (const cl of coinClusters) {
        for (let k = 0; k < cl.count; k++) {
            coinIdx++;
            const cm = makeMesh(`gold_coin_${coinIdx}`, coinGeo, matCoin);
            const jx = k === 0 ? 0 : (rand() - 0.5) * 0.004 * S;
            const jz = k === 0 ? 0 : (rand() - 0.5) * 0.004 * S;
            cm.position.set(cl.cx + jx, coinBaseY + k * (L.coinH - 0.0008 * S), cl.cz + jz);
            animGroup.add(cm);
        }
    }
    coinGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_gold_stack_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}