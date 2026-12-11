// Asset: anti_tank_launcher | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Z muzzle)
// Blueprint: Chunky vinyl-chibi recoilless anti-tank launcher with prismatic recoil sleeve, optic pod & ignition core

export const meta = {
    id: 'anti_tank_launcher',
    name: 'Stylized Anti-Tank Launcher',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'recoil_slide', 'energy_core'],
    sceneTags: ['weapon', 'launcher', 'anti_tank', 'rocket', 'tactical', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 1.04, min: 0.88, max: 1.24, step: 0.06 },
        tubeRadius: { type: 'number', group: 'proportion', default: 0.078, min: 0.068, max: 0.092, step: 0.004 },
        hasOpticPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard AT-04', values: { rarity: 'legendary', accentColor: '', barrelLength: 1.04, tubeRadius: 0.078, hasOpticPod: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Field Carbine Tube', values: { rarity: 'rare', accentColor: '', barrelLength: 0.88, tubeRadius: 0.068, hasOpticPod: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Siege Heavy Bazooka', values: { rarity: 'legendary', accentColor: '', barrelLength: 1.24, tubeRadius: 0.092, hasOpticPod: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night-Ops Thermal', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 1.08, tubeRadius: 0.080, hasOpticPod: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bunker Buster Stub', values: { rarity: 'epic', accentColor: '#FF9E2C', barrelLength: 0.96, tubeRadius: 0.088, hasOpticPod: false, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['guided_heat_rocket', 'tactical_ammo_crate', 'scifi_trooper_hero', 'armored_scout_jeep'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeStrutBetween, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.88, 1.24, 1.04);
    const tubeRadius = clamp(options.tubeRadius, 0.068, 0.092, 0.078);
    const hasOpticPod = options.hasOpticPod !== undefined ? Boolean(options.hasOpticPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, tubeRadius, hasOpticPod, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { body: '#4A6B4E', metal: '#98A4B2', trim: '#525964', core: '#2E343D', grip: '#3A322C', glow: '#2F81F7' },
        epic: { body: '#3B4252', metal: '#A8B6C6', trim: '#6B5B8C', core: '#22262E', grip: '#2C2830', glow: '#00E5FF' },
        legendary: { body: '#3E6B4F', metal: '#B8C4D0', trim: '#D4A24C', core: '#2C313A', grip: '#4A3628', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tubeLen = barrelLength * S;
    const rTube = tubeRadius * S;
    const zRear = -0.46 * tubeLen;
    const zFront = 0.54 * tubeLen;

    const L = strictLayout({
        S,
        tubeLen,
        rTube,
        tubeY: 0.155 * S,
        zRear,
        zFront,
        rRearBell: rTube * 1.48,
        rMuzzleBell: rTube * 1.38,
        rGrip: 0.025 * S,
        gripLen: 0.175 * S,
        offhandZ: 0.24 * S,
        recoilStroke: 0.075 * S,
        receiverW: rTube * 2.48,
        receiverH: rTube * 1.72,
        receiverD: 0.34 * S,
        rOptic: 0.038 * S,
        hasOpticPod
    });

    const matBody = makeMat('mat_wpn_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.14,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matMetal = makeMat('mat_wpn_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_wpn_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_wpn_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.20,
        transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_wpn_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_body) matByName.mat_wpn_body.color.set(p.body);
        if (matByName.mat_wpn_metal) matByName.mat_wpn_metal.color.set(p.metal);
        if (matByName.mat_wpn_trim) matByName.mat_wpn_trim.color.set(p.trim);
        if (matByName.mat_wpn_core) matByName.mat_wpn_core.color.set(p.core);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_glow) {
            matByName.mat_wpn_glow.color.set(g);
            setDayEmissive(matByName.mat_wpn_glow, g, 0.35);
            setNightEmissive(matByName.mat_wpn_glow, g, 1.45);
        }
    });

    // 1. Primary Pistol Grip (strictly centered at [0, 0, 0]) & Trigger Guard
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matGlow }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'launcher_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const gripBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.072 * S, 0.13 * S, 0.012 * S, 2, 2.45));
    const gripBridge = markNamedPart(makeMesh('grip_receiver_bridge', gripBridgeGeo, matCore));
    gripBridge.position.set(0, 0.088 * S, 0.025 * S);
    animGroup.add(gripBridge);
    gripBridgeGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.015 * S, 0.055 * S], [0.095 * S, 0.055 * S], [0.105 * S, -0.012 * S],
        [0.012 * S, -0.024 * S], [0.012 * S, -0.008 * S], [0.085 * S, 0.002 * S],
        [0.078 * S, 0.038 * S], [-0.015 * S, 0.038 * S]
    ], 0.024 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
    const triggerGuard = makeMesh('launcher_trigger_guard', guardGeo, matCore);
    triggerGuard.position.set(0, 0.012 * S, 0.01 * S);
    animGroup.add(triggerGuard);
    guardGeo.dispose();

    const triggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.038 * S, 0.018 * S, 0.004 * S, 2, 2.4));
    const trigger = makeMesh('launcher_trigger', triggerGeo, matTrim);
    trigger.position.set(0, 0.032 * S, 0.052 * S);
    trigger.rotation.x = 0.25;
    animGroup.add(trigger);
    triggerGeo.dispose();

    // 2. Forward Offhand Grip & Under-Rail
    const underRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.036 * S, 0.34 * S, 0.008 * S, 2, 2.5));
    const underRail = markNamedPart(makeMesh('launcher_under_rail', underRailGeo, matCore));
    underRail.position.set(0, L.tubeY - L.rTube - 0.012 * S, 0.15 * S);
    animGroup.add(underRail);
    underRailGeo.dispose();

    const offhandGeo = makeLatheProfile([
        [0, -0.068 * S], [0.020 * S, -0.068 * S], [0.026 * S, -0.056 * S],
        [0.022 * S, -0.020 * S], [0.025 * S, 0.018 * S], [0.022 * S, 0.054 * S],
        [0.030 * S, 0.064 * S], [0, 0.064 * S]
    ], 14);
    const offhandGrip = markNamedPart(makeMesh('launcher_offhand_grip', offhandGeo, matGrip));
    offhandGrip.position.set(0, -0.008 * S, L.offhandZ);
    animGroup.add(offhandGrip);
    offhandGeo.dispose();

    const offhandCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.032 * S, 0.066 * S, 0.008 * S, 2, 2.5));
    const offhandCollar = makeMesh('offhand_grip_collar', offhandCollarGeo, matTrim);
    offhandCollar.position.set(0, 0.056 * S, L.offhandZ);
    animGroup.add(offhandCollar);
    offhandCollarGeo.dispose();

    // 3. Ergonomic Shoulder Rest Saddle (-Z behind grip)
    const restGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.085 * S, 0.048 * S], [0.085 * S, 0.048 * S], [0.072 * S, -0.028 * S],
        [0.028 * S, -0.046 * S], [-0.032 * S, -0.046 * S], [-0.076 * S, -0.024 * S]
    ], 0.095 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.10);
    const shoulderRest = markNamedPart(makeMesh('launcher_shoulder_rest', restGeo, matGrip));
    shoulderRest.position.set(0, L.tubeY - L.rTube - 0.026 * S, -0.175 * S);
    animGroup.add(shoulderRest);
    restGeo.dispose();

    // 4. Outer Armored Launch Tube & Flared Rear Venturi Exhaust (-Z)
    const rearStart = L.zRear;
    const midEnd = L.zFront - 0.18 * S;
    const outerTubeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, rearStart + 0.04 * S],
        [L.rTube * 0.72, rearStart + 0.04 * S],
        [L.rTube * 0.86, rearStart + 0.01 * S],
        [L.rRearBell * 0.92, rearStart],
        [L.rRearBell, rearStart + 0.018 * S],
        [L.rRearBell * 0.96, rearStart + 0.055 * S],
        [L.rTube * 1.04, rearStart + 0.12 * S],
        [L.rTube * 0.98, rearStart + 0.16 * S],
        [L.rTube * 1.02, midEnd - 0.03 * S],
        [L.rTube * 1.12, midEnd - 0.01 * S],
        [L.rTube * 1.12, midEnd],
        [0, midEnd]
    ], 22), 0.10);
    const outerTube = markNamedPart(makeMesh('launcher_outer_tube', outerTubeGeo, matBody));
    outerTube.position.set(0, L.tubeY, 0);
    outerTube.rotation.x = Math.PI * 0.5;
    animGroup.add(outerTube);
    outerTubeGeo.dispose();

    const venturiRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.028 * S], [L.rTube * 0.74, -0.028 * S], [L.rTube * 0.90, -0.008 * S],
        [L.rRearBell * 1.03, 0], [L.rRearBell * 1.06, 0.026 * S],
        [L.rRearBell * 0.96, 0.058 * S], [0, 0.058 * S]
    ], 22), 0.14);
    const venturiRim = markNamedPart(makeMesh('launcher_rear_venturi', venturiRimGeo, matCore));
    venturiRim.position.set(0, L.tubeY, rearStart - 0.006 * S);
    venturiRim.rotation.x = Math.PI * 0.5;
    animGroup.add(venturiRim);
    venturiRimGeo.dispose();

    // 5. Chunky Mid-Receiver Armor Housing + Side Recessed Heat Vents + Decals
    const receiverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW, L.receiverH, L.receiverD, 0.022 * S, 2, 2.55), 0.12);
    const receiver = markNamedPart(makeMesh('launcher_receiver_housing', receiverGeo, matBody));
    receiver.position.set(0, L.tubeY - 0.008 * S, 0.04 * S);
    animGroup.add(receiver);
    receiverGeo.dispose();

    for (const sx of [-1, 1]) {
        const ventGeo = makeRecessedPanel(0.026 * S, 0.068 * S, 0.19 * S, 0.012 * S, 0.014 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const vent = makeMesh(`receiver_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matCore);
        vent.position.set(sx * (L.receiverW * 0.5 + 0.002 * S), L.tubeY - 0.012 * S, 0.04 * S);
        animGroup.add(vent);
        ventGeo.dispose();
    }

    const stencilMat = makeCanvasDecal('mat_wpn_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242933';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.trim;
        for (let i = 0; i < 4; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(18 + i * 38, h - 14);
            ctx2d.lineTo(44 + i * 38, h - 14);
            ctx2d.lineTo(64 + i * 38, h - 54);
            ctx2d.lineTo(38 + i * 38, h - 54);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 96px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AT-04', w * 0.62, h * 0.42, w * 0.64);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('receiver_stencil_r', receiver, stencilMat, [0.145 * S, 0.072 * S], {
        face: '-x', offsetUV: [0, 0.022 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Reinforcing Structural Collar Bands & Domed Rivets
    const collarZs = [rearStart + 0.16 * S, -0.14 * S, 0.24 * S];
    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const [idx, cz] of collarZs.entries()) {
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.024 * S], [L.rTube * 1.18, -0.024 * S], [L.rTube * 1.24, -0.014 * S],
            [L.rTube * 1.24, 0.014 * S], [L.rTube * 1.18, 0.024 * S], [0, 0.024 * S]
        ], 20), 0.14);
        const band = makeMesh(`tube_collar_${idx + 1}`, bandGeo, matTrim);
        band.position.set(0, L.tubeY, cz);
        band.rotation.x = Math.PI * 0.5;
        animGroup.add(band);
        bandGeo.dispose();

        for (let r = 0; r < 4; r++) {
            const ang = (r * Math.PI * 0.5) + Math.PI * 0.25;
            const riv = makeMesh(`collar_${idx + 1}_rivet_${r}`, rivetGeo, matMetal);
            riv.position.set(Math.cos(ang) * L.rTube * 1.22, L.tubeY + Math.sin(ang) * L.rTube * 1.22, cz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 6. Top Sculpted Carry Handle & Optic Rail Bridge
    const handleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.17 * S, 0], [0.17 * S, 0], [0.14 * S, 0.068 * S], [-0.14 * S, 0.068 * S],
        [-0.11 * S, 0.044 * S], [0.11 * S, 0.044 * S], [0.125 * S, 0.018 * S], [-0.125 * S, 0.018 * S]
    ], 0.046 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.12);
    const carryHandle = markNamedPart(makeMesh('launcher_carry_handle', handleGeo, matCore));
    carryHandle.position.set(0, L.tubeY + L.rTube + 0.006 * S, 0.04 * S);
    animGroup.add(carryHandle);
    handleGeo.dispose();

    const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.020 * S, 0.28 * S, 0.004 * S, 2, 2.5));
    const topRail = makeMesh('launcher_top_rail', topRailGeo, matMetal);
    topRail.position.set(0, L.tubeY + L.rTube + 0.076 * S, 0.04 * S);
    animGroup.add(topRail);
    topRailGeo.dispose();

    // 7. Prismatic Recoil Slide Assembly (-Z backward stroke, zero-obstruction +Z bore)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.tubeY, 0], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));
    const recoilOffset = makeOffsetGroup(recoilPivot, 'recoil_slide_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const innerBarrelStart = midEnd - 0.06 * S;
    const muzzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, innerBarrelStart],
        [L.rTube * 0.94, innerBarrelStart],
        [L.rTube * 0.94, L.zFront - 0.065 * S],
        [L.rMuzzleBell * 0.98, L.zFront - 0.052 * S],
        [L.rMuzzleBell, L.zFront - 0.022 * S],
        [L.rMuzzleBell * 0.94, L.zFront],
        [L.rTube * 0.72, L.zFront],
        [L.rTube * 0.66, L.zFront - 0.055 * S],
        [0, L.zFront - 0.055 * S]
    ], 24), 0.14);
    const muzzleSleeve = markNamedPart(makeMesh('launcher_recoil_muzzle', muzzleGeo, matMetal));
    muzzleSleeve.rotation.x = Math.PI * 0.5;
    recoilOffset.add(muzzleSleeve);
    muzzleGeo.dispose();

    const crownRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [L.rMuzzleBell * 1.05, -0.016 * S], [L.rMuzzleBell * 1.08, 0],
        [L.rMuzzleBell * 1.04, 0.016 * S], [0, 0.016 * S]
    ], 22), 0.15);
    const crownRing = makeMesh('muzzle_blast_collar', crownRingGeo, matTrim);
    crownRing.position.set(0, 0, L.zFront - 0.036 * S);
    crownRing.rotation.x = Math.PI * 0.5;
    recoilOffset.add(crownRing);
    crownRingGeo.dispose();

    const muzzleLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.034 * S, 0.058 * S, 0.005 * S, 2, 2.5));
    for (let k = 0; k < 4; k++) {
        const ang = k * Math.PI * 0.5;
        const lug = makeMesh(`muzzle_lug_${k}`, muzzleLugGeo, matCore);
        lug.position.set(Math.cos(ang) * (L.rMuzzleBell * 0.95), Math.sin(ang) * (L.rMuzzleBell * 0.95), L.zFront - 0.042 * S);
        lug.rotation.z = ang;
        recoilOffset.add(lug);
    }
    muzzleLugGeo.dispose();

    // 8. Asymmetric Right-Side (-X) Ignition Core Cell under core_pivot
    const coreBayX = -(L.receiverW * 0.5 + 0.018 * S);
    const coreBayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.068 * S, 0.092 * S, 0.010 * S, 2, 2.5));
    const coreBay = markNamedPart(makeMesh('launcher_core_housing', coreBayGeo, matCore));
    coreBay.position.set(coreBayX + 0.010 * S, L.tubeY + 0.022 * S, -0.02 * S);
    animGroup.add(coreBay);
    coreBayGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [coreBayX - 0.012 * S, L.tubeY + 0.022 * S, -0.02 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    corePivot.add(makeMesh('launcher_ignition_core', coreGemGeo, matGlow, false));
    coreGemGeo.dispose();

    // 9. Optional Left-Side (+X) Tactical Optic & Rangefinder Pod (Structure Knob)
    if (L.hasOpticPod) {
        const podX = L.receiverW * 0.5 + 0.056 * S;
        const podY = L.tubeY + 0.042 * S;
        const podZ = 0.09 * S;

        makeStrutBetween('optic_mount_arm', [L.receiverW * 0.42, L.tubeY + 0.020 * S, podZ], [podX - 0.012 * S, podY, podZ], [0.020 * S, 0.018 * S], matCore, { embed: 0.015 * S, parent: animGroup });

        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.086 * S, 0.165 * S, 0.016 * S, 2, 2.55), 0.12);
        const opticPod = markNamedPart(makeMesh('launcher_optic_pod', podGeo, matCore));
        opticPod.position.set(podX, podY, podZ);
        animGroup.add(opticPod);
        podGeo.dispose();

        const lensHoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.015 * S], [L.rOptic * 0.96, -0.015 * S], [L.rOptic * 1.12, 0.012 * S],
            [L.rOptic * 1.12, 0.042 * S], [L.rOptic * 0.88, 0.042 * S], [L.rOptic * 0.84, 0.016 * S], [0, 0.016 * S]
        ], 18), 0.14);
        const lensHood = makeMesh('optic_lens_hood', lensHoodGeo, matTrim);
        lensHood.position.set(podX, podY, podZ + 0.082 * S);
        lensHood.rotation.x = Math.PI * 0.5;
        animGroup.add(lensHood);
        lensHoodGeo.dispose();

        const lensGeo = makeLatheProfile([
            [0, 0], [L.rOptic * 0.82, 0], [L.rOptic * 0.78, 0.012 * S], [0, 0.018 * S]
        ], 16);
        const opticLens = makeMesh('optic_objective_lens', lensGeo, matGlass, false);
        opticLens.position.set(podX, podY, podZ + 0.098 * S);
        opticLens.rotation.x = Math.PI * 0.5;
        animGroup.add(opticLens);
        lensGeo.dispose();

        const dialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.020 * S, 0], [0.022 * S, 0.018 * S], [0.018 * S, 0.024 * S], [0, 0.024 * S]
        ], 12), 0.12);
        const opticDial = makeMesh('optic_elevation_dial', dialGeo, matMetal);
        opticDial.position.set(podX, podY + 0.040 * S, podZ);
        animGroup.add(opticDial);
        dialGeo.dispose();

        const hudMat = makeCanvasDecal('mat_optic_hud', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D1B24';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.46, w * 0.24, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.20, h * 0.46);
            ctx2d.lineTo(w * 0.80, h * 0.46);
            ctx2d.moveTo(w * 0.5, h * 0.16);
            ctx2d.lineTo(w * 0.5, h * 0.76);
            ctx2d.stroke();
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 34px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('LOCK 350M', w * 0.5, h * 0.86, w * 0.82);
        }, {
            width: 256, height: 256, roughness: 0.16, metalness: 0.08, transparent: false,
            emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.45,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('optic_rear_hud', opticPod, hudMat, [0.062 * S, 0.062 * S], {
            face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 10. Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, -0.008 * S, L.offhandZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.tubeY, L.zFront + 0.015 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('thruster_fx', animGroup, [0, L.tubeY, L.zRear - 0.020 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('optic_rail', animGroup, [0, L.tubeY + L.rTube + 0.086 * S, 0.04 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_launcher_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}