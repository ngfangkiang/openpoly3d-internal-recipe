// Asset: gold_doubloon_coins | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi pirate gold doubloon stacks with embossed crests, open velvet treasure pouch, and faceted crown gem.
export const meta = {
    id: 'gold_doubloon_coins',
    name: 'Gold Doubloon Coins',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'currency_treasure'],
    sceneTags: ['coin', 'doubloon', 'gold', 'pirate', 'treasure', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stackHeight: { type: 'integer', group: 'proportion', default: 7, min: 3, max: 11, step: 2 },
        hasTreasurePouch: { type: 'boolean', group: 'structure', default: true },
        hasCrownGem: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Captain Doubloon Hoard',
            values: { rarity: 'legendary', accentColor: '', stackHeight: 7, hasTreasurePouch: true, hasCrownGem: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Silver-Gold Stash',
            values: { rarity: 'rare', accentColor: '', stackHeight: 3, hasTreasurePouch: false, hasCrownGem: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Sovereign Galleon Bounty',
            values: { rarity: 'legendary', accentColor: '', stackHeight: 11, hasTreasurePouch: true, hasCrownGem: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Cursed Moonlit Doubloons',
            values: { rarity: 'epic', accentColor: '#00E5FF', stackHeight: 9, hasTreasurePouch: true, hasCrownGem: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Ruby-Crowned Coin Stacks',
            values: { rarity: 'epic', accentColor: '#FF3B6B', stackHeight: 5, hasTreasurePouch: false, hasCrownGem: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['stylized_treasure_chest', 'pirate_cutlass_blade', 'golden_elixir_flask', 'jeweled_goblet_chalice'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stackHeight = clampInt(options.stackHeight, 3, 11, 7);
    const hasTreasurePouch = options.hasTreasurePouch !== undefined ? Boolean(options.hasTreasurePouch) : true;
    const hasCrownGem = options.hasCrownGem !== undefined ? Boolean(options.hasCrownGem) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, stackHeight, hasTreasurePouch, hasCrownGem, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { gold: '#D8B45C', rim: '#A88234', pouch: '#2B4E7A', leather: '#5A3A22', gem: '#2F81F7', wax: '#9E323C' },
        epic: { gold: '#E4B240', rim: '#B47E24', pouch: '#5B2B6E', leather: '#4D301C', gem: '#A371F7', wax: '#A82838' },
        legendary: { gold: '#F0BC42', rim: '#BD8420', pouch: '#7E2430', leather: '#5A3A22', gem: '#FF3B6B', wax: '#B42632' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const gemHex = resolveHex(accentColor, pal.gem);

    const coinH = 0.020 * S;
    const coinStep = 0.0185 * S;
    const medCount = Math.max(2, Math.floor(stackHeight * 0.58));
    const lowCount = Math.max(2, Math.floor(stackHeight * 0.42));
    const heroTopY = (stackHeight - 1) * coinStep + coinH;
    const tiltRad = clamp(0.86 - (stackHeight - 3) * 0.055, 0.42, 0.86);

    const L = strictLayout({
        S,
        rCoin: 0.064 * S,
        rHeroCoin: 0.074 * S,
        coinH,
        coinStep,
        stackHeight,
        medCount,
        lowCount,
        heroX: -0.046 * S,
        heroZ: 0.012 * S,
        heroTopY,
        medX: 0.092 * S,
        medZ: 0.042 * S,
        lowX: 0.068 * S,
        lowZ: -0.096 * S,
        pouchX: -0.106 * S,
        pouchZ: -0.114 * S,
        rPouch: 0.084 * S,
        pouchH: 0.148 * S,
        rCord: 0.008 * S,
        rSeal: 0.024 * S,
        gemX: 0.014 * S,
        gemZ: -0.042 * S,
        rGem: 0.036 * S,
        tiltRad,
        centerY: Math.max(0.08 * S, heroTopY * 0.55)
    });

    const matGold = makeMat('mat_doubloon_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        microKind: 'metal', aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matGoldRim = makeMat('mat_doubloon_rim', 'secondary_trim', {
        color: pal.rim, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
        microKind: 'metal', aoMode: 'warm'
    });
    const matPouch = makeMat('mat_treasure_pouch', 'cloth_accent', {
        color: pal.pouch, roughness: 0.86, metalness: 0.02,
        microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matLeather = makeMat('mat_pouch_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.74, metalness: 0.04,
        microKind: 'leather', aoMode: 'warm'
    });
    const matWax = makeMat('mat_wax_seal', 'organic_skin', {
        color: pal.wax, roughness: 0.52, metalness: 0.02, aoMode: 'warm'
    });
    const matGem = makeMat('mat_crown_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.22, hdrClearcoat: 0.95,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.24,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.24,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_doubloon_crest', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = '#C99224';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        const grad = ctx.createRadialGradient(cx - rad * 0.2, cy - rad * 0.2, rad * 0.1, cx, cy, rad);
        grad.addColorStop(0, '#FFE07D');
        grad.addColorStop(0.65, '#E4AD38');
        grad.addColorStop(1, '#9E6B14');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.90, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#7A4E0B';
        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.80, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#7A4E0B';
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * rad * 0.87, cy + Math.sin(a) * rad * 0.87, w * 0.016, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.fillStyle = '#FFF0A8';
        ctx.strokeStyle = '#6E4609';
        ctx.lineWidth = w * 0.022;
        const armL = rad * 0.48, armW = rad * 0.16, flareW = rad * 0.28;
        ctx.beginPath();
        ctx.moveTo(cx - flareW, cy - armL);
        ctx.lineTo(cx + flareW, cy - armL);
        ctx.lineTo(cx + armW, cy - armW);
        ctx.lineTo(cx + armL, cy - flareW);
        ctx.lineTo(cx + armL, cy + flareW);
        ctx.lineTo(cx + armW, cy + armW);
        ctx.lineTo(cx + flareW, cy + armL);
        ctx.lineTo(cx - flareW, cy + armL);
        ctx.lineTo(cx - armW, cy + armW);
        ctx.lineTo(cx - armL, cy + flareW);
        ctx.lineTo(cx - armL, cy - flareW);
        ctx.lineTo(cx - armW, cy - armW);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#FFE484';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.16, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#6E4609';
        ctx.font = `bold ${Math.round(w * 0.10)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VIII', cx, cy - rad * 0.62, w * 0.36);
        ctx.fillText('1688', cx, cy + rad * 0.64, w * 0.42);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.54 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_doubloon_gold) matByName.mat_doubloon_gold.color.set(p.gold);
        if (matByName.mat_doubloon_rim) matByName.mat_doubloon_rim.color.set(p.rim);
        if (matByName.mat_treasure_pouch) matByName.mat_treasure_pouch.color.set(p.pouch);
        if (matByName.mat_pouch_leather) matByName.mat_pouch_leather.color.set(p.leather);
        if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.wax);
        if (matByName.mat_crown_gem) {
            matByName.mat_crown_gem.color.set(g);
            setDayEmissive(matByName.mat_crown_gem, g, 0.24);
            setNightEmissive(matByName.mat_crown_gem, g, 1.35);
        }
    });

    const buildCoinProfile = (r, h) => [
        [0, 0],
        [r * 0.90, 0],
        [r, h * 0.20],
        [r * 0.97, h * 0.50],
        [r, h * 0.80],
        [r * 0.92, h],
        [r * 0.80, h],
        [r * 0.76, h * 0.88],
        [0, h * 0.88]
    ];

    const coinGeo = bakeConvexEdgeHighlight(makeLatheProfile(buildCoinProfile(L.rCoin, L.coinH), 16));
    const heroCoinGeo = bakeConvexEdgeHighlight(makeLatheProfile(buildCoinProfile(L.rHeroCoin, L.coinH * 1.12), 18));

    const buildCoinStack = (prefix, count, baseX, baseZ, addTopDecal) => {
        let topMesh = null;
        for (let i = 0; i < count; i++) {
            const jitterX = i === 0 ? 0 : (rand() - 0.5) * 0.011 * S;
            const jitterZ = i === 0 ? 0 : (rand() - 0.5) * 0.011 * S;
            const m = makeMesh(`${prefix}_coin_${i + 1}`, coinGeo, i % 3 === 1 ? matGoldRim : matGold);
            m.position.set(baseX + jitterX, i * L.coinStep, baseZ + jitterZ);
            m.rotation.y = rand() * Math.PI * 2;
            animGroup.add(i === count - 1 ? markNamedPart(m) : m);
            topMesh = m;
        }
        if (addTopDecal && topMesh) {
            const dSize = L.rCoin * 1.44;
            mountSurfaceDecal(`${prefix}_crest_decal`, topMesh, matCrestDecal, [dSize, dSize], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0045
            });
        }
        return topMesh;
    };

    buildCoinStack('doubloon_stack_hero', L.stackHeight, L.heroX, L.heroZ, true);
    buildCoinStack('doubloon_stack_mid', L.medCount, L.medX, L.medZ, true);
    buildCoinStack('doubloon_stack_low', L.lowCount, L.lowX, L.lowZ, false);

    // Leaning Hero Captain's Doubloon with sculpted 3D cross relief facing +Z
    const leaningGroup = makeGroup('captain_doubloon_leaning');
    const leanCenterY = L.rHeroCoin * Math.cos(L.tiltRad) + L.coinH * 0.56 * Math.sin(L.tiltRad);
    const leanCenterZ = L.heroZ + L.rCoin - 0.008 * S + L.rHeroCoin * Math.sin(L.tiltRad);
    leaningGroup.position.set(L.heroX + 0.016 * S, leanCenterY, leanCenterZ);
    leaningGroup.rotation.set(Math.PI * 0.5 - L.tiltRad, 0.18, 0);
    animGroup.add(leaningGroup);

    const leanDisc = markNamedPart(makeMesh('captain_doubloon_disc', heroCoinGeo, matGold));
    leanDisc.position.set(0, -L.coinH * 0.56, 0);
    leaningGroup.add(leanDisc);

    const reliefBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rHeroCoin * 0.58, 0], [L.rHeroCoin * 0.54, 0.006 * S], [0, 0.007 * S]
    ], 14));
    const reliefBoss = makeMesh('captain_doubloon_boss', reliefBossGeo, matGoldRim);
    reliefBoss.position.set(0, L.coinH * 0.44, 0);
    leaningGroup.add(reliefBoss);
    reliefBossGeo.dispose();

    const crossBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rHeroCoin * 0.84, 0.008 * S, L.rHeroCoin * 0.22, 0.0025 * S, 1, 2.3));
    const crossH = makeMesh('captain_doubloon_cross_h', crossBarGeo, matGold);
    crossH.position.set(0, L.coinH * 0.52, 0);
    leaningGroup.add(crossH);

    const crossV = makeMesh('captain_doubloon_cross_v', crossBarGeo, matGold);
    crossV.position.set(0, L.coinH * 0.52, 0);
    crossV.rotation.y = Math.PI * 0.5;
    leaningGroup.add(crossV);
    crossBarGeo.dispose();

    // Spilled perimeter doubloons (grounded on y = 0)
    const spilledSpecs = [
        { id: 'spilled_front_l', x: -0.128 * S, y: 0, z: 0.072 * S, rx: 0, rz: 0, decal: true },
        { id: 'spilled_front_r', x: 0.022 * S, y: 0, z: 0.132 * S, rx: 0, rz: 0, decal: false },
        { id: 'spilled_back_l', x: -0.012 * S, y: 0, z: -0.146 * S, rx: 0, rz: 0, decal: false },
        { id: 'spilled_tilt_r', x: 0.148 * S, y: 0.011 * S, z: -0.028 * S, rx: 0.18, rz: -0.22, decal: false },
        { id: 'spilled_tilt_l', x: -0.118 * S, y: 0.010 * S, z: -0.018 * S, rx: -0.16, rz: 0.20, decal: false }
    ];
    for (const sp of spilledSpecs) {
        const sc = makeMesh(`doubloon_${sp.id}`, coinGeo, sp.decal ? matGold : matGoldRim);
        sc.position.set(sp.x, sp.y, sp.z);
        sc.rotation.set(sp.rx, rand() * Math.PI * 2, sp.rz);
        animGroup.add(sc);
        if (sp.decal) {
            const dSize = L.rCoin * 1.44;
            mountSurfaceDecal(`${sp.id}_crest_decal`, sc, matCrestDecal, [dSize, dSize], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0045
            });
        }
    }

    // Small stamped pirate bullion bar tucked on back-right flank for 360-degree richness
    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.028 * S, 0.044 * S, 0.006 * S, { segments: 2, smoothness: 2.3, taper: 0.78 }));
    const barMesh = markNamedPart(makeMesh('gold_bullion_bar', barGeo, matGold));
    barMesh.position.set(0.142 * S, 0.014 * S, -0.098 * S);
    barMesh.rotation.y = -0.52;
    animGroup.add(barMesh);
    barGeo.dispose();

    // Optional Open Velvet Treasure Pouch (Structure Knob #1)
    if (hasTreasurePouch) {
        const pouchGroup = makeGroup('treasure_pouch_group');
        pouchGroup.position.set(L.pouchX, 0, L.pouchZ);
        pouchGroup.rotation.y = 0.48;
        animGroup.add(pouchGroup);

        const pouchBodyGeo = makeLatheProfile([
            [0, 0],
            [L.rPouch * 0.72, 0],
            [L.rPouch * 1.04, L.pouchH * 0.30],
            [L.rPouch * 0.92, L.pouchH * 0.62],
            [L.rPouch * 0.62, L.pouchH * 0.78],
            [L.rPouch * 0.84, L.pouchH * 0.98],
            [L.rPouch * 0.68, L.pouchH],
            [L.rPouch * 0.50, L.pouchH * 0.78],
            [0, L.pouchH * 0.72]
        ], 18);
        pouchGroup.add(markNamedPart(makeMesh('treasure_pouch_body', pouchBodyGeo, matPouch)));
        pouchBodyGeo.dispose();

        // Drawstring leather cord ring around cinched neck
        const cordPts = [];
        const neckY = L.pouchH * 0.78;
        const rNeckCord = L.rPouch * 0.66;
        for (let k = 0; k <= 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            cordPts.push([Math.cos(a) * rNeckCord, neckY, Math.sin(a) * rNeckCord]);
        }
        const cordRingGeo = makeTaperedTube(cordPts, L.rCord, 16, 6, { closed: true });
        pouchGroup.add(makeMesh('pouch_drawstring_ring', cordRingGeo, matLeather));
        cordRingGeo.dispose();

        // Twin dangling leather drawstring tails + brass aglets
        const agletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.014 * S], [0.008 * S, -0.010 * S], [0.009 * S, 0.008 * S], [0, 0.012 * S]
        ], 8));
        for (const [ti, sideX, dropZ] of [[1, -0.016, 0.024], [2, 0.018, 0.028]]) {
            const tailPts = [
                [sideX * S * 0.5, neckY, rNeckCord - 0.004 * S],
                [sideX * S * 1.1, neckY - 0.026 * S, rNeckCord + dropZ * S * 0.6],
                [sideX * S * 1.5, neckY - 0.058 * S, rNeckCord + dropZ * S]
            ];
            const tailGeo = makeTaperedTube(tailPts, L.rCord * 0.82, 8, 6);
            pouchGroup.add(makeMesh(`pouch_cord_tail_${ti}`, tailGeo, matLeather));
            tailGeo.dispose();

            const aglet = makeMesh(`pouch_cord_aglet_${ti}`, agletGeo, matGold);
            aglet.position.set(tailPts[2][0], tailPts[2][1] - 0.008 * S, tailPts[2][2]);
            pouchGroup.add(aglet);
        }
        agletGeo.dispose();

        // Wax seal stamp on pouch shoulder
        const sealGeo = makeLatheProfile([
            [0, 0], [L.rSeal, 0], [L.rSeal * 1.05, 0.008 * S], [L.rSeal * 0.78, 0.012 * S], [0, 0.010 * S]
        ], 12);
        const sealMesh = makeMesh('pouch_wax_seal', sealGeo, matWax);
        sealMesh.position.set(0, neckY - 0.006 * S, rNeckCord + 0.005 * S);
        sealMesh.rotation.x = Math.PI * 0.5;
        pouchGroup.add(sealMesh);
        sealGeo.dispose();

        // Overflowing gold doubloons peeking out of open pouch throat
        for (const [pi, px, py, pz, rx, rz] of [
            [1, -0.014, 0.86, 0.008, 0.34, 0.22],
            [2, 0.018, 0.89, -0.006, -0.28, -0.32],
            [3, 0.002, 0.93, 0.012, 0.42, -0.14]
        ]) {
            const pc = makeMesh(`pouch_overflow_coin_${pi}`, coinGeo, pi === 2 ? matGoldRim : matGold);
            pc.position.set(px * S, L.pouchH * py, pz * S);
            pc.scale.setScalar(0.76);
            pc.rotation.set(rx, pi * 1.1, rz);
            pouchGroup.add(pc);
        }
    }

    // Optional Faceted Crown Gem + Brass Bezel + Energy Core Pivot (Structure Knob #2)
    if (hasCrownGem) {
        const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rGem * 1.12, 0], [L.rGem * 1.24, 0.018 * S],
            [L.rGem * 0.96, 0.024 * S], [L.rGem * 0.84, 0.012 * S], [0, 0.010 * S]
        ], 14));
        const bezelMesh = markNamedPart(makeMesh('crown_gem_bezel', bezelGeo, matGoldRim));
        bezelMesh.position.set(L.gemX, 0, L.gemZ);
        animGroup.add(bezelMesh);
        bezelGeo.dispose();

        const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.032 * S, 0.012 * S, 0.003 * S, 1, 2.3));
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const prong = makeMesh(`crown_gem_prong_${i + 1}`, prongGeo, matGold);
            prong.position.set(L.gemX + Math.cos(a) * L.rGem * 0.96, 0.026 * S, L.gemZ + Math.sin(a) * L.rGem * 0.96);
            prong.rotation.y = -a;
            animGroup.add(prong);
        }
        prongGeo.dispose();

        const rawGem = new THREE.OctahedronGeometry(L.rGem, 0);
        rawGem.scale(1.0, 1.24, 0.88);
        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(rawGem));
        const gemMesh = markNamedPart(makeMesh('crown_treasure_gem', gemGeo, matGem));
        gemMesh.position.set(L.gemX, 0.044 * S, L.gemZ);
        gemMesh.rotation.y = 0.35;
        animGroup.add(gemMesh);
        gemGeo.dispose();

        // Standard handheld_showcase core_pivot with subtle hovering pickup glint
        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [L.heroX, L.heroTopY + 0.054 * S, L.heroZ], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.009 * S, bobHz: 0.85 }
        });
        const rawStar = new THREE.OctahedronGeometry(0.016 * S, 0);
        rawStar.scale(0.85, 1.45, 0.85);
        const starGeo = makeFaceted(rawStar);
        const starMesh = makeMesh('doubloon_sheen_core', starGeo, matGem, false);
        starMesh.userData.allowFloat = true;
        corePivot.add(starMesh);
        starGeo.dispose();
    }

    coinGeo.dispose();
    heroCoinGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_doubloon_pile', type: 'box', parentNode: animGroup, layer: 'pickup' });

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