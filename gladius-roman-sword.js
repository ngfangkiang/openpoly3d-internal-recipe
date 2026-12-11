// Asset: gladius_roman_sword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
// Roman Pompeii-Centurion Gladius with arched guard, globular pommel, SPQR crest & skinned legion tassel

export const meta = {
    id: 'gladius_roman_sword',
    name: 'Gladius Roman Sword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'one_handed', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'gladius', 'roman', 'greco_roman', 'legionary', 'centurion', 'vinyl_chibi'],
    region: ['greco_roman'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        edition: { type: 'select', group: 'style', default: 'centurion', options: ['legionary', 'centurion', 'praetorian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.66, min: 0.52, max: 0.82, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.36, step: 0.02 },
        hasLegionTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Centurion Gladius', values: { edition: 'centurion', accentColor: '', bladeLength: 0.66, guardWidth: 0.28, hasLegionTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Legionary Short Gladius', values: { edition: 'legionary', accentColor: '', bladeLength: 0.52, guardWidth: 0.22, hasLegionTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Praetorian Parade Gladius', values: { edition: 'praetorian', accentColor: '', bladeLength: 0.82, guardWidth: 0.36, hasLegionTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Imperial Ember Gladius', values: { edition: 'praetorian', accentColor: '#FF9E2C', bladeLength: 0.70, guardWidth: 0.30, hasLegionTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Mainz Broad-Guard', values: { edition: 'legionary', accentColor: '#C93B4B', bladeLength: 0.60, guardWidth: 0.34, hasLegionTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['roman_scutum_shield', 'roman_centurion_galea', 'roman_pilum_javelin', 'roman_legionary_chibi'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const edition = pick(options.edition, ['legionary', 'centurion', 'praetorian'], 'centurion');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.52, 0.82, 0.66);
    const guardWidth = clamp(options.guardWidth, 0.22, 0.36, 0.28);
    const hasLegionTassel = options.hasLegionTassel !== undefined ? Boolean(options.hasLegionTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ edition, accentColor, bladeLength, guardWidth, hasLegionTassel, nightMode, scale: S });

    const rarityMap = { legionary: 'rare', centurion: 'epic', praetorian: 'legendary' };
    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[edition] || 'epic'
    });

    const PALETTES = {
        legionary: { blade: '#C2CDD8', bronze: '#B88940', core: '#353B44', wood: '#7D4E2A', grip: '#E8DEC8', tassel: '#B8333E', glow: '#E6533C' },
        centurion: { blade: '#D4DEE8', bronze: '#D4A24C', core: '#2E333C', wood: '#6E3F20', grip: '#F2E8D5', tassel: '#C93B4B', glow: '#FF9E2C' },
        praetorian: { blade: '#E2EBF2', bronze: '#E5B858', core: '#2A2636', wood: '#522C24', grip: '#FFF6E5', tassel: '#7B2D6E', glow: '#FF3B6B' }
    };
    const pal = PALETTES[edition] || PALETTES.centurion;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.21 * S,
        rGrip: 0.024 * S,
        rPommel: 0.056 * S,
        guardW: guardWidth * S,
        guardH: 0.088 * S,
        guardThickX: 0.064 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.148 * S,
        bladeWShoulder: 0.136 * S,
        bladeThickX: 0.048 * S,
        rRivet: 0.011 * S,
        rGem: 0.026 * S
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBronze = makeMat('mat_wpn_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matWood = makeMat('mat_wpn_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.68, metalness: 0.04, microKind: 'horn_bone'
    });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.edition] || PALETTES.centurion;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_bronze) matByName.mat_wpn_bronze.color.set(p.bronze);
        if (matByName.mat_wpn_wood) matByName.mat_wpn_wood.color.set(p.wood);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.28);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBronze, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'ribbed_wood', name: 'gladius_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelTopY = gripRes.pommelBottomY + 0.028 * S;
    const pommelNeckGeo = makeLatheProfile([
        [0, 0], [L.rGrip * 1.35, 0], [L.rGrip * 1.48, -0.012 * S],
        [L.rGrip * 1.25, -0.024 * S], [0, -0.024 * S]
    ], 16);
    const pommelCollar = markNamedPart(makeMesh('gladius_pommel_collar', pommelNeckGeo, matBronze));
    pommelCollar.position.set(0, pommelTopY, 0);
    animGroup.add(pommelCollar);
    pommelNeckGeo.dispose();

    const globGeo = makeLatheProfile([
        [0, 0], [L.rPommel * 0.56, -0.008 * S], [L.rPommel * 0.94, -0.028 * S],
        [L.rPommel, -0.052 * S], [L.rPommel * 0.92, -0.078 * S],
        [L.rPommel * 0.52, -0.098 * S], [0, -0.104 * S]
    ], 20, [0.92, 1.0, 1.06]);
    const pommelGlobule = markNamedPart(makeMesh('gladius_pommel_globule', globGeo, matWood));
    pommelGlobule.position.set(0, pommelTopY - 0.016 * S, 0);
    animGroup.add(pommelGlobule);
    globGeo.dispose();

    const pommelBandGeo = makeLatheProfile([
        [0, 0], [L.rPommel * 1.04, 0], [L.rPommel * 1.06, -0.012 * S],
        [L.rPommel * 1.04, -0.022 * S], [0, -0.022 * S]
    ], 20, [0.92, 1.0, 1.06]);
    const pommelBand = makeMesh('gladius_pommel_band', pommelBandGeo, matBronze);
    pommelBand.position.set(0, pommelTopY - 0.056 * S, 0);
    animGroup.add(pommelBand);
    pommelBandGeo.dispose();

    const finialGeo = makeLatheProfile([
        [0, 0], [L.rPommel * 0.44, -0.004 * S], [L.rPommel * 0.36, -0.018 * S],
        [L.rPommel * 0.22, -0.032 * S], [0, -0.036 * S]
    ], 14);
    const pommelFinial = markNamedPart(makeMesh('gladius_pommel_finial', finialGeo, matBronze));
    const pommelTipY = pommelTopY - 0.114 * S;
    pommelFinial.position.set(0, pommelTipY + 0.010 * S, 0);
    animGroup.add(pommelFinial);
    finialGeo.dispose();

    const guardY = gripRes.topY + 0.024 * S;
    const hw = L.guardW * 0.5;
    const guardWoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.024 * S], [-hw * 0.90, -0.016 * S], [-hw * 0.55, -0.044 * S],
        [0, -0.054 * S], [hw * 0.55, -0.044 * S], [hw * 0.90, -0.016 * S],
        [hw, 0.024 * S], [hw * 0.82, 0.040 * S], [-hw * 0.82, 0.040 * S]
    ], L.guardThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.10);
    const guardBody = markNamedPart(makeMesh('gladius_guard_body', guardWoodGeo, matWood));
    guardBody.position.set(0, guardY, 0);
    animGroup.add(guardBody);
    guardWoodGeo.dispose();

    const guardPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 1.04, 0.022 * S], [-hw * 0.96, 0.046 * S], [0, 0.056 * S],
        [hw * 0.96, 0.046 * S], [hw * 1.04, 0.022 * S], [hw * 0.92, 0.016 * S],
        [-hw * 0.92, 0.016 * S]
    ], L.guardThickX * 1.12, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.15);
    const guardPlate = markNamedPart(makeMesh('gladius_guard_plate', guardPlateGeo, matBronze));
    guardPlate.position.set(0, guardY + 0.004 * S, 0);
    animGroup.add(guardPlate);
    guardPlateGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.054 * S, L.guardW * 0.68, 0.006 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const bolster = makeMesh(`gladius_guard_bolster_${sx > 0 ? 'l' : 'r'}`, bolsterGeo, matBronze);
        bolster.position.set(sx * (L.guardThickX * 0.50 + 0.002 * S), guardY + 0.002 * S, 0);
        animGroup.add(bolster);
    }
    bolsterGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.92, 0.040 * S, 0.036 * S, 0.010 * S, 2, 2.4));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        const endCap = makeMesh(`gladius_guard_endcap_${sz > 0 ? 'f' : 'b'}`, capGeo, matBronze);
        endCap.position.set(0, guardY + 0.026 * S, sz * (hw * 0.94));
        animGroup.add(endCap);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`gladius_guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.52 + 0.004 * S), guardY + 0.002 * S, sz * (hw * 0.54));
            animGroup.add(riv);
        }
    }
    capGeo.dispose();
    rivetGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.002 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const bezelGeo = new THREE.TorusGeometry(L.rGem * 1.12, 0.006 * S, 8, 16);
    bezelGeo.rotateY(Math.PI * 0.5);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    gemGeo.scale(0.55, 1.0, 1.0);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`gladius_gem_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matCore);
        bezel.position.set(sx * (L.guardThickX * 0.50 + 0.008 * S), guardY + 0.002 * S, 0);
        animGroup.add(bezel);
        const gem = makeMesh(`gladius_core_gem_${sx > 0 ? 'l' : 'r'}`, gemGeo, matGem, false);
        gem.position.set(sx * (L.guardThickX * 0.50 + 0.011 * S), 0, 0);
        corePivot.add(gem);
    }
    bezelGeo.dispose();
    gemGeo.dispose();

    const ricassoY = guardY + 0.068 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.84, 0.086 * S, L.bladeWBase * 1.14, 0.012 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('gladius_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.90, 0.022 * S, L.bladeWBase * 1.18, 0.006 * S, 2, 2.4));
    const ricassoCollar = makeMesh('gladius_ricasso_collar', collarGeo, matBronze);
    ricassoCollar.position.set(0, ricassoY + 0.036 * S, 0);
    animGroup.add(ricassoCollar);
    collarGeo.dispose();

    const crestMat = makeCanvasDecal('mat_gladius_spqr', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.bronze;
        ctx2d.font = 'bold 58px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SPQR', cx, cy, w * 0.64);
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32, clipCircle: true });
    for (const face of ['+x', '-x']) {
        mountSurfaceDecal(`gladius_spqr_crest_${face === '+x' ? 'l' : 'r'}`, ricasso, crestMat, [0.064 * S, 0.064 * S], {
            face, shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
        });
    }

    const bladeBaseY = ricassoY + 0.034 * S;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore || edition === 'praetorian',
        name: 'gladius_blade'
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.18, 0.026 * S, 0.022 * S, 0.006 * S, 2, 2.4));
    for (const sz of [-1, 1]) {
        const stud = makeMesh(`gladius_collar_stud_${sz > 0 ? 'f' : 'b'}`, studGeo, matBronze);
        stud.position.set(0, bladeBaseY + 0.004 * S, sz * (L.bladeWBase * 0.54));
        animGroup.add(stud);
    }
    studGeo.dispose();

    if (hasLegionTassel) {
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const pommelRing = markNamedPart(makeMesh('gladius_pommel_ring', ringGeo, matBronze));
        pommelRing.position.set(0, pommelTipY - 0.034 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const knotGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
        const tasselKnot = makeMesh('gladius_tassel_knot', knotGeo, matBronze);
        tasselKnot.position.set(0, pommelTipY - 0.050 * S, 0);
        animGroup.add(tasselKnot);
        knotGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, pommelTipY - 0.052 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('gladius_legion_tassel', [
            [0, 0, 0], [0.006 * S, -0.062 * S, -0.008 * S], [0.012 * S, -0.132 * S, -0.014 * S]
        ], [0.015 * S, 0.024 * S, 0.009 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}