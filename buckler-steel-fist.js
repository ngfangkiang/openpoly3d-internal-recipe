// Asset: buckler_steel_fist | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi heavy steel fist buckler with embossed gauntlet boss, knuckle spikes & rear harness.
export const meta = {
    id: 'buckler_steel_fist',
    name: 'Steel Fist Buckler',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'bash_weapon', 'energy_core'],
    sceneTags: ['shield', 'buckler', 'fist', 'steel', 'gauntlet', 'paladin', 'dwarf', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bucklerRadius: { type: 'number', group: 'proportion', default: 0.28, min: 0.23, max: 0.34, step: 0.02 },
        rimThickness: { type: 'number', group: 'proportion', default: 0.052, min: 0.038, max: 0.068, step: 0.006 },
        hasKnuckleSpikes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ironclad Fist Buckler', values: { rarity: 'legendary', accentColor: '', bucklerRadius: 0.28, rimThickness: 0.052, hasKnuckleSpikes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Duelist Parry Buckler', values: { rarity: 'rare', accentColor: '', bucklerRadius: 0.23, rimThickness: 0.040, hasKnuckleSpikes: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Siege Breaker Buckler', values: { rarity: 'legendary', accentColor: '', bucklerRadius: 0.34, rimThickness: 0.066, hasKnuckleSpikes: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runeforged Night Fist', values: { rarity: 'epic', accentColor: '#00E5FF', bucklerRadius: 0.29, rimThickness: 0.052, hasKnuckleSpikes: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Gilded Bulwark Disc', values: { rarity: 'epic', accentColor: '#FF9E2C', bucklerRadius: 0.31, rimThickness: 0.062, hasKnuckleSpikes: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'iron_brawler_gauntlet', 'paladin_tower_shield', 'forge_warhammer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeTaperedTube, makeFaceted, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bucklerRadius = clamp(options.bucklerRadius, 0.23, 0.34, 0.28);
    const rimThickness = clamp(options.rimThickness, 0.038, 0.068, 0.052);
    const hasKnuckleSpikes = options.hasKnuckleSpikes !== undefined ? Boolean(options.hasKnuckleSpikes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bucklerRadius, rimThickness, hasKnuckleSpikes, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { steel: '#BDC9D6', trim: '#8F9AA8', iron: '#343B46', leather: '#523624', cloth: '#2F6FD6', glow: '#2F81F7' },
        epic: { steel: '#B4C0D4', trim: '#7A649E', iron: '#2A2D38', leather: '#422B3A', cloth: '#6A3899', glow: '#A371F7' },
        legendary: { steel: '#C8D3DF', trim: '#D4A24C', iron: '#3A414A', leather: '#5A3A22', cloth: '#B83646', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBuckler = bucklerRadius * S;
    const rimW = rimThickness * S;
    const dishZ0 = 0.042 * S;
    const dishDepth = 0.046 * S;
    const bossZ = dishZ0 + dishDepth;
    const fistFrontZ = bossZ + (hasKnuckleSpikes ? 0.104 * S : 0.076 * S);

    const L = strictLayout({
        S,
        rBuckler,
        rimW,
        rimDepth: 0.034 * S,
        rBoss: Math.min(rBuckler * 0.48, 0.138 * S),
        dishZ0,
        dishDepth,
        bossZ,
        fistFrontZ,
        gripLen: 0.155 * S,
        rGrip: 0.020 * S,
        rRivet: 0.011 * S,
        rSpike: 0.013 * S,
        spikeH: 0.034 * S
    });

    const matSteel = makeMat('mat_buckler_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matTrim = makeMat('mat_buckler_trim', 'metal_hardware', { color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_buckler_iron', 'metal_hardware', { color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82 });
    const matLeather = makeMat('mat_buckler_leather', 'secondary_trim', { color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_buckler_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_buckler_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_buckler_steel) matByName.mat_buckler_steel.color.set(p.steel);
        if (matByName.mat_buckler_trim) matByName.mat_buckler_trim.color.set(p.trim);
        if (matByName.mat_buckler_iron) matByName.mat_buckler_iron.color.set(p.iron);
        if (matByName.mat_buckler_leather) matByName.mat_buckler_leather.color.set(p.leather);
        if (matByName.mat_buckler_cloth) matByName.mat_buckler_cloth.color.set(p.cloth);
        if (matByName.mat_buckler_gem) {
            matByName.mat_buckler_gem.color.set(g);
            setDayEmissive(matByName.mat_buckler_gem, g, 0.35);
            setNightEmissive(matByName.mat_buckler_gem, g, 1.50);
        }
    });

    const ringPolygon = (radius, segs, reverse = false) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return reverse ? pts.reverse() : pts;
    };

    const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBuckler * 0.52, 0.004 * S],
        [L.rBuckler * 0.86, -0.004 * S],
        [L.rBuckler * 0.96, 0.004 * S],
        [L.rBuckler * 0.96, 0.020 * S],
        [L.rBuckler * 0.84, 0.028 * S],
        [L.rBuckler * 0.56, L.dishDepth * 0.82],
        [L.rBuckler * 0.36, L.dishDepth],
        [0, L.dishDepth]
    ], 24), 0.12);
    const dishMesh = markNamedPart(makeMesh('buckler_outer_plate', dishGeo, matIron));
    dishMesh.rotation.x = Math.PI * 0.5;
    dishMesh.position.set(0, 0, L.dishZ0);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    const rimOuterPts = ringPolygon(L.rBuckler, 16, false);
    const rimInnerPts = ringPolygon(L.rBuckler - L.rimW, 16, true);
    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rimOuterPts, L.rimDepth, 0.008 * S, {
        axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2, holes: [rimInnerPts]
    }), 0.15);
    const rimMesh = markNamedPart(makeMesh('buckler_rim_ring', rimGeo, matTrim));
    rimMesh.position.set(0, 0, L.dishZ0 + 0.015 * S);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    const bezelOuterPts = ringPolygon(L.rBoss + 0.022 * S, 12, false);
    const bezelInnerPts = ringPolygon(L.rBoss - 0.010 * S, 12, true);
    const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bezelOuterPts, 0.026 * S, 0.006 * S, {
        axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2, holes: [bezelInnerPts]
    }), 0.14);
    const bezelMesh = markNamedPart(makeMesh('buckler_inner_bezel', bezelGeo, matTrim));
    bezelMesh.position.set(0, 0, L.bossZ - 0.006 * S);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const ribLen = (L.rBuckler - L.rimW * 0.78) - (L.rBoss + 0.012 * S);
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, Math.max(0.05 * S, ribLen), 0.018 * S, 0.006 * S, 2, 2.4, 0.86));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const rMid = L.rBoss + 0.012 * S + ribLen * 0.5;
        const rib = makeMesh(`buckler_rib_${i}`, ribGeo, matSteel);
        rib.position.set(Math.sin(ang) * rMid, Math.cos(ang) * rMid, L.dishZ0 + 0.032 * S);
        rib.rotation.z = -ang;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.048 * S, L.rimDepth + 0.014 * S, 0.009 * S, 2, 2.45));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const rC = L.rBuckler - L.rimW * 0.42;
        const cl = makeMesh(`buckler_rim_clamp_${i}`, clampGeo, matIron);
        cl.position.set(Math.sin(ang) * rC, Math.cos(ang) * rC, L.dishZ0 + 0.018 * S);
        cl.rotation.z = -ang;
        animGroup.add(cl);
    }
    clampGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const rRiv = L.rBuckler - L.rimW * 0.50;
        const riv = makeMesh(`buckler_rim_rivet_${i}`, rivetGeo, matSteel);
        riv.position.set(Math.sin(ang) * rRiv, Math.cos(ang) * rRiv, L.dishZ0 + 0.033 * S);
        riv.scale.set(1, 1, 0.65);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const crestPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.054 * S, 0.018 * S, 0.008 * S, 2, 2.4));
    const crestPlate = markNamedPart(makeMesh('buckler_crest_plate', crestPlateGeo, matIron));
    crestPlate.position.set(0.048 * S, L.rBuckler - L.rimW * 0.54, L.dishZ0 + 0.036 * S);
    crestPlate.rotation.z = -0.18;
    animGroup.add(crestPlate);
    crestPlateGeo.dispose();

    const crestDecalMat = makeCanvasDecal('mat_buckler_heraldry', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.18);
        ctx2d.lineTo(w * 0.72, h * 0.50);
        ctx2d.lineTo(w * 0.50, h * 0.82);
        ctx2d.lineTo(w * 0.28, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = pal.steel;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.16, h * 0.50);
        ctx2d.lineTo(w * 0.32, h * 0.50);
        ctx2d.moveTo(w * 0.68, h * 0.50);
        ctx2d.lineTo(w * 0.84, h * 0.50);
        ctx2d.stroke();
    }, { width: 256, height: 160, roughness: 0.28, metalness: 0.30, transparent: false });
    mountSurfaceDecal('buckler_crest_decal', crestPlate, crestDecalMat, [0.068 * S, 0.038 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const cuffGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.056 * S, 0.044 * S, 0.012 * S, 2, 2.45, 1.16));
    const cuffMesh = markNamedPart(makeMesh('fist_gauntlet_cuff', cuffGeo, matTrim));
    cuffMesh.position.set(0, -0.072 * S, L.bossZ + 0.014 * S);
    animGroup.add(cuffMesh);
    cuffGeo.dispose();

    const palmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.092 * S, 0.058 * S, 0.016 * S, 2, 2.4, 1.08));
    const palmMesh = markNamedPart(makeMesh('fist_palm_core', palmGeo, matSteel));
    palmMesh.position.set(0, -0.006 * S, L.bossZ + 0.024 * S);
    animGroup.add(palmMesh);
    palmGeo.dispose();

    const fingerConfigs = [
        { x: -0.042 * S, y: 0.034 * S, w: 0.027 * S, h: 0.056 * S, d: 0.042 * S, rotZ: 0.08 },
        { x: -0.014 * S, y: 0.041 * S, w: 0.028 * S, h: 0.062 * S, d: 0.046 * S, rotZ: 0.02 },
        { x: 0.014 * S, y: 0.039 * S, w: 0.028 * S, h: 0.060 * S, d: 0.045 * S, rotZ: -0.02 },
        { x: 0.041 * S, y: 0.031 * S, w: 0.026 * S, h: 0.052 * S, d: 0.040 * S, rotZ: -0.08 }
    ];
    fingerConfigs.forEach((fc, idx) => {
        const fGeo = bakeConvexEdgeHighlight(makeRoundedBox(fc.w, fc.h, fc.d, 0.008 * S, 2, 2.35));
        const fMesh = makeMesh(`fist_finger_${idx}`, fGeo, matSteel);
        fMesh.position.set(fc.x, fc.y, L.bossZ + 0.050 * S);
        fMesh.rotation.z = fc.rotZ;
        animGroup.add(fMesh);
        fGeo.dispose();
    });

    const knuckleBridgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.062 * S, -0.014 * S], [0.062 * S, -0.014 * S],
        [0.054 * S, 0.016 * S], [0, 0.024 * S], [-0.054 * S, 0.016 * S]
    ], 0.030 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.16);
    const knuckleBridge = markNamedPart(makeMesh('fist_knuckle_bridge', knuckleBridgeGeo, matTrim));
    knuckleBridge.position.set(0, 0.054 * S, L.bossZ + 0.048 * S);
    animGroup.add(knuckleBridge);
    knuckleBridgeGeo.dispose();

    const thumbBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.052 * S, 0.038 * S, 0.010 * S, 2, 2.4));
    const thumbBase = makeMesh('fist_thumb_base', thumbBaseGeo, matSteel);
    thumbBase.position.set(-0.056 * S, -0.012 * S, L.bossZ + 0.048 * S);
    thumbBase.rotation.z = -0.32;
    animGroup.add(thumbBase);
    thumbBaseGeo.dispose();

    const thumbTipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.032 * S, 0.034 * S, 0.010 * S, 2, 2.4));
    const thumbTip = markNamedPart(makeMesh('fist_thumb_tip', thumbTipGeo, matSteel));
    thumbTip.position.set(-0.014 * S, 0.002 * S, L.bossZ + 0.062 * S);
    thumbTip.rotation.z = 0.14;
    animGroup.add(thumbTip);
    thumbTipGeo.dispose();

    const gemCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.028 * S, 0.008 * S], [0.020 * S, 0.014 * S], [0, 0.014 * S]
    ], 8), 0.12);
    const gemCollar = makeMesh('fist_core_collar', gemCollarGeo, matTrim);
    gemCollar.rotation.x = Math.PI * 0.5;
    gemCollar.position.set(0, -0.042 * S, L.bossZ + 0.046 * S);
    animGroup.add(gemCollar);
    gemCollarGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, -0.042 * S, L.bossZ + 0.058 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: roleProfile.enableEnergyCore ? 18 : 10, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.021 * S, 0)), 0.14);
    const gemMesh = makeMesh('buckler_core_gem', gemGeo, matGem, false);
    gemMesh.scale.set(1, 1, 0.72);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    if (hasKnuckleSpikes) {
        const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(L.rSpike, L.spikeH, 4)), 0.16);
        fingerConfigs.forEach((fc, idx) => {
            const sp = makeMesh(`fist_knuckle_spike_${idx}`, spikeGeo, matSteel);
            sp.rotation.x = Math.PI * 0.5;
            sp.position.set(fc.x, fc.y + 0.006 * S, L.bossZ + 0.078 * S);
            animGroup.add(sp);
        });
        spikeGeo.dispose();

        const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.022 * S, -0.012 * S], [0.022 * S, -0.012 * S],
            [0.010 * S, 0.036 * S], [-0.010 * S, 0.036 * S]
        ], 0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.16);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const rLug = L.rBuckler - 0.008 * S;
            const lug = makeMesh(`buckler_rim_lug_${i}`, lugGeo, matSteel);
            lug.position.set(Math.sin(ang) * rLug, Math.cos(ang) * rLug, L.dishZ0 + 0.016 * S);
            lug.rotation.z = -ang;
            animGroup.add(lug);
        }
        lugGeo.dispose();
    }

    const backPadGeo = makeRoundedBox(0.148 * S, 0.195 * S, 0.020 * S, 0.009 * S, 2, 2.35);
    const backPad = markNamedPart(makeMesh('buckler_back_cushion', backPadGeo, matCloth));
    backPad.position.set(0, 0, L.dishZ0 - 0.002 * S);
    animGroup.add(backPad);
    backPadGeo.dispose();

    const halfGrip = L.gripLen * 0.5;
    const gripCoreGeo = makeLatheProfile([
        [0, -halfGrip], [L.rGrip * 1.18, -halfGrip], [L.rGrip * 1.12, -halfGrip + 0.014 * S],
        [L.rGrip * 0.94, -halfGrip * 0.55], [L.rGrip * 1.06, 0], [L.rGrip * 0.94, halfGrip * 0.55],
        [L.rGrip * 1.12, halfGrip - 0.014 * S], [L.rGrip * 1.18, halfGrip], [0, halfGrip]
    ], 14);
    const gripBar = markNamedPart(makeMesh('buckler_grip_bar', gripCoreGeo, matLeather));
    animGroup.add(gripBar);
    gripCoreGeo.dispose();

    const gripWrapGeo = wrapRibbonOnSurface(L.rGrip * 1.02, -halfGrip + 0.016 * S, halfGrip - 0.016 * S, {
        turns: 5.0, samples: 40, thickness: 0.004 * S, width: 0.016 * S, embed: 0.001 * S, profile: 'strap'
    });
    animGroup.add(makeMesh('buckler_grip_wrap', gripWrapGeo, matLeather));
    gripWrapGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S], [L.rGrip * 1.28, -0.012 * S], [L.rGrip * 1.28, 0.012 * S], [0, 0.012 * S]
    ], 12), 0.12);
    for (const sy of [-1, 1]) {
        const fer = makeMesh(`buckler_grip_ferrule_${sy > 0 ? 't' : 'b'}`, ferruleGeo, matTrim);
        fer.position.set(0, sy * (halfGrip - 0.006 * S), 0);
        animGroup.add(fer);
        makeStrutBetween(
            `buckler_grip_post_${sy > 0 ? 't' : 'b'}`,
            [0, sy * (halfGrip - 0.006 * S), 0],
            [0, sy * (halfGrip + 0.018 * S), L.dishZ0 + 0.012 * S],
            [0.011 * S, 0.013 * S], matIron, { embed: 0.008 * S, parent: animGroup }
        );
    }
    ferruleGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.028 * S, 0.010 * S, 0.004 * S, 2, 2.3));
    for (const sy of [-1, 1]) {
        const yS = sy * 0.096 * S;
        const strapGeo = makeTaperedTube([
            [-0.088 * S, yS, L.dishZ0 + 0.004 * S],
            [-0.068 * S, yS, -0.026 * S],
            [0, yS, -0.048 * S],
            [0.068 * S, yS, -0.026 * S],
            [0.088 * S, yS, L.dishZ0 + 0.004 * S]
        ], [0.013 * S, 0.014 * S, 0.014 * S, 0.014 * S, 0.013 * S], 18, 8, {
            profile: 'strap', aspect: 0.34, normalHint: [0, 1, 0]
        });
        animGroup.add(makeMesh(`buckler_forearm_strap_${sy > 0 ? 'u' : 'l'}`, strapGeo, matLeather));
        strapGeo.dispose();

        const bkl = makeMesh(`buckler_strap_buckle_${sy > 0 ? 'u' : 'l'}`, buckleGeo, matTrim);
        bkl.position.set(0.056 * S, yS, -0.032 * S);
        bkl.rotation.y = 0.55;
        animGroup.add(bkl);
    }
    buckleGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, 0, L.fistFrontZ + 0.018 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_buckler_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}