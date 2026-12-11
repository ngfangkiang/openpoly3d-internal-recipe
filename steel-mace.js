// Asset: steel_mace | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky Hero Flanged Steel Mace (handheld_weapon / handheld_showcase)
export const meta = {
    id: 'steel_mace',
    name: 'Steel Flanged Mace',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'mace', 'blunt', 'steel', 'knight', 'paladin', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic', 'legendary'] },
        shaftLength: { type: 'number', group: 'proportion', default: 0.54, min: 0.42, max: 0.70, step: 0.04 },
        headScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        flangeCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tempered Steel Mace', values: { rarity: 'rare', shaftLength: 0.54, headScale: 1.0, flangeCount: 6, hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Footman Cudgel', values: { rarity: 'common', shaftLength: 0.42, headScale: 0.85, flangeCount: 4, hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Paladin Maul', values: { rarity: 'legendary', shaftLength: 0.70, headScale: 1.20, flangeCount: 8, hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runeforged Night Mace', values: { rarity: 'epic', shaftLength: 0.58, headScale: 1.05, flangeCount: 6, hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy War Flange', values: { rarity: 'legendary', shaftLength: 0.50, headScale: 1.15, flangeCount: 4, hasPommelTassel: false, nightMode: false, scale: 1.02 } }
    },
    relatedAssets: ['steel_heater_shield', 'medieval_knight_helm', 'iron_warhammer', 'dungeon_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube, makeFaceted,
        makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'rare');
    const shaftLength = clamp(options.shaftLength, 0.42, 0.70, 0.54);
    const headScale = clamp(options.headScale, 0.82, 1.22, 1.0);
    const rawFlanges = clampInt(options.flangeCount, 4, 8, 6);
    const flangeCount = rawFlanges <= 4 ? 4 : rawFlanges >= 8 ? 8 : 6;
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, shaftLength, headScale, flangeCount, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { steel: '#9AA5B2', iron: '#3A414A', brass: '#8E8474', grip: '#523824', tassel: '#5A6370', glow: '#FF9E2C' },
        rare: { steel: '#B8C4D0', iron: '#3A414A', brass: '#D4A24C', grip: '#5A3A22', tassel: '#2F6FD6', glow: '#00E5FF' },
        epic: { steel: '#AEBBD0', iron: '#2A2F3D', brass: '#7E65A8', grip: '#3E2B3D', tassel: '#A371F7', glow: '#A371F7' },
        legendary: { steel: '#D8E2EC', iron: '#303640', brass: '#E0AE4E', grip: '#5E3820', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;

    const hs = headScale * S;
    const L = strictLayout({
        S,
        hs,
        gripLen: 0.25 * S,
        rGrip: 0.025 * S,
        shaftLen: shaftLength * S,
        rShaftBase: 0.022 * S,
        rShaftTop: 0.030 * S,
        rGuardCollar: 0.056 * S,
        headH: 0.22 * hs,
        rHeadCore: 0.056 * hs,
        rFlangeOuter: 0.132 * hs,
        flangeThick: 0.026 * hs,
        rCollar: 0.068 * hs,
        finialH: 0.095 * hs,
        rGem: 0.034 * hs,
        rRivet: 0.011 * S,
        flangeCount
    });

    const matSteel = makeMat('mat_mace_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_mace_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matBrass = makeMat('mat_mace_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_mace_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_mace_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_mace_gem', 'emissive_core', {
        color: pal.glow, roughness: 0.10, metalness: 0.12,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        if (matByName.mat_mace_steel) matByName.mat_mace_steel.color.set(p.steel);
        if (matByName.mat_mace_iron) matByName.mat_mace_iron.color.set(p.iron);
        if (matByName.mat_mace_brass) matByName.mat_mace_brass.color.set(p.brass);
        if (matByName.mat_mace_grip) matByName.mat_mace_grip.color.set(p.grip);
        if (matByName.mat_mace_tassel) matByName.mat_mace_tassel.color.set(p.tassel);
        if (matByName.mat_mace_gem) {
            matByName.mat_mace_gem.color.set(p.glow);
            setDayEmissive(matByName.mat_mace_gem, p.glow, 0.28);
            setNightEmissive(matByName.mat_mace_gem, p.glow, 1.5);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const handguardY = gripRes.topY + 0.014 * S;
    const guardCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.024 * S],
        [L.rGrip * 1.18, -0.024 * S],
        [L.rGuardCollar * 0.92, -0.008 * S],
        [L.rGuardCollar, 0.006 * S],
        [L.rGuardCollar * 0.86, 0.024 * S],
        [L.rShaftBase * 1.32, 0.036 * S],
        [0, 0.036 * S]
    ], 12), 0.14);
    const guardCollar = markNamedPart(makeMesh('mace_handguard_collar', guardCollarGeo, matBrass));
    guardCollar.position.set(0, handguardY, 0);
    animGroup.add(guardCollar);
    guardCollarGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.030 * S, 0.032 * S, 0.008 * S, 2, 2.5));
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const lug = makeMesh(`mace_guard_lug_${i}`, lugGeo, matIron);
        lug.position.set(Math.sin(ang) * (L.rGuardCollar * 0.88), handguardY + 0.004 * S, Math.cos(ang) * (L.rGuardCollar * 0.88));
        lug.rotation.y = ang;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const shaftBotY = handguardY + 0.016 * S;
    const shaftTopY = shaftBotY + L.shaftLen;
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaftBase, 0],
        [L.rShaftBase * 1.06, L.shaftLen * 0.25],
        [L.rShaftBase * 0.98, L.shaftLen * 0.55],
        [L.rShaftTop * 0.94, L.shaftLen * 0.82],
        [L.rShaftTop * 1.18, L.shaftLen * 0.94],
        [L.rShaftTop * 1.24, L.shaftLen],
        [0, L.shaftLen]
    ], 12), 0.12);
    const shaftMesh = markNamedPart(makeMesh('mace_shaft_main', shaftGeo, matIron));
    shaftMesh.position.set(0, shaftBotY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const ringFracs = [0.22, 0.56, 0.84];
    for (let i = 0; i < ringFracs.length; i++) {
        const f = ringFracs[i];
        const rLocal = L.rShaftBase + (L.rShaftTop - L.rShaftBase) * f + 0.009 * S;
        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.014 * S], [rLocal * 0.92, -0.014 * S], [rLocal, -0.005 * S],
            [rLocal, 0.005 * S], [rLocal * 0.92, 0.014 * S], [0, 0.014 * S]
        ], 12), 0.12);
        const ringMesh = makeMesh(`mace_shaft_ring_${i}`, ringGeo, i === 1 ? matSteel : matBrass);
        ringMesh.position.set(0, shaftBotY + L.shaftLen * f, 0);
        animGroup.add(ringMesh);
        ringGeo.dispose();
    }

    const bolsterY = shaftBotY + L.shaftLen * 0.70;
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.072 * S, 0.032 * S, 0.009 * S, 2, 2.5));
    const bolsterPlate = markNamedPart(makeMesh('mace_bolster_plate', bolsterGeo, matSteel));
    bolsterPlate.position.set(0, bolsterY, L.rShaftTop * 0.82);
    animGroup.add(bolsterPlate);
    bolsterGeo.dispose();

    const crestMat = makeCanvasDecal('mat_mace_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.steel;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.78, h * 0.44);
        ctx2d.lineTo(w * 0.64, h * 0.82);
        ctx2d.lineTo(w * 0.36, h * 0.82);
        ctx2d.lineTo(w * 0.22, h * 0.44);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.glow;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.48, w * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('mace_bolster_crest', bolsterPlate, crestMat, [0.042 * S, 0.054 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const headCenterY = shaftTopY + L.headH * 0.44;
    const headCoreGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.headH * 0.54],
        [L.rShaftTop * 1.15, -L.headH * 0.54],
        [L.rHeadCore * 0.88, -L.headH * 0.36],
        [L.rHeadCore, -L.headH * 0.10],
        [L.rHeadCore * 1.04, L.headH * 0.12],
        [L.rHeadCore * 0.90, L.headH * 0.38],
        [L.rHeadCore * 0.72, L.headH * 0.54],
        [0, L.headH * 0.54]
    ], 14), 0.14);
    const headCore = markNamedPart(makeMesh('mace_head_core', headCoreGeo, matIron));
    headCore.position.set(0, headCenterY, 0);
    animGroup.add(headCore);
    headCoreGeo.dispose();

    const lowerCollarY = headCenterY - L.headH * 0.46;
    const upperCollarY = headCenterY + L.headH * 0.46;
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * hs],
        [L.rCollar * 0.84, -0.022 * hs],
        [L.rCollar, -0.008 * hs],
        [L.rCollar, 0.008 * hs],
        [L.rCollar * 0.84, 0.022 * hs],
        [0, 0.022 * hs]
    ], 14), 0.14);
    const collarLower = markNamedPart(makeMesh('mace_collar_lower', collarGeo, matBrass));
    collarLower.position.set(0, lowerCollarY, 0);
    animGroup.add(collarLower);
    const collarUpper = markNamedPart(makeMesh('mace_collar_upper', collarGeo, matBrass));
    collarUpper.position.set(0, upperCollarY, 0);
    animGroup.add(collarUpper);
    collarGeo.dispose();

    const rInner = L.rHeadCore * 0.56;
    const rOut = L.rFlangeOuter;
    const hh = L.headH * 0.46;
    const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [rInner, -hh],
        [rOut * 0.62, -hh * 0.94],
        [rOut * 0.92, -hh * 0.38],
        [rOut, hh * 0.14],
        [rOut * 0.84, hh * 0.68],
        [rOut * 0.54, hh * 0.96],
        [rInner, hh]
    ], L.flangeThick, 0.007 * hs, { axis: 'x', cornerRadius: 0.010 * hs, bevelSegments: 2 }), 0.16);

    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [rInner + 0.006 * hs, -hh * 0.58],
        [rOut * 0.68, -hh * 0.42],
        [rOut * 0.72, hh * 0.24],
        [rInner + 0.006 * hs, hh * 0.52]
    ], L.flangeThick * 1.24, 0.005 * hs, { axis: 'x', cornerRadius: 0.006 * hs, bevelSegments: 2 }), 0.12);

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (let i = 0; i < L.flangeCount; i++) {
        const ang = (i / L.flangeCount) * Math.PI * 2;
        const flange = markNamedPart(makeMesh(`mace_flange_${i}`, flangeGeo, matSteel));
        flange.position.set(0, headCenterY, 0);
        flange.rotation.y = ang;
        animGroup.add(flange);

        const cheek = makeMesh(`mace_flange_cheek_${i}`, cheekGeo, matIron);
        cheek.position.set(0, headCenterY, 0);
        cheek.rotation.y = ang;
        animGroup.add(cheek);

        const rRivPos = L.rCollar * 0.96;
        const rivLo = makeMesh(`mace_rivet_lo_${i}`, rivetGeo, matSteel);
        rivLo.position.set(Math.sin(ang) * rRivPos, lowerCollarY, Math.cos(ang) * rRivPos);
        animGroup.add(rivLo);

        const rivHi = makeMesh(`mace_rivet_hi_${i}`, rivetGeo, matSteel);
        rivHi.position.set(Math.sin(ang) * rRivPos, upperCollarY, Math.cos(ang) * rRivPos);
        animGroup.add(rivHi);
    }
    flangeGeo.dispose();
    cheekGeo.dispose();
    rivetGeo.dispose();

    const coreY = upperCollarY + 0.056 * hs;
    const finialBaseY = upperCollarY + 0.106 * hs;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('mace_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const sa = Math.sin(ang);
        const ca = Math.cos(ang);
        const rBot = L.rCollar * 0.72;
        const rMid = L.rCollar * 0.88;
        const rTop = L.rCollar * 0.36;
        const strutGeo = makeTaperedTube([
            [sa * rBot, upperCollarY + 0.008 * hs, ca * rBot],
            [sa * rMid, coreY, ca * rMid],
            [sa * rTop, finialBaseY + 0.008 * hs, ca * rTop]
        ], [0.011 * hs, 0.013 * hs, 0.010 * hs], 8, 8, { profile: 'd_trim' });
        animGroup.add(makeMesh(`mace_crown_arch_${i}`, strutGeo, matBrass));
        strutGeo.dispose();
    }

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCollar * 0.56, 0],
        [L.rCollar * 0.62, L.finialH * 0.18],
        [L.rCollar * 0.34, L.finialH * 0.38],
        [L.rCollar * 0.18, L.finialH * 0.72],
        [0, L.finialH]
    ], 8), 0.16);
    const finialMesh = markNamedPart(makeMesh('mace_crown_finial', finialGeo, matSteel));
    finialMesh.position.set(0, finialBaseY, 0);
    animGroup.add(finialMesh);
    finialGeo.dispose();

    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('mace_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('mace_pommel_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.014 * S, -0.140 * S, -0.015 * S]
        ], [0.015 * S, 0.022 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.090 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, finialBaseY + L.finialH, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_mace_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}