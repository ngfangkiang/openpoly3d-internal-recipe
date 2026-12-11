// Asset: ui_star_rating_badge | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// 3-layer beveled 3D star rating showcase on tiered matte plinth with 512px telemetry plaque, arched 3-5 star array, rear vent bay, and optional orbital halo.

export const meta = {
    id: 'ui_star_rating_badge',
    name: '3D Star Rating Showcase',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'rating_badge'],
    sceneTags: ['ui', 'icon', 'star', 'rating', 'review', 'showcase', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_gold', options: ['royal_gold', 'saas_cobalt', 'emerald_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.26, step: 0.04 },
        starCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 5, step: 1 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: '5-Star Royal Gold', values: { colorway: 'royal_gold', accentColor: '', extrudeDepth: 0.18, starCount: 5, hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: '3-Star Minimal Badge', values: { colorway: 'saas_cobalt', accentColor: '', extrudeDepth: 0.14, starCount: 3, hasOrbitRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand 5-Star Award', values: { colorway: 'royal_gold', accentColor: '', extrudeDepth: 0.26, starCount: 5, hasOrbitRing: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Telemetry Rating', values: { colorway: 'saas_cobalt', accentColor: '#00E5FF', extrudeDepth: 0.22, starCount: 5, hasOrbitRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: '4-Star Mint Plaque', values: { colorway: 'emerald_mint', accentColor: '#3FB950', extrudeDepth: 0.22, starCount: 4, hasOrbitRing: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ui_verified_checkmark', 'ui_like_heart_badge', 'ui_notification_bell', 'ui_trophy_leaderboard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_gold', 'saas_cobalt', 'emerald_mint'], 'royal_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.14, 0.26, 0.18);
    const starCount = clampInt(options.starCount, 3, 5, 5);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, starCount, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        royal_gold: { frame: '#F4EFE6', star: '#E5AE3A', metal: '#5E6878', plinth: '#252830', glow: '#FF9E2C' },
        saas_cobalt: { frame: '#DCE6F2', star: '#F2B830', metal: '#2F6FD6', plinth: '#1E2430', glow: '#00E5FF' },
        emerald_mint: { frame: '#E8F5F0', star: '#E8B842', metal: '#3B8C5A', plinth: '#222D2B', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const boardW = (0.78 + starCount * 0.105) * S;
    const L = strictLayout({
        S,
        starCount,
        plinthW: Math.max(0.84 * S, boardW * 0.78),
        plinthH: 0.14 * S,
        plinthD: 0.48 * S,
        stemH: 0.17 * S,
        stemSpanX: boardW * 0.26,
        boardW,
        boardH: 0.46 * S,
        boardD: extrudeDepth * S,
        rStarOuter: 0.102 * S,
        rStarInner: 0.046 * S,
        starD: 0.052 * S,
        rBoss: 0.056 * S,
        rOrbit: boardW * 0.57
    });

    const matFrame = makeMat('mat_rating_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.58
    });
    const matStar = makeMat('mat_rating_star_gold', 'metal_hardware', {
        color: pal.star, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.40
    });
    const matMetal = makeMat('mat_rating_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matPlinth = makeMat('mat_rating_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_rating_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rating_frame) matByName.mat_rating_frame.color.set(p.frame);
        if (matByName.mat_rating_star_gold) matByName.mat_rating_star_gold.color.set(p.star);
        if (matByName.mat_rating_metal) matByName.mat_rating_metal.color.set(p.metal);
        if (matByName.mat_rating_plinth) matByName.mat_rating_plinth.color.set(p.plinth);
        if (matByName.mat_rating_glow) {
            matByName.mat_rating_glow.color.set(g);
            setDayEmissive(matByName.mat_rating_glow, g, 0.32);
            setNightEmissive(matByName.mat_rating_glow, g, 1.45);
        }
    });

    const plinth = markNamedPart(makeMesh(
        'rating_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5 + 0.018 * S, 0);
    animGroup.add(plinth);

    const plinthTopY = L.plinthH + 0.018 * S;
    const plinthCap = makeMesh(
        'rating_plinth_cap',
        makeRoundedBox(L.plinthW - 0.07 * S, 0.030 * S, L.plinthD - 0.07 * S, 0.014 * S, 2, roleProfile.smoothness),
        matFrame
    );
    plinthCap.position.set(0, plinthTopY + 0.008 * S, 0);
    animGroup.add(plinthCap);

    const footGeo = makeRoundedBox(0.11 * S, 0.032 * S, 0.10 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`rating_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.40), 0.016 * S, sz * (L.plinthD * 0.36));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
        'rating_plaque_bezel',
        makeRoundedBox(0.38 * S, 0.096 * S, 0.044 * S, 0.012 * S, 2, 2.6),
        matMetal
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const scoreText = `${L.starCount}.0 / 5.0`;
    const matPlaque = makeCanvasDecal('mat_rating_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#10141C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(scoreText, 36, h * 0.42, w * 0.56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('VERIFIED RATING', 36, h * 0.76, w * 0.58);
        const barX = w * 0.68;
        const barW = w * 0.24;
        ctx2d.fillStyle = '#2A3342';
        ctx2d.fillRect(barX, h * 0.36, barW, 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(barX, h * 0.36, barW * (L.starCount / 5), 24);
        ctx2d.fillStyle = '#E5AE3A';
        ctx2d.fillRect(barX, h * 0.66, barW * 0.72, 14);
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });
    mountSurfaceDecal('rating_plaque_face', plaqueHousing, matPlaque, [0.33 * S, 0.070 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const stemGeo = makeRoundedBox(0.088 * S, L.stemH + 0.04 * S, 0.105 * S, 0.020 * S, 2, roleProfile.smoothness);
    const collarGeo = makeRoundedBox(0.145 * S, 0.032 * S, 0.155 * S, 0.012 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const stem = makeMesh(`rating_stem_${tag}`, stemGeo, matMetal);
        stem.position.set(sx * L.stemSpanX, plinthTopY + L.stemH * 0.5 + 0.01 * S, 0);
        const botCollar = makeMesh(`rating_stem_collar_bot_${tag}`, collarGeo, matFrame);
        botCollar.position.set(sx * L.stemSpanX, plinthTopY + 0.028 * S, 0);
        const topCollar = makeMesh(`rating_stem_collar_top_${tag}`, collarGeo, matFrame);
        topCollar.position.set(sx * L.stemSpanX, plinthTopY + L.stemH - 0.004 * S, 0);
        animGroup.add(stem, botCollar, topCollar);
    }
    stemGeo.dispose();
    collarGeo.dispose();

    const boardY = plinthTopY + L.stemH + L.boardH * 0.5 - 0.012 * S;
    const boardOuter = markNamedPart(makeMesh(
        'rating_board_frame',
        makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.085 * S, 3, 2.6),
        matFrame
    ));
    boardOuter.position.set(0, boardY, 0);

    const frontCavity = makeMesh(
        'rating_board_cavity',
        makeRecessedPanel(L.boardW * 0.87, L.boardH * 0.72, 0.048 * S, 0.032 * S, 0.030 * S, 0.008 * S),
        matPlinth
    );
    frontCavity.position.set(0, boardY, L.boardD * 0.5 - 0.014 * S);

    const rearBay = makeMesh(
        'rating_rear_vent_bay',
        makeRecessedPanel(L.boardW * 0.66, L.boardH * 0.54, 0.042 * S, 0.028 * S, 0.024 * S, 0.006 * S),
        matPlinth
    );
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, boardY, -L.boardD * 0.5 + 0.012 * S);

    const rearBoss = makeMesh(
        'rating_rear_mount_boss',
        makeRoundedBox(L.boardW * 0.28, L.boardH * 0.30, 0.038 * S, 0.012 * S, 2, roleProfile.smoothness),
        matMetal
    );
    rearBoss.position.set(0, boardY, -L.boardD * 0.5 - 0.006 * S);
    animGroup.add(boardOuter, frontCavity, rearBay, rearBoss);

    const louverGeo = makeRoundedBox(L.boardW * 0.15, 0.022 * S, 0.018 * S, 0.005 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const louver = makeMesh(`rating_rear_louver_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, louverGeo, matMetal);
            louver.position.set(sx * (L.boardW * 0.23), boardY + sy * 0.048 * S, -L.boardD * 0.5 - 0.004 * S);
            animGroup.add(louver);
        }
    }
    louverGeo.dispose();

    const topBezel = makeMesh(
        'rating_top_led_bezel',
        makeRoundedBox(L.boardW * 0.44, 0.034 * S, 0.072 * S, 0.010 * S, 2, roleProfile.smoothness),
        matMetal
    );
    topBezel.position.set(0, boardY + L.boardH * 0.5 + 0.006 * S, 0);
    const topLedStrip = makeMesh(
        'rating_top_led_strip',
        makeRoundedBox(L.boardW * 0.34, 0.018 * S, 0.028 * S, 0.006 * S, 2, 2.4),
        matGlow,
        false
    );
    topLedStrip.position.set(0, boardY + L.boardH * 0.5 + 0.019 * S, 0);
    animGroup.add(topBezel, topLedStrip);

    const finGeo = makeRoundedBox(0.038 * S, L.boardH * 0.52, 0.056 * S, 0.012 * S, 2, roleProfile.smoothness);
    const studGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const fin = makeMesh(`rating_side_fin_${tag}`, finGeo, matMetal);
        fin.position.set(sx * (L.boardW * 0.5 + 0.010 * S), boardY, 0);
        animGroup.add(fin);
        for (const sy of [-1, 1]) {
            const stud = makeMesh(`rating_corner_stud_${tag}_${sy > 0 ? 't' : 'b'}`, studGeo, matMetal);
            stud.position.set(sx * (L.boardW * 0.455), boardY + sy * (L.boardH * 0.39), L.boardD * 0.5 + 0.004 * S);
            animGroup.add(stud);
        }
    }
    finGeo.dispose();
    studGeo.dispose();

    const starPts = [];
    for (let i = 0; i < 10; i++) {
        const ang = (i * Math.PI) / 5 + Math.PI * 0.5;
        const r = i % 2 === 0 ? L.rStarOuter : L.rStarInner;
        starPts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
    }
    const baseStarGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(starPts, L.starD, 0.016 * S, {
            bevelSegments: 3, cornerRadius: 0.009 * S, bevelHighlight: 0.14
        })
    );
    const bossGeo = makeLatheProfile([
        [0, -0.022 * S],
        [L.rBoss, -0.022 * S],
        [L.rBoss, 0.010 * S],
        [L.rBoss * 0.76, 0.022 * S],
        [0, 0.022 * S]
    ], 16);
    bossGeo.rotateX(Math.PI * 0.5);
    const starGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));

    const usableSpan = L.boardW * 0.68;
    const stepX = L.starCount > 1 ? usableSpan / (L.starCount - 1) : 0;
    const cavityFrontZ = L.boardD * 0.5 + 0.008 * S;
    const midIdx = (L.starCount - 1) * 0.5;

    for (let i = 0; i < L.starCount; i++) {
        const norm = midIdx > 0 ? (i - midIdx) / midIdx : 0;
        const starX = (i - midIdx) * stepX;
        const archY = boardY + (1 - norm * norm) * 0.032 * S - 0.010 * S;
        const heroBoost = i === Math.round(midIdx) && L.starCount % 2 === 1 ? 1.15 : 1.0 - Math.abs(norm) * 0.05;

        const boss = makeMesh(`rating_star_boss_${i + 1}`, bossGeo, matMetal);
        boss.position.set(starX, archY, cavityFrontZ - 0.012 * S);
        animGroup.add(boss);

        const starMesh = markNamedPart(makeMesh(`rating_star_${i + 1}`, baseStarGeo, matStar));
        starMesh.position.set(starX, archY, cavityFrontZ + 0.026 * S);
        starMesh.scale.set(heroBoost, heroBoost, 1.0);
        starMesh.rotation.z = -norm * 0.07;
        animGroup.add(starMesh);

        const gem = makeMesh(`rating_star_gem_${i + 1}`, starGemGeo, matGlow, false);
        gem.position.set(starX, archY, cavityFrontZ + 0.026 * S + L.starD * 0.5 + 0.014 * S);
        gem.scale.set(1.0, 1.0, 0.55);
        animGroup.add(gem);
    }
    baseStarGeo.dispose();
    bossGeo.dispose();
    starGemGeo.dispose();

    const coreY = boardY + L.boardH * 0.5 + 0.135 * S;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.85 }
    }));
    const crownGem = makeMesh(
        'rating_crown_gem',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0))),
        matGlow,
        false
    );
    crownGem.userData.allowFloat = true;
    corePivot.add(crownGem);

    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, boardY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.019 * S, 8, 32);
        const ringMesh = makeMesh('rating_orbit_ring', ringGeo, matStar);
        ringMesh.rotation.set(1.18, 0, 0.18);
        ringMesh.userData.allowFloat = true;
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
        for (const [idx, ang] of [0.35, Math.PI + 0.35].entries()) {
            const spark = makeMesh(`rating_orbit_spark_${idx + 1}`, sparkGeo, matGlow, false);
            spark.position.set(Math.cos(ang) * L.rOrbit, Math.sin(ang) * L.rOrbit, 0);
            spark.userData.allowFloat = true;
            ringMesh.add(spark);
        }
        sparkGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, coreY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_star_rating_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}