// Asset: gold_coin | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'gold_coin',
    name: 'Gold Coin',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'currency_token'],
    sceneTags: ['coin', 'gold', 'currency', 'treasure', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        metalFinish: { type: 'select', group: 'style', default: 'royal_gold', options: ['royal_gold', 'ancient_bronze', 'platinum_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coinThickness: { type: 'number', group: 'proportion', default: 0.082, min: 0.055, max: 0.115, step: 0.01 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        hasAuraRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Gold Mint',
            values: { metalFinish: 'royal_gold', accentColor: '', coinThickness: 0.082, hasDisplayStand: true, hasAuraRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Loose Pocket Coin',
            values: { metalFinish: 'ancient_bronze', accentColor: '', coinThickness: 0.055, hasDisplayStand: false, hasAuraRing: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Sovereign Medallion',
            values: { metalFinish: 'royal_gold', accentColor: '#FF9E2C', coinThickness: 0.115, hasDisplayStand: true, hasAuraRing: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Luminous Astral Mint',
            values: { metalFinish: 'platinum_mint', accentColor: '#00E5FF', coinThickness: 0.085, hasDisplayStand: true, hasAuraRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Floating Ruby Token',
            values: { metalFinish: 'platinum_mint', accentColor: '#FF3B6B', coinThickness: 0.075, hasDisplayStand: false, hasAuraRing: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['treasure_pouch_bundle', 'royal_gem_cluster', 'golden_chalice_relic', 'merchant_scale_prop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeCogPoints,
        makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        mountPivotAtLocal, makeOffsetGroup, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const metalFinish = pick(options.metalFinish, ['royal_gold', 'ancient_bronze', 'platinum_mint'], 'royal_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coinThickness = clamp(options.coinThickness, 0.055, 0.115, 0.082);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const hasAuraRing = options.hasAuraRing !== undefined ? Boolean(options.hasAuraRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ metalFinish, accentColor, coinThickness, hasDisplayStand, hasAuraRing, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: 'legendary'
    });

    const PALETTES = {
        royal_gold: {
            gold: '#E5B23E', field: '#C89228', patina: '#6E4726',
            gem: '#FF9E2C', velvet: '#9E2A3B', wood: '#5A3A22', ink: '#5C3A14'
        },
        ancient_bronze: {
            gold: '#C48446', field: '#9E6632', patina: '#3E5954',
            gem: '#34D399', velvet: '#2E4C5E', wood: '#4A311E', ink: '#3B2818'
        },
        platinum_mint: {
            gold: '#D4DEE8', field: '#A6B5C6', patina: '#3A4658',
            gem: '#00E5FF', velvet: '#2F4D8F', wood: '#3A3F4A', ink: '#2B3545'
        }
    };
    const pal = PALETTES[metalFinish] || PALETTES.royal_gold;
    const gemHex = resolveHex(accentColor, pal.gem);

    const rCoinVal = 0.168 * S;
    const coinThickVal = coinThickness * S;
    const plinthHVal = hasDisplayStand ? 0.056 * S : 0;
    const centerYVal = hasDisplayStand ? plinthHVal + rCoinVal - 0.012 * S : rCoinVal;

    const L = strictLayout({
        S,
        rCoin: rCoinVal,
        rField: rCoinVal * 0.78,
        rEnamelOuter: rCoinVal * 0.77,
        rEnamelInner: rCoinVal * 0.67,
        rDecal: rCoinVal * 0.62,
        rRingInner: rCoinVal + 0.036 * S,
        rRingOuter: rCoinVal + 0.052 * S,
        coinThick: coinThickVal,
        halfT: coinThickVal * 0.5,
        fieldZ: coinThickVal * 0.34,
        plinthH: plinthHVal,
        rPlinth: 0.155 * S,
        centerY: centerYVal,
        hasDisplayStand,
        hasAuraRing
    });

    const matGold = makeMat('mat_coin_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        aoAxis: 'radial_z', weathering: 'subtle'
    });
    const matField = makeMat('mat_coin_field', 'primary_surface', {
        color: pal.field, roughness: 0.44, metalness: 0.44, hdrMetalness: 0.74,
        aoAxis: 'radial_z', weathering: 'subtle'
    });
    const matPatina = makeMat('mat_coin_patina', 'secondary_trim', {
        color: pal.patina, roughness: 0.74, metalness: 0.14,
        aoAxis: 'radial_z', weathering: 'subtle'
    });
    const matGem = makeMat('mat_coin_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.18,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_stand_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });

    const drawMintFace = (ctx, w, h, isBack) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.clearRect(0, 0, w, h);

        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.94, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.008;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
        ctx.stroke();

        const ticks = 36;
        for (let i = 0; i < ticks; i++) {
            const a = (i / ticks) * Math.PI * 2;
            const r0 = r * (i % 3 === 0 ? 0.80 : 0.84);
            const r1 = r * 0.91;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx.stroke();
        }

        ctx.fillStyle = pal.gold;
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2 + Math.PI / 12;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68, w * 0.013, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.fillStyle = pal.ink;
        ctx.font = `bold ${Math.round(w * 0.072)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(isBack ? 'REX' : 'AURUM', cx, cy - r * 0.50, w * 0.48);
        ctx.fillText(isBack ? 'MMXXVI' : 'I · CROWN', cx, cy + r * 0.52, w * 0.52);
    };

    const matDecalFront = makeCanvasDecal('mat_coin_decal_front', (ctx, w, h) => drawMintFace(ctx, w, h, false), {
        size: 512, roughness: 0.48, metalness: 0.25, clipCircle: true, transparent: true, alphaTest: 0.15
    });
    const matDecalBack = makeCanvasDecal('mat_coin_decal_back', (ctx, w, h) => drawMintFace(ctx, w, h, true), {
        size: 512, roughness: 0.48, metalness: 0.25, clipCircle: true, transparent: true, alphaTest: 0.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.metalFinish] || PALETTES.royal_gold;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_coin_gold) matByName.mat_coin_gold.color.set(p.gold);
        if (matByName.mat_coin_field) matByName.mat_coin_field.color.set(p.field);
        if (matByName.mat_coin_patina) matByName.mat_coin_patina.color.set(p.patina);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(p.velvet);
        if (matByName.mat_coin_gem) {
            matByName.mat_coin_gem.color.set(g);
            setDayEmissive(matByName.mat_coin_gem, g, 0.28);
            setNightEmissive(matByName.mat_coin_gem, g, 1.45);
        }
    });

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.centerY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y' }
    });

    const rimBevel = 0.011 * S;
    const discGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -(L.fieldZ - 0.008 * S)],
        [L.rField, -(L.fieldZ - 0.008 * S)],
        [L.rField + 0.012 * S, -L.halfT],
        [L.rCoin - rimBevel, -L.halfT],
        [L.rCoin, -(L.halfT - rimBevel)],
        [L.rCoin, L.halfT - rimBevel],
        [L.rCoin - rimBevel, L.halfT],
        [L.rField + 0.012 * S, L.halfT],
        [L.rField, L.fieldZ - 0.008 * S],
        [0, L.fieldZ - 0.008 * S]
    ], 28));
    discGeo.rotateX(Math.PI * 0.5);
    const discMesh = markNamedPart(makeMesh('coin_disc_body', discGeo, matGold));
    corePivot.add(discMesh);
    discGeo.dispose();

    const fieldPlateGeo = makeLatheProfile([
        [0, -0.007 * S], [L.rField + 0.004 * S, -0.007 * S],
        [L.rField + 0.004 * S, 0.007 * S], [0, 0.007 * S]
    ], 24);
    fieldPlateGeo.rotateX(Math.PI * 0.5);
    const fieldFrontMesh = makeMesh('coin_field_front', fieldPlateGeo, matField);
    fieldFrontMesh.position.z = L.fieldZ - 0.007 * S;
    corePivot.add(fieldFrontMesh);
    const fieldBackMesh = makeMesh('coin_field_back', fieldPlateGeo, matField);
    fieldBackMesh.position.z = -(L.fieldZ - 0.007 * S);
    corePivot.add(fieldBackMesh);
    fieldPlateGeo.dispose();

    const milledPts = makeCogPoints(24, L.rCoin + 0.008 * S, L.rCoin - 0.008 * S, 0.44);
    const milledGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(milledPts, L.coinThick * 0.52, 0.004 * S, {
        axis: 'z', bevelSegments: 2
    }));
    corePivot.add(markNamedPart(makeMesh('coin_milled_edge', milledGeo, matGold)));
    milledGeo.dispose();

    const rimRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rField, 0], [L.rCoin - rimBevel * 0.85, 0],
        [L.rCoin - rimBevel * 1.1, 0.008 * S], [L.rField + 0.006 * S, 0.008 * S], [L.rField, 0]
    ], 28));
    rimRingGeo.rotateX(Math.PI * 0.5);
    const rimFront = makeMesh('coin_rim_front', rimRingGeo, matGold);
    rimFront.position.z = L.halfT - 0.002 * S;
    corePivot.add(rimFront);
    const rimBack = makeMesh('coin_rim_back', rimRingGeo, matGold);
    rimBack.rotation.y = Math.PI;
    rimBack.position.z = -(L.halfT - 0.002 * S);
    corePivot.add(rimBack);
    rimRingGeo.dispose();

    const enamelGeo = makeLatheProfile([
        [L.rEnamelInner, 0], [L.rEnamelOuter, 0],
        [L.rEnamelOuter - 0.003 * S, 0.008 * S], [L.rEnamelInner + 0.003 * S, 0.008 * S], [L.rEnamelInner, 0]
    ], 24);
    enamelGeo.rotateX(Math.PI * 0.5);
    const enamelFront = makeMesh('coin_enamel_ring_front', enamelGeo, matPatina);
    enamelFront.position.z = L.fieldZ - 0.002 * S;
    corePivot.add(enamelFront);
    const enamelBack = makeMesh('coin_enamel_ring_back', enamelGeo, matPatina);
    enamelBack.rotation.y = Math.PI;
    enamelBack.position.z = -(L.fieldZ - 0.002 * S);
    corePivot.add(enamelBack);
    enamelGeo.dispose();

    mountSurfaceDecal('coin_decal_front', fieldFrontMesh, matDecalFront, [L.rDecal * 2, L.rDecal * 2], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: corePivot
    });
    mountSurfaceDecal('coin_decal_back', fieldBackMesh, matDecalBack, [L.rDecal * 2, L.rDecal * 2], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: corePivot
    });

    const starPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2 - Math.PI * 0.5;
        const r = i % 2 === 0 ? L.rField * 0.62 : L.rField * 0.28;
        starPts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.018 * S, 0.004 * S, {
        axis: 'z', bevelSegments: 2
    }));
    const emblemFront = markNamedPart(makeMesh('coin_emblem_front', starGeo, matGold));
    emblemFront.position.z = L.fieldZ + 0.006 * S;
    corePivot.add(emblemFront);
    starGeo.dispose();

    const crownPts = [
        [-0.064 * S, -0.044 * S], [0.064 * S, -0.044 * S], [0.074 * S, 0.040 * S],
        [0.036 * S, 0.006 * S], [0, 0.064 * S], [-0.036 * S, 0.006 * S], [-0.074 * S, 0.040 * S]
    ];
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.018 * S, 0.004 * S, {
        axis: 'z', bevelSegments: 2
    }));
    const emblemBack = markNamedPart(makeMesh('coin_emblem_back', crownGeo, matGold));
    emblemBack.position.z = -(L.fieldZ + 0.006 * S);
    corePivot.add(emblemBack);
    crownGeo.dispose();

    const gemBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.030 * S, 0.012 * S], [0.022 * S, 0.012 * S], [0, 0.005 * S]
    ], 8));
    gemBezelGeo.rotateX(Math.PI * 0.5);
    const bezelFront = makeMesh('coin_gem_bezel_front', gemBezelGeo, matPatina);
    bezelFront.position.z = L.fieldZ + 0.013 * S;
    corePivot.add(bezelFront);
    const bezelBack = makeMesh('coin_gem_bezel_back', gemBezelGeo, matPatina);
    bezelBack.rotation.y = Math.PI;
    bezelBack.position.z = -(L.fieldZ + 0.013 * S);
    corePivot.add(bezelBack);
    gemBezelGeo.dispose();

    const rawGemGeo = new THREE.OctahedronGeometry(0.024 * S, 0);
    rawGemGeo.scale(1.0, 1.0, 0.62);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(rawGemGeo, true), 0.16);
    const gemFront = markNamedPart(makeMesh('coin_gem_front', gemGeo, matGem));
    gemFront.position.z = L.fieldZ + 0.022 * S;
    corePivot.add(gemFront);
    const gemBack = markNamedPart(makeMesh('coin_gem_back', gemGeo, matGem));
    gemBack.position.z = -(L.fieldZ + 0.022 * S);
    corePivot.add(gemBack);
    gemGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    const rBead = (L.rField + L.rCoin - rimBevel) * 0.5;
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const bx = Math.cos(a) * rBead;
        const by = Math.sin(a) * rBead;
        const beadF = makeMesh(`coin_rim_bead_f_${i + 1}`, beadGeo, matGold);
        beadF.position.set(bx, by, L.halfT + 0.004 * S);
        corePivot.add(beadF);
        const beadB = makeMesh(`coin_rim_bead_b_${i + 1}`, beadGeo, matGold);
        beadB.position.set(bx, by, -(L.halfT + 0.004 * S));
        corePivot.add(beadB);
    }
    beadGeo.dispose();

    if (L.hasDisplayStand) {
        const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rPlinth, 0], [L.rPlinth * 0.96, L.plinthH * 0.72],
            [L.rPlinth * 0.84, L.plinthH], [0, L.plinthH]
        ], 8));
        animGroup.add(markNamedPart(makeMesh('stand_plinth_base', plinthGeo, matWood)));
        plinthGeo.dispose();

        const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rPlinth * 0.92, L.plinthH * 0.18], [L.rPlinth * 1.03, L.plinthH * 0.24],
            [L.rPlinth * 1.03, L.plinthH * 0.56], [L.rPlinth * 0.92, L.plinthH * 0.62]
        ], 8));
        animGroup.add(makeMesh('stand_brass_collar', collarGeo, matGold));
        collarGeo.dispose();

        const velvetGeo = makeRoundedBox(L.rPlinth * 1.16, 0.018 * S, L.coinThick * 1.65, 0.006 * S, 2, 2.3);
        const velvetMesh = markNamedPart(makeMesh('stand_velvet_pad', velvetGeo, matVelvet));
        velvetMesh.position.set(0, L.plinthH + 0.004 * S, 0);
        animGroup.add(velvetMesh);
        velvetGeo.dispose();

        const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.056 * S, 0.022 * S, 0.006 * S, 2, 2.2));
        for (const [tag, zSign] of [['f', 1], ['b', -1]]) {
            const prong = makeMesh(`stand_cradle_${tag}`, prongGeo, matGold);
            prong.position.set(0, L.plinthH + 0.022 * S, zSign * (L.halfT + 0.014 * S));
            prong.rotation.x = -zSign * 0.14;
            animGroup.add(prong);
        }
        prongGeo.dispose();

        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.024 * S, 0.010 * S, 0.003 * S, 1, 2.4));
        const plaque = makeMesh('stand_front_plaque', plaqueGeo, matGold);
        plaque.position.set(0, L.plinthH * 0.44, L.rPlinth * 0.96);
        animGroup.add(plaque);
        plaqueGeo.dispose();
    }

    if (L.hasAuraRing) {
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.centerY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.75 }
        });
        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.22, 0, -0.18], pos: [0, 0, 0] });

        const haloGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRingInner, -0.006 * S], [L.rRingOuter, -0.004 * S],
            [L.rRingOuter, 0.004 * S], [L.rRingInner, 0.006 * S], [L.rRingInner, -0.006 * S]
        ], 32));
        const haloMesh = markNamedPart(makeMesh('aura_halo_ring', haloGeo, matGem, false));
        haloMesh.userData.allowFloat = true;
        ringOffset.add(haloMesh);
        haloGeo.dispose();

        const rawGlintGeo = new THREE.OctahedronGeometry(0.014 * S, 0);
        rawGlintGeo.scale(0.65, 1.35, 0.65);
        const glintGeo = makeFaceted(rawGlintGeo, true);
        const rGlint = (L.rRingInner + L.rRingOuter) * 0.5;
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5 + Math.PI * 0.25;
            const glint = makeMesh(`aura_glint_${i + 1}`, glintGeo, matGem, false);
            glint.position.set(Math.cos(a) * rGlint, 0.016 * S * (i % 2 === 0 ? 1 : -1), Math.sin(a) * rGlint);
            glint.userData.allowFloat = true;
            ringOffset.add(glint);
        }
        glintGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_gold_coin_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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