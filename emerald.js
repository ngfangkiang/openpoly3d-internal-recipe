// Asset: emerald | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'emerald',
    name: 'Royal Cut Emerald',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'currency_gem', 'crafting_relic'],
    sceneTags: ['emerald', 'gem', 'crystal', 'treasure', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cutStyle: { type: 'select', group: 'structure', default: 'octagonal', options: ['octagonal', 'hexagonal', 'royal_step'] },
        hasGildedCradle: { type: 'boolean', group: 'structure', default: true },
        gemHeight: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.02 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Octagon Emerald', values: { rarity: 'epic', accentColor: '', cutStyle: 'octagonal', hasGildedCradle: true, gemHeight: 0.34, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Uncradled Hex Gem', values: { rarity: 'rare', accentColor: '', cutStyle: 'hexagonal', hasGildedCradle: false, gemHeight: 0.26, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Imperial Step Relic', values: { rarity: 'legendary', accentColor: '', cutStyle: 'royal_step', hasGildedCradle: true, gemHeight: 0.44, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Radiant Night Emerald', values: { rarity: 'epic', accentColor: '#00FF9D', cutStyle: 'octagonal', hasGildedCradle: true, gemHeight: 0.36, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sovereign Hex Crown', values: { rarity: 'legendary', accentColor: '#2EE6A6', cutStyle: 'hexagonal', hasGildedCradle: true, gemHeight: 0.38, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_elixir_flask', 'ruby_heart_gem', 'ancient_gold_coin_stack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cutStyle = pick(options.cutStyle, ['octagonal', 'hexagonal', 'royal_step'], 'octagonal');
    const hasGildedCradle = options.hasGildedCradle !== undefined ? Boolean(options.hasGildedCradle) : true;
    const gemHeight = clamp(options.gemHeight, 0.26, 0.44, 0.34);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, cutStyle, hasGildedCradle, gemHeight, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { gem: '#1FA866', inner: '#0E6B42', core: '#52FFAE', metal: '#B8C4D0', dark: '#3A414A', velvet: '#223A34', stone: '#5B6370' },
        epic: { gem: '#10B968', inner: '#0B6E43', core: '#42FFB0', metal: '#D4A24C', dark: '#4A3B2C', velvet: '#2C1F3D', stone: '#525964' },
        legendary: { gem: '#00C978', inner: '#067A4B', core: '#72FFD0', metal: '#E6B84C', dark: '#3E2F23', velvet: '#3A192E', stone: '#474D57' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const gemHex = resolveHex(accentColor, pal.gem);
    const coreHex = resolveHex(accentColor, pal.core);

    const cutSides = cutStyle === 'hexagonal' ? 6 : 8;
    const gemH = gemHeight * S;
    const rGem = (cutStyle === 'royal_step' ? 0.132 : 0.122) * S;
    const plinthH = 0.068 * S;
    const cushionTopY = plinthH + 0.022 * S;
    const gemBotY = cushionTopY - 0.014 * S;
    const gemCenterY = gemBotY + gemH * 0.50;

    const L = strictLayout({
        S,
        cutSides,
        gemH,
        rGem,
        plinthH,
        rPlinthBot: 0.156 * S,
        rPlinthTop: 0.134 * S,
        cushionTopY,
        gemBotY,
        gemCenterY,
        rHaloInner: rGem + 0.036 * S,
        rHaloTube: 0.0085 * S,
        medSize: 0.044 * S,
        medDepth: 0.016 * S
    });

    const matGemOuter = makeMat('mat_emerald_outer', 'glass_clear', {
        color: gemHex, roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false,
        clearcoat: 1.0, clearcoatRoughness: 0.06, aoAxis: 'radial_y'
    });
    const matGemInner = makeMat('mat_emerald_inner', 'primary_surface', {
        color: pal.inner, roughness: 0.16, metalness: 0.22,
        clearcoat: 0.85, clearcoatRoughness: 0.10, aoAxis: 'radial_y'
    });
    const matGemCore = makeMat('mat_emerald_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.18,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.35 : 0.30,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.30,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matGold = makeMat('mat_emerald_gold', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matDarkTrim = makeMat('mat_emerald_dark_trim', 'secondary_trim', {
        color: pal.dark, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82
    });
    const matVelvet = makeMat('mat_emerald_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matStone = makeMat('mat_emerald_plinth', 'stone_mineral', {
        color: pal.stone, roughness: 0.82, metalness: 0.02, microKind: 'stone'
    });

    const matCrestDecal = makeCanvasDecal('mat_emerald_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx.fillStyle = '#143326';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#42FFB0';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.52);
        ctx.lineTo(cx + r * 0.36, cy);
        ctx.lineTo(cx, cy + r * 0.52);
        ctx.lineTo(cx - r * 0.36, cy);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.03;
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.20 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const gHex = rHex(applied.accentColor, p.gem);
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_emerald_outer) matByName.mat_emerald_outer.color.set(gHex);
        if (matByName.mat_emerald_inner) matByName.mat_emerald_inner.color.set(p.inner);
        if (matByName.mat_emerald_gold) matByName.mat_emerald_gold.color.set(p.metal);
        if (matByName.mat_emerald_dark_trim) matByName.mat_emerald_dark_trim.color.set(p.dark);
        if (matByName.mat_emerald_velvet) matByName.mat_emerald_velvet.color.set(p.velvet);
        if (matByName.mat_emerald_plinth) matByName.mat_emerald_plinth.color.set(p.stone);
        if (matByName.mat_emerald_core) {
            matByName.mat_emerald_core.color.set(cHex);
            setDayEmissive(matByName.mat_emerald_core, cHex, 0.30);
            setNightEmissive(matByName.mat_emerald_core, cHex, 1.35);
        }
    });

    const evalGemProfile = (scaleR, scaleH) => {
        const hh = L.gemH * 0.5 * scaleH;
        const rr = L.rGem * scaleR;
        if (cutStyle === 'royal_step') {
            return [
                [0, -hh],
                [rr * 0.42, -hh * 0.72],
                [rr * 0.86, -hh * 0.24],
                [rr, -hh * 0.04],
                [rr, hh * 0.28],
                [rr * 0.84, hh * 0.62],
                [rr * 0.58, hh * 0.88],
                [rr * 0.34, hh],
                [0, hh]
            ];
        }
        return [
            [0, -hh],
            [rr * 0.54, -hh * 0.58],
            [rr, -hh * 0.06],
            [rr, hh * 0.34],
            [rr * 0.74, hh * 0.78],
            [rr * 0.44, hh],
            [0, hh]
        ];
    };

    const evalGemR = (yWorld) => {
        const yRel = (yWorld - L.gemCenterY) / (L.gemH * 0.5);
        if (yRel <= -1) return 0;
        if (yRel < -0.58) return L.rGem * 0.54 * ((yRel + 1) / 0.42);
        if (yRel < -0.06) return L.rGem * (0.54 + 0.46 * ((yRel + 0.58) / 0.52));
        if (yRel <= 0.34) return L.rGem;
        if (yRel <= 0.78) return L.rGem * (1 - 0.26 * ((yRel - 0.34) / 0.44));
        if (yRel <= 1.0) return L.rGem * (0.74 - 0.30 * ((yRel - 0.78) / 0.22));
        return L.rGem * 0.44;
    };

    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rPlinthBot, 0],
        [L.rPlinthBot, 0.016 * S],
        [L.rPlinthBot * 0.94, 0.024 * S],
        [L.rPlinthTop, L.plinthH - 0.010 * S],
        [L.rPlinthTop * 0.92, L.plinthH],
        [0, L.plinthH]
    ], 24)));
    animGroup.add(markNamedPart(makeMesh('emerald_base_plinth', plinthGeo, matStone)));
    plinthGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH - 0.008 * S],
        [L.rPlinthTop * 0.88, L.plinthH - 0.008 * S],
        [L.rPlinthTop * 0.90, L.plinthH + 0.012 * S],
        [L.rPlinthTop * 0.78, L.plinthH + 0.018 * S],
        [0, L.plinthH + 0.008 * S]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('emerald_base_collar', collarGeo, matDarkTrim)));
    collarGeo.dispose();

    const cushionGeo = makeLatheProfile([
        [0, L.plinthH + 0.004 * S],
        [L.rPlinthTop * 0.74, L.plinthH + 0.006 * S],
        [L.rPlinthTop * 0.68, L.plinthH + 0.020 * S],
        [L.rPlinthTop * 0.42, L.cushionTopY + 0.006 * S],
        [0, L.cushionTopY + 0.008 * S]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('emerald_velvet_cushion', cushionGeo, matVelvet)));
    cushionGeo.dispose();

    const seatGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.cushionTopY - 0.016 * S],
        [L.rGem * 0.48, L.cushionTopY - 0.012 * S],
        [L.rGem * 0.56, L.cushionTopY + 0.026 * S],
        [L.rGem * 0.42, L.cushionTopY + 0.030 * S],
        [0, L.cushionTopY + 0.002 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('emerald_lower_seat', seatGeo, matGold)));
    seatGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const riv = makeMesh(`emerald_base_rivet_${i + 1}`, rivetGeo, matGold);
        riv.position.set(Math.cos(ang) * L.rPlinthTop * 0.87, L.plinthH + 0.004 * S, Math.sin(ang) * L.rPlinthTop * 0.87);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const shardConfigs = [
        { ang: 0.42, dist: 0.82, h: 0.064, r: 0.020, tilt: 0.26 },
        { ang: 2.18, dist: 0.80, h: 0.056, r: 0.018, tilt: 0.24 },
        { ang: 3.74, dist: 0.83, h: 0.072, r: 0.022, tilt: 0.30 },
        { ang: 5.20, dist: 0.79, h: 0.052, r: 0.017, tilt: 0.22 }
    ];
    for (let i = 0; i < shardConfigs.length; i++) {
        const sc = shardConfigs[i];
        const shGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.016 * S],
            [sc.r * S, -0.010 * S],
            [sc.r * 0.92 * S, sc.h * 0.62 * S],
            [sc.r * 0.34 * S, sc.h * 0.90 * S],
            [0, sc.h * S]
        ], 6)));
        const shard = makeMesh(`emerald_side_shard_${i + 1}`, shGeo, matGemInner);
        const rad = L.rPlinthTop * sc.dist;
        shard.position.set(Math.cos(sc.ang) * rad, L.plinthH - 0.002 * S, Math.sin(sc.ang) * rad);
        shard.rotation.set(
            Math.sin(sc.ang) * sc.tilt + (rand() - 0.5) * 0.08,
            sc.ang,
            -Math.cos(sc.ang) * sc.tilt + (rand() - 0.5) * 0.08
        );
        animGroup.add(shard);
        shGeo.dispose();
    }

    const medGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.medSize, L.medSize, L.medDepth, 0.005 * S, { segments: 2, smoothness: 2.3, flatAxes: ['z'] }));
    const medallion = markNamedPart(makeMesh('emerald_front_medallion', medGeo, matGold));
    medallion.position.set(0, L.plinthH * 0.52, L.rPlinthTop * 1.02);
    animGroup.add(medallion);
    medGeo.dispose();
    mountSurfaceDecal('emerald_crest_decal', medallion, matCrestDecal, [L.medSize * 0.84, L.medSize * 0.84], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.030 * S, 0.014 * S, 0.004 * S, 2, 2.3));
    const backPlate = makeMesh('emerald_back_hallmark_plate', backPlateGeo, matGold);
    backPlate.position.set(0, L.plinthH * 0.52, -L.rPlinthTop * 1.01);
    animGroup.add(backPlate);
    backPlateGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.gemCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: {
            spinRpm: roleProfile.idleMotion ? roleProfile.idleMotion.spinRpm : 10,
            spinAxis: 'y',
            bobAmpMeters: 0,
            bobHz: 0
        }
    });

    const outerGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(evalGemProfile(1.0, 1.0), L.cutSides)));
    corePivot.add(markNamedPart(makeMesh('emerald_outer_crystal', outerGemGeo, matGemOuter, false)));
    outerGemGeo.dispose();

    const innerGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(evalGemProfile(0.76, 0.78), L.cutSides)));
    corePivot.add(markNamedPart(makeMesh('emerald_inner_body', innerGemGeo, matGemInner)));
    innerGemGeo.dispose();

    const heartGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(evalGemProfile(0.42, 0.46), L.cutSides)));
    corePivot.add(markNamedPart(makeMesh('emerald_heart_core', heartGeo, matGemCore, false)));
    heartGeo.dispose();

    const tableCapR = L.rGem * (cutStyle === 'royal_step' ? 0.36 : 0.45);
    const tableGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.gemH * 0.492],
        [tableCapR, L.gemH * 0.492],
        [tableCapR * 0.86, L.gemH * 0.514],
        [0, L.gemH * 0.514]
    ], L.cutSides)));
    corePivot.add(makeMesh('emerald_crown_table', tableGeo, matGemInner));
    tableGeo.dispose();

    if (hasGildedCradle) {
        const yGirdleBot = L.gemCenterY - L.gemH * 0.14;
        const rGirdle = evalGemR(yGirdleBot) + 0.008 * S;
        const galleryGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rGirdle - 0.005 * S, yGirdleBot - 0.010 * S],
            [rGirdle + 0.009 * S, yGirdleBot - 0.006 * S],
            [rGirdle + 0.009 * S, yGirdleBot + 0.010 * S],
            [rGirdle - 0.005 * S, yGirdleBot + 0.012 * S]
        ], 20));
        animGroup.add(markNamedPart(makeMesh('emerald_cradle_gallery', galleryGeo, matGold)));
        galleryGeo.dispose();

        const clawTipGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.012 * S],
            [0.013 * S, 0],
            [0.010 * S, 0.016 * S],
            [0, 0.024 * S]
        ], 6)));

        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const pts = [];
            const y0 = L.plinthH + 0.006 * S;
            const y1 = L.gemCenterY + L.gemH * 0.34;
            for (let k = 0; k <= 6; k++) {
                const t = k / 6;
                const y = y0 + (y1 - y0) * t;
                const rBase = Math.max(L.rPlinthTop * 0.72 * (1 - t) + evalGemR(y) * t, evalGemR(y));
                const clear = t < 0.85 ? 0.011 * S : 0.005 * S;
                pts.push([c * (rBase + clear), y, s * (rBase + clear)]);
            }
            const prongGeo = makeTaperedTube(pts, [0.009 * S, 0.008 * S, 0.007 * S, 0.006 * S], 10, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`emerald_cradle_claw_${i + 1}`, prongGeo, matGold));
            prongGeo.dispose();

            const tipPt = pts[pts.length - 1];
            const tip = makeMesh(`emerald_claw_finial_${i + 1}`, clawTipGeo, matGold);
            tip.position.set(tipPt[0], tipPt[1] + 0.004 * S, tipPt[2]);
            tip.rotation.set(s * 0.35, -ang, -c * 0.35);
            animGroup.add(tip);
        }
        clawTipGeo.dispose();

        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.gemCenterY + 0.01 * S, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.22, 0, -0.14] });

        const haloPts = [];
        const haloSegs = 24;
        const rHaloMid = L.rHaloInner + L.rHaloTube;
        for (let i = 0; i < haloSegs; i++) {
            const a = (i / haloSegs) * Math.PI * 2;
            haloPts.push([Math.cos(a) * rHaloMid, 0, Math.sin(a) * rHaloMid]);
        }
        const haloGeo = bakeConvexEdgeHighlight(makeTaperedTube(haloPts, L.rHaloTube, 28, 6, { closed: true, profile: 'd_trim' }));
        const haloMesh = markNamedPart(makeMesh('emerald_orbit_halo', haloGeo, matGold, false));
        haloMesh.userData.allowFloat = true;
        ring1Offset.add(haloMesh);
        haloGeo.dispose();

        const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.016 * S], [0.009 * S, 0], [0, 0.016 * S]
        ], 4)));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const spark = makeMesh(`emerald_orbit_spark_${i + 1}`, sparkGeo, matGemCore, false);
            spark.position.set(Math.cos(a) * (rHaloMid + 0.014 * S), 0, Math.sin(a) * (rHaloMid + 0.014 * S));
            spark.userData.allowFloat = true;
            ring1Offset.add(spark);
        }
        sparkGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.gemCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_emerald_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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