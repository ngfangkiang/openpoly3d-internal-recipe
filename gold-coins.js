// Asset: gold_coins | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Royal Gold Coins Stash: stacked minted coins, leaning sovereign medallion, optional leather drawstring pouch, faceted gem core.

export const meta = {
    id: 'gold_coins',
    name: 'Royal Gold Coins Stash',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'currency_loot'],
    sceneTags: ['gold', 'coins', 'treasure', 'currency', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        metalFinish: { type: 'select', group: 'style', default: 'royal_gold', options: ['royal_gold', 'ancient_bronze', 'platinum_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stackHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.65, max: 1.40, step: 0.15 },
        hasLeatherPouch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Gold Stash', values: { metalFinish: 'royal_gold', accentColor: '', stackHeight: 1.0, hasLeatherPouch: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Bronze Pile', values: { metalFinish: 'ancient_bronze', accentColor: '', stackHeight: 0.65, hasLeatherPouch: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'King Ransom Hoard', values: { metalFinish: 'royal_gold', accentColor: '#C93B4B', stackHeight: 1.40, hasLeatherPouch: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Enchanted Mint Glow', values: { metalFinish: 'platinum_mint', accentColor: '#00E5FF', stackHeight: 1.15, hasLeatherPouch: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Tavern Stacks', values: { metalFinish: 'royal_gold', accentColor: '#2F6FD6', stackHeight: 1.25, hasLeatherPouch: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_elixir_flask', 'stylized_treasure_chest', 'golden_vinyl_ranger', 'merchant_scale_prop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile, makeGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const metalFinish = pick(options.metalFinish, ['royal_gold', 'ancient_bronze', 'platinum_mint'], 'royal_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stackHeight = clamp(options.stackHeight, 0.65, 1.40, 1.0);
    const hasLeatherPouch = options.hasLeatherPouch !== undefined ? Boolean(options.hasLeatherPouch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ metalFinish, accentColor, stackHeight, hasLeatherPouch, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: metalFinish === 'platinum_mint' ? 'legendary' : 'epic'
    });

    const PALETTES = {
        royal_gold: {
            coin: '#E8B84B',
            coinAlt: '#C9922E',
            rim: '#F4CE6A',
            pouch: '#6E2B35',
            cord: '#C8A978',
            gem: '#FF3B6B',
            emblem: '#7A4F10'
        },
        ancient_bronze: {
            coin: '#C88446',
            coinAlt: '#9C5E2D',
            rim: '#DDA062',
            pouch: '#5A3A22',
            cord: '#B69A6E',
            gem: '#FF9E2C',
            emblem: '#522E14'
        },
        platinum_mint: {
            coin: '#CED8E3',
            coinAlt: '#9AA8B8',
            rim: '#E8F0F8',
            pouch: '#2A4365',
            cord: '#C2B49A',
            gem: '#00E5FF',
            emblem: '#3B4C60'
        }
    };
    const pal = PALETTES[metalFinish] || PALETTES.royal_gold;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        rCoin: 0.044 * S,
        coinH: 0.019 * S,
        coinStep: 0.0138 * S,
        rHeroCoin: 0.066 * S,
        heroCoinH: 0.020 * S,
        rPouchBelly: 0.118 * S,
        rPouchNeck: 0.056 * S,
        pouchH: 0.235 * S,
        pouchX: -0.058 * S,
        pouchZ: -0.068 * S,
        rGem: 0.028 * S,
        towerACount: clampInt(Math.round(9 * stackHeight), 5, 13, 9),
        towerBCount: clampInt(Math.round(6 * stackHeight), 4, 9, 6),
        towerCCount: clampInt(Math.round(5 * stackHeight), 3, 8, 5),
        towerDCount: clampInt(Math.round(7 * stackHeight), 4, 10, 7),
        centerY: 0.11 * S
    });

    const matCoin = makeMat('mat_coin_gold', 'metal_hardware', {
        color: pal.coin,
        roughness: 0.23,
        metalness: 0.56,
        hdrMetalness: 0.92,
        weathering: roleProfile.weatheringPreset
    });
    const matCoinAlt = makeMat('mat_coin_burnished', 'secondary_trim', {
        color: pal.coinAlt,
        roughness: 0.34,
        metalness: 0.52,
        hdrMetalness: 0.86,
        weathering: roleProfile.weatheringPreset
    });
    const matPouch = makeMat('mat_coin_pouch', 'cloth_accent', {
        color: pal.pouch,
        roughness: 0.78,
        metalness: 0.03,
        microKind: 'leather',
        aoMode: 'warm'
    });
    const matCord = makeMat('mat_pouch_cord', 'wood_natural', {
        color: pal.cord,
        roughness: 0.88,
        metalness: 0.0,
        microKind: 'woven_basket',
        aoMode: 'warm'
    });
    const matGem = makeMat('mat_treasure_gem', 'emissive_core', {
        color: gemHex,
        roughness: 0.10,
        metalness: 0.16,
        emissive: gemHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const coinDecalMat = makeCanvasDecal('mat_coin_emblem', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.clearRect(0, 0, w, h);

        ctx.strokeStyle = '#6E4712';
        ctx.lineWidth = w * 0.038;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#8A5C16';
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * r * 0.84, cy + Math.sin(a) * r * 0.84, w * 0.018, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.fillStyle = '#6E4712';
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.42, cy + r * 0.22);
        ctx.lineTo(cx - r * 0.48, cy - r * 0.24);
        ctx.lineTo(cx - r * 0.18, cy - r * 0.04);
        ctx.lineTo(cx, cy - r * 0.36);
        ctx.lineTo(cx + r * 0.18, cy - r * 0.04);
        ctx.lineTo(cx + r * 0.48, cy - r * 0.24);
        ctx.lineTo(cx + r * 0.42, cy + r * 0.22);
        ctx.closePath();
        ctx.fill();

        ctx.fillRect(cx - r * 0.42, cy + r * 0.28, r * 0.84, r * 0.11);
    }, {
        size: 256,
        roughness: 0.32,
        metalness: 0.42,
        transparent: true,
        alphaTest: 0.35,
        clipCircle: true
    });

    const sealDecalMat = makeCanvasDecal('mat_pouch_seal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.45;
        ctx.fillStyle = '#B8293D';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#F2C96B';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#FFF3D1';
        ctx.font = `bold ${Math.round(w * 0.34)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('G', cx, cy + w * 0.02, w * 0.55);
    }, {
        size: 256,
        roughness: 0.42,
        metalness: 0.18,
        transparent: true,
        alphaTest: 0.35,
        clipCircle: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.metalFinish] || PALETTES.royal_gold;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_coin_gold) matByName.mat_coin_gold.color.set(p.coin);
        if (matByName.mat_coin_burnished) matByName.mat_coin_burnished.color.set(p.coinAlt);
        if (matByName.mat_coin_pouch) matByName.mat_coin_pouch.color.set(p.pouch);
        if (matByName.mat_pouch_cord) matByName.mat_pouch_cord.color.set(p.cord);
        if (matByName.mat_treasure_gem) {
            matByName.mat_treasure_gem.color.set(g);
            setDayEmissive(matByName.mat_treasure_gem, g, 0.28);
            setNightEmissive(matByName.mat_treasure_gem, g, 1.55);
        }
    });

    const segCoin = lodSeg(16, 12);
    const makeCoinGeo = (r, h) => bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [r * 0.82, 0],
        [r * 0.96, h * 0.16],
        [r, h * 0.50],
        [r * 0.96, h * 0.84],
        [r * 0.84, h],
        [r * 0.74, h * 0.84],
        [0, h * 0.84]
    ], segCoin));

    const stdCoinGeo = makeCoinGeo(L.rCoin, L.coinH);
    const heroCoinGeo = makeCoinGeo(L.rHeroCoin, L.heroCoinH);

    const buildCoinTower = (prefix, baseX, baseZ, count, seedJitter = 1.0) => {
        const towerGrp = makeGroup(`${prefix}_group`);
        let topMesh = null;
        for (let i = 0; i < count; i++) {
            const jx = i === 0 ? 0 : (rand() - 0.5) * 0.009 * S * seedJitter;
            const jz = i === 0 ? 0 : (rand() - 0.5) * 0.009 * S * seedJitter;
            const matUse = i % 3 === 1 ? matCoinAlt : matCoin;
            const cMesh = makeMesh(`${prefix}_coin_${i + 1}`, stdCoinGeo, matUse);
            cMesh.position.set(baseX + jx, i * L.coinStep, baseZ + jz);
            cMesh.rotation.y = rand() * Math.PI * 2;
            towerGrp.add(i === count - 1 ? markNamedPart(cMesh) : cMesh);
            topMesh = cMesh;
        }
        animGroup.add(towerGrp);
        if (topMesh) {
            const dSize = L.rCoin * 1.32;
            mountSurfaceDecal(`${prefix}_top_emblem`, topMesh, coinDecalMat, [dSize, dSize], {
                face: '+y',
                shape: 'circle',
                surfaceOffset: 0.0045,
                parent: towerGrp
            });
        }
        return { group: towerGrp, topY: (count - 1) * L.coinStep + L.coinH };
    };

    const towerA = buildCoinTower('stack_hero_r', 0.088 * S, 0.042 * S, L.towerACount, 1.0);
    buildCoinTower('stack_mid_l', -0.095 * S, 0.072 * S, L.towerBCount, 0.9);
    buildCoinTower('stack_rear_r', 0.072 * S, -0.076 * S, L.towerCCount, 0.85);

    if (!hasLeatherPouch) {
        buildCoinTower('stack_rear_l', -0.068 * S, -0.056 * S, L.towerDCount, 0.95);
    }

    const sovereignGrp = makeGroup('hero_sovereign_group');
    sovereignGrp.position.set(0.022 * S, L.rHeroCoin * 0.92, 0.118 * S);
    sovereignGrp.rotation.set(1.20, -0.22, 0.06);
    const sovereignMesh = markNamedPart(makeMesh('hero_sovereign_coin', heroCoinGeo, matCoin));
    sovereignMesh.position.set(0, -L.heroCoinH * 0.5, 0);
    sovereignGrp.add(sovereignMesh);
    const sovDecalW = L.rHeroCoin * 1.36;
    mountSurfaceDecal('hero_sovereign_emblem_front', sovereignMesh, coinDecalMat, [sovDecalW, sovDecalW], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        parent: sovereignGrp
    });
    animGroup.add(sovereignGrp);

    const loosePlacements = [
        [0.148 * S, 0, 0.102 * S, 0, 0.4, 0, matCoin],
        [-0.152 * S, 0, 0.015 * S, 0, 1.1, 0, matCoinAlt],
        [-0.032 * S, 0, 0.146 * S, 0, 2.2, 0, matCoin],
        [0.142 * S, 0, -0.032 * S, 0, 0.8, 0, matCoinAlt],
        [0.012 * S, 0, -0.142 * S, 0, 1.7, 0, matCoin],
        [-0.125 * S, 0.014 * S, 0.122 * S, 0.34, 0.65, -0.18, matCoin]
    ];
    for (let i = 0; i < loosePlacements.length; i++) {
        const [lx, ly, lz, rx, ry, rz, lMat] = loosePlacements[i];
        const lm = makeMesh(`loose_coin_${i + 1}`, stdCoinGeo, lMat);
        lm.position.set(lx, ly, lz);
        lm.rotation.set(rx, ry, rz);
        animGroup.add(lm);
    }

    const cradleGrp = makeGroup('gem_cradle_group');
    cradleGrp.position.set(-0.018 * S, 0, 0.038 * S);
    const cradleBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rGem * 1.25, 0],
        [L.rGem * 1.15, 0.014 * S],
        [L.rGem * 0.88, 0.022 * S],
        [0, 0.014 * S]
    ], 12));
    cradleGrp.add(makeMesh('gem_cradle_base', cradleBaseGeo, matCoinAlt));
    cradleBaseGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(a), s = Math.sin(a);
        const prongGeo = makeTaperedTube([
            [c * L.rGem * 0.85, 0.010 * S, s * L.rGem * 0.85],
            [c * L.rGem * 1.05, 0.034 * S, s * L.rGem * 1.05],
            [c * L.rGem * 0.78, 0.052 * S, s * L.rGem * 0.78]
        ], [0.0055 * S, 0.0045 * S, 0.003 * S], 6, 6);
        cradleGrp.add(makeMesh(`gem_cradle_prong_${i + 1}`, prongGeo, matCoin));
        prongGeo.dispose();
    }
    animGroup.add(cradleGrp);

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [-0.018 * S, 0.044 * S, 0.038 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y' }
    });
    const gemRawGeo = new THREE.OctahedronGeometry(L.rGem, 0);
    gemRawGeo.scale(1.0, 1.32, 0.92);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRawGeo, true));
    const gemMesh = markNamedPart(makeMesh('treasure_gem_core', gemGeo, matGem));
    corePivot.add(gemMesh);
    gemGeo.dispose();

    if (hasLeatherPouch) {
        const pouchGrp = makeGroup('leather_pouch_group');
        pouchGrp.position.set(L.pouchX, 0, L.pouchZ);
        pouchGrp.rotation.y = 0.28;

        const pouchGeo = makeLatheProfile([
            [0, 0],
            [L.rPouchBelly * 0.78, 0],
            [L.rPouchBelly, L.pouchH * 0.28],
            [L.rPouchBelly * 0.96, L.pouchH * 0.56],
            [L.rPouchNeck, L.pouchH * 0.78],
            [L.rPouchNeck * 1.36, L.pouchH * 0.96],
            [L.rPouchNeck * 1.18, L.pouchH],
            [L.rPouchNeck * 0.84, L.pouchH * 0.80],
            [0, L.pouchH * 0.76]
        ], lodSeg(20, 14));
        const pouchMesh = markNamedPart(makeMesh('leather_coin_pouch', pouchGeo, matPouch));
        pouchGrp.add(pouchMesh);
        pouchGeo.dispose();

        const seamBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rPouchBelly * 0.92, L.pouchH * 0.14],
            [L.rPouchBelly * 1.03, L.pouchH * 0.18],
            [L.rPouchBelly * 1.03, L.pouchH * 0.26],
            [L.rPouchBelly * 0.95, L.pouchH * 0.29]
        ], lodSeg(18, 12)));
        pouchGrp.add(makeMesh('pouch_lower_band', seamBandGeo, matCoinAlt));
        seamBandGeo.dispose();

        const cordRingPts = [];
        const cordY = L.pouchH * 0.78;
        const rCord = L.rPouchNeck * 1.08;
        for (let i = 0; i <= 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            cordRingPts.push([Math.cos(a) * rCord, cordY + Math.sin(a * 3) * 0.003 * S, Math.sin(a) * rCord]);
        }
        const cordRingGeo = makeTaperedTube(cordRingPts, 0.0085 * S, 18, 6, { closed: true });
        pouchGrp.add(markNamedPart(makeMesh('pouch_drawstring_ring', cordRingGeo, matCord)));
        cordRingGeo.dispose();

        for (const [ti, sgn] of [[1, 1], [2, -1]]) {
            const tailPts = [
                [sgn * 0.012 * S, cordY, rCord],
                [sgn * 0.036 * S, cordY - 0.036 * S, rCord + 0.022 * S],
                [sgn * 0.052 * S, cordY - 0.088 * S, rCord + 0.016 * S]
            ];
            const tailGeo = makeTaperedTube(tailPts, [0.0075 * S, 0.0065 * S, 0.0055 * S], 8, 6);
            pouchGrp.add(makeMesh(`pouch_cord_tail_${ti}`, tailGeo, matCord));
            tailGeo.dispose();

            const agletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, 0], [0.0085 * S, 0], [0.007 * S, 0.018 * S], [0, 0.022 * S]
            ], 8));
            const aglet = makeMesh(`pouch_cord_aglet_${ti}`, agletGeo, matCoin);
            aglet.position.set(sgn * 0.052 * S, cordY - 0.104 * S, rCord + 0.016 * S);
            pouchGrp.add(aglet);
            agletGeo.dispose();
        }

        const beltLoopGeo = makeRoundedBox(0.036 * S, 0.064 * S, 0.022 * S, 0.006 * S, 2, 2.3);
        const beltLoop = makeMesh('pouch_back_belt_loop', beltLoopGeo, matPouch);
        beltLoop.position.set(0, L.pouchH * 0.48, -L.rPouchBelly * 0.96);
        pouchGrp.add(beltLoop);
        beltLoopGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
        for (const [ri, ry] of [[1, 0.56], [2, 0.40]]) {
            const rv = makeMesh(`pouch_back_rivet_${ri}`, rivetGeo, matCoin);
            rv.position.set(0, L.pouchH * ry, -L.rPouchBelly * 1.05);
            pouchGrp.add(rv);
        }
        rivetGeo.dispose();

        const sealPlateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.028 * S, 0.009 * S], [0, 0.009 * S]
        ], 14));
        const sealHost = makeGroup('pouch_seal_host');
        sealHost.position.set(L.rPouchBelly * 0.72, L.pouchH * 0.44, L.rPouchBelly * 0.72);
        sealHost.rotation.set(Math.PI * 0.48, 0.78, 0);
        const sealMesh = makeMesh('pouch_wax_seal', sealPlateGeo, matCoinAlt);
        sealHost.add(sealMesh);
        mountSurfaceDecal('pouch_seal_decal', sealMesh, sealDecalMat, [0.044 * S, 0.044 * S], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.0045,
            parent: sealHost
        });
        pouchGrp.add(sealHost);
        sealPlateGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2 + 0.35;
            const pc = makeMesh(`pouch_overflow_coin_${i + 1}`, stdCoinGeo, i % 2 === 0 ? matCoin : matCoinAlt);
            pc.position.set(Math.cos(a) * L.rPouchNeck * 0.42, L.pouchH * 0.84 + (i % 2) * 0.012 * S, Math.sin(a) * L.rPouchNeck * 0.42);
            pc.rotation.set(0.32 * Math.sin(a), a, 0.28 * Math.cos(a));
            pouchGrp.add(pc);
        }

        animGroup.add(pouchGrp);
    }

    stdCoinGeo.dispose();
    heroCoinGeo.dispose();

    const peakY = Math.max(towerA.topY, hasLeatherPouch ? L.pouchH : 0);
    addSocket('pickup_center', animGroup, [0, peakY * 0.48, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_gold_coins_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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