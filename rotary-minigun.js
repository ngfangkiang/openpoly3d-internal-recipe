// Asset: rotary_minigun | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Z Muzzle)
// Features: 4-8 Spin Barrels, Recoil Slide, Chainsaw Offhand Handle, Ammo Drum & Plasma Core

export const meta = {
    id: 'rotary_minigun',
    name: 'Vulcan Rotary Minigun',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed', 'rotary_barrel', 'energy_core'],
    sceneTags: ['weapon', 'minigun', 'gatling', 'rotary', 'scifi', 'heavy', 'firearm', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.54, min: 0.38, max: 0.70, step: 0.08 },
        barrelCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasAmmoDrum: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vulcan Mk-VI', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.54, barrelCount: 6, hasAmmoDrum: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Quad-Gun', values: { rarity: 'rare', accentColor: '', barrelLength: 0.38, barrelCount: 4, hasAmmoDrum: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Octo-Gatling', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.70, barrelCount: 8, hasAmmoDrum: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Plasma Overcharge', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.54, barrelCount: 6, hasAmmoDrum: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Stripped Assault', values: { rarity: 'epic', accentColor: '#FF9E2C', barrelLength: 0.46, barrelCount: 6, hasAmmoDrum: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['heavy_power_armor_trooper', 'tactical_ammo_backpack', 'rotary_tracer_belt', 'muzzle_blast_cone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeTaperedTube, makeStrutBetween, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.38, 0.70, 0.54);
    const rawCount = clampInt(options.barrelCount, 4, 8, 6);
    const barrelCount = rawCount <= 4 ? 4 : rawCount >= 8 ? 8 : 6;
    const hasAmmoDrum = options.hasAmmoDrum !== undefined ? Boolean(options.hasAmmoDrum) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, barrelCount, hasAmmoDrum, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { body: '#525C68', barrel: '#A6B2C0', brass: '#9AA4B2', core: '#2E343E', drum: '#3F4B56', grip: '#252930', glow: '#2F81F7' },
        epic: { body: '#463F58', barrel: '#B2BCD0', brass: '#C49A48', core: '#232632', drum: '#353146', grip: '#22222B', glow: '#A371F7' },
        legendary: { body: '#48525E', barrel: '#B8C4D0', brass: '#D4A24C', core: '#2A3038', drum: '#3B4F43', grip: '#24282E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const recStartZ = -0.075 * S;
    const recLen = 0.365 * S;
    const barrelStartZ = recStartZ + recLen - 0.01 * S;
    const bLen = barrelLength * S;

    const L = strictLayout({
        S,
        gripLen: 0.165 * S,
        rGrip: 0.023 * S,
        barrelY: 0.125 * S,
        recW: 0.178 * S,
        recH: 0.162 * S,
        recLen,
        recStartZ,
        recCenterZ: recStartZ + recLen * 0.5,
        motorLen: 0.145 * S,
        rMotor: 0.068 * S,
        barrelStartZ,
        barrelLen: bLen,
        muzzleZ: barrelStartZ + bLen + 0.018 * S,
        barrelCount,
        rCluster: (barrelCount === 8 ? 0.052 : barrelCount === 4 ? 0.040 : 0.046) * S,
        rBarrel: (barrelCount === 8 ? 0.0125 : barrelCount === 4 ? 0.0165 : 0.0145) * S,
        rClamp: (barrelCount === 8 ? 0.072 : barrelCount === 4 ? 0.062 : 0.066) * S,
        handleY: 0.292 * S,
        handleZ: 0.145 * S,
        railTopY: 0.228 * S,
        railZ: 0.02 * S,
        recoilStroke: 0.044 * S,
        drumY: -0.025 * S,
        drumZ: 0.155 * S,
        rDrum: 0.086 * S,
        drumLen: 0.215 * S,
        hasAmmoDrum
    });

    const matBody = makeMat('mat_mg_body', 'primary_surface', { color: pal.body, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, microKind: 'panel_lines' });
    const matBarrel = makeMat('mat_mg_barrel', 'metal_hardware', { color: pal.barrel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_mg_brass', 'secondary_trim', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_mg_core', 'metal_hardware', { color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80 });
    const matDrum = makeMat('mat_mg_drum', 'primary_surface', { color: pal.drum, roughness: 0.52, metalness: 0.18, microKind: 'rubber' });
    const matGrip = makeMat('mat_mg_grip', 'secondary_trim', { color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip' });
    const matGem = makeMat('mat_mg_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mg_body) matByName.mat_mg_body.color.set(p.body);
        if (matByName.mat_mg_barrel) matByName.mat_mg_barrel.color.set(p.barrel);
        if (matByName.mat_mg_brass) matByName.mat_mg_brass.color.set(p.brass);
        if (matByName.mat_mg_drum) matByName.mat_mg_drum.color.set(p.drum);
        if (matByName.mat_mg_gem) {
            matByName.mat_mg_gem.color.set(g);
            setDayEmissive(matByName.mat_mg_gem, g, 0.38);
            setNightEmissive(matByName.mat_mg_gem, g, 1.55);
        }
    });

    // 1. Rear Ergonomic Grip centered at [0, 0, 0] + Trigger Guard
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'minigun_rear_grip'
    });
    gripRes.group.position.set(0, 0, 0);
    animGroup.add(markNamedPart(gripRes.group));

    const gripBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.055 * S, 0.088 * S, 0.012 * S, 2, 2.5));
    const gripBridge = makeMesh('grip_receiver_bridge', gripBridgeGeo, matCore);
    gripBridge.position.set(0, 0.062 * S, 0.008 * S);
    animGroup.add(gripBridge);
    gripBridgeGeo.dispose();

    const guardPts = [
        [0.01 * S, -0.025 * S], [0.062 * S, -0.022 * S], [0.072 * S, 0.048 * S],
        [0.056 * S, 0.052 * S], [0.048 * S, -0.006 * S], [0.01 * S, -0.008 * S]
    ];
    const trigGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.022 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }));
    const trigGuard = makeMesh('minigun_trigger_guard', trigGuardGeo, matCore);
    trigGuard.position.set(0, 0.018 * S, 0);
    animGroup.add(trigGuard);
    trigGuardGeo.dispose();

    const triggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.036 * S, 0.018 * S, 0.004 * S, 2, 2.4));
    const triggerMesh = makeMesh('minigun_trigger', triggerGeo, matBrass);
    triggerMesh.position.set(0, 0.030 * S, 0.032 * S);
    triggerMesh.rotation.x = 0.28;
    animGroup.add(triggerMesh);
    triggerGeo.dispose();

    // 2. Main Chamfered Receiver Housing & Layered Armor Plates
    const recGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH, L.recLen, 0.022 * S, 2, 2.55));
    const receiver = markNamedPart(makeMesh('minigun_receiver', recGeo, matBody));
    receiver.position.set(0, L.barrelY, L.recCenterZ);
    animGroup.add(receiver);
    recGeo.dispose();

    const cowlGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.84, 0.044 * S, L.recLen * 0.86, 0.012 * S, 2, 2.5));
    const upperCowl = markNamedPart(makeMesh('receiver_upper_cowl', cowlGeo, matCore));
    upperCowl.position.set(0, L.barrelY + L.recH * 0.5 + 0.010 * S, L.recCenterZ + 0.008 * S);
    animGroup.add(upperCowl);
    cowlGeo.dispose();

    const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.78, 0.038 * S, L.recLen * 0.80, 0.010 * S, 2, 2.5));
    const lowerSkirt = makeMesh('receiver_lower_skirt', skirtGeo, matCore);
    lowerSkirt.position.set(0, L.barrelY - L.recH * 0.5 - 0.006 * S, L.recCenterZ + 0.012 * S);
    animGroup.add(lowerSkirt);
    skirtGeo.dispose();

    const noseCollarPts = [
        [0, -0.02 * S], [L.rClamp * 1.12, -0.02 * S], [L.rClamp * 1.15, 0.012 * S],
        [L.rClamp * 1.02, 0.036 * S], [0, 0.036 * S]
    ];
    const noseCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile(noseCollarPts, lodSeg(18, 12)));
    const noseCollar = markNamedPart(makeMesh('receiver_nose_collar', noseCollarGeo, matBrass));
    noseCollar.rotation.x = Math.PI * 0.5;
    noseCollar.position.set(0, L.barrelY, L.barrelStartZ - 0.008 * S);
    animGroup.add(noseCollar);
    noseCollarGeo.dispose();

    // Forward side recessed cooling vents (+X / -X) proud of receiver flanks
    const ventDepth = 0.022 * S;
    for (const sx of [-1, 1]) {
        const ventGeo = makeRecessedPanel(ventDepth, 0.072 * S, 0.125 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const ventMesh = makeMesh(`receiver_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matCore);
        ventMesh.position.set(sx * (L.recW * 0.5 + ventDepth * 0.5 - 0.004 * S), L.barrelY + 0.004 * S, L.recCenterZ + 0.088 * S);
        animGroup.add(ventMesh);
        ventGeo.dispose();
    }

    // Dedicated smooth +X rear-side armor plate for unobstructed holographic ammo decal
    const plateW = 0.014 * S;
    const decalPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, 0.086 * S, 0.145 * S, 0.004 * S, 2, 2.4));
    const decalPlate = markNamedPart(makeMesh('receiver_ammo_plate_l', decalPlateGeo, matCore));
    decalPlate.position.set(L.recW * 0.5 + plateW * 0.5 - 0.004 * S, L.barrelY + 0.010 * S, L.recCenterZ - 0.072 * S);
    animGroup.add(decalPlate);
    decalPlateGeo.dispose();

    const ammoDecalMat = makeCanvasDecal('mat_mg_ammo_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 92px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('999', 36, h * 0.44, 240);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('VULCAN MK-VI', 36, h * 0.80, 320);
        for (let i = 0; i < 6; i++) {
            ctx2d.fillStyle = i < 5 ? glowHex : '#3A4452';
            ctx2d.fillRect(320 + i * 26, 48, 18, 106);
        }
    }, {
        width: 512, height: 256, roughness: 0.22, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('receiver_ammo_hud_decal', decalPlate, ammoDecalMat, [0.122 * S, 0.062 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Chunky domed rivets on receiver corners
    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const riv = makeMesh(`rec_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.recW * 0.502), L.barrelY + sy * 0.058 * S, L.recCenterZ + 0.155 * S);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 3. Rear Electric Drive Motor Housing (stock.z < 0) + Back-3/4 Cooling Fins & Dial Decal
    const motorProfile = [
        [0, -L.motorLen],
        [L.rMotor * 0.82, -L.motorLen],
        [L.rMotor * 0.96, -L.motorLen + 0.018 * S],
        [L.rMotor, -L.motorLen + 0.036 * S],
        [L.rMotor * 1.04, -0.025 * S],
        [L.rMotor * 0.98, 0.02 * S],
        [0, 0.02 * S]
    ];
    const motorGeo = bakeConvexEdgeHighlight(makeLatheProfile(motorProfile, lodSeg(18, 12)));
    const motorMesh = markNamedPart(makeMesh('minigun_drive_motor', motorGeo, matCore));
    motorMesh.rotation.x = Math.PI * 0.5;
    motorMesh.position.set(0, L.barrelY + 0.008 * S, L.recStartZ + 0.01 * S);
    animGroup.add(motorMesh);
    motorGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.034 * S, L.motorLen * 0.72, 0.004 * S, 2, 2.4));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const fin = makeMesh(`motor_cooling_fin_${i + 1}`, finGeo, matBrass);
        const rFin = L.rMotor * 0.98;
        fin.position.set(Math.cos(ang) * rFin, L.barrelY + 0.008 * S + Math.sin(ang) * rFin, L.recStartZ - L.motorLen * 0.44);
        fin.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(fin);
    }
    finGeo.dispose();

    const dialMat = makeCanvasDecal('mat_mg_rear_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#1E242D';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.30, Math.PI * 0.75, Math.PI * 2.15);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('RPM', cx, cy - 12, 120);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('4000', cx, cy + 32, 120);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.22 });
    const dialDiam = L.rMotor * 1.42;
    mountSurfaceDecal('motor_rear_gauge_decal', motorMesh, dialMat, [dialDiam, dialDiam], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 4. Reciprocating Top Breech Slide (prismatic_slide along -Z ONLY)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY + L.recH * 0.5 + 0.022 * S, L.recCenterZ - 0.02 * S], {
        role: 'recoil_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));
    const recoilOffset = makeOffsetGroup(recoilPivot, 'recoil_slide_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });
    const slideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.032 * S, 0.135 * S, 0.008 * S, 2, 2.5));
    const slideMesh = makeMesh('recoil_breech_bolt', slideGeo, matBarrel);
    slideMesh.position.set(0, 0.004 * S, 0);
    recoilOffset.add(slideMesh);
    slideGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.018 * S, 0.115 * S, 0.004 * S, 2, 2.4));
    const opticRailMesh = markNamedPart(makeMesh('receiver_optic_rail', railGeo, matCore));
    opticRailMesh.position.set(0, L.railTopY - 0.009 * S, L.railZ);
    animGroup.add(opticRailMesh);
    railGeo.dispose();

    // 5. Top Chainsaw Carry / Offhand Handle (grip_offhand)
    const stRear = makeStrutBetween('handle_stanchion_rear', [0, L.barrelY + L.recH * 0.5, L.handleZ - 0.085 * S], [0, L.handleY, L.handleZ - 0.072 * S], [0.015 * S, 0.013 * S], matCore, { embed: 0.016 * S, parent: animGroup });
    const stFront = makeStrutBetween('handle_stanchion_front', [0, L.barrelY + L.recH * 0.5, L.handleZ + 0.085 * S], [0, L.handleY, L.handleZ + 0.072 * S], [0.015 * S, 0.013 * S], matCore, { embed: 0.016 * S, parent: animGroup });
    markNamedPart(stRear);
    markNamedPart(stFront);

    const handleBarProfile = [
        [0, -0.095 * S], [0.018 * S, -0.095 * S], [0.022 * S, -0.075 * S],
        [0.020 * S, 0], [0.022 * S, 0.075 * S], [0.018 * S, 0.095 * S], [0, 0.095 * S]
    ];
    const handleBarGeo = bakeConvexEdgeHighlight(makeLatheProfile(handleBarProfile, lodSeg(14, 10)));
    const handleBar = markNamedPart(makeMesh('offhand_chainsaw_bar', handleBarGeo, matGrip));
    handleBar.rotation.x = Math.PI * 0.5;
    handleBar.position.set(0, L.handleY, L.handleZ);
    animGroup.add(handleBar);
    handleBarGeo.dispose();

    // 6. Energy Core Housing + Rotating Plasma Core (core_pivot)
    const coreCradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.082 * S, 0.010 * S, 2, 2.5));
    const coreCradle = makeMesh('energy_core_housing', coreCradleGeo, matBrass);
    coreCradle.position.set(-L.recW * 0.5 - 0.012 * S, L.barrelY + 0.018 * S, L.recCenterZ - 0.068 * S);
    animGroup.add(coreCradle);
    coreCradleGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [-L.recW * 0.5 - 0.028 * S, L.barrelY + 0.018 * S, L.recCenterZ - 0.068 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    corePivot.add(makeMesh('minigun_plasma_core', gemGeo, matGem, false));
    gemGeo.dispose();

    // 7. Rotating Multi-Barrel Cluster (barrel_rotor_pivot, centered on Z bore axis)
    const barrelRotorPivot = markNamedPart(mountPivotAtLocal('barrel_rotor_pivot', animGroup, [0, L.barrelY, L.barrelStartZ], {
        role: 'rotary_barrel', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 45, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubProfile = [
        [0, -0.025 * S], [L.rClamp * 0.92, -0.025 * S], [L.rClamp * 0.96, 0.022 * S],
        [L.rClamp * 0.86, 0.036 * S], [0, 0.036 * S]
    ];
    const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile(hubProfile, lodSeg(16, 12)));
    const rotorHub = makeMesh('barrel_rotor_hub', hubGeo, matCore);
    rotorHub.rotation.x = Math.PI * 0.5;
    barrelRotorPivot.add(rotorHub);
    hubGeo.dispose();

    const singleBarrelProfile = [
        [0, -0.02 * S],
        [L.rBarrel * 1.12, -0.02 * S],
        [L.rBarrel * 1.12, 0.06 * S],
        [L.rBarrel, 0.075 * S],
        [L.rBarrel, L.barrelLen - 0.028 * S],
        [L.rBarrel * 1.16, L.barrelLen - 0.020 * S],
        [L.rBarrel * 1.16, L.barrelLen],
        [0, L.barrelLen]
    ];
    const singleBarrelGeo = bakeConvexEdgeHighlight(makeLatheProfile(singleBarrelProfile, lodSeg(10, 8)));
    for (let i = 0; i < L.barrelCount; i++) {
        const ang = (i / L.barrelCount) * Math.PI * 2;
        const bMesh = makeMesh(`rotary_barrel_${i + 1}`, singleBarrelGeo, matBarrel);
        bMesh.rotation.x = Math.PI * 0.5;
        bMesh.position.set(Math.cos(ang) * L.rCluster, Math.sin(ang) * L.rCluster, 0);
        barrelRotorPivot.add(bMesh);
    }
    singleBarrelGeo.dispose();

    const clampProfile = [
        [0, -0.016 * S], [L.rClamp, -0.016 * S], [L.rClamp * 1.04, -0.008 * S],
        [L.rClamp * 1.04, 0.008 * S], [L.rClamp, 0.016 * S], [0, 0.016 * S]
    ];
    const clampGeo = bakeConvexEdgeHighlight(makeLatheProfile(clampProfile, lodSeg(18, 12)));
    const clampMid = markNamedPart(makeMesh('barrel_clamp_mid', clampGeo, matBrass));
    clampMid.rotation.x = Math.PI * 0.5;
    clampMid.position.set(0, 0, L.barrelLen * 0.44);
    barrelRotorPivot.add(clampMid);

    const clampFront = markNamedPart(makeMesh('barrel_clamp_muzzle', clampGeo, matCore));
    clampFront.rotation.x = Math.PI * 0.5;
    clampFront.position.set(0, 0, L.barrelLen * 0.88);
    barrelRotorPivot.add(clampFront);
    clampGeo.dispose();

    // Central barrel spindle rod connecting hub through both clamps
    const spindleProfile = [[0, 0], [0.014 * S, 0], [0.014 * S, L.barrelLen * 0.90], [0, L.barrelLen * 0.90]];
    const spindleGeo = bakeConvexEdgeHighlight(makeLatheProfile(spindleProfile, lodSeg(10, 8)));
    const spindleMesh = makeMesh('barrel_center_spindle', spindleGeo, matCore);
    spindleMesh.rotation.x = Math.PI * 0.5;
    barrelRotorPivot.add(spindleMesh);
    spindleGeo.dispose();

    // Glowing heat-band ring embedded on mid-clamp when energy core enabled
    if (roleProfile.enableEnergyCore || nightMode) {
        const glowBandGeo = new THREE.TorusGeometry(L.rClamp * 1.01, 0.0045 * S, 6, lodSeg(18, 12));
        const glowBand = makeMesh('barrel_clamp_glow_ring', glowBandGeo, matGem, false);
        glowBand.position.set(0, 0, L.barrelLen * 0.44);
        barrelRotorPivot.add(glowBand);
        glowBandGeo.dispose();
    }

    // 8. Optional Underslung Rotary Ammo Drum & Asymmetric Brass Feed Chute
    if (L.hasAmmoDrum) {
        const halfD = L.drumLen * 0.5;
        const drumProfile = [
            [0, -halfD], [L.rDrum * 0.86, -halfD], [L.rDrum, -halfD + 0.018 * S],
            [L.rDrum, halfD - 0.018 * S], [L.rDrum * 0.86, halfD], [0, halfD]
        ];
        const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile(drumProfile, lodSeg(18, 12)));
        const drumMesh = markNamedPart(makeMesh('minigun_ammo_drum', drumGeo, matDrum));
        drumMesh.rotation.x = Math.PI * 0.5;
        drumMesh.position.set(0, L.drumY, L.drumZ);
        animGroup.add(drumMesh);
        drumGeo.dispose();

        const bandProfile = [
            [0, -0.012 * S], [L.rDrum * 1.05, -0.012 * S], [L.rDrum * 1.05, 0.012 * S], [0, 0.012 * S]
        ];
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile(bandProfile, lodSeg(18, 12)));
        for (const sz of [-1, 1]) {
            const band = makeMesh(`ammo_drum_band_${sz > 0 ? 'f' : 'r'}`, bandGeo, matBrass);
            band.rotation.x = Math.PI * 0.5;
            band.position.set(0, L.drumY, L.drumZ + sz * (halfD * 0.62));
            animGroup.add(band);

            makeStrutBetween(`drum_cradle_${sz > 0 ? 'f' : 'r'}`, [0, L.drumY + L.rDrum * 0.72, L.drumZ + sz * 0.062 * S], [0, L.barrelY - L.recH * 0.42, L.drumZ + sz * 0.062 * S], [0.022 * S, 0.022 * S], matCore, { embed: 0.016 * S, parent: animGroup });
        }
        bandGeo.dispose();

        // Curved asymmetric right-side (-X) ammo feed chute
        const chutePts = [
            [-L.rDrum * 0.78, L.drumY + 0.015 * S, L.drumZ + 0.015 * S],
            [-L.rDrum * 1.18, L.drumY + 0.068 * S, L.drumZ + 0.018 * S],
            [-L.recW * 0.56, L.barrelY - 0.028 * S, L.drumZ + 0.015 * S],
            [-L.recW * 0.42, L.barrelY - 0.008 * S, L.drumZ + 0.012 * S]
        ];
        const chuteGeo = bakeConvexEdgeHighlight(makeTaperedTube(chutePts, [0.024 * S, 0.024 * S, 0.022 * S, 0.020 * S], lodSeg(12, 8), 6, {
            profile: 'rect', aspect: 0.55, normalHint: [0, 0, 1]
        }));
        const chuteMesh = markNamedPart(makeMesh('ammo_feed_chute_r', chuteGeo, matCore));
        animGroup.add(chuteMesh);
        chuteGeo.dispose();

        const roundProfile = [[0, -0.022 * S], [0.0065 * S, -0.022 * S], [0.0065 * S, 0.012 * S], [0.003 * S, 0.024 * S], [0, 0.026 * S]];
        const roundGeo = bakeConvexEdgeHighlight(makeLatheProfile(roundProfile, 8));
        for (let i = 0; i < 4; i++) {
            const t = (i + 0.5) / 4;
            const px = -L.rDrum * 1.16 + t * 0.018 * S;
            const py = L.drumY + 0.035 * S + t * 0.082 * S;
            const bullet = makeMesh(`ammo_belt_round_${i + 1}`, roundGeo, matBrass);
            bullet.rotation.x = Math.PI * 0.5;
            bullet.position.set(px, py, L.drumZ + 0.016 * S);
            animGroup.add(bullet);
        }
        roundGeo.dispose();
    }

    // 9. Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.handleY, L.handleZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railTopY, L.railZ], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_minigun_body', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(barrelRotorPivot, { name: 'col_minigun_barrels', type: 'capsule', axis: 'z', parentNode: barrelRotorPivot, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}