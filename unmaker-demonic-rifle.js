// Asset: unmaker_demonic_rifle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl-chibi demonic energy rifle with exposed soul-core ribcage, prismatic recoil carapace, swept horn prongs, and optional under-barrel soul bayonet.
// Rig: handheld_showcase (grip-center [0,0,0], muzzle +Z, recoil_slide_pivot -Z, core_pivot + ring_1_pivot, skinned talisman ribbon).

export const meta = {
    id: 'unmaker_demonic_rifle',
    name: 'Unmaker Demonic Rifle',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core', 'prismatic_recoil'],
    sceneTags: ['weapon', 'rifle', 'demonic', 'unmaker', 'demon', 'hellfire', 'scifi_occult', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.42, min: 0.30, max: 0.56, step: 0.04 },
        hornSpread: { type: 'number', group: 'proportion', default: 0.16, min: 0.11, max: 0.22, step: 0.02 },
        hasSoulBayonet: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hellfire Unmaker', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.42, hornSpread: 0.16, hasSoulBayonet: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Imp Carbine', values: { rarity: 'rare', accentColor: '', barrelLength: 0.30, hornSpread: 0.11, hasSoulBayonet: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Archfiend Cannon', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.56, hornSpread: 0.22, hasSoulBayonet: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Abyssal Soulfire', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.46, hornSpread: 0.17, hasSoulBayonet: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cinder Repeater', values: { rarity: 'epic', accentColor: '#FF9E2C', barrelLength: 0.36, hornSpread: 0.20, hasSoulBayonet: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['abyssal_hellhound_mount', 'demonic_warlord_plate', 'infernal_sigil_shield', 'hellfire_plasma_bolt'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeTaperedTube, makeRecessedPanel, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.30, 0.56, 0.42);
    const hornSpread = clamp(options.hornSpread, 0.11, 0.22, 0.16);
    const hasSoulBayonet = options.hasSoulBayonet !== undefined ? Boolean(options.hasSoulBayonet) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, hornSpread, hasSoulBayonet, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { iron: '#3A404B', bone: '#D6C8B4', brass: '#B68A4A', steel: '#8B96A4', grip: '#442C24', talisman: '#9E3342', glow: '#FF6A2B' },
        epic: { iron: '#2F2B3B', bone: '#D8CFC6', brass: '#9E74B8', steel: '#8D95A8', grip: '#352438', talisman: '#7E349A', glow: '#FF3B6B' },
        legendary: { iron: '#2D292C', bone: '#E2D4BC', brass: '#D49A42', steel: '#9AA4B0', grip: '#4E2A22', talisman: '#C42B3B', glow: '#FF3B4E' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rGrip: 0.024 * S,
        gripLen: 0.175 * S,
        barrelY: 0.148 * S,
        barrelStartZ: 0.24 * S,
        barrelLen: barrelLength * S,
        muzzleZ: (0.24 + barrelLength) * S,
        rBarrel: 0.028 * S,
        hornSpan: hornSpread * S,
        receiverW: 0.098 * S,
        receiverTopY: 0.214 * S,
        chamberZ: 0.088 * S,
        rCore: 0.032 * S,
        recoilStroke: 0.068 * S,
        stockRearZ: -0.265 * S,
        hasSoulBayonet: hasSoulBayonet ? 1 : 0,
        enableCore: roleProfile.enableEnergyCore ? 1 : 0
    });

    const matIron = makeMat('mat_wpn_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, microKind: 'panel_lines' });
    const matBone = makeMat('mat_wpn_bone', 'secondary_trim', { color: pal.bone, roughness: 0.72, metalness: 0.04, microKind: 'horn_bone' });
    const matBrass = makeMat('mat_wpn_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_wpn_steel', 'metal_hardware', { color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92 });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', { color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'leather' });
    const matTalisman = makeMat('mat_wpn_talisman', 'cloth_accent', { color: pal.talisman, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matCore = makeMat('mat_wpn_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_iron) matByName.mat_wpn_iron.color.set(p.iron);
        if (matByName.mat_wpn_bone) matByName.mat_wpn_bone.color.set(p.bone);
        if (matByName.mat_wpn_brass) matByName.mat_wpn_brass.color.set(p.brass);
        if (matByName.mat_wpn_steel) matByName.mat_wpn_steel.color.set(p.steel);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_talisman) matByName.mat_wpn_talisman.color.set(p.talisman);
        if (matByName.mat_wpn_core) {
            matByName.mat_wpn_core.color.set(g);
            setDayEmissive(matByName.mat_wpn_core, g, 0.42);
            setNightEmissive(matByName.mat_wpn_core, g, 1.55);
        }
    });

    // 1. Ergonomic Pistol Grip (strictly centered at [0, 0, 0])
    const gripGroup = markNamedPart(makeGroup('weapon_pistol_grip'));
    gripGroup.rotation.x = 0.24;
    animGroup.add(gripGroup);

    const gripCoreGeo = makeLatheProfile([
        [0, -0.092 * S],
        [L.rGrip * 1.18, -0.088 * S],
        [L.rGrip * 0.94, -0.064 * S],
        [L.rGrip * 1.06, -0.012 * S],
        [L.rGrip * 0.96, 0.048 * S],
        [L.rGrip * 1.12, 0.088 * S],
        [0, 0.092 * S]
    ], 14, [0.88, 1.0, 1.18]);
    gripGroup.add(makeMesh('grip_handle_core', gripCoreGeo, matGrip));
    gripCoreGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(L.rGrip * 1.04, -0.062 * S, 0.056 * S, {
        turns: 4.5, samples: 44, thickness: 0.0055 * S, width: 0.017 * S, embed: 0.002 * S, profile: 'strap'
    });
    gripGroup.add(makeMesh('grip_leather_wrap', wrapGeo, matBone));
    wrapGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.032 * S, 0.068 * S, 0.010 * S, 2, 2.4));
    const pommelMesh = makeMesh('grip_pommel_cap', pommelGeo, matBrass);
    pommelMesh.position.set(0, -0.094 * S, 0);
    gripGroup.add(pommelMesh);
    pommelGeo.dispose();

    // Trigger Guard & Demonic Fang Trigger
    const tGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.014 * S, -0.022 * S], [0.095 * S, -0.024 * S], [0.118 * S, 0.016 * S],
        [0.112 * S, 0.086 * S], [0.094 * S, 0.086 * S], [0.098 * S, 0.018 * S],
        [0.084 * S, -0.006 * S], [0.014 * S, -0.004 * S]
    ], 0.026 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    animGroup.add(markNamedPart(makeMesh('weapon_trigger_guard', tGuardGeo, matBrass)));
    tGuardGeo.dispose();

    const triggerGeo = makeBeveledExtrude([
        [0.056 * S, 0.082 * S], [0.072 * S, 0.082 * S], [0.062 * S, 0.034 * S],
        [0.048 * S, 0.012 * S], [0.044 * S, 0.022 * S], [0.054 * S, 0.044 * S]
    ], 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 });
    animGroup.add(makeMesh('weapon_trigger_fang', triggerGeo, matBone));
    triggerGeo.dispose();

    // 2. Sculpted Receiver Chassis (Rear Block + Lower Keel + Forward Collar + Ribcage Chamber)
    const rearRecGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW, 0.142 * S, 0.105 * S, 0.016 * S, 2, 2.5));
    const rearReceiver = markNamedPart(makeMesh('weapon_receiver_rear', rearRecGeo, matIron));
    rearReceiver.position.set(0, 0.140 * S, -0.040 * S);
    animGroup.add(rearReceiver);
    rearRecGeo.dispose();

    const lowerKeelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.046 * S, 0.295 * S, 0.012 * S, 2, 2.5));
    const lowerKeel = markNamedPart(makeMesh('weapon_receiver_keel', lowerKeelGeo, matIron));
    lowerKeel.position.set(0, 0.084 * S, 0.115 * S);
    animGroup.add(lowerKeel);
    lowerKeelGeo.dispose();

    // Under-receiver Soul Cell Magazine
    const magGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.095 * S, 0.082 * S], [0.188 * S, 0.082 * S], [0.205 * S, 0.005 * S],
        [0.175 * S, -0.022 * S], [0.118 * S, -0.014 * S], [0.098 * S, 0.038 * S]
    ], 0.062 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.14);
    const magMesh = markNamedPart(makeMesh('weapon_soul_cell_mag', magGeo, matIron));
    animGroup.add(magMesh);
    magGeo.dispose();

    const magCoreGeo = makeRoundedBox(0.068 * S, 0.032 * S, 0.042 * S, 0.007 * S, 2, 2.3);
    const magCore = makeMesh('weapon_soul_cell_window', magCoreGeo, matCore, false);
    magCore.position.set(0, 0.022 * S, 0.152 * S);
    animGroup.add(magCore);
    magCoreGeo.dispose();

    // Forward Barrel Trunnion Collar
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112 * S, 0.132 * S, 0.108 * S, 0.018 * S, 2, 2.5));
    const forwardCollar = markNamedPart(makeMesh('weapon_barrel_collar', collarGeo, matIron));
    forwardCollar.position.set(0, L.barrelY, 0.212 * S);
    animGroup.add(forwardCollar);
    collarGeo.dispose();

    // Side Recessed Armor Bays on Forward Collar (zero Z-fighting, proud of collar side walls)
    for (const sx of [-1, 1]) {
        const bayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.018 * S, 0.082 * S, 0.076 * S, 0.011 * S, 0.009 * S, 0.004 * S, {
            face: sx > 0 ? '+x' : '-x', omitBack: false
        }), 0.12);
        const bay = makeMesh(`collar_recess_bay_${sx > 0 ? 'l' : 'r'}`, bayGeo, matBrass);
        bay.position.set(sx * (0.056 * S + 0.006 * S), L.barrelY, 0.212 * S);
        animGroup.add(bay);
        bayGeo.dispose();
    }

    // Demonic Bone Ribcage Arches Flanking the Soul Core Chamber (3 pairs)
    const ribZs = [0.036 * S, 0.088 * S, 0.140 * S];
    for (let i = 0; i < ribZs.length; i++) {
        const rz = ribZs[i];
        const flare = i === 1 ? 0.074 * S : 0.064 * S;
        for (const sx of [-1, 1]) {
            const ribGeo = makeTaperedTube([
                [sx * 0.032 * S, 0.088 * S, rz],
                [sx * flare, 0.124 * S, rz + 0.006 * S],
                [sx * (flare * 0.94), 0.172 * S, rz + 0.004 * S],
                [sx * 0.030 * S, 0.204 * S, rz - 0.004 * S]
            ], [0.012 * S, 0.015 * S, 0.013 * S, 0.010 * S], 10, 8, { profile: 'd_trim', dFlat: 0.72 });
            animGroup.add(makeMesh(`chamber_bone_rib_${i}_${sx > 0 ? 'l' : 'r'}`, ribGeo, matBone));
            ribGeo.dispose();
        }
    }

    // 3. Exposed Soul Core & Counter-Rotating Containment Ring (core_pivot & ring_1_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.barrelY, L.chamberZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 22, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.16);
    crystalGeo.scale(0.85, 0.85, 1.55);
    corePivot.add(makeMesh('weapon_soul_crystal', crystalGeo, matCore, false));
    crystalGeo.dispose();

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.barrelY, L.chamberZ], {
        role: 'energy_ring', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: -16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ringGeo = new THREE.TorusGeometry(0.044 * S, 0.007 * S, 8, 18);
    ringPivot.add(makeMesh('chamber_containment_ring', ringGeo, matBrass));
    ringGeo.dispose();

    const studGeo = new THREE.OctahedronGeometry(0.010 * S, 0);
    for (let k = 0; k < 4; k++) {
        const ang = (k * Math.PI) * 0.5;
        const stud = makeMesh(`chamber_ring_stud_${k}`, studGeo, matBone);
        stud.position.set(Math.cos(ang) * 0.044 * S, Math.sin(ang) * 0.044 * S, 0);
        ringPivot.add(stud);
    }
    studGeo.dispose();

    // 4. Prismatic Recoil Carapace Slide (-Z backward stroke, zero bore obstruction)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.receiverTopY - 0.010 * S, L.chamberZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, slideAxis: [0, 0, -1], defaultOpenRatio: 0
    }));

    const carapaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.036 * S, 0.285 * S, 0.012 * S, 2, 2.5));
    const carapaceMesh = makeMesh('recoil_dorsal_carapace', carapaceGeo, matIron);
    carapaceMesh.position.set(0, 0.008 * S, 0.012 * S);
    recoilPivot.add(carapaceMesh);
    carapaceGeo.dispose();

    const railRidgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.018 * S, 0.245 * S, 0.006 * S, 2, 2.4));
    const railRidge = makeMesh('recoil_optic_rail_bridge', railRidgeGeo, matBrass);
    railRidge.position.set(0, 0.028 * S, 0.010 * S);
    recoilPivot.add(railRidge);
    railRidgeGeo.dispose();

    // Twin Dorsal Horn Iron Sights (flanking +-X, strictly clear of bore axis)
    for (const sx of [-1, 1]) {
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.105 * S, 0.014 * S], [-0.045 * S, 0.014 * S], [-0.088 * S, 0.056 * S], [-0.122 * S, 0.044 * S]
        ], 0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
        const fin = makeMesh(`recoil_sight_horn_${sx > 0 ? 'l' : 'r'}`, finGeo, matBone);
        fin.position.set(sx * 0.036 * S, 0.004 * S, 0);
        recoilPivot.add(fin);
        finGeo.dispose();
    }

    // 5. Sculpted Demonic Stock + Cheek Pad + Skinned Talisman Ribbon
    const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.075 * S, 0.188 * S], [-0.145 * S, 0.172 * S], [L.stockRearZ + 0.012 * S, 0.168 * S],
        [L.stockRearZ + 0.012 * S, 0.048 * S], [-0.185 * S, 0.068 * S], [-0.115 * S, 0.116 * S],
        [-0.075 * S, 0.086 * S]
    ], 0.058 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const stockMesh = markNamedPart(makeMesh('weapon_buttstock', stockGeo, matIron));
    animGroup.add(stockMesh);
    stockGeo.dispose();

    const buttpadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.132 * S, 0.030 * S, 0.010 * S, 2, 2.4));
    const buttpad = makeMesh('stock_bone_buttpad', buttpadGeo, matBone);
    buttpad.position.set(0, 0.108 * S, L.stockRearZ + 0.006 * S);
    animGroup.add(buttpad);
    buttpadGeo.dispose();

    const cheekGeo = makeRoundedBox(0.068 * S, 0.028 * S, 0.105 * S, 0.010 * S, 2, 2.4);
    const cheekMesh = makeMesh('stock_cheek_pad', cheekGeo, matGrip);
    cheekMesh.position.set(0, 0.178 * S, -0.178 * S);
    animGroup.add(cheekMesh);
    cheekGeo.dispose();

    // Skinned Talisman Seal Ribbon hanging <= 0.135m from stock sling loop
    const slingRingGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 6, 12);
    const slingRing = makeMesh('stock_sling_ring', slingRingGeo, matBrass);
    slingRing.position.set(0, 0.048 * S, -0.215 * S);
    slingRing.rotation.y = Math.PI * 0.5;
    animGroup.add(slingRing);
    slingRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, 0.036 * S, -0.215 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const talisman = makeSkinnedTube('weapon_seal_talisman', [
        [0, 0, 0], [0.006 * S, -0.062 * S, -0.010 * S], [0.010 * S, -0.128 * S, -0.018 * S]
    ], [0.015 * S, 0.020 * S, 0.007 * S], matTalisman, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of talisman.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 6. Heavy Plasma Barrel, Forend Handguard & Swept Demonic Horn Prongs (+Z)
    const barrelGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 1.38, 0.004 * S],
        [L.rBarrel * 1.38, L.barrelLen * 0.16],
        [L.rBarrel * 1.04, L.barrelLen * 0.20],
        [L.rBarrel * 1.04, L.barrelLen * 0.58],
        [L.rBarrel * 1.24, L.barrelLen * 0.62],
        [L.rBarrel * 1.24, L.barrelLen * 0.72],
        [L.rBarrel * 0.96, L.barrelLen * 0.76],
        [L.rBarrel * 1.32, L.barrelLen * 0.88],
        [L.rBarrel * 1.18, L.barrelLen],
        [L.rBarrel * 0.58, L.barrelLen],
        [L.rBarrel * 0.52, L.barrelLen - 0.014 * S],
        [0, L.barrelLen - 0.014 * S]
    ], 16);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('weapon_plasma_barrel', barrelGeo, matSteel));
    barrelMesh.position.set(0, L.barrelY, L.barrelStartZ);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    // Glowing Inner Muzzle Bore Core (recessed inside barrel mouth)
    const boreCoreGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 0.46, 0], [L.rBarrel * 0.46, 0.012 * S], [0, 0.012 * S]
    ], 12);
    boreCoreGeo.rotateX(Math.PI * 0.5);
    const boreCore = makeMesh('weapon_muzzle_bore_glow', boreCoreGeo, matCore, false);
    boreCore.position.set(0, L.barrelY, L.muzzleZ - 0.016 * S);
    animGroup.add(boreCore);
    boreCoreGeo.dispose();

    // Sculpted Forend Handguard (under barrel, z from 0.24*S to 0.24*S + barrelLen*0.64)
    const handguardLen = L.barrelLen * 0.64;
    const handguardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.064 * S, handguardLen, 0.014 * S, 2, 2.5));
    const handguardMesh = markNamedPart(makeMesh('weapon_forend_handguard', handguardGeo, matIron));
    handguardMesh.position.set(0, L.barrelY - 0.052 * S, L.barrelStartZ + handguardLen * 0.5);
    animGroup.add(handguardMesh);
    handguardGeo.dispose();

    const foreGripPadGeo = makeRoundedBox(0.076 * S, 0.022 * S, handguardLen * 0.68, 0.008 * S, 2, 2.4);
    const foreGripPad = makeMesh('weapon_forend_grip_pad', foreGripPadGeo, matGrip);
    foreGripPad.position.set(0, L.barrelY - 0.084 * S, L.barrelStartZ + handguardLen * 0.46);
    animGroup.add(foreGripPad);
    foreGripPadGeo.dispose();

    // Brass Forend Cooling Bands + Twin Plasma Conduits flanking the barrel
    const bandZ1 = L.barrelStartZ + handguardLen * 0.30;
    const bandZ2 = L.barrelStartZ + handguardLen * 0.78;
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.074 * S, 0.026 * S, 0.008 * S, 2, 2.4));
    for (let i = 0; i < 2; i++) {
        const band = makeMesh(`forend_brass_band_${i}`, bandGeo, matBrass);
        band.position.set(0, L.barrelY - 0.050 * S, i === 0 ? bandZ1 : bandZ2);
        animGroup.add(band);
    }
    bandGeo.dispose();

    for (const sx of [-1, 1]) {
        const conduitGeo = makeTaperedTube([
            [sx * 0.044 * S, L.barrelY - 0.006 * S, L.barrelStartZ - 0.01 * S],
            [sx * 0.046 * S, L.barrelY - 0.006 * S, L.barrelStartZ + L.barrelLen * 0.45],
            [sx * 0.040 * S, L.barrelY - 0.004 * S, L.barrelStartZ + L.barrelLen * 0.84]
        ], [0.008 * S, 0.009 * S, 0.006 * S], 10, 8);
        animGroup.add(makeMesh(`barrel_plasma_conduit_${sx > 0 ? 'l' : 'r'}`, conduitGeo, matCore, false));
        conduitGeo.dispose();
    }

    // Swept Demonic Horn Prongs (flaring outward +-hornSpan, strictly outside +Z bore corridor)
    const hornTipZ = L.muzzleZ - 0.015 * S;
    for (const sx of [-1, 1]) {
        const hornGeo = makeTaperedTube([
            [sx * 0.048 * S, L.barrelY + 0.012 * S, L.barrelStartZ - 0.015 * S],
            [sx * (L.hornSpan * 0.78), L.barrelY + 0.044 * S, L.barrelStartZ + L.barrelLen * 0.36],
            [sx * L.hornSpan, L.barrelY + 0.058 * S, L.barrelStartZ + L.barrelLen * 0.72],
            [sx * (L.hornSpan * 0.72), L.barrelY + 0.028 * S, hornTipZ]
        ], [0.022 * S, 0.019 * S, 0.014 * S, 0.005 * S], 14, 10, { profile: 'd_trim', dFlat: 0.78 });
        animGroup.add(markNamedPart(makeMesh(`demonic_horn_upper_${sx > 0 ? 'l' : 'r'}`, hornGeo, matBone)));
        hornGeo.dispose();

        const tuskGeo = makeTaperedTube([
            [sx * 0.046 * S, L.barrelY - 0.036 * S, L.barrelStartZ + 0.02 * S],
            [sx * (L.hornSpan * 0.62), L.barrelY - 0.048 * S, L.barrelStartZ + L.barrelLen * 0.42],
            [sx * (L.hornSpan * 0.50), L.barrelY - 0.038 * S, L.barrelStartZ + L.barrelLen * 0.74]
        ], [0.015 * S, 0.012 * S, 0.004 * S], 10, 8, { profile: 'd_trim', dFlat: 0.78 });
        animGroup.add(makeMesh(`demonic_horn_lower_${sx > 0 ? 'l' : 'r'}`, tuskGeo, matBone));
        tuskGeo.dispose();

        const hornSocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.048 * S, 0.052 * S, 0.008 * S, 2, 2.4));
        const hornSocket = makeMesh(`horn_brass_mount_${sx > 0 ? 'l' : 'r'}`, hornSocketGeo, matBrass);
        hornSocket.position.set(sx * 0.056 * S, L.barrelY + 0.010 * S, L.barrelStartZ - 0.008 * S);
        animGroup.add(hornSocket);
        hornSocketGeo.dispose();
    }

    // Hero Asymmetric Accent: External Braided Soul Siphon Pipe on +X Side
    const siphonGeo = makeTaperedTube([
        [0.030 * S, 0.038 * S, 0.148 * S],
        [0.068 * S, 0.048 * S, 0.168 * S],
        [0.072 * S, 0.098 * S, 0.205 * S],
        [0.048 * S, L.barrelY - 0.014 * S, 0.228 * S]
    ], [0.010 * S, 0.011 * S, 0.010 * S, 0.009 * S], 14, 8);
    animGroup.add(markNamedPart(makeMesh('asymmetric_soul_siphon_l', siphonGeo, matBrass)));
    siphonGeo.dispose();

    const siphonClampGeo = new THREE.TorusGeometry(0.013 * S, 0.004 * S, 6, 10);
    const siphonClamp = makeMesh('siphon_clamp_ring', siphonClampGeo, matIron);
    siphonClamp.position.set(0.071 * S, 0.078 * S, 0.192 * S);
    siphonClamp.rotation.x = 0.65;
    animGroup.add(siphonClamp);
    siphonClampGeo.dispose();

    // 7. Structure Knob: Conditional Under-Barrel Demonic Soul Bayonet (strictly below bore corridor)
    if (hasSoulBayonet) {
        const bayoStartZ = L.barrelStartZ + handguardLen * 0.58;
        const bayoEndZ = L.muzzleZ - 0.018 * S;
        const bayoTopY = L.barrelY - 0.058 * S;
        const bayoGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [bayoStartZ, bayoTopY + 0.012 * S],
            [bayoEndZ - 0.025 * S, bayoTopY + 0.004 * S],
            [bayoEndZ, bayoTopY - 0.026 * S],
            [bayoStartZ + (bayoEndZ - bayoStartZ) * 0.58, bayoTopY - 0.056 * S],
            [bayoStartZ + (bayoEndZ - bayoStartZ) * 0.38, bayoTopY - 0.036 * S],
            [bayoStartZ + (bayoEndZ - bayoStartZ) * 0.18, bayoTopY - 0.052 * S],
            [bayoStartZ, bayoTopY - 0.028 * S]
        ], 0.020 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.16);
        animGroup.add(markNamedPart(makeMesh('weapon_soul_bayonet', bayoGeo, matBone)));
        bayoGeo.dispose();

        const bayoLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.034 * S, 0.058 * S, 0.007 * S, 2, 2.4));
        const bayoLug = makeMesh('weapon_bayonet_lug', bayoLugGeo, matBrass);
        bayoLug.position.set(0, bayoTopY + 0.006 * S, bayoStartZ + 0.018 * S);
        animGroup.add(bayoLug);
        bayoLugGeo.dispose();
    }

    // 8. Decals: Occult Sigil on Rear Receiver Side & Circular Plasma Charge Gauge on Rear Face
    const sigilMat = makeCanvasDecal('mat_wpn_sigil_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI * 2) / 6 - Math.PI * 0.5;
            const b = ((i + 2) * Math.PI * 2) / 6 - Math.PI * 0.5;
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.34, h * 0.5 + Math.sin(a) * h * 0.34);
            ctx2d.lineTo(w * 0.5 + Math.cos(b) * w * 0.34, h * 0.5 + Math.sin(b) * h * 0.34);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.10, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, roughness: 0.28, metalness: 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('receiver_sigil_l', rearReceiver, sigilMat, [0.068 * S, 0.068 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('receiver_sigil_r', rearReceiver, sigilMat, [0.068 * S, 0.068 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const gaugeMat = makeCanvasDecal('mat_wpn_charge_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B1820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, Math.PI * 0.75, Math.PI * 2.15);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('666', w * 0.5, h * 0.52, w * 0.44);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.16, metalness: 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });
    mountSurfaceDecal('receiver_rear_gauge', rearReceiver, gaugeMat, [0.056 * S, 0.056 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.022 * S], parent: animGroup
    });

    // 9. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.barrelY - 0.090 * S, L.barrelStartZ + handguardLen * 0.46], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.receiverTopY + 0.026 * S, L.chamberZ + 0.010 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([rearReceiver, lowerKeel, forwardCollar, stockMesh], { name: 'col_rifle_body', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider([barrelMesh, handguardMesh], { name: 'col_rifle_barrel', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}