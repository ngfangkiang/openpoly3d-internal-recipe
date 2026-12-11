// Asset: iron_scepter | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Role: Forged Iron Scepter with sculpted calyx crown, counter-rotating gyro rings, faceted energy core, and skinned tassel

export const meta = {
    id: 'iron_scepter',
    name: 'Iron Scepter',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'scepter', 'iron', 'staff', 'mace', 'arcane', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.58, max: 0.98, step: 0.08 },
        crownWidth: { type: 'number', group: 'proportion', default: 0.26, min: 0.20, max: 0.34, step: 0.02 },
        hasGyroRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sovereign Iron Scepter', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.78, crownWidth: 0.26, hasGyroRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Warden Short Scepter', values: { rarity: 'rare', accentColor: '', shaftLength: 0.58, crownWidth: 0.20, hasGyroRings: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Citadel Scepter', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.98, crownWidth: 0.34, hasGyroRings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runeforged Night Scepter', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 0.82, crownWidth: 0.28, hasGyroRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Broad Crowned Rod', values: { rarity: 'epic', accentColor: '#FF9E2C', shaftLength: 0.66, crownWidth: 0.32, hasGyroRings: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['iron_warden_shield', 'forged_iron_crown', 'arcane_spell_tome', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.58, 0.98, 0.78);
    const crownWidth = clamp(options.crownWidth, 0.20, 0.34, 0.26);
    const hasGyroRings = options.hasGyroRings !== undefined ? Boolean(options.hasGyroRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, crownWidth, hasGyroRings, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { iron: '#4D5663', steel: '#B8C4D2', trim: '#8E99A8', grip: '#4A3324', tassel: '#2F6FD6', glow: '#38BDF8' },
        epic: { iron: '#3E4352', steel: '#AEB8CA', trim: '#7A6399', grip: '#3A2A3B', tassel: '#9B5DE5', glow: '#B36BFF' },
        legendary: { iron: '#3A414A', steel: '#C2CDD8', trim: '#D4A24C', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.25 * S,
        rGrip: 0.024 * S,
        upperShaftLen: shaftLength * 0.54 * S,
        lowerShaftLen: shaftLength * 0.22 * S,
        rShaft: 0.022 * S,
        collarW: crownWidth * 0.72 * S,
        collarThickX: 0.064 * S,
        rCrown: crownWidth * 0.50 * S,
        crownH: crownWidth * 1.16 * S,
        rCore: crownWidth * 0.19 * S,
        rRing1: crownWidth * 0.34 * S,
        rRing2: crownWidth * 0.27 * S,
        finialH: 0.125 * S
    });

    const matIron = makeMat('mat_scepter_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.55, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matSteel = makeMat('mat_scepter_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matTrim = makeMat('mat_scepter_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_scepter_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_scepter_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_scepter_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scepter_iron) matByName.mat_scepter_iron.color.set(p.iron);
        if (matByName.mat_scepter_steel) matByName.mat_scepter_steel.color.set(p.steel);
        if (matByName.mat_scepter_trim) matByName.mat_scepter_trim.color.set(p.trim);
        if (matByName.mat_scepter_tassel) matByName.mat_scepter_tassel.color.set(p.tassel);
        if (matByName.mat_scepter_gem) {
            matByName.mat_scepter_gem.color.set(g);
            setDayEmissive(matByName.mat_scepter_gem, g, 0.35);
            setNightEmissive(matByName.mat_scepter_gem, g, 1.50);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matIron, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Lower forged counterweight haft + faceted finial
    const lowerTopY = gripRes.pommelBottomY + 0.018 * S;
    const lowerBotY = gripRes.pommelBottomY - L.lowerShaftLen;
    const lowerGeo = makeLatheProfile([
        [0, lowerBotY],
        [0.010 * S, lowerBotY + 0.018 * S],
        [0.032 * S, lowerBotY + 0.048 * S],
        [0.020 * S, lowerBotY + 0.072 * S],
        [0.026 * S, lowerBotY + L.lowerShaftLen * 0.56],
        [0.021 * S, lowerTopY - 0.022 * S],
        [0.030 * S, lowerTopY],
        [0, lowerTopY]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('scepter_lower_haft', lowerGeo, matIron)));
    lowerGeo.dispose();

    const lowerBandGeo = makeLatheProfile([
        [0, lowerBotY + 0.040 * S],
        [0.036 * S, lowerBotY + 0.044 * S],
        [0.036 * S, lowerBotY + 0.056 * S],
        [0, lowerBotY + 0.060 * S]
    ], 12);
    animGroup.add(makeMesh('scepter_lower_band', lowerBandGeo, matTrim));
    lowerBandGeo.dispose();

    // Skinned royal pommel tassel
    const pommelRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const pommelRing = makeMesh('scepter_pommel_ring', pommelRingGeo, matTrim);
    pommelRing.position.set(0, lowerBotY - 0.008 * S, 0);
    animGroup.add(pommelRing);
    pommelRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, lowerBotY - 0.014 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-42, 42], z: [-42, 42] }
    }));
    const tassel = makeSkinnedTube('scepter_tassel', [
        [0, 0, 0], [0.006 * S, -0.062 * S, -0.008 * S], [0.012 * S, -0.132 * S, -0.014 * S]
    ], [0.014 * S, 0.022 * S, 0.007 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-32, 32], z: [-32, 32] } });
    }

    // Upper forged octagonal/fluted shaft
    const upperStartY = gripRes.topY - 0.018 * S;
    const calyxBaseY = gripRes.topY + L.upperShaftLen;
    const upperShaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, upperStartY],
        [L.rShaft * 1.38, upperStartY + 0.022 * S],
        [L.rShaft * 1.02, upperStartY + 0.068 * S],
        [L.rShaft * 0.96, upperStartY + L.upperShaftLen * 0.45],
        [L.rShaft * 1.24, upperStartY + L.upperShaftLen * 0.52],
        [L.rShaft * 0.98, upperStartY + L.upperShaftLen * 0.59],
        [L.rShaft * 1.15, calyxBaseY - 0.025 * S],
        [L.rShaft * 1.48, calyxBaseY + 0.015 * S],
        [0, calyxBaseY + 0.015 * S]
    ], 10), 0.10);
    animGroup.add(markNamedPart(makeMesh('scepter_upper_shaft', upperShaftGeo, matIron)));
    upperShaftGeo.dispose();

    // Mid-shaft decorative forged band + asymmetric warden clasp
    const midBandY = upperStartY + L.upperShaftLen * 0.52;
    const midBandGeo = makeLatheProfile([
        [0, midBandY - 0.024 * S],
        [L.rShaft * 1.44, midBandY - 0.016 * S],
        [L.rShaft * 1.50, midBandY],
        [L.rShaft * 1.44, midBandY + 0.016 * S],
        [0, midBandY + 0.024 * S]
    ], 10);
    animGroup.add(makeMesh('scepter_mid_ring', midBandGeo, matTrim));
    midBandGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.062 * S, 0.036 * S, 0.008 * S, 2, 2.4));
    const claspMesh = makeMesh('scepter_side_clasp', claspGeo, matSteel);
    claspMesh.position.set(L.rShaft * 1.32, midBandY - 0.012 * S, 0.008 * S);
    claspMesh.rotation.z = -0.14;
    animGroup.add(claspMesh);
    claspGeo.dispose();

    // Sculpted upper guard collar + front/back heraldic bosses & circular decals
    const collarY = gripRes.topY + 0.034 * S;
    const hw = L.collarW * 0.5;
    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.022 * S], [-hw * 0.58, -0.026 * S], [0, -0.038 * S],
        [hw * 0.58, -0.026 * S], [hw, 0.022 * S], [hw * 0.80, 0.048 * S],
        [hw * 0.30, 0.032 * S], [0, 0.052 * S], [-hw * 0.30, 0.032 * S], [-hw * 0.80, 0.048 * S]
    ], L.collarThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const collarMesh = markNamedPart(makeMesh('scepter_collar_guard', collarGeo, matIron));
    collarMesh.position.set(0, collarY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const sigilMat = makeCanvasDecal('mat_scepter_sigil', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - h * 0.28);
        ctx2d.lineTo(cx + w * 0.24, cy);
        ctx2d.lineTo(cx, cy + h * 0.28);
        ctx2d.lineTo(cx - w * 0.24, cy);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = pal.steel;
        ctx2d.lineWidth = 6;
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.35, clipCircle: true });

    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.022 * S, 0.014 * S, 2, 2.5));
    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const boss = makeMesh(`scepter_collar_boss_${sx > 0 ? 'l' : 'r'}`, bossGeo, matTrim);
        boss.position.set(sx * (L.collarThickX * 0.50), collarY + 0.006 * S, 0);
        boss.rotation.y = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        animGroup.add(boss);
        mountSurfaceDecal(`scepter_sigil_${sx > 0 ? 'l' : 'r'}`, boss, sigilMat, [0.054 * S, 0.054 * S], {
            face: sx > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`collar_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
            riv.position.set(sx * (L.collarThickX * 0.48), collarY + 0.012 * S, sz * (hw * 0.62));
            animGroup.add(riv);
        }
    }
    bossGeo.dispose();

    // Forged iron calyx cup supporting the scepter crown
    const calyxTopY = calyxBaseY + 0.068 * S;
    const calyxGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, calyxBaseY - 0.015 * S],
        [L.rShaft * 1.45, calyxBaseY],
        [L.rCrown * 0.56, calyxBaseY + 0.028 * S],
        [L.rCrown * 0.72, calyxTopY - 0.012 * S],
        [L.rCrown * 0.64, calyxTopY + 0.008 * S],
        [0, calyxTopY + 0.008 * S]
    ], 12), 0.12);
    animGroup.add(markNamedPart(makeMesh('scepter_calyx_cup', calyxGeo, matIron)));
    calyxGeo.dispose();

    const calyxRimGeo = makeLatheProfile([
        [0, calyxTopY - 0.014 * S],
        [L.rCrown * 0.76, calyxTopY - 0.006 * S],
        [L.rCrown * 0.74, calyxTopY + 0.010 * S],
        [0, calyxTopY + 0.012 * S]
    ], 12);
    animGroup.add(makeMesh('scepter_calyx_rim', calyxRimGeo, matTrim));
    calyxRimGeo.dispose();

    // 4 sculpted forged-iron crown arches framing the core
    const coreY = calyxTopY + L.crownH * 0.48;
    const keystoneY = calyxTopY + L.crownH;
    const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.032 * S, 0.026 * S, 0.008 * S, 2, 2.4));

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const pts = [
            [ca * L.rCrown * 0.54, calyxTopY - 0.016 * S, sa * L.rCrown * 0.54],
            [ca * L.rCrown * 0.96, calyxTopY + L.crownH * 0.24, sa * L.rCrown * 0.96],
            [ca * L.rCrown * 1.04, coreY, sa * L.rCrown * 1.04],
            [ca * L.rCrown * 0.86, calyxTopY + L.crownH * 0.78, sa * L.rCrown * 0.86],
            [ca * L.rCrown * 0.24, keystoneY + 0.012 * S, sa * L.rCrown * 0.24]
        ];
        const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, [
            0.020 * S, 0.024 * S, 0.022 * S, 0.018 * S, 0.015 * S
        ], 14, 8, { profile: 'd_trim', aspect: 1.25 }), 0.14);
        animGroup.add(markNamedPart(makeMesh(`scepter_crown_rib_${i}`, ribGeo, matIron)));
        ribGeo.dispose();

        const stud = makeMesh(`scepter_crown_stud_${i}`, studGeo, matSteel);
        stud.position.set(ca * L.rCrown * 1.06, coreY, sa * L.rCrown * 1.06);
        stud.rotation.y = -ang;
        animGroup.add(stud);
    }
    studGeo.dispose();

    // Upper crown keystone & forged iron spearhead finial
    const keystoneGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, keystoneY - 0.018 * S],
        [L.rCrown * 0.36, keystoneY - 0.006 * S],
        [L.rCrown * 0.42, keystoneY + 0.012 * S],
        [L.rCrown * 0.28, keystoneY + 0.032 * S],
        [0, keystoneY + 0.034 * S]
    ], 12), 0.12);
    animGroup.add(markNamedPart(makeMesh('scepter_crown_keystone', keystoneGeo, matTrim)));
    keystoneGeo.dispose();

    const finialBaseY = keystoneY + 0.022 * S;
    const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0],
        [0.036 * S, 0.032 * S],
        [0.044 * S, 0.056 * S],
        [0.020 * S, 0.072 * S],
        [0, L.finialH],
        [-0.020 * S, 0.072 * S],
        [-0.044 * S, 0.056 * S],
        [-0.036 * S, 0.032 * S]
    ], 0.030 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.16);
    const finialMesh = markNamedPart(makeMesh('scepter_crown_finial', finialGeo, matSteel));
    finialMesh.position.set(0, finialBaseY, 0);
    animGroup.add(finialMesh);
    finialGeo.dispose();

    // Counter-rotating gyroscopic iron & brass rings (structure toggle)
    if (hasGyroRings) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.28, 0, 0.20] });
        const ring1Geo = new THREE.TorusGeometry(L.rRing1, 0.011 * S, 8, 24);
        const ring1Mesh = makeMesh('scepter_gyro_ring_outer', ring1Geo, matSteel);
        ring1Mesh.rotation.x = Math.PI * 0.5;
        ring1Mesh.userData.allowFloat = true;
        ring1Offset.add(ring1Mesh);
        ring1Geo.dispose();

        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const node = makeMesh(`scepter_ring1_rivet_${i}`, rivetGeo, matTrim);
            node.position.set(Math.cos(a) * L.rRing1, 0, Math.sin(a) * L.rRing1);
            node.userData.allowFloat = true;
            ring1Offset.add(node);
        }

        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -20, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.30, 0, -0.22] });
        const ring2Geo = new THREE.TorusGeometry(L.rRing2, 0.0085 * S, 8, 24);
        const ring2Mesh = makeMesh('scepter_gyro_ring_inner', ring2Geo, matTrim);
        ring2Mesh.rotation.x = Math.PI * 0.5;
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(ring2Mesh);
        ring2Geo.dispose();
    }
    rivetGeo.dispose();

    // Central floating faceted energy core
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 1.2 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.14);
    const coreMesh = makeMesh('scepter_core_gem', coreGeo, matGem, false);
    coreMesh.scale.set(0.86, 1.32, 0.86);
    coreMesh.userData.allowFloat = true;
    corePivot.add(coreMesh);
    coreGeo.dispose();

    if (roleProfile.enableEnergyCore) {
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.42, 0)), 0.12);
        for (const sy of [-1, 1]) {
            const shard = makeMesh(`scepter_core_shard_${sy > 0 ? 'top' : 'bot'}`, shardGeo, matGem, false);
            shard.position.set(0, sy * (L.rCore * 1.56), 0);
            shard.scale.set(0.75, 1.35, 0.75);
            shard.userData.allowFloat = true;
            corePivot.add(shard);
        }
        shardGeo.dispose();
    }

    const tipY = finialBaseY + L.finialH;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_iron_scepter', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}