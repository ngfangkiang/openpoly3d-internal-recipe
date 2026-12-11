// Asset: flanged_cavalry_mace | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky Gothic flanged cavalry mace with rondel handguard, fluted langet shaft,
// radial sculpted flanges, spinning crown energy core, and optional skinned cavalry tassel.

export const meta = {
    id: 'flanged_cavalry_mace',
    name: 'Flanged Cavalry Mace',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'armor_piercing', 'energy_core'],
    sceneTags: ['weapon', 'mace', 'cavalry', 'paladin', 'knight', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.62, step: 0.06 },
        flangeCount: { type: 'number', group: 'structure', default: 6, min: 6, max: 8, step: 2 },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Hussar Mace', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.48, flangeCount: 6, hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Rider Mace', values: { rarity: 'rare', accentColor: '', shaftLength: 0.36, flangeCount: 6, hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Marshal Pernach', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.62, flangeCount: 8, hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlight Lancer Mace', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 0.50, flangeCount: 6, hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Iron Bulawa', values: { rarity: 'epic', accentColor: '#FF9E2C', shaftLength: 0.42, flangeCount: 8, hasPommelTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['aegis_kite_shield', 'armored_warhorse_mount', 'knight_greathelm', 'cavalry_lance'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeStrutBetween, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeFaceted,
        makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.36, 0.62, 0.48);
    const flangeCount = clampInt(options.flangeCount, 6, 8, 6) >= 7 ? 8 : 6;
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, flangeCount, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { steel: '#C2CEDB', brass: '#9AA4B2', iron: '#353C46', grip: '#4D3321', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { steel: '#B8C4D8', brass: '#7B63A6', iron: '#282C38', grip: '#3B283A', tassel: '#8F5CE6', glow: '#A371F7' },
        legendary: { steel: '#D8E1EA', brass: '#D4A24C', iron: '#2F353F', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.24 * S,
        rGrip: 0.025 * S,
        rRondel: 0.082 * S,
        rondelH: 0.036 * S,
        shaftLen: shaftLength * S,
        rShaftBot: 0.022 * S,
        rShaftTop: 0.028 * S,
        headH: 0.235 * S,
        rHeadCore: 0.044 * S,
        flangeReach: 0.138 * S,
        flangeThickX: 0.024 * S,
        lanternH: 0.078 * S,
        spikeH: 0.132 * S,
        rSpike: 0.032 * S,
        flangeCount
    });

    const matSteel = makeMat('mat_mace_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92,
        weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_mace_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_mace_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_mace_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_mace_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_mace_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mace_steel) matByName.mat_mace_steel.color.set(p.steel);
        if (matByName.mat_mace_brass) matByName.mat_mace_brass.color.set(p.brass);
        if (matByName.mat_mace_iron) matByName.mat_mace_iron.color.set(p.iron);
        if (matByName.mat_mace_tassel) matByName.mat_mace_tassel.color.set(p.tassel);
        if (matByName.mat_mace_gem) {
            matByName.mat_mace_gem.color.set(g);
            setDayEmissive(matByName.mat_mace_gem, g, 0.35);
            setNightEmissive(matByName.mat_mace_gem, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const rondelY = gripRes.topY + 0.012 * S;
    const rondelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S],
        [L.rGrip * 1.18, -0.016 * S],
        [L.rRondel * 0.78, -0.008 * S],
        [L.rRondel, 0.002 * S],
        [L.rRondel * 0.96, 0.015 * S],
        [L.rRondel * 0.62, 0.022 * S],
        [L.rShaftBot * 1.38, 0.032 * S],
        [0, 0.032 * S]
    ], lodSeg(18, 12)), 0.14);
    const rondelMesh = markNamedPart(makeMesh('weapon_rondel_guard', rondelGeo, matIron));
    rondelMesh.position.set(0, rondelY, 0);
    animGroup.add(rondelMesh);
    rondelGeo.dispose();

    const rondelRimGeo = new THREE.TorusGeometry(L.rRondel * 0.96, 0.011 * S, 8, lodSeg(20, 12));
    rondelRimGeo.rotateX(Math.PI * 0.5);
    const rondelRim = makeMesh('weapon_rondel_rim', rondelRimGeo, matBrass);
    rondelRim.position.set(0, rondelY + 0.008 * S, 0);
    animGroup.add(rondelRim);
    rondelRimGeo.dispose();

    const rStudGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const stud = makeMesh(`rondel_stud_${i}`, rStudGeo, matSteel);
        stud.position.set(Math.sin(ang) * L.rRondel * 0.76, rondelY + 0.018 * S, Math.cos(ang) * L.rRondel * 0.76);
        animGroup.add(stud);
    }

    const shaftBotY = rondelY + 0.020 * S;
    const shaftTopY = shaftBotY + L.shaftLen;
    const shaftGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftBot * 1.15, 0],
        [L.rShaftBot, 0.05 * L.shaftLen],
        [L.rShaftBot * 0.96, 0.45 * L.shaftLen],
        [L.rShaftTop * 0.98, 0.85 * L.shaftLen],
        [L.rShaftTop * 1.24, L.shaftLen],
        [0, L.shaftLen]
    ], lodSeg(16, 10));
    const shaftMesh = markNamedPart(makeMesh('weapon_haft_shaft', shaftGeo, matSteel));
    shaftMesh.position.set(0, shaftBotY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const midBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.024 * S],
        [L.rShaftBot * 1.38, -0.024 * S],
        [L.rShaftBot * 1.48, 0],
        [L.rShaftBot * 1.38, 0.024 * S],
        [0, 0.024 * S]
    ], lodSeg(16, 10)), 0.12);
    const lowerCollar = makeMesh('weapon_collar_mid', midBandGeo, matBrass);
    lowerCollar.position.set(0, shaftBotY + L.shaftLen * 0.44, 0);
    animGroup.add(lowerCollar);
    midBandGeo.dispose();

    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.shaftLen * 0.78, 0.016 * S, 0.004 * S, 2, 2.4));
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const langet = makeMesh(`weapon_shaft_langet_${i}`, langetGeo, matIron);
        const rLan = (L.rShaftBot + L.rShaftTop) * 0.5;
        langet.position.set(Math.sin(ang) * rLan, shaftBotY + L.shaftLen * 0.52, Math.cos(ang) * rLan);
        langet.rotation.y = ang;
        animGroup.add(langet);
    }
    langetGeo.dispose();

    const neckCollarY = shaftTopY - 0.012 * S;
    const neckCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.082 * S, 0.088 * S, 0.016 * S, 2, 2.45, 1.12));
    const neckCollar = markNamedPart(makeMesh('weapon_neck_collar', neckCollarGeo, matIron));
    neckCollar.position.set(0, neckCollarY + 0.026 * S, 0);
    animGroup.add(neckCollar);
    neckCollarGeo.dispose();

    const crestMat = makeCanvasDecal('mat_mace_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.64, h * 0.42);
        ctx2d.lineTo(w * 0.84, h * 0.5);
        ctx2d.lineTo(w * 0.64, h * 0.58);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.36, h * 0.58);
        ctx2d.lineTo(w * 0.16, h * 0.5);
        ctx2d.lineTo(w * 0.36, h * 0.42);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32, clipCircle: true });
    mountSurfaceDecal('weapon_neck_crest_l', neckCollar, crestMat, [0.062 * S, 0.062 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_neck_crest_r', neckCollar, crestMat, [0.062 * S, 0.062 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    const headBotY = neckCollarY + 0.056 * S;
    const headMidY = headBotY + L.headH * 0.5;
    const headTopY = headBotY + L.headH;

    const headCoreGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rHeadCore * 0.96, 0],
        [L.rHeadCore * 1.12, 0.12 * L.headH],
        [L.rHeadCore * 0.92, 0.48 * L.headH],
        [L.rHeadCore * 1.14, 0.88 * L.headH],
        [L.rHeadCore * 0.94, L.headH],
        [0, L.headH]
    ], lodSeg(16, 10)), 0.12);
    const headCore = markNamedPart(makeMesh('weapon_head_core', headCoreGeo, matIron));
    headCore.position.set(0, headBotY, 0);
    animGroup.add(headCore);
    headCoreGeo.dispose();

    const retainRingGeo = new THREE.TorusGeometry(L.rHeadCore * 1.08, 0.011 * S, 8, lodSeg(18, 12));
    retainRingGeo.rotateX(Math.PI * 0.5);
    const ringBot = makeMesh('weapon_head_ring_bot', retainRingGeo, matBrass);
    ringBot.position.set(0, headBotY + 0.018 * S, 0);
    animGroup.add(ringBot);
    const ringTop = makeMesh('weapon_head_ring_top', retainRingGeo, matBrass);
    ringTop.position.set(0, headTopY - 0.018 * S, 0);
    animGroup.add(ringTop);
    retainRingGeo.dispose();

    const hh = L.headH * 0.5;
    const fIn = L.rHeadCore * 0.62;
    const fOut = L.flangeReach;
    const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [fIn, -hh * 0.94],
        [fOut * 0.66, -hh * 0.72],
        [fOut * 0.88, -hh * 0.24],
        [fOut, hh * 0.18],
        [fOut * 0.84, hh * 0.64],
        [fOut * 0.54, hh * 0.96],
        [fIn, hh * 0.94]
    ], L.flangeThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.15);

    for (let i = 0; i < L.flangeCount; i++) {
        const ang = (i / L.flangeCount) * Math.PI * 2;
        const flange = makeMesh(`weapon_flange_${i}`, flangeGeo, matSteel);
        flange.position.set(0, headMidY, 0);
        flange.rotation.y = ang;
        animGroup.add(flange);

        const boss = makeMesh(`weapon_flange_boss_${i}`, rStudGeo, matBrass);
        const rBoss = fOut * 0.64;
        boss.position.set(Math.sin(ang) * rBoss, headMidY + hh * 0.08, Math.cos(ang) * rBoss);
        animGroup.add(boss);
    }
    flangeGeo.dispose();
    rStudGeo.dispose();

    const lanternBotY = headTopY - 0.008 * S;
    const lanternTopY = lanternBotY + L.lanternH;
    const lanternCenterY = (lanternBotY + lanternTopY) * 0.5;
    const rCage = L.rHeadCore * 0.92;
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const px = Math.sin(ang) * rCage;
        const pz = Math.cos(ang) * rCage;
        makeStrutBetween(`crown_cage_strut_${i}`, [px, lanternBotY, pz], [px * 0.76, lanternTopY, pz * 0.76], [0.009 * S, 0.008 * S], matBrass, {
            embed: 0.012 * S, radialSeg: 6, parent: animGroup
        });
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, lanternCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const crownCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rSpike * 1.42, 0],
        [L.rSpike * 1.56, 0.014 * S],
        [L.rSpike * 1.18, 0.028 * S],
        [0, 0.028 * S]
    ], lodSeg(14, 10)), 0.14);
    const crownCollar = markNamedPart(makeMesh('weapon_crown_collar', crownCollarGeo, matBrass));
    crownCollar.position.set(0, lanternTopY - 0.008 * S, 0);
    animGroup.add(crownCollar);
    crownCollarGeo.dispose();

    const spikeBaseY = lanternTopY + 0.014 * S;
    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rSpike, 0],
        [L.rSpike * 0.56, L.spikeH * 0.48],
        [0.004 * S, L.spikeH],
        [0, L.spikeH]
    ], 4)), 0.16);
    const spikeMesh = markNamedPart(makeMesh('weapon_crown_spike', spikeGeo, matSteel));
    spikeMesh.position.set(0, spikeBaseY, 0);
    animGroup.add(spikeMesh);
    spikeGeo.dispose();

    if (hasPommelTassel) {
        const pomRingGeo = new THREE.TorusGeometry(0.021 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', pomRingGeo, matBrass);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        pomRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0],
            [0.008 * S, -0.068 * S, -0.010 * S],
            [0.014 * S, -0.140 * S, -0.016 * S]
        ], [0.015 * S, 0.023 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    const tipY = spikeBaseY + L.spikeH;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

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