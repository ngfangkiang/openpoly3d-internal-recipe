// Asset: midas_golden_hand | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi Midas Golden Hand relic with articulated golden fingers,
// faceted palm transmutation core, marble-velvet plinth, and orbiting alchemical halo.

export const meta = {
    id: 'midas_golden_hand',
    name: 'Midas Golden Hand',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'legendary_relic', 'alchemical_artifact'],
    sceneTags: ['midas', 'golden_hand', 'gauntlet', 'relic', 'artifact', 'loot', 'pickup', 'greco_roman', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        poseSpread: { type: 'number', group: 'proportion', default: 0.45, min: 0.0, max: 1.0, step: 0.15 },
        hasAlchemicalHalo: { type: 'boolean', group: 'structure', default: true },
        hasRoyalPlinth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sovereign Midas Relic',
            values: { rarity: 'legendary', accentColor: '', poseSpread: 0.45, hasAlchemicalHalo: true, hasRoyalPlinth: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Curled Vault Gauntlet',
            values: { rarity: 'rare', accentColor: '', poseSpread: 0.15, hasAlchemicalHalo: false, hasRoyalPlinth: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Aureate Blessing',
            values: { rarity: 'legendary', accentColor: '', poseSpread: 0.85, hasAlchemicalHalo: true, hasRoyalPlinth: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Luminous Alchemical Touch',
            values: { rarity: 'epic', accentColor: '#00E5FF', poseSpread: 0.60, hasAlchemicalHalo: true, hasRoyalPlinth: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crimson Palm Trophy',
            values: { rarity: 'epic', accentColor: '#FF3B6B', poseSpread: 0.95, hasAlchemicalHalo: false, hasRoyalPlinth: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_elixir_flask', 'golden_aegis_greatsword', 'golden_arcane_vortex_rune'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeSmoothBlob,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const poseSpread = clamp(options.poseSpread, 0.0, 1.0, 0.45);
    const hasAlchemicalHalo = options.hasAlchemicalHalo !== undefined ? Boolean(options.hasAlchemicalHalo) : true;
    const hasRoyalPlinth = options.hasRoyalPlinth !== undefined ? Boolean(options.hasRoyalPlinth) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, poseSpread, hasAlchemicalHalo, hasRoyalPlinth, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { gold: '#D8B66A', bronze: '#7E643B', velvet: '#27437A', gem: '#2F81F7', marble: '#D9D5CE' },
        epic: { gold: '#E0AE48', bronze: '#8C5E2A', velvet: '#4E236B', gem: '#A371F7', marble: '#DCD7CE' },
        legendary: { gold: '#ECC04C', bronze: '#966224', velvet: '#7E1E2B', gem: '#FF9E2C', marble: '#E2DDD4' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const gemHex = resolveHex(accentColor, pal.gem);

    const plinthH = hasRoyalPlinth ? 0.088 * S : 0;
    const cuffH = 0.112 * S;
    const wristY = plinthH + cuffH;
    const palmW = 0.132 * S;
    const palmH = 0.138 * S;
    const palmD = 0.052 * S;
    const palmCenterY = wristY + palmH * 0.44;
    const knuckleY = palmCenterY + palmH * 0.47;

    const L = strictLayout({
        S,
        plinthH,
        rPlinthBot: 0.128 * S,
        rPlinthTop: 0.098 * S,
        cuffBaseY: plinthH,
        cuffH,
        rCuffBot: 0.072 * S,
        rCuffTop: 0.056 * S,
        wristY,
        palmW,
        palmH,
        palmD,
        palmCenterY,
        knuckleY,
        rPalmGem: 0.025 * S,
        rHaloInner: 0.186 * S,
        rHaloOuter: 0.206 * S,
        haloCenterY: palmCenterY + 0.042 * S,
        curlFactor: 1.0 - poseSpread
    });

    const matGold = makeMat('mat_midas_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : 'none'
    });
    const matBronze = makeMat('mat_midas_bronze', 'secondary_trim', {
        color: pal.bronze, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matVelvet = makeMat('mat_midas_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matMarble = makeMat('mat_midas_marble', 'stone_mineral', {
        color: pal.marble, roughness: 0.86, metalness: 0.02, microKind: 'stone'
    });
    const matGem = makeMat('mat_midas_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.18,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.42,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matHaloGem = makeMat('mat_midas_halo_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.16,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.32,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.32,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matSealDecal = makeCanvasDecal('mat_midas_seal_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#3B2312';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F2C95A';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.34, cy + Math.sin(a) * r * 0.34);
            ctx.lineTo(cx + Math.cos(a) * r * 0.72, cy + Math.sin(a) * r * 0.72);
            ctx.lineWidth = w * 0.04;
            ctx.stroke();
        }
        ctx.fillStyle = '#FFD970';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.28, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.48 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_midas_gold) matByName.mat_midas_gold.color.set(p.gold);
        if (matByName.mat_midas_bronze) matByName.mat_midas_bronze.color.set(p.bronze);
        if (matByName.mat_midas_velvet) matByName.mat_midas_velvet.color.set(p.velvet);
        if (matByName.mat_midas_marble) matByName.mat_midas_marble.color.set(p.marble);
        if (matByName.mat_midas_gem) {
            matByName.mat_midas_gem.color.set(g);
            setDayEmissive(matByName.mat_midas_gem, g, 0.42);
            setNightEmissive(matByName.mat_midas_gem, g, 1.55);
        }
        if (matByName.mat_midas_halo_gem) {
            matByName.mat_midas_halo_gem.color.set(g);
            setDayEmissive(matByName.mat_midas_halo_gem, g, 0.32);
            setNightEmissive(matByName.mat_midas_halo_gem, g, 1.35);
        }
    });

    // ---- 1. Royal Marble & Velvet Reliquary Plinth (Structure Toggle) ----
    if (hasRoyalPlinth) {
        const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rPlinthBot, 0],
            [L.rPlinthBot, L.plinthH * 0.28],
            [L.rPlinthBot * 0.90, L.plinthH * 0.36],
            [L.rPlinthTop * 1.06, L.plinthH * 0.72],
            [L.rPlinthTop * 1.12, L.plinthH * 0.84],
            [L.rPlinthTop, L.plinthH * 0.92],
            [0, L.plinthH * 0.92]
        ], 16));
        animGroup.add(markNamedPart(makeMesh('midas_marble_plinth', plinthGeo, matMarble)));
        plinthGeo.dispose();

        const plinthTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rPlinthTop * 0.94, L.plinthH * 0.84],
            [L.rPlinthTop * 1.15, L.plinthH * 0.86],
            [L.rPlinthTop * 1.15, L.plinthH * 0.96],
            [L.rPlinthTop * 0.92, L.plinthH * 0.96]
        ], 16));
        animGroup.add(makeMesh('midas_plinth_gilded_rim', plinthTrimGeo, matBronze));
        plinthTrimGeo.dispose();

        const cushionGeo = makeLatheProfile([
            [0, L.plinthH * 0.84],
            [L.rPlinthTop * 0.92, L.plinthH * 0.84],
            [L.rPlinthTop * 0.88, L.plinthH * 1.04],
            [L.rCuffBot * 0.92, L.plinthH * 1.12],
            [0, L.plinthH * 1.12]
        ], 16);
        animGroup.add(markNamedPart(makeMesh('midas_velvet_cushion', cushionGeo, matVelvet)));
        cushionGeo.dispose();

        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.plinthH * 0.68, 0.028 * S, 0.005 * S, 2, 2.3));
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const br = makeMesh(`midas_plinth_bracket_${i + 1}`, bracketGeo, matBronze);
            br.position.set(Math.cos(ang) * L.rPlinthBot * 0.92, L.plinthH * 0.36, Math.sin(ang) * L.rPlinthBot * 0.92);
            br.rotation.y = -ang;
            animGroup.add(br);
        }
        bracketGeo.dispose();
    }

    // ---- 2. Ornate Gauntlet Wrist Cuff ----
    const cuffY0 = hasRoyalPlinth ? L.cuffBaseY - 0.008 * S : 0;
    const cuffGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, cuffY0],
        [L.rCuffBot * 1.08, cuffY0],
        [L.rCuffBot * 1.12, cuffY0 + 0.016 * S],
        [L.rCuffBot, cuffY0 + 0.024 * S],
        [L.rCuffTop * 1.04, L.wristY - 0.018 * S],
        [L.rCuffTop * 1.16, L.wristY - 0.008 * S],
        [L.rCuffTop * 1.12, L.wristY + 0.006 * S],
        [L.rCuffTop * 0.86, L.wristY + 0.006 * S],
        [0, L.wristY]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('midas_wrist_cuff', cuffGeo, matGold)));
    cuffGeo.dispose();

    const cuffLinerGeo = makeLatheProfile([
        [0, cuffY0 + 0.014 * S],
        [L.rCuffBot * 0.92, cuffY0 + 0.014 * S],
        [L.rCuffTop * 0.94, L.wristY + 0.014 * S],
        [0, L.wristY + 0.014 * S]
    ], 14);
    animGroup.add(makeMesh('midas_cuff_velvet_liner', cuffLinerGeo, matVelvet));
    cuffLinerGeo.dispose();

    const cuffBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCuffTop * 1.00, L.wristY - 0.026 * S],
        [L.rCuffTop * 1.22, L.wristY - 0.022 * S],
        [L.rCuffTop * 1.22, L.wristY - 0.004 * S],
        [L.rCuffTop * 1.00, L.wristY]
    ], 16));
    animGroup.add(makeMesh('midas_wrist_collar_band', cuffBandGeo, matBronze));
    cuffBandGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const ribPts = [
            [c * L.rCuffBot * 1.05, cuffY0 + 0.020 * S, s * L.rCuffBot * 1.05],
            [c * (L.rCuffBot * 0.55 + L.rCuffTop * 0.50), cuffY0 + L.cuffH * 0.52, s * (L.rCuffBot * 0.55 + L.rCuffTop * 0.50)],
            [c * L.rCuffTop * 1.12, L.wristY - 0.014 * S, s * L.rCuffTop * 1.12]
        ];
        const ribGeo = makeTaperedTube(ribPts, [0.007 * S, 0.006 * S, 0.006 * S], 8, 6, { profile: 'd_trim' });
        animGroup.add(makeMesh(`midas_cuff_rib_${i + 1}`, ribGeo, matBronze));
        ribGeo.dispose();
    }

    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const rv = makeMesh(`midas_cuff_rivet_${i + 1}`, rivetGeo, matBronze);
        rv.position.set(Math.cos(ang) * L.rCuffBot * 1.10, cuffY0 + 0.012 * S, Math.sin(ang) * L.rCuffBot * 1.10);
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    // Front cuff sun medallion boss + circular canvas decal
    const rSealBoss = 0.025 * S;
    const sealBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(rSealBoss * 2.0, rSealBoss * 2.0, 0.016 * S, 0.005 * S, 2, 2.2));
    const sealBoss = makeMesh('midas_cuff_seal_boss', sealBossGeo, matBronze);
    sealBoss.position.set(0, cuffY0 + L.cuffH * 0.50, L.rCuffBot * 0.94);
    animGroup.add(sealBoss);
    sealBossGeo.dispose();
    mountSurfaceDecal('midas_cuff_sun_emblem', sealBoss, matSealDecal, [rSealBoss * 1.72, rSealBoss * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Back-of-wrist buckle clasp (back_34 detail)
    const backClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.046 * S, 0.018 * S, 0.006 * S, 2, 2.3));
    const backClasp = makeMesh('midas_cuff_back_clasp', backClaspGeo, matBronze);
    backClasp.position.set(0, cuffY0 + L.cuffH * 0.52, -L.rCuffBot * 0.94);
    animGroup.add(backClasp);
    backClaspGeo.dispose();

    // ---- 3. Sculpted Golden Palm & Dorsal Armor ----
    const palmGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.palmW, L.palmH, L.palmD, 0.018 * S, 2, 2.35, 1.08));
    const palmMesh = markNamedPart(makeMesh('midas_golden_palm', palmGeo, matGold));
    palmMesh.position.set(0, L.palmCenterY, 0);
    animGroup.add(palmMesh);
    palmGeo.dispose();

    // Anatomical thenar (thumb-side) & hypothenar (pinky-side) palm mounds
    const thenarGeo = makeSmoothBlob(0.036 * S, { wSeg: 12, hSeg: 10, amp: 0.05, scaleX: 1.05, scaleY: 1.25, scaleZ: 0.85, seed: 11 });
    const thenarMesh = makeMesh('midas_palm_thenar', thenarGeo, matGold);
    thenarMesh.position.set(L.palmW * 0.34, L.palmCenterY - L.palmH * 0.16, L.palmD * 0.24);
    animGroup.add(thenarMesh);
    thenarGeo.dispose();

    const hypoGeo = makeSmoothBlob(0.030 * S, { wSeg: 12, hSeg: 10, amp: 0.04, scaleX: 0.88, scaleY: 1.32, scaleZ: 0.78, seed: 23 });
    const hypoMesh = makeMesh('midas_palm_hypothenar', hypoGeo, matGold);
    hypoMesh.position.set(-L.palmW * 0.34, L.palmCenterY - L.palmH * 0.12, L.palmD * 0.18);
    animGroup.add(hypoMesh);
    hypoGeo.dispose();

    // Dorsal backplate + spine crest (rich back_34 silhouette)
    const dorsalGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.palmW * 0.84, L.palmH * 0.74, 0.018 * S, 0.007 * S, 2, 2.2, 1.12));
    const dorsalMesh = markNamedPart(makeMesh('midas_dorsal_plate', dorsalGeo, matBronze));
    dorsalMesh.position.set(0, L.palmCenterY + L.palmH * 0.04, -L.palmD * 0.44);
    animGroup.add(dorsalMesh);
    dorsalGeo.dispose();

    const dorsalCrestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.palmH * 0.56, 0.016 * S, 0.005 * S, 2, 2.2));
    const dorsalCrest = makeMesh('midas_dorsal_crest', dorsalCrestGeo, matGold);
    dorsalCrest.position.set(0, L.palmCenterY + L.palmH * 0.02, -L.palmD * 0.54);
    animGroup.add(dorsalCrest);
    dorsalCrestGeo.dispose();

    // ---- 4. Palm Transmutation Core Gem (core_pivot) ----
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPalmGem * 0.82, -0.006 * S],
        [L.rPalmGem * 1.38, -0.004 * S],
        [L.rPalmGem * 1.24, 0.012 * S],
        [L.rPalmGem * 0.86, 0.012 * S],
        [L.rPalmGem * 0.82, -0.006 * S]
    ], 14));
    const palmBezel = makeMesh('midas_palm_gem_bezel', bezelGeo, matBronze);
    palmBezel.position.set(0, L.palmCenterY + 0.006 * S, L.palmD * 0.46);
    palmBezel.rotation.x = Math.PI * 0.5;
    animGroup.add(palmBezel);
    bezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.palmCenterY + 0.006 * S, L.palmD * 0.56], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0.003 * S, bobHz: 1.0 }
    });
    const gemRawGeo = new THREE.OctahedronGeometry(L.rPalmGem, 1);
    gemRawGeo.scale(1.0, 1.15, 0.62);
    const gemFacetGeo = bakeConvexEdgeHighlight(makeFaceted(gemRawGeo));
    corePivot.add(markNamedPart(makeMesh('midas_transmutation_core', gemFacetGeo, matGem, false)));
    gemFacetGeo.dispose();

    // ---- 5. Articulated Golden Fingers + Opposable Thumb ----
    const fingerSpecs = [
        { key: 'index', x: 0.044 * S, yOff: -0.004 * S, lens: [0.046 * S, 0.035 * S, 0.028 * S], r: 0.0148 * S, splayZ: -0.10, grad: -0.06, hasBand: true },
        { key: 'middle', x: 0.015 * S, yOff: 0.004 * S, lens: [0.052 * S, 0.039 * S, 0.030 * S], r: 0.0155 * S, splayZ: -0.02, grad: 0.0, hasBand: false },
        { key: 'ring', x: -0.015 * S, yOff: -0.002 * S, lens: [0.047 * S, 0.036 * S, 0.028 * S], r: 0.0146 * S, splayZ: 0.05, grad: 0.06, hasSignet: true },
        { key: 'pinky', x: -0.043 * S, yOff: -0.013 * S, lens: [0.038 * S, 0.028 * S, 0.024 * S], r: 0.0128 * S, splayZ: 0.13, grad: 0.14, hasBand: false }
    ];

    for (const f of fingerSpecs) {
        const fRoot = makeGroup(`midas_finger_${f.key}_root`);
        fRoot.position.set(f.x, L.knuckleY + f.yOff, 0);
        fRoot.rotation.set(0.08 + L.curlFactor * 0.56 + f.grad * L.curlFactor, 0, f.splayZ * (0.45 + poseSpread * 0.75));
        animGroup.add(fRoot);

        // Knuckle BJD sphere + dorsal rivet
        const knGeo = new THREE.SphereGeometry(f.r * 1.06, 10, 8);
        fRoot.add(makeMesh(`midas_${f.key}_knuckle`, knGeo, matGold));
        knGeo.dispose();

        const kStudGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
        const kStud = makeMesh(`midas_${f.key}_knuckle_stud`, kStudGeo, matBronze);
        kStud.position.set(0, 0, -f.r * 0.96);
        fRoot.add(kStud);
        kStudGeo.dispose();

        let parentSeg = fRoot;
        const curls = [0, 0.14 + L.curlFactor * 0.66, 0.12 + L.curlFactor * 0.46];
        for (let segIdx = 0; segIdx < 3; segIdx++) {
            const segLen = f.lens[segIdx];
            const segW = f.r * (2.02 - segIdx * 0.18);
            const segD = f.r * (1.88 - segIdx * 0.16);
            const segGrp = makeGroup(`midas_${f.key}_seg_${segIdx + 1}`);
            if (segIdx > 0) {
                segGrp.position.set(0, f.lens[segIdx - 1], 0);
                segGrp.rotation.x = curls[segIdx];
                const jGeo = new THREE.SphereGeometry(f.r * (0.94 - segIdx * 0.08), 8, 6);
                segGrp.add(makeMesh(`midas_${f.key}_joint_${segIdx}`, jGeo, matBronze));
                jGeo.dispose();
            }
            parentSeg.add(segGrp);

            const phGeo = bakeConvexEdgeHighlight(makeRoundedBox(segW, segLen + f.r * 0.35, segD, segW * 0.36, 2, 2.35, 0.92));
            const phMesh = makeMesh(`midas_${f.key}_phalanx_${segIdx + 1}`, phGeo, matGold);
            phMesh.position.set(0, segLen * 0.5, 0);
            segGrp.add(phMesh);
            phGeo.dispose();

            // Hero asymmetry: royal signet ring on ring finger, alchemical band on index
            if (segIdx === 0 && f.hasSignet) {
                const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                    [f.r * 0.98, -0.007 * S], [f.r * 1.24, -0.006 * S],
                    [f.r * 1.24, 0.006 * S], [f.r * 0.98, 0.007 * S]
                ], 12));
                const ringMesh = makeMesh('midas_ring_signet_band', ringGeo, matBronze);
                ringMesh.position.set(0, segLen * 0.44, 0);
                segGrp.add(ringMesh);
                ringGeo.dispose();

                const sGemRaw = new THREE.OctahedronGeometry(0.0085 * S, 0);
                const sGemGeo = bakeConvexEdgeHighlight(makeFaceted(sGemRaw));
                const sGem = makeMesh('midas_ring_signet_gem', sGemGeo, matGem, false);
                sGem.position.set(0, segLen * 0.44, -f.r * 1.22);
                segGrp.add(sGem);
                sGemGeo.dispose();
            }
            if (segIdx === 1 && f.hasBand) {
                const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                    [f.r * 0.92, -0.005 * S], [f.r * 1.14, -0.004 * S],
                    [f.r * 1.14, 0.004 * S], [f.r * 0.92, 0.005 * S]
                ], 12));
                const bandMesh = makeMesh('midas_index_filigree_band', bandGeo, matBronze);
                bandMesh.position.set(0, segLen * 0.48, 0);
                segGrp.add(bandMesh);
                bandGeo.dispose();
            }

            if (segIdx === 2) {
                const nailGeo = makeRoundedBox(segW * 0.66, segLen * 0.52, 0.005 * S, 0.002 * S, 1, 2.2);
                const nail = makeMesh(`midas_${f.key}_nail`, nailGeo, matBronze);
                nail.position.set(0, segLen * 0.68, -segD * 0.46);
                segGrp.add(nail);
                nailGeo.dispose();
            }
            parentSeg = segGrp;
        }
    }

    // Opposable Golden Thumb (+X side)
    const rThumb = 0.0165 * S;
    const thumbRoot = makeGroup('midas_thumb_root');
    thumbRoot.position.set(L.palmW * 0.44, L.palmCenterY - L.palmH * 0.14, L.palmD * 0.16);
    thumbRoot.rotation.set(0.24 + L.curlFactor * 0.34, -0.44, -0.58 - poseSpread * 0.22);
    animGroup.add(thumbRoot);

    const tBaseGeo = new THREE.SphereGeometry(rThumb * 1.12, 10, 8);
    thumbRoot.add(makeMesh('midas_thumb_base_joint', tBaseGeo, matGold));
    tBaseGeo.dispose();

    const tLen1 = 0.044 * S, tLen2 = 0.036 * S;
    const tPh1Geo = bakeConvexEdgeHighlight(makeRoundedBox(rThumb * 2.05, tLen1 + rThumb * 0.3, rThumb * 1.92, rThumb * 0.68, 2, 2.35, 0.92));
    const tPh1 = makeMesh('midas_thumb_phalanx_1', tPh1Geo, matGold);
    tPh1.position.set(0, tLen1 * 0.5, 0);
    thumbRoot.add(tPh1);
    tPh1Geo.dispose();

    const thumbTipGrp = makeGroup('midas_thumb_tip_group');
    thumbTipGrp.position.set(0, tLen1, 0);
    thumbTipGrp.rotation.x = 0.16 + L.curlFactor * 0.48;
    thumbRoot.add(thumbTipGrp);

    const tMidGeo = new THREE.SphereGeometry(rThumb * 0.96, 8, 6);
    thumbTipGrp.add(makeMesh('midas_thumb_mid_joint', tMidGeo, matBronze));
    tMidGeo.dispose();

    const tPh2Geo = bakeConvexEdgeHighlight(makeRoundedBox(rThumb * 1.82, tLen2 + rThumb * 0.25, rThumb * 1.68, rThumb * 0.62, 2, 2.35, 0.88));
    const tPh2 = makeMesh('midas_thumb_phalanx_2', tPh2Geo, matGold);
    tPh2.position.set(0, tLen2 * 0.5, 0);
    thumbTipGrp.add(tPh2);
    tPh2Geo.dispose();

    const tNailGeo = makeRoundedBox(rThumb * 1.15, tLen2 * 0.52, 0.005 * S, 0.002 * S, 1, 2.2);
    const tNail = makeMesh('midas_thumb_nail', tNailGeo, matBronze);
    tNail.position.set(0, tLen2 * 0.66, -rThumb * 0.82);
    thumbTipGrp.add(tNail);
    tNailGeo.dispose();

    // ---- 6. Orbiting Alchemical Halo & Midas Transmutation Motes (Structure Toggle) ----
    if (hasAlchemicalHalo) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.haloCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.65 }
        });
        const haloTilt = makeOffsetGroup(ring1Pivot, 'midas_halo_tilt_offset', { rot: [0.24, 0, -0.16] });

        const rMidHalo = (L.rHaloInner + L.rHaloOuter) * 0.5;
        const haloPts = [];
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            haloPts.push([Math.cos(a) * rMidHalo, 0, Math.sin(a) * rMidHalo]);
        }
        const haloGeo = bakeConvexEdgeHighlight(makeTaperedTube(haloPts, 0.009 * S, 24, 8, {
            profile: 'd_trim', closed: true, normalHint: [0, 1, 0]
        }));
        const haloMesh = markNamedPart(makeMesh('midas_alchemical_halo', haloGeo, matGold, false));
        haloMesh.userData.allowFloat = true;
        haloTilt.add(haloMesh);
        haloGeo.dispose();

        const moteRawGeo = new THREE.OctahedronGeometry(0.015 * S, 0);
        const moteGeo = bakeConvexEdgeHighlight(makeFaceted(moteRawGeo));
        const coinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.004 * S], [0.018 * S, -0.004 * S], [0.020 * S, 0], [0.018 * S, 0.004 * S], [0, 0.004 * S]
        ], 10));

        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const mx = Math.cos(ang) * (rMidHalo + 0.006 * S);
            const mz = Math.sin(ang) * (rMidHalo + 0.006 * S);
            const isCoin = i % 2 === 0;
            const orb = makeMesh(`midas_halo_mote_${i + 1}`, isCoin ? coinGeo : moteGeo, isCoin ? matGold : matHaloGem, false);
            orb.position.set(mx, (i % 2 === 0 ? 0.018 : -0.016) * S, mz);
            orb.rotation.set(0.35, ang, 0.25);
            orb.userData.allowFloat = true;
            haloTilt.add(orb);
        }
        moteGeo.dispose();
        coinGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.palmCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('palm_vfx', animGroup, [0, L.palmCenterY + 0.006 * S, L.palmD * 0.5 + 0.035 * S], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_midas_hand_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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