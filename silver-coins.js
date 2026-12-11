// Asset: silver_coins | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi silver coin stacks with embossed royal crests, optional leather pouch & loose scatter.

export const meta = {
    id: 'silver_coins',
    name: 'Silver Coins',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'currency_loot'],
    sceneTags: ['coins', 'silver', 'currency', 'treasure', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        mintStyle: { type: 'select', group: 'style', default: 'royal_silver', options: ['royal_silver', 'tarnished_guild', 'moonlit_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stackHeight: { type: 'number', group: 'proportion', default: 7, min: 3, max: 11, step: 2 },
        hasLeatherPouch: { type: 'boolean', group: 'structure', default: true },
        hasScatteredCoins: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Silver Hoard',
            values: { mintStyle: 'royal_silver', accentColor: '', stackHeight: 7, hasLeatherPouch: true, hasScatteredCoins: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Silver Stack',
            values: { mintStyle: 'tarnished_guild', accentColor: '', stackHeight: 3, hasLeatherPouch: false, hasScatteredCoins: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Merchant Treasury Pile',
            values: { mintStyle: 'royal_silver', accentColor: '', stackHeight: 11, hasLeatherPouch: true, hasScatteredCoins: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Moonlit Mint Cache',
            values: { mintStyle: 'moonlit_mint', accentColor: '#00E5FF', stackHeight: 9, hasLeatherPouch: true, hasScatteredCoins: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Guild Payout Scatter',
            values: { mintStyle: 'tarnished_guild', accentColor: '#FF9E2C', stackHeight: 7, hasLeatherPouch: false, hasScatteredCoins: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['gold_coin_pile', 'stylized_treasure_chest', 'merchant_coin_pouch', 'golden_elixir_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const mintStyle = pick(options.mintStyle, ['royal_silver', 'tarnished_guild', 'moonlit_mint'], 'royal_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stackHeight = clampInt(options.stackHeight, 3, 11, 7);
    const hasLeatherPouch = options.hasLeatherPouch !== undefined ? Boolean(options.hasLeatherPouch) : true;
    const hasScatteredCoins = options.hasScatteredCoins !== undefined ? Boolean(options.hasScatteredCoins) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ mintStyle, accentColor, stackHeight, hasLeatherPouch, hasScatteredCoins, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: mintStyle === 'moonlit_mint' ? 'epic' : 'rare'
    });

    const PALETTES = {
        royal_silver: {
            silver: '#C8D4E0',
            silverDark: '#8E9BA8',
            pouch: '#6A4226',
            cord: '#C9B28B',
            brass: '#D4A24C',
            seal: '#C93B4B',
            crestInk: '#EBF3FA',
            glow: '#8FD3F4'
        },
        tarnished_guild: {
            silver: '#B4BEC6',
            silverDark: '#737D87',
            pouch: '#4E3320',
            cord: '#B29B76',
            brass: '#B8893E',
            seal: '#9E323E',
            crestInk: '#DCE4EC',
            glow: '#FF9E2C'
        },
        moonlit_mint: {
            silver: '#D2E2F2',
            silverDark: '#849BB5',
            pouch: '#3A4660',
            cord: '#C8D0DC',
            brass: '#D8B66A',
            seal: '#2F6FD6',
            crestInk: '#F0F8FF',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[mintStyle] || PALETTES.royal_silver;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rCoin = 0.056 * S;
    const coinH = 0.0155 * S;
    const stack1Count = stackHeight;
    const stack2Count = Math.max(3, Math.round(stackHeight * 0.65));
    const stack3Count = Math.max(2, Math.round(stackHeight * 0.45));
    const stack4Count = 2;
    const rPouch = 0.082 * S;
    const pouchH = 0.185 * S;
    const pickupCenterY = Math.max(stack1Count * coinH, hasLeatherPouch ? pouchH * 0.72 : stack1Count * coinH) * 0.55;

    const L = strictLayout({
        S,
        rCoin,
        coinH,
        decalSize: rCoin * 1.46,
        stack1Count,
        stack2Count,
        stack3Count,
        stack4Count,
        rPouch,
        pouchH,
        rCord: 0.0075 * S,
        rBead: 0.012 * S,
        rSeal: 0.017 * S,
        pickupCenterY
    });

    const matSilver = makeMat('mat_silver_coin', 'metal_hardware', {
        color: pal.silver,
        roughness: 0.22,
        metalness: 0.56,
        hdrMetalness: 0.92,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset
    });
    const matSilverEdge = makeMat('mat_silver_edge', 'secondary_trim', {
        color: pal.silverDark,
        roughness: 0.34,
        metalness: 0.52,
        hdrMetalness: 0.84,
        microKind: 'metal'
    });
    const matPouch = makeMat('mat_pouch_leather', 'primary_surface', {
        color: pal.pouch,
        roughness: 0.76,
        metalness: 0.03,
        microKind: 'leather',
        aoMode: 'warm'
    });
    const matCord = makeMat('mat_pouch_cord', 'cloth_accent', {
        color: pal.cord,
        roughness: 0.84,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matSeal = makeMat('mat_wax_seal', 'emissive_core', {
        color: pal.seal,
        roughness: 0.16,
        metalness: 0.14,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 0.95 : 0.0,
        dayEmissive: '#000000',
        dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });
    const matTagPaper = makeMat('mat_tag_parchment', 'cloth_accent', {
        color: '#EFE3C8',
        roughness: 0.86,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });

    const matCoinCrest = makeCanvasDecal('mat_coin_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.clearRect(0, 0, w, h);

        ctx.strokeStyle = 'rgba(255,255,255,0.88)';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = 'rgba(255,255,255,0.82)';
        const dots = 16;
        for (let i = 0; i < dots; i++) {
            const a = (i / dots) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * rad * 0.84, cy + Math.sin(a) * rad * 0.84, w * 0.017, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 - Math.PI * 0.5;
            const r = i % 2 === 0 ? rad * 0.52 : rad * 0.24;
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = 'rgba(92,108,128,0.65)';
        ctx.lineWidth = w * 0.018;
        ctx.stroke();

        ctx.fillStyle = 'rgba(92,108,128,0.85)';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.13, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        tint: pal.crestInk,
        roughness: 0.24,
        metalness: 0.52,
        clipCircle: true,
        transparent: true,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 0.65 : 0.0,
        dayEmissive: '#000000',
        dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.65,
        nightUseAccent: true
    });

    const matTagDecal = makeCanvasDecal('mat_pouch_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = w * 0.04;
        ctx.strokeRect(w * 0.1, h * 0.1, w * 0.8, h * 0.8);
        ctx.fillStyle = '#4A2F1B';
        ctx.font = `bold ${Math.round(h * 0.24)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('100 AG', w * 0.5, h * 0.42, w * 0.72);
        ctx.font = `bold ${Math.round(h * 0.15)}px serif`;
        ctx.fillText('ROYAL MINT', w * 0.5, h * 0.70, w * 0.72);
    }, {
        size: 256,
        roughness: 0.85,
        metalness: 0.0,
        transparent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.mintStyle] || PALETTES.royal_silver;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_silver_coin) matByName.mat_silver_coin.color.set(p.silver);
        if (matByName.mat_silver_edge) matByName.mat_silver_edge.color.set(p.silverDark);
        if (matByName.mat_pouch_leather) matByName.mat_pouch_leather.color.set(p.pouch);
        if (matByName.mat_pouch_cord) matByName.mat_pouch_cord.color.set(p.cord);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_wax_seal) {
            matByName.mat_wax_seal.color.set(p.seal);
            setDayEmissive(matByName.mat_wax_seal, '#000000', 0.0);
            setNightEmissive(matByName.mat_wax_seal, g, 0.95);
        }
        if (matByName.mat_coin_crest_decal) {
            matByName.mat_coin_crest_decal.color.set(p.crestInk);
            setDayEmissive(matByName.mat_coin_crest_decal, '#000000', 0.0);
            setNightEmissive(matByName.mat_coin_crest_decal, g, 0.65);
        }
    });

    const coinGeoBase = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCoin * 0.78, 0],
        [L.rCoin * 0.84, L.coinH * 0.08],
        [L.rCoin * 0.95, 0],
        [L.rCoin, L.coinH * 0.24],
        [L.rCoin, L.coinH * 0.76],
        [L.rCoin * 0.95, L.coinH],
        [L.rCoin * 0.84, L.coinH * 0.92],
        [L.rCoin * 0.78, L.coinH],
        [0, L.coinH]
    ], 18));

    const coinGeoCentered = coinGeoBase.clone();
    coinGeoCentered.translate(0, -L.coinH * 0.5, 0);

    const buildCoinStack = (stackName, baseX, baseZ, count, isHero = false) => {
        let topMesh = null;
        for (let i = 0; i < count; i++) {
            const jitterX = i === 0 ? 0 : (rand() - 0.5) * 0.007 * S;
            const jitterZ = i === 0 ? 0 : (rand() - 0.5) * 0.007 * S;
            const useEdgeShade = i % 3 === 1 && i < count - 1;
            const mesh = makeMesh(`${stackName}_coin_${i + 1}`, coinGeoBase, useEdgeShade ? matSilverEdge : matSilver);
            mesh.position.set(baseX + jitterX, i * (L.coinH * 0.96), baseZ + jitterZ);
            mesh.rotation.y = rand() * Math.PI * 2;
            if (isHero && i === count - 1) markNamedPart(mesh);
            animGroup.add(mesh);
            topMesh = mesh;
        }
        if (topMesh) {
            mountSurfaceDecal(`${stackName}_top_crest`, topMesh, matCoinCrest, [L.decalSize, L.decalSize], {
                face: '+y',
                shape: 'circle',
                surfaceOffset: 0.003 * S,
                conformToSurface: 'auto'
            });
        }
        return topMesh;
    };

    buildCoinStack('stack_hero', 0.068 * S, 0.020 * S, L.stack1Count, true);
    buildCoinStack('stack_mid', -0.060 * S, 0.058 * S, L.stack2Count, false);
    buildCoinStack('stack_rear', 0.048 * S, -0.102 * S, L.stack3Count, false);
    buildCoinStack('stack_front', 0.022 * S, 0.156 * S, L.stack4Count, false);

    const leanPitch = Math.PI * 0.5 - 0.34;
    const leanYaw = 0.52;
    const leanDist = L.rCoin + L.coinH * 0.5 + L.rCoin * Math.cos(leanPitch) * 0.72;
    const leanCoin = markNamedPart(makeMesh('coin_hero_leaning', coinGeoCentered, matSilver));
    leanCoin.position.set(
        0.068 * S + Math.sin(leanYaw) * leanDist,
        L.rCoin * Math.sin(leanPitch) + L.coinH * 0.5 * Math.cos(leanPitch) - 0.002 * S,
        0.020 * S + Math.cos(leanYaw) * leanDist
    );
    leanCoin.rotation.order = 'YXZ';
    leanCoin.rotation.set(leanPitch, leanYaw, 0);
    animGroup.add(leanCoin);

    mountSurfaceDecal('coin_hero_leaning_crest_front', leanCoin, matCoinCrest, [L.decalSize, L.decalSize], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.003 * S,
        conformToSurface: 'auto'
    });
    mountSurfaceDecal('coin_hero_leaning_crest_back', leanCoin, matCoinCrest, [L.decalSize, L.decalSize], {
        face: '-y',
        shape: 'circle',
        surfaceOffset: 0.003 * S,
        conformToSurface: 'auto'
    });

    if (hasLeatherPouch) {
        const px = -0.102 * S;
        const pz = -0.092 * S;
        const pouchBodyGeo = makeLatheProfile([
            [0, 0],
            [L.rPouch * 0.62, 0],
            [L.rPouch * 0.96, L.pouchH * 0.20],
            [L.rPouch, L.pouchH * 0.42],
            [L.rPouch * 0.80, L.pouchH * 0.62],
            [L.rPouch * 0.46, L.pouchH * 0.76],
            [L.rPouch * 0.64, L.pouchH * 0.94],
            [L.rPouch * 0.58, L.pouchH],
            [L.rPouch * 0.40, L.pouchH * 0.80],
            [0, L.pouchH * 0.74]
        ], 18);
        const pouchMesh = markNamedPart(makeMesh('coin_leather_pouch', pouchBodyGeo, matPouch));
        pouchMesh.position.set(px, 0, pz);
        animGroup.add(pouchMesh);
        pouchBodyGeo.dispose();

        const cordY = L.pouchH * 0.75;
        const rNeck = L.rPouch * 0.50;
        const cordPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            cordPts.push([px + Math.cos(a) * rNeck, cordY + Math.sin(a * 2) * 0.003 * S, pz + Math.sin(a) * rNeck]);
        }
        const cordWrapGeo = makeTaperedTube(cordPts, L.rCord, 16, 6, { closed: true });
        animGroup.add(makeMesh('pouch_drawstring_wrap', cordWrapGeo, matCord));
        cordWrapGeo.dispose();

        const knotGeo = new THREE.SphereGeometry(L.rCord * 1.65, 8, 6);
        const knotMesh = makeMesh('pouch_drawstring_knot', knotGeo, matCord);
        knotMesh.position.set(px + rNeck * 0.72, cordY, pz + rNeck * 0.74);
        animGroup.add(knotMesh);
        knotGeo.dispose();

        const beadGeo = new THREE.SphereGeometry(L.rBead, 8, 6);
        for (const [idx, sx, sz] of [[1, 0.85, 0.92], [2, 0.52, 1.04]]) {
            const tailPts = [
                [px + rNeck * 0.72, cordY, pz + rNeck * 0.74],
                [px + L.rPouch * sx * 0.88, cordY - 0.028 * S, pz + L.rPouch * sz * 0.88],
                [px + L.rPouch * sx * 0.98, cordY - 0.062 * S, pz + L.rPouch * sz * 0.98]
            ];
            const tailGeo = makeTaperedTube(tailPts, [L.rCord * 0.85, L.rCord * 0.75], 8, 6);
            animGroup.add(makeMesh(`pouch_cord_tail_${idx}`, tailGeo, matCord));
            tailGeo.dispose();

            const bead = makeMesh(`pouch_cord_bead_${idx}`, beadGeo, matBrass);
            bead.position.set(tailPts[2][0], tailPts[2][1], tailPts[2][2]);
            animGroup.add(bead);
        }
        beadGeo.dispose();

        const eyeletGeo = new THREE.TorusGeometry(0.0085 * S, 0.0032 * S, 6, 10);
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const eyelet = makeMesh(`pouch_eyelet_${i + 1}`, eyeletGeo, matBrass);
            eyelet.position.set(px + Math.cos(a) * L.rPouch * 0.58, L.pouchH * 0.89, pz + Math.sin(a) * L.rPouch * 0.58);
            eyelet.rotation.y = -a + Math.PI * 0.5;
            animGroup.add(eyelet);
        }
        eyeletGeo.dispose();

        for (const [idx, ox, oz, rx, rz] of [
            [1, -0.012, 0.006, 0.42, -0.35],
            [2, 0.014, -0.008, -0.32, 0.48]
        ]) {
            const peekCoin = makeMesh(`pouch_peek_coin_${idx}`, coinGeoCentered, matSilver);
            peekCoin.position.set(px + ox * S, L.pouchH * 0.85, pz + oz * S);
            peekCoin.rotation.set(rx, idx * 1.1, rz);
            peekCoin.scale.setScalar(0.84);
            animGroup.add(peekCoin);
        }

        const tagW = 0.056 * S;
        const tagH = 0.044 * S;
        const tagD = 0.008 * S;
        const tagGeo = makeRoundedBox(tagW, tagH, tagD, 0.003 * S, 1, 2.3);
        const tagMesh = makeMesh('pouch_merchant_tag', tagGeo, matTagPaper);
        tagMesh.position.set(px + L.rPouch * 0.16, L.pouchH * 0.44, pz + L.rPouch * 0.99);
        tagMesh.rotation.set(-0.18, 0.18, -0.06);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('pouch_tag_label', tagMesh, matTagDecal, [tagW * 0.86, tagH * 0.82], {
            face: '+z',
            surfaceOffset: 0.0025 * S,
            conformToSurface: 'auto'
        });

        const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rSeal, 0],
            [L.rSeal * 0.92, 0.007 * S],
            [L.rSeal * 0.62, 0.009 * S],
            [0, 0.008 * S]
        ], 12));
        const sealMesh = makeMesh('pouch_wax_seal', sealGeo, matSeal);
        sealMesh.position.set(px + L.rPouch * 0.16 + tagW * 0.30, L.pouchH * 0.44 + tagH * 0.30, pz + L.rPouch * 1.03);
        sealMesh.rotation.set(Math.PI * 0.5 - 0.18, 0, -0.18);
        animGroup.add(sealMesh);
        sealGeo.dispose();
    }

    if (hasScatteredCoins) {
        const looseSpecs = [
            ['coin_scatter_fl', -0.155 * S, 0.140 * S, true],
            ['coin_scatter_fr', 0.158 * S, 0.138 * S, true],
            ['coin_scatter_r', 0.175 * S, -0.055 * S, false],
            ['coin_scatter_back', 0.005 * S, -0.215 * S, true],
            ['coin_scatter_l', -0.195 * S, 0.015 * S, false]
        ];
        for (const [name, cx, cz, addCrest] of looseSpecs) {
            const coin = makeMesh(name, coinGeoBase, matSilver);
            coin.position.set(cx, 0, cz);
            coin.rotation.y = rand() * Math.PI * 2;
            animGroup.add(coin);
            if (addCrest) {
                mountSurfaceDecal(`${name}_crest`, coin, matCoinCrest, [L.decalSize, L.decalSize], {
                    face: '+y',
                    shape: 'circle',
                    surfaceOffset: 0.003 * S,
                    conformToSurface: 'auto'
                });
            }
        }

        const tiltAngle = 0.25;
        const spilledCoin = makeMesh('coin_scatter_tilted', coinGeoCentered, matSilverEdge);
        spilledCoin.position.set(
            -0.155 * S + L.rCoin * 0.92,
            L.rCoin * Math.sin(tiltAngle) + L.coinH * 0.5 * Math.cos(tiltAngle) - 0.002 * S,
            0.140 * S + L.rCoin * 0.48
        );
        spilledCoin.rotation.set(tiltAngle * 0.55, 0.65, -tiltAngle * 0.85);
        animGroup.add(spilledCoin);
    }

    coinGeoBase.dispose();
    coinGeoCentered.dispose();

    addSocket('pickup_center', animGroup, [0, L.pickupCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_silver_coins_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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