// Asset: gold_doubloons | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi hoard of Spanish gold doubloons with embossed emblems, drawstring leather pouch, and crown gems.
export const meta = {
    id: 'gold_doubloons',
    name: 'Gold Doubloons',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'currency_loot'],
    sceneTags: ['gold', 'doubloons', 'coins', 'treasure', 'pirate', 'loot', 'pickup', 'currency', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stackHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.35, step: 0.05 },
        hasLeatherPouch: { type: 'boolean', group: 'structure', default: true },
        hasTreasureGems: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Captain Doubloon Hoard',
            values: { rarity: 'epic', accentColor: '', stackHeight: 1.0, hasLeatherPouch: true, hasTreasureGems: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Small Coin Pile',
            values: { rarity: 'common', accentColor: '', stackHeight: 0.7, hasLeatherPouch: false, hasTreasureGems: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Royal Galleon Bounty',
            values: { rarity: 'legendary', accentColor: '', stackHeight: 1.35, hasLeatherPouch: true, hasTreasureGems: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Cursed Moonlit Hoard',
            values: { rarity: 'epic', accentColor: '#FF9E2C', stackHeight: 1.05, hasLeatherPouch: true, hasTreasureGems: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Jewel & Coin Stacks',
            values: { rarity: 'rare', accentColor: '#00E5FF', stackHeight: 1.2, hasLeatherPouch: false, hasTreasureGems: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['pirate_treasure_chest', 'golden_chalice_goblet', 'ruby_cutlass_blade', 'leather_coin_satchel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, mountPivotAtLocal, makeMat, makeMesh, makeLatheProfile,
        makeTaperedTube, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stackHeight = clamp(options.stackHeight, 0.7, 1.35, 1.0);
    const hasLeatherPouch = options.hasLeatherPouch !== undefined ? Boolean(options.hasLeatherPouch) : true;
    const hasTreasureGems = options.hasTreasureGems !== undefined ? Boolean(options.hasTreasureGems) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, stackHeight, hasLeatherPouch, hasTreasureGems, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        common: { gold: '#D8A944', goldDeep: '#B5832C', pouch: '#5A3A22', cord: '#C8A776', gem: '#FF9E2C' },
        rare: { gold: '#E2B44A', goldDeep: '#BD8B30', pouch: '#2A4365', cord: '#D6B882', gem: '#2F81F7' },
        epic: { gold: '#ECC04F', goldDeep: '#C69232', pouch: '#6B2432', cord: '#DFC18A', gem: '#FF3B6B' },
        legendary: { gold: '#F4CB58', goldDeep: '#CE9830', pouch: '#4B1D3F', cord: '#E8CB8C', gem: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const gemHex = resolveHex(accentColor, pal.gem);

    const stackACount = Math.max(5, Math.round(7 * stackHeight));
    const stackBCount = Math.max(4, Math.round(5 * stackHeight));
    const stackCCount = Math.max(3, Math.round(4 * stackHeight));

    const rCoin = 0.052 * S;
    const coinH = 0.0175 * S;
    const rHero = 0.068 * S;
    const heroH = 0.021 * S;
    const stackStepY = coinH - 0.0004 * S;
    const stackATopY = stackACount * stackStepY;
    const stackBTopY = stackBCount * stackStepY;
    const stackCTopY = stackCCount * stackStepY;

    const L = strictLayout({
        S, rCoin, coinH, rHero, heroH, stackStepY,
        stackACount, stackBCount, stackCCount,
        stackATopY, stackBTopY, stackCTopY,
        rPouch: 0.095 * S, pouchH: 0.215 * S,
        pouchX: -0.092 * S, pouchZ: -0.068 * S,
        stackAX: 0.088 * S, stackAZ: -0.042 * S,
        stackBX: -0.072 * S, stackBZ: 0.072 * S,
        stackCX: 0.076 * S, stackCZ: 0.086 * S,
        coreY: stackATopY + 0.032 * S,
        hoardCenterY: Math.max(stackATopY * 0.55, 0.09 * S)
    });

    const matGold = makeMat('mat_doubloon_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.23, metalness: 0.56, hdrMetalness: 0.92,
        weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : 'none'
    });
    const matGoldAged = makeMat('mat_doubloon_aged', 'secondary_trim', {
        color: pal.goldDeep, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matPouch = makeMat('mat_pouch_leather', 'cloth_accent', {
        color: pal.pouch, roughness: 0.78, metalness: 0.03, microKind: 'leather', aoMode: 'warm'
    });
    const matCord = makeMat('mat_pouch_cord', 'wood_natural', {
        color: pal.cord, roughness: 0.86, metalness: 0.0, microKind: 'woven_basket', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_pouch_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGem = makeMat('mat_treasure_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.16, hdrClearcoat: 0.85,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCoinDecal = makeCanvasDecal('mat_doubloon_emblem', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.45;
        ctx.clearRect(0, 0, w, h);
        const bg = ctx.createRadialGradient(cx, cy, rad * 0.1, cx, cy, rad);
        bg.addColorStop(0, '#F8D86A');
        bg.addColorStop(0.72, '#D9A438');
        bg.addColorStop(1, '#9E6E1A');
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#7A4F10';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#FFF0A8';
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * rad * 0.77, cy + Math.sin(a) * rad * 0.77, w * 0.022, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.strokeStyle = '#8B5B14';
        ctx.fillStyle = '#FFE484';
        ctx.lineWidth = w * 0.025;
        const armL = rad * 0.50;
        const armW = rad * 0.14;
        ctx.beginPath();
        ctx.moveTo(cx - armW, cy - armL);
        ctx.lineTo(cx + armW, cy - armL);
        ctx.lineTo(cx + armW * 0.62, cy - armW * 0.62);
        ctx.lineTo(cx + armL, cy - armW);
        ctx.lineTo(cx + armL, cy + armW);
        ctx.lineTo(cx + armW * 0.62, cy + armW * 0.62);
        ctx.lineTo(cx + armW, cy + armL);
        ctx.lineTo(cx - armW, cy + armL);
        ctx.lineTo(cx - armW * 0.62, cy + armW * 0.62);
        ctx.lineTo(cx - armL, cy + armW);
        ctx.lineTo(cx - armL, cy - armW);
        ctx.lineTo(cx - armW * 0.62, cy - armW * 0.62);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#9E6E1A';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.13, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6C8';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.06, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.25, metalness: 0.52 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_doubloon_gold) matByName.mat_doubloon_gold.color.set(p.gold);
        if (matByName.mat_doubloon_aged) matByName.mat_doubloon_aged.color.set(p.goldDeep);
        if (matByName.mat_pouch_leather) matByName.mat_pouch_leather.color.set(p.pouch);
        if (matByName.mat_pouch_cord) matByName.mat_pouch_cord.color.set(p.cord);
        if (matByName.mat_treasure_gem) {
            matByName.mat_treasure_gem.color.set(g);
            setDayEmissive(matByName.mat_treasure_gem, g, 0.28);
            setNightEmissive(matByName.mat_treasure_gem, g, 1.35);
        }
    });

    const buildDoubloonGeo = (rad, h, segs) => {
        const rimIn = rad * 0.77;
        const rimOut = rad * 0.94;
        const bevH = h * 0.18;
        const recess = h * 0.12;
        return bakeConvexEdgeHighlight(makeLatheProfile([
            [0, recess],
            [rimIn, recess],
            [rimIn + rad * 0.03, 0],
            [rimOut, 0],
            [rad, bevH],
            [rad, h - bevH],
            [rimOut, h],
            [rimIn + rad * 0.03, h],
            [rimIn, h - recess],
            [0, h - recess]
        ], segs));
    };

    const coinGeo = buildDoubloonGeo(L.rCoin, L.coinH, 16);
    const heroCoinGeo = buildDoubloonGeo(L.rHero, L.heroH, 20);

    const buildStack = (prefix, cx, cz, count, startRot) => {
        let topMesh = null;
        for (let i = 0; i < count; i++) {
            const jx = (rand() - 0.5) * 0.008 * S;
            const jz = (rand() - 0.5) * 0.008 * S;
            const mat = (i % 3 === 1) ? matGoldAged : matGold;
            const coin = makeMesh(`${prefix}_coin_${i + 1}`, coinGeo, mat);
            coin.position.set(cx + jx, i * L.stackStepY, cz + jz);
            coin.rotation.y = startRot + i * 0.62 + (rand() - 0.5) * 0.35;
            if (i === count - 1) markNamedPart(coin);
            animGroup.add(coin);
            topMesh = coin;
        }
        if (topMesh) {
            const dTop = L.rCoin * 1.40;
            mountSurfaceDecal(`${prefix}_top_emblem`, topMesh, matCoinDecal, [dTop, dTop], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0038, parent: topMesh
            });
        }
        return topMesh;
    };

    buildStack('stack_tall', L.stackAX, L.stackAZ, L.stackACount, 0.25);
    buildStack('stack_mid', L.stackBX, L.stackBZ, L.stackBCount, 1.15);
    buildStack('stack_low', L.stackCX, L.stackCZ, L.stackCCount, 2.05);

    const heroGroup = makeGroup('hero_doubloon_group');
    const heroCoin = markNamedPart(makeMesh('hero_doubloon_coin', heroCoinGeo, matGold));
    heroCoin.position.set(0, -L.heroH * 0.5, 0);
    heroGroup.add(heroCoin);

    const dHero = L.rHero * 1.40;
    mountSurfaceDecal('hero_doubloon_front', heroCoin, matCoinDecal, [dHero, dHero], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0040, parent: heroCoin
    });
    mountSurfaceDecal('hero_doubloon_back', heroCoin, matCoinDecal, [dHero, dHero], {
        face: '-y', shape: 'circle', surfaceOffset: 0.0040, parent: heroCoin
    });

    const heroTiltX = 1.06;
    const heroLiftY = L.rHero * Math.abs(Math.sin(heroTiltX)) + (L.heroH * 0.5) * Math.abs(Math.cos(heroTiltX));
    heroGroup.position.set(0.005 * S, heroLiftY, 0.105 * S);
    heroGroup.rotation.set(heroTiltX, -0.18, 0.04);
    animGroup.add(heroGroup);

    const scatterSpecs = [
        { name: 'scatter_front_l', x: -0.105 * S, z: 0.145 * S, rx: 0, rz: 0, ry: 0.4, mat: matGold, decal: true },
        { name: 'scatter_front_r', x: 0.118 * S, z: 0.135 * S, rx: 0, rz: 0, ry: 1.9, mat: matGoldAged, decal: true },
        { name: 'scatter_center_base', x: 0.004 * S, z: 0.012 * S, rx: 0, rz: 0, ry: 0.8, mat: matGold, decal: false },
        { name: 'scatter_rear_r', x: 0.142 * S, z: -0.095 * S, rx: 0, rz: 0, ry: 2.5, mat: matGold, decal: true },
        { name: 'scatter_lean_r', x: 0.132 * S, z: 0.032 * S, rx: 0.34, rz: -0.12, ry: 0.7, mat: matGoldAged, decal: false },
        { name: 'scatter_lean_l', x: -0.135 * S, z: 0.042 * S, rx: 0.28, rz: 0.14, ry: -0.6, mat: matGold, decal: false }
    ];

    for (const sc of scatterSpecs) {
        const isTilted = Math.abs(sc.rx) > 0.01 || Math.abs(sc.rz) > 0.01;
        if (isTilted) {
            const g = makeGroup(`${sc.name}_grp`);
            const m = makeMesh(sc.name, coinGeo, sc.mat);
            m.position.set(0, -L.coinH * 0.5, 0);
            g.add(m);
            const tiltMag = Math.hypot(sc.rx, sc.rz);
            const lift = L.rCoin * Math.abs(Math.sin(tiltMag)) + (L.coinH * 0.5) * Math.abs(Math.cos(tiltMag));
            g.position.set(sc.x, lift, sc.z);
            g.rotation.set(sc.rx, sc.ry, sc.rz);
            animGroup.add(g);
        } else {
            const m = makeMesh(sc.name, coinGeo, sc.mat);
            m.position.set(sc.x, 0, sc.z);
            m.rotation.y = sc.ry;
            animGroup.add(m);
            if (sc.decal) {
                const dSc = L.rCoin * 1.40;
                mountSurfaceDecal(`${sc.name}_emblem`, m, matCoinDecal, [dSc, dSc], {
                    face: '+y', shape: 'circle', surfaceOffset: 0.0038, parent: m
                });
            }
        }
    }

    if (hasLeatherPouch) {
        const pouchGroup = makeGroup('treasure_pouch_group');
        pouchGroup.position.set(L.pouchX, 0, L.pouchZ);
        pouchGroup.rotation.y = 0.42;

        const rP = L.rPouch;
        const hP = L.pouchH;
        const pouchBodyGeo = makeLatheProfile([
            [0, 0],
            [rP * 0.68, 0],
            [rP * 0.96, hP * 0.14],
            [rP * 1.04, hP * 0.36],
            [rP * 0.92, hP * 0.56],
            [rP * 0.56, hP * 0.72],
            [rP * 0.48, hP * 0.78],
            [rP * 0.66, hP * 0.94],
            [rP * 0.72, hP],
            [rP * 0.54, hP],
            [rP * 0.40, hP * 0.76],
            [0, hP * 0.74]
        ], 20);
        const pouchBody = markNamedPart(makeMesh('treasure_pouch_body', pouchBodyGeo, matPouch));
        pouchGroup.add(pouchBody);
        pouchBodyGeo.dispose();

        const cinchY = hP * 0.75;
        const rCinch = rP * 0.52;
        const cinchPts = [];
        for (let k = 0; k <= 16; k++) {
            const a = (k / 16) * Math.PI * 2;
            cinchPts.push([Math.cos(a) * rCinch, cinchY + Math.sin(a * 3) * 0.003 * S, Math.sin(a) * rCinch]);
        }
        const cinchGeo = makeTaperedTube(cinchPts, 0.0085 * S, 18, 8, { closed: true });
        pouchGroup.add(markNamedPart(makeMesh('pouch_drawstring_cinch', cinchGeo, matCord)));
        cinchGeo.dispose();

        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const tailPts = [
                [sgn * 0.008 * S, cinchY, rCinch],
                [sgn * 0.026 * S, cinchY - 0.026 * S, rCinch + 0.024 * S],
                [sgn * 0.036 * S, cinchY - 0.062 * S, rCinch + 0.036 * S]
            ];
            const tailGeo = makeTaperedTube(tailPts, [0.007 * S, 0.006 * S, 0.0055 * S], 10, 6);
            pouchGroup.add(makeMesh(`pouch_cord_tail_${sideTag}`, tailGeo, matCord));
            tailGeo.dispose();

            const beadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, 0], [0.009 * S, 0.004 * S], [0.011 * S, 0.012 * S], [0.007 * S, 0.019 * S], [0, 0.020 * S]
            ], 10));
            const bead = makeMesh(`pouch_tassel_bead_${sideTag}`, beadGeo, matBrass);
            bead.position.set(sgn * 0.036 * S, cinchY - 0.078 * S, rCinch + 0.036 * S);
            pouchGroup.add(bead);
            beadGeo.dispose();
        }

        const eyeletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.006 * S, -0.004 * S], [0.011 * S, -0.004 * S], [0.011 * S, 0.004 * S], [0.006 * S, 0.004 * S]
        ], 10));
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const ey = makeMesh(`pouch_grommet_${i + 1}`, eyeletGeo, matBrass);
            ey.position.set(Math.cos(a) * rP * 0.56, cinchY + 0.018 * S, Math.sin(a) * rP * 0.56);
            ey.rotation.z = Math.PI * 0.5;
            ey.rotation.y = -a;
            pouchGroup.add(ey);
        }
        eyeletGeo.dispose();

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.028 * S, 0.012 * S, 0.004 * S, 2, 2.4));
        const clasp = makeMesh('pouch_cord_clasp', claspGeo, matBrass);
        clasp.position.set(0, cinchY - 0.004 * S, rCinch + 0.006 * S);
        pouchGroup.add(clasp);
        claspGeo.dispose();

        const peekCoin = makeMesh('pouch_peek_doubloon', coinGeo, matGold);
        peekCoin.position.set(0.008 * S, hP * 0.78, 0.006 * S);
        peekCoin.rotation.set(0.52, 0.3, -0.25);
        pouchGroup.add(peekCoin);

        animGroup.add(pouchGroup);
    }

    if (hasTreasureGems) {
        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [L.stackAX, L.coreY, L.stackAZ], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0.0 }
        });

        const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.028 * S], [0.026 * S, -0.028 * S], [0.032 * S, -0.014 * S],
            [0.024 * S, -0.010 * S], [0, -0.018 * S]
        ], 8));
        corePivot.add(makeMesh('crown_gem_bezel', bezelGeo, matBrass));
        bezelGeo.dispose();

        const rawCrownGeo = new THREE.OctahedronGeometry(0.030 * S, 0);
        rawCrownGeo.scale(1.0, 1.25, 1.0);
        const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(rawCrownGeo));
        const crownGem = markNamedPart(makeMesh('crown_treasure_gem', crownGemGeo, matGem, false));
        crownGem.position.set(0, 0.004 * S, 0);
        corePivot.add(crownGem);
        crownGemGeo.dispose();

        const rawSideGeo = new THREE.OctahedronGeometry(0.020 * S, 0);
        rawSideGeo.scale(1.15, 0.85, 1.15);
        const sideGemGeo = bakeConvexEdgeHighlight(makeFaceted(rawSideGeo));
        const gemPlacements = [
            { name: 'gem_accent_front', x: -0.048 * S, y: 0.016 * S, z: 0.132 * S, rot: [0.18, 0.55, 0.12] },
            { name: 'gem_accent_side', x: 0.126 * S, y: 0.016 * S, z: 0.068 * S, rot: [-0.15, 1.20, 0.22] }
        ];
        for (const gp of gemPlacements) {
            const gm = makeMesh(gp.name, sideGemGeo, matGem, false);
            gm.position.set(gp.x, gp.y, gp.z);
            gm.rotation.set(gp.rot[0], gp.rot[1], gp.rot[2]);
            animGroup.add(gm);
        }
        sideGemGeo.dispose();
    }

    coinGeo.dispose();
    heroCoinGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.hoardCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_doubloons_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}