// Asset: silver_pieces_of_eight | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Spanish Real de a Ocho silver coin hoard with hammered cob stacks, cut eight-bit wedges, and cinched leather pouch.
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'silver_pieces_of_eight',
    name: 'Silver Pieces of Eight',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'currency_loot'],
    sceneTags: ['silver', 'coins', 'pieces_of_eight', 'pirate', 'treasure', 'loot', 'pickup', 'pouch', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        patina: { type: 'select', group: 'style', default: 'mint_silver', options: ['mint_silver', 'sea_tarnished', 'cursed_moon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stackHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.6, max: 1.4, step: 0.2 },
        hasPouch: { type: 'boolean', group: 'structure', default: true },
        hasCutBits: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pirate Silver Hoard', values: { patina: 'mint_silver', accentColor: '', stackHeight: 1.0, hasPouch: true, hasCutBits: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Cob Stack', values: { patina: 'sea_tarnished', accentColor: '', stackHeight: 0.6, hasPouch: false, hasCutBits: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Captain Bounty Pile', values: { patina: 'mint_silver', accentColor: '#FF9E2C', stackHeight: 1.4, hasPouch: true, hasCutBits: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Cursed Moonlight Silver', values: { patina: 'cursed_moon', accentColor: '#00E5FF', stackHeight: 1.2, hasPouch: true, hasCutBits: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Loose Cut Bits', values: { patina: 'sea_tarnished', accentColor: '', stackHeight: 1.0, hasPouch: false, hasCutBits: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['pirate_treasure_chest', 'golden_doubloon_satchel', 'brass_navigator_compass', 'aged_treasure_map_scroll'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const patina = pick(options.patina, ['mint_silver', 'sea_tarnished', 'cursed_moon'], 'mint_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stackHeight = clamp(options.stackHeight, 0.6, 1.4, 1.0);
    const hasPouch = options.hasPouch !== undefined ? Boolean(options.hasPouch) : true;
    const hasCutBits = options.hasCutBits !== undefined ? Boolean(options.hasCutBits) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ patina, accentColor, stackHeight, hasPouch, hasCutBits, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: 'loot_pickup',
        sceneTags: meta.sceneTags, rarity: patina === 'cursed_moon' ? 'epic' : 'rare'
    });

    const PALETTES = {
        mint_silver: { silver: '#D4DCE6', tarnish: '#9AA6B4', brass: '#D4A24C', pouch: '#5A3A22', cord: '#B8986A', wax: '#B8293A', glint: '#7CE8FF' },
        sea_tarnished: { silver: '#B8C4CC', tarnish: '#7B8A94', brass: '#B68942', pouch: '#473629', cord: '#9E8762', wax: '#9E323B', glint: '#5CE0C4' },
        cursed_moon: { silver: '#C6D4E8', tarnish: '#7E8CA6', brass: '#C49A52', pouch: '#2E2B3E', cord: '#8C859E', wax: '#7A2858', glint: '#00E5FF' }
    };
    const pal = PALETTES[patina] || PALETTES.mint_silver;
    const glintHex = resolveHex(accentColor, pal.glint);

    const mainCount = Math.max(3, Math.round(5 * stackHeight));
    const leftCount = Math.max(2, Math.round(4 * stackHeight));
    const rightCount = Math.max(2, Math.round(3 * stackHeight));

    const L = strictLayout({
        S,
        rCoin: 0.056 * S,
        coinH: 0.015 * S,
        coinStepY: 0.0138 * S,
        rHero: 0.068 * S,
        heroThick: 0.014 * S,
        heroBevel: 0.0028 * S,
        mainCount,
        leftCount,
        rightCount,
        mainStackX: 0.015 * S,
        mainStackZ: 0.010 * S,
        leftStackX: -0.095 * S,
        leftStackZ: 0.058 * S,
        rightStackX: 0.118 * S,
        rightStackZ: -0.032 * S,
        rPouch: 0.098 * S,
        pouchH: 0.235 * S,
        pouchX: -0.088 * S,
        pouchZ: -0.092 * S,
        rGem: 0.022 * S,
        mainTopY: mainCount * 0.0138 * S + 0.015 * S,
        pickupCenterY: 0.12 * S
    });

    const matSilver = makeMat('mat_silver_coin', 'metal_hardware', {
        color: pal.silver, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matTarnish = makeMat('mat_silver_tarnish', 'secondary_trim', {
        color: pal.tarnish, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84,
        microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matPouch = makeMat('mat_pouch_leather', 'cloth_accent', {
        color: pal.pouch, roughness: 0.78, metalness: 0.02, microKind: 'leather', aoMode: 'warm'
    });
    const matCord = makeMat('mat_pouch_cord', 'wood_natural', {
        color: pal.cord, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
    });
    const matWax = makeMat('mat_wax_seal', 'primary_surface', {
        color: pal.wax, roughness: 0.34, metalness: 0.04, aoMode: 'warm'
    });
    const matGlint = makeMat('mat_treasure_glint', 'emissive_core', {
        color: glintHex, roughness: 0.12, metalness: 0.12,
        emissive: glintHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glintHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glintHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const drawCoinFace = (ctx, w, h, isObverse) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#C7D1DC';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#5F6C7A';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#6B7785';
        for (let i = 0; i < 20; i++) {
            const a = (i / 20) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * r * 0.76, cy + Math.sin(a) * r * 0.76, w * 0.016, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.strokeStyle = '#4B5663';
        ctx.fillStyle = '#4B5663';
        if (isObverse) {
            ctx.fillRect(cx - w * 0.17, cy - h * 0.16, w * 0.07, h * 0.30);
            ctx.fillRect(cx + w * 0.10, cy - h * 0.16, w * 0.07, h * 0.30);
            ctx.beginPath();
            ctx.moveTo(cx - w * 0.15, cy - h * 0.21);
            ctx.lineTo(cx - w * 0.07, cy - h * 0.29);
            ctx.lineTo(cx, cy - h * 0.22);
            ctx.lineTo(cx + w * 0.07, cy - h * 0.29);
            ctx.lineTo(cx + w * 0.15, cy - h * 0.21);
            ctx.closePath();
            ctx.fill();
            ctx.font = `bold ${Math.round(w * 0.21)}px Georgia, serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('VIII', cx, cy + h * 0.02, w * 0.42);
            ctx.font = `bold ${Math.round(w * 0.095)}px Georgia, serif`;
            ctx.fillText('PLUS ULTRA', cx, cy + h * 0.24, w * 0.56);
        } else {
            ctx.lineWidth = w * 0.055;
            ctx.beginPath();
            ctx.moveTo(cx, cy - h * 0.27);
            ctx.lineTo(cx, cy + h * 0.27);
            ctx.moveTo(cx - w * 0.27, cy);
            ctx.lineTo(cx + w * 0.27, cy);
            ctx.stroke();
            ctx.font = `bold ${Math.round(w * 0.15)}px Georgia, serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('8', cx - w * 0.13, cy - h * 0.13, w * 0.20);
            ctx.fillText('R', cx + w * 0.13, cy + h * 0.14, w * 0.20);
        }
    };

    const matDecalObverse = makeCanvasDecal('mat_coin_obverse', (ctx, w, h) => drawCoinFace(ctx, w, h, true), {
        size: 256, clipCircle: true, roughness: 0.28, metalness: 0.52, transparent: true
    });
    const matDecalReverse = makeCanvasDecal('mat_coin_reverse', (ctx, w, h) => drawCoinFace(ctx, w, h, false), {
        size: 256, clipCircle: true, roughness: 0.28, metalness: 0.52, transparent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.patina] || PALETTES.mint_silver;
        const g = rHex(applied.accentColor, p.glint);
        if (matByName.mat_silver_coin) matByName.mat_silver_coin.color.set(p.silver);
        if (matByName.mat_silver_tarnish) matByName.mat_silver_tarnish.color.set(p.tarnish);
        if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
        if (matByName.mat_pouch_leather) matByName.mat_pouch_leather.color.set(p.pouch);
        if (matByName.mat_pouch_cord) matByName.mat_pouch_cord.color.set(p.cord);
        if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.wax);
        if (matByName.mat_treasure_glint) {
            matByName.mat_treasure_glint.color.set(g);
            setDayEmissive(matByName.mat_treasure_glint, g, 0.22);
            setNightEmissive(matByName.mat_treasure_glint, g, 1.45);
        }
    });

    const coinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCoin * 0.90, 0],
        [L.rCoin, L.coinH * 0.28],
        [L.rCoin, L.coinH * 0.72],
        [L.rCoin * 0.90, L.coinH],
        [L.rCoin * 0.74, L.coinH],
        [L.rCoin * 0.70, L.coinH * 0.84],
        [0, L.coinH * 0.84]
    ], 11));

    const stackDefs = [
        { tag: 'main', count: L.mainCount, x: L.mainStackX, z: L.mainStackZ },
        { tag: 'left', count: L.leftCount, x: L.leftStackX, z: L.leftStackZ },
        { tag: 'right', count: L.rightCount, x: L.rightStackX, z: L.rightStackZ }
    ];

    for (const st of stackDefs) {
        for (let i = 0; i < st.count; i++) {
            const jx = i === 0 ? 0 : (rand() - 0.5) * 0.010 * S;
            const jz = i === 0 ? 0 : (rand() - 0.5) * 0.010 * S;
            const useTarnish = (i + st.count) % 3 === 0;
            const cMesh = makeMesh(`coin_${st.tag}_${i + 1}`, coinGeo, useTarnish ? matTarnish : matSilver);
            cMesh.position.set(st.x + jx, i * L.coinStepY, st.z + jz);
            cMesh.rotation.y = rand() * Math.PI * 2;
            animGroup.add(i === st.count - 1 ? markNamedPart(cMesh) : cMesh);
        }
    }

    const scatterCoins = [
        ['scatter_fl', -0.055 * S, 0.142 * S, matSilver],
        ['scatter_fr', 0.098 * S, 0.095 * S, matTarnish],
        ['scatter_br', 0.068 * S, -0.118 * S, matSilver],
        ['scatter_bl', -0.152 * S, -0.012 * S, matTarnish]
    ];
    for (const [name, sx, sz, mat] of scatterCoins) {
        const sc = makeMesh(`coin_${name}`, coinGeo, mat);
        sc.position.set(sx, 0, sz);
        sc.rotation.y = rand() * Math.PI * 2;
        animGroup.add(sc);
    }

    const leanDefs = [
        ['lean_front_r', L.mainStackX + L.rCoin * 0.92, L.coinH * 0.72, L.mainStackZ + L.rCoin * 0.68, 0.36, -0.62, matSilver],
        ['lean_back_r', L.rightStackX - L.rCoin * 0.35, L.coinH * 0.70, L.rightStackZ - L.rCoin * 0.98, -0.34, 0.40, matTarnish],
        ['accent_doubloon', L.mainStackX + L.rCoin * 0.98, L.coinH * 0.74, L.mainStackZ - L.rCoin * 0.56, -0.32, -0.85, matBrass]
    ];
    for (const [name, lx, ly, lz, rx, ry, mat] of leanDefs) {
        const lm = makeMesh(`coin_${name}`, coinGeo, mat);
        lm.position.set(lx, ly, lz);
        lm.rotation.set(rx, ry, 0);
        animGroup.add(name === 'accent_doubloon' ? markNamedPart(lm) : lm);
    }

    const cobPts = [];
    for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        const wobble = 1.0 + (i % 2 === 0 ? 0.03 : -0.025);
        cobPts.push([Math.cos(a) * L.rHero * wobble, Math.sin(a) * L.rHero * wobble]);
    }
    const heroCoinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cobPts, L.heroThick, L.heroBevel, {
        axis: 'z', cornerRadius: 0.006 * S, cornerSegments: 2, bevelSegments: 2
    }));
    const heroCoin = markNamedPart(makeMesh('hero_piece_of_eight', heroCoinGeo, matSilver));
    heroCoin.position.set(0.018 * S, L.rHero * 0.92, L.mainStackZ + L.rCoin + 0.034 * S);
    heroCoin.rotation.set(-0.26, 0.14, 0.04);
    animGroup.add(heroCoin);

    const decalDia = L.rHero * 1.62;
    mountSurfaceDecal('coin_decal_obverse', heroCoin, matDecalObverse, [decalDia, decalDia], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    mountSurfaceDecal('coin_decal_reverse', heroCoin, matDecalReverse, [decalDia, decalDia], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    heroCoinGeo.dispose();

    if (hasCutBits) {
        const makeWedgeGeo = (arcDeg) => {
            const pts = [[0, 0]];
            const steps = 5;
            const rad = (arcDeg * Math.PI) / 180;
            for (let i = 0; i <= steps; i++) {
                const a = (i / steps) * rad;
                pts.push([Math.cos(a) * L.rHero * 0.95, Math.sin(a) * L.rHero * 0.95]);
            }
            return bakeConvexEdgeHighlight(makeBeveledExtrude(pts, L.coinH * 0.85, 0.002 * S, {
                axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 1
            }));
        };
        const bitQuarterGeo = makeWedgeGeo(90);
        const bitEighthGeo = makeWedgeGeo(48);

        const bitSpecs = [
            ['silver_bit_quarter_1', bitQuarterGeo, -0.112 * S, 0.148 * S, 0.42, matSilver],
            ['silver_bit_eighth_2', bitEighthGeo, -0.025 * S, 0.172 * S, 1.38, matTarnish],
            ['silver_bit_eighth_3', bitEighthGeo, 0.136 * S, 0.036 * S, -0.95, matSilver]
        ];
        for (const [bName, bGeo, bx, bz, bry, bMat] of bitSpecs) {
            const bm = markNamedPart(makeMesh(bName, bGeo, bMat));
            bm.position.set(bx, L.coinH * 0.54, bz);
            bm.rotation.y = bry;
            animGroup.add(bm);
        }
        bitQuarterGeo.dispose();
        bitEighthGeo.dispose();

        const fanCoins = [
            ['coin_fan_1', 0.148 * S, 0.118 * S, matSilver],
            ['coin_fan_2', -0.158 * S, 0.092 * S, matSilver]
        ];
        for (const [fName, fx, fz, fMat] of fanCoins) {
            const fm = makeMesh(fName, coinGeo, fMat);
            fm.position.set(fx, 0, fz);
            fm.rotation.y = rand() * Math.PI * 2;
            animGroup.add(fm);
        }
    }

    if (hasPouch) {
        const pouchGroup = makeGroup('coin_pouch_assembly');
        pouchGroup.position.set(L.pouchX, 0, L.pouchZ);
        pouchGroup.rotation.y = 0.52;
        animGroup.add(pouchGroup);

        const pouchGeo = makeLatheProfile([
            [0, 0],
            [L.rPouch * 0.64, 0],
            [L.rPouch * 0.94, L.pouchH * 0.16],
            [L.rPouch * 1.02, L.pouchH * 0.38],
            [L.rPouch * 0.88, L.pouchH * 0.58],
            [L.rPouch * 0.44, L.pouchH * 0.76],
            [L.rPouch * 0.62, L.pouchH * 0.96],
            [L.rPouch * 0.54, L.pouchH],
            [L.rPouch * 0.36, L.pouchH * 0.74],
            [0, L.pouchH * 0.72]
        ], 18);
        pouchGroup.add(markNamedPart(makeMesh('pouch_leather_body', pouchGeo, matPouch)));
        pouchGeo.dispose();

        const moundGeo = makeLatheProfile([
            [0, L.pouchH * 0.70],
            [L.rPouch * 0.42, L.pouchH * 0.74],
            [L.rPouch * 0.34, L.pouchH * 0.88],
            [0, L.pouchH * 0.93]
        ], 12);
        pouchGroup.add(makeMesh('pouch_silver_fill', moundGeo, matTarnish));
        moundGeo.dispose();

        for (const [pi, px, py, pz, prx, prz] of [
            [1, 0.012, 0.86, 0.014, 0.35, -0.25],
            [2, -0.015, 0.89, -0.008, -0.28, 0.38],
            [3, 0.004, 0.84, -0.018, 0.42, 0.18]
        ]) {
            const pc = makeMesh(`pouch_peek_coin_${pi}`, coinGeo, pi === 2 ? matBrass : matSilver);
            pc.scale.setScalar(0.76);
            pc.position.set(px * S, L.pouchH * py, pz * S);
            pc.rotation.set(prx, rand() * Math.PI, prz);
            pouchGroup.add(pc);
        }

        const neckY = L.pouchH * 0.76;
        const rNeckCord = L.rPouch * 0.46;
        const cordPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            cordPts.push([Math.cos(a) * rNeckCord, neckY, Math.sin(a) * rNeckCord]);
        }
        const cordLoopGeo = makeTaperedTube(cordPts, 0.0075 * S, 16, 6, { closed: true });
        pouchGroup.add(markNamedPart(makeMesh('pouch_drawstring_loop', cordLoopGeo, matCord)));
        cordLoopGeo.dispose();

        const agletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.0075 * S, 0.003 * S], [0.0065 * S, 0.022 * S], [0, 0.024 * S]
        ], 8));
        for (const [ti, sx, sz] of [[1, -0.022, 0.068], [2, 0.026, 0.062]]) {
            const tailPts = [
                [0, neckY, rNeckCord],
                [sx * 0.6 * S, neckY - 0.036 * S, rNeckCord + sz * 0.55 * S],
                [sx * S, neckY - 0.072 * S, rNeckCord + sz * S]
            ];
            const tailGeo = makeTaperedTube(tailPts, [0.0065 * S, 0.0055 * S, 0.0045 * S], 8, 6);
            pouchGroup.add(makeMesh(`pouch_cord_tail_${ti}`, tailGeo, matCord));
            tailGeo.dispose();

            const aglet = makeMesh(`pouch_cord_aglet_${ti}`, agletGeo, matBrass);
            aglet.position.set(sx * S, neckY - 0.088 * S, rNeckCord + sz * S);
            pouchGroup.add(aglet);
        }
        agletGeo.dispose();

        const grommetGeo = new THREE.TorusGeometry(0.009 * S, 0.003 * S, 6, 10);
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const gr = makeMesh(`pouch_brass_grommet_${i + 1}`, grommetGeo, matBrass);
            gr.position.set(Math.cos(a) * L.rPouch * 0.50, L.pouchH * 0.85, Math.sin(a) * L.rPouch * 0.50);
            gr.rotation.y = -a + Math.PI * 0.5;
            pouchGroup.add(gr);
        }
        grommetGeo.dispose();

        const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.024 * S, 0.006 * S], [0.019 * S, 0.010 * S],
            [0.015 * S, 0.008 * S], [0, 0.008 * S]
        ], 12));
        const sealMesh = markNamedPart(makeMesh('pouch_wax_seal', sealGeo, matWax));
        sealMesh.position.set(L.rPouch * 0.72, L.pouchH * 0.44, L.rPouch * 0.72);
        sealMesh.rotation.set(Math.PI * 0.5, 0, -Math.PI * 0.25);
        pouchGroup.add(sealMesh);
        sealGeo.dispose();
    }

    coinGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [L.mainStackX, L.mainTopY + 0.048 * S, L.mainStackZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.9 }
    });
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    const gemMesh = markNamedPart(makeMesh('treasure_glint_gem', gemGeo, matGlint, false));
    gemMesh.scale.set(0.72, 1.28, 0.72);
    gemMesh.userData.allowFloat = true;
    corePivot.add(gemMesh);
    gemGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.pickupCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_pieces_of_eight_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}