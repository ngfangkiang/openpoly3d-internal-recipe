// Asset: stamped_gold_doubloons | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted pirate doubloon hoard with stamped circular coin reliefs, optional drawstring leather pouch, and faceted captain's gem.
export const meta = {
    id: 'stamped_gold_doubloons',
    name: 'Stamped Gold Doubloons',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'currency_hoard'],
    sceneTags: ['gold', 'doubloons', 'coins', 'pirate', 'treasure', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        mintEdition: { type: 'select', group: 'style', default: 'spanish_gold', options: ['silver_reales', 'spanish_gold', 'cursed_aztec'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stackCount: { type: 'number', group: 'proportion', default: 7, min: 4, max: 11, step: 1 },
        hasLeatherPouch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Captain Doubloon Hoard', values: { mintEdition: 'spanish_gold', accentColor: '', stackCount: 7, hasLeatherPouch: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Silver Pile', values: { mintEdition: 'silver_reales', accentColor: '', stackCount: 4, hasLeatherPouch: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Royal Treasury Stack', values: { mintEdition: 'spanish_gold', accentColor: '#2F6FD6', stackCount: 11, hasLeatherPouch: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Cursed Aztec Gold', values: { mintEdition: 'cursed_aztec', accentColor: '#00E5FF', stackCount: 8, hasLeatherPouch: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Loose Tavern Bounty', values: { mintEdition: 'spanish_gold', accentColor: '#FF3B6B', stackCount: 6, hasLeatherPouch: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_elixir_flask', 'pirate_flintlock_pistol', 'captain_compass_relic'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile, makeGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const mintEdition = pick(options.mintEdition, ['silver_reales', 'spanish_gold', 'cursed_aztec'], 'spanish_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stackCount = clampInt(options.stackCount, 4, 11, 7);
    const hasLeatherPouch = options.hasLeatherPouch !== undefined ? Boolean(options.hasLeatherPouch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ mintEdition, accentColor, stackCount, hasLeatherPouch, nightMode, scale: S });

    const rarityMap = { silver_reales: 'rare', spanish_gold: 'epic', cursed_aztec: 'legendary' };
    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: rarityMap[mintEdition] || 'epic'
    });

    const PALETTES = {
        silver_reales: {
            coin: '#C8D3DF', coinDark: '#8E9AA8', stampInk: '#697584', stampHi: '#EEF4FA',
            leather: '#4E382A', cloth: '#2F6FD6', gem: '#38B6FF', seal: '#2B5EA8'
        },
        spanish_gold: {
            coin: '#E5B43B', coinDark: '#B37E22', stampInk: '#8A5B14', stampHi: '#FFE28A',
            leather: '#5A3A22', cloth: '#B52D3A', gem: '#E82E52', seal: '#A82633'
        },
        cursed_aztec: {
            coin: '#D9942E', coinDark: '#8C5318', stampInk: '#5E320C', stampHi: '#FFD170',
            leather: '#3E2B24', cloth: '#2A7A5E', gem: '#00E5FF', seal: '#1F6A52'
        }
    };
    const pal = PALETTES[mintEdition] || PALETTES.spanish_gold;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        rCoin: 0.056 * S,
        coinH: 0.015 * S,
        coinStepY: 0.0144 * S,
        stackA: stackCount,
        stackB: Math.max(3, Math.round(stackCount * 0.65)),
        stackC: Math.max(2, Math.round(stackCount * 0.40)),
        rPouch: 0.080 * S,
        pouchH: 0.165 * S,
        rGem: 0.025 * S,
        rBezel: 0.032 * S,
        stackAx: 0.026 * S,
        stackAz: 0.012 * S,
        stackBx: -0.098 * S,
        stackBz: 0.034 * S,
        stackCx: 0.120 * S,
        stackCz: -0.076 * S,
        pouchX: -0.058 * S,
        pouchZ: -0.118 * S,
        gemX: 0.132 * S,
        gemZ: 0.084 * S,
        hasLeatherPouch
    });

    const matGold = makeMat('mat_doubloon_gold', 'metal_hardware', {
        color: pal.coin, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matGoldRim = makeMat('mat_doubloon_rim', 'secondary_trim', {
        color: pal.coinDark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86,
        microKind: 'metal'
    });
    const matLeather = makeMat('mat_pouch_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather', aoMode: 'warm'
    });
    const matCloth = makeMat('mat_pouch_cord', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matParchment = makeMat('mat_manifest_tag', 'wood_natural', {
        color: '#EBD9B4', roughness: 0.84, metalness: 0.0, aoMode: 'warm'
    });
    const matWaxSeal = makeMat('mat_wax_seal', 'organic_skin', {
        color: pal.seal, roughness: 0.44, metalness: 0.04, aoMode: 'warm'
    });
    const matGem = makeMat('mat_captain_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.18,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.24,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const drawDoubloonStamp = (ctx, w, h, variant) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.47;
        ctx.clearRect(0, 0, w, h);

        const bgGrad = ctx.createRadialGradient(cx - r * 0.2, cy - r * 0.2, r * 0.08, cx, cy, r);
        bgGrad.addColorStop(0, pal.stampHi);
        bgGrad.addColorStop(0.65, pal.coin);
        bgGrad.addColorStop(1, pal.coinDark);
        ctx.fillStyle = bgGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.stampInk;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = pal.stampHi;
        const beadCount = 24;
        for (let i = 0; i < beadCount; i++) {
            const a = (i / beadCount) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * r * 0.78, cy + Math.sin(a) * r * 0.78, w * 0.015, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.strokeStyle = pal.stampInk;
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.66, 0, Math.PI * 2);
        ctx.stroke();

        if (variant === 'skull') {
            ctx.strokeStyle = pal.stampInk;
            ctx.lineWidth = w * 0.044;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(cx - r * 0.42, cy - r * 0.28);
            ctx.lineTo(cx + r * 0.42, cy + r * 0.34);
            ctx.moveTo(cx + r * 0.42, cy - r * 0.28);
            ctx.lineTo(cx - r * 0.42, cy + r * 0.34);
            ctx.stroke();

            ctx.fillStyle = pal.stampHi;
            ctx.strokeStyle = pal.stampInk;
            ctx.lineWidth = w * 0.024;
            ctx.beginPath();
            ctx.arc(cx, cy - r * 0.06, r * 0.28, Math.PI * 0.85, Math.PI * 2.15);
            ctx.lineTo(cx + r * 0.16, cy + r * 0.28);
            ctx.lineTo(cx - r * 0.16, cy + r * 0.28);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = pal.stampInk;
            ctx.beginPath();
            ctx.arc(cx - r * 0.10, cy - r * 0.04, r * 0.065, 0, Math.PI * 2);
            ctx.arc(cx + r * 0.10, cy - r * 0.04, r * 0.065, 0, Math.PI * 2);
            ctx.fill();
        } else {
            ctx.fillStyle = pal.stampHi;
            ctx.strokeStyle = pal.stampInk;
            ctx.lineWidth = w * 0.024;
            for (let i = 0; i < 4; i++) {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(i * Math.PI * 0.5);
                ctx.beginPath();
                ctx.moveTo(0, -r * 0.54);
                ctx.lineTo(r * 0.14, -r * 0.14);
                ctx.lineTo(-r * 0.14, -r * 0.14);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
                ctx.restore();
            }
            ctx.fillStyle = pal.coinDark;
            ctx.beginPath();
            ctx.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = pal.stampHi;
            ctx.beginPath();
            ctx.arc(cx, cy, r * 0.09, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.fillStyle = pal.stampInk;
        ctx.font = `bold ${Math.round(w * 0.095)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VIII', cx, cy + r * 0.48, w * 0.36);
    };

    const matStampSkull = makeCanvasDecal('mat_stamp_skull', (ctx, w, h) => drawDoubloonStamp(ctx, w, h, 'skull'), {
        size: 512, roughness: 0.28, metalness: 0.48, clipCircle: true
    });
    const matStampCross = makeCanvasDecal('mat_stamp_cross', (ctx, w, h) => drawDoubloonStamp(ctx, w, h, 'cross'), {
        size: 512, roughness: 0.28, metalness: 0.48, clipCircle: true
    });
    const matTagDecal = makeCanvasDecal('mat_tag_manifest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#EAD8B1';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#7A5430';
        ctx.lineWidth = w * 0.04;
        ctx.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
        ctx.fillStyle = '#4A2E16';
        ctx.font = `bold ${Math.round(w * 0.18)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('1692', w * 0.5, h * 0.34, w * 0.72);
        ctx.font = `bold ${Math.round(w * 0.14)}px Georgia, serif`;
        ctx.fillText('GOLD', w * 0.5, h * 0.62, w * 0.72);
    }, { size: 256, roughness: 0.82, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.mintEdition] || PALETTES.spanish_gold;
        const gHex = rHex(applied.accentColor, p.gem);
        if (matByName.mat_doubloon_gold) matByName.mat_doubloon_gold.color.set(p.coin);
        if (matByName.mat_doubloon_rim) matByName.mat_doubloon_rim.color.set(p.coinDark);
        if (matByName.mat_pouch_leather) matByName.mat_pouch_leather.color.set(p.leather);
        if (matByName.mat_pouch_cord) matByName.mat_pouch_cord.color.set(p.cloth);
        if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.seal);
        if (matByName.mat_captain_gem) {
            matByName.mat_captain_gem.color.set(gHex);
            setDayEmissive(matByName.mat_captain_gem, gHex, 0.24);
            setNightEmissive(matByName.mat_captain_gem, gHex, 1.45);
        }
    });

    const coinSeg = lodSeg(16, 12);
    const coinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCoin * 0.84, 0],
        [L.rCoin * 0.96, L.coinH * 0.16],
        [L.rCoin, L.coinH * 0.50],
        [L.rCoin * 0.96, L.coinH * 0.84],
        [L.rCoin * 0.84, L.coinH],
        [0, L.coinH]
    ], coinSeg));

    const stampDiam = L.rCoin * 1.44;
    const spawnStampedCoin = (name, parent, pos, rot, stampMat) => {
        const grp = makeGroup(`${name}_grp`);
        const coinMesh = makeMesh(name, coinGeo, matGold);
        grp.add(coinMesh);
        if (stampMat) {
            mountSurfaceDecal(`${name}_stamp`, coinMesh, stampMat, [stampDiam, stampDiam], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: grp
            });
        }
        grp.position.set(pos[0], pos[1], pos[2]);
        grp.rotation.set(rot[0], rot[1], rot[2]);
        parent.add(grp);
        return coinMesh;
    };

    const buildStack = (prefix, cx, cz, count, topStampMat) => {
        let topMesh = null;
        for (let i = 0; i < count; i++) {
            const jitterX = (rand() - 0.5) * 0.006 * S;
            const jitterZ = (rand() - 0.5) * 0.006 * S;
            const yaw = rand() * Math.PI * 2;
            const y = i * L.coinStepY;
            const isTop = i === count - 1;
            const m = spawnStampedCoin(
                `${prefix}_coin_${i + 1}`,
                animGroup,
                [cx + jitterX, y, cz + jitterZ],
                [0, yaw, 0],
                isTop ? topStampMat : null
            );
            if (isTop) topMesh = markNamedPart(m);
        }
        return topMesh;
    };

    buildStack('stack_hero', L.stackAx, L.stackAz, L.stackA, matStampSkull);
    buildStack('stack_mid', L.stackBx, L.stackBz, L.stackB, matStampCross);
    buildStack('stack_side', L.stackCx, L.stackCz, L.stackC, matStampSkull);

    const leanTilt = 0.96;
    const leanCenterY = L.rCoin * Math.sin(leanTilt) - 0.002 * S;
    markNamedPart(spawnStampedCoin(
        'doubloon_hero_leaning',
        animGroup,
        [L.stackAx + 0.008 * S, leanCenterY, L.stackAz + L.rCoin * 1.48],
        [leanTilt, 0.14, 0],
        matStampSkull
    ));

    spawnStampedCoin(
        'doubloon_rear_leaning',
        animGroup,
        [L.stackCx + 0.036 * S, leanCenterY, L.stackCz - L.rCoin * 1.38],
        [-leanTilt, -0.45, 0],
        matStampCross
    );

    const scatterCoins = [
        ['doubloon_flat_front_l', -0.056 * S, 0, 0.132 * S, 0.4, matStampCross],
        ['doubloon_flat_front_r', 0.072 * S, 0, 0.146 * S, -0.8, null],
        ['doubloon_flat_right', 0.172 * S, 0, 0.008 * S, 1.2, matStampSkull],
        ['doubloon_flat_left', -0.170 * S, 0, -0.036 * S, 2.1, null],
        ['doubloon_flat_rear', 0.022 * S, 0, -0.142 * S, -1.6, matStampCross]
    ];
    for (const [cName, cx, cy, cz, yaw, sMat] of scatterCoins) {
        spawnStampedCoin(cName, animGroup, [cx, cy, cz], [0, yaw, 0], sMat);
    }

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [L.gemX, 0, L.gemZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    });
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBezel, 0], [L.rBezel * 1.06, 0.012 * S],
        [L.rBezel * 0.88, 0.024 * S], [L.rBezel * 0.72, 0.016 * S], [0, 0.014 * S]
    ], 12));
    corePivot.add(markNamedPart(makeMesh('gem_gold_bezel', bezelGeo, matGoldRim)));
    bezelGeo.dispose();

    const gemRawGeo = makeLatheProfile([
        [0, 0.012 * S], [L.rGem * 0.96, 0.036 * S],
        [L.rGem * 0.62, 0.058 * S], [0, 0.062 * S]
    ], 8);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRawGeo));
    corePivot.add(markNamedPart(makeMesh('captain_treasure_gem', gemGeo, matGem)));
    gemGeo.dispose();

    const prongGeo = makeRoundedBox(0.007 * S, 0.028 * S, 0.007 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const prong = makeMesh(`gem_bezel_prong_${i + 1}`, prongGeo, matGold);
        prong.position.set(Math.cos(ang) * L.rGem * 0.92, 0.026 * S, Math.sin(ang) * L.rGem * 0.92);
        prong.rotation.y = -ang;
        corePivot.add(prong);
    }
    prongGeo.dispose();

    if (L.hasLeatherPouch) {
        const pouchGrp = makeGroup('leather_pouch_grp');
        pouchGrp.position.set(L.pouchX, 0, L.pouchZ);
        pouchGrp.rotation.y = 0.35;
        animGroup.add(pouchGrp);

        const pouchBodyGeo = makeLatheProfile([
            [0, 0],
            [L.rPouch * 0.74, 0],
            [L.rPouch * 1.02, L.pouchH * 0.26],
            [L.rPouch * 0.96, L.pouchH * 0.54],
            [L.rPouch * 0.60, L.pouchH * 0.76],
            [L.rPouch * 0.78, L.pouchH * 0.96],
            [L.rPouch * 0.66, L.pouchH],
            [L.rPouch * 0.52, L.pouchH * 0.78],
            [0, L.pouchH * 0.72]
        ], lodSeg(18, 12));
        pouchGrp.add(markNamedPart(makeMesh('pouch_leather_body', pouchBodyGeo, matLeather)));
        pouchBodyGeo.dispose();

        const fillGeo = makeLatheProfile([
            [0, L.pouchH * 0.70], [L.rPouch * 0.58, L.pouchH * 0.74],
            [L.rPouch * 0.44, L.pouchH * 0.86], [0, L.pouchH * 0.90]
        ], 12);
        pouchGrp.add(makeMesh('pouch_coin_bed', fillGeo, matGoldRim));
        fillGeo.dispose();

        spawnStampedCoin('pouch_spill_coin_1', pouchGrp, [0.012 * S, L.pouchH * 0.82, 0.016 * S], [0.32, 0.4, -0.18], matStampSkull);
        spawnStampedCoin('pouch_spill_coin_2', pouchGrp, [-0.018 * S, L.pouchH * 0.80, -0.010 * S], [-0.26, 1.3, 0.22], null);
        spawnStampedCoin('pouch_spill_coin_3', pouchGrp, [0.004 * S, L.pouchH * 0.88, -0.004 * S], [0.16, -0.7, 0.28], matStampCross);

        const rNeck = L.rPouch * 0.64;
        const neckY = L.pouchH * 0.76;
        const cordPts = [];
        for (let i = 0; i <= 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            cordPts.push([Math.cos(a) * rNeck, neckY, Math.sin(a) * rNeck]);
        }
        const cordLoopGeo = makeTaperedTube(cordPts, 0.008 * S, 16, 6, { closed: true });
        pouchGrp.add(markNamedPart(makeMesh('pouch_drawstring_loop', cordLoopGeo, matCloth)));
        cordLoopGeo.dispose();

        const tailPtsL = [
            [-0.010 * S, neckY, rNeck],
            [-0.034 * S, neckY - 0.032 * S, rNeck + 0.026 * S],
            [-0.044 * S, neckY - 0.072 * S, rNeck + 0.020 * S]
        ];
        const tailPtsR = [
            [0.010 * S, neckY, rNeck],
            [0.032 * S, neckY - 0.028 * S, rNeck + 0.028 * S],
            [0.038 * S, neckY - 0.068 * S, rNeck + 0.024 * S]
        ];
        const tailGeoL = makeTaperedTube(tailPtsL, [0.007 * S, 0.006 * S, 0.005 * S], 8, 6);
        const tailGeoR = makeTaperedTube(tailPtsR, [0.007 * S, 0.006 * S, 0.005 * S], 8, 6);
        pouchGrp.add(makeMesh('pouch_cord_tail_l', tailGeoL, matCloth));
        pouchGrp.add(makeMesh('pouch_cord_tail_r', tailGeoR, matCloth));
        tailGeoL.dispose();
        tailGeoR.dispose();

        const agletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.0075 * S, 0.003 * S], [0.0075 * S, 0.016 * S], [0, 0.019 * S]
        ], 8));
        const agletL = makeMesh('pouch_cord_aglet_l', agletGeo, matGold);
        agletL.position.set(-0.044 * S, neckY - 0.088 * S, rNeck + 0.020 * S);
        pouchGrp.add(agletL);
        const agletR = makeMesh('pouch_cord_aglet_r', agletGeo, matGold);
        agletR.position.set(0.038 * S, neckY - 0.084 * S, rNeck + 0.024 * S);
        pouchGrp.add(agletR);
        agletGeo.dispose();

        const gromGeo = makeLatheProfile([
            [0.005 * S, -0.003 * S], [0.011 * S, -0.003 * S],
            [0.011 * S, 0.003 * S], [0.005 * S, 0.003 * S]
        ], 8);
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            const gr = makeMesh(`pouch_grommet_${i + 1}`, gromGeo, matGoldRim);
            gr.position.set(Math.cos(a) * L.rPouch * 0.69, L.pouchH * 0.85, Math.sin(a) * L.rPouch * 0.69);
            gr.rotation.set(Math.PI * 0.5, 0, -a + Math.PI * 0.5);
            pouchGrp.add(gr);
        }
        gromGeo.dispose();

        const tagGrp = makeGroup('pouch_manifest_tag_grp');
        const tagMesh = makeMesh('pouch_manifest_tag', makeRoundedBox(0.046 * S, 0.056 * S, 0.008 * S, 0.003 * S, 1, 2.3), matParchment);
        tagGrp.add(tagMesh);
        mountSurfaceDecal('pouch_tag_text', tagMesh, matTagDecal, [0.038 * S, 0.048 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: tagGrp
        });
        const waxGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.013 * S, 0.006 * S], [0, 0.007 * S]
        ], 10);
        const waxMesh = makeMesh('pouch_wax_seal', waxGeo, matWaxSeal);
        waxMesh.rotation.x = Math.PI * 0.5;
        waxMesh.position.set(0.012 * S, -0.016 * S, 0.004 * S);
        tagGrp.add(waxMesh);
        waxGeo.dispose();
        tagGrp.position.set(-L.rPouch * 0.86, L.pouchH * 0.48, L.rPouch * 0.42);
        tagGrp.rotation.set(-0.12, -0.78, 0.10);
        pouchGrp.add(tagGrp);
    }

    coinGeo.dispose();

    const heroTopY = L.stackA * L.coinStepY + L.coinH;
    addSocket('pickup_center', animGroup, [0, Math.max(heroTopY, L.hasLeatherPouch ? L.pouchH : 0) * 0.48, 0], [0, 0, 0], {
        provides: 'pickup'
    });
    addAutoCollider(animGroup, {
        name: 'col_doubloons_hoard', type: 'box', parentNode: animGroup, layer: 'pickup'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}