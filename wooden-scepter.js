// Asset: wooden_scepter | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (arcane_staff) | Rig: handheld_showcase | Pivot: grip-center
// 5-Layer Hero Anatomy: Turned Hardwood Shaft, Gnarled Prong Crown, Arcane Core & Orbit Rings

export const meta = {
    id: 'wooden_scepter',
    name: 'Wooden Scepter',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'scepter', 'staff', 'wood', 'mage', 'druid', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'oak', options: ['oak', 'ebony', 'elderwood'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.72, min: 0.54, max: 0.96, step: 0.06 },
        crownScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Grovekeeper Scepter', values: { woodFinish: 'oak', accentColor: '', shaftLength: 0.72, crownScale: 1.0, hasOrbitRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Wand', values: { woodFinish: 'elderwood', accentColor: '', shaftLength: 0.54, crownScale: 0.85, hasOrbitRings: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Archdruid Royal Scepter', values: { woodFinish: 'oak', accentColor: '#FF9E2C', shaftLength: 0.96, crownScale: 1.25, hasOrbitRings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonwood Night Scepter', values: { woodFinish: 'ebony', accentColor: '#00E5FF', shaftLength: 0.78, crownScale: 1.05, hasOrbitRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Thornwood Sovereign', values: { woodFinish: 'ebony', accentColor: '#FF3B6B', shaftLength: 0.66, crownScale: 1.2, hasOrbitRings: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arcane_spellbook_tome', 'forest_druid_hood', 'rune_mana_potion', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeRoundedBox,
        makeFaceted, makeSkinnedTube, wrapRibbonOnSurface, makeVolumetricShellPair,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['oak', 'ebony', 'elderwood'], 'oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.54, 0.96, 0.72);
    const crownScale = clamp(options.crownScale, 0.8, 1.25, 1.0);
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodFinish, accentColor, shaftLength, crownScale, hasOrbitRings, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic' });

    const PALETTES = {
        oak: { wood: '#9C6B3F', darkWood: '#6E4726', brass: '#D4A24C', iron: '#3E4550', grip: '#5A3A22', leaf: '#56A846', cloth: '#C93B4B', glow: '#00E5FF' },
        ebony: { wood: '#4D3D36', darkWood: '#2E2420', brass: '#DEB65C', iron: '#343A44', grip: '#3A2820', leaf: '#3B8C5A', cloth: '#7A389A', glow: '#FF3B6B' },
        elderwood: { wood: '#C49A64', darkWood: '#845B34', brass: '#D6964E', iron: '#4A4E58', grip: '#684022', leaf: '#6BB554', cloth: '#2F6FD6', glow: '#FF9E2C' }
    };
    const pal = PALETTES[woodFinish] || PALETTES.oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.24 * S,
        rGrip: 0.025 * S,
        shaftLen: shaftLength * S,
        rShaftBase: 0.029 * S,
        rShaftWaist: 0.022 * S,
        rShaftNeck: 0.044 * S,
        crownS: crownScale * S,
        rCrownCollar: 0.068 * crownScale * S,
        crownH: 0.25 * crownScale * S,
        rCore: 0.056 * crownScale * S,
        rRing1: 0.118 * crownScale * S,
        rRing2: 0.094 * crownScale * S,
        hasOrbitRings
    });

    const matWood = makeMat('mat_scepter_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'bark', weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_scepter_wood_dark', 'wood_natural', {
        color: pal.darkWood, roughness: 0.78, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_scepter_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_scepter_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matGrip = makeMat('mat_scepter_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matLeaf = makeMat('mat_scepter_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.52, metalness: 0.02, microKind: 'cloth'
    });
    const matTassel = makeMat('mat_scepter_tassel', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_scepter_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });
    const matAura = makeMat('mat_scepter_aura', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        transparent: true, opacity: nightMode ? 0.32 : 0.16, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.oak;
        const g = rHex(applied.accentColor, p.glow);
        const isNight = Boolean(applied.nightMode);
        if (matByName.mat_scepter_wood) matByName.mat_scepter_wood.color.set(p.wood);
        if (matByName.mat_scepter_wood_dark) matByName.mat_scepter_wood_dark.color.set(p.darkWood);
        if (matByName.mat_scepter_brass) matByName.mat_scepter_brass.color.set(p.brass);
        if (matByName.mat_scepter_grip) matByName.mat_scepter_grip.color.set(p.grip);
        if (matByName.mat_scepter_leaf) matByName.mat_scepter_leaf.color.set(p.leaf);
        if (matByName.mat_scepter_tassel) matByName.mat_scepter_tassel.color.set(p.cloth);
        if (matByName.mat_scepter_gem) {
            matByName.mat_scepter_gem.color.set(g);
            setDayEmissive(matByName.mat_scepter_gem, g, 0.38);
            setNightEmissive(matByName.mat_scepter_gem, g, 1.50);
        }
        if (matByName.mat_scepter_aura) {
            matByName.mat_scepter_aura.color.set(g);
            matByName.mat_scepter_aura.opacity = isNight ? 0.32 : 0.16;
            setDayEmissive(matByName.mat_scepter_aura, g, 0.30);
            setNightEmissive(matByName.mat_scepter_aura, g, 1.15);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const finialGeo = makeLatheProfile([
        [0, -0.095 * S], [0.016 * S, -0.072 * S], [0.036 * S, -0.038 * S],
        [0.030 * S, -0.010 * S], [0.024 * S, 0.016 * S], [0, 0.016 * S]
    ], 14);
    const pommelFinial = markNamedPart(makeMesh('scepter_pommel_finial', finialGeo, matWoodDark));
    pommelFinial.position.set(0, gripRes.pommelBottomY + 0.008 * S, 0);
    animGroup.add(pommelFinial);
    finialGeo.dispose();

    const shaftStartY = gripRes.topY - 0.014 * S;
    const shaftTopY = shaftStartY + L.shaftLen;
    const shaftGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftBase * 1.15, 0],
        [L.rShaftBase * 1.24, 0.03 * L.shaftLen],
        [L.rShaftBase * 0.92, 0.12 * L.shaftLen],
        [L.rShaftWaist, 0.36 * L.shaftLen],
        [L.rShaftBase * 1.12, 0.56 * L.shaftLen],
        [L.rShaftBase * 0.96, 0.66 * L.shaftLen],
        [L.rShaftBase * 1.18, 0.84 * L.shaftLen],
        [L.rShaftNeck, 0.96 * L.shaftLen],
        [L.rShaftNeck * 0.92, L.shaftLen],
        [0, L.shaftLen]
    ], 16);
    const shaftMesh = markNamedPart(makeMesh('scepter_wooden_shaft', shaftGeo, matWood));
    shaftMesh.position.set(0, shaftStartY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const vineGeo = wrapRibbonOnSurface(
        (_y, t) => L.rShaftWaist + (L.rShaftBase * 1.14 - L.rShaftWaist) * t,
        shaftStartY + 0.14 * L.shaftLen,
        shaftStartY + 0.86 * L.shaftLen,
        { turns: 1.85, samples: 44, thickness: 0.009 * S, width: 0.016 * S, embed: 0.003 * S, profile: 'strap' }
    );
    animGroup.add(markNamedPart(makeMesh('scepter_carved_vine', vineGeo, matWoodDark)));
    vineGeo.dispose();

    const ferruleYList = [shaftStartY + 0.08 * L.shaftLen, shaftStartY + 0.56 * L.shaftLen];
    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const [fi, fy] of ferruleYList.entries()) {
        const rBand = (fi === 0 ? L.rShaftBase * 1.16 : L.rShaftBase * 1.24);
        const fGeo = makeLatheProfile([
            [0, -0.022 * S], [rBand * 0.94, -0.022 * S], [rBand * 1.12, -0.014 * S],
            [rBand * 1.06, 0], [rBand * 1.12, 0.014 * S], [rBand * 0.94, 0.022 * S], [0, 0.022 * S]
        ], 14);
        const ferrule = markNamedPart(makeMesh(`scepter_ferrule_${fi}`, fGeo, matBrass));
        ferrule.position.set(0, fy, 0);
        animGroup.add(ferrule);
        fGeo.dispose();

        for (let ri = 0; ri < 4; ri++) {
            const ang = ri * Math.PI * 0.5 + Math.PI * 0.25;
            const riv = makeMesh(`ferrule_rivet_${fi}_${ri}`, rivetGeo, matIron);
            riv.position.set(Math.cos(ang) * (rBand * 1.08), fy, Math.sin(ang) * (rBand * 1.08));
            animGroup.add(riv);
        }
    }

    const sproutY = shaftStartY + 0.74 * L.shaftLen;
    const sproutGeo = makeTaperedTube([
        [0.012 * S, sproutY, 0.006 * S],
        [0.056 * S, sproutY + 0.036 * S, 0.020 * S],
        [0.084 * S, sproutY + 0.088 * S, 0.010 * S],
        [0.072 * S, sproutY + 0.132 * S, -0.006 * S]
    ], [0.015 * S, 0.012 * S, 0.009 * S, 0.005 * S], 12, 8);
    animGroup.add(markNamedPart(makeMesh('scepter_side_sprout', sproutGeo, matWoodDark)));
    sproutGeo.dispose();

    const leafPts = [
        [0, 0], [0.018 * S, 0.016 * S], [0.024 * S, 0.044 * S],
        [0, 0.072 * S], [-0.024 * S, 0.044 * S], [-0.018 * S, 0.016 * S]
    ];
    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPts, 0.009 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
    const leafSpecs = [
        { pos: [0.072 * S, sproutY + 0.124 * S, -0.004 * S], rot: [0.22, 0.35, -0.35] },
        { pos: [0.078 * S, sproutY + 0.076 * S, 0.014 * S], rot: [0.30, -0.25, -0.82] },
        { pos: [0.050 * S, sproutY + 0.034 * S, 0.020 * S], rot: [-0.20, 0.45, -1.08] }
    ];
    for (const [li, ls] of leafSpecs.entries()) {
        const leaf = makeMesh(`scepter_sprout_leaf_${li}`, leafGeo, matLeaf);
        leaf.position.set(...ls.pos);
        leaf.rotation.set(...ls.rot);
        animGroup.add(leaf);
    }
    leafGeo.dispose();

    const crownBaseY = shaftTopY - 0.012 * S;
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftNeck * 1.08, 0],
        [L.rCrownCollar * 0.86, 0.024 * L.crownS],
        [L.rCrownCollar * 1.12, 0.052 * L.crownS],
        [L.rCrownCollar * 0.94, 0.082 * L.crownS],
        [L.rCrownCollar * 0.64, 0.098 * L.crownS],
        [0, 0.098 * L.crownS]
    ], 16);
    const crownPlinth = markNamedPart(makeMesh('scepter_crown_plinth', plinthGeo, matBrass));
    crownPlinth.position.set(0, crownBaseY, 0);
    animGroup.add(crownPlinth);
    plinthGeo.dispose();

    const petalPts = [];
    const petalCount = 6;
    for (let i = 0; i < petalCount * 2; i++) {
        const a = (i / (petalCount * 2)) * Math.PI * 2;
        const r = (i % 2 === 0 ? L.rCrownCollar * 1.32 : L.rCrownCollar * 0.88);
        petalPts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(petalPts, 0.026 * L.crownS, 0.006 * L.crownS, {
        axis: 'y', cornerRadius: 0.008 * L.crownS, bevelSegments: 2
    }), 0.14);
    const crownFlange = markNamedPart(makeMesh('scepter_crown_flange', flangeGeo, matWoodDark));
    crownFlange.position.set(0, crownBaseY + 0.052 * L.crownS, 0);
    animGroup.add(crownFlange);
    flangeGeo.dispose();

    const crestMat = makeCanvasDecal('mat_scepter_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.darkWood;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.72, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.lineTo(w * 0.28, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.28, clipCircle: true });

    const rCrest = 0.032 * L.crownS;
    const plaqueGeo = makeLatheProfile([
        [0, -0.012 * L.crownS], [rCrest, -0.012 * L.crownS], [rCrest * 1.06, 0.004 * L.crownS],
        [rCrest * 0.92, 0.012 * L.crownS], [0, 0.012 * L.crownS]
    ], 16);
    for (const sz of [1, -1]) {
        const plaque = markNamedPart(makeMesh(`scepter_crest_plaque_${sz > 0 ? 'f' : 'b'}`, plaqueGeo, matBrass));
        plaque.position.set(0, crownBaseY + 0.046 * L.crownS, sz * (L.rCrownCollar * 1.06));
        plaque.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        animGroup.add(plaque);
        mountSurfaceDecal(`scepter_crest_decal_${sz > 0 ? 'f' : 'b'}`, plaque, crestMat, [rCrest * 1.62, rCrest * 1.62], {
            face: sz > 0 ? '+z' : '-z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
        });
    }
    plaqueGeo.dispose();

    const prongStartY = crownBaseY + 0.068 * L.crownS;
    const coreCenterY = crownBaseY + 0.095 * L.crownS + L.crownH * 0.56;
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * L.crownS, 0.044 * L.crownS, 0.034 * L.crownS, 0.008 * L.crownS, 2, 2.4));
    for (let pi = 0; pi < 4; pi++) {
        const ang = pi * Math.PI * 0.5 + Math.PI * 0.25;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const jitter = (rand() - 0.5) * 0.012 * L.crownS;
        const r0 = L.rCrownCollar * 0.72;
        const r1 = L.rCrownCollar * 1.62;
        const r2 = L.rCrownCollar * 1.48;
        const r3 = L.rCrownCollar * 0.90;
        const prongGeo = makeTaperedTube([
            [ca * r0, prongStartY, sa * r0],
            [ca * r1, prongStartY + L.crownH * 0.34, sa * r1],
            [ca * r2, prongStartY + L.crownH * 0.76 + jitter, sa * r2],
            [ca * r3, prongStartY + L.crownH * 1.04 + jitter, sa * r3]
        ], [0.024 * L.crownS, 0.020 * L.crownS, 0.015 * L.crownS, 0.008 * L.crownS], 14, 8);
        animGroup.add(markNamedPart(makeMesh(`scepter_crown_prong_${pi}`, prongGeo, matWood)));
        prongGeo.dispose();

        const clasp = makeMesh(`scepter_prong_clasp_${pi}`, claspGeo, matBrass);
        clasp.position.set(ca * (r0 * 1.18), prongStartY + 0.022 * L.crownS, sa * (r0 * 1.18));
        clasp.rotation.y = -ang;
        animGroup.add(clasp);

        const claspRivet = makeMesh(`scepter_prong_rivet_${pi}`, rivetGeo, matIron);
        claspRivet.position.set(ca * (r0 * 1.42), prongStartY + 0.026 * L.crownS, sa * (r0 * 1.42));
        animGroup.add(claspRivet);
    }
    claspGeo.dispose();
    rivetGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 1.2 }
    }));
    const rawCoreGeo = new THREE.OctahedronGeometry(L.rCore, 0);
    rawCoreGeo.scale(0.84, 1.38, 0.84);
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(rawCoreGeo, true), 0.16);
    const corePair = makeVolumetricShellPair('scepter_arcane_core', coreGeo, matGem, matAura, { coreScale: 0.84 });
    corePivot.add(corePair.group);
    coreGeo.dispose();

    if (L.hasOrbitRings) {
        const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * L.crownS, 0)));

        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, coreCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.38, 0, 0.24] });
        const ring1Geo = new THREE.TorusGeometry(L.rRing1, 0.0085 * L.crownS, 8, 24);
        ring1Offset.add(makeMesh('scepter_orbit_ring_outer', ring1Geo, matBrass));
        ring1Geo.dispose();
        for (let si = 0; si < 4; si++) {
            const a = si * Math.PI * 0.5;
            const stud = makeMesh(`scepter_ring1_stud_${si}`, studGeo, matGem, false);
            stud.position.set(Math.cos(a) * L.rRing1, Math.sin(a) * L.rRing1, 0);
            ring1Offset.add(stud);
        }

        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, coreCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
            idleMotion: { spinRpm: -11, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.46, 0.30, -0.36] });
        const ring2Geo = new THREE.TorusGeometry(L.rRing2, 0.007 * L.crownS, 8, 22);
        ring2Offset.add(makeMesh('scepter_orbit_ring_inner', ring2Geo, matIron));
        ring2Geo.dispose();
        for (let si = 0; si < 4; si++) {
            const a = si * Math.PI * 0.5 + Math.PI * 0.25;
            const stud = makeMesh(`scepter_ring2_stud_${si}`, studGeo, matBrass);
            stud.position.set(Math.cos(a) * L.rRing2, Math.sin(a) * L.rRing2, 0);
            ring2Offset.add(stud);
        }
        studGeo.dispose();
    }

    const pommelTipY = gripRes.pommelBottomY - 0.082 * S;
    const pRingGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 6, 12);
    const pommelRing = makeMesh('scepter_pommel_ring', pRingGeo, matBrass);
    pommelRing.position.set(0, pommelTipY, 0);
    animGroup.add(pommelRing);
    pRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, pommelTipY - 0.008 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('scepter_tassel', [
        [0, 0, 0], [0.007 * S, -0.068 * S, -0.009 * S], [0.012 * S, -0.140 * S, -0.015 * S]
    ], [0.015 * S, 0.023 * S, 0.008 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    const crownTopY = prongStartY + L.crownH * 1.08;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.105 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, crownTopY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_scepter_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}