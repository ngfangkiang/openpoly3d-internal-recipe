// Asset: spinning_gold_ring | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'spinning_gold_ring',
    name: 'Spinning Gold Ring',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'spinning_relic', 'score_ring'],
    sceneTags: ['ring', 'gold', 'spinning', 'coin', 'pickup', 'powerup', 'relic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ringThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        hasCrownCrest: { type: 'boolean', group: 'structure', default: true },
        hasOrbitSparks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Gold Ring', values: { rarity: 'legendary', accentColor: '', ringThickness: 1.0, hasCrownCrest: true, hasOrbitSparks: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Classic Arcade Band', values: { rarity: 'rare', accentColor: '', ringThickness: 0.8, hasCrownCrest: false, hasOrbitSparks: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Imperial Halo Ring', values: { rarity: 'legendary', accentColor: '#FF9E2C', ringThickness: 1.3, hasCrownCrest: true, hasOrbitSparks: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Starlight Ring', values: { rarity: 'epic', accentColor: '#00E5FF', ringThickness: 1.1, hasCrownCrest: true, hasOrbitSparks: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Crimson Crest Ring', values: { rarity: 'epic', accentColor: '#FF3B6B', ringThickness: 1.2, hasCrownCrest: true, hasOrbitSparks: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['golden_elixir_flask', 'star_boost_emblem', 'emerald_speed_orb', 'treasure_chest_arcade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
        mountPivotAtLocal, makeOffsetGroup, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ringThickness = clamp(options.ringThickness, 0.75, 1.35, 1.0);
    const hasCrownCrest = options.hasCrownCrest !== undefined ? Boolean(options.hasCrownCrest) : true;
    const hasOrbitSparks = options.hasOrbitSparks !== undefined ? Boolean(options.hasOrbitSparks) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, ringThickness, hasCrownCrest, hasOrbitSparks, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { gold: '#D4DCE6', trim: '#7A8696', enamel: '#2A3342', gem: '#00E5FF' },
        epic: { gold: '#E8A87C', trim: '#9E5B3E', enamel: '#34243D', gem: '#A371F7' },
        legendary: { gold: '#F2C14E', trim: '#B87D28', enamel: '#2E2A26', gem: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const gemHex = resolveHex(accentColor, pal.gem);

    const rMajorVal = 0.155 * S;
    const rTubeVal = 0.032 * ringThickness * S;
    const halfDepthVal = 0.036 * ringThickness * S;
    const rOuterVal = rMajorVal + rTubeVal;
    const rInnerVal = rMajorVal - rTubeVal;
    const maxBodyOuterVal = hasCrownCrest ? (rOuterVal + 0.068 * S) : (rOuterVal + 0.014 * S);

    const L = strictLayout({
        S,
        rMajor: rMajorVal,
        rTube: rTubeVal,
        halfDepth: halfDepthVal,
        rOuter: rOuterVal,
        rInner: rInnerVal,
        centerY: rOuterVal,
        rMedallion: 0.026 * S,
        crownH: 0.064 * S,
        rOrbitInner: maxBodyOuterVal + 0.030 * S,
        rOrbitOuter: maxBodyOuterVal + 0.044 * S
    });

    const matGold = makeMat('mat_gold_body', 'primary_surface', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        microKind: 'metal', aoAxis: 'radial_y', aoMode: 'warm'
    });
    const matTrim = makeMat('mat_gold_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84,
        microKind: 'metal', aoAxis: 'radial_y', aoMode: 'warm'
    });
    const matEnamel = makeMat('mat_inlay_matte', 'stone_mineral', {
        color: pal.enamel, roughness: 0.84, metalness: 0.04,
        microKind: 'stone', aoAxis: 'radial_y'
    });
    const matGem = makeMat('mat_gem_core', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.16,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.35,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matHalo = makeMat('mat_spark_halo', 'emissive_core', {
        color: gemHex, roughness: 0.16, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.38,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.38,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true,
        aoAxis: 'radial_y'
    });

    registerMaterialEffect(matGem, {
        pulseHz: roleProfile.materialEffects ? roleProfile.materialEffects.pulseHz : 1.4,
        pulseAmpRange: [0.85, 1.25]
    });

    const matCrestDecal = makeCanvasDecal('mat_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = pal.enamel;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.gold;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4 - Math.PI / 2;
            const rad = i % 2 === 0 ? r * 0.68 : r * 0.28;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.40 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_gold_body) matByName.mat_gold_body.color.set(p.gold);
        if (matByName.mat_gold_trim) matByName.mat_gold_trim.color.set(p.trim);
        if (matByName.mat_inlay_matte) matByName.mat_inlay_matte.color.set(p.enamel);
        if (matByName.mat_gem_core) {
            matByName.mat_gem_core.color.set(g);
            setDayEmissive(matByName.mat_gem_core, g, 0.35);
            setNightEmissive(matByName.mat_gem_core, g, 1.45);
        }
        if (matByName.mat_spark_halo) {
            matByName.mat_spark_halo.color.set(g);
            setDayEmissive(matByName.mat_spark_halo, g, 0.38);
            setNightEmissive(matByName.mat_spark_halo, g, 1.35);
        }
    });

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.centerY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: {
            spinRpm: 36,
            spinAxis: 'y',
            bobAmpMeters: roleProfile.idleMotion ? roleProfile.idleMotion.bobAmpMeters : 0.032,
            bobHz: roleProfile.idleMotion ? roleProfile.idleMotion.bobHz : 0.85
        }
    });

    const mainProfile = [
        [L.rInner + 0.006 * S, -L.halfDepth * 0.72],
        [L.rInner + 0.012 * S, -L.halfDepth],
        [L.rOuter - 0.012 * S, -L.halfDepth],
        [L.rOuter - 0.002 * S, -L.halfDepth * 0.56],
        [L.rOuter, -L.halfDepth * 0.30],
        [L.rOuter, L.halfDepth * 0.30],
        [L.rOuter - 0.002 * S, L.halfDepth * 0.56],
        [L.rOuter - 0.012 * S, L.halfDepth],
        [L.rInner + 0.012 * S, L.halfDepth],
        [L.rInner + 0.006 * S, L.halfDepth * 0.72],
        [L.rInner, L.halfDepth * 0.36],
        [L.rInner, -L.halfDepth * 0.36],
        [L.rInner + 0.006 * S, -L.halfDepth * 0.72]
    ];
    const mainBandGeo = bakeConvexEdgeHighlight(makeLatheProfile(mainProfile, 28));
    const mainBand = markNamedPart(makeMesh('ring_main_band', mainBandGeo, matGold));
    mainBand.rotation.x = Math.PI * 0.5;
    corePivot.add(mainBand);
    mainBandGeo.dispose();

    const enamelRIn = L.rOuter - 0.002 * S;
    const enamelROut = L.rOuter + 0.005 * S;
    const enamelGeo = makeLatheProfile([
        [enamelRIn, -L.halfDepth * 0.42],
        [enamelROut, -L.halfDepth * 0.34],
        [enamelROut, L.halfDepth * 0.34],
        [enamelRIn, L.halfDepth * 0.42],
        [enamelRIn, -L.halfDepth * 0.42]
    ], 28);
    const enamelMesh = markNamedPart(makeMesh('ring_outer_channel', enamelGeo, matEnamel));
    enamelMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(enamelMesh);
    enamelGeo.dispose();

    const glowStripGeo = makeLatheProfile([
        [enamelROut - 0.001 * S, -L.halfDepth * 0.13],
        [enamelROut + 0.003 * S, -L.halfDepth * 0.09],
        [enamelROut + 0.003 * S, L.halfDepth * 0.09],
        [enamelROut - 0.001 * S, L.halfDepth * 0.13],
        [enamelROut - 0.001 * S, -L.halfDepth * 0.13]
    ], 24);
    const glowStrip = markNamedPart(makeMesh('ring_equator_glow_strip', glowStripGeo, matGem, false));
    glowStrip.rotation.x = Math.PI * 0.5;
    corePivot.add(glowStrip);
    glowStripGeo.dispose();

    const innerLinerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rInner - 0.006 * S, -L.halfDepth * 0.30],
        [L.rInner + 0.004 * S, -L.halfDepth * 0.48],
        [L.rInner + 0.004 * S, L.halfDepth * 0.48],
        [L.rInner - 0.006 * S, L.halfDepth * 0.30],
        [L.rInner - 0.006 * S, -L.halfDepth * 0.30]
    ], 24));
    const innerLiner = markNamedPart(makeMesh('ring_inner_liner', innerLinerGeo, matTrim));
    innerLiner.rotation.x = Math.PI * 0.5;
    corePivot.add(innerLiner);
    innerLinerGeo.dispose();

    const faceRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rMajor - L.rTube * 0.52, L.halfDepth - 0.003 * S],
        [L.rMajor - L.rTube * 0.38, L.halfDepth + 0.006 * S],
        [L.rMajor + L.rTube * 0.38, L.halfDepth + 0.006 * S],
        [L.rMajor + L.rTube * 0.52, L.halfDepth - 0.003 * S],
        [L.rMajor - L.rTube * 0.52, L.halfDepth - 0.003 * S]
    ], 24));
    for (const [tag, rotX] of [['front', Math.PI * 0.5], ['back', -Math.PI * 0.5]]) {
        const rimMesh = makeMesh(`ring_${tag}_bevel_rim`, faceRimGeo, matTrim);
        rimMesh.rotation.x = rotX;
        corePivot.add(rimMesh);
    }
    faceRimGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.020 * S, L.halfDepth * 2.18, 0.005 * S, 2, 2.3));
    const sideGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0));
    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4;
        const cx = Math.cos(ang) * (L.rOuter + 0.002 * S);
        const cy = Math.sin(ang) * (L.rOuter + 0.002 * S);
        const clasp = makeMesh(`ring_clasp_${i + 1}`, claspGeo, matTrim);
        clasp.position.set(cx, cy, 0);
        clasp.rotation.z = ang - Math.PI * 0.5;
        corePivot.add(clasp);

        if (i % 2 === 1) {
            const gMesh = makeMesh(`ring_side_gem_${(i + 1) / 2}`, sideGemGeo, matGem, false);
            gMesh.position.set(Math.cos(ang) * (L.rOuter + 0.011 * S), Math.sin(ang) * (L.rOuter + 0.011 * S), 0);
            gMesh.rotation.z = ang - Math.PI * 0.5;
            gMesh.scale.set(0.85, 1.15, 0.85);
            corePivot.add(gMesh);
        }
    }
    claspGeo.dispose();
    sideGemGeo.dispose();

    const lugPts = [[-0.011 * S, 0], [0.011 * S, 0], [0.006 * S, 0.018 * S], [-0.006 * S, 0.018 * S]];
    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lugPts, L.halfDepth * 1.10, 0.003 * S, { axis: 'z', bevelSegments: 2 }));
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const lug = makeMesh(`ring_inner_lug_${i + 1}`, lugGeo, matTrim);
        lug.position.set(Math.cos(ang) * (L.rInner + 0.004 * S), Math.sin(ang) * (L.rInner + 0.004 * S), 0);
        lug.rotation.z = ang + Math.PI * 0.5;
        corePivot.add(lug);
    }
    lugGeo.dispose();

    if (hasCrownCrest) {
        const bezelY = L.rOuter - 0.010 * S;
        const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.028 * S, 0.018 * S], [0.032 * S, 0.030 * S],
            [0.020 * S, 0.030 * S], [0.018 * S, 0.014 * S], [0, 0.014 * S]
        ], 14));
        const bezelMesh = markNamedPart(makeMesh('ring_crown_bezel', bezelGeo, matTrim));
        bezelMesh.position.set(0, bezelY, 0);
        corePivot.add(bezelMesh);
        bezelGeo.dispose();

        const crownGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0));
        const crownGem = markNamedPart(makeMesh('ring_crown_gem', crownGemGeo, matGem, false));
        crownGem.position.set(0, bezelY + 0.044 * S, 0);
        crownGem.scale.set(0.95, 1.32, 0.95);
        corePivot.add(crownGem);
        crownGemGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const pAng = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const c = Math.cos(pAng), s = Math.sin(pAng);
            const prongGeo = makeTaperedTube([
                [c * 0.024 * S, bezelY + 0.012 * S, s * 0.024 * S],
                [c * 0.030 * S, bezelY + 0.036 * S, s * 0.030 * S],
                [c * 0.021 * S, bezelY + 0.056 * S, s * 0.021 * S]
            ], [0.0055 * S, 0.0045 * S, 0.0028 * S], 8, 6);
            corePivot.add(makeMesh(`ring_crown_prong_${i + 1}`, prongGeo, matGold));
            prongGeo.dispose();
        }

        const wingPts = [
            [0, 0], [0.024 * S, -0.006 * S], [0.058 * S, 0.014 * S],
            [0.072 * S, 0.038 * S], [0.046 * S, 0.034 * S], [0.022 * S, 0.020 * S], [0, 0.016 * S]
        ];
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.018 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }));
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const wing = markNamedPart(makeMesh(`ring_wing_finial_${side}`, wingGeo, matGold));
            const shAng = Math.PI * 0.5 - sgn * 0.52;
            wing.position.set(Math.cos(shAng) * (L.rOuter - 0.008 * S), Math.sin(shAng) * (L.rOuter - 0.008 * S), 0);
            wing.rotation.z = sgn * 0.16;
            if (sgn < 0) wing.rotation.y = Math.PI;
            corePivot.add(wing);
        }
        wingGeo.dispose();

        const badgeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rMedallion, 0], [L.rMedallion, 0.008 * S],
            [L.rMedallion * 0.88, 0.012 * S], [0, 0.012 * S]
        ], 18));
        for (const [tag, zSign, faceName] of [['f', 1, '+z'], ['b', -1, '-z']]) {
            const badge = makeMesh(`ring_crest_badge_${tag}`, badgeGeo, matTrim);
            badge.position.set(0, -L.rMajor, zSign * (L.halfDepth + 0.001 * S));
            badge.rotation.x = zSign * Math.PI * 0.5;
            corePivot.add(badge);
            const decalSize = L.rMedallion * 1.62;
            mountSurfaceDecal(`ring_crest_decal_${tag}`, badge, matCrestDecal, [decalSize, decalSize], {
                face: faceName, shape: 'circle', surfaceOffset: 0.0045, parent: corePivot
            });
        }
        badgeGeo.dispose();
    }

    if (hasOrbitSparks) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.centerY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0.020, bobHz: 1.1 }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_tilt_offset', { rot: [0.36, 0, -0.22] });

        const haloGeo = makeLatheProfile([
            [L.rOrbitInner, 0],
            [(L.rOrbitInner + L.rOrbitOuter) * 0.5, 0.005 * S],
            [L.rOrbitOuter, 0],
            [(L.rOrbitInner + L.rOrbitOuter) * 0.5, -0.005 * S],
            [L.rOrbitInner, 0]
        ], 32);
        const haloMesh = markNamedPart(makeMesh('orbit_halo_band', haloGeo, matHalo, false));
        haloMesh.userData.allowFloat = true;
        ring1Offset.add(haloMesh);
        haloGeo.dispose();

        const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0));
        const rSpark = (L.rOrbitInner + L.rOrbitOuter) * 0.5;
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            const spark = makeMesh(`orbit_spark_${i + 1}`, sparkGeo, matGem, false);
            spark.position.set(Math.cos(ang) * rSpark, 0, Math.sin(ang) * rSpark);
            spark.scale.set(0.68, 1.48, 0.68);
            spark.userData.allowFloat = true;
            ring1Offset.add(spark);
        }
        sparkGeo.dispose();
    }

    addSocket('pickup_center', corePivot, [0, 0, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(corePivot, { name: 'col_gold_ring_main', type: 'capsule', axis: 'y', parentNode: corePivot, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}