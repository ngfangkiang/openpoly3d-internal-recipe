// Asset: dungeon_coin_heap | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'dungeon_coin_heap',
    name: 'Dungeon Coin Heap',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'treasure_hoard'],
    sceneTags: ['dungeon', 'coin', 'heap', 'treasure', 'gold', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        metalTheme: { type: 'select', group: 'style', default: 'royal_gold', options: ['royal_gold', 'silver_hoard', 'cursed_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        heapHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        hasCrownAndGems: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Gold Hoard', values: { metalTheme: 'royal_gold', accentColor: '', heapHeight: 1.0, hasCrownAndGems: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Silver Pile', values: { metalTheme: 'silver_hoard', accentColor: '', heapHeight: 0.75, hasCrownAndGems: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Dragon Vault Mound', values: { metalTheme: 'royal_gold', accentColor: '#FF3B6B', heapHeight: 1.35, hasCrownAndGems: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Cursed Arcane Hoard', values: { metalTheme: 'cursed_bronze', accentColor: '#00E5FF', heapHeight: 1.05, hasCrownAndGems: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Pure Bullion Stack', values: { metalTheme: 'silver_hoard', accentColor: '#A371F7', heapHeight: 1.15, hasCrownAndGems: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_elixir_flask', 'stylized_treasure_chest', 'dungeon_iron_brazier', 'dungeon_key_ring'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeSmoothBlob,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const metalTheme = pick(options.metalTheme, ['royal_gold', 'silver_hoard', 'cursed_bronze'], 'royal_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const heapHeight = clamp(options.heapHeight, 0.75, 1.35, 1.0);
    const hasCrownAndGems = options.hasCrownAndGems !== undefined ? Boolean(options.hasCrownAndGems) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ metalTheme, accentColor, heapHeight, hasCrownAndGems, nightMode, scale: S });

    const rarityMap = { royal_gold: 'legendary', silver_hoard: 'epic', cursed_bronze: 'rare' };
    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: rarityMap[metalTheme] || 'legendary'
    });

    const PALETTES = {
        royal_gold: { coin: '#E0AE38', trim: '#B87B24', relic: '#D4A24C', stone: '#646C78', leather: '#5A3A22', gem: '#FF3B6B' },
        silver_hoard: { coin: '#C8D3DF', trim: '#8E9BAA', relic: '#D4A24C', stone: '#58606B', leather: '#4D3628', gem: '#2F81F7' },
        cursed_bronze: { coin: '#B87A42', trim: '#7A4E2A', relic: '#5C6570', stone: '#4B525C', leather: '#3F2D22', gem: '#00E5FF' }
    };
    const pal = PALETTES[metalTheme] || PALETTES.royal_gold;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        baseH: 0.032 * S,
        rBase: 0.275 * S,
        rMound: 0.225 * S,
        moundH: 0.215 * heapHeight * S,
        rCoin: 0.026 * S,
        coinThick: 0.008 * S,
        rStack: 0.028 * S,
        ingotW: 0.056 * S,
        ingotH: 0.026 * S,
        ingotD: 0.108 * S,
        rGem: 0.036 * S
    });

    const matStone = makeMat('mat_dungeon_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matCoin = makeMat('mat_coin_gold', 'primary_surface', {
        color: pal.coin, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matTrim = makeMat('mat_coin_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matRelic = makeMat('mat_relic_metal', 'metal_hardware', {
        color: pal.relic, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matLeather = makeMat('mat_pouch_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matGem = makeMat('mat_gem_core', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.18,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCoinDecal = makeCanvasDecal('mat_coin_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#C99224';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFF0B8';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF0B8';
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.44, cy + r * 0.28);
        ctx.lineTo(cx - r * 0.50, cy - r * 0.16);
        ctx.lineTo(cx - r * 0.20, cy + r * 0.02);
        ctx.lineTo(cx, cy - r * 0.34);
        ctx.lineTo(cx + r * 0.20, cy + r * 0.02);
        ctx.lineTo(cx + r * 0.50, cy - r * 0.16);
        ctx.lineTo(cx + r * 0.44, cy + r * 0.28);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.48 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.metalTheme] || PALETTES.royal_gold;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_coin_gold) matByName.mat_coin_gold.color.set(p.coin);
        if (matByName.mat_coin_trim) matByName.mat_coin_trim.color.set(p.trim);
        if (matByName.mat_relic_metal) matByName.mat_relic_metal.color.set(p.relic);
        if (matByName.mat_dungeon_stone) matByName.mat_dungeon_stone.color.set(p.stone);
        if (matByName.mat_pouch_leather) matByName.mat_pouch_leather.color.set(p.leather);
        if (matByName.mat_gem_core) {
            matByName.mat_gem_core.color.set(g);
            setDayEmissive(matByName.mat_gem_core, g, 0.28);
            setNightEmissive(matByName.mat_gem_core, g, 1.45);
        }
    });

    const evalMoundY = (x, z) => {
        const dist = Math.hypot(x, z);
        const u = Math.max(0, Math.min(1, dist / L.rMound));
        const profile = Math.pow(Math.cos(u * Math.PI * 0.5), 1.35);
        return L.baseH + L.moundH * profile;
    };

    const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBase * 0.96, 0], [L.rBase, L.baseH * 0.42],
        [L.rBase * 0.95, L.baseH * 0.92], [L.rBase * 0.88, L.baseH], [0, L.baseH]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('heap_flagstone_base', baseGeo, matStone)));
    baseGeo.dispose();

    const moundPts = [[0, L.baseH * 0.55], [L.rMound * 1.02, L.baseH * 0.72]];
    for (let i = 0; i <= 7; i++) {
        const t = i / 7;
        const r = L.rMound * (1 - t);
        const y = L.baseH + L.moundH * Math.pow(Math.cos((1 - t) * Math.PI * 0.5), 1.35);
        moundPts.push([r, y]);
    }
    const moundGeo = bakeConvexEdgeHighlight(makeLatheProfile(moundPts, 20));
    animGroup.add(markNamedPart(makeMesh('heap_mound_core', moundGeo, matCoin)));
    moundGeo.dispose();

    const lobeSpec = [
        ['heap_shoulder_lobe_l', 0.088 * S, 0.025 * S, 0.115 * S, 0.62, matTrim],
        ['heap_shoulder_lobe_r', -0.075 * S, -0.068 * S, 0.105 * S, 0.58, matCoin]
    ];
    for (const [name, lx, lz, rLobe, sy, mat] of lobeSpec) {
        const lobeGeo = makeSmoothBlob(rLobe, { wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.4, scaleX: 1.15, scaleY: sy * heapHeight, scaleZ: 1.08, seed: Math.round((lx + 1) * 100) });
        const lobeMesh = makeMesh(name, lobeGeo, mat);
        lobeMesh.position.set(lx, L.baseH + rLobe * sy * 0.42, lz);
        animGroup.add(lobeMesh);
        lobeGeo.dispose();
    }

    const buildStackGeo = (layers) => {
        const pts = [[0, 0]];
        const stepH = L.coinThick * 0.92;
        for (let i = 0; i < layers; i++) {
            const y0 = i * stepH;
            const y1 = (i + 1) * stepH;
            const jitter = (i % 2 === 0 ? 1.0 : 0.94);
            pts.push([L.rStack * jitter, y0 + stepH * 0.12]);
            pts.push([L.rStack * jitter, y1 - stepH * 0.12]);
            pts.push([L.rStack * 0.88, y1]);
        }
        pts.push([0, layers * stepH]);
        return bakeConvexEdgeHighlight(makeLatheProfile(pts, 12));
    };

    const stacks = [
        { x: 0.148 * S, z: 0.085 * S, layers: 7, mat: matCoin },
        { x: 0.188 * S, z: 0.025 * S, layers: 5, mat: matTrim },
        { x: -0.155 * S, z: 0.095 * S, layers: 6, mat: matCoin },
        { x: -0.115 * S, z: -0.135 * S, layers: 8, mat: matTrim },
        { x: 0.125 * S, z: -0.128 * S, layers: 6, mat: matCoin },
        { x: 0.012 * S, z: -0.175 * S, layers: 5, mat: matTrim }
    ];
    stacks.forEach((st, idx) => {
        const sGeo = buildStackGeo(st.layers);
        const sMesh = makeMesh(`coin_stack_${idx + 1}`, sGeo, st.mat);
        sMesh.position.set(st.x, L.baseH - 0.008 * S, st.z);
        sMesh.rotation.set((rand() - 0.5) * 0.09, rand() * Math.PI * 2, (rand() - 0.5) * 0.09);
        animGroup.add(idx < 2 ? markNamedPart(sMesh) : sMesh);
        sGeo.dispose();
    });

    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ingotW, L.ingotH, L.ingotD, 0.005 * S, { segments: 2, smoothness: 2.3, taper: 0.76, taperAnchor: 'bottom' }));
    const ingots = [
        { x: -0.112 * S, z: 0.062 * S, ry: 0.55, rx: 0.24, rz: -0.16, mat: matTrim },
        { x: 0.095 * S, z: -0.072 * S, ry: -0.78, rx: -0.26, rz: 0.18, mat: matCoin },
        { x: -0.032 * S, z: -0.095 * S, ry: 1.18, rx: -0.32, rz: -0.10, mat: matTrim }
    ];
    ingots.forEach((ig, idx) => {
        const m = makeMesh(`gold_ingot_${idx + 1}`, ingotGeo, ig.mat);
        const surfY = evalMoundY(ig.x, ig.z);
        m.position.set(ig.x, surfY - L.ingotH * 0.28, ig.z);
        m.rotation.set(ig.rx, ig.ry, ig.rz);
        animGroup.add(idx === 0 ? markNamedPart(m) : m);
    });
    ingotGeo.dispose();

    const coinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rCoin * 0.94, 0], [L.rCoin, L.coinThick * 0.25], [L.rCoin, L.coinThick * 0.78],
        [L.rCoin * 0.86, L.coinThick], [L.rCoin * 0.72, L.coinThick * 0.74], [0, L.coinThick * 0.74]
    ], 12));

    const scatteredCoins = [
        [0.055, 0.165, 0.28, 0.12, 0], [-0.065, 0.155, 0.34, -0.18, 1],
        [0.128, 0.132, 0.18, 0.26, 0], [-0.145, 0.020, 0.08, -0.35, 1],
        [0.142, -0.048, -0.14, 0.36, 0], [0.068, 0.092, 0.42, 0.24, 1],
        [-0.078, 0.085, 0.38, -0.32, 0], [0.015, 0.118, 0.48, 0.06, 0],
        [-0.052, -0.145, -0.32, -0.16, 1], [0.082, -0.148, -0.28, 0.22, 0],
        [0.048, 0.032, 0.24, 0.30, 1], [-0.048, 0.028, 0.26, -0.28, 0],
        [0.215, 0.088, 0.0, 0.0, 0], [-0.210, 0.112, 0.0, 0.0, 1]
    ];
    scatteredCoins.forEach(([cx, cz, tiltX, tiltZ, useTrim], idx) => {
        const wx = cx * S, wz = cz * S;
        const onFlat = Math.hypot(wx, wz) > L.rMound * 0.95;
        const wy = onFlat ? (L.baseH - 0.001 * S) : (evalMoundY(wx, wz) - L.coinThick * 0.32);
        const cMesh = makeMesh(`hero_coin_${idx + 1}`, coinGeo, useTrim ? matTrim : matCoin);
        cMesh.position.set(wx, wy, wz);
        cMesh.rotation.set(tiltX, rand() * Math.PI * 2, tiltZ);
        animGroup.add(cMesh);
    });
    coinGeo.dispose();

    const rMedallion = L.rCoin * 1.48;
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [rMedallion * 0.95, 0], [rMedallion, L.coinThick * 0.35],
        [rMedallion, L.coinThick * 1.15], [rMedallion * 0.92, L.coinThick * 1.35], [0, L.coinThick * 1.35]
    ], 16));
    const medMesh = markNamedPart(makeMesh('hero_coin_medallion', medGeo, matCoin));
    medMesh.position.set(0.012 * S, L.baseH - 0.001 * S, 0.218 * S);
    animGroup.add(medMesh);
    medGeo.dispose();

    const medDecal = mountSurfaceDecal('hero_coin_emblem_decal', medMesh, matCoinDecal, [rMedallion * 1.62, rMedallion * 1.62], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    if (medDecal) markNamedPart(medDecal);

    const coreY = L.baseH + L.moundH - 0.014 * S;
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    });

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rGem * 0.65, L.rGem * 0.38], [L.rGem, L.rGem * 1.05],
        [L.rGem * 0.56, L.rGem * 1.72], [0, L.rGem * 2.05]
    ], 8)));
    const mainGem = markNamedPart(makeMesh('heap_hero_gem', gemGeo, matGem));
    mainGem.position.set(0, -0.008 * S, 0);
    corePivot.add(mainGem);

    if (hasCrownAndGems) {
        const crownBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rGem * 1.15, -0.006 * S], [L.rGem * 1.48, -0.002 * S],
            [L.rGem * 1.54, 0.026 * S], [L.rGem * 1.22, 0.026 * S], [L.rGem * 1.15, -0.006 * S]
        ], 14));
        const crownBand = markNamedPart(makeMesh('heap_crown_ring', crownBandGeo, matRelic));
        crownBand.position.set(0, -0.004 * S, 0);
        crownBand.rotation.set(0.14, 0.32, -0.12);
        corePivot.add(crownBand);
        crownBandGeo.dispose();

        const prongGeo = makeRoundedBox(0.010 * S, 0.032 * S, 0.010 * S, 0.003 * S, { segments: 1, smoothness: 2.2, taper: 0.45 });
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + 0.32;
            const prong = makeMesh(`heap_crown_prong_${i + 1}`, prongGeo, matRelic);
            prong.position.set(Math.cos(ang) * L.rGem * 1.36, 0.024 * S, Math.sin(ang) * L.rGem * 1.36);
            prong.rotation.set(Math.sin(ang) * 0.16, -ang, -Math.cos(ang) * 0.16);
            corePivot.add(prong);
        }
        prongGeo.dispose();

        const sideGems = [
            ['heap_side_gem_l', 0.088 * S, 0.048 * S, 0.62, 0.35, 0.25],
            ['heap_side_gem_r', -0.092 * S, -0.038 * S, 0.56, -0.28, -0.40]
        ];
        for (const [gName, gx, gz, gScale, rx, rz] of sideGems) {
            const sg = makeMesh(gName, gemGeo, matGem);
            sg.position.set(gx, evalMoundY(gx, gz) - 0.014 * S, gz);
            sg.scale.setScalar(gScale);
            sg.rotation.set(rx, rand() * Math.PI, rz);
            animGroup.add(sg);
        }

        const chaliceGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.034 * S, 0], [0.036 * S, 0.010 * S], [0.013 * S, 0.022 * S],
            [0.011 * S, 0.056 * S], [0.020 * S, 0.064 * S], [0.048 * S, 0.095 * S],
            [0.052 * S, 0.132 * S], [0.044 * S, 0.136 * S], [0.038 * S, 0.098 * S], [0, 0.086 * S]
        ], 14));
        const chalice = markNamedPart(makeMesh('heap_dungeon_chalice', chaliceGeo, matRelic));
        const chX = -0.135 * S, chZ = -0.042 * S;
        chalice.position.set(chX, evalMoundY(chX, chZ) - 0.018 * S, chZ);
        chalice.rotation.set(0.32, 0.45, 0.62);
        animGroup.add(chalice);
        chaliceGeo.dispose();

        const pouchBodyGeo = makeSmoothBlob(0.066 * S, { wSeg: 14, hSeg: 10, amp: 0.09, freq: 2.6, scaleX: 1.05, scaleY: 0.88, scaleZ: 1.18, seed: 42 });
        const pouchMesh = markNamedPart(makeMesh('heap_leather_pouch', pouchBodyGeo, matLeather));
        const pX = 0.158 * S, pZ = 0.122 * S;
        const pY = L.baseH + 0.044 * S;
        pouchMesh.position.set(pX, pY, pZ);
        pouchMesh.rotation.set(0.12, -0.58, -0.22);
        animGroup.add(pouchMesh);
        pouchBodyGeo.dispose();

        const pouchNeckGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.022 * S, 0.022 * S], [0.036 * S, 0.044 * S], [0.024 * S, 0.044 * S], [0, 0.024 * S]
        ], 12);
        const pouchNeck = makeMesh('heap_pouch_collar', pouchNeckGeo, matLeather);
        pouchNeck.position.set(pX + 0.014 * S, pY + 0.042 * S, pZ - 0.010 * S);
        pouchNeck.rotation.set(0.18, -0.58, -0.30);
        animGroup.add(pouchNeck);
        pouchNeckGeo.dispose();

        const cordPts = [];
        for (let i = 0; i <= 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            cordPts.push([Math.cos(a) * 0.027 * S, 0.016 * S, Math.sin(a) * 0.027 * S]);
        }
        const cordGeo = makeTaperedTube(cordPts, 0.0055 * S, 14, 6, { closed: true });
        const pouchCord = makeMesh('heap_pouch_cord', cordGeo, matRelic);
        pouchCord.position.copy(pouchNeck.position);
        pouchCord.rotation.copy(pouchNeck.rotation);
        animGroup.add(pouchCord);
        cordGeo.dispose();
    }

    gemGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.baseH + L.moundH * 0.55, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_coin_heap_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}