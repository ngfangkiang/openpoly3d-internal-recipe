// Asset: gold_doubloon_pile | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi pirate gold doubloon pile with stacked coins, spilled leather pouch & faceted gem
// Archetype: #6 loot_pickup | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)

export const meta = {
    id: 'gold_doubloon_pile',
    name: 'Gold Doubloon Pile',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'currency_loot'],
    sceneTags: ['gold', 'doubloon', 'coins', 'treasure', 'pirate', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pileHeight: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.34, step: 0.02 },
        hasTreasureAccents: { type: 'boolean', group: 'structure', default: true },
        hasCoinStacks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Captain Hoard',
            values: { rarity: 'epic', accentColor: '', pileHeight: 0.24, hasTreasureAccents: true, hasCoinStacks: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Doubloons',
            values: { rarity: 'rare', accentColor: '', pileHeight: 0.16, hasTreasureAccents: false, hasCoinStacks: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Royal Galleon Bounty',
            values: { rarity: 'legendary', accentColor: '', pileHeight: 0.34, hasTreasureAccents: true, hasCoinStacks: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Cursed Moonlit Gold',
            values: { rarity: 'epic', accentColor: '#FF9E2C', pileHeight: 0.26, hasTreasureAccents: true, hasCoinStacks: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Stacked Mint Bullion',
            values: { rarity: 'legendary', accentColor: '#00E5FF', pileHeight: 0.22, hasTreasureAccents: false, hasCoinStacks: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['pirate_treasure_chest', 'golden_goblet_chalice', 'ancient_compass_relic', 'velvet_gem_pouch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pileHeight = clamp(options.pileHeight, 0.16, 0.34, 0.24);
    const hasTreasureAccents = options.hasTreasureAccents !== undefined ? Boolean(options.hasTreasureAccents) : true;
    const hasCoinStacks = options.hasCoinStacks !== undefined ? Boolean(options.hasCoinStacks) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, pileHeight, hasTreasureAccents, hasCoinStacks, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { goldHero: '#D4A84E', goldAged: '#9C7332', pouch: '#5A3A22', cord: '#C8A878', gem: '#2F81F7' },
        epic: { goldHero: '#E6B84C', goldAged: '#B57F2A', pouch: '#6E4226', cord: '#D6B682', gem: '#FF3B6B' },
        legendary: { goldHero: '#F2C94C', goldAged: '#C48A28', pouch: '#7B2D38', cord: '#E5C47A', gem: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        moundH: pileHeight * S,
        rMound: 0.215 * S,
        rCoin: 0.044 * S,
        coinThick: 0.011 * S,
        rHeroCoin: 0.056 * S,
        heroCoinThick: 0.014 * S,
        rGem: 0.042 * S,
        rPouch: 0.072 * S,
        rRing: 0.026 * S,
        gemX: -0.095 * S,
        gemY: pileHeight * 0.62 * S,
        gemZ: 0.095 * S,
        pouchX: -0.155 * S,
        pouchZ: -0.115 * S
    });

    const matGoldHero = makeMat('mat_gold_hero', 'metal_hardware', {
        color: pal.goldHero,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoMode: 'warm',
        weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : 'none'
    });
    const matGoldAged = makeMat('mat_gold_aged', 'secondary_trim', {
        color: pal.goldAged,
        roughness: 0.36,
        metalness: 0.50,
        hdrMetalness: 0.82,
        aoMode: 'warm',
        weathering: 'subtle'
    });
    const matPouch = makeMat('mat_pouch_leather', 'cloth_accent', {
        color: pal.pouch,
        roughness: 0.78,
        metalness: 0.02,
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
    const matGem = makeMat('mat_gem_core', 'emissive_core', {
        color: gemHex,
        roughness: 0.12,
        metalness: 0.20,
        emissive: gemHex,
        emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matCoinDecal = makeCanvasDecal('mat_doubloon_emblem', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#C99632';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#7A5114';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#FFE58F';
        ctx.lineWidth = w * 0.02;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.76, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#6E4510';
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(ang);
            ctx.beginPath();
            ctx.moveTo(0, -rOuter * 0.58);
            ctx.lineTo(rOuter * 0.09, -rOuter * 0.14);
            ctx.lineTo(-rOuter * 0.09, -rOuter * 0.14);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }

        ctx.fillStyle = '#FFE07A';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.22, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#7A5114';
        ctx.font = `bold ${Math.round(w * 0.13)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VIII', cx, cy + 1, w * 0.34);
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.28,
        metalness: 0.52,
        dayEmissive: '#000000',
        dayEmissiveIntensity: 0,
        nightEmissive: gemHex,
        nightEmissiveIntensity: nightMode ? 0.55 : 0.0,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_gold_hero) matByName.mat_gold_hero.color.set(p.goldHero);
        if (matByName.mat_gold_aged) matByName.mat_gold_aged.color.set(p.goldAged);
        if (matByName.mat_pouch_leather) matByName.mat_pouch_leather.color.set(p.pouch);
        if (matByName.mat_pouch_cord) matByName.mat_pouch_cord.color.set(p.cord);
        if (matByName.mat_gem_core) {
            matByName.mat_gem_core.color.set(g);
            setDayEmissive(matByName.mat_gem_core, g, 0.22);
            setNightEmissive(matByName.mat_gem_core, g, 1.35);
        }
        if (matByName.mat_doubloon_emblem) {
            setDayEmissive(matByName.mat_doubloon_emblem, '#000000', 0);
            setNightEmissive(matByName.mat_doubloon_emblem, g, 0.55);
        }
    });

    const evalMoundY = (rDist) => {
        const u = Math.max(0, Math.min(1, rDist / L.rMound));
        return L.moundH * Math.pow(Math.cos(u * Math.PI * 0.5), 1.35);
    };

    const moundPts = [[0, 0], [L.rMound, 0]];
    for (let i = 1; i <= 6; i++) {
        const u = 1 - i / 6;
        const r = L.rMound * u;
        const y = evalMoundY(r);
        moundPts.push([r, y]);
    }
    const moundGeo = makeLatheProfile(moundPts, 20);
    animGroup.add(markNamedPart(makeMesh('doubloon_mound_core', moundGeo, matGoldAged)));
    moundGeo.dispose();

    const makeCoinGeo = (r, t, segs) => bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [r * 0.94, 0],
        [r, t * 0.22],
        [r, t * 0.78],
        [r * 0.92, t],
        [r * 0.78, t],
        [r * 0.74, t * 0.76],
        [0, t * 0.76]
    ], segs));

    const stdCoinGeo = makeCoinGeo(L.rCoin, L.coinThick, 14);
    const heroCoinGeo = makeCoinGeo(L.rHeroCoin, L.heroCoinThick, 18);

    const moundRings = [
        { count: 9, rFrac: 0.76, tiltBase: 0.50 },
        { count: 7, rFrac: 0.46, tiltBase: 0.34 },
        { count: 4, rFrac: 0.20, tiltBase: 0.16 }
    ];
    let coinIdx = 1;
    for (const ring of moundRings) {
        for (let i = 0; i < ring.count; i++) {
            const ang = (i / ring.count) * Math.PI * 2 + ring.rFrac * 1.9 + (rand() - 0.5) * 0.28;
            const rDist = L.rMound * (ring.rFrac + (rand() - 0.5) * 0.08);
            const cx = Math.cos(ang) * rDist;
            const cz = Math.sin(ang) * rDist;
            const cy = Math.max(L.coinThick * 0.35, evalMoundY(rDist) - L.coinThick * 0.25);
            const mat = coinIdx % 3 === 0 ? matGoldAged : matGoldHero;
            const coin = makeMesh(`doubloon_mound_${coinIdx}`, stdCoinGeo, mat);
            coin.position.set(cx, cy, cz);
            const slopeTilt = ring.tiltBase + (rand() - 0.5) * 0.16;
            coin.rotation.set(Math.sin(ang) * slopeTilt, ang + rand() * 0.6, -Math.cos(ang) * slopeTilt);
            animGroup.add(coin);
            coinIdx++;
        }
    }

    const heroCrownCoin = markNamedPart(makeMesh('doubloon_hero_crown', heroCoinGeo, matGoldHero));
    heroCrownCoin.position.set(0.012 * S, L.moundH - L.heroCoinThick * 0.15, 0.018 * S);
    heroCrownCoin.rotation.set(0.24, 0.35, -0.14);
    animGroup.add(heroCrownCoin);

    mountSurfaceDecal('decal_hero_doubloon', heroCrownCoin, matCoinDecal, [L.rHeroCoin * 1.44, L.rHeroCoin * 1.44], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        parent: heroCrownCoin
    });

    const spilledAngles = [0.22, 0.95, 2.35, 3.85, 5.25];
    for (let i = 0; i < spilledAngles.length; i++) {
        const ang = spilledAngles[i];
        const dist = L.rMound + L.rCoin * (0.68 + (i % 2) * 0.42);
        const spill = makeMesh(`doubloon_spill_${i + 1}`, stdCoinGeo, i % 2 === 0 ? matGoldHero : matGoldAged);
        spill.position.set(Math.cos(ang) * dist, 0, Math.sin(ang) * dist);
        spill.rotation.y = rand() * Math.PI * 2;
        animGroup.add(spill);
        if (i === 0) {
            mountSurfaceDecal('decal_front_doubloon', spill, matCoinDecal, [L.rCoin * 1.42, L.rCoin * 1.42], {
                face: '+y',
                shape: 'circle',
                surfaceOffset: 0.0045,
                parent: spill
            });
        }
    }

    if (hasCoinStacks) {
        const stackSpecs = [
            { x: 0.185 * S, z: 0.135 * S, count: 6, leanX: -0.02, leanZ: 0.03 },
            { x: -0.195 * S, z: 0.145 * S, count: 4, leanX: 0.03, leanZ: -0.02 },
            { x: 0.175 * S, z: -0.155 * S, count: 5, leanX: -0.02, leanZ: -0.03 }
        ];
        for (let si = 0; si < stackSpecs.length; si++) {
            const st = stackSpecs[si];
            for (let k = 0; k < st.count; k++) {
                const jitterX = (rand() - 0.5) * 0.006 * S + st.leanX * k * 0.04 * S;
                const jitterZ = (rand() - 0.5) * 0.006 * S + st.leanZ * k * 0.04 * S;
                const cMesh = makeMesh(`doubloon_stack_${si + 1}_c${k + 1}`, stdCoinGeo, (si + k) % 4 === 0 ? matGoldAged : matGoldHero);
                cMesh.position.set(st.x + jitterX, k * L.coinThick * 0.96, st.z + jitterZ);
                cMesh.rotation.y = rand() * Math.PI * 2;
                animGroup.add(cMesh);
            }
        }
        const leaningCoin = makeMesh('doubloon_leaning_front', stdCoinGeo, matGoldHero);
        leaningCoin.position.set(0.125 * S, L.rCoin * 0.72, 0.165 * S);
        leaningCoin.rotation.set(0.76, -0.45, 0.25);
        animGroup.add(leaningCoin);
    }

    if (hasTreasureAccents) {
        const pouchGeo = makeLatheProfile([
            [0, 0],
            [L.rPouch * 0.78, 0.008 * S],
            [L.rPouch * 1.04, L.rPouch * 0.65],
            [L.rPouch * 0.86, L.rPouch * 1.32],
            [L.rPouch * 0.44, L.rPouch * 1.66],
            [L.rPouch * 0.68, L.rPouch * 2.05],
            [L.rPouch * 0.42, L.rPouch * 2.02],
            [0, L.rPouch * 1.72]
        ], 16);
        const pouchMesh = markNamedPart(makeMesh('treasure_leather_pouch', pouchGeo, matPouch));
        pouchMesh.position.set(L.pouchX, L.rPouch * 0.76, L.pouchZ);
        pouchMesh.rotation.set(0.45, 0.68, -0.92);
        animGroup.add(pouchMesh);
        pouchGeo.dispose();

        const cordPts = [];
        for (let i = 0; i <= 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            const rCord = L.rPouch * 0.48;
            cordPts.push([Math.cos(a) * rCord, L.rPouch * 1.66, Math.sin(a) * rCord]);
        }
        const cordGeo = makeTaperedTube(cordPts, 0.0075 * S, 16, 6, { closed: true });
        pouchMesh.add(makeMesh('pouch_drawstring_collar', cordGeo, matCord));
        cordGeo.dispose();

        for (const [ti, sgn] of [[1, 1], [2, -1]]) {
            const tailGeo = makeTaperedTube([
                [0, L.rPouch * 1.66, L.rPouch * 0.48],
                [sgn * 0.022 * S, L.rPouch * 1.54, L.rPouch * 0.72],
                [sgn * 0.036 * S, L.rPouch * 1.28, L.rPouch * 0.82]
            ], [0.006 * S, 0.005 * S, 0.007 * S], 8, 6);
            pouchMesh.add(makeMesh(`pouch_cord_tail_${ti}`, tailGeo, matCord));
            tailGeo.dispose();
        }

        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [L.gemX, L.gemY, L.gemZ], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'YXZ',
            axes: ['y'],
            limitsDeg: { y: [-180, 180] }
        });
        const gemOffset = makeOffsetGroup(corePivot, 'gem_tilt_offset', { rot: [0.28, -0.42, 0.18], pos: [0, 0, 0] });

        const gemRaw = makeLatheProfile([
            [0, -L.rGem * 0.85],
            [L.rGem * 0.96, 0],
            [L.rGem * 0.68, L.rGem * 0.62],
            [0, L.rGem * 0.68]
        ], 8);
        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRaw));
        gemOffset.add(markNamedPart(makeMesh('treasure_hero_gem', gemGeo, matGem)));
        gemGeo.dispose();

        const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rGem * 0.72, -L.rGem * 0.45],
            [L.rGem * 1.06, -L.rGem * 0.12],
            [L.rGem * 1.08, L.rGem * 0.10],
            [L.rGem * 0.88, L.rGem * 0.12],
            [L.rGem * 0.68, -L.rGem * 0.35]
        ], 8));
        gemOffset.add(makeMesh('gem_gold_bezel', bezelGeo, matGoldHero));
        bezelGeo.dispose();

        for (let pi = 0; pi < 4; pi++) {
            const pa = (pi * 0.5 + 0.25) * Math.PI;
            const prongGeo = makeTaperedTube([
                [Math.cos(pa) * L.rGem * 1.02, -L.rGem * 0.08, Math.sin(pa) * L.rGem * 1.02],
                [Math.cos(pa) * L.rGem * 0.98, L.rGem * 0.32, Math.sin(pa) * L.rGem * 0.98],
                [Math.cos(pa) * L.rGem * 0.74, L.rGem * 0.56, Math.sin(pa) * L.rGem * 0.74]
            ], [0.0055 * S, 0.005 * S, 0.004 * S], 6, 6);
            gemOffset.add(makeMesh(`gem_bezel_prong_${pi + 1}`, prongGeo, matGoldHero));
            prongGeo.dispose();
        }

        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRing * 0.78, 0],
            [L.rRing, 0.004 * S],
            [L.rRing, 0.016 * S],
            [L.rRing * 0.78, 0.020 * S],
            [L.rRing * 0.78, 0]
        ], 14));
        const ringMesh = makeMesh('treasure_signet_ring', ringGeo, matGoldHero);
        ringMesh.position.set(0.105 * S, evalMoundY(0.135 * S) + 0.004 * S, -0.075 * S);
        ringMesh.rotation.set(0.42, 0.85, -0.36);
        animGroup.add(ringMesh);
        ringGeo.dispose();

        const miniGemRaw = new THREE.OctahedronGeometry(0.013 * S, 0);
        const miniGemGeo = bakeConvexEdgeHighlight(makeFaceted(miniGemRaw));
        const miniGem = makeMesh('signet_ring_gem', miniGemGeo, matGem);
        miniGem.position.set(L.rRing * 0.98, 0.010 * S, 0);
        ringMesh.add(miniGem);
        miniGemGeo.dispose();
    }

    stdCoinGeo.dispose();
    heroCoinGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.moundH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_doubloon_pile_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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