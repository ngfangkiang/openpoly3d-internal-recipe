// Asset: arena_coin_pile | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi gladiator coin hoard with terraced coin mound, staggered beveled stacks,
// optional slumped leather prize pouch, and crowning Arena Champion Medallion + victory gem.

export const meta = {
    id: 'arena_coin_pile',
    name: 'Arena Coin Pile',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'currency_loot'],
    sceneTags: ['coin', 'gold', 'pile', 'arena', 'loot', 'pickup', 'treasure', 'gladiator', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'gold', options: ['bronze', 'gold', 'imperial'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pileHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        stackCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasPrizePouch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Champion Coin Hoard',
            values: { rarity: 'gold', accentColor: '', pileHeight: 1.0, stackCount: 4, hasPrizePouch: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Skirmish Purse',
            values: { rarity: 'bronze', accentColor: '', pileHeight: 0.75, stackCount: 3, hasPrizePouch: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Imperial Jackpot',
            values: { rarity: 'imperial', accentColor: '', pileHeight: 1.25, stackCount: 6, hasPrizePouch: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Moonlit Arena Bounty',
            values: { rarity: 'gold', accentColor: '#00E5FF', pileHeight: 1.05, stackCount: 5, hasPrizePouch: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Spilled Gladiator Stacks',
            values: { rarity: 'imperial', accentColor: '#FF3B6B', pileHeight: 0.90, stackCount: 5, hasPrizePouch: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['arena_champion_trophy', 'gladiator_loot_chest', 'arena_healing_draught', 'laurel_victory_wreath'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeGroup, mountPivotAtLocal, makeMat, makeMesh, makeLatheProfile, makeTaperedTube,
        makeRoundedBox, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, inferPropVfxRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['bronze', 'gold', 'imperial'], 'gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pileHeight = clamp(options.pileHeight, 0.75, 1.30, 1.0);
    const stackCount = clampInt(options.stackCount, 3, 6, 4);
    const hasPrizePouch = options.hasPrizePouch !== undefined ? Boolean(options.hasPrizePouch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, pileHeight, stackCount, hasPrizePouch, nightMode, scale: S });

    const rarityMap = { bronze: 'rare', gold: 'epic', imperial: 'legendary' };
    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: rarityMap[rarity] || 'epic'
    });

    const PALETTES = {
        bronze: {
            coin: '#C87D44',
            coinDeep: '#8E5228',
            trim: '#A8B2BC',
            pouch: '#5A3A22',
            cord: '#C9A978',
            gem: '#2F81F7',
            banner: '#9E343B'
        },
        gold: {
            coin: '#E6B64A',
            coinDeep: '#B37F24',
            trim: '#D4A24C',
            pouch: '#633C24',
            cord: '#D8B884',
            gem: '#FF3B6B',
            banner: '#C93B4B'
        },
        imperial: {
            coin: '#F2CE63',
            coinDeep: '#C4912A',
            trim: '#DCE4EE',
            pouch: '#3F2B47',
            cord: '#E6C275',
            gem: '#00E5FF',
            banner: '#2F6FD6'
        }
    };
    const pal = PALETTES[rarity] || PALETTES.gold;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        rMound: 0.215 * S,
        moundH: 0.135 * S * pileHeight,
        rCoin: 0.044 * S,
        coinThick: 0.0135 * S,
        rMedallion: 0.072 * S,
        medallionThick: 0.018 * S,
        rGem: 0.036 * S,
        rPouch: 0.095 * S,
        pouchH: 0.125 * S
    });

    const matCoin = makeMat('mat_coin_primary', 'primary_surface', {
        color: pal.coin,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoMode: 'warm',
        weathering: 'subtle'
    });
    const matCoinDeep = makeMat('mat_coin_bed', 'secondary_trim', {
        color: pal.coinDeep,
        roughness: 0.34,
        metalness: 0.52,
        hdrMetalness: 0.84,
        aoMode: 'warm',
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_arena_trim', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matPouch = makeMat('mat_pouch_leather', 'cloth_accent', {
        color: pal.pouch,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'leather',
        aoMode: 'warm',
        weathering: 'subtle'
    });
    const matCord = makeMat('mat_pouch_cord', 'wood_natural', {
        color: pal.cord,
        roughness: 0.88,
        metalness: 0.0,
        microKind: 'woven_basket'
    });
    const matRibbon = makeMat('mat_arena_ribbon', 'cloth_accent', {
        color: pal.banner,
        roughness: 0.74,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_victory_gem', 'emissive_core', {
        color: gemHex,
        roughness: 0.10,
        metalness: 0.18,
        emissive: gemHex,
        emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const medallionDecalMat = makeCanvasDecal('mat_arena_medallion_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.clearRect(0, 0, w, h);

        const grad = ctx.createRadialGradient(cx, cy * 0.88, r * 0.1, cx, cy, r);
        grad.addColorStop(0, '#FFF1B8');
        grad.addColorStop(0.7, '#E0A83A');
        grad.addColorStop(1, '#9A6818');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#6E440C';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#FFF3C4';
        ctx.lineWidth = w * 0.018;
        ctx.setLineDash([w * 0.03, w * 0.025]);
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.76, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = '#5A360A';
        ctx.lineWidth = w * 0.045;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.36, cy + r * 0.34);
        ctx.lineTo(cx + r * 0.36, cy - r * 0.34);
        ctx.moveTo(cx + r * 0.36, cy + r * 0.34);
        ctx.lineTo(cx - r * 0.36, cy - r * 0.34);
        ctx.stroke();

        ctx.fillStyle = '#FFF6D6';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#5A360A';
        ctx.font = `bold ${Math.round(w * 0.14)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('IX', cx, cy + h * 0.01, w * 0.28);
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.26,
        metalness: 0.45,
        dayEmissive: '#000000',
        dayEmissiveIntensity: 0.0,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 0.32,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.gold;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_coin_primary) matByName.mat_coin_primary.color.set(p.coin);
        if (matByName.mat_coin_bed) matByName.mat_coin_bed.color.set(p.coinDeep);
        if (matByName.mat_arena_trim) matByName.mat_arena_trim.color.set(p.trim);
        if (matByName.mat_pouch_leather) matByName.mat_pouch_leather.color.set(p.pouch);
        if (matByName.mat_pouch_cord) matByName.mat_pouch_cord.color.set(p.cord);
        if (matByName.mat_arena_ribbon) matByName.mat_arena_ribbon.color.set(p.banner);
        if (matByName.mat_victory_gem) {
            matByName.mat_victory_gem.color.set(g);
            setDayEmissive(matByName.mat_victory_gem, g, 0.28);
            setNightEmissive(matByName.mat_victory_gem, g, 1.45);
        }
        if (matByName.mat_arena_medallion_decal) {
            setNightEmissive(matByName.mat_arena_medallion_decal, g, 0.32);
        }
    });

    const evalMoundY = (r) => {
        const u = Math.min(1, r / L.rMound);
        return Math.max(0.012 * S, L.moundH * Math.pow(1 - u * u, 0.85));
    };

    const moundGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rMound * 1.02, 0],
        [L.rMound * 0.96, L.moundH * 0.18],
        [L.rMound * 0.80, L.moundH * 0.44],
        [L.rMound * 0.62, L.moundH * 0.68],
        [L.rMound * 0.40, L.moundH * 0.88],
        [L.rMound * 0.18, L.moundH * 0.98],
        [0, L.moundH]
    ], lodSeg(18, 12)));
    animGroup.add(markNamedPart(makeMesh('coin_mound_base', moundGeo, matCoinDeep)));
    moundGeo.dispose();

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rMound * 1.12, 0],
        [L.rMound * 1.08, 0.014 * S],
        [L.rMound * 0.94, 0.018 * S],
        [0, 0.012 * S]
    ], lodSeg(18, 12)));
    animGroup.add(markNamedPart(makeMesh('arena_cloth_base', plinthGeo, matRibbon)));
    plinthGeo.dispose();

    const coinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCoin * 0.90, 0],
        [L.rCoin, L.coinThick * 0.22],
        [L.rCoin * 1.02, L.coinThick * 0.50],
        [L.rCoin, L.coinThick * 0.78],
        [L.rCoin * 0.88, L.coinThick],
        [L.rCoin * 0.72, L.coinThick * 0.84],
        [0, L.coinThick * 0.84]
    ], lodSeg(12, 8)));

    const stackTemplates = [
        { ang: 0.42, rFrac: 0.64, count: 5 },
        { ang: -0.78, rFrac: 0.72, count: 4 },
        { ang: 2.05, rFrac: 0.68, count: 4 },
        { ang: -2.28, rFrac: 0.60, count: 5 },
        { ang: 1.28, rFrac: 0.80, count: 3 },
        { ang: -1.52, rFrac: 0.78, count: 4 }
    ];

    for (let sIdx = 0; sIdx < stackCount; sIdx++) {
        const cfg = stackTemplates[sIdx];
        const baseX = Math.cos(cfg.ang) * L.rMound * cfg.rFrac;
        const baseZ = Math.sin(cfg.ang) * L.rMound * cfg.rFrac;
        const coinsInStack = Math.max(3, Math.round(cfg.count * (0.78 + pileHeight * 0.24)));

        for (let cIdx = 0; cIdx < coinsInStack; cIdx++) {
            const cMesh = makeMesh(`coin_stack_${sIdx + 1}_${cIdx + 1}`, coinGeo, cIdx % 3 === 0 ? matCoinDeep : matCoin);
            const jx = (rand() - 0.5) * 0.008 * S;
            const jz = (rand() - 0.5) * 0.008 * S;
            const cy = cIdx * (L.coinThick * 0.88);
            cMesh.position.set(baseX + jx, cy, baseZ + jz);
            cMesh.rotation.set(
                (rand() - 0.5) * 0.05,
                rand() * Math.PI * 2,
                (rand() - 0.5) * 0.05
            );
            animGroup.add(cMesh);
        }
    }

    const scatterSpecs = [
        [0.12, 0.21, 0.0, 0.04, 0.02],
        [-0.08, 0.23, 0.0, -0.03, 0.04],
        [0.22, 0.04, 0.0, 0.02, -0.03],
        [-0.21, -0.05, 0.0, -0.04, 0.02],
        [0.05, -0.21, 0.0, 0.03, 0.03],
        [0.14, 0.14, 0.42, 0.58, -0.32],
        [-0.14, 0.12, 0.46, 0.52, 0.42],
        [0.12, -0.13, 0.48, -0.55, -0.35]
    ];
    for (let i = 0; i < scatterSpecs.length; i++) {
        const [sx, sz, hFrac, rx, rz] = scatterSpecs[i];
        const px = sx * S;
        const pz = sz * S;
        const py = hFrac > 0 ? evalMoundY(Math.hypot(px, pz)) * hFrac : 0.002 * S;
        const scMesh = makeMesh(`coin_scatter_${i + 1}`, coinGeo, i % 2 === 0 ? matCoin : matCoinDeep);
        scMesh.position.set(px, py, pz);
        scMesh.rotation.set(rx, rand() * Math.PI * 2, rz);
        animGroup.add(scMesh);
    }
    coinGeo.dispose();

    const medallionGroup = makeGroup('arena_medallion_assembly');
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rMedallion * 0.94, 0],
        [L.rMedallion, L.medallionThick * 0.25],
        [L.rMedallion * 1.03, L.medallionThick * 0.55],
        [L.rMedallion * 0.94, L.medallionThick],
        [0, L.medallionThick]
    ], lodSeg(16, 10)));
    const medDisc = markNamedPart(makeMesh('arena_champion_medallion', medGeo, matCoin));
    medallionGroup.add(medDisc);
    medGeo.dispose();

    mountSurfaceDecal('arena_medallion_crest', medDisc, medallionDecalMat, [L.rMedallion * 1.66, L.rMedallion * 1.66], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: medallionGroup
    });

    const medRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rMedallion * 0.92, L.medallionThick * 0.15],
        [L.rMedallion * 1.08, L.medallionThick * 0.30],
        [L.rMedallion * 1.08, L.medallionThick * 0.72],
        [L.rMedallion * 0.92, L.medallionThick * 0.85]
    ], lodSeg(16, 10)));
    medallionGroup.add(makeMesh('arena_medallion_bezel', medRimGeo, matTrim));
    medRimGeo.dispose();

    medallionGroup.position.set(0.025 * S, L.moundH * 0.72, L.rMound * 0.44);
    medallionGroup.rotation.set(0.76, 0.18, -0.14);
    animGroup.add(medallionGroup);

    const bezelY = L.moundH - 0.012 * S;
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rGem * 1.38, 0],
        [L.rGem * 1.46, 0.018 * S],
        [L.rGem * 1.18, 0.030 * S],
        [L.rGem * 0.92, 0.022 * S],
        [0, 0.014 * S]
    ], lodSeg(12, 8)));
    const bezelMesh = markNamedPart(makeMesh('victory_gem_bezel', bezelGeo, matTrim));
    bezelMesh.position.set(0, bezelY, 0);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const clawGeo = makeRoundedBox(0.010 * S, 0.044 * S, 0.012 * S, 0.003 * S, 1, 2.3);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const claw = makeMesh(`victory_gem_claw_${i + 1}`, clawGeo, matTrim);
        claw.position.set(
            Math.cos(ang) * L.rGem * 1.05,
            bezelY + 0.032 * S,
            Math.sin(ang) * L.rGem * 1.05
        );
        claw.rotation.set(0, -ang + Math.PI * 0.5, -0.26);
        animGroup.add(claw);
    }
    clawGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, bezelY + 0.048 * S, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y' }
    });
    const gemRaw = makeLatheProfile([
        [0, -L.rGem * 0.85],
        [L.rGem * 0.92, -L.rGem * 0.08],
        [L.rGem * 0.72, L.rGem * 0.68],
        [0, L.rGem * 0.95]
    ], 6);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRaw));
    corePivot.add(markNamedPart(makeMesh('arena_victory_gem', gemGeo, matGem)));
    gemGeo.dispose();

    if (hasPrizePouch) {
        const pouchGroup = makeGroup('arena_prize_pouch_group');
        const pouchBodyGeo = makeSmoothBlob(L.rPouch, {
            wSeg: 14,
            hSeg: 10,
            amp: 0.08,
            freq: 2.6,
            scaleX: 1.08,
            scaleY: 0.78,
            scaleZ: 1.24,
            seed: 42
        });
        const pouchBody = markNamedPart(makeMesh('prize_pouch_body', pouchBodyGeo, matPouch));
        pouchBody.position.set(0, L.rPouch * 0.62, 0);
        pouchGroup.add(pouchBody);
        pouchBodyGeo.dispose();

        const cuffGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rPouch * 0.64, 0],
            [L.rPouch * 0.50, 0.026 * S],
            [L.rPouch * 0.76, 0.062 * S],
            [L.rPouch * 0.62, 0.068 * S],
            [0, 0.042 * S]
        ], lodSeg(14, 10)));
        const pouchCuff = makeMesh('prize_pouch_cuff', cuffGeo, matPouch);
        pouchCuff.position.set(0.032 * S, L.rPouch * 0.58, 0.072 * S);
        pouchCuff.rotation.set(1.18, 0.35, -0.22);
        pouchGroup.add(pouchCuff);
        cuffGeo.dispose();

        const cordPts = [];
        for (let i = 0; i <= 10; i++) {
            const a = (i / 10) * Math.PI * 2;
            const r = L.rPouch * 0.56;
            cordPts.push([Math.cos(a) * r, 0, Math.sin(a) * r]);
        }
        const cordGeo = makeTaperedTube(cordPts, 0.0085 * S, 14, 6, { closed: true });
        const cordMesh = makeMesh('prize_pouch_drawstring', cordGeo, matCord);
        cordMesh.position.set(0.028 * S, L.rPouch * 0.64, 0.064 * S);
        cordMesh.rotation.set(1.18, 0.35, -0.22);
        pouchGroup.add(cordMesh);
        cordGeo.dispose();

        const tailGeo = makeTaperedTube([
            [0, 0, 0],
            [0.026 * S, -0.024 * S, 0.030 * S],
            [0.048 * S, -0.042 * S, 0.048 * S]
        ], [0.007 * S, 0.006 * S, 0.011 * S], 8, 6);
        const tailMesh = makeMesh('prize_pouch_tassel', tailGeo, matCord);
        tailMesh.position.set(0.052 * S, L.rPouch * 0.66, 0.076 * S);
        pouchGroup.add(tailMesh);
        tailGeo.dispose();

        const buckleGeo = makeRoundedBox(0.030 * S, 0.024 * S, 0.012 * S, 0.004 * S, 1, 2.4);
        const buckle = makeMesh('prize_pouch_clasp', buckleGeo, matTrim);
        buckle.position.set(-0.042 * S, L.rPouch * 0.84, 0.048 * S);
        buckle.rotation.set(0.32, -0.58, 0.14);
        pouchGroup.add(buckle);
        buckleGeo.dispose();

        pouchGroup.position.set(-L.rMound * 0.72, 0, -L.rMound * 0.56);
        pouchGroup.rotation.set(0, 0.68, 0);
        animGroup.add(pouchGroup);
    }

    addSocket('pickup_center', animGroup, [0, L.moundH * 0.55, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_coin_pile_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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