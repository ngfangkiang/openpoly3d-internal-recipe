// Asset: silver_coins_prop | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi silver coin hoard with stamped heraldic mint faces, optional leather pouch & velvet counting tray.
// Compatible with OpenPoly3D V1.0 Micro-Kernel (handheld_showcase rig, glTF 2.0 / WebGPU safe).

export const meta = {
    id: 'silver_coins_prop',
    name: 'Silver Coins Prop',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'currency_loot'],
    sceneTags: ['silver', 'coins', 'currency', 'treasure', 'loot', 'pickup', 'pouch', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stackHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.65, max: 1.35, step: 0.1 },
        hasLeatherPouch: { type: 'boolean', group: 'structure', default: true },
        hasMerchantTray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Silver Hoard', values: { rarity: 'rare', accentColor: '', stackHeight: 1.0, hasLeatherPouch: true, hasMerchantTray: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Loose Coin Stacks', values: { rarity: 'common', accentColor: '', stackHeight: 0.65, hasLeatherPouch: false, hasMerchantTray: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Treasury Tray', values: { rarity: 'legendary', accentColor: '', stackHeight: 1.35, hasLeatherPouch: true, hasMerchantTray: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Moonlit Mint Seal', values: { rarity: 'epic', accentColor: '#00E5FF', stackHeight: 1.05, hasLeatherPouch: true, hasMerchantTray: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Spilled Pouch Loot', values: { rarity: 'epic', accentColor: '#FF9E2C', stackHeight: 1.15, hasLeatherPouch: true, hasMerchantTray: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['gold_bars_stack', 'merchant_balance_scale', 'stylized_treasure_chest', 'emerald_gem_pouch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeRecessedPanel,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, inferPropVfxRoleProfile,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stackHeight = clamp(options.stackHeight, 0.65, 1.35, 1.0);
    const hasLeatherPouch = options.hasLeatherPouch !== undefined ? Boolean(options.hasLeatherPouch) : true;
    const hasMerchantTray = options.hasMerchantTray !== undefined ? Boolean(options.hasMerchantTray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, stackHeight, hasLeatherPouch, hasMerchantTray, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        common: { silver: '#B8C4D0', silverDark: '#8E9AA8', brass: '#C89B4B', wood: '#7E5430', leather: '#5A3A22', velvet: '#3B5875', gem: '#68C5F8' },
        rare: { silver: '#CBD6E2', silverDark: '#96A4B5', brass: '#D4A24C', wood: '#6E4726', leather: '#52341E', velvet: '#274C8F', gem: '#00E5FF' },
        epic: { silver: '#D4DCE8', silverDark: '#9BA3BA', brass: '#DEB054', wood: '#5B3A24', leather: '#472B24', velvet: '#5C2E7E', gem: '#B46BFF' },
        legendary: { silver: '#E4ECF5', silverDark: '#A8B5C6', brass: '#E6B84C', wood: '#4D301C', leather: '#3F2519', velvet: '#8E2336', gem: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const gemHex = resolveHex(accentColor, pal.gem);

    const nHero = Math.max(4, Math.round(8 * stackHeight));
    const nMid = Math.max(3, Math.round(5 * stackHeight));
    const nLow = Math.max(2, Math.round(4 * stackHeight));
    const nBack = Math.max(2, Math.round(3 * stackHeight));

    const trayH = 0.042 * S;
    const trayRecess = 0.024 * S;
    const baseY = hasMerchantTray ? (trayH - trayRecess + 0.006 * S) : 0;

    const L = strictLayout({
        S,
        rCoin: 0.044 * S,
        rCoinSmall: 0.036 * S,
        coinH: 0.013 * S,
        coinSmallH: 0.011 * S,
        trayW: 0.44 * S,
        trayD: 0.36 * S,
        trayH,
        trayBorder: 0.026 * S,
        trayRecess,
        baseY,
        rPouch: 0.070 * S,
        pouchH: 0.135 * S,
        rGem: 0.015 * S,
        nHero, nMid, nLow, nBack,
        pickupCenterY: baseY + Math.max(0.08 * S, nHero * 0.013 * S * 0.6)
    });

    const matSilver = makeMat('mat_silver_coin', 'metal_hardware', {
        color: pal.silver, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        aoMode: 'cool', aoBottom: 0.72, aoTop: 1.0, weathering: roleProfile.weatheringPreset
    });
    const matSilverAged = makeMat('mat_silver_aged', 'secondary_trim', {
        color: pal.silverDark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84,
        aoMode: 'cool', aoBottom: 0.68, aoTop: 0.98
    });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        aoMode: 'warm', aoBottom: 0.74, aoTop: 1.0
    });
    const matWood = makeMat('mat_tray_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        microKind: 'wood', aoMode: 'warm', aoBottom: 0.68, aoTop: 0.98
    });
    const matVelvet = makeMat('mat_tray_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0,
        microKind: 'cloth_fold', aoMode: 'warm', aoBottom: 0.66, aoTop: 0.96
    });
    const matLeather = makeMat('mat_pouch_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.78, metalness: 0.02,
        microKind: 'leather', aoMode: 'warm', aoBottom: 0.66, aoTop: 0.98
    });
    const matCord = makeMat('mat_pouch_cord', 'cloth_accent', {
        color: '#D8C296', roughness: 0.86, metalness: 0.0,
        microKind: 'woven_basket', aoMode: 'warm'
    });
    const matMintGem = makeMat('mat_mint_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.18,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCoinDecal = makeCanvasDecal('mat_coin_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6A7788';
        ctx.lineWidth = w * 0.036;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#E8F0F8';
        ctx.lineWidth = w * 0.018;
        ctx.setLineDash([w * 0.035, w * 0.025]);
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#E6EEF7';
        ctx.strokeStyle = '#5D6A7B';
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4 - Math.PI * 0.5;
            const rad = i % 2 === 0 ? r * 0.54 : r * 0.24;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#536070';
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Ag', cx, cy + h * 0.01, w * 0.36);
    }, {
        size: 256, clipCircle: true, roughness: 0.26, metalness: 0.50,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: gemHex, nightEmissiveIntensity: nightMode ? 0.55 : 0.0, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_tray_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3A2816';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E2B85C';
        ctx.lineWidth = Math.max(4, h * 0.09);
        ctx.strokeRect(w * 0.05, h * 0.10, w * 0.90, h * 0.80);
        ctx.fillStyle = '#F6DF9C';
        ctx.font = `bold ${Math.round(h * 0.42)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SILVER MINT', w * 0.5, h * 0.52, w * 0.80);
    }, {
        width: 256, height: 96, transparent: false, roughness: 0.32, metalness: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_silver_coin) matByName.mat_silver_coin.color.set(p.silver);
        if (matByName.mat_silver_aged) matByName.mat_silver_aged.color.set(p.silverDark);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
        if (matByName.mat_tray_velvet) matByName.mat_tray_velvet.color.set(p.velvet);
        if (matByName.mat_pouch_leather) matByName.mat_pouch_leather.color.set(p.leather);
        if (matByName.mat_mint_gem) {
            matByName.mat_mint_gem.color.set(g);
            setDayEmissive(matByName.mat_mint_gem, g, 0.22);
            setNightEmissive(matByName.mat_mint_gem, g, 1.45);
        }
        if (matByName.mat_coin_crest_decal) {
            setDayEmissive(matByName.mat_coin_crest_decal, '#000000', 0.0);
            setNightEmissive(matByName.mat_coin_crest_decal, g, 0.55);
        }
    });

    const coinSeg = lodSeg(16, 10);
    const makeCoinGeo = (r, h) => bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [r * 0.88, 0],
        [r, h * 0.16],
        [r, h * 0.84],
        [r * 0.88, h],
        [r * 0.74, h],
        [r * 0.70, h * 0.86],
        [0, h * 0.86]
    ], coinSeg));

    const heroCoinGeo = makeCoinGeo(L.rCoin, L.coinH);
    const smallCoinGeo = makeCoinGeo(L.rCoinSmall, L.coinSmallH);

    // 1. Optional Merchant Velvet Counting Tray
    if (hasMerchantTray) {
        const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayBorder, L.trayRecess, 0.005 * S, { upAxis: '+y' });
        const trayMesh = makeMesh('merchant_tray_frame', trayGeo, matWood);
        trayMesh.position.set(0, L.trayH * 0.5, 0);
        animGroup.add(markNamedPart(trayMesh));
        trayGeo.dispose();

        const innerW = L.trayW - L.trayBorder * 2 - 0.008 * S;
        const innerD = L.trayD - L.trayBorder * 2 - 0.008 * S;
        const linerGeo = makeRoundedBox(innerW, 0.008 * S, innerD, 0.003 * S, 1, 2.2);
        const linerMesh = makeMesh('merchant_tray_velvet_liner', linerGeo, matVelvet);
        linerMesh.position.set(0, L.trayH - L.trayRecess + 0.002 * S, 0);
        animGroup.add(markNamedPart(linerMesh));
        linerGeo.dispose();

        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.trayH + 0.004 * S, 0.042 * S, 0.006 * S, 1, 2.3));
        const corners = [
            [-1, -1, 'bl'], [1, -1, 'br'], [-1, 1, 'fl'], [1, 1, 'fr']
        ];
        for (const [sx, sz, tag] of corners) {
            const br = makeMesh(`tray_corner_bracket_${tag}`, bracketGeo, matBrass);
            br.position.set(sx * (L.trayW * 0.5 - 0.016 * S), L.trayH * 0.5 + 0.001 * S, sz * (L.trayD * 0.5 - 0.016 * S));
            animGroup.add(br);
        }
        bracketGeo.dispose();

        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.024 * S, 0.008 * S, 0.003 * S, 1, 2.4));
        const plaqueMesh = makeMesh('tray_front_nameplate', plaqueGeo, matBrass);
        plaqueMesh.position.set(0, L.trayH * 0.5, L.trayD * 0.5 + 0.002 * S);
        animGroup.add(markNamedPart(plaqueMesh));
        plaqueGeo.dispose();

        mountSurfaceDecal('tray_plaque_label', plaqueMesh, matPlaqueDecal, [0.084 * S, 0.018 * S], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045
        });
    }

    // 2. Four Staggered Silver Coin Stacks (Zero-Overlap Verified Footprint)
    const stacks = [
        { name: 'coin_stack_hero', x: 0.042 * S, z: -0.028 * S, count: L.nHero, geo: heroCoinGeo, r: L.rCoin, h: L.coinH, addDecal: true },
        { name: 'coin_stack_right', x: 0.126 * S, z: 0.036 * S, count: L.nMid, geo: heroCoinGeo, r: L.rCoin, h: L.coinH, addDecal: true },
        { name: 'coin_stack_front_l', x: -0.048 * S, z: 0.072 * S, count: L.nLow, geo: heroCoinGeo, r: L.rCoin, h: L.coinH, addDecal: false },
        { name: 'coin_stack_back_r', x: 0.124 * S, z: -0.086 * S, count: L.nBack, geo: heroCoinGeo, r: L.rCoin, h: L.coinH, addDecal: true }
    ];

    let heroTopY = L.baseY;
    for (const st of stacks) {
        let topMesh = null;
        for (let i = 0; i < st.count; i++) {
            const jx = i === 0 ? 0 : (rand() - 0.5) * 0.005 * S;
            const jz = i === 0 ? 0 : (rand() - 0.5) * 0.005 * S;
            const coinMat = (i % 3 === 1) ? matSilverAged : matSilver;
            const coin = makeMesh(`${st.name}_${i + 1}`, st.geo, coinMat);
            const yPos = L.baseY + i * (st.h - 0.0012 * S) - 0.001 * S;
            coin.position.set(st.x + jx, yPos, st.z + jz);
            coin.rotation.y = rand() * Math.PI * 2;
            animGroup.add(i === st.count - 1 ? markNamedPart(coin) : coin);
            topMesh = coin;
            if (st.name === 'coin_stack_hero' && i === st.count - 1) {
                heroTopY = yPos + st.h;
            }
        }
        if (st.addDecal && topMesh) {
            const dSize = st.r * 1.48;
            mountSurfaceDecal(`${st.name}_top_crest`, topMesh, matCoinDecal, [dSize, dSize], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0045
            });
        }
    }

    // 3. Spilled Flat & Leaning Silver Coins (Floor-Seated, Zero-Floating)
    const spilledFlat = [
        { name: 'coin_spilled_front', x: 0.044 * S, z: 0.100 * S, geo: smallCoinGeo, r: L.rCoinSmall, mat: matSilver, decal: true },
        { name: 'coin_spilled_left', x: -0.132 * S, z: 0.068 * S, geo: smallCoinGeo, r: L.rCoinSmall, mat: matSilverAged, decal: false },
        { name: 'coin_spilled_back', x: 0.022 * S, z: -0.108 * S, geo: smallCoinGeo, r: L.rCoinSmall, mat: matSilver, decal: false }
    ];
    for (const sp of spilledFlat) {
        const cm = makeMesh(sp.name, sp.geo, sp.mat);
        cm.position.set(sp.x, L.baseY - 0.001 * S, sp.z);
        cm.rotation.y = rand() * Math.PI * 2;
        animGroup.add(markNamedPart(cm));
        if (sp.decal) {
            const dSize = sp.r * 1.46;
            mountSurfaceDecal(`${sp.name}_crest`, cm, matCoinDecal, [dSize, dSize], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0045
            });
        }
    }

    const leanTilt = 1.04;
    const leanCoinFront = makeMesh('coin_leaning_hero_front', smallCoinGeo, matSilver);
    leanCoinFront.rotation.set(leanTilt, 0.16, 0);
    leanCoinFront.position.set(
        0.046 * S,
        L.baseY + L.rCoinSmall * Math.sin(leanTilt) - 0.002 * S,
        -0.028 * S + L.rCoin + L.rCoinSmall * Math.cos(leanTilt) - 0.006 * S
    );
    animGroup.add(markNamedPart(leanCoinFront));

    const leanCoinSide = makeMesh('coin_leaning_front_l', smallCoinGeo, matSilverAged);
    leanCoinSide.rotation.set(0.96, -0.55, 0);
    leanCoinSide.position.set(
        -0.048 * S - L.rCoin * 0.52 - L.rCoinSmall * 0.42,
        L.baseY + L.rCoinSmall * Math.sin(0.96) - 0.002 * S,
        0.072 * S + L.rCoin * 0.72 + L.rCoinSmall * 0.24
    );
    animGroup.add(markNamedPart(leanCoinSide));

    // 4. Optional Cinched Leather Coin Pouch (Macro Asymmetric Focal Mass)
    if (hasLeatherPouch) {
        const px = -0.095 * S;
        const pz = -0.052 * S;
        const pSeg = lodSeg(16, 10);
        const pouchGeo = makeLatheProfile([
            [0, 0],
            [L.rPouch * 0.66, 0],
            [L.rPouch * 0.98, L.pouchH * 0.26],
            [L.rPouch * 0.96, L.pouchH * 0.52],
            [L.rPouch * 0.52, L.pouchH * 0.76],
            [L.rPouch * 0.44, L.pouchH * 0.84],
            [L.rPouch * 0.68, L.pouchH],
            [L.rPouch * 0.56, L.pouchH],
            [L.rPouch * 0.36, L.pouchH * 0.82],
            [0, L.pouchH * 0.76]
        ], pSeg);
        const pouchMesh = makeMesh('leather_coin_pouch', pouchGeo, matLeather);
        pouchMesh.position.set(px, L.baseY - 0.002 * S, pz);
        animGroup.add(markNamedPart(pouchMesh));
        pouchGeo.dispose();

        const cinchY = L.baseY + L.pouchH * 0.79;
        const cinchR = L.rPouch * 0.47;
        const cordPts = [];
        for (let k = 0; k <= 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            cordPts.push([px + Math.cos(a) * cinchR, cinchY, pz + Math.sin(a) * cinchR]);
        }
        const cordRingGeo = makeTaperedTube(cordPts, 0.007 * S, 16, 6, { closed: true });
        animGroup.add(markNamedPart(makeMesh('pouch_drawstring_cinch', cordRingGeo, matCord)));
        cordRingGeo.dispose();

        const tailPtsL = [
            [px + cinchR * 0.25, cinchY, pz + cinchR * 0.94],
            [px + cinchR * 0.55, cinchY - 0.024 * S, pz + cinchR * 1.18],
            [px + cinchR * 0.72, cinchY - 0.052 * S, pz + cinchR * 1.05]
        ];
        const tailPtsR = [
            [px - cinchR * 0.20, cinchY, pz + cinchR * 0.96],
            [px - cinchR * 0.48, cinchY - 0.028 * S, pz + cinchR * 1.16],
            [px - cinchR * 0.62, cinchY - 0.058 * S, pz + cinchR * 1.02]
        ];
        const tailLGeo = makeTaperedTube(tailPtsL, [0.006 * S, 0.005 * S], 8, 6);
        const tailRGeo = makeTaperedTube(tailPtsR, [0.006 * S, 0.005 * S], 8, 6);
        animGroup.add(makeMesh('pouch_cord_tail_l', tailLGeo, matCord));
        animGroup.add(makeMesh('pouch_cord_tail_r', tailRGeo, matCord));
        tailLGeo.dispose();
        tailRGeo.dispose();

        const beadGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
        const beadL = makeMesh('pouch_cord_aglet_l', beadGeo, matBrass);
        beadL.position.set(...tailPtsL[2]);
        const beadR = makeMesh('pouch_cord_aglet_r', beadGeo, matBrass);
        beadR.position.set(...tailPtsR[2]);
        animGroup.add(beadL, beadR);
        beadGeo.dispose();

        const peekCoin1 = makeMesh('pouch_mouth_coin_1', smallCoinGeo, matSilver);
        peekCoin1.position.set(px + 0.008 * S, L.baseY + L.pouchH * 0.88, pz + 0.006 * S);
        peekCoin1.rotation.set(0.32, 0.45, -0.22);
        animGroup.add(markNamedPart(peekCoin1));

        const peekCoin2 = makeMesh('pouch_mouth_coin_2', smallCoinGeo, matSilverAged);
        peekCoin2.position.set(px - 0.010 * S, L.baseY + L.pouchH * 0.85, pz - 0.004 * S);
        peekCoin2.rotation.set(-0.28, 1.15, 0.26);
        animGroup.add(peekCoin2);
    }

    // 5. Royal Mint Seal Medallion & Energy Core Pivot (Localized Night Accent <= 10%)
    const sealX = 0.042 * S;
    const sealZ = -0.028 * S;
    const sealBaseY = heroTopY - 0.001 * S;

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rGem * 1.48, 0],
        [L.rGem * 1.56, 0.008 * S],
        [L.rGem * 1.24, 0.012 * S],
        [L.rGem * 0.96, 0.006 * S],
        [0, 0.006 * S]
    ], 12));
    const bezelMesh = makeMesh('mint_seal_bezel', bezelGeo, matBrass);
    bezelMesh.position.set(sealX, sealBaseY, sealZ);
    animGroup.add(markNamedPart(bezelMesh));
    bezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [sealX, sealBaseY + 0.014 * S, sealZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y' }
    });
    const gemRawGeo = new THREE.OctahedronGeometry(L.rGem, 0);
    gemRawGeo.scale(1.0, 0.72, 1.0);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRawGeo));
    const gemMesh = makeMesh('mint_seal_core_gem', gemGeo, matMintGem, false);
    corePivot.add(markNamedPart(gemMesh));
    gemGeo.dispose();

    heroCoinGeo.dispose();
    smallCoinGeo.dispose();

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