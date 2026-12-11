// Asset: arena_bronze_coin | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted collectible gladiator bronze coin with dual-face relief, forged rim lugs, crown clasp, and orbiting victory ring.

export const meta = {
    id: 'arena_bronze_coin',
    name: 'Arena Bronze Coin',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'currency_coin'],
    sceneTags: ['coin', 'bronze', 'arena', 'gladiator', 'loot', 'pickup', 'currency', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'aged_bronze', options: ['aged_bronze', 'gladiator_copper', 'imperial_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coinThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        hasCrownCrest: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arena Bronze Coin', values: { finish: 'aged_bronze', accentColor: '', coinThickness: 1.0, hasCrownCrest: true, hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Arena Token', values: { finish: 'gladiator_copper', accentColor: '', coinThickness: 0.75, hasCrownCrest: false, hasOrbitRing: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Champion Heavy Medallion', values: { finish: 'imperial_brass', accentColor: '', coinThickness: 1.35, hasCrownCrest: true, hasOrbitRing: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Ember-Lit Arena Coin', values: { finish: 'aged_bronze', accentColor: '#FF9E2C', coinThickness: 1.05, hasCrownCrest: true, hasOrbitRing: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Crowned Bare Coin', values: { finish: 'gladiator_copper', accentColor: '#00E5FF', coinThickness: 1.15, hasCrownCrest: true, hasOrbitRing: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arena_silver_coin', 'arena_gold_trophy_coin', 'gladiator_loot_pouch', 'colosseum_reward_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['aged_bronze', 'gladiator_copper', 'imperial_brass'], 'aged_bronze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coinThickness = clamp(options.coinThickness, 0.75, 1.35, 1.0);
    const hasCrownCrest = options.hasCrownCrest !== undefined ? Boolean(options.hasCrownCrest) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ finish, accentColor, coinThickness, hasCrownCrest, hasOrbitRing, nightMode, scale: S });

    const rarityMap = { aged_bronze: 'epic', gladiator_copper: 'rare', imperial_brass: 'legendary' };
    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: rarityMap[finish] || 'epic'
    });

    const PALETTES = {
        aged_bronze: { bronze: '#B5723C', patina: '#4A433B', brass: '#DCA854', leather: '#5A3A22', glow: '#FF9E2C' },
        gladiator_copper: { bronze: '#C46842', patina: '#3E4C47', brass: '#E2B46E', leather: '#4D3224', glow: '#00E5FF' },
        imperial_brass: { bronze: '#CE9844', patina: '#524436', brass: '#F0C96A', leather: '#623828', glow: '#FF4B5C' }
    };
    const pal = PALETTES[finish] || PALETTES.aged_bronze;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rCoin = 0.195 * S;
    const coinThick = 0.068 * S * coinThickness;
    const halfT = coinThick * 0.5;
    const recessDepth = 0.010 * S;
    const L = strictLayout({
        S,
        rCoin,
        rRimInner: rCoin * 0.82,
        rInnerField: rCoin * 0.76,
        rBezelOuter: rCoin * 0.74,
        rBezelInner: rCoin * 0.67,
        rShieldBoss: rCoin * 0.36,
        rBackHub: rCoin * 0.34,
        coinThick,
        halfT,
        fieldZ: halfT - recessDepth,
        coinCenterY: rCoin + 0.008 * S,
        rOrbitInner: rCoin + 0.056 * S,
        rOrbitOuter: rCoin + 0.070 * S,
        rGem: 0.022 * S,
        hasCrownCrest,
        hasOrbitRing
    });

    const matBronzeMain = makeMat('mat_coin_bronze', 'primary_surface', {
        color: pal.bronze, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', aoAxis: 'radial_y', weathering: roleProfile.weatheringPreset
    });
    const matBronzePatina = makeMat('mat_coin_patina', 'secondary_trim', {
        color: pal.patina, roughness: 0.78, metalness: 0.14, microKind: 'stone', aoAxis: 'radial_y'
    });
    const matBrassTrim = makeMat('mat_coin_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matLeather = makeMat('mat_coin_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matEmissiveCore = makeMat('mat_coin_ember', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matOrbitRing = makeMat('mat_coin_orbit_ring', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });

    const drawArenaCrest = (ctx, w, h, isBack) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.48;
        ctx.fillStyle = '#5C3B21';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#E6B862';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#C98A46';
        ctx.lineWidth = w * 0.018;
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rad * 0.68, cy + Math.sin(a) * rad * 0.68);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.80, cy + Math.sin(a) * rad * 0.80);
            ctx.stroke();
        }

        ctx.fillStyle = '#F3CC7A';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        if (!isBack) {
            ctx.font = `bold ${Math.round(w * 0.26)}px Georgia, serif`;
            ctx.fillText('I', cx, cy - h * 0.04, w * 0.42);
            ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
            ctx.fillText('ARENA', cx, cy + h * 0.22, w * 0.58);
        } else {
            ctx.font = `bold ${Math.round(w * 0.22)}px Georgia, serif`;
            ctx.fillText('V', cx, cy - h * 0.05, w * 0.42);
            ctx.font = `bold ${Math.round(w * 0.10)}px sans-serif`;
            ctx.fillText('VICTOR', cx, cy + h * 0.22, w * 0.58);
        }
    };

    const matFrontDecal = makeCanvasDecal('mat_coin_front_decal', (ctx, w, h) => drawArenaCrest(ctx, w, h, false), {
        size: 512, clipCircle: true, roughness: 0.36, metalness: 0.38
    });
    const matBackDecal = makeCanvasDecal('mat_coin_back_decal', (ctx, w, h) => drawArenaCrest(ctx, w, h, true), {
        size: 512, clipCircle: true, roughness: 0.36, metalness: 0.38
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.aged_bronze;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_coin_bronze) matByName.mat_coin_bronze.color.set(p.bronze);
        if (matByName.mat_coin_patina) matByName.mat_coin_patina.color.set(p.patina);
        if (matByName.mat_coin_brass) matByName.mat_coin_brass.color.set(p.brass);
        if (matByName.mat_coin_leather) matByName.mat_coin_leather.color.set(p.leather);
        if (matByName.mat_coin_orbit_ring) matByName.mat_coin_orbit_ring.color.set(p.brass);
        if (matByName.mat_coin_ember) {
            matByName.mat_coin_ember.color.set(g);
            setDayEmissive(matByName.mat_coin_ember, g, 0.28);
            setNightEmissive(matByName.mat_coin_ember, g, 1.45);
        }
    });

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coinCenterY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'y' }
    });

    const rimBevel = 0.008 * S;
    const coinDiscGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.fieldZ],
        [L.rInnerField, -L.fieldZ],
        [L.rRimInner, -L.halfT],
        [L.rCoin - rimBevel, -L.halfT],
        [L.rCoin, -(L.halfT - rimBevel)],
        [L.rCoin, L.halfT - rimBevel],
        [L.rCoin - rimBevel, L.halfT],
        [L.rRimInner, L.halfT],
        [L.rInnerField, L.fieldZ],
        [0, L.fieldZ]
    ], 28));
    coinDiscGeo.rotateX(Math.PI * 0.5);
    corePivot.add(markNamedPart(makeMesh('coin_main_disc', coinDiscGeo, matBronzeMain)));
    coinDiscGeo.dispose();

    for (const [tag, sgn] of [['front', 1], ['back', -1]]) {
        const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBezelInner, L.fieldZ - 0.003 * S],
            [L.rBezelOuter, L.fieldZ - 0.003 * S],
            [L.rBezelOuter - 0.004 * S, L.fieldZ + 0.007 * S],
            [L.rBezelInner + 0.004 * S, L.fieldZ + 0.007 * S],
            [L.rBezelInner, L.fieldZ - 0.003 * S]
        ], 24));
        bezelGeo.rotateX(sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5);
        corePivot.add(markNamedPart(makeMesh(`coin_bezel_ring_${tag}`, bezelGeo, matBronzePatina)));
        bezelGeo.dispose();
    }

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.018 * S, L.coinThick * 0.72, 0.004 * S, 2, 2.3));
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2 + Math.PI / 12;
        const lug = makeMesh(`coin_edge_lug_${i + 1}`, lugGeo, matBrassTrim);
        lug.position.set(Math.cos(ang) * (L.rCoin - 0.001 * S), Math.sin(ang) * (L.rCoin - 0.001 * S), 0);
        lug.rotation.z = ang;
        corePivot.add(lug);
    }
    lugGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, L.coinThick + 0.014 * S, 0.005 * S, 2, 2.3));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const clampMesh = makeMesh(`coin_cardinal_clamp_${i + 1}`, clampGeo, matBronzePatina);
        clampMesh.position.set(Math.cos(ang) * (L.rCoin - 0.008 * S), Math.sin(ang) * (L.rCoin - 0.008 * S), 0);
        clampMesh.rotation.z = ang;
        corePivot.add(clampMesh);
    }
    clampGeo.dispose();

    const bladePts = [
        [-0.014 * S, -0.105 * S], [0.014 * S, -0.105 * S],
        [0.018 * S, 0.072 * S], [0, 0.118 * S], [-0.018 * S, 0.072 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.007 * S, 0.0025 * S, { bevelSegments: 2 }));
    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.014 * S, 0.011 * S, 0.003 * S, 2, 2.3));
    for (const [side, tilt, zOff] of [['l', 0.62, 0.005 * S], ['r', -0.62, 0.011 * S]]) {
        const blade = markNamedPart(makeMesh(`coin_front_blade_${side}`, bladeGeo, matBrassTrim));
        blade.position.set(0, 0, L.fieldZ + zOff);
        blade.rotation.z = tilt;
        corePivot.add(blade);

        const gx = Math.sin(tilt) * 0.068 * S;
        const gy = -Math.cos(tilt) * 0.068 * S;
        const guard = makeMesh(`coin_front_guard_${side}`, guardGeo, matBronzePatina);
        guard.position.set(gx, gy, L.fieldZ + zOff + 0.002 * S);
        guard.rotation.z = tilt;
        corePivot.add(guard);
    }
    bladeGeo.dispose();
    guardGeo.dispose();

    const frontBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rShieldBoss, 0], [L.rShieldBoss * 0.92, 0.018 * S], [0, 0.018 * S]
    ], 20));
    frontBossGeo.rotateX(Math.PI * 0.5);
    const frontBossMesh = markNamedPart(makeMesh('coin_front_shield_boss', frontBossGeo, matBronzeMain));
    frontBossMesh.position.set(0, 0, L.fieldZ + 0.006 * S);
    corePivot.add(frontBossMesh);
    frontBossGeo.dispose();

    const frontDecalSize = L.rShieldBoss * 1.68;
    mountSurfaceDecal('coin_front_crest_decal', frontBossMesh, matFrontDecal, [frontDecalSize, frontDecalSize], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: corePivot
    });

    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const wreathPts = [];
        for (let k = 0; k <= 8; k++) {
            const t = k / 8;
            const ang = -Math.PI * 0.42 + t * Math.PI * 0.84;
            const wr = L.rBezelInner * 0.86;
            wreathPts.push([sgn * Math.cos(ang) * wr, Math.sin(ang) * wr, -(L.fieldZ + 0.006 * S)]);
        }
        const wreathGeo = bakeConvexEdgeHighlight(makeTaperedTube(wreathPts, [0.006 * S, 0.013 * S, 0.005 * S], 14, 6, { profile: 'strap', aspect: 0.55 }));
        corePivot.add(markNamedPart(makeMesh(`coin_back_wreath_${side}`, wreathGeo, matBrassTrim)));
        wreathGeo.dispose();
    }

    const backHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBackHub, 0], [L.rBackHub * 0.90, 0.016 * S], [0, 0.016 * S]
    ], 20));
    backHubGeo.rotateX(-Math.PI * 0.5);
    const backHubMesh = markNamedPart(makeMesh('coin_back_crest_hub', backHubGeo, matBronzeMain));
    backHubMesh.position.set(0, 0, -(L.fieldZ + 0.002 * S));
    corePivot.add(backHubMesh);
    backHubGeo.dispose();

    const backDecalSize = L.rBackHub * 1.66;
    mountSurfaceDecal('coin_back_crest_decal', backHubMesh, matBackDecal, [backDecalSize, backDecalSize], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: corePivot
    });

    const gemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0));
    if (L.hasCrownCrest) {
        const crownPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.044 * S, L.coinThick * 0.92, 0.008 * S, 2, 2.3, 0.82));
        const crownPlinth = markNamedPart(makeMesh('coin_crown_clasp', crownPlinthGeo, matBrassTrim));
        crownPlinth.position.set(0, L.rCoin + 0.014 * S, 0);
        corePivot.add(crownPlinth);
        crownPlinthGeo.dispose();

        const crownCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.020 * S, L.coinThick + 0.012 * S, 0.004 * S, 2, 2.3));
        const crownCollar = makeMesh('coin_crown_leather_collar', crownCollarGeo, matLeather);
        crownCollar.position.set(0, L.rCoin + 0.002 * S, 0);
        corePivot.add(crownCollar);
        crownCollarGeo.dispose();

        const crownGem = markNamedPart(makeMesh('coin_crown_ember_gem', gemGeo, matEmissiveCore));
        crownGem.position.set(0, L.rCoin + 0.042 * S, 0);
        crownGem.scale.set(1.0, 1.25, 0.85);
        corePivot.add(crownGem);

        const wingPts = [
            [0, -0.042 * S], [0.028 * S, -0.028 * S],
            [0.036 * S, 0.012 * S], [0.016 * S, 0.046 * S], [0, 0.034 * S]
        ];
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.022 * S, 0.004 * S, { bevelSegments: 2 }));
        for (const [side, sgn] of [['l', -1], ['r', 1]]) {
            const wing = markNamedPart(makeMesh(`coin_side_wing_${side}`, wingGeo, matBrassTrim));
            wing.position.set(sgn * (L.rCoin - 0.006 * S), 0.010 * S, -0.011 * S);
            wing.scale.set(sgn, 1, 1);
            corePivot.add(wing);
        }
        wingGeo.dispose();
    } else {
        const topGem = markNamedPart(makeMesh('coin_rim_ember_gem', gemGeo, matEmissiveCore));
        topGem.position.set(0, L.rCoin + 0.006 * S, 0);
        topGem.scale.setScalar(0.72);
        corePivot.add(topGem);
    }

    if (L.hasOrbitRing) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coinCenterY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.8 }
        });
        const ringTilt = makeOffsetGroup(ring1Pivot, 'ring_1_tilt_offset', { rot: [0.22, 0, 0.14] });

        const orbitGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rOrbitInner, -0.006 * S],
            [L.rOrbitOuter, -0.004 * S],
            [L.rOrbitOuter, 0.004 * S],
            [L.rOrbitInner, 0.006 * S],
            [L.rOrbitInner, -0.006 * S]
        ], 32));
        const orbitMesh = markNamedPart(makeMesh('coin_victory_orbit_ring', orbitGeo, matOrbitRing, false));
        orbitMesh.userData.allowFloat = true;
        ringTilt.add(orbitMesh);
        orbitGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const spark = makeMesh(`coin_orbit_spark_${i + 1}`, gemGeo, matEmissiveCore, false);
            spark.position.set(Math.cos(ang) * L.rOrbitOuter, 0, Math.sin(ang) * L.rOrbitOuter);
            spark.scale.set(0.45, 0.65, 0.45);
            spark.userData.allowFloat = true;
            ringTilt.add(spark);
        }
    }
    gemGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.coinCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(corePivot, { name: 'col_arena_coin_main', type: 'capsule', axis: 'y', parentNode: corePivot, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}