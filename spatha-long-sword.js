// Asset: spatha_long_sword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Roman Imperial Cavalry Spatha Long Sword — chunky vinyl_chibi proportions, ribbed hardwood grip,
// arched boat-guard, spherical bronze pommel, diamond-ridged fuller blade, and optional crimson tassel.

export const meta = {
    id: 'spatha_long_sword',
    name: 'Spatha Long Sword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'spatha', 'longsword', 'roman', 'greco_roman', 'paladin', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.86, min: 0.70, max: 1.02, step: 0.04 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.36, step: 0.02 },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Praetorian Spatha', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.86, guardWidth: 0.28, hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Auxilia Cavalry Blade', values: { rarity: 'rare', accentColor: '', bladeLength: 0.70, guardWidth: 0.22, hasPommelTassel: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Tribune Grand Spatha', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.02, guardWidth: 0.36, hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Nocturne Aquila Spatha', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.90, guardWidth: 0.30, hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Centurion Broad Spatha', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.78, guardWidth: 0.34, hasPommelTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['roman_scutum_shield', 'centurion_galea_helmet', 'pilum_throwing_spear', 'legionary_gladius_sword'],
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

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.70, 1.02, 0.86);
    const guardWidth = clamp(options.guardWidth, 0.22, 0.36, 0.28);
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C2CDD8', bronze: '#9A8B74', core: '#323842', wood: '#7D5434', leather: '#4D3322', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#BCC7D6', bronze: '#C48A47', core: '#2A2F3A', wood: '#6E4726', leather: '#472B24', tassel: '#8E3B6B', glow: '#FF9E2C' },
        legendary: { blade: '#DCE4EC', bronze: '#D4A24C', core: '#2E343E', wood: '#9C6B3F', leather: '#5A3A22', tassel: '#C93B4B', glow: '#FF5E3A' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.25 * S,
        rGrip: 0.024 * S,
        rPommel: 0.046 * S,
        rRivet: 0.011 * S,
        guardW: guardWidth * S,
        guardThickX: 0.066 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.128 * S,
        bladeWShoulder: 0.138 * S,
        bladeThickX: 0.048 * S
    });

    const matBlade = makeMat('mat_spatha_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset });
    const matBronze = makeMat('mat_spatha_bronze', 'metal_hardware', { color: pal.bronze, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, weathering: roleProfile.weatheringPreset });
    const matCore = makeMat('mat_spatha_core', 'metal_hardware', { color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80 });
    const matWood = makeMat('mat_spatha_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.04, microKind: 'wood' });
    const matLeather = makeMat('mat_spatha_leather', 'secondary_trim', { color: pal.leather, roughness: 0.78, metalness: 0.03, microKind: 'leather' });
    const matTassel = makeMat('mat_spatha_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_spatha_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spatha_blade) matByName.mat_spatha_blade.color.set(p.blade);
        if (matByName.mat_spatha_bronze) matByName.mat_spatha_bronze.color.set(p.bronze);
        if (matByName.mat_spatha_core) matByName.mat_spatha_core.color.set(p.core);
        if (matByName.mat_spatha_wood) matByName.mat_spatha_wood.color.set(p.wood);
        if (matByName.mat_spatha_leather) matByName.mat_spatha_leather.color.set(p.leather);
        if (matByName.mat_spatha_tassel) matByName.mat_spatha_tassel.color.set(p.tassel);
        if (matByName.mat_spatha_gem) {
            matByName.mat_spatha_gem.color.set(g);
            setDayEmissive(matByName.mat_spatha_gem, g, 0.32);
            setNightEmissive(matByName.mat_spatha_gem, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matWood, leather: matLeather, metal: matBronze, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'ribbed_wood', name: 'spatha_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const ferruleGeo = new THREE.TorusGeometry(L.rGrip + 0.0045 * S, 0.0055 * S, 6, 16);
    for (const [idx, fy] of [-0.078 * S, 0, 0.078 * S].entries()) {
        const ring = makeMesh(`grip_ferrule_${idx + 1}`, ferruleGeo, matBronze);
        ring.rotation.x = Math.PI * 0.5;
        ring.position.set(0, fy, 0);
        animGroup.add(ring);
    }
    ferruleGeo.dispose();

    const pommelCenterY = gripRes.pommelBottomY + 0.006 * S;
    const pommelGlobeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.038 * S],
        [L.rPommel * 0.52, -0.036 * S],
        [L.rPommel * 0.92, -0.020 * S],
        [L.rPommel, 0],
        [L.rPommel * 0.88, 0.022 * S],
        [L.rPommel * 0.54, 0.034 * S],
        [0, 0.036 * S]
    ], 16), 0.12);
    const pommelGlobe = markNamedPart(makeMesh('spatha_pommel_globe', pommelGlobeGeo, matWood));
    pommelGlobe.position.set(0, pommelCenterY, 0);
    animGroup.add(pommelGlobe);
    pommelGlobeGeo.dispose();

    const pommelBandGeo = new THREE.TorusGeometry(L.rPommel * 0.98, 0.006 * S, 6, 16);
    const pommelBand = makeMesh('spatha_pommel_band', pommelBandGeo, matBronze);
    pommelBand.rotation.x = Math.PI * 0.5;
    pommelBand.position.set(0, pommelCenterY, 0);
    animGroup.add(pommelBand);
    pommelBandGeo.dispose();

    const pommelPeenGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S],
        [0.014 * S, -0.015 * S],
        [0.022 * S, -0.004 * S],
        [0.024 * S, 0.008 * S],
        [0, 0.010 * S]
    ], 12), 0.12);
    const pommelPeen = makeMesh('spatha_pommel_peen', pommelPeenGeo, matBronze);
    pommelPeen.position.set(0, pommelCenterY - 0.036 * S, 0);
    animGroup.add(pommelPeen);
    pommelPeenGeo.dispose();

    const guardY = gripRes.topY + 0.024 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.022 * S],
        [-hw * 0.78, -0.022 * S],
        [-hw * 0.34, -0.042 * S],
        [0, -0.048 * S],
        [hw * 0.34, -0.042 * S],
        [hw * 0.78, -0.022 * S],
        [hw, 0.022 * S],
        [hw * 0.88, 0.048 * S],
        [hw * 0.36, 0.036 * S],
        [0, 0.052 * S],
        [-hw * 0.36, 0.036 * S],
        [-hw * 0.88, 0.048 * S]
    ], L.guardThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matBronze));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const underPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.76, 0.024 * S, L.guardW * 0.60, 0.008 * S, 2, 2.4));
    const underPlate = makeMesh('guard_under_plate', underPlateGeo, matCore);
    underPlate.position.set(0, guardY - 0.042 * S, 0);
    animGroup.add(underPlate);
    underPlateGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.44, -0.014 * S],
        [0, -0.026 * S],
        [hw * 0.44, -0.014 * S],
        [hw * 0.34, 0.020 * S],
        [0, 0.028 * S],
        [-hw * 0.34, 0.020 * S]
    ], 0.016 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`guard_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matCore);
        cheek.position.set(sx * (L.guardThickX * 0.50 + 0.002 * S), guardY + 0.004 * S, 0);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.72, 0.044 * S, 0.042 * S, 0.011 * S, 2, 2.5));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`guard_finial_${sz > 0 ? 'f' : 'b'}`, finialGeo, matCore);
        cap.position.set(0, guardY + 0.024 * S, sz * (hw - 0.008 * S));
        animGroup.add(cap);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.48), guardY + 0.008 * S, sz * (hw * 0.62));
            animGroup.add(riv);
        }
    }
    finialGeo.dispose();
    rivetGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(0.026 * S, 0.0065 * S, 6, 16);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`guard_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matBronze);
        bezel.rotation.y = Math.PI * 0.5;
        bezel.position.set(sx * (L.guardThickX * 0.50 + 0.010 * S), guardY + 0.004 * S, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const ricassoY = guardY + 0.064 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.84, 0.104 * S, L.bladeWBase * 1.14, 0.012 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.64, 0.082 * S, 0.022 * S, 0.006 * S, 2, 2.4));
    for (const sz of [-1, 1]) {
        const trim = makeMesh(`ricasso_trim_${sz > 0 ? 'f' : 'b'}`, trimGeo, matBronze);
        trim.position.set(0, ricassoY, sz * (L.bladeWBase * 0.57 + 0.004 * S));
        animGroup.add(trim);
    }
    trimGeo.dispose();

    const crestMat = makeCanvasDecal('mat_spatha_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.18, Math.PI * 0.82);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 1.18, Math.PI * 1.82);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.22);
        ctx2d.lineTo(w * 0.68, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.78);
        ctx2d.lineTo(w * 0.32, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.068 * S, 0.068 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.068 * S, 0.068 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bladeBaseY = guardY + 0.076 * S;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore, name: 'spatha_blade'
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const pommelBotY = pommelCenterY - 0.052 * S;
    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matBronze);
        pommelRing.position.set(0, pommelBotY - 0.008 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const knotGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
        const knotMesh = makeMesh('tassel_knot_bead', knotGeo, matBronze);
        knotMesh.position.set(0, pommelBotY - 0.024 * S, 0);
        animGroup.add(knotMesh);
        knotGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, pommelBotY - 0.022 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.007 * S, -0.068 * S, -0.010 * S], [0.012 * S, -0.142 * S, -0.016 * S]
        ], [0.015 * S, 0.023 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}