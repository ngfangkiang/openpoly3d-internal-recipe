// Asset: kite_shield_curved | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Z face, +Y up)

export const meta = {
    id: 'kite_shield_curved',
    name: 'Curved Kite Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'heraldry_customizable', 'energy_core'],
    sceneTags: ['shield', 'kite_shield', 'curved_shield', 'paladin', 'knight', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldHeight: { type: 'number', group: 'proportion', default: 0.94, min: 0.78, max: 1.12, step: 0.06 },
        curvature: { type: 'number', group: 'proportion', default: 0.11, min: 0.06, max: 0.16, step: 0.02 },
        hasBossGem: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Paladin Kite', values: { rarity: 'legendary', accentColor: '', shieldHeight: 0.94, curvature: 0.11, hasBossGem: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Squire Buckler Kite', values: { rarity: 'rare', accentColor: '', shieldHeight: 0.78, curvature: 0.07, hasBossGem: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Tower Bastion Kite', values: { rarity: 'legendary', accentColor: '', shieldHeight: 1.12, curvature: 0.15, hasBossGem: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Aegis Ward Night', values: { rarity: 'epic', accentColor: '#00E5FF', shieldHeight: 0.98, curvature: 0.12, hasBossGem: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Deep-Curve Vanguard', values: { rarity: 'epic', accentColor: '#FF9E2C', shieldHeight: 0.88, curvature: 0.16, hasBossGem: false, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'paladin_knight_chibi', 'knight_warhorse_mount', 'stylized_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, makeLoftSurface, makeTaperedTube,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, wrapRibbonOnSurface, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldHeight = clamp(options.shieldHeight, 0.78, 1.12, 0.94);
    const curvature = clamp(options.curvature, 0.06, 0.16, 0.11);
    const hasBossGem = options.hasBossGem !== undefined ? Boolean(options.hasBossGem) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldHeight, curvature, hasBossGem, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { face: '#2F6FD6', trim: '#B8C4D0', steel: '#8E99A8', wood: '#8B5E38', leather: '#523420', glow: '#2F81F7' },
        epic: { face: '#4B387A', trim: '#C49EE8', steel: '#525964', wood: '#6E4726', leather: '#3B2836', glow: '#A371F7' },
        legendary: { face: '#224782', trim: '#D4A24C', steel: '#B8C4D0', wood: '#7D512D', leather: '#5A3A22', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        H: shieldHeight * S,
        W: shieldHeight * 0.62 * S,
        maxHalfW: shieldHeight * 0.31 * S,
        yBot: -shieldHeight * 0.56 * S,
        yTop: shieldHeight * 0.44 * S,
        zCenter: 0.105 * S,
        curveDepth: curvature * S,
        halfThick: 0.022 * S,
        ridgeBoost: 0.014 * S,
        bossY: shieldHeight * 0.15 * S,
        rBoss: 0.088 * S,
        rGrip: 0.022 * S,
        gripLen: 0.21 * S,
        rRivet: 0.011 * S,
        rRing: 0.020 * S,
        hasBossGem
    });

    const matFace = makeMat('mat_shield_face', 'primary_surface', {
        color: pal.face, roughness: 0.44, metalness: 0.10, hdrMetalness: 0.28,
        aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_shield_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_shield_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
        weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_shield_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood',
        aoMode: 'warm'
    });
    const matLeather = makeMat('mat_shield_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather',
        aoMode: 'warm'
    });
    const matGem = makeMat('mat_shield_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shield_face) matByName.mat_shield_face.color.set(p.face);
        if (matByName.mat_shield_trim) matByName.mat_shield_trim.color.set(p.trim);
        if (matByName.mat_shield_steel) matByName.mat_shield_steel.color.set(p.steel);
        if (matByName.mat_shield_wood) matByName.mat_shield_wood.color.set(p.wood);
        if (matByName.mat_shield_leather) matByName.mat_shield_leather.color.set(p.leather);
        if (matByName.mat_shield_gem) {
            matByName.mat_shield_gem.color.set(g);
            setDayEmissive(matByName.mat_shield_gem, g, 0.35);
            setNightEmissive(matByName.mat_shield_gem, g, 1.50);
        }
    });

    const evalHalfW = (u) => {
        const t = Math.max(0, Math.min(1, u));
        if (t < 0.64) {
            const k = t / 0.64;
            return L.maxHalfW * (0.14 + 0.86 * Math.pow(k, 0.68));
        }
        const k = (t - 0.64) / 0.36;
        return L.maxHalfW * (1.0 - 0.56 * Math.pow(k, 1.75));
    };

    const evalCurveZ = (x) => {
        const nx = x / Math.max(0.001, L.maxHalfW);
        return L.zCenter - L.curveDepth * nx * nx;
    };

    const evalFrontZ = (x, hw) => {
        const rel = Math.min(1, Math.abs(x) / Math.max(0.001, hw));
        return evalCurveZ(x) + L.halfThick + L.ridgeBoost * (1 - rel * 0.85);
    };

    const evalBackZ = (x) => evalCurveZ(x) - L.halfThick;

    const makeKiteCrossSection = (hw) => {
        const pts = [];
        const steps = 6;
        for (let i = 0; i <= steps; i++) {
            const x = hw * (1 - (2 * i) / steps);
            pts.push([x, evalFrontZ(x, hw)]);
        }
        pts.push([-hw - 0.004 * S, evalCurveZ(-hw)]);
        for (let i = 0; i <= steps; i++) {
            const x = -hw + (2 * hw * i) / steps;
            pts.push([x, evalBackZ(x)]);
        }
        pts.push([hw + 0.004 * S, evalCurveZ(hw)]);
        return pts;
    };

    const stationUs = [0.0, 0.08, 0.20, 0.36, 0.52, 0.66, 0.80, 0.92, 1.0];
    const loftPath = stationUs.map((u) => [0, L.yBot + u * L.H, 0]);
    const loftStations = stationUs.map((u) => ({
        t: u,
        profile: makeKiteCrossSection(evalHalfW(u)),
        scaleX: 1,
        scaleY: 1
    }));

    const bodyGeo = bakeConvexEdgeHighlight(makeLoftSurface(loftPath, loftStations, {
        tubularSeg: 18,
        radialSeg: 16,
        normalHint: [1, 0, 0],
        binormalHint: [0, 0, 1],
        smoothCapNormals: true
    }), 0.12);
    const bodyMesh = markNamedPart(makeMesh('shield_curved_body', bodyGeo, matFace));
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    const rimPts = [];
    const rimSamples = 14;
    for (let i = 0; i <= rimSamples; i++) {
        const u = i / rimSamples;
        const hw = evalHalfW(u);
        rimPts.push([hw, L.yBot + u * L.H, evalCurveZ(hw) + 0.004 * S]);
    }
    rimPts.push([0, L.yTop + 0.008 * S, evalCurveZ(0) + 0.008 * S]);
    for (let i = rimSamples; i >= 0; i--) {
        const u = i / rimSamples;
        const hw = evalHalfW(u);
        rimPts.push([-hw, L.yBot + u * L.H, evalCurveZ(-hw) + 0.004 * S]);
    }
    rimPts.push([0, L.yBot - 0.006 * S, evalCurveZ(0) + 0.004 * S]);
    const rimGeo = bakeConvexEdgeHighlight(makeTaperedTube(rimPts, 0.025 * S, 48, 8, {
        closed: true, profile: 'round'
    }), 0.15);
    animGroup.add(markNamedPart(makeMesh('shield_perimeter_rim', rimGeo, matSteel)));
    rimGeo.dispose();

    const crownPts = [
        [-0.105 * S, -0.026 * S], [0.105 * S, -0.026 * S],
        [0.088 * S, 0.018 * S], [0, 0.044 * S], [-0.088 * S, 0.018 * S]
    ];
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.058 * S, 0.008 * S, {
        axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.14);
    const crownMesh = markNamedPart(makeMesh('shield_top_crown_cap', crownGeo, matTrim));
    crownMesh.position.set(0, L.yTop + 0.006 * S, evalCurveZ(0) + 0.006 * S);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const chapePts = [
        [0, -0.068 * S], [0.056 * S, 0.036 * S], [0.042 * S, 0.062 * S],
        [-0.042 * S, 0.062 * S], [-0.056 * S, 0.036 * S]
    ];
    const chapeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chapePts, 0.056 * S, 0.008 * S, {
        axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.14);
    const chapeMesh = markNamedPart(makeMesh('shield_bottom_chape', chapeGeo, matTrim));
    chapeMesh.position.set(0, L.yBot + 0.024 * S, evalCurveZ(0) + 0.004 * S);
    animGroup.add(chapeMesh);
    chapeGeo.dispose();

    for (const sx of [-1, 1]) {
        const uSh = 0.72;
        const hwSh = evalHalfW(uSh);
        const ySh = L.yBot + uSh * L.H;
        const gusGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.052 * S, 0.012 * S, 2, 2.4), 0.14);
        const gus = makeMesh(`shield_shoulder_gusset_${sx > 0 ? 'l' : 'r'}`, gusGeo, matTrim);
        gus.position.set(sx * (hwSh - 0.016 * S), ySh, evalCurveZ(hwSh) + 0.005 * S);
        gus.rotation.y = sx * (L.curveDepth / L.maxHalfW) * 1.15;
        animGroup.add(gus);
        gusGeo.dispose();
    }

    const uBoss = (L.bossY - L.yBot) / L.H;
    const hwBoss = evalHalfW(uBoss);
    const bossFrontZ = evalFrontZ(0, hwBoss);

    const upperRibGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [0, L.yTop - 0.015 * S, evalFrontZ(0, evalHalfW(0.96)) + 0.006 * S],
        [0, L.bossY + L.rBoss * 0.78, bossFrontZ + 0.007 * S]
    ], [0.016 * S, 0.020 * S], 8, 8, { profile: 'd_trim', aspect: 0.55, normalHint: [0, 0, 1] }), 0.14);
    animGroup.add(makeMesh('shield_rib_vertical_top', upperRibGeo, matTrim));
    upperRibGeo.dispose();

    const lowerRibGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [0, L.yBot + 0.055 * S, evalFrontZ(0, evalHalfW(0.08)) + 0.006 * S],
        [0, L.yBot + L.H * 0.24, evalFrontZ(0, evalHalfW(0.24)) + 0.007 * S]
    ], [0.015 * S, 0.019 * S], 8, 8, { profile: 'd_trim', aspect: 0.55, normalHint: [0, 0, 1] }), 0.14);
    animGroup.add(makeMesh('shield_rib_vertical_bot', lowerRibGeo, matTrim));
    lowerRibGeo.dispose();

    for (const sx of [-1, 1]) {
        const hPts = [];
        for (let i = 0; i <= 6; i++) {
            const frac = i / 6;
            const x = sx * (L.rBoss * 0.75 + frac * (hwBoss - L.rBoss * 0.78));
            hPts.push([x, L.bossY, evalFrontZ(x, hwBoss) + 0.007 * S]);
        }
        const hRibGeo = bakeConvexEdgeHighlight(makeTaperedTube(hPts, [0.019 * S, 0.015 * S], 10, 8, {
            profile: 'd_trim', aspect: 0.55, normalHint: [0, 0, 1]
        }), 0.14);
        animGroup.add(makeMesh(`shield_rib_horiz_${sx > 0 ? 'l' : 'r'}`, hRibGeo, matTrim));
        hRibGeo.dispose();
    }

    const flangePts = [];
    const flangeTeeth = 8;
    for (let i = 0; i < flangeTeeth * 2; i++) {
        const ang = (i / (flangeTeeth * 2)) * Math.PI * 2;
        const rad = i % 2 === 0 ? L.rBoss * 1.18 : L.rBoss * 0.96;
        flangePts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
    }
    const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flangePts, 0.022 * S, 0.005 * S, {
        axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.14);
    const flangeMesh = markNamedPart(makeMesh('shield_boss_flange', flangeGeo, matTrim));
    flangeMesh.position.set(0, L.bossY, bossFrontZ + 0.004 * S);
    animGroup.add(flangeMesh);
    flangeGeo.dispose();

    const bossProfile = [
        [0, 0], [L.rBoss * 0.96, 0], [L.rBoss * 0.94, 0.016 * S],
        [L.rBoss * 0.76, 0.036 * S], [L.rBoss * 0.44, 0.052 * S], [0, 0.058 * S]
    ];
    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile(bossProfile, 18), 0.16);
    const bossMesh = markNamedPart(makeMesh('shield_boss_dome', bossGeo, matSteel));
    bossMesh.position.set(0, L.bossY, bossFrontZ + 0.006 * S);
    bossMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(bossMesh);
    bossGeo.dispose();

    if (hasBossGem) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bossY, bossFrontZ + 0.064 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)), 0.18);
        const gemMesh = makeMesh('shield_core_gem', gemGeo, matGem, false);
        gemMesh.scale.set(0.88, 1.15, 0.65);
        corePivot.add(gemMesh);
        gemGeo.dispose();

        const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.024 * S, 0.026 * S, 0.004 * S, 2, 2.3), 0.14);
        const prongCoords = [[0, 0.040 * S], [0, -0.040 * S], [0.034 * S, 0], [-0.034 * S, 0]];
        prongCoords.forEach(([px, py], idx) => {
            const prong = makeMesh(`shield_gem_prong_${idx}`, prongGeo, matTrim);
            prong.position.set(px, L.bossY + py, bossFrontZ + 0.056 * S);
            animGroup.add(prong);
        });
        prongGeo.dispose();

        const runeGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.016 * S, 0.056 * S, 0.014 * S, 0.004 * S, 1, 2.0)), 0.15);
        const runeTop = makeMesh('shield_rune_inlay_top', runeGeo, matGem, false);
        runeTop.position.set(0, (L.yTop + L.bossY + L.rBoss) * 0.5, evalFrontZ(0, hwBoss) + 0.014 * S);
        animGroup.add(runeTop);
        const runeBot = makeMesh('shield_rune_inlay_bot', runeGeo, matGem, false);
        runeBot.position.set(0, L.yBot + L.H * 0.15, evalFrontZ(0, evalHalfW(0.15)) + 0.014 * S);
        animGroup.add(runeBot);
        runeGeo.dispose();
    }

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetUs = [0.18, 0.36, 0.54, 0.74, 0.89];
    rivetUs.forEach((u, idx) => {
        const hw = evalHalfW(u);
        const ry = L.yBot + u * L.H;
        for (const sx of [-1, 1]) {
            const rx = sx * (hw - 0.008 * S);
            const riv = makeMesh(`shield_rivet_${sx > 0 ? 'l' : 'r'}_${idx}`, rivetGeo, matTrim);
            riv.position.set(rx, ry, evalFrontZ(rx, hw) + 0.006 * S);
            animGroup.add(riv);
        }
    });
    rivetGeo.dispose();

    const heraldryMat = makeCanvasDecal('mat_shield_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.face,
            primaryColor: pal.trim,
            accentColor: glowHex,
            transparentBg: true
        });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.24, alphaTest: 0.15 });
    const decalY = L.yBot + L.H * 0.42;
    const decalCenterY = (L.yBot + L.yTop) * 0.5;
    mountSurfaceDecal('shield_heraldry_decal', bodyMesh, heraldryMat, [0.22 * S, 0.24 * S], {
        face: '+z',
        surfaceOffset: 0.005 * S,
        offsetUV: [0, decalY - decalCenterY],
        conformToSurface: 'auto',
        conformSegX: 8,
        conformSegY: 6,
        parent: animGroup
    });

    const plankSpecs = [
        { tag: 'c', xFrac: 0.0, u0: 0.12, u1: 0.88, w: 0.068 * S },
        { tag: 'l', xFrac: 0.42, u0: 0.28, u1: 0.84, w: 0.056 * S },
        { tag: 'r', xFrac: -0.42, u0: 0.28, u1: 0.84, w: 0.056 * S }
    ];
    for (const pl of plankSpecs) {
        const xPos = pl.xFrac * L.maxHalfW;
        const y0 = L.yBot + pl.u0 * L.H;
        const y1 = L.yBot + pl.u1 * L.H;
        const zBack = evalBackZ(xPos);
        const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(pl.w, y1 - y0, 0.020 * S, 0.006 * S, 2, 2.3), 0.10);
        const slat = makeMesh(`shield_back_plank_${pl.tag}`, slatGeo, matWood);
        slat.position.set(xPos, (y0 + y1) * 0.5, zBack + 0.002 * S);
        slat.rotation.y = Math.sign(xPos) * Math.abs(pl.xFrac) * (L.curveDepth / L.maxHalfW) * 1.1;
        animGroup.add(slat);
        slatGeo.dispose();
    }

    const cushionY = 0.02 * S;
    const cushionX = -0.105 * S;
    const cushionZ = evalBackZ(cushionX) - 0.012 * S;
    const cushionGeo = makeRoundedBox(0.14 * S, 0.24 * S, 0.036 * S, 0.014 * S, 2, 2.5);
    const cushionMesh = markNamedPart(makeMesh('shield_arm_cushion', cushionGeo, matLeather));
    cushionMesh.position.set(cushionX, cushionY, cushionZ);
    cushionMesh.rotation.y = -0.22;
    animGroup.add(cushionMesh);
    cushionGeo.dispose();

    const gripProfile = [
        [0, -L.gripLen * 0.5], [L.rGrip * 1.18, -L.gripLen * 0.48],
        [L.rGrip * 1.05, -L.gripLen * 0.34], [L.rGrip * 0.96, 0],
        [L.rGrip * 1.05, L.gripLen * 0.34], [L.rGrip * 1.18, L.gripLen * 0.48],
        [0, L.gripLen * 0.5]
    ];
    const gripBarGeo = makeLatheProfile(gripProfile, 14);
    const gripBar = markNamedPart(makeMesh('shield_grip_handle', gripBarGeo, matWood));
    gripBar.position.set(0, 0, 0);
    animGroup.add(gripBar);
    gripBarGeo.dispose();

    const gripWrapGeo = wrapRibbonOnSurface(L.rGrip * 1.02, -L.gripLen * 0.38, L.gripLen * 0.38, {
        turns: 5, samples: 40, thickness: 0.005 * S, width: 0.016 * S, embed: 0.002 * S, profile: 'strap'
    });
    const gripWrap = makeMesh('shield_grip_wrap', gripWrapGeo, matLeather);
    gripWrap.position.set(0, 0, 0);
    animGroup.add(gripWrap);
    gripWrapGeo.dispose();

    const zBackCenter = evalBackZ(0);
    for (const sy of [-1, 1]) {
        const yEnd = sy * (L.gripLen * 0.46);
        makeStrutBetween(`shield_grip_bracket_${sy > 0 ? 'top' : 'bot'}`, [0, yEnd, 0], [0, yEnd * 1.12, zBackCenter + 0.014 * S], [0.015 * S, 0.018 * S], matSteel, {
            embedA: 0.008 * S, embedB: 0.012 * S, radialSeg: 8, parent: animGroup
        });
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.036 * S, 0.016 * S, 0.005 * S, 2, 2.3), 0.14);
        const plate = makeMesh(`shield_grip_mount_plate_${sy > 0 ? 'top' : 'bot'}`, plateGeo, matSteel);
        plate.position.set(0, yEnd * 1.14, zBackCenter - 0.004 * S);
        animGroup.add(plate);
        plateGeo.dispose();
    }

    const strapYs = [0.095 * S, -0.055 * S];
    strapYs.forEach((sy, idx) => {
        const xA = -0.045 * S;
        const xB = -0.175 * S;
        const zA = evalBackZ(xA);
        const zB = evalBackZ(xB);
        const strapPts = [
            [xA, sy, zA + 0.008 * S],
            [xA - 0.015 * S, sy, zA - 0.055 * S],
            [(xA + xB) * 0.5, sy, Math.min(zA, zB) - 0.088 * S],
            [xB + 0.010 * S, sy, zB - 0.052 * S],
            [xB, sy, zB + 0.008 * S]
        ];
        const strapGeo = makeTaperedTube(strapPts, 0.016 * S, 16, 6, {
            profile: 'strap', aspect: 0.32, normalHint: [0, 1, 0]
        });
        animGroup.add(markNamedPart(makeMesh(`shield_forearm_strap_${idx + 1}`, strapGeo, matLeather)));
        strapGeo.dispose();

        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.038 * S, 0.016 * S, 0.004 * S, 2, 2.3), 0.15);
        const buckle = makeMesh(`shield_strap_buckle_${idx + 1}`, buckleGeo, matTrim);
        buckle.position.set((xA + xB) * 0.5, sy, Math.min(zA, zB) - 0.088 * S);
        animGroup.add(buckle);
        buckleGeo.dispose();
    });

    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0055 * S, 6, 12);
    for (const sx of [-1, 1]) {
        const rx = sx * (L.maxHalfW * 0.62);
        const ry = L.yBot + L.H * 0.80;
        const ring = makeMesh(`shield_guige_ring_${sx > 0 ? 'l' : 'r'}`, ringGeo, matTrim);
        ring.position.set(rx, ry, evalBackZ(rx) - 0.010 * S);
        ring.rotation.y = sx * 0.35;
        animGroup.add(ring);
    }
    ringGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, L.bossY, bossFrontZ + 0.075 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}