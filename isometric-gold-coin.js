// Asset: isometric_gold_coin | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Isometric collectible gold coin pickup with milled rim, embossed star crest,
// optional velvet display plinth with mini coin stack, and orbiting sparkle halo.

export const meta = {
    id: 'isometric_gold_coin',
    name: 'Isometric Coin Prop',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'currency_drop'],
    sceneTags: ['coin', 'gold', 'isometric', 'loot', 'pickup', 'currency', 'collectible', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        thicknessRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 },
        hasDisplayPlinth: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Imperial Gold Coin',
            values: { rarity: 'legendary', accentColor: '', thicknessRatio: 1.0, hasDisplayPlinth: true, hasOrbitRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Silver Coin',
            values: { rarity: 'rare', accentColor: '', thicknessRatio: 0.75, hasDisplayPlinth: false, hasOrbitRing: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Sovereign Medallion',
            values: { rarity: 'legendary', accentColor: '', thicknessRatio: 1.30, hasDisplayPlinth: true, hasOrbitRing: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Luminous Relic Coin',
            values: { rarity: 'epic', accentColor: '#00E5FF', thicknessRatio: 1.05, hasDisplayPlinth: true, hasOrbitRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Floating Arcade Coin',
            values: { rarity: 'epic', accentColor: '#FF3B6B', thicknessRatio: 1.15, hasDisplayPlinth: false, hasOrbitRing: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_elixir_flask', 'isometric_gem_crystal', 'royal_coin_pouch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, inferPropVfxRoleProfile,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const thicknessRatio = clamp(options.thicknessRatio, 0.75, 1.35, 1.0);
    const hasDisplayPlinth = options.hasDisplayPlinth !== undefined ? Boolean(options.hasDisplayPlinth) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, thicknessRatio, hasDisplayPlinth, hasOrbitRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { metal: '#C4D0DC', field: '#9BA8B8', trim: '#536275', velvet: '#274E8F', gem: '#00E5FF', decalInk: '#5E6E82' },
        epic: { metal: '#E0C8F5', field: '#B494D6', trim: '#594278', velvet: '#5D2A7A', gem: '#FF3B6B', decalInk: '#6E4C94' },
        legendary: { metal: '#F0BD46', field: '#CE9228', trim: '#8A5B1E', velvet: '#8C2332', gem: '#FF9E2C', decalInk: '#9C6818' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const gemHex = resolveHex(accentColor, pal.gem);

    const rCoin = 0.172 * S;
    const rimHalfT = 0.024 * S * thicknessRatio;
    const innerHalfT = Math.max(0.008 * S, rimHalfT - 0.009 * S);
    const plinthH = 0.056 * S;
    const L = strictLayout({
        S,
        rCoin,
        rInner: rCoin * 0.78,
        rimHalfT,
        innerHalfT,
        plinthH,
        rPlinth: rCoin * 1.18,
        coinCenterY: hasDisplayPlinth ? (plinthH + 0.010 * S + rCoin) : rCoin,
        rRing: rCoin + 0.046 * S,
        rGem: 0.028 * S,
        rMini: 0.042 * S
    });

    const matGold = makeMat('mat_coin_gold', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_y', weathering: roleProfile.weatheringPreset
    });
    const matField = makeMat('mat_coin_field', 'primary_surface', {
        color: pal.field, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82,
        aoAxis: 'radial_y'
    });
    const matTrim = makeMat('mat_coin_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matPlinthStone = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: '#49505C', roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matVelvet = makeMat('mat_plinth_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matCoreGem = makeMat('mat_coin_core_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.16,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.35,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matMintDecal = makeCanvasDecal('mat_coin_mint_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.46;
        ctx.clearRect(0, 0, w, h);

        ctx.strokeStyle = pal.decalInk;
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.92, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = pal.decalInk;
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * rMax * 0.80, cy + Math.sin(a) * rMax * 0.80, w * 0.015, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.strokeStyle = pal.decalInk;
        ctx.lineWidth = w * 0.014;
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2 + Math.PI / 12;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rMax * 0.38, cy + Math.sin(a) * rMax * 0.38);
            ctx.lineTo(cx + Math.cos(a) * rMax * 0.68, cy + Math.sin(a) * rMax * 0.68);
            ctx.stroke();
        }

        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.36, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 512, clipCircle: true, roughness: 0.34, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_coin_gold) matByName.mat_coin_gold.color.set(p.metal);
        if (matByName.mat_coin_field) matByName.mat_coin_field.color.set(p.field);
        if (matByName.mat_coin_trim) matByName.mat_coin_trim.color.set(p.trim);
        if (matByName.mat_plinth_velvet) matByName.mat_plinth_velvet.color.set(p.velvet);
        if (matByName.mat_coin_core_gem) {
            matByName.mat_coin_core_gem.color.set(g);
            setDayEmissive(matByName.mat_coin_core_gem, g, 0.35);
            setNightEmissive(matByName.mat_coin_core_gem, g, 1.45);
        }
    });

    // ---- 1. Core Coin Assembly (core_pivot) ----
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coinCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: hasDisplayPlinth ? 0 : 0.018 * S, bobHz: 0.85 }
    });
    const coreHost = makeOffsetGroup(corePivot, 'core_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const radialSeg = lodSeg(32, 16);
    const webHalfT = Math.max(0.004 * S, L.innerHalfT - 0.004 * S);
    const rimGeo = makeLatheProfile([
        [0, -webHalfT],
        [L.rInner - 0.008 * S, -webHalfT],
        [L.rInner + 0.004 * S, -L.rimHalfT],
        [L.rCoin - 0.012 * S, -L.rimHalfT],
        [L.rCoin, -L.rimHalfT * 0.68],
        [L.rCoin, L.rimHalfT * 0.68],
        [L.rCoin - 0.012 * S, L.rimHalfT],
        [L.rInner + 0.004 * S, L.rimHalfT],
        [L.rInner - 0.008 * S, webHalfT],
        [0, webHalfT]
    ], radialSeg);
    rimGeo.rotateX(Math.PI * 0.5);
    const rimMesh = markNamedPart(makeMesh('coin_outer_rim', bakeConvexEdgeHighlight(rimGeo, 0.14), matGold));
    coreHost.add(rimMesh);
    rimGeo.dispose();

    const fieldGeo = makeLatheProfile([
        [0, -L.innerHalfT],
        [L.rInner - 0.005 * S, -L.innerHalfT],
        [L.rInner + 0.002 * S, -L.innerHalfT * 0.72],
        [L.rInner + 0.002 * S, L.innerHalfT * 0.72],
        [L.rInner - 0.005 * S, L.innerHalfT],
        [0, L.innerHalfT]
    ], radialSeg);
    fieldGeo.rotateX(Math.PI * 0.5);
    const fieldMesh = markNamedPart(makeMesh('coin_inner_field', fieldGeo, matField));
    coreHost.add(fieldMesh);
    fieldGeo.dispose();

    // Milled perimeter reeds (12 chunky beveled grip notches)
    const reedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, L.rimHalfT * 1.48, 0.005 * S, 1, 2.3), 0.10);
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2 + Math.PI / 12;
        const reed = makeMesh(`coin_rim_reed_${i + 1}`, reedGeo, matGold);
        reed.position.set(Math.cos(ang) * (L.rCoin - 0.004 * S), Math.sin(ang) * (L.rCoin - 0.004 * S), 0);
        reed.rotation.z = ang;
        coreHost.add(reed);
    }
    reedGeo.dispose();

    // 4 Cardinal Rim Rivets
    const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.016 * S, L.rimHalfT * 1.72, 0.005 * S, 1, 2.4), 0.12);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const stud = makeMesh(`coin_cardinal_stud_${i + 1}`, studGeo, matTrim);
        stud.position.set(Math.cos(ang) * (L.rCoin - 0.014 * S), Math.sin(ang) * (L.rCoin - 0.014 * S), 0);
        stud.rotation.z = ang;
        coreHost.add(stud);
    }
    studGeo.dispose();

    // Front (+Z) and Back (-Z) Relief Emblems, Collars, Centerpiece Gems & Mint Decals
    const starPts = [];
    const rStarOuter = L.rInner * 0.58;
    const rStarInner = L.rInner * 0.24;
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI * 0.5;
        const r = i % 2 === 0 ? rStarOuter : rStarInner;
        starPts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    const starDepth = 0.009 * S;
    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, starDepth, 0.003 * S, {
        axis: 'z', bevelSegments: 2, smoothBevel: true
    }), 0.14);

    const collarGeo = new THREE.TorusGeometry(L.rInner * 0.84, 0.006 * S, 8, lodSeg(24, 14));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), 0.16);
    gemGeo.scale(1.0, 1.12, 0.58);

    for (const [sideTag, sgn] of [['front', 1], ['back', -1]]) {
        const faceZ = sgn * L.innerHalfT;

        const collar = makeMesh(`coin_collar_${sideTag}`, collarGeo, matGold);
        collar.position.set(0, 0, faceZ + sgn * 0.002 * S);
        coreHost.add(collar);

        const emblem = markNamedPart(makeMesh(`coin_emblem_${sideTag}`, starGeo, matGold));
        emblem.position.set(0, 0, faceZ + sgn * (starDepth * 0.35));
        coreHost.add(emblem);

        const gem = markNamedPart(makeMesh(`coin_core_gem_${sideTag}`, gemGeo, matCoreGem));
        gem.position.set(0, 0, faceZ + sgn * (starDepth * 0.82));
        coreHost.add(gem);

        mountSurfaceDecal(`coin_mint_decal_${sideTag}`, fieldMesh, matMintDecal, [L.rInner * 1.70, L.rInner * 1.70], {
            face: sgn > 0 ? '+z' : '-z',
            shape: 'circle',
            surfaceOffset: 0.0035,
            parent: coreHost
        });
    }
    starGeo.dispose();
    collarGeo.dispose();
    gemGeo.dispose();

    // ---- 2. Optional Isometric Velvet Display Plinth & Side Mini-Coin Stack ----
    if (hasDisplayPlinth) {
        const octPts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
            octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
        }
        const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.008 * S, {
            axis: 'y', bevelSegments: 2, smoothBevel: true
        }), 0.08);
        const plinthMesh = markNamedPart(makeMesh('plinth_stone_base', plinthGeo, matPlinthStone));
        plinthMesh.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinthMesh);
        plinthGeo.dispose();

        const trimPts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
            trimPts.push([Math.cos(a) * (L.rPlinth * 0.90), Math.sin(a) * (L.rPlinth * 0.90)]);
        }
        const trimBandH = 0.014 * S;
        const trimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(trimPts, trimBandH, 0.004 * S, {
            axis: 'y', bevelSegments: 2, smoothBevel: true
        }), 0.12);
        const trimMesh = makeMesh('plinth_trim_band', trimGeo, matTrim);
        trimMesh.position.set(0, L.plinthH + trimBandH * 0.15, 0);
        animGroup.add(trimMesh);
        trimGeo.dispose();

        const velvetGeo = makeRoundedBox(L.rPlinth * 1.32, 0.018 * S, L.rPlinth * 1.10, 0.007 * S, 2, 2.35);
        const velvetMesh = markNamedPart(makeMesh('plinth_velvet_pad', velvetGeo, matVelvet));
        velvetMesh.position.set(0, L.plinthH + 0.008 * S, 0);
        animGroup.add(velvetMesh);
        velvetGeo.dispose();

        // Twin brass saddle brackets gripping lower coin rim cleanly
        const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.052 * S, L.rimHalfT * 2.55, 0.006 * S, 2, 2.3), 0.12);
        for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
            const cradle = makeMesh(`plinth_cradle_${tag}`, cradleGeo, matTrim);
            cradle.position.set(sgn * (L.rCoin * 0.34), L.plinthH + 0.026 * S, 0);
            cradle.rotation.z = sgn * 0.24;
            animGroup.add(cradle);
        }
        cradleGeo.dispose();

        // 4 Corner Rivets on Plinth Bevel
        const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const rivet = makeMesh(`plinth_corner_rivet_${i + 1}`, rivetGeo, matGold);
            rivet.position.set(Math.cos(a) * L.rPlinth * 0.86, L.plinthH + 0.006 * S, Math.sin(a) * L.rPlinth * 0.86);
            animGroup.add(rivet);
        }
        rivetGeo.dispose();

        // Asymmetric Miniature Coin Stack tucked on front-left (+X, +Z) plinth corner
        const miniH = 0.012 * S;
        const miniGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rMini * 0.92, 0], [L.rMini, miniH * 0.28],
            [L.rMini, miniH * 0.72], [L.rMini * 0.92, miniH], [0, miniH]
        ], 16), 0.12);
        const stackBaseX = L.rPlinth * 0.46;
        const stackBaseZ = L.rPlinth * 0.38;
        for (let i = 0; i < 3; i++) {
            const mc = makeMesh(`plinth_mini_coin_${i + 1}`, miniGeo, matGold);
            const jx = (rand() - 0.5) * 0.010 * S;
            const jz = (rand() - 0.5) * 0.010 * S;
            mc.position.set(stackBaseX + jx, L.plinthH + 0.013 * S + i * (miniH - 0.001 * S), stackBaseZ + jz);
            mc.rotation.y = (rand() - 0.5) * 0.45;
            animGroup.add(mc);
        }
        miniGeo.dispose();
    }

    // ---- 3. Optional Orbiting Halo Ring & Sparkle Pips (ring_1_pivot) ----
    if (hasOrbitRing) {
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coinCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -24, spinAxis: 'y' }
        });
        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.38, 0, -0.24], pos: [0, 0, 0] });

        const haloGeo = new THREE.TorusGeometry(L.rRing, 0.007 * S, 8, lodSeg(32, 18));
        haloGeo.rotateX(Math.PI * 0.5);
        const haloMesh = markNamedPart(makeMesh('orbit_halo_ring', haloGeo, matGold, false));
        haloMesh.userData.allowFloat = true;
        ringOffset.add(haloMesh);
        haloGeo.dispose();

        const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), 0.15);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const pip = makeMesh(`orbit_sparkle_pip_${i + 1}`, pipGeo, matCoreGem, false);
            pip.position.set(Math.cos(ang) * L.rRing, 0, Math.sin(ang) * L.rRing);
            pip.scale.set(0.85, 1.35, 0.85);
            pip.userData.allowFloat = true;
            ringOffset.add(pip);
        }
        pipGeo.dispose();
    }

    // ---- 4. Sockets & Colliders ----
    addSocket('pickup_center', animGroup, [0, L.coinCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_coin_pickup', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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