// Asset: spiked_iron_flail | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi medieval spiked iron flail with articulated forged chain, swinging ball pivot, and spinning yoke core.
// 5-Layer Hero Anatomy: dark iron spine -> banded oak haft -> sculpted yoke & knuckle-bow -> spiral leather grip -> heraldic crest & ember runes.

export const meta = {
    id: 'spiked_iron_flail',
    name: 'Spiked Iron Flail',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'articulated_chain', 'energy_core'],
    sceneTags: ['weapon', 'flail', 'chain_ball', 'morningstar', 'medieval', 'dwarf', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        haftLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.72, step: 0.04 },
        chainLinks: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasHandGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal War Flail', values: { rarity: 'legendary', accentColor: '', haftLength: 0.56, chainLinks: 5, hasHandGuard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Iron Raider Flail', values: { rarity: 'rare', accentColor: '', haftLength: 0.44, chainLinks: 3, hasHandGuard: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Siege Flail', values: { rarity: 'legendary', accentColor: '', haftLength: 0.72, chainLinks: 7, hasHandGuard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Emberforge Flail', values: { rarity: 'epic', accentColor: '#FF6B00', haftLength: 0.60, chainLinks: 5, hasHandGuard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Runic Morningflail', values: { rarity: 'epic', accentColor: '#00E5FF', haftLength: 0.52, chainLinks: 4, hasHandGuard: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['iron_tower_shield', 'warhammer_forge_breaker', 'dwarf_blacksmith_hero', 'dungeon_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const haftLength = clamp(options.haftLength, 0.44, 0.72, 0.56);
    const chainLinks = clampInt(options.chainLinks, 3, 7, 5);
    const hasHandGuard = options.hasHandGuard !== undefined ? Boolean(options.hasHandGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, haftLength, chainLinks, hasHandGuard, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { iron: '#434B56', steel: '#B8C4D0', guard: '#8E99A8', wood: '#7C5332', grip: '#4A3222', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { iron: '#353946', steel: '#BCC6DA', guard: '#6A5888', wood: '#5A3D2E', grip: '#3C2A3B', tassel: '#A371F7', glow: '#A371F7' },
        legendary: { iron: '#383F48', steel: '#D4DEE8', guard: '#D4A24C', wood: '#7E4E2B', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.23 * S,
        rGrip: 0.025 * S,
        haftTopY: haftLength * S,
        rHaftBot: 0.026 * S,
        rHaftTop: 0.033 * S,
        yokeH: 0.115 * S,
        yokeW: 0.095 * S,
        yokeThickX: 0.064 * S,
        shackleY: (haftLength + 0.068) * S,
        linkCount: chainLinks,
        linkPitch: 0.050 * S,
        linkHalfH: 0.036 * S,
        linkHalfW: 0.022 * S,
        rWire: 0.0088 * S,
        rBall: 0.132 * S,
        spikeLen: 0.056 * S,
        rSpikeBase: 0.024 * S,
        ballEyeOffset: 0.032 * S
    });

    const matIron = makeMat('mat_flail_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: roleProfile.weatheringPreset });
    const matSteel = makeMat('mat_flail_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset });
    const matGuard = makeMat('mat_flail_guard', 'metal_hardware', { color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matWood = makeMat('mat_flail_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matGrip = makeMat('mat_flail_grip', 'secondary_trim', { color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_flail_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_flail_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_flail_iron) matByName.mat_flail_iron.color.set(p.iron);
        if (matByName.mat_flail_steel) matByName.mat_flail_steel.color.set(p.steel);
        if (matByName.mat_flail_guard) matByName.mat_flail_guard.color.set(p.guard);
        if (matByName.mat_flail_wood) matByName.mat_flail_wood.color.set(p.wood);
        if (matByName.mat_flail_grip) matByName.mat_flail_grip.color.set(p.grip);
        if (matByName.mat_flail_tassel) matByName.mat_flail_tassel.color.set(p.tassel);
        if (matByName.mat_flail_gem) {
            matByName.mat_flail_gem.color.set(g);
            setDayEmissive(matByName.mat_flail_gem, g, 0.35);
            setNightEmissive(matByName.mat_flail_gem, g, 1.45);
        }
    });

    // 1. Ergonomic Leather-Wrapped Grip & Pommel (Centered at [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Sculpted Lower Bolster Collar
    const bolsterY = gripRes.topY + 0.022 * S;
    const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.056 * S, -0.020 * S], [0.056 * S, -0.020 * S],
        [0.068 * S, 0.012 * S], [0.044 * S, 0.032 * S],
        [-0.044 * S, 0.032 * S], [-0.068 * S, 0.012 * S]
    ], 0.072 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const bolsterMesh = markNamedPart(makeMesh('flail_bolster_collar', bolsterGeo, matGuard));
    bolsterMesh.position.set(0, bolsterY, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    // 3. Tapered Hardwood Haft + Forged Iron Reinforcement Bands
    const shaftStartY = bolsterY + 0.018 * S;
    const shaftEndY = L.haftTopY - 0.048 * S;
    const shaftSpan = Math.max(0.12 * S, shaftEndY - shaftStartY);
    const shaftGeo = makeLatheProfile([
        [0, 0],
        [L.rHaftBot, 0],
        [L.rHaftBot * 0.94, shaftSpan * 0.22],
        [L.rHaftBot * 1.05, shaftSpan * 0.55],
        [L.rHaftTop * 0.98, shaftSpan * 0.85],
        [L.rHaftTop * 1.12, shaftSpan],
        [0, shaftSpan]
    ], 14);
    const shaftMesh = markNamedPart(makeMesh('flail_wood_haft', shaftGeo, matWood));
    shaftMesh.position.set(0, shaftStartY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const rRiv = 0.0085 * S;
    const rivetGeo = new THREE.SphereGeometry(rRiv, 8, 6);
    const bandFracs = [0.28, 0.62, 0.92];
    for (let bi = 0; bi < bandFracs.length; bi++) {
        const bf = bandFracs[bi];
        const by = shaftStartY + shaftSpan * bf;
        const rBand = (L.rHaftBot + (L.rHaftTop - L.rHaftBot) * bf) + 0.0075 * S;
        const bandH = 0.026 * S;
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -bandH * 0.5], [rBand * 0.92, -bandH * 0.5],
            [rBand, -bandH * 0.30], [rBand, bandH * 0.30],
            [rBand * 0.92, bandH * 0.5], [0, bandH * 0.5]
        ], 12), 0.12);
        const bandMesh = makeMesh(`flail_haft_band_${bi + 1}`, bandGeo, bi === 1 ? matGuard : matIron);
        bandMesh.position.set(0, by, 0);
        animGroup.add(bandMesh);
        bandGeo.dispose();

        for (const ang of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5]) {
            const riv = makeMesh(`flail_band_rivet_${bi + 1}_${Math.round(ang * 10)}`, rivetGeo, matSteel);
            riv.position.set(Math.cos(ang) * (rBand + 0.002 * S), by, Math.sin(ang) * (rBand + 0.002 * S));
            animGroup.add(riv);
        }
    }

    // 4. Forged Upper Yoke Housing, Spinning Core Crystal & Swivel Shackle
    const yokeBaseY = shaftEndY - 0.010 * S;
    const yokePedestalGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeThickX * 1.06, 0.044 * S, L.yokeW * 0.92, 0.012 * S, 2, 2.5), 0.14);
    const yokePedestal = markNamedPart(makeMesh('flail_yoke_pedestal', yokePedestalGeo, matGuard));
    yokePedestal.position.set(0, yokeBaseY + 0.018 * S, 0);
    animGroup.add(yokePedestal);
    yokePedestalGeo.dispose();

    const crestMat = makeCanvasDecal('mat_flail_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.80, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.lineTo(w * 0.20, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.30 });
    mountSurfaceDecal('flail_yoke_crest_l', yokePedestal, crestMat, [0.050 * S, 0.032 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('flail_yoke_crest_r', yokePedestal, crestMat, [0.050 * S, 0.032 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, 0], [0.022 * S, 0],
        [0.026 * S, L.yokeH * 0.58], [0.016 * S, L.yokeH],
        [-0.016 * S, L.yokeH], [-0.026 * S, L.yokeH * 0.58]
    ], 0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`flail_yoke_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matIron);
        cheek.position.set(sx * (L.yokeThickX * 0.44), yokeBaseY + 0.022 * S, 0);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const yokeCapY = yokeBaseY + 0.022 * S + L.yokeH - 0.006 * S;
    const yokeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeThickX * 1.18, 0.030 * S, 0.058 * S, 0.010 * S, 2, 2.5), 0.14);
    const yokeCap = markNamedPart(makeMesh('flail_yoke_cap', yokeCapGeo, matGuard));
    yokeCap.position.set(0, yokeCapY, 0);
    animGroup.add(yokeCap);
    yokeCapGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, yokeBaseY + 0.022 * S + L.yokeH * 0.48, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)), 0.12);
    corePivot.add(makeMesh('flail_core_gem', coreGemGeo, matGem, false));
    coreGemGeo.dispose();

    const shackleRingPts = [];
    const rShackle = 0.026 * S;
    for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        shackleRingPts.push([0, Math.sin(a) * rShackle, Math.cos(a) * rShackle]);
    }
    const shackleGeo = bakeConvexEdgeHighlight(makeTaperedTube(shackleRingPts, 0.0085 * S, 14, 8, { closed: true }), 0.12);
    const shackleMesh = markNamedPart(makeMesh('flail_swivel_shackle', shackleGeo, matSteel));
    shackleMesh.position.set(0, L.shackleY, 0);
    animGroup.add(shackleMesh);
    shackleGeo.dispose();

    // 5. Articulated Forged Chain & Swinging Spiked Ball
    const chainPivot = markNamedPart(mountPivotAtLocal('chain_pivot', animGroup, [0, L.shackleY, 0], {
        role: 'pendulum_chain', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-95, 95], z: [-85, 85] }
    }));
    const chainOffset = makeOffsetGroup(chainPivot, 'chain_swing_offset', { rot: [-1.02, 0, 0] });

    const linkPtsA = [];
    const linkPtsB = [];
    for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        const ly = Math.sin(a) * L.linkHalfH;
        const lw = Math.cos(a) * L.linkHalfW;
        linkPtsA.push([lw, ly, 0]);
        linkPtsB.push([0, ly, lw]);
    }
    const linkGeoA = bakeConvexEdgeHighlight(makeTaperedTube(linkPtsA, L.rWire, 14, 8, { closed: true }), 0.14);
    const linkGeoB = bakeConvexEdgeHighlight(makeTaperedTube(linkPtsB, L.rWire, 14, 8, { closed: true }), 0.14);

    for (let li = 0; li < L.linkCount; li++) {
        const linkMesh = makeMesh(`flail_chain_link_${li + 1}`, li % 2 === 0 ? linkGeoA : linkGeoB, li % 2 === 0 ? matSteel : matIron);
        linkMesh.position.set(0, -0.028 * S - li * L.linkPitch, 0);
        chainOffset.add(linkMesh);
    }
    linkGeoA.dispose();
    linkGeoB.dispose();

    const ballCenterDropY = -0.028 * S - (L.linkCount - 1) * L.linkPitch - L.linkHalfH - L.ballEyeOffset - L.rBall;
    const ballPivot = markNamedPart(mountPivotAtLocal('ball_pivot', chainOffset, [0, ballCenterDropY, 0], {
        role: 'flail_head', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-55, 55], y: [-180, 180], z: [-55, 55] }
    }));

    const ballProf = [];
    const latSteps = 12;
    for (let i = 0; i <= latSteps; i++) {
        const t = i / latSteps;
        const phi = -Math.PI * 0.5 + t * Math.PI;
        const rVal = (i === 0 || i === latSteps) ? 0 : Math.cos(phi) * L.rBall;
        const yVal = Math.sin(phi) * L.rBall;
        ballProf.push([rVal, yVal]);
    }
    const ballGeo = bakeConvexEdgeHighlight(makeLatheProfile(ballProf, 18), 0.10);
    const ballCore = markNamedPart(makeMesh('flail_ball_core', ballGeo, matIron));
    ballPivot.add(ballCore);
    ballGeo.dispose();

    // Forged Ball Straps (Equatorial + Crossed Meridians)
    const rStrap = L.rBall + 0.0055 * S;
    const strapEqPts = [];
    const strapMerXPts = [];
    const strapMerZPts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        strapEqPts.push([Math.cos(a) * rStrap, 0, Math.sin(a) * rStrap]);
        strapMerXPts.push([0, Math.sin(a) * rStrap, Math.cos(a) * rStrap]);
        strapMerZPts.push([Math.cos(a) * rStrap, Math.sin(a) * rStrap, 0]);
    }
    const strapEqGeo = bakeConvexEdgeHighlight(makeTaperedTube(strapEqPts, 0.011 * S, 20, 6, { closed: true, profile: 'strap', aspect: 1.5, normalHint: [0, 1, 0] }), 0.14);
    ballPivot.add(makeMesh('flail_ball_strap_eq', strapEqGeo, matGuard));
    strapEqGeo.dispose();

    const strapMerXGeo = bakeConvexEdgeHighlight(makeTaperedTube(strapMerXPts, 0.0095 * S, 20, 6, { closed: true, profile: 'strap', aspect: 1.4, normalHint: [1, 0, 0] }), 0.14);
    ballPivot.add(makeMesh('flail_ball_strap_mer_x', strapMerXGeo, matGuard));
    strapMerXGeo.dispose();

    const strapMerZGeo = bakeConvexEdgeHighlight(makeTaperedTube(strapMerZPts, 0.0095 * S, 20, 6, { closed: true, profile: 'strap', aspect: 1.4, normalHint: [0, 0, 1] }), 0.14);
    ballPivot.add(makeMesh('flail_ball_strap_mer_z', strapMerZGeo, matGuard));
    strapMerZGeo.dispose();

    // Ball Top Collar & Forged Attachment Eye
    const eyeCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S], [0.044 * S, -0.018 * S],
        [0.036 * S, 0.010 * S], [0.024 * S, 0.022 * S], [0, 0.022 * S]
    ], 12), 0.14);
    const eyeCollar = makeMesh('flail_ball_collar', eyeCollarGeo, matGuard);
    eyeCollar.position.set(0, L.rBall - 0.004 * S, 0);
    ballPivot.add(eyeCollar);
    eyeCollarGeo.dispose();

    const ballEyePts = [];
    const rBallEye = 0.024 * S;
    for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        if (L.linkCount % 2 === 1) {
            ballEyePts.push([0, Math.sin(a) * rBallEye, Math.cos(a) * rBallEye]);
        } else {
            ballEyePts.push([Math.cos(a) * rBallEye, Math.sin(a) * rBallEye, 0]);
        }
    }
    const ballEyeGeo = bakeConvexEdgeHighlight(makeTaperedTube(ballEyePts, 0.0085 * S, 14, 8, { closed: true }), 0.14);
    const ballEye = makeMesh('flail_ball_eyelet', ballEyeGeo, matSteel);
    ballEye.position.set(0, L.rBall + L.ballEyeOffset, 0);
    ballPivot.add(ballEye);
    ballEyeGeo.dispose();

    // 13 Chunky Vinyl-Chibi Armor-Piercing Spikes
    const spikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S],
        [L.rSpikeBase * 1.18, -0.018 * S],
        [L.rSpikeBase * 1.18, 0.006 * S],
        [L.rSpikeBase * 0.92, 0.014 * S],
        [L.rSpikeBase * 0.42, L.spikeLen * 0.68],
        [L.rSpikeBase * 0.14, L.spikeLen * 0.95],
        [0, L.spikeLen]
    ], 8), 0.16);

    const spikeDirs = [
        [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1],
        [0.62, 0.56, 0.55], [-0.62, 0.56, 0.55], [0.62, 0.56, -0.55], [-0.62, 0.56, -0.55],
        [0.62, -0.56, 0.55], [-0.62, -0.56, 0.55], [0.62, -0.56, -0.55], [-0.62, -0.56, -0.55],
        [0, -1, 0]
    ];
    const upVec = new THREE.Vector3(0, 1, 0);
    const dirVec = new THREE.Vector3();
    for (let si = 0; si < spikeDirs.length; si++) {
        const [dx, dy, dz] = spikeDirs[si];
        dirVec.set(dx, dy, dz).normalize();
        const sp = makeMesh(`flail_spike_${si + 1}`, spikeGeo, matSteel);
        sp.position.copy(dirVec).multiplyScalar(L.rBall - 0.004 * S);
        sp.quaternion.setFromUnitVectors(upVec, dirVec);
        ballPivot.add(sp);
    }
    spikeGeo.dispose();

    // 4 Glowing Equatorial Rune Gems on the Flail Ball
    const runeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)), 0.12);
    for (let ri = 0; ri < 4; ri++) {
        const ang = (ri * Math.PI * 0.5) + Math.PI * 0.25;
        const rg = makeMesh(`flail_ball_rune_${ri + 1}`, runeGemGeo, matGem, false);
        rg.position.set(Math.cos(ang) * (L.rBall + 0.008 * S), 0, Math.sin(ang) * (L.rBall + 0.008 * S));
        rg.rotation.y = -ang;
        ballPivot.add(rg);
    }
    runeGemGeo.dispose();

    // 6. Optional Structure: Swept Knuckle-Bow Hand Guard & Skinned Pommel Tassel
    if (hasHandGuard) {
        const bowPts = [
            [0, bolsterY - 0.002 * S, 0.044 * S],
            [0, bolsterY - 0.022 * S, 0.098 * S],
            [0, 0.010 * S, 0.106 * S],
            [0, gripRes.pommelBottomY + 0.056 * S, 0.088 * S],
            [0, gripRes.pommelBottomY + 0.026 * S, 0.026 * S]
        ];
        const bowGeo = bakeConvexEdgeHighlight(makeTaperedTube(bowPts, [0.011 * S, 0.013 * S, 0.014 * S, 0.012 * S, 0.010 * S], 18, 8, {
            profile: 'strap', aspect: 1.45, normalHint: [1, 0, 0]
        }), 0.14);
        animGroup.add(markNamedPart(makeMesh('flail_knuckle_bow', bowGeo, matGuard)));
        bowGeo.dispose();

        const bowStud = makeMesh('flail_bow_crest_stud', rivetGeo, matSteel);
        bowStud.position.set(0, 0.010 * S, 0.114 * S);
        animGroup.add(bowStud);

        const pommelRingPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            pommelRingPts.push([Math.cos(a) * 0.020 * S, Math.sin(a) * 0.020 * S, 0]);
        }
        const pommelRingGeo = makeTaperedTube(pommelRingPts, 0.0055 * S, 12, 6, { closed: true });
        const pommelRing = makeMesh('flail_pommel_ring', pommelRingGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
        animGroup.add(pommelRing);
        pommelRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('flail_pommel_tassel', [
            [0, 0, 0], [0.006 * S, -0.068 * S, -0.010 * S], [0.012 * S, -0.140 * S, -0.016 * S]
        ], [0.015 * S, 0.023 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }
    rivetGeo.dispose();

    // 7. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', ballPivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_flail_haft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(ballPivot, { name: 'col_flail_ball', type: 'sphere', parentNode: ballPivot, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}