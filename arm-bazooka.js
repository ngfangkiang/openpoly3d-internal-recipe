// Asset: arm_bazooka | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi forearm-mounted tactical bazooka with prismatic recoil slide, energy core, and modular attachments.
export const meta = {
    id: 'arm_bazooka',
    name: 'Vanguard Arm Bazooka',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'recoil_slide', 'energy_core'],
    sceneTags: ['weapon', 'bazooka', 'launcher', 'arm_cannon', 'ranged', 'scifi', 'trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_olive', options: ['vanguard_olive', 'hazard_amber', 'cyber_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.92, min: 0.74, max: 1.10, step: 0.06 },
        boreScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'tactical_pod', options: ['tactical_pod', 'blast_shield', 'stripped'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Tactical', values: { colorway: 'vanguard_olive', accentColor: '', barrelLength: 0.92, boreScale: 1.0, attachmentStyle: 'tactical_pod', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stripped Breacher', values: { colorway: 'hazard_amber', accentColor: '', barrelLength: 0.74, boreScale: 0.85, attachmentStyle: 'stripped', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Siege Cannon', values: { colorway: 'vanguard_olive', accentColor: '', barrelLength: 1.10, boreScale: 1.20, attachmentStyle: 'tactical_pod', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Cyber Night Ops', values: { colorway: 'cyber_cobalt', accentColor: '#00E5FF', barrelLength: 0.98, boreScale: 1.05, attachmentStyle: 'tactical_pod', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Aegis Shielded', values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', barrelLength: 0.86, boreScale: 1.10, attachmentStyle: 'blast_shield', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['scifi_trooper_hero', 'guided_rocket_ammo', 'tactical_ammo_crate', 'muzzle_blast_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_olive', 'hazard_amber', 'cyber_cobalt'], 'vanguard_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.74, 1.10, 0.92);
    const boreScale = clamp(options.boreScale, 0.85, 1.20, 1.0);
    const attachmentStyle = pick(options.attachmentStyle, ['tactical_pod', 'blast_shield', 'stripped'], 'tactical_pod');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, boreScale, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: attachmentStyle === 'stripped' ? 'rare' : 'epic'
    });

    const PALETTES = {
        vanguard_olive: { armor: '#4E6B47', trim: '#3A414A', metal: '#9AA6B4', brass: '#D4A24C', grip: '#363230', strap: '#5A4A38', glow: '#FF9E2C' },
        hazard_amber: { armor: '#D98A2B', trim: '#2E333B', metal: '#A8B4C2', brass: '#C99846', grip: '#2D2A28', strap: '#484E57', glow: '#FF5722' },
        cyber_cobalt: { armor: '#2F6FD6', trim: '#262D3A', metal: '#B8C4D0', brass: '#8FA2B8', grip: '#252932', strap: '#384660', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rearLen = 0.42 * S;
    const fwdLen = (barrelLength - 0.36) * S;
    const rBore = 0.056 * boreScale * S;
    const recvW = 0.168 * boreScale * S;
    const recvH = 0.158 * boreScale * S;
    const recvD = 0.44 * S;
    const barrelY = 0.145 * S;
    const slideOriginZ = 0.20 * S;
    const localBarrelLen = Math.max(0.28 * S, fwdLen - slideOriginZ);
    const barrelMaxZ = slideOriginZ + localBarrelLen;

    const L = strictLayout({
        S, boreScale, barrelLength,
        gripLen: 0.20 * S, rGrip: 0.024 * S,
        barrelY, rBore,
        recvW, recvH, recvD, recvCenterZ: 0.01 * S,
        topRailY: barrelY + recvH * 0.5 + 0.016 * S,
        railCenterZ: 0.04 * S,
        coreZ: -0.05 * S,
        exhaustZ: -rearLen,
        slideOriginZ, localBarrelLen, barrelMaxZ,
        recoilStroke: 0.085 * S,
        muzzleZ: barrelMaxZ + 0.012 * S,
        foreGripZ: 0.25 * S
    });

    const matArmor = makeMat('mat_bzk_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.12, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_bzk_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.54, metalness: 0.42, hdrMetalness: 0.72
    });
    const matMetal = makeMat('mat_bzk_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_bzk_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGrip = makeMat('mat_bzk_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.82, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matStrap = makeMat('mat_bzk_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLens = makeMat('mat_bzk_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.65, depthWrite: false
    });
    const matCore = makeMat('mat_bzk_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bzk_armor) matByName.mat_bzk_armor.color.set(p.armor);
        if (matByName.mat_bzk_trim) matByName.mat_bzk_trim.color.set(p.trim);
        if (matByName.mat_bzk_metal) matByName.mat_bzk_metal.color.set(p.metal);
        if (matByName.mat_bzk_brass) matByName.mat_bzk_brass.color.set(p.brass);
        if (matByName.mat_bzk_strap) matByName.mat_bzk_strap.color.set(p.strap);
        if (matByName.mat_bzk_core) {
            matByName.mat_bzk_core.color.set(g);
            setDayEmissive(matByName.mat_bzk_core, g, 0.38);
            setNightEmissive(matByName.mat_bzk_core, g, 1.55);
        }
    });

    // 1. Ergonomic Grip at [0, 0, 0] + Trigger Assembly
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matMetal, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'weapon_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.115 * S, 0.145 * S, 0.012 * S, 2, 2.45));
    const bridgeMesh = markNamedPart(makeMesh('grip_receiver_bridge', bridgeGeo, matTrim));
    bridgeMesh.position.set(0, 0.088 * S, 0.025 * S);
    animGroup.add(bridgeMesh);
    bridgeGeo.dispose();

    const guardLoopGeo = makeTaperedTube([
        [0, 0.055 * S, 0.018 * S], [0, 0.008 * S, 0.048 * S],
        [0, 0.006 * S, 0.095 * S], [0, 0.058 * S, 0.098 * S]
    ], 0.0075 * S, 10, 6, { profile: 'rect', aspect: 1.5, normalHint: [1, 0, 0] });
    animGroup.add(makeMesh('trigger_guard', guardLoopGeo, matTrim));
    guardLoopGeo.dispose();

    const triggerGeo = makeBeveledExtrude([
        [0, 0], [0.018 * S, -0.004 * S], [0.026 * S, -0.036 * S], [0.012 * S, -0.040 * S], [0.002 * S, -0.016 * S]
    ], 0.010 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 });
    const triggerMesh = makeMesh('weapon_trigger', triggerGeo, matBrass);
    triggerMesh.position.set(0, 0.052 * S, 0.036 * S);
    animGroup.add(triggerMesh);
    triggerGeo.dispose();

    // 2. Forearm Armored Gauntlet Cradle & Cinch Straps (-Z behind grip)
    const gauntletGroup = markNamedPart(makeGroup('forearm_gauntlet'));
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.052 * S, 0.26 * S, 0.016 * S, 2, 2.4));
    const saddleMesh = makeMesh('forearm_gauntlet_saddle', saddleGeo, matArmor);
    saddleMesh.position.set(0, 0.068 * S, -0.155 * S);
    gauntletGroup.add(saddleMesh);
    saddleGeo.dispose();

    const padGeo = makeRoundedBox(0.096 * S, 0.024 * S, 0.23 * S, 0.009 * S, 2, 2.3);
    const padMesh = makeMesh('forearm_cushion_pad', padGeo, matGrip);
    padMesh.position.set(0, 0.042 * S, -0.155 * S);
    gauntletGroup.add(padMesh);
    padGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.125 * S, 0.015 * S], [0.115 * S, 0.015 * S], [0.095 * S, -0.042 * S], [-0.105 * S, -0.036 * S]
    ], 0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.10);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`forearm_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matTrim);
        cheek.position.set(sx * 0.062 * S, 0.048 * S, -0.155 * S);
        gauntletGroup.add(cheek);
    }
    cheekGeo.dispose();

    const buckleGeo = makeRoundedBox(0.016 * S, 0.028 * S, 0.032 * S, 0.004 * S, 2, 2.4);
    for (const [idx, zPos] of [-0.095 * S, -0.215 * S].entries()) {
        const strapGeo = makeTaperedTube([
            [-0.062 * S, 0.042 * S, zPos], [-0.058 * S, -0.024 * S, zPos],
            [0, -0.044 * S, zPos], [0.058 * S, -0.024 * S, zPos], [0.062 * S, 0.042 * S, zPos]
        ], 0.014 * S, 12, 6, { profile: 'strap', aspect: 0.28, normalHint: [0, 0, 1] });
        gauntletGroup.add(makeMesh(`forearm_strap_${idx}`, strapGeo, matStrap));
        strapGeo.dispose();

        const buckle = makeMesh(`forearm_buckle_${idx}`, buckleGeo, matBrass);
        buckle.position.set(0.062 * S, -0.008 * S, zPos);
        gauntletGroup.add(buckle);
    }
    buckleGeo.dispose();
    animGroup.add(gauntletGroup);

    // 3. Heavy Chamfered Receiver, Recessed Side Bays, Top Rail & Breech Collar
    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recvW * 0.84, L.recvH * 0.86, L.recvD + 0.05 * S, 0.016 * S, 2, 2.5));
    const spineMesh = makeMesh('receiver_inner_spine', spineGeo, matTrim);
    spineMesh.position.set(0, L.barrelY, L.recvCenterZ);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const recvGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recvW, L.recvH, L.recvD, 0.024 * S, 2, 2.55), 0.12);
    const recvMesh = markNamedPart(makeMesh('receiver_body', recvGeo, matArmor));
    recvMesh.position.set(0, L.barrelY, L.recvCenterZ);
    animGroup.add(recvMesh);
    recvGeo.dispose();

    for (const sx of [-1, 1]) {
        const ventGeo = makeRecessedPanel(0.020 * S, L.recvH * 0.56, L.recvD * 0.52, 0.016 * S, 0.011 * S, 0.004 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const ventMesh = makeMesh(`receiver_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matTrim);
        ventMesh.position.set(sx * (L.recvW * 0.5 + 0.005 * S), L.barrelY - 0.008 * S, L.recvCenterZ + 0.02 * S);
        animGroup.add(ventMesh);
        ventGeo.dispose();
    }

    const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.34 * S, 0.006 * S, 2, 2.4));
    const railBase = markNamedPart(makeMesh('top_optic_rail', railBaseGeo, matTrim));
    railBase.position.set(0, L.topRailY - 0.004 * S, L.railCenterZ);
    animGroup.add(railBase);
    railBaseGeo.dispose();

    const toothGeo = makeRoundedBox(0.048 * S, 0.012 * S, 0.024 * S, 0.003 * S, 2, 2.4);
    for (let i = 0; i < 5; i++) {
        const tooth = makeMesh(`rail_tooth_${i}`, toothGeo, matMetal);
        tooth.position.set(0, L.topRailY + 0.008 * S, L.railCenterZ - 0.12 * S + i * 0.06 * S);
        animGroup.add(tooth);
    }
    toothGeo.dispose();

    const breechCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.028 * S], [L.rBore * 1.46, -0.028 * S], [L.rBore * 1.56, -0.014 * S],
        [L.rBore * 1.56, 0.018 * S], [L.rBore * 1.42, 0.032 * S], [0, 0.032 * S]
    ], 16), 0.10);
    const breechCollar = markNamedPart(makeMesh('breech_collar', breechCollarGeo, matBrass));
    breechCollar.rotation.x = Math.PI * 0.5;
    breechCollar.position.set(0, L.barrelY, L.slideOriginZ + 0.012 * S);
    animGroup.add(breechCollar);
    breechCollarGeo.dispose();

    // Receiver Rivets + 512px Stencil Decal
    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`recv_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.recvW * 0.49), L.barrelY + L.recvH * 0.34, L.recvCenterZ + sz * (L.recvD * 0.38));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const stencilMat = makeCanvasDecal('mat_bzk_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = glowHex;
        for (let i = -1; i < 6; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 96, 0);
            ctx2d.lineTo(i * 96 + 44, 0);
            ctx2d.lineTo(i * 96 - 16, 62);
            ctx2d.lineTo(i * 96 - 60, 62);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 76px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('M-88 VANGUARD', w * 0.5, h * 0.58, w - 36);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('CAL 120MM · ARM LAUNCHER', w * 0.5, h * 0.84, w - 36);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.14 });
    mountSurfaceDecal('receiver_stencil_decal', recvMesh, stencilMat, [0.165 * S, 0.072 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.11 * S], parent: animGroup
    });

    // 4. Energy Charge Core Pivot (Recessed Upper Breech Cell)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.barrelY + L.recvH * 0.36, L.coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    coreGeo.scale(0.85, 0.85, 1.45);
    corePivot.add(makeMesh('plasma_charge_core', coreGeo, matCore, false));
    coreGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(0.036 * S, 0.007 * S, 6, 12);
    for (const sz of [-1, 1]) {
        const cage = makeMesh(`core_cage_ring_${sz > 0 ? 'f' : 'b'}`, cageRingGeo, matMetal);
        cage.position.set(0, L.barrelY + L.recvH * 0.36, L.coreZ + sz * 0.036 * S);
        animGroup.add(cage);
    }
    cageRingGeo.dispose();

    // 5. Rear Flared Venturi Backblast Exhaust (-Z)
    const venturiGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.20 * S], [L.rBore * 1.15, -0.20 * S], [L.rBore * 0.88, -0.28 * S],
        [L.rBore * 1.38, L.exhaustZ + 0.025 * S], [L.rBore * 1.48, L.exhaustZ],
        [L.rBore * 1.24, L.exhaustZ], [L.rBore * 0.72, -0.28 * S], [0, -0.27 * S]
    ], 18), 0.12);
    const venturiMesh = markNamedPart(makeMesh('exhaust_venturi_bell', venturiGeo, matTrim));
    venturiMesh.rotation.x = Math.PI * 0.5;
    venturiMesh.position.set(0, L.barrelY, 0);
    animGroup.add(venturiMesh);
    venturiGeo.dispose();

    const exhaustFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.12 * S, 0.008 * S], [0.10 * S, 0.042 * S], [0.015 * S, 0.032 * S]
    ], 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const finPivot = makeGroup(`exhaust_fin_holder_${i}`);
        finPivot.position.set(0, L.barrelY, -0.34 * S);
        finPivot.rotation.z = ang;
        const fin = makeMesh(`exhaust_fin_${i}`, exhaustFinGeo, matBrass);
        fin.position.set(0, L.rBore * 0.86, 0);
        finPivot.add(fin);
        animGroup.add(finPivot);
    }
    exhaustFinGeo.dispose();

    // 6. Prismatic Recoil Barrel Assembly (+Z, slides strictly -Z)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.slideOriginZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));

    const barrelLenL = L.localBarrelLen;
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.06 * S], [L.rBore * 1.18, -0.06 * S], [L.rBore * 1.18, barrelLenL * 0.36],
        [L.rBore * 1.28, barrelLenL * 0.39], [L.rBore * 1.28, barrelLenL * 0.48],
        [L.rBore * 1.14, barrelLenL * 0.51], [L.rBore * 1.14, barrelLenL - 0.075 * S],
        [L.rBore * 1.46, barrelLenL - 0.055 * S], [L.rBore * 1.50, barrelLenL],
        [L.rBore * 0.86, barrelLenL], [L.rBore * 0.82, barrelLenL - 0.14 * S], [0, barrelLenL - 0.14 * S]
    ], 18), 0.12);
    const barrelMesh = markNamedPart(makeMesh('launcher_barrel_tube', barrelGeo, matMetal));
    barrelMesh.rotation.x = Math.PI * 0.5;
    recoilPivot.add(barrelMesh);
    barrelGeo.dispose();

    const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBore * 2.45, L.rBore * 2.15, barrelLenL * 0.46, 0.018 * S, 2, 2.45));
    const shroudMesh = makeMesh('barrel_heat_shroud', shroudGeo, matArmor);
    shroudMesh.position.set(0, -0.006 * S, barrelLenL * 0.32);
    recoilPivot.add(shroudMesh);
    shroudGeo.dispose();

    const baffleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.042 * S, 0], [0.036 * S, 0], [0.028 * S, 0.032 * S], [-0.032 * S, 0.036 * S]
    ], 0.016 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.10);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const bHolder = makeGroup(`muzzle_baffle_holder_${i}`);
        bHolder.position.set(0, 0, barrelLenL - 0.042 * S);
        bHolder.rotation.z = ang;
        const bMesh = makeMesh(`muzzle_baffle_${i}`, baffleGeo, matTrim);
        bMesh.position.set(0, L.rBore * 1.36, 0);
        bHolder.add(bMesh);
        recoilPivot.add(bHolder);
    }
    baffleGeo.dispose();

    for (const sx of [-1, 1]) {
        makeStrutBetween(`recoil_damper_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.rBore * 0.92, -L.rBore * 1.08, -0.04 * S],
            [sx * L.rBore * 0.92, -L.rBore * 1.08, barrelLenL * 0.68],
            0.011 * S, matBrass, { embed: 0.015 * S, parent: recoilPivot }
        );
    }

    // 7. Forward Offhand Stabilizer Grip (+Z underbarrel)
    const foreRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.034 * S, 0.11 * S, 0.008 * S, 2, 2.4));
    const foreRail = makeMesh('foregrip_rail_block', foreRailGeo, matTrim);
    foreRail.position.set(0, L.barrelY - L.rBore * 1.25 - 0.012 * S, L.foreGripZ);
    animGroup.add(foreRail);
    foreRailGeo.dispose();

    const foreGripGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.025 * S, 0.025 * S], [0.019 * S, 0.065 * S],
        [0.023 * S, 0.105 * S], [0.018 * S, 0.118 * S], [0, 0.118 * S]
    ], 12);
    const foreGrip = markNamedPart(makeMesh('offhand_foregrip', foreGripGeo, matGrip));
    foreGrip.position.set(0, -0.068 * S, L.foreGripZ);
    animGroup.add(foreGrip);
    foreGripGeo.dispose();

    makeStrutBetween('foregrip_neck_strut', [0, 0.035 * S, L.foreGripZ], [0, L.barrelY - L.rBore * 1.15, L.foreGripZ],
        0.018 * S, matMetal, { embed: 0.015 * S, parent: animGroup });

    // 8. Structure Knob: Asymmetric Tactical Pod / Armored Blast Shield / Stripped Sight
    if (attachmentStyle === 'tactical_pod') {
        const podGroup = markNamedPart(makeGroup('targeting_optic_pod'));
        const podX = L.recvW * 0.5 + 0.066 * S;
        const podY = L.barrelY + 0.026 * S;
        const podZ = L.recvCenterZ + 0.06 * S;

        makeStrutBetween('optic_pod_arm_f', [L.recvW * 0.42, podY - 0.01 * S, podZ + 0.045 * S], [podX, podY - 0.01 * S, podZ + 0.045 * S],
            0.016 * S, matTrim, { embed: 0.018 * S, parent: podGroup });
        makeStrutBetween('optic_pod_arm_b', [L.recvW * 0.42, podY - 0.01 * S, podZ - 0.045 * S], [podX, podY - 0.01 * S, podZ - 0.045 * S],
            0.016 * S, matTrim, { embed: 0.018 * S, parent: podGroup });

        const podBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.092 * S, 0.185 * S, 0.016 * S, 2, 2.5), 0.12);
        const podBody = makeMesh('optic_pod_housing', podBodyGeo, matArmor);
        podBody.position.set(podX, podY, podZ);
        podGroup.add(podBody);
        podBodyGeo.dispose();

        const lensBezelGeo = makeLatheProfile([
            [0, 0], [0.034 * S, 0], [0.034 * S, 0.026 * S], [0.026 * S, 0.026 * S], [0.026 * S, 0.008 * S], [0, 0.008 * S]
        ], 14);
        const lensBezel = makeMesh('optic_lens_bezel', lensBezelGeo, matMetal);
        lensBezel.rotation.x = Math.PI * 0.5;
        lensBezel.position.set(podX, podY + 0.006 * S, podZ + 0.086 * S);
        podGroup.add(lensBezel);
        lensBezelGeo.dispose();

        const lensGeo = new THREE.SphereGeometry(0.025 * S, 12, 8);
        lensGeo.scale(1, 1, 0.45);
        const lensMesh = makeMesh('optic_glass_lens', lensGeo, matLens, false);
        lensMesh.position.set(podX, podY + 0.006 * S, podZ + 0.098 * S);
        podGroup.add(lensMesh);
        lensGeo.dispose();

        const laserGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
        const laserDot = makeMesh('optic_rangefinder_led', laserGeo, matCore, false);
        laserDot.position.set(podX, podY - 0.026 * S, podZ + 0.092 * S);
        podGroup.add(laserDot);
        laserGeo.dispose();

        const hudMat = makeCanvasDecal('mat_bzk_hud', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D1724';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.46, 54, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 - 72, h * 0.46); ctx2d.lineTo(w * 0.5 + 72, h * 0.46);
            ctx2d.moveTo(w * 0.5, h * 0.46 - 72); ctx2d.lineTo(w * 0.5, h * 0.46 + 72);
            ctx2d.stroke();
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 34px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('LOCK: READY', w * 0.5, h * 0.85, w - 32);
        }, {
            width: 256, height: 256, roughness: 0.16, metalness: 0.10, transparent: false,
            emissive: glowHex, emissiveIntensity: nightMode ? 1.2 : 0.35,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.2, nightUseAccent: true
        });
        mountSurfaceDecal('optic_rear_hud_decal', podBody, hudMat, [0.062 * S, 0.062 * S], {
            face: '-z', surfaceOffset: 0.0045 * S, parent: podGroup
        });

        // Asymmetric Left (-X) Twin Reserve Micro-Warheads Rack
        const rackX = -(L.recvW * 0.5 + 0.044 * S);
        const rackPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.095 * S, 0.155 * S, 0.006 * S, 2, 2.4));
        const rackPlate = makeMesh('reserve_warhead_rack', rackPlateGeo, matTrim);
        rackPlate.position.set(rackX + 0.014 * S, L.barrelY - 0.004 * S, L.recvCenterZ - 0.02 * S);
        podGroup.add(rackPlate);
        rackPlateGeo.dispose();

        const warheadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.095 * S], [0.018 * S, -0.095 * S], [0.022 * S, -0.075 * S],
            [0.022 * S, 0.045 * S], [0.014 * S, 0.082 * S], [0, 0.098 * S]
        ], 12), 0.10);
        for (const [idx, dy] of [-0.026 * S, 0.026 * S].entries()) {
            const wh = makeMesh(`reserve_warhead_${idx}`, warheadGeo, idx === 0 ? matBrass : matMetal);
            wh.rotation.x = Math.PI * 0.5;
            wh.position.set(rackX - 0.012 * S, L.barrelY + dy, L.recvCenterZ - 0.015 * S);
            podGroup.add(wh);
        }
        warheadGeo.dispose();
        animGroup.add(podGroup);
    } else if (attachmentStyle === 'blast_shield') {
        const shieldGroup = markNamedPart(makeGroup('armored_blast_shield'));
        const shW = L.recvW * 1.15;
        const shH = L.recvH * 1.18;
        const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-shW, -shH * 0.55], [shW, -shH * 0.55], [shW * 0.92, shH * 0.58],
            [shW * 0.42, shH * 0.85], [-shW * 0.42, shH * 0.85], [-shW * 0.92, shH * 0.58]
        ], 0.028 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2 }), 0.14);
        const shieldMesh = makeMesh('blast_shield_plate', shieldGeo, matArmor);
        shieldMesh.position.set(0, L.barrelY - 0.012 * S, L.slideOriginZ + 0.022 * S);
        shieldGroup.add(shieldMesh);
        shieldGeo.dispose();

        for (const sx of [-1, 1]) {
            makeStrutBetween(`shield_brace_${sx > 0 ? 'l' : 'r'}`,
                [sx * L.recvW * 0.46, L.barrelY - 0.03 * S, L.recvCenterZ + 0.10 * S],
                [sx * shW * 0.68, L.barrelY - 0.03 * S, L.slideOriginZ + 0.018 * S],
                0.014 * S, matMetal, { embed: 0.016 * S, parent: shieldGroup });
        }

        const shieldTrimGeo = makeRoundedBox(shW * 1.45, 0.026 * S, 0.034 * S, 0.006 * S, 2, 2.4);
        const shieldTrim = makeMesh('blast_shield_brow', shieldTrimGeo, matBrass);
        shieldTrim.position.set(0, L.barrelY + shH * 0.68, L.slideOriginZ + 0.024 * S);
        shieldGroup.add(shieldTrim);
        shieldTrimGeo.dispose();
        animGroup.add(shieldGroup);
    } else {
        const sightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.028 * S, 0], [0.028 * S, 0], [0.024 * S, 0.048 * S],
            [0.014 * S, 0.048 * S], [0.014 * S, 0.016 * S], [-0.014 * S, 0.016 * S],
            [-0.014 * S, 0.048 * S], [-0.024 * S, 0.048 * S]
        ], 0.016 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2 }));
        const sightMesh = markNamedPart(makeMesh('tactical_iron_sight', sightGeo, matMetal));
        sightMesh.position.set(0, L.topRailY + 0.006 * S, L.railCenterZ + 0.12 * S);
        animGroup.add(sightMesh);
        sightGeo.dispose();
    }

    // 9. Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, -0.015 * S, L.foreGripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.topRailY + 0.014 * S, L.railCenterZ], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('thruster_fx', animGroup, [0, L.barrelY, L.exhaustZ - 0.012 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider([recvMesh, venturiMesh, barrelMesh], {
        name: 'col_bazooka_tube', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment'
    });
    addAutoCollider([gripRes.group, gauntletGroup], {
        name: 'col_bazooka_grip', type: 'box', parentNode: animGroup, layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}