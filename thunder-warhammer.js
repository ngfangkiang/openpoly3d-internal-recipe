// Asset: thunder_warhammer | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'thunder_warhammer',
    name: 'Thunder Warhammer',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'warhammer', 'hammer', 'thunder', 'storm', 'dwarf', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        haftLength: { type: 'number', group: 'proportion', default: 0.94, min: 0.74, max: 1.14, step: 0.08 },
        headWidth: { type: 'number', group: 'proportion', default: 0.42, min: 0.32, max: 0.54, step: 0.04 },
        stormAttachments: { type: 'select', group: 'structure', default: 'coils_and_tassel', options: ['clean_forge', 'coils_only', 'coils_and_tassel'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Stormcaller Mjolnir', values: { rarity: 'legendary', accentColor: '', haftLength: 0.94, headWidth: 0.42, stormAttachments: 'coils_and_tassel', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Forge Maul', values: { rarity: 'rare', accentColor: '', haftLength: 0.74, headWidth: 0.32, stormAttachments: 'clean_forge', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Thundermaul', values: { rarity: 'legendary', accentColor: '', haftLength: 1.14, headWidth: 0.54, stormAttachments: 'coils_and_tassel', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Tempest Overcharge', values: { rarity: 'epic', accentColor: '#00E5FF', haftLength: 0.98, headWidth: 0.44, stormAttachments: 'coils_and_tassel', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Solar Anvil', values: { rarity: 'epic', accentColor: '#FF9E2C', haftLength: 0.86, headWidth: 0.48, stormAttachments: 'coils_only', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['storm_buckler_shield', 'runic_battleaxe', 'dwarf_stormsmith_hero', 'lightning_totem_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeFaceted,
        makeLightningBoltGeo, makeStrutBetween, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const haftLength = clamp(options.haftLength, 0.74, 1.14, 0.94);
    const headWidth = clamp(options.headWidth, 0.32, 0.54, 0.42);
    const stormAttachments = pick(options.stormAttachments, ['clean_forge', 'coils_only', 'coils_and_tassel'], 'coils_and_tassel');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    const hasArcCoils = stormAttachments !== 'clean_forge';
    const hasPommelTassel = stormAttachments === 'coils_and_tassel';

    setAppliedOptions({ rarity, accentColor, haftLength, headWidth, stormAttachments, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { steel: '#B6C4D4', trim: '#8F9AA8', core: '#2E3440', wood: '#7D5433', grip: '#4A3222', tassel: '#2F6FD6', glow: '#38BDF8' },
        epic: { steel: '#B4C0D8', trim: '#7A649E', core: '#232836', wood: '#5E3D28', grip: '#3A2838', tassel: '#8B5CF6', glow: '#00E5FF' },
        legendary: { steel: '#CEDAE6', trim: '#D4A24C', core: '#2A303C', wood: '#8A5B34', grip: '#5A3A22', tassel: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.30 * S,
        rGrip: 0.026 * S,
        shaftTopY: (haftLength - 0.14) * S,
        rShaftBot: 0.024 * S,
        rShaftTop: 0.032 * S,
        headW: headWidth * S,
        headH: 0.25 * S,
        headThickX: 0.20 * S,
        rCore: 0.044 * S,
        rRivet: 0.011 * S,
        hasArcCoils,
        hasPommelTassel
    });

    const matSteel = makeMat('mat_wh_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matTrim = makeMat('mat_wh_trim', 'metal_hardware', { color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_wh_core', 'metal_hardware', { color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80 });
    const matWood = makeMat('mat_wh_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matGrip = makeMat('mat_wh_grip', 'secondary_trim', { color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_wh_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_wh_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wh_steel) matByName.mat_wh_steel.color.set(p.steel);
        if (matByName.mat_wh_trim) matByName.mat_wh_trim.color.set(p.trim);
        if (matByName.mat_wh_core) matByName.mat_wh_core.color.set(p.core);
        if (matByName.mat_wh_wood) matByName.mat_wh_wood.color.set(p.wood);
        if (matByName.mat_wh_tassel) matByName.mat_wh_tassel.color.set(p.tassel);
        if (matByName.mat_wh_gem) {
            matByName.mat_wh_gem.color.set(g);
            setDayEmissive(matByName.mat_wh_gem, g, 0.38);
            setNightEmissive(matByName.mat_wh_gem, g, 1.55);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const shaftStartY = gripRes.topY - 0.015 * S;
    const headCenterY = L.shaftTopY;
    const shaftEndY = headCenterY + L.headH * 0.42;
    const shaftLen = Math.max(0.28 * S, shaftEndY - shaftStartY);

    const shaftGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftBot, 0],
        [L.rShaftBot * 1.06, shaftLen * 0.12],
        [L.rShaftBot * 0.96, shaftLen * 0.48],
        [L.rShaftTop * 1.02, shaftLen * 0.78],
        [L.rShaftTop * 1.18, shaftLen * 0.96],
        [0, shaftLen]
    ], 14);
    const shaftMesh = markNamedPart(makeMesh('warhammer_haft', shaftGeo, matWood));
    shaftMesh.position.set(0, shaftStartY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const collarOffsets = [0.06, 0.46, 0.72];
    for (const [idx, frac] of collarOffsets.entries()) {
        const cy = shaftStartY + shaftLen * frac;
        const rBand = (L.rShaftBot + (L.rShaftTop - L.rShaftBot) * frac) * 1.24;
        const bandH = (idx === 2 ? 0.052 : 0.036) * S;
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -bandH * 0.5],
            [rBand * 0.92, -bandH * 0.5],
            [rBand * 1.08, -bandH * 0.25],
            [rBand * 1.08, bandH * 0.25],
            [rBand * 0.92, bandH * 0.5],
            [0, bandH * 0.5]
        ], 12), 0.10);
        const bandMesh = makeMesh(`haft_collar_${idx + 1}`, bandGeo, idx === 1 ? matCore : matTrim);
        bandMesh.position.set(0, cy, 0);
        animGroup.add(bandMesh);
        bandGeo.dispose();
    }

    const bolsterY = headCenterY - L.headH * 0.52;
    const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.085 * S, -0.048 * S], [0.085 * S, -0.048 * S],
        [0.125 * S, 0.025 * S], [0.095 * S, 0.052 * S],
        [-0.095 * S, 0.052 * S], [-0.125 * S, 0.025 * S]
    ], L.headThickX * 0.76, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.12);
    const bolsterMesh = markNamedPart(makeMesh('hammer_neck_bolster', bolsterGeo, matTrim));
    bolsterMesh.position.set(0, bolsterY, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const coreHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.headThickX * 0.84, L.headH * 0.88, L.headW * 0.80, 0.022 * S, 2, 2.5
    ), 0.12);
    const coreHousing = markNamedPart(makeMesh('hammer_core_housing', coreHousingGeo, matCore));
    coreHousing.position.set(0, headCenterY, 0);
    animGroup.add(coreHousing);
    coreHousingGeo.dispose();

    const halfCheekZ = L.headW * 0.36;
    const halfCheekY = L.headH * 0.46;
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-halfCheekZ, -halfCheekY * 0.78],
        [-halfCheekZ * 0.72, -halfCheekY],
        [halfCheekZ * 0.72, -halfCheekY],
        [halfCheekZ, -halfCheekY * 0.78],
        [halfCheekZ, halfCheekY * 0.78],
        [halfCheekZ * 0.72, halfCheekY],
        [-halfCheekZ * 0.72, halfCheekY],
        [-halfCheekZ, halfCheekY * 0.78]
    ], 0.036 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.15);

    const cheekL = markNamedPart(makeMesh('hammer_cheek_l', cheekGeo, matSteel));
    cheekL.position.set(L.headThickX * 0.42, headCenterY, 0);
    animGroup.add(cheekL);

    const cheekR = markNamedPart(makeMesh('hammer_cheek_r', cheekGeo, matSteel));
    cheekR.position.set(-L.headThickX * 0.42, headCenterY, 0);
    animGroup.add(cheekR);
    cheekGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wh_thunder_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = pal.steel;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(26, 26, w - 52, h - 52);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.58, h * 0.14);
        ctx2d.lineTo(w * 0.30, h * 0.52);
        ctx2d.lineTo(w * 0.48, h * 0.52);
        ctx2d.lineTo(w * 0.38, h * 0.86);
        ctx2d.lineTo(w * 0.72, h * 0.44);
        ctx2d.lineTo(w * 0.53, h * 0.44);
        ctx2d.closePath();
        ctx2d.fill();
    }, {
        width: 256, height: 256, roughness: 0.26, metalness: 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    const decalSize = Math.min(L.headW * 0.34, L.headH * 0.56);
    mountSurfaceDecal('hammer_crest_l', cheekL, crestMat, [decalSize, decalSize], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('hammer_crest_r', cheekR, crestMat, [decalSize, decalSize], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const faceHalfX = L.headThickX * 0.54;
    const faceHalfY = L.headH * 0.54;
    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-faceHalfX * 0.96, -faceHalfY * 0.68],
        [-faceHalfX * 0.68, -faceHalfY * 0.96],
        [faceHalfX * 0.68, -faceHalfY * 0.96],
        [faceHalfX * 0.96, -faceHalfY * 0.68],
        [faceHalfX * 0.96, faceHalfY * 0.68],
        [faceHalfX * 0.68, faceHalfY * 0.96],
        [-faceHalfX * 0.68, faceHalfY * 0.96],
        [-faceHalfX * 0.96, faceHalfY * 0.68]
    ], 0.044 * S, 0.011 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.14);

    const anvilGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-faceHalfX, -faceHalfY * 0.64],
        [-faceHalfX * 0.64, -faceHalfY],
        [faceHalfX * 0.64, -faceHalfY],
        [faceHalfX, -faceHalfY * 0.64],
        [faceHalfX, faceHalfY * 0.64],
        [faceHalfX * 0.64, faceHalfY],
        [-faceHalfX * 0.64, faceHalfY],
        [-faceHalfX, faceHalfY * 0.64]
    ], 0.056 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2 }), 0.16);

    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        faceHalfX * 1.18, faceHalfY * 1.18, 0.024 * S, 0.010 * S, 2, 2.4
    ), 0.15);

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const faceMeshes = [];

    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const collarZ = sz * (L.headW * 0.39);
        const anvilZ = sz * (L.headW * 0.45);
        const bossZ = sz * (L.headW * 0.45 + 0.032 * S);

        const collar = makeMesh(`hammer_face_collar_${tag}`, collarGeo, matTrim);
        collar.position.set(0, headCenterY, collarZ);
        animGroup.add(collar);

        const anvil = markNamedPart(makeMesh(`hammer_anvil_face_${tag}`, anvilGeo, matSteel));
        anvil.position.set(0, headCenterY, anvilZ);
        animGroup.add(anvil);
        faceMeshes.push(anvil);

        const boss = makeMesh(`hammer_impact_boss_${tag}`, bossGeo, matCore);
        boss.position.set(0, headCenterY, bossZ);
        animGroup.add(boss);

        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                const riv = makeMesh(`anvil_rivet_${tag}_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matTrim);
                riv.position.set(
                    sx * (faceHalfX * 0.62),
                    headCenterY + sy * (faceHalfY * 0.62),
                    sz * (L.headW * 0.45 + 0.030 * S)
                );
                animGroup.add(riv);
            }
        }
    }
    collarGeo.dispose();
    anvilGeo.dispose();
    bossGeo.dispose();

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`cheek_rivet_${sideTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
            riv.position.set(sx * (L.headThickX * 0.51), headCenterY + L.headH * 0.30, sz * (L.headW * 0.25));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const crownBaseY = headCenterY + L.headH * 0.44;
    const crownBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.headW * 0.26, -0.024 * S], [L.headW * 0.26, -0.024 * S],
        [L.headW * 0.20, 0.036 * S], [-L.headW * 0.20, 0.036 * S]
    ], L.headThickX * 0.72, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const crownBase = markNamedPart(makeMesh('hammer_crown_base', crownBaseGeo, matTrim));
    crownBase.position.set(0, crownBaseY, 0);
    animGroup.add(crownBase);
    crownBaseGeo.dispose();

    const hornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.026 * S, -0.015 * S], [0.028 * S, -0.015 * S],
        [0.044 * S, 0.068 * S], [0.018 * S, 0.135 * S],
        [-0.012 * S, 0.125 * S], [0.008 * S, 0.062 * S]
    ], 0.046 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.15);

    const hornTips = [];
    for (const sz of [-1, 1]) {
        const horn = makeMesh(`crown_horn_${sz > 0 ? 'f' : 'b'}`, hornGeo, matSteel);
        horn.position.set(0, crownBaseY + 0.025 * S, sz * (L.headW * 0.17));
        if (sz < 0) horn.rotation.y = Math.PI;
        animGroup.add(horn);
        hornTips.push([0, crownBaseY + 0.142 * S, sz * (L.headW * 0.17 + 0.012 * S)]);
    }
    hornGeo.dispose();

    const coreCenterY = crownBaseY + 0.095 * S;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.4 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.12);
    gemGeo.scale(0.85, 1.35, 0.85);
    const coreGem = makeMesh('hammer_storm_core', gemGeo, matGem, false);
    coreGem.userData.allowFloat = true;
    corePivot.add(coreGem);
    gemGeo.dispose();

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, coreCenterY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const haloGeo = new THREE.TorusGeometry(L.rCore * 1.42, 0.007 * S, 8, 20);
    haloGeo.rotateX(Math.PI * 0.5);
    const haloRing = makeMesh('hammer_storm_halo_ring', haloGeo, matTrim);
    haloRing.userData.allowFloat = true;
    ringPivot.add(haloRing);
    haloGeo.dispose();

    if (L.hasArcCoils) {
        const coilGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.022 * S, 0],
            [0.024 * S, 0.014 * S],
            [0.016 * S, 0.022 * S],
            [0.024 * S, 0.032 * S],
            [0.015 * S, 0.042 * S],
            [0.020 * S, 0.056 * S],
            [0.010 * S, 0.068 * S],
            [0, 0.072 * S]
        ], 10), 0.12);

        for (const sx of [-1, 1]) {
            const sTag = sx > 0 ? 'l' : 'r';
            for (const sz of [-1, 1]) {
                const zTag = sz > 0 ? 'f' : 'b';
                const coil = makeMesh(`storm_arc_coil_${sTag}_${zTag}`, coilGeo, matTrim);
                coil.position.set(sx * (L.headThickX * 0.40), headCenterY + L.headH * 0.36, sz * (L.headW * 0.28));
                coil.rotation.z = -sx * 0.42;
                coil.rotation.x = sz * 0.18;
                animGroup.add(coil);
            }
            makeStrutBetween(
                `coil_busbar_${sTag}`,
                [sx * (L.headThickX * 0.48), headCenterY + L.headH * 0.45, -L.headW * 0.28],
                [sx * (L.headThickX * 0.48), headCenterY + L.headH * 0.45, L.headW * 0.28],
                0.006 * S, matCore, { embed: 0.012 * S, parent: animGroup }
            );
        }
        coilGeo.dispose();

        if (roleProfile.enableEnergyCore) {
            for (const [idx, tipPt] of hornTips.entries()) {
                const boltGeo = makeLightningBoltGeo(tipPt, [0, coreCenterY, 0], {
                    segments: 7, jaggedness: 0.016 * S, radius: 0.0045 * S, branches: 1, seed: 41 + idx * 17
                });
                const boltMesh = makeMesh(`storm_lightning_arc_${idx + 1}`, boltGeo, matGem, false);
                boltMesh.userData.allowFloat = true;
                animGroup.add(boltMesh);
                boltGeo.dispose();
            }
        }
    }

    if (L.hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('warhammer_pommel_ring', ringGeo, matTrim);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('warhammer_tassel', [
            [0, 0, 0], [0.007 * S, -0.068 * S, -0.010 * S], [0.012 * S, -0.142 * S, -0.015 * S]
        ], [0.016 * S, 0.024 * S, 0.009 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.105 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, coreCenterY + L.rCore * 1.4, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider([coreHousing, ...faceMeshes], { name: 'col_hammer_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}