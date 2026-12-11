// Asset: golden_mace | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi flanged golden paladin mace with sculpted Gothic flanges,
// solar energy core cage, heraldic neck crest decal, and skinned pommel tassel.

export const meta = {
    id: 'golden_mace',
    name: 'Golden Mace',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'energy_core', 'blunt_impact'],
    sceneTags: ['weapon', 'mace', 'flanged_mace', 'golden', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.64, step: 0.04 },
        flangeCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Paladin Mace', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.48, flangeCount: 6, hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Squire Hand Mace', values: { rarity: 'rare', accentColor: '', shaftLength: 0.36, flangeCount: 4, hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Sunburst Maul', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.64, flangeCount: 8, hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Astral Dawnbringer', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 0.52, flangeCount: 6, hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy War Flange', values: { rarity: 'epic', accentColor: '#FF9E2C', shaftLength: 0.40, flangeCount: 8, hasPommelTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'aegis_kite_shield', 'golden_vinyl_ranger', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.36, 0.64, 0.48);
    const rawFlanges = clampInt(options.flangeCount, 4, 8, 6);
    const flangeCount = rawFlanges % 2 === 0 ? rawFlanges : rawFlanges + 1;
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, flangeCount, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { gold: '#C8A656', trim: '#E6CC80', steel: '#46505E', grip: '#4A3222', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { gold: '#D89E3C', trim: '#F2C76E', steel: '#302B42', grip: '#3C2838', tassel: '#8E52D6', glow: '#A371F7' },
        legendary: { gold: '#E0AC44', trim: '#F7D278', steel: '#2E343E', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.25 * S,
        rGrip: 0.024 * S,
        shaftLen: shaftLength * S,
        rShaftBot: 0.024 * S,
        rShaftTop: 0.032 * S,
        headH: 0.26 * S,
        rHeadCore: 0.058 * S,
        rFlangeOuter: 0.162 * S,
        flangeThick: 0.024 * S,
        crownH: 0.115 * S,
        finialH: 0.088 * S,
        rGem: 0.036 * S,
        rStud: 0.011 * S,
        flangeCount
    });

    const matGold = makeMat('mat_mace_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        weathering: roleProfile.weatheringPreset
    });
    const matGoldTrim = makeMat('mat_mace_gold_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
    });
    const matSteel = makeMat('mat_mace_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84,
        weathering: roleProfile.weatheringPreset
    });
    const matGrip = makeMat('mat_mace_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_mace_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_mace_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mace_gold) matByName.mat_mace_gold.color.set(p.gold);
        if (matByName.mat_mace_gold_trim) matByName.mat_mace_gold_trim.color.set(p.trim);
        if (matByName.mat_mace_steel) matByName.mat_mace_steel.color.set(p.steel);
        if (matByName.mat_mace_grip) matByName.mat_mace_grip.color.set(p.grip);
        if (matByName.mat_mace_tassel) matByName.mat_mace_tassel.color.set(p.tassel);
        if (matByName.mat_mace_gem) {
            matByName.mat_mace_gem.color.set(g);
            setDayEmissive(matByName.mat_mace_gem, g, 0.38);
            setNightEmissive(matByName.mat_mace_gem, g, 1.50);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGold, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const lowerGuardY = gripRes.topY + 0.004 * S;
    const lowerGuardGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S],
        [0.036 * S, -0.020 * S],
        [0.062 * S, 0.004 * S],
        [0.058 * S, 0.022 * S],
        [0.040 * S, 0.038 * S],
        [0.034 * S, 0.056 * S],
        [0, 0.056 * S]
    ], 16), 0.14);
    const lowerGuard = markNamedPart(makeMesh('mace_lower_guard', lowerGuardGeo, matGold));
    lowerGuard.position.set(0, lowerGuardY, 0);
    animGroup.add(lowerGuard);
    lowerGuardGeo.dispose();

    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
        const stud = makeMesh(`mace_guard_stud_${i}`, studGeo, matGoldTrim);
        stud.position.set(Math.sin(ang) * 0.058 * S, lowerGuardY + 0.012 * S, Math.cos(ang) * 0.058 * S);
        animGroup.add(stud);
    }

    const shaftStartY = lowerGuardY + 0.040 * S;
    const shaftTopY = shaftStartY + L.shaftLen;
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaftBot, 0],
        [L.rShaftBot * 0.92, L.shaftLen * 0.28],
        [L.rShaftBot * 1.08, L.shaftLen * 0.50],
        [L.rShaftTop * 0.96, L.shaftLen * 0.78],
        [L.rShaftTop, L.shaftLen],
        [0, L.shaftLen]
    ], 12), 0.10);
    const shaftMesh = markNamedPart(makeMesh('mace_shaft_core', shaftGeo, matSteel));
    shaftMesh.position.set(0, shaftStartY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const midCollarY = shaftStartY + L.shaftLen * 0.46;
    const midCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.042 * S],
        [0.038 * S, -0.040 * S],
        [0.044 * S, -0.022 * S],
        [0.036 * S, 0],
        [0.044 * S, 0.022 * S],
        [0.038 * S, 0.040 * S],
        [0, 0.042 * S]
    ], 12), 0.14);
    const midCollar = markNamedPart(makeMesh('mace_mid_collar', midCollarGeo, matGold));
    midCollar.position.set(0, midCollarY, 0);
    animGroup.add(midCollar);
    midCollarGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const riv = makeMesh(`mace_mid_rivet_${i}`, studGeo, matGoldTrim);
        riv.position.set(Math.sin(ang) * 0.042 * S, midCollarY, Math.cos(ang) * 0.042 * S);
        animGroup.add(riv);
    }

    const neckPlinthY = shaftTopY - 0.048 * S;
    const neckPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.096 * S, 0.088 * S, 0.014 * S, 2, 2.45), 0.12);
    const neckPlinth = markNamedPart(makeMesh('mace_neck_plinth', neckPlinthGeo, matSteel));
    neckPlinth.position.set(0, neckPlinthY, 0);
    animGroup.add(neckPlinth);
    neckPlinthGeo.dispose();

    const crestMat = makeCanvasDecal('mat_mace_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.steel;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.beginPath();
        for (let i = 0; i < 16; i++) {
            const r = i % 2 === 0 ? w * 0.34 : w * 0.16;
            const a = (i / 16) * Math.PI * 2 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.trim;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.34 });

    mountSurfaceDecal('mace_neck_crest_f', neckPlinth, crestMat, [0.064 * S, 0.064 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('mace_neck_crest_b', neckPlinth, crestMat, [0.064 * S, 0.064 * S], { face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const sideLoopGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 14);
    const sideLoop = markNamedPart(makeMesh('mace_asymmetric_ring', sideLoopGeo, matGoldTrim));
    sideLoop.position.set(0.052 * S, neckPlinthY - 0.008 * S, 0);
    sideLoop.rotation.y = Math.PI * 0.5;
    animGroup.add(sideLoop);
    sideLoopGeo.dispose();

    const headBaseY = shaftTopY - 0.008 * S;
    const headMidY = headBaseY + L.headH * 0.5;
    const headTopY = headBaseY + L.headH;

    const headCoreGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.052 * S, 0.004 * S],
        [L.rHeadCore, L.headH * 0.22],
        [L.rHeadCore * 1.14, L.headH * 0.52],
        [L.rHeadCore * 1.04, L.headH * 0.80],
        [0.052 * S, L.headH - 0.004 * S],
        [0, L.headH]
    ], 16), 0.12);
    const headCore = markNamedPart(makeMesh('mace_head_core', headCoreGeo, matSteel));
    headCore.position.set(0, headBaseY, 0);
    animGroup.add(headCore);
    headCoreGeo.dispose();

    const botCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S],
        [0.056 * S, -0.020 * S],
        [0.080 * S, 0.006 * S],
        [0.072 * S, 0.028 * S],
        [0, 0.030 * S]
    ], 16), 0.14);
    const botCollar = markNamedPart(makeMesh('mace_head_collar_bot', botCollarGeo, matGold));
    botCollar.position.set(0, headBaseY + 0.004 * S, 0);
    animGroup.add(botCollar);
    botCollarGeo.dispose();

    const topCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.026 * S],
        [0.076 * S, -0.024 * S],
        [0.088 * S, 0.004 * S],
        [0.074 * S, 0.028 * S],
        [0, 0.030 * S]
    ], 16), 0.15);
    const topCollar = markNamedPart(makeMesh('mace_head_collar_top', topCollarGeo, matGold));
    topCollar.position.set(0, headTopY - 0.004 * S, 0);
    animGroup.add(topCollar);
    topCollarGeo.dispose();

    const rIn = L.rHeadCore * 0.55;
    const rOut = L.rFlangeOuter;
    const hh = L.headH * 0.48;
    const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [rIn, -hh],
        [rOut * 0.54, -hh * 0.94],
        [rOut * 0.80, -hh * 0.44],
        [rOut, 0.018 * S],
        [rOut * 0.92, hh * 0.58],
        [rOut * 0.64, hh * 0.96],
        [rIn, hh]
    ], L.flangeThick, 0.007 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.16);

    const flangeWebGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [rIn, -hh * 0.72],
        [rOut * 0.56, -hh * 0.62],
        [rOut * 0.74, 0.010 * S],
        [rOut * 0.62, hh * 0.66],
        [rIn, hh * 0.72]
    ], L.flangeThick + 0.010 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.12);

    for (let i = 0; i < L.flangeCount; i++) {
        const ang = (i / L.flangeCount) * Math.PI * 2;
        const flange = markNamedPart(makeMesh(`mace_flange_${i}`, flangeGeo, matGold));
        flange.position.set(0, headMidY, 0);
        flange.rotation.y = ang;
        animGroup.add(flange);

        const web = makeMesh(`mace_flange_web_${i}`, flangeWebGeo, matSteel);
        web.position.set(0, headMidY, 0);
        web.rotation.y = ang;
        animGroup.add(web);

        const rStudPos = rOut * 0.74;
        const fStud = makeMesh(`mace_flange_stud_${i}`, studGeo, matGoldTrim);
        fStud.position.set(Math.sin(ang) * rStudPos, headMidY + hh * 0.34, Math.cos(ang) * rStudPos);
        animGroup.add(fStud);
    }
    flangeGeo.dispose();
    flangeWebGeo.dispose();
    studGeo.dispose();

    const crownBaseY = headTopY + 0.004 * S;
    const crownTopY = crownBaseY + L.crownH;
    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * Math.PI * 0.5;
        const sx = Math.sin(ang);
        const cz = Math.cos(ang);
        const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [sx * 0.064 * S, crownBaseY - 0.016 * S, cz * 0.064 * S],
            [sx * 0.088 * S, crownBaseY + L.crownH * 0.42, cz * 0.088 * S],
            [sx * 0.056 * S, crownBaseY + L.crownH * 0.82, cz * 0.056 * S],
            [sx * 0.012 * S, crownTopY + 0.008 * S, cz * 0.012 * S]
        ], [0.015 * S, 0.013 * S, 0.010 * S, 0.008 * S], 10, 8, { profile: 'd_trim' }), 0.15);
        animGroup.add(markNamedPart(makeMesh(`mace_crown_prong_${i}`, prongGeo, matGold)));
        prongGeo.dispose();
    }

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S],
        [0.032 * S, -0.010 * S],
        [0.038 * S, 0.006 * S],
        [0.022 * S, 0.026 * S],
        [0.012 * S, L.finialH * 0.68],
        [0, L.finialH]
    ], 12), 0.16);
    const finial = markNamedPart(makeMesh('mace_finial_spire', finialGeo, matGoldTrim));
    finial.position.set(0, crownTopY, 0);
    animGroup.add(finial);
    finialGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, crownBaseY + L.crownH * 0.46, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), 0.14);
    corePivot.add(makeMesh('mace_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const haloGeo = new THREE.TorusGeometry(L.rGem * 1.42, 0.0055 * S, 6, 16);
    const haloRing = makeMesh('mace_core_halo', haloGeo, matGoldTrim, false);
    haloRing.rotation.x = Math.PI * 0.36;
    corePivot.add(haloRing);
    haloGeo.dispose();

    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = markNamedPart(makeMesh('mace_pommel_ring', ringGeo, matGold));
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tasselCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.006 * S],
            [0.014 * S, 0.004 * S],
            [0.018 * S, -0.014 * S],
            [0, -0.016 * S]
        ], 10), 0.14);
        tasselPivot.add(makeMesh('mace_tassel_cap', tasselCapGeo, matGoldTrim));
        tasselCapGeo.dispose();

        const tassel = makeSkinnedTube('mace_tassel', [
            [0, -0.006 * S, 0],
            [0.007 * S, -0.072 * S, -0.010 * S],
            [0.013 * S, -0.142 * S, -0.015 * S]
        ], [0.016 * S, 0.024 * S, 0.009 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    const tipY = crownTopY + L.finialH;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.088 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_mace_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}