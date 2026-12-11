// Asset: tactical_baton_stick | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi tactical enforcement baton with stepped telescopic shaft, arc-core emitter, optional tonfa side-handle & skinned wrist lanyard.

export const meta = {
    id: 'tactical_baton_stick',
    name: 'Tactical Baton Stick',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'baton', 'tonfa', 'tactical', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finishStyle: { type: 'select', group: 'style', default: 'tactical', options: ['tactical', 'patrol', 'riot_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.62, min: 0.48, max: 0.78, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.19, min: 0.14, max: 0.26, step: 0.03 },
        hasSideHandle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Tonfa Baton', values: { finishStyle: 'tactical', accentColor: '', shaftLength: 0.62, guardWidth: 0.19, hasSideHandle: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Patrol Stick', values: { finishStyle: 'patrol', accentColor: '', shaftLength: 0.48, guardWidth: 0.14, hasSideHandle: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Riot Enforcer', values: { finishStyle: 'riot_gold', accentColor: '', shaftLength: 0.78, guardWidth: 0.26, hasSideHandle: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Arc Stun Baton', values: { finishStyle: 'tactical', accentColor: '#00E5FF', shaftLength: 0.66, guardWidth: 0.20, hasSideHandle: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Straight Guard Baton', values: { finishStyle: 'patrol', accentColor: '#FF9E2C', shaftLength: 0.56, guardWidth: 0.24, hasSideHandle: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['riot_aegis_shield', 'tactical_patrol_officer', 'tactical_utility_belt', 'emergency_flash_grenade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeLatheProfile, makeRoundedBox,
        makeRecessedPanel, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finishStyle = pick(options.finishStyle, ['tactical', 'patrol', 'riot_gold'], 'tactical');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.48, 0.78, 0.62);
    const guardWidth = clamp(options.guardWidth, 0.14, 0.26, 0.19);
    const hasSideHandle = options.hasSideHandle !== undefined ? Boolean(options.hasSideHandle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finishStyle, accentColor, shaftLength, guardWidth, hasSideHandle, nightMode, scale: S });

    const rarityMap = { patrol: 'rare', tactical: 'epic', riot_gold: 'legendary' };
    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: rarityMap[finishStyle] || 'epic', hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        tactical: { alloy: '#4A5462', trim: '#8E9CAB', body: '#2C323B', grip: '#22262C', strap: '#2F6FD6', glow: '#00E5FF' },
        patrol: { alloy: '#3A4352', trim: '#B8C4D0', body: '#253248', grip: '#1E2228', strap: '#3B5C8C', glow: '#38BDF8' },
        riot_gold: { alloy: '#525964', trim: '#D4A24C', body: '#2B2E36', grip: '#3A2C22', strap: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[finishStyle] || PALETTES.tactical;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.24 * S,
        rGrip: 0.026 * S,
        guardW: guardWidth * S,
        guardThickX: 0.064 * S,
        shaftLen: shaftLength * S,
        rSleeve: 0.036 * S,
        rShaft: 0.028 * S,
        rCrown: 0.042 * S,
        rSide: 0.022 * S,
        sideLen: 0.165 * S,
        hasSideHandle
    });

    const matAlloy = makeMat('mat_baton_alloy', 'metal_hardware', {
        color: pal.alloy, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_baton_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBody = makeMat('mat_baton_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines'
    });
    const matGrip = makeMat('mat_baton_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matStrap = makeMat('mat_baton_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_baton_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finishStyle] || PALETTES.tactical;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_baton_alloy) matByName.mat_baton_alloy.color.set(p.alloy);
        if (matByName.mat_baton_trim) matByName.mat_baton_trim.color.set(p.trim);
        if (matByName.mat_baton_body) matByName.mat_baton_body.color.set(p.body);
        if (matByName.mat_baton_grip) matByName.mat_baton_grip.color.set(p.grip);
        if (matByName.mat_baton_strap) matByName.mat_baton_strap.color.set(p.strap);
        if (matByName.mat_baton_core) {
            matByName.mat_baton_core.color.set(g);
            setDayEmissive(matByName.mat_baton_core, g, 0.30);
            setNightEmissive(matByName.mat_baton_core, g, 1.50);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'baton_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const latheSeg = lodSeg(16, 10);

    const breakerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.012 * S],
        [L.rGrip * 1.28, 0.010 * S],
        [L.rGrip * 1.32, -0.008 * S],
        [L.rGrip * 0.92, -0.022 * S],
        [L.rGrip * 0.42, -0.034 * S],
        [0, -0.038 * S]
    ], latheSeg), 0.14);
    const breakerMesh = markNamedPart(makeMesh('baton_pommel_breaker', breakerGeo, matAlloy));
    breakerMesh.position.set(0, gripRes.pommelBottomY, 0);
    animGroup.add(breakerMesh);
    breakerGeo.dispose();

    const bailGeo = new THREE.TorusGeometry(0.018 * S, 0.0052 * S, 6, 12);
    const bailMesh = makeMesh('baton_lanyard_bail', bailGeo, matTrim);
    bailMesh.position.set(0, gripRes.pommelBottomY - 0.042 * S, 0);
    animGroup.add(bailMesh);
    bailGeo.dispose();

    const lanyardPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.048 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const lanyardRig = makeSkinnedTube('baton_wrist_lanyard', [
        [0, 0, 0],
        [0.010 * S, -0.048 * S, -0.012 * S],
        [0.016 * S, -0.098 * S, -0.016 * S],
        [0.008 * S, -0.132 * S, -0.008 * S]
    ], [0.011 * S, 0.016 * S, 0.015 * S, 0.009 * S], matStrap, {
        boneCount: 3, bonePrefix: 'tassel', parent: lanyardPivot, profile: 'strap', aspect: 0.28
    });
    for (const b of lanyardRig.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    const guardY = gripRes.topY + 0.018 * S;
    const gFront = L.guardW * 0.56;
    const gBack = L.guardW * 0.44;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-gBack, 0.018 * S],
        [-gBack * 0.68, -0.024 * S],
        [0, -0.032 * S],
        [gFront * 0.64, -0.026 * S],
        [gFront, 0.014 * S],
        [gFront * 0.88, 0.046 * S],
        [gFront * 0.34, 0.036 * S],
        [0, 0.048 * S],
        [-gBack * 0.36, 0.034 * S],
        [-gBack * 0.86, 0.042 * S]
    ], L.guardThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('baton_handguard', guardGeo, matBody));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const capFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.78, 0.038 * S, 0.036 * S, 0.009 * S, 2, 2.5));
    const capFront = makeMesh('baton_guard_cap_f', capFrontGeo, matTrim);
    capFront.position.set(0, guardY + 0.022 * S, gFront - 0.012 * S);
    animGroup.add(capFront);
    capFrontGeo.dispose();

    const capBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.74, 0.034 * S, 0.032 * S, 0.009 * S, 2, 2.5));
    const capBack = makeMesh('baton_guard_cap_b', capBackGeo, matTrim);
    capBack.position.set(0, guardY + 0.018 * S, -(gBack - 0.010 * S));
    animGroup.add(capBack);
    capBackGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const [tag, zOff] of [['f', gFront * 0.54], ['b', -gBack * 0.52]]) {
            const riv = makeMesh(`baton_guard_rivet_${sx > 0 ? 'l' : 'r'}_${tag}`, rivetGeo, matTrim);
            riv.position.set(sx * (L.guardThickX * 0.49), guardY + 0.008 * S, zOff);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const badgeMat = makeCanvasDecal('mat_baton_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.body;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, 34, w - 56, 22);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('OP-04', w * 0.5, h * 0.58, w - 48);
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('ARC UNIT', w * 0.5, h * 0.80, w - 48);
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.24 });

    mountSurfaceDecal('baton_collar_badge_l', guardMesh, badgeMat, [0.056 * S, 0.044 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.004 * S], parent: animGroup
    });
    mountSurfaceDecal('baton_collar_badge_r', guardMesh, badgeMat, [0.056 * S, 0.044 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.004 * S], parent: animGroup
    });

    const lowerTopY = guardY + L.shaftLen * 0.44;
    const lowerLen = lowerTopY - (guardY + 0.012 * S);
    const sleeveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rSleeve * 1.12, 0.004 * S],
        [L.rSleeve * 1.14, 0.024 * S],
        [L.rSleeve, 0.036 * S],
        [L.rSleeve, lowerLen - 0.026 * S],
        [L.rSleeve * 1.08, lowerLen - 0.014 * S],
        [L.rSleeve * 1.04, lowerLen],
        [0, lowerLen]
    ], latheSeg), 0.12);
    const lowerSleeve = markNamedPart(makeMesh('baton_lower_sleeve', sleeveGeo, matAlloy));
    lowerSleeve.position.set(0, guardY + 0.012 * S, 0);
    animGroup.add(lowerSleeve);
    sleeveGeo.dispose();

    const switchPanelGeo = makeRecessedPanel(0.034 * S, 0.054 * S, 0.022 * S, 0.006 * S, 0.007 * S, 0.003 * S, { face: '+z' });
    const switchPanel = makeMesh('baton_switch_panel', switchPanelGeo, matBody);
    switchPanel.position.set(0, guardY + 0.072 * S, L.rSleeve * 0.88);
    animGroup.add(switchPanel);
    switchPanelGeo.dispose();

    const switchBtnGeo = makeRoundedBox(0.016 * S, 0.024 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    const switchBtn = makeMesh('baton_switch_button', switchBtnGeo, matCore, false);
    switchBtn.position.set(0, guardY + 0.072 * S, L.rSleeve * 0.88 + 0.009 * S);
    animGroup.add(switchBtn);
    switchBtnGeo.dispose();

    const midCollarY = lowerTopY;
    const midCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.020 * S],
        [L.rSleeve * 1.16, -0.018 * S],
        [L.rSleeve * 1.28, -0.006 * S],
        [L.rSleeve * 1.28, 0.024 * S],
        [L.rSleeve * 1.10, 0.038 * S],
        [0, 0.040 * S]
    ], latheSeg), 0.14);
    const midCollar = markNamedPart(makeMesh('baton_mid_collar', midCollarGeo, matTrim));
    midCollar.position.set(0, midCollarY, 0);
    animGroup.add(midCollar);
    midCollarGeo.dispose();

    const statusBayGeo = makeRecessedPanel(0.020 * S, 0.044 * S, 0.046 * S, 0.005 * S, 0.006 * S, 0.003 * S, { face: '+x' });
    const statusBay = makeMesh('baton_status_bay', statusBayGeo, matBody);
    statusBay.position.set(L.rSleeve * 1.06, midCollarY + 0.008 * S, 0);
    animGroup.add(statusBay);
    statusBayGeo.dispose();

    const chargeMat = makeCanvasDecal('mat_baton_charge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151920';
        ctx2d.fillRect(0, 0, w, h);
        for (let i = 0; i < 4; i++) {
            ctx2d.fillStyle = i < 3 ? glowHex : '#3A4454';
            ctx2d.fillRect(28, 24 + i * 54, w - 56, 36);
        }
    }, {
        width: 128, height: 256, roughness: 0.18, metalness: 0.10,
        transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });
    mountSurfaceDecal('baton_status_decal', statusBay, chargeMat, [0.030 * S, 0.030 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, insideRecess: true, recessDepth: 0.006 * S, parent: animGroup
    });

    const emitterY = guardY + L.shaftLen * 0.85;
    const upperStartY = midCollarY + 0.022 * S;
    const upperLen = emitterY - upperStartY + 0.018 * S;
    const upperGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaft * 1.08, 0.004 * S],
        [L.rShaft, 0.016 * S],
        [L.rShaft * 0.96, upperLen * 0.55],
        [L.rShaft * 1.04, upperLen - 0.016 * S],
        [L.rShaft * 1.14, upperLen],
        [0, upperLen]
    ], latheSeg), 0.12);
    const upperShaft = markNamedPart(makeMesh('baton_upper_shaft', upperGeo, matAlloy));
    upperShaft.position.set(0, upperStartY, 0);
    animGroup.add(upperShaft);
    upperGeo.dispose();

    const bumperGeo = makeLatheProfile([
        [0, -0.011 * S],
        [L.rShaft * 1.18, -0.010 * S],
        [L.rShaft * 1.26, -0.004 * S],
        [L.rShaft * 1.26, 0.004 * S],
        [L.rShaft * 1.18, 0.010 * S],
        [0, 0.011 * S]
    ], latheSeg);
    for (let i = 0; i < 3; i++) {
        const ring = makeMesh(`baton_bumper_ring_${i}`, bumperGeo, matGrip);
        ring.position.set(0, upperStartY + upperLen * (0.20 + i * 0.28), 0);
        animGroup.add(ring);
    }
    bumperGeo.dispose();

    const railLen = emitterY - midCollarY + 0.010 * S;
    const railGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.008 * S, 0],
        [0.016 * S, 0.018 * S],
        [0.020 * S, railLen - 0.020 * S],
        [-0.008 * S, railLen]
    ], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.15);
    const railF = markNamedPart(makeMesh('baton_shock_rail_f', railGeo, matTrim));
    railF.position.set(0, midCollarY + 0.010 * S, L.rShaft * 0.96);
    animGroup.add(railF);
    const railB = markNamedPart(makeMesh('baton_shock_rail_b', railGeo, matTrim));
    railB.position.set(0, midCollarY + 0.010 * S, -L.rShaft * 0.96);
    railB.rotation.y = Math.PI;
    animGroup.add(railB);
    railGeo.dispose();

    const emitterH = 0.082 * S;
    const emitterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S],
        [L.rCrown * 0.86, -0.006 * S],
        [L.rCrown * 1.04, 0.012 * S],
        [L.rCrown * 0.78, 0.026 * S],
        [L.rCrown * 0.78, emitterH - 0.024 * S],
        [L.rCrown * 1.12, emitterH - 0.008 * S],
        [L.rCrown * 1.06, emitterH],
        [0, emitterH]
    ], latheSeg), 0.14);
    const emitterHousing = markNamedPart(makeMesh('baton_emitter_housing', emitterGeo, matBody));
    emitterHousing.position.set(0, emitterY, 0);
    animGroup.add(emitterHousing);
    emitterGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, emitterY + emitterH * 0.48, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCrown * 0.92, 0)));
    coreGeo.scale(1.0, 0.78, 1.0);
    corePivot.add(makeMesh('baton_core_crystal', coreGeo, matCore, false));
    coreGeo.dispose();

    const crownY = emitterY + emitterH - 0.008 * S;
    const crownH = 0.056 * S;
    const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S],
        [L.rCrown * 1.16, 0.004 * S],
        [L.rCrown * 1.20, 0.024 * S],
        [L.rCrown * 0.96, 0.044 * S],
        [L.rCrown * 0.56, crownH],
        [0, crownH + 0.004 * S]
    ], latheSeg), 0.16);
    const strikeCrown = markNamedPart(makeMesh('baton_strike_crown', crownGeo, matAlloy));
    strikeCrown.position.set(0, crownY, 0);
    animGroup.add(strikeCrown);
    crownGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.054 * S, 0.022 * S, 0.004 * S, 2, 2.4));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const rProng = L.rCrown * 0.98;
        const prong = makeMesh(`baton_prong_${i}`, prongGeo, matTrim);
        prong.position.set(Math.cos(ang) * rProng, crownY + 0.032 * S, Math.sin(ang) * rProng);
        prong.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(prong);
    }
    prongGeo.dispose();

    if (L.hasSideHandle) {
        const clampY = guardY + L.shaftLen * 0.24;
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rSleeve * 2.38, 0.068 * S, L.rSleeve * 2.48, 0.012 * S, 2, 2.5));
        const clampMesh = markNamedPart(makeMesh('baton_side_clamp', clampGeo, matBody));
        clampMesh.position.set(0, clampY, 0.006 * S);
        animGroup.add(clampMesh);
        clampGeo.dispose();

        const boltGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
        for (const sx of [-1, 1]) {
            const bolt = makeMesh(`baton_clamp_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matTrim);
            bolt.position.set(sx * (L.rSleeve * 1.18), clampY, 0.006 * S);
            animGroup.add(bolt);
        }
        boltGeo.dispose();

        const sideStartZ = L.rSleeve * 0.72;
        const sideStemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rSide * 1.24, 0.004 * S],
            [L.rSide * 1.05, 0.022 * S],
            [L.rSide * 0.96, L.sideLen - 0.022 * S],
            [L.rSide * 1.32, L.sideLen - 0.008 * S],
            [L.rSide * 1.18, L.sideLen],
            [0, L.sideLen + 0.006 * S]
        ], latheSeg), 0.14);
        const sideHandle = markNamedPart(makeMesh('baton_side_handle', sideStemGeo, matAlloy));
        sideHandle.position.set(0, clampY, sideStartZ);
        sideHandle.rotation.x = Math.PI * 0.5;
        animGroup.add(sideHandle);
        sideStemGeo.dispose();

        const sideGripGeo = makeLatheProfile([
            [0, 0],
            [L.rSide * 1.12, 0.006 * S],
            [L.rSide * 1.16, 0.048 * S],
            [L.rSide * 1.12, 0.096 * S],
            [0, 0.102 * S]
        ], latheSeg);
        const sideGrip = makeMesh('baton_side_grip', sideGripGeo, matGrip);
        sideGrip.position.set(0, clampY, sideStartZ + 0.030 * S);
        sideGrip.rotation.x = Math.PI * 0.5;
        animGroup.add(sideGrip);
        sideGripGeo.dispose();

        const sideCapGeo = makeRoundedBox(L.rSide * 1.5, L.rSide * 1.5, 0.016 * S, 0.006 * S, 2, 2.4);
        const sideCap = makeMesh('baton_side_cap', sideCapGeo, matTrim);
        sideCap.position.set(0, clampY, sideStartZ + L.sideLen);
        animGroup.add(sideCap);
        sideCapGeo.dispose();

        addSocket('grip_offhand', animGroup, [0, clampY, sideStartZ + 0.082 * S], [Math.PI * 0.5, 0, 0], { provides: 'weapon_melee' });
    }

    const tipY = crownY + crownH + 0.008 * S;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_baton_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}