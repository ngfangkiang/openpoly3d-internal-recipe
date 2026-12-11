// Asset: tactical_ranger_knife | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'tactical_ranger_knife',
    name: 'Tactical Ranger Knife',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'energy_core'],
    sceneTags: ['weapon', 'knife', 'dagger', 'ranger', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.30, min: 0.22, max: 0.38, step: 0.04 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.145, min: 0.11, max: 0.18, step: 0.015 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'full_kit', options: ['clean', 'serrated', 'lanyard', 'full_kit'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Field Knife', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.30, guardWidth: 0.145, attachmentStyle: 'full_kit', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Dirk', values: { rarity: 'rare', accentColor: '', bladeLength: 0.22, guardWidth: 0.11, attachmentStyle: 'clean', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Hunter Bowie', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.38, guardWidth: 0.18, attachmentStyle: 'full_kit', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Nightstalker Edge', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.34, guardWidth: 0.145, attachmentStyle: 'lanyard', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sawback Survivalist', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.26, guardWidth: 0.17, attachmentStyle: 'serrated', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['leather_knife_sheath', 'ranger_hunting_bow', 'tactical_belt_pouch', 'camp_whetstone_kit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.22, 0.38, 0.30);
    const guardWidth = clamp(options.guardWidth, 0.11, 0.18, 0.145);
    const attachmentStyle = pick(options.attachmentStyle, ['clean', 'serrated', 'lanyard', 'full_kit'], 'full_kit');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });
    const hasSerratedSpine = attachmentStyle === 'serrated' || attachmentStyle === 'full_kit';
    const hasLanyard = attachmentStyle === 'lanyard' || attachmentStyle === 'full_kit';

    const PALETTES = {
        rare: { blade: '#B8C4D0', guard: '#7C8796', core: '#2E3440', grip: '#4E3624', lanyard: '#3B8C5A', glow: '#38BDF8' },
        epic: { blade: '#A6B4C4', guard: '#525E70', core: '#222630', grip: '#3A2E2A', lanyard: '#8B5CF6', glow: '#A371F7' },
        legendary: { blade: '#CFD9E4', guard: '#D4A24C', core: '#2A3038', grip: '#5A3A22', lanyard: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.165 * S,
        rGrip: 0.022 * S,
        guardW: guardWidth * S,
        guardFrontZ: guardWidth * 0.60 * S,
        guardBackZ: guardWidth * 0.40 * S,
        guardThickX: 0.054 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.072 * S,
        bladeWBelly: 0.086 * S,
        bladeThickX: 0.028 * S,
        rRivet: 0.0075 * S,
        rBolt: 0.006 * S,
        rGem: 0.029 * S,
        rRing: 0.015 * S,
        hasSerratedSpine,
        hasLanyard
    });

    const matBlade = makeMat('mat_knife_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matGuard = makeMat('mat_knife_guard', 'metal_hardware', { color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_knife_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_knife_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matLanyard = makeMat('mat_knife_lanyard', 'cloth_accent', { color: pal.lanyard, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_knife_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_knife_blade) matByName.mat_knife_blade.color.set(p.blade);
        if (matByName.mat_knife_guard) matByName.mat_knife_guard.color.set(p.guard);
        if (matByName.mat_knife_core) matByName.mat_knife_core.color.set(p.core);
        if (matByName.mat_knife_grip) matByName.mat_knife_grip.color.set(p.grip);
        if (matByName.mat_knife_lanyard) matByName.mat_knife_lanyard.color.set(p.lanyard);
        if (matByName.mat_knife_gem) {
            matByName.mat_knife_gem.color.set(g);
            setDayEmissive(matByName.mat_knife_gem, g, 0.30);
            setNightEmissive(matByName.mat_knife_gem, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, L.rGrip * 2.15, 6);
    boltGeo.rotateZ(Math.PI * 0.5);
    for (const [idx, yOff] of [-0.032 * S, 0.032 * S].entries()) {
        const bolt = makeMesh(`knife_grip_bolt_${idx + 1}`, boltGeo, matCore);
        bolt.position.set(0, yOff, 0);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const pommelSpikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.017 * S, 0], [0.015 * S, -0.011 * S], [0.008 * S, -0.026 * S], [0, -0.034 * S]
    ], 10), 0.12);
    const pommelSpike = markNamedPart(makeMesh('knife_pommel_spike', pommelSpikeGeo, matCore));
    pommelSpike.position.set(0, gripRes.pommelBottomY + 0.009 * S, 0);
    animGroup.add(pommelSpike);
    pommelSpikeGeo.dispose();

    const guardY = gripRes.topY + 0.016 * S;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.guardBackZ, -0.018 * S],
        [-L.guardBackZ * 0.45, -0.026 * S],
        [0, -0.028 * S],
        [L.guardFrontZ * 0.52, -0.022 * S],
        [L.guardFrontZ, 0.012 * S],
        [L.guardFrontZ * 0.90, 0.034 * S],
        [L.guardFrontZ * 0.42, 0.022 * S],
        [0, 0.032 * S],
        [-L.guardBackZ * 0.48, 0.024 * S],
        [-L.guardBackZ * 0.94, 0.008 * S]
    ], L.guardThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('knife_guard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const capFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.74, 0.030 * S, 0.032 * S, 0.008 * S, 2, 2.5));
    const capFront = makeMesh('knife_guard_cap_f', capFrontGeo, matCore);
    capFront.position.set(0, guardY + 0.018 * S, L.guardFrontZ - 0.008 * S);
    animGroup.add(capFront);
    capFrontGeo.dispose();

    const capBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.72, 0.026 * S, 0.026 * S, 0.007 * S, 2, 2.5));
    const capBack = makeMesh('knife_guard_cap_b', capBackGeo, matCore);
    capBack.position.set(0, guardY - 0.004 * S, -(L.guardBackZ - 0.006 * S));
    animGroup.add(capBack);
    capBackGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        for (const [tag, zPos, yPos] of [['f', L.guardFrontZ * 0.58, 0.004 * S], ['b', -L.guardBackZ * 0.56, -0.004 * S]]) {
            const riv = makeMesh(`knife_guard_rivet_${sx > 0 ? 'l' : 'r'}_${tag}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + yPos, zPos);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.002 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('knife_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(0.019 * S, 0.0048 * S, 6, 12);
    bezelGeo.rotateY(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`knife_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matCore);
        bezel.position.set(sx * (L.guardThickX * 0.48), guardY + 0.002 * S, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const ricassoY = guardY + 0.042 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.84, 0.056 * S, L.bladeWBase * 1.06, 0.009 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('knife_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const jimpGeo = makeRoundedBox(L.guardThickX * 0.62, 0.008 * S, 0.012 * S, 0.003 * S, 2, 2.4);
    for (let i = 0; i < 3; i++) {
        const jimp = makeMesh(`knife_jimping_${i + 1}`, jimpGeo, matGuard);
        jimp.position.set(0, ricassoY - 0.014 * S + i * 0.014 * S, -(L.bladeWBase * 0.54));
        animGroup.add(jimp);
    }
    jimpGeo.dispose();

    const crestMat = makeCanvasDecal('mat_knife_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.78, h * 0.54);
        ctx2d.lineTo(w * 0.5, h * 0.42);
        ctx2d.lineTo(w * 0.22, h * 0.54);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.guard;
        ctx2d.fillRect(w * 0.34, h * 0.66, w * 0.32, h * 0.10);
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.30 });
    mountSurfaceDecal('knife_crest_l', ricasso, crestMat, [0.040 * S, 0.040 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('knife_crest_r', ricasso, crestMat, [0.040 * S, 0.040 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const bladeBaseY = ricassoY + 0.016 * S;
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.bladeWBase * 0.46, 0],
        [L.bladeWBase * 0.48, 0],
        [L.bladeWBase * 0.41, L.bladeLen * 0.24],
        [L.bladeWBelly * 0.56, L.bladeLen * 0.62],
        [L.bladeWBelly * 0.38, L.bladeLen * 0.84],
        [0.005 * S, L.bladeLen],
        [-L.bladeWBase * 0.24, L.bladeLen * 0.78],
        [-L.bladeWBase * 0.48, L.bladeLen * 0.56]
    ], L.bladeThickX, 0.0075 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.15);
    const bladeMesh = markNamedPart(makeMesh('knife_blade_main', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const spineRibGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.bladeWBase * 0.49, 0.006 * S],
        [-L.bladeWBase * 0.26, 0.006 * S],
        [-L.bladeWBase * 0.28, L.bladeLen * 0.54],
        [-L.bladeWBase * 0.50, L.bladeLen * 0.56]
    ], L.bladeThickX * 1.24, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
    const spineRib = markNamedPart(makeMesh('knife_blade_spine_rib', spineRibGeo, matCore));
    spineRib.position.set(0, bladeBaseY, 0);
    animGroup.add(spineRib);
    spineRibGeo.dispose();

    const fullerH = L.bladeLen * 0.42;
    const fullerW = L.bladeWBase * 0.28;
    const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0085 * S, 0)));
    for (const sx of [-1, 1]) {
        const fullerGeo = makeRecessedPanel(0.014 * S, fullerH, fullerW, 0.0045 * S, 0.004 * S, 0.002 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const fuller = makeMesh(`knife_fuller_${sx > 0 ? 'l' : 'r'}`, fullerGeo, matCore);
        fuller.position.set(sx * (L.bladeThickX * 0.5 + 0.002 * S), bladeBaseY + L.bladeLen * 0.34, -L.bladeWBase * 0.06);
        animGroup.add(fuller);
        fullerGeo.dispose();

        if (roleProfile.enableEnergyCore || nightMode) {
            for (const [rIdx, yFrac] of [0.24, 0.44].entries()) {
                const rune = makeMesh(`knife_rune_${sx > 0 ? 'l' : 'r'}_${rIdx + 1}`, runeGeo, matGem, false);
                rune.scale.set(0.45, 1.45, 0.85);
                rune.position.set(sx * (L.bladeThickX * 0.5 + 0.0055 * S), bladeBaseY + L.bladeLen * yFrac, -L.bladeWBase * 0.06);
                animGroup.add(rune);
            }
        }
    }
    runeGeo.dispose();

    if (L.hasSerratedSpine) {
        const toothStep = (L.bladeLen * 0.34) / 4;
        const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0],
            [0, toothStep * 0.86],
            [-0.016 * S, toothStep * 0.26]
        ], L.bladeThickX * 0.72, 0.0025 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2 }), 0.14);
        for (let i = 0; i < 4; i++) {
            const tooth = makeMesh(`knife_serration_${i + 1}`, toothGeo, matBlade);
            tooth.position.set(0, bladeBaseY + L.bladeLen * 0.14 + i * toothStep, -(L.bladeWBase * 0.44));
            animGroup.add(tooth);
        }
        toothGeo.dispose();
    }

    if (L.hasLanyard) {
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0042 * S, 6, 12);
        const lanyardRing = makeMesh('knife_lanyard_ring', ringGeo, matGuard);
        lanyardRing.position.set(0, gripRes.pommelBottomY - 0.026 * S, 0);
        animGroup.add(lanyardRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.036 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('knife_lanyard', [
            [0, 0, 0], [0.006 * S, -0.056 * S, -0.009 * S], [0.011 * S, -0.112 * S, -0.014 * S]
        ], [0.011 * S, 0.015 * S, 0.007 * S], matLanyard, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.32
        });
        for (const b of lanyard.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
        const beadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.010 * S], [0.010 * S, 0.008 * S], [0.012 * S, 0], [0.010 * S, -0.008 * S], [0, -0.010 * S]
        ], 10), 0.12);
        const bead = makeMesh('knife_lanyard_bead', beadGeo, matGuard);
        bead.position.set(lanyard.tipLocalPos[0], lanyard.tipLocalPos[1], lanyard.tipLocalPos[2]);
        lanyard.tipBone.add(bead);
        beadGeo.dispose();
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + L.bladeLen, 0.005 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_knife_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}