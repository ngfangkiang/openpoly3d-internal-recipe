// Asset: wooden_magic_wand | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi arcane wooden wand with spiral brass inlay, branch-cradled faceted crystal core,
// counter-rotating runic gyro rings, and skinned pommel ribbon tassel.

export const meta = {
    id: 'wooden_magic_wand',
    name: 'Wooden Magic Wand',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'arcane_focus', 'energy_core'],
    sceneTags: ['weapon', 'wand', 'magic', 'mage', 'wooden', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'elder_walnut', 'birch_ivory'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wandLength: { type: 'number', group: 'proportion', default: 0.42, min: 0.34, max: 0.56, step: 0.04 },
        crownSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasArcaneRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oak Starweaver Wand', values: { woodFinish: 'warm_oak', accentColor: '', wandLength: 0.42, crownSize: 1.0, hasArcaneRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Twig Wand', values: { woodFinish: 'birch_ivory', accentColor: '', wandLength: 0.34, crownSize: 0.8, hasArcaneRings: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Archmage Scepter Wand', values: { woodFinish: 'elder_walnut', accentColor: '#FF9E2C', wandLength: 0.56, crownSize: 1.25, hasArcaneRings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Astral Night Wand', values: { woodFinish: 'elder_walnut', accentColor: '#00E5FF', wandLength: 0.46, crownSize: 1.1, hasArcaneRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Druid Branch Wand', values: { woodFinish: 'warm_oak', accentColor: '#56FF9E', wandLength: 0.48, crownSize: 0.95, hasArcaneRings: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['arcane_spellbook_tome', 'crystal_mage_staff', 'wizard_pointed_hat', 'mana_potion_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeRoundedBox,
        makeSmoothBlob, makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        makeVolumetricShellPair, registerMaterialEffect,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['warm_oak', 'elder_walnut', 'birch_ivory'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wandLength = clamp(options.wandLength, 0.34, 0.56, 0.42);
    const crownSize = clamp(options.crownSize, 0.8, 1.25, 1.0);
    const hasArcaneRings = options.hasArcaneRings !== undefined ? Boolean(options.hasArcaneRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodFinish, accentColor, wandLength, crownSize, hasArcaneRings, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic' });

    const FINISHES = {
        warm_oak: { wood: '#9C6B3F', woodDark: '#6E4726', grip: '#5A3A22', brass: '#D4A24C', iron: '#3A414A', ribbon: '#2F6FD6', glow: '#FF3B6B' },
        elder_walnut: { wood: '#6E4726', woodDark: '#482D18', grip: '#3A2418', brass: '#DFB15B', iron: '#2C313A', ribbon: '#C93B4B', glow: '#00E5FF' },
        birch_ivory: { wood: '#D2B48C', woodDark: '#9A7852', grip: '#6E4A30', brass: '#C8A658', iron: '#4B525E', ribbon: '#3B8C5A', glow: '#FF9E2C' }
    };
    const pal = FINISHES[woodFinish] || FINISHES.warm_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const gripLen = 0.175 * S;
    const shaftLen = wandLength * S;
    const crownH = 0.155 * crownSize * S;
    const guardY = gripLen * 0.5 + 0.022 * S;
    const crownBaseY = guardY + shaftLen;
    const coreY = crownBaseY + crownH * 0.56;
    const tipY = crownBaseY + crownH * 1.18;

    const L = strictLayout({
        S,
        gripLen,
        rGrip: 0.021 * S,
        guardY,
        rCollar: 0.044 * S,
        shaftLen,
        rShaftBase: 0.024 * S,
        rShaftMid: 0.019 * S,
        rShaftTip: 0.015 * S,
        crownBaseY,
        crownH,
        rCrown: 0.064 * crownSize * S,
        coreY,
        rCore: 0.036 * crownSize * S,
        rRing1: 0.088 * crownSize * S,
        rRing2: 0.068 * crownSize * S,
        tipY
    });

    const matWood = makeMat('mat_wand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'bark', weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_wand_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_wand_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_wand_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_wand_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matRibbon = makeMat('mat_wand_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_wand_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matHalo = makeMat('mat_wand_halo', 'glass_clear', {
        color: glowHex, roughness: 0.08, metalness: 0.05,
        transparent: true, opacity: 0.28, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 1.4, pulseAmpRange: [0.85, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = FINISHES[applied.woodFinish] || FINISHES.warm_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wand_wood) matByName.mat_wand_wood.color.set(p.wood);
        if (matByName.mat_wand_wood_dark) matByName.mat_wand_wood_dark.color.set(p.woodDark);
        if (matByName.mat_wand_grip) matByName.mat_wand_grip.color.set(p.grip);
        if (matByName.mat_wand_brass) matByName.mat_wand_brass.color.set(p.brass);
        if (matByName.mat_wand_iron) matByName.mat_wand_iron.color.set(p.iron);
        if (matByName.mat_wand_ribbon) matByName.mat_wand_ribbon.color.set(p.ribbon);
        if (matByName.mat_wand_core) {
            matByName.mat_wand_core.color.set(g);
            setDayEmissive(matByName.mat_wand_core, g, 0.38);
            setNightEmissive(matByName.mat_wand_core, g, 1.55);
        }
        if (matByName.mat_wand_halo) {
            matByName.mat_wand_halo.color.set(g);
            setDayEmissive(matByName.mat_wand_halo, g, 0.18);
            setNightEmissive(matByName.mat_wand_halo, g, 0.85);
        }
    });

    // 1. Sculpted ergonomic grip & pommel anchored at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const bolsterGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rGrip * 1.15, -0.022 * S], [L.rCollar * 0.78, -0.008 * S],
        [L.rCollar * 0.96, 0.006 * S], [L.rCollar * 0.84, 0.020 * S], [L.rShaftBase * 1.12, 0.032 * S], [0, 0.032 * S]
    ], lodSeg(14, 10));
    const bolsterMesh = markNamedPart(makeMesh('wand_guard_collar', bolsterGeo, matWoodDark));
    bolsterMesh.position.set(0, L.guardY, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const brassBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.010 * S], [L.rCollar * 0.86, -0.010 * S], [L.rCollar * 1.05, 0.0],
        [L.rCollar * 0.90, 0.012 * S], [0, 0.012 * S]
    ], lodSeg(14, 10)), 0.14);
    const brassBand = markNamedPart(makeMesh('wand_guard_brass_ring', brassBandGeo, matBrass));
    brassBand.position.set(0, L.guardY + 0.003 * S, 0);
    animGroup.add(brassBand);
    brassBandGeo.dispose();

    // 4 sculpted lotus/leaf guard petals expanding the collar silhouette
    const petalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.013 * S, -0.006 * S], [0.013 * S, -0.006 * S],
        [0.018 * S, 0.022 * S], [0, 0.044 * S], [-0.018 * S, 0.022 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const petal = makeMesh(`wand_guard_petal_${i}`, petalGeo, matBrass);
        petal.position.set(Math.sin(ang) * L.rCollar * 0.72, L.guardY + 0.004 * S, Math.cos(ang) * L.rCollar * 0.72);
        petal.rotation.set(0.42, ang, 0);
        animGroup.add(petal);

        const riv = makeMesh(`wand_guard_rivet_${i}`, rivetGeo, matIron);
        riv.position.set(Math.sin(ang) * L.rCollar * 0.96, L.guardY + 0.002 * S, Math.cos(ang) * L.rCollar * 0.96);
        animGroup.add(riv);
    }
    petalGeo.dispose();
    rivetGeo.dispose();

    // Front & back circular rune medallion plinths with 256px arcane crest decals
    const medMat = makeCanvasDecal('mat_wand_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        for (let k = 0; k < 8; k++) {
            const r = k % 2 === 0 ? w * 0.30 : w * 0.11;
            const a = (k * Math.PI) / 4 - Math.PI * 0.5;
            const px = w * 0.5 + Math.cos(a) * r;
            const py = h * 0.5 + Math.sin(a) * r;
            if (k === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.30, clipCircle: true });

    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.032 * S, 0.018 * S, 0.006 * S, 2, 2.4));
    for (const sz of [1, -1]) {
        const tag = sz > 0 ? 'front' : 'back';
        const boss = makeMesh(`wand_medallion_${tag}`, bossGeo, matIron);
        boss.position.set(0, L.guardY + 0.003 * S, sz * (L.rCollar * 0.88));
        animGroup.add(boss);
        mountSurfaceDecal(`wand_crest_decal_${tag}`, boss, medMat, [0.025 * S, 0.025 * S], {
            face: sz > 0 ? '+z' : '-z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
        });
    }
    bossGeo.dispose();

    // 2. Organic carved wooden shaft with subtle crook & spiral brass vine inlay
    const shaftPts = [
        [0, L.guardY + 0.012 * S, 0],
        [0.005 * S, L.guardY + L.shaftLen * 0.25, 0.004 * S],
        [-0.006 * S, L.guardY + L.shaftLen * 0.52, -0.003 * S],
        [0.004 * S, L.guardY + L.shaftLen * 0.78, 0.003 * S],
        [0, L.crownBaseY + 0.014 * S, 0]
    ];
    const shaftRadii = [L.rShaftBase * 1.06, L.rShaftBase * 0.92, L.rShaftMid * 1.08, L.rShaftTip * 1.06, L.rShaftTip * 1.18];
    const shaftGeo = makeTaperedTube(shaftPts, shaftRadii, lodSeg(16, 12), lodSeg(12, 8), { capEnds: true });
    const shaftMesh = markNamedPart(makeMesh('wand_wooden_shaft', shaftGeo, matWood));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const evalShaftR = (_y, t) => L.rShaftBase * (1 - t) + L.rShaftTip * t + 0.002 * S * Math.sin(t * Math.PI * 2);
    const vineGeo = wrapRibbonOnSurface(evalShaftR, L.guardY + 0.032 * S, L.crownBaseY - 0.024 * S, {
        turns: 2.5, samples: 44, thickness: 0.0045 * S, width: 0.0075 * S, embed: 0.0018 * S, profile: 'strap'
    });
    const vineMesh = markNamedPart(makeMesh('wand_brass_spiral_inlay', vineGeo, matBrass));
    animGroup.add(vineMesh);
    vineGeo.dispose();

    // Asymmetric carved bark knots & branch buds along shaft
    const knotSpecs = [
        { t: 0.34, ang: 0.9, r: 0.014 * S, len: 0.028 * S },
        { t: 0.68, ang: -2.2, r: 0.012 * S, len: 0.024 * S }
    ];
    for (let i = 0; i < knotSpecs.length; i++) {
        const ks = knotSpecs[i];
        const ky = L.guardY + L.shaftLen * ks.t;
        const kr = evalShaftR(ky, ks.t);
        const budGeo = makeTaperedTube([
            [0, 0, 0],
            [Math.cos(ks.ang) * ks.len * 0.65, ks.len * 0.45, Math.sin(ks.ang) * ks.len * 0.65],
            [Math.cos(ks.ang) * ks.len, ks.len * 0.95, Math.sin(ks.ang) * ks.len]
        ], [ks.r * 0.95, ks.r * 0.68, ks.r * 0.32], 6, 8, { capEnds: true });
        const budMesh = makeMesh(`wand_wood_bud_${i}`, budGeo, matWoodDark);
        budMesh.position.set(Math.cos(ks.ang) * (kr * 0.55), ky, Math.sin(ks.ang) * (kr * 0.55));
        animGroup.add(budMesh);
        budGeo.dispose();

        const knotCapGeo = makeSmoothBlob(ks.r * 0.52, { wSeg: 8, hSeg: 6, amp: 0.14, seed: 11 + i * 7 });
        const knotCap = makeMesh(`wand_bud_tip_${i}`, knotCapGeo, matBrass);
        knotCap.position.set(
            Math.cos(ks.ang) * (kr * 0.55 + ks.len * 0.92),
            ky + ks.len * 0.90,
            Math.sin(ks.ang) * (kr * 0.55 + ks.len * 0.92)
        );
        animGroup.add(knotCap);
        knotCapGeo.dispose();
    }

    // 3 recessed arcane rune studs embedded along shaft front/back spine
    const studGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0075 * S, 0)), 0.16);
    for (let i = 0; i < 3; i++) {
        const t = 0.22 + i * 0.26;
        const sy = L.guardY + L.shaftLen * t;
        const sr = evalShaftR(sy, t);
        const sgn = i % 2 === 0 ? 1 : -1;
        const stud = makeMesh(`wand_shaft_rune_${i}`, studGemGeo, matCore, false);
        stud.position.set(0, sy, sgn * (sr + 0.001 * S));
        stud.scale.set(0.85, 1.35, 0.72);
        animGroup.add(stud);
    }
    studGemGeo.dispose();

    // 3. Oversized Arcane Crown Cradle (ferrule + 4 curved branch prongs + crescent wings)
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S], [L.rShaftTip * 1.18, -0.018 * S], [L.rCrown * 0.56, -0.002 * S],
        [L.rCrown * 0.68, 0.016 * S], [L.rCrown * 0.48, 0.032 * S], [0, 0.032 * S]
    ], lodSeg(14, 10)), 0.14);
    const ferruleMesh = markNamedPart(makeMesh('wand_crown_ferrule', ferruleGeo, matBrass));
    ferruleMesh.position.set(0, L.crownBaseY, 0);
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const cradleCupGeo = makeLatheProfile([
        [0, 0.010 * S], [L.rCrown * 0.42, 0.010 * S], [L.rCrown * 0.54, 0.026 * S],
        [L.rCrown * 0.36, 0.040 * S], [0, 0.040 * S]
    ], lodSeg(12, 8));
    const cradleCup = makeMesh('wand_crown_cup', cradleCupGeo, matIron);
    cradleCup.position.set(0, L.crownBaseY, 0);
    animGroup.add(cradleCup);
    cradleCupGeo.dispose();

    const prongStudGeo = new THREE.SphereGeometry(0.0085 * crownSize * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const prongPts = [
            [ca * L.rCrown * 0.34, L.crownBaseY + 0.010 * S, sa * L.rCrown * 0.34],
            [ca * L.rCrown * 0.92, L.crownBaseY + L.crownH * 0.38, sa * L.rCrown * 0.92],
            [ca * L.rCrown * 0.84, L.crownBaseY + L.crownH * 0.78, sa * L.rCrown * 0.84],
            [ca * L.rCrown * 0.44, L.crownBaseY + L.crownH * 1.04, sa * L.rCrown * 0.44]
        ];
        const prongGeo = makeTaperedTube(
            prongPts,
            [0.013 * crownSize * S, 0.0105 * crownSize * S, 0.008 * crownSize * S, 0.0045 * crownSize * S],
            lodSeg(12, 8), lodSeg(8, 6), { capEnds: true }
        );
        const prong = makeMesh(`wand_crown_prong_${i}`, prongGeo, i % 2 === 0 ? matWoodDark : matBrass);
        animGroup.add(prong);
        prongGeo.dispose();

        const pStud = makeMesh(`wand_prong_tip_${i}`, prongStudGeo, matBrass);
        pStud.position.set(ca * L.rCrown * 0.92, L.crownBaseY + L.crownH * 0.38, sa * L.rCrown * 0.92);
        animGroup.add(pStud);
    }
    prongStudGeo.dispose();

    // Pair of sculpted side finial wings flanking the crown base
    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.052 * crownSize * S, 0.020 * crownSize * S],
        [0.068 * crownSize * S, 0.068 * crownSize * S], [0.036 * crownSize * S, 0.048 * crownSize * S],
        [0.012 * crownSize * S, 0.022 * crownSize * S]
    ], 0.011 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.0035 * S, bevelSegments: 2 }), 0.14);
    for (const sx of [-1, 1]) {
        const wing = makeMesh(`wand_crown_wing_${sx > 0 ? 'l' : 'r'}`, wingGeo, matBrass);
        wing.position.set(sx * L.rCrown * 0.38, L.crownBaseY + 0.010 * S, 0);
        if (sx < 0) wing.rotation.y = Math.PI;
        animGroup.add(wing);
    }
    wingGeo.dispose();

    // 4. Levitating Arcane Crystal Core under core_pivot (role: 'energy_core')
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.4 }
    }));
    const rawCrystalGeo = makeLatheProfile([
        [0, -L.rCore * 1.45],
        [L.rCore * 0.88, -L.rCore * 0.15],
        [L.rCore * 0.72, L.rCore * 0.45],
        [0, L.rCore * 1.65]
    ], 6);
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(rawCrystalGeo), 0.18);
    const corePair = makeVolumetricShellPair('wand_arcane_crystal', crystalGeo, matCore, matHalo, {
        coreScale: 0.84, gltfSafeOpaqueCore: true
    });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(corePair.group);
    crystalGeo.dispose();

    // 5. Optional counter-rotating runic gyro rings (structure knob: hasArcaneRings)
    if (hasArcaneRings) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_tilt_offset', { rot: [0.46, 0, 0.28] });
        const ring1Geo = new THREE.TorusGeometry(L.rRing1, 0.0055 * crownSize * S, 6, lodSeg(24, 16));
        const ring1Mesh = makeMesh('wand_gyro_ring_outer', ring1Geo, matBrass, false);
        ring1Mesh.userData.allowFloat = true;
        ring1Offset.add(ring1Mesh);
        ring1Geo.dispose();

        const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0085 * crownSize * S, 0)), 0.15);
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const pip = makeMesh(`wand_ring_star_${i}`, pipGeo, i % 2 === 0 ? matCore : matBrass, false);
            pip.position.set(Math.cos(a) * L.rRing1, Math.sin(a) * L.rRing1, 0);
            pip.userData.allowFloat = true;
            ring1Offset.add(pip);
        }

        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -30, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_tilt_offset', { rot: [-0.52, 0, -0.34] });
        const ring2Geo = new THREE.TorusGeometry(L.rRing2, 0.0045 * crownSize * S, 6, lodSeg(20, 14));
        const ring2Mesh = makeMesh('wand_gyro_ring_inner', ring2Geo, matIron, false);
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(ring2Mesh);
        ring2Geo.dispose();

        for (const sgn of [-1, 1]) {
            const mote = makeMesh(`wand_orbit_mote_${sgn > 0 ? 'a' : 'b'}`, pipGeo, matCore, false);
            mote.position.set(sgn * L.rRing2, 0, 0);
            mote.userData.allowFloat = true;
            ring2Offset.add(mote);
        }
        pipGeo.dispose();
    }

    // 6. Pommel brass eyelet & skinned silk ribbon tassel (<= 0.16m)
    const eyeRingGeo = new THREE.TorusGeometry(0.015 * S, 0.0042 * S, 6, 12);
    const eyeRing = makeMesh('wand_pommel_ring', eyeRingGeo, matBrass);
    eyeRing.position.set(0, gripRes.pommelBottomY - 0.008 * S, 0);
    animGroup.add(eyeRing);
    eyeRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.012 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('wand_pommel_tassel', [
        [0, 0, 0], [0.006 * S, -0.062 * S, -0.009 * S], [0.011 * S, -0.132 * S, -0.015 * S]
    ], [0.012 * S, 0.019 * S, 0.007 * S], matRibbon, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    const charmGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    const charmBead = makeMesh('wand_tassel_bead', charmGeo, matBrass);
    charmBead.position.set(0, -0.012 * S, 0);
    tassel.bones[0].add(charmBead);
    charmGeo.dispose();

    // 7. Strongly-bound sockets & analytical capsule collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_wand_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}