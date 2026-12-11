// Asset: tactical_laser_rangefinder | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (tactical recon optical device) | Rig: handheld_showcase | Pivot: grip-center
// Layers: dark gunmetal receiver -> rubberized armor cheeks -> twin front optics + flip cap -> rear OLED & eyecup -> rail/lanyard

export const meta = {
    id: 'tactical_laser_rangefinder',
    name: 'Tactical Laser Rangefinder',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'optical_sight', 'laser_designator', 'energy_core'],
    sceneTags: ['tactical', 'military', 'scifi_trooper', 'rangefinder', 'laser', 'optics', 'gadget', 'recon', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'olive_tactical', options: ['olive_tactical', 'desert_tan', 'stealth_carbon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        housingLength: { type: 'number', group: 'proportion', default: 0.32, min: 0.26, max: 0.40, step: 0.02 },
        hasTopRail: { type: 'boolean', group: 'structure', default: true },
        hasWristLanyard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Recon Spec Ops', values: { finish: 'olive_tactical', accentColor: '', housingLength: 0.32, hasTopRail: true, hasWristLanyard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Scout', values: { finish: 'stealth_carbon', accentColor: '', housingLength: 0.26, hasTopRail: false, hasWristLanyard: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Marksman', values: { finish: 'desert_tan', accentColor: '', housingLength: 0.40, hasTopRail: true, hasWristLanyard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops NVG', values: { finish: 'stealth_carbon', accentColor: '#00E5FF', housingLength: 0.34, hasTopRail: true, hasWristLanyard: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Spotter', values: { finish: 'desert_tan', accentColor: '#FF9E2C', housingLength: 0.30, hasTopRail: false, hasWristLanyard: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_recon_drone', 'tactical_ballistic_helmet', 'tactical_ammo_crate', 'tactical_comm_radio'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeCogPoints, makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['olive_tactical', 'desert_tan', 'stealth_carbon'], 'olive_tactical');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const housingLength = clamp(options.housingLength, 0.26, 0.40, 0.32);
    const hasTopRail = options.hasTopRail !== undefined ? Boolean(options.hasTopRail) : true;
    const hasWristLanyard = options.hasWristLanyard !== undefined ? Boolean(options.hasWristLanyard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, housingLength, hasTopRail, hasWristLanyard, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic', hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        olive_tactical: { body: '#4A5D46', core: '#2C3138', metal: '#8F9AA6', brass: '#C99A49', grip: '#2B2F35', strap: '#3E4B3B', glow: '#FF3B4E', hud: '#00E5A8' },
        desert_tan: { body: '#B59B78', core: '#36322E', metal: '#A69D8E', brass: '#D4A24C', grip: '#3A322A', strap: '#6E5A42', glow: '#FF9E2C', hud: '#FFB84D' },
        stealth_carbon: { body: '#303640', core: '#1E2229', metal: '#7E8A98', brass: '#9AA8B8', grip: '#22262D', strap: '#2A313C', glow: '#00E5FF', hud: '#00E5FF' }
    };
    const pal = PALETTES[finish] || PALETTES.olive_tactical;
    const glowHex = resolveHex(accentColor, pal.glow);
    const hudHex = resolveHex(accentColor, pal.hud);

    const gripLen = 0.145 * S;
    const gripTopApprox = gripLen * 0.5;
    const bodyH = 0.112 * S;
    const bodyLen = housingLength * S;
    const bodyY = gripTopApprox + 0.020 * S + bodyH * 0.5;
    const bodyZ = 0.042 * S;
    const bodyFrontZ = bodyZ + bodyLen * 0.5;
    const bodyRearZ = bodyZ - bodyLen * 0.5;
    const objBarrelLen = 0.066 * S;
    const laserBarrelLen = 0.056 * S;

    const L = strictLayout({
        S,
        gripLen,
        rGrip: 0.024 * S,
        bodyLen,
        bodyHalfL: bodyLen * 0.5,
        bodyW: 0.146 * S,
        coreW: 0.124 * S,
        bodyH,
        bodyY,
        bodyZ,
        bodyTopY: bodyY + bodyH * 0.5,
        bodyBotY: bodyY - bodyH * 0.5,
        bodyFrontZ,
        bodyRearZ,
        objX: 0.032 * S,
        objY: bodyY + 0.004 * S,
        rObj: 0.033 * S,
        objBarrelLen,
        laserX: -0.036 * S,
        laserY: bodyY - 0.002 * S,
        rLaser: 0.024 * S,
        laserBarrelLen,
        rDial: 0.020 * S,
        rBattCap: 0.021 * S,
        muzzleZ: bodyFrontZ + Math.max(objBarrelLen, laserBarrelLen) + 0.014 * S,
        railTopY: bodyY + bodyH * 0.5 + 0.036 * S,
        hasTopRail: hasTopRail ? 1 : 0,
        hasWristLanyard: hasWristLanyard ? 1 : 0
    });

    const matBody = makeMat('mat_rf_body', 'primary_surface', {
        color: pal.body, roughness: 0.86, metalness: 0.02, microKind: 'rubber', weathering: roleProfile.weatheringPreset
    });
    const matCore = makeMat('mat_rf_core', 'metal_hardware', {
        color: pal.core, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_rf_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_rf_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_rf_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matStrap = makeMat('mat_rf_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_rf_glass', 'glass_clear', {
        color: '#6FC4E8', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.68, depthWrite: false, side: THREE.FrontSide
    });
    const matLaserCore = makeMat('mat_rf_laser_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const screenDecalMat = makeCanvasDecal('mat_rf_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#091518';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = hudHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = hudHex;
        ctx2d.font = 'bold 72px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('842 M', w * 0.5, h * 0.44, w - 44);
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('ELV +2.4  WND 4K', w * 0.5, h * 0.66, w - 44);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, h * 0.76, w * 0.34, 20);
        ctx2d.fillStyle = hudHex;
        ctx2d.font = 'bold 24px monospace';
        ctx2d.textAlign = 'right';
        ctx2d.fillText('LOCK', w - 28, h * 0.84, w * 0.42);
    }, {
        width: 512, height: 384, transparent: false, roughness: 0.16, metalness: 0.08,
        emissive: hudHex, emissiveIntensity: nightMode ? 1.25 : 0.32,
        dayEmissive: hudHex, dayEmissiveIntensity: 0.32,
        nightEmissive: hudHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const dialDecalMat = makeCanvasDecal('mat_rf_dial_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20252C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4DCE4';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.46, h * 0.10, w * 0.08, h * 0.22);
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('LRF', w * 0.5, h * 0.62, w * 0.62);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.24 });

    const sideStencilMat = makeCanvasDecal('mat_rf_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E4ECF2';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, 28, 36, h - 56);
        ctx2d.fillStyle = '#F0F5FA';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('LRF-09X', 82, h * 0.44, w - 106);
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('CLASS 3B LASER', 82, h * 0.74, w - 106);
    }, { width: 512, height: 192, roughness: 0.52, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.olive_tactical;
        const g = rHex(applied.accentColor, p.glow);
        const h = rHex(applied.accentColor, p.hud);
        if (matByName.mat_rf_body) matByName.mat_rf_body.color.set(p.body);
        if (matByName.mat_rf_core) matByName.mat_rf_core.color.set(p.core);
        if (matByName.mat_rf_metal) matByName.mat_rf_metal.color.set(p.metal);
        if (matByName.mat_rf_brass) matByName.mat_rf_brass.color.set(p.brass);
        if (matByName.mat_rf_grip) matByName.mat_rf_grip.color.set(p.grip);
        if (matByName.mat_rf_strap) matByName.mat_rf_strap.color.set(p.strap);
        if (matByName.mat_rf_laser_core) {
            matByName.mat_rf_laser_core.color.set(g);
            setDayEmissive(matByName.mat_rf_laser_core, g, 0.42);
            setNightEmissive(matByName.mat_rf_laser_core, g, 1.55);
        }
        if (matByName.mat_rf_screen) {
            setDayEmissive(matByName.mat_rf_screen, h, 0.32);
            setNightEmissive(matByName.mat_rf_screen, h, 1.25);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matMetal, gem: matLaserCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'rf_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const gripCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.092 * S, 0.010 * S, 2, 2.45));
    const gripCollar = markNamedPart(makeMesh('rf_grip_collar', gripCollarGeo, matCore));
    gripCollar.position.set(0, gripRes.topY + 0.012 * S, 0.016 * S);
    animGroup.add(gripCollar);
    gripCollarGeo.dispose();

    const trigGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.012 * S, -0.056 * S], [0.072 * S, -0.052 * S], [0.078 * S, 0.016 * S],
        [0.064 * S, 0.016 * S], [0.058 * S, -0.038 * S], [0.012 * S, -0.042 * S]
    ], 0.022 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }));
    const trigGuard = markNamedPart(makeMesh('rf_trigger_guard', trigGuardGeo, matCore));
    trigGuard.position.set(0, gripRes.topY, 0);
    animGroup.add(trigGuard);
    trigGuardGeo.dispose();

    const triggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.036 * S, 0.014 * S, 0.004 * S, 2, 2.4));
    const triggerMesh = markNamedPart(makeMesh('rf_range_trigger', triggerGeo, matBrass));
    triggerMesh.position.set(0, gripRes.topY - 0.012 * S, 0.044 * S);
    triggerMesh.rotation.x = 0.24;
    animGroup.add(triggerMesh);
    triggerGeo.dispose();

    const hl = L.bodyHalfL;
    const hh = L.bodyH * 0.5;
    const coreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hl, -hh * 0.72], [hl * 0.72, -hh], [hl, -hh * 0.64],
        [hl, hh * 0.76], [hl * 0.62, hh], [-hl * 0.76, hh],
        [-hl, hh * 0.62]
    ], L.coreW, 0.009 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const chassisCore = markNamedPart(makeMesh('rf_chassis_core', coreGeo, matCore));
    chassisCore.position.set(0, L.bodyY, L.bodyZ);
    animGroup.add(chassisCore);
    coreGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.bodyH * 0.80, L.bodyLen * 0.78, 0.010 * S, 2, 2.45));
    const cheekL = markNamedPart(makeMesh('rf_armor_cheek_l', cheekGeo, matBody));
    cheekL.position.set(L.coreW * 0.5 + 0.005 * S, L.bodyY, L.bodyZ - 0.004 * S);
    animGroup.add(cheekL);
    const cheekR = markNamedPart(makeMesh('rf_armor_cheek_r', cheekGeo, matBody));
    cheekR.position.set(-(L.coreW * 0.5 + 0.005 * S), L.bodyY, L.bodyZ - 0.004 * S);
    animGroup.add(cheekR);
    cheekGeo.dispose();

    const topBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.94, 0.022 * S, L.bodyLen * 0.70, 0.008 * S, 2, 2.45));
    const topBridge = markNamedPart(makeMesh('rf_top_bridge', topBridgeGeo, matBody));
    topBridge.position.set(0, L.bodyTopY + 0.005 * S, L.bodyZ - 0.008 * S);
    animGroup.add(topBridge);
    topBridgeGeo.dispose();

    const frontPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.90, L.bodyH * 0.86, 0.022 * S, 0.008 * S, 2, 2.5));
    const frontPlate = markNamedPart(makeMesh('rf_front_plate', frontPlateGeo, matCore));
    frontPlate.position.set(0, L.bodyY, L.bodyFrontZ - 0.004 * S);
    animGroup.add(frontPlate);
    frontPlateGeo.dispose();

    const tripodPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.016 * S, 0.052 * S, 0.005 * S, 2, 2.4));
    const tripodPad = makeMesh('rf_tripod_mount_plate', tripodPadGeo, matMetal);
    tripodPad.position.set(0, L.bodyBotY - 0.002 * S, L.bodyZ + L.bodyHalfL * 0.44);
    animGroup.add(tripodPad);
    tripodPadGeo.dispose();

    const boltGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`rf_side_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
            bolt.position.set(sx * (L.coreW * 0.5 + 0.018 * S), L.bodyY + 0.026 * S, L.bodyZ + sz * (L.bodyHalfL * 0.56));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const objBarrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [L.rObj * 1.06, -0.016 * S], [L.rObj * 1.08, 0.018 * S],
        [L.rObj * 0.98, 0.024 * S], [L.rObj * 1.02, L.objBarrelLen - 0.006 * S],
        [L.rObj * 0.96, L.objBarrelLen], [L.rObj * 0.82, L.objBarrelLen],
        [L.rObj * 0.80, L.objBarrelLen - 0.016 * S], [0, L.objBarrelLen - 0.016 * S]
    ], 18, null, 28));
    const objBarrel = markNamedPart(makeMesh('rf_objective_barrel', objBarrelGeo, matCore));
    objBarrel.position.set(L.objX, L.objY, L.bodyFrontZ);
    objBarrel.rotation.x = Math.PI * 0.5;
    animGroup.add(objBarrel);
    objBarrelGeo.dispose();

    const focusRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rObj * 1.14, 0], [L.rObj * 1.18, 0.005 * S],
        [L.rObj * 1.18, 0.022 * S], [L.rObj * 1.14, 0.027 * S], [0, 0.027 * S]
    ], 18, null, 28));
    const focusRing = markNamedPart(makeMesh('rf_focus_collar', focusRingGeo, matBody));
    focusRing.position.set(L.objX, L.objY, L.bodyFrontZ + 0.020 * S);
    focusRing.rotation.x = Math.PI * 0.5;
    animGroup.add(focusRing);
    focusRingGeo.dispose();

    const objGlassGeo = makeLatheProfile([
        [0, 0], [L.rObj * 0.80, 0], [L.rObj * 0.78, 0.006 * S],
        [L.rObj * 0.44, 0.012 * S], [0, 0.014 * S]
    ], 18);
    const objGlass = markNamedPart(makeMesh('rf_objective_lens', objGlassGeo, matGlass, false));
    objGlass.position.set(L.objX, L.objY, L.bodyFrontZ + L.objBarrelLen - 0.015 * S);
    objGlass.rotation.x = Math.PI * 0.5;
    animGroup.add(objGlass);
    objGlassGeo.dispose();

    const lensCapPivot = markNamedPart(mountPivotAtLocal('lens_cap_pivot', animGroup, [
        L.objX, L.objY + L.rObj * 1.06, L.bodyFrontZ + L.objBarrelLen - 0.006 * S
    ], {
        role: 'hinge_cover', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-120, 0] }
    }));
    const lensCapOffset = makeOffsetGroup(lensCapPivot, 'lens_cap_offset', [-1.62, 0, 0]);
    const capHingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.014 * S, 0.016 * S, 0.004 * S, 2, 2.4));
    lensCapOffset.add(makeMesh('rf_cap_hinge_knuckle', capHingeGeo, matMetal));
    capHingeGeo.dispose();

    const capLidGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rObj * 1.06, 0], [L.rObj * 1.06, 0.008 * S],
        [L.rObj * 0.94, 0.013 * S], [0, 0.013 * S]
    ], 16, null, 28));
    const capLid = markNamedPart(makeMesh('rf_objective_lens_cap', capLidGeo, matBody));
    capLid.position.set(0, -L.rObj * 1.06, 0.004 * S);
    capLid.rotation.x = Math.PI * 0.5;
    lensCapOffset.add(capLid);
    capLidGeo.dispose();

    const laserBarrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [L.rLaser * 1.12, -0.016 * S], [L.rLaser * 1.14, 0.014 * S],
        [L.rLaser * 1.02, 0.020 * S], [L.rLaser * 1.02, L.laserBarrelLen],
        [L.rLaser * 0.78, L.laserBarrelLen], [L.rLaser * 0.74, L.laserBarrelLen - 0.022 * S],
        [0, L.laserBarrelLen - 0.022 * S]
    ], 16, null, 28));
    const laserBarrel = markNamedPart(makeMesh('rf_laser_collimator', laserBarrelGeo, matCore));
    laserBarrel.position.set(L.laserX, L.laserY, L.bodyFrontZ);
    laserBarrel.rotation.x = Math.PI * 0.5;
    animGroup.add(laserBarrel);
    laserBarrelGeo.dispose();

    const laserRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rLaser * 1.18, 0], [L.rLaser * 1.18, 0.012 * S], [0, 0.012 * S]
    ], 16, null, 28));
    const laserRing = makeMesh('rf_laser_bezel_ring', laserRingGeo, matBrass);
    laserRing.position.set(L.laserX, L.laserY, L.bodyFrontZ + L.laserBarrelLen - 0.014 * S);
    laserRing.rotation.x = Math.PI * 0.5;
    animGroup.add(laserRing);
    laserRingGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [
        L.laserX, L.laserY, L.bodyFrontZ + L.laserBarrelLen - 0.016 * S
    ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const diodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rLaser * 0.52, 0)));
    corePivot.add(makeMesh('rf_laser_diode_core', diodeGeo, matLaserCore, false));
    diodeGeo.dispose();

    const emitterGlassGeo = makeLatheProfile([
        [0, 0], [L.rLaser * 0.76, 0], [L.rLaser * 0.74, 0.004 * S], [0, 0.008 * S]
    ], 14);
    const emitterGlass = makeMesh('rf_laser_emitter_lens', emitterGlassGeo, matGlass, false);
    emitterGlass.position.set(L.laserX, L.laserY, L.bodyFrontZ + L.laserBarrelLen - 0.008 * S);
    emitterGlass.rotation.x = Math.PI * 0.5;
    animGroup.add(emitterGlass);
    emitterGlassGeo.dispose();

    const eyecupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S], [0.026 * S, -0.014 * S], [0.028 * S, 0.014 * S],
        [0.023 * S, 0.020 * S], [0.030 * S, 0.044 * S], [0.026 * S, 0.048 * S],
        [0.018 * S, 0.044 * S], [0.016 * S, 0.026 * S], [0, 0.026 * S]
    ], 16, null, 28));
    const eyecup = markNamedPart(makeMesh('rf_ocular_eyecup', eyecupGeo, matGrip));
    eyecup.position.set(L.objX, L.objY, L.bodyRearZ);
    eyecup.rotation.x = -Math.PI * 0.5;
    animGroup.add(eyecup);
    eyecupGeo.dispose();

    const diopterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.029 * S, 0], [0.029 * S, 0.014 * S], [0, 0.014 * S]
    ], 16, null, 28));
    const diopter = makeMesh('rf_diopter_ring', diopterGeo, matMetal);
    diopter.position.set(L.objX, L.objY, L.bodyRearZ - 0.006 * S);
    diopter.rotation.x = -Math.PI * 0.5;
    animGroup.add(diopter);
    diopterGeo.dispose();

    const ocularGlassGeo = makeLatheProfile([
        [0, 0], [0.017 * S, 0], [0.016 * S, 0.004 * S], [0, 0.007 * S]
    ], 14);
    const ocularGlass = makeMesh('rf_ocular_lens', ocularGlassGeo, matGlass, false);
    ocularGlass.position.set(L.objX, L.objY, L.bodyRearZ - 0.025 * S);
    ocularGlass.rotation.x = -Math.PI * 0.5;
    animGroup.add(ocularGlass);
    ocularGlassGeo.dispose();

    const hudHousingGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        0.062 * S, 0.052 * S, 0.018 * S, 0.007 * S, 0.006 * S, 0.003 * S, { upAxis: '-z' }
    ));
    const hudHousing = markNamedPart(makeMesh('rf_rear_hud_bezel', hudHousingGeo, matCore));
    hudHousing.position.set(-0.028 * S, L.bodyY + 0.008 * S, L.bodyRearZ - 0.005 * S);
    animGroup.add(hudHousing);
    hudHousingGeo.dispose();

    const hudBackGeo = makeRoundedBox(0.048 * S, 0.038 * S, 0.006 * S, 0.002 * S, 2, 2.4);
    const hudBack = makeMesh('rf_rear_hud_screen_plate', hudBackGeo, matCore);
    hudBack.position.set(-0.028 * S, L.bodyY + 0.008 * S, L.bodyRearZ - 0.009 * S);
    animGroup.add(hudBack);
    hudBackGeo.dispose();
    mountSurfaceDecal('rf_rear_hud_decal', hudBack, screenDecalMat, [0.044 * S, 0.034 * S], {
        face: '-z', surfaceOffset: 0.0035 * S, conformToSurface: 'auto', parent: animGroup
    });

    const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.010 * S, 0.010 * S, 0.003 * S, 2, 2.4));
    for (let i = 0; i < 3; i++) {
        const btn = makeMesh(`rf_rear_btn_${i}`, btnGeo, i === 1 ? matBrass : matGrip);
        btn.position.set(-0.046 * S + i * 0.018 * S, L.bodyY - 0.029 * S, L.bodyRearZ - 0.004 * S);
        animGroup.add(btn);
    }
    btnGeo.dispose();

    const dialPivot = markNamedPart(mountPivotAtLocal('mode_dial_pivot', animGroup, [
        L.objX, L.bodyTopY + 0.014 * S, L.bodyZ - 0.032 * S
    ], {
        role: 'rotary_dial', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));
    const dialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, L.rDial, L.rDial * 0.86, 0.44), 0.016 * S, 0.003 * S, { axis: 'y', bevelSegments: 2 }
    ));
    const dialMesh = makeMesh('rf_mode_dial', dialGeo, matMetal);
    dialMesh.position.set(0, 0.008 * S, 0);
    dialPivot.add(dialMesh);
    dialGeo.dispose();
    mountSurfaceDecal('rf_mode_dial_decal', dialMesh, dialDecalMat, [L.rDial * 1.56, L.rDial * 1.56], {
        face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: dialPivot
    });

    const fireCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.014 * S, 0.038 * S, 0.006 * S, 2, 2.45));
    const fireCollar = makeMesh('rf_fire_button_collar', fireCollarGeo, matCore);
    fireCollar.position.set(L.laserX, L.bodyTopY + 0.015 * S, L.bodyZ + 0.044 * S);
    animGroup.add(fireCollar);
    fireCollarGeo.dispose();

    const fireBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, 0.024 * S, 0.005 * S, 2, 2.4));
    const fireBtn = markNamedPart(makeMesh('rf_fire_button', fireBtnGeo, matBrass));
    fireBtn.position.set(L.laserX, L.bodyTopY + 0.022 * S, L.bodyZ + 0.044 * S);
    animGroup.add(fireBtn);
    fireBtnGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    const statusLed = makeMesh('rf_status_led', ledGeo, matLaserCore, false);
    statusLed.position.set(L.laserX, L.bodyTopY + 0.021 * S, L.bodyZ + 0.016 * S);
    animGroup.add(statusLed);
    ledGeo.dispose();

    const battCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [L.rBattCap, -0.008 * S], [L.rBattCap * 1.06, 0.004 * S],
        [L.rBattCap * 0.96, 0.012 * S], [0, 0.012 * S]
    ], 16, null, 28));
    const battCap = markNamedPart(makeMesh('rf_battery_cap', battCapGeo, matMetal));
    battCap.position.set(L.coreW * 0.5 + 0.016 * S, L.bodyY - 0.004 * S, L.bodyZ - 0.024 * S);
    battCap.rotation.z = -Math.PI * 0.5;
    animGroup.add(battCap);
    battCapGeo.dispose();

    const battSlotGeo = makeRoundedBox(0.006 * S, 0.005 * S, L.rBattCap * 1.35, 0.0015 * S, 2, 2.4);
    const battSlot = makeMesh('rf_battery_cap_slot', battSlotGeo, matCore);
    battSlot.position.set(L.coreW * 0.5 + 0.028 * S, L.bodyY - 0.004 * S, L.bodyZ - 0.024 * S);
    animGroup.add(battSlot);
    battSlotGeo.dispose();

    mountSurfaceDecal('rf_side_stencil_decal', cheekR, sideStencilMat, [L.bodyLen * 0.58, 0.040 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    if (hasTopRail) {
        const railLen = L.bodyLen * 0.58;
        const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.016 * S, railLen, 0.004 * S, 2, 2.5));
        const railBase = markNamedPart(makeMesh('rf_picatinny_rail_base', railBaseGeo, matCore));
        railBase.position.set(0, L.bodyTopY + 0.020 * S, L.bodyZ - 0.004 * S);
        animGroup.add(railBase);
        railBaseGeo.dispose();

        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.009 * S, 0.012 * S, 0.002 * S, 2, 2.4));
        const lugCount = 5;
        for (let i = 0; i < lugCount; i++) {
            const t = lugCount > 1 ? i / (lugCount - 1) : 0.5;
            const lug = makeMesh(`rf_rail_lug_${i}`, lugGeo, matMetal);
            lug.position.set(0, L.bodyTopY + 0.030 * S, L.bodyZ - 0.004 * S + (t - 0.5) * (railLen - 0.026 * S));
            animGroup.add(lug);
        }
        lugGeo.dispose();

        const sensorMastGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.008 * S], [0.009 * S, -0.008 * S], [0.008 * S, 0.022 * S],
            [0.013 * S, 0.026 * S], [0.013 * S, 0.036 * S], [0, 0.036 * S]
        ], 12, null, 28));
        const sensorMast = markNamedPart(makeMesh('rf_wind_sensor_pod', sensorMastGeo, matBrass));
        sensorMast.position.set(L.objX, L.bodyTopY + 0.012 * S, L.bodyZ + L.bodyHalfL * 0.52);
        animGroup.add(sensorMast);
        sensorMastGeo.dispose();

        addSocket('optic_rail', animGroup, [0, L.railTopY, L.bodyZ - 0.004 * S], [0, 0, 0], {
            accepts: ['prop_small', 'vfx_status']
        });
    }

    if (hasWristLanyard) {
        const ringGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 6, 12);
        const lanyardRing = makeMesh('rf_lanyard_ring', ringGeo, matMetal);
        lanyardRing.position.set(0, gripRes.pommelBottomY - 0.008 * S, -0.004 * S);
        animGroup.add(lanyardRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [
            0, gripRes.pommelBottomY - 0.014 * S, -0.004 * S
        ], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('rf_wrist_lanyard', [
            [0, 0, 0], [0.008 * S, -0.062 * S, -0.012 * S], [0.012 * S, -0.132 * S, -0.018 * S]
        ], [0.011 * S, 0.014 * S, 0.009 * S], matStrap, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'strap', aspect: 0.35
        });
        for (const b of lanyard.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [L.laserX, L.laserY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider([chassisCore, cheekL, cheekR, objBarrel, laserBarrel], {
        name: 'col_rf_chassis', type: 'box', parentNode: animGroup, layer: 'equipment'
    });
    addAutoCollider(gripRes.group, {
        name: 'col_rf_grip', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}