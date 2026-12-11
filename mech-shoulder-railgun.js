// Asset: mech_shoulder_railgun | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: #4 handheld_weapon (weapon_ranged) | Rig: handheld_showcase | Pivot: grip-center [0,0,0]
// Features: Recoil prismatic slide, spinning energy core, articulated heat vents, asymmetric targeter pod

export const meta = {
    id: 'mech_shoulder_railgun',
    name: 'Mech Shoulder Railgun',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'mech_shoulder_mount', 'recoil_slide', 'energy_core'],
    sceneTags: ['weapon', 'railgun', 'mech', 'scifi', 'shoulder_cannon', 'ranged', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_white', options: ['vanguard_white', 'stealth_obsidian', 'titan_olive', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.72, min: 0.52, max: 0.96, step: 0.08 },
        railSpread: { type: 'number', group: 'proportion', default: 0.068, min: 0.052, max: 0.092, step: 0.01 },
        hasTargetPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Rail Cannon', values: { colorway: 'vanguard_white', accentColor: '', barrelLength: 0.72, railSpread: 0.068, hasTargetPod: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Carbine Pod', values: { colorway: 'titan_olive', accentColor: '', barrelLength: 0.52, railSpread: 0.052, hasTargetPod: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Siege Heavy Railgun', values: { colorway: 'hazard_amber', accentColor: '', barrelLength: 0.96, railSpread: 0.092, hasTargetPod: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Overcharged Plasma Rail', values: { colorway: 'stealth_obsidian', accentColor: '#00E5FF', barrelLength: 0.80, railSpread: 0.072, hasTargetPod: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Twin-Rail Interceptor', values: { colorway: 'stealth_obsidian', accentColor: '#FF3B6B', barrelLength: 0.64, railSpread: 0.082, hasTargetPod: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['heavy_vanguard_mech', 'mech_missile_pod', 'plasma_slug_round', 'tactical_mech_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_white', 'stealth_obsidian', 'titan_olive', 'hazard_amber'], 'vanguard_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.52, 0.96, 0.72);
    const railSpread = clamp(options.railSpread, 0.052, 0.092, 0.068);
    const hasTargetPod = options.hasTargetPod !== undefined ? Boolean(options.hasTargetPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, railSpread, hasTargetPod, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        vanguard_white: { armor: '#DCE4EE', frame: '#343C48', steel: '#B6C4D4', brass: '#D4A24C', rubber: '#262B33', glow: '#00E5FF', stripe: '#E05246' },
        stealth_obsidian: { armor: '#38404E', frame: '#222730', steel: '#8B98AA', brass: '#C89B4B', rubber: '#1C2026', glow: '#00E5FF', stripe: '#3A86FF' },
        titan_olive: { armor: '#5A6E56', frame: '#2E343B', steel: '#A4B0BA', brass: '#CFA052', rubber: '#25292E', glow: '#FF9E2C', stripe: '#E8A838' },
        hazard_amber: { armor: '#D98E2B', frame: '#2D323A', steel: '#B4C0CC', brass: '#C48A3B', rubber: '#22262C', glow: '#00E5FF', stripe: '#22262C' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        mountW: 0.145 * S,
        mountH: 0.092 * S,
        mountD: 0.195 * S,
        barrelY: 0.165 * S,
        recW: 0.215 * S,
        recH: 0.185 * S,
        recLen: 0.36 * S,
        recZ: 0.02 * S,
        receiverTopY: (0.165 + 0.0925) * S,
        batW: 0.235 * S,
        batH: 0.22 * S,
        batLen: 0.255 * S,
        batZ: -0.265 * S,
        recoilBaseZ: 0.195 * S,
        recoilStroke: 0.095 * S,
        barrelLen: barrelLength * S,
        railSpreadY: railSpread * S,
        railThickY: 0.036 * S,
        railW: 0.072 * S,
        rRivet: 0.0085 * S,
        rCable: 0.014 * S,
        rDrum: 0.056 * S,
        rLens: 0.024 * S
    });

    const matArmor = makeMat('mat_rail_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.28,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_rail_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_rail_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_rail_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_rail_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_rail_glass', 'glass_clear', {
        color: '#7CD8F8', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.72, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_rail_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rail_armor) matByName.mat_rail_armor.color.set(p.armor);
        if (matByName.mat_rail_frame) matByName.mat_rail_frame.color.set(p.frame);
        if (matByName.mat_rail_steel) matByName.mat_rail_steel.color.set(p.steel);
        if (matByName.mat_rail_brass) matByName.mat_rail_brass.color.set(p.brass);
        if (matByName.mat_rail_rubber) matByName.mat_rail_rubber.color.set(p.rubber);
        if (matByName.mat_rail_core) {
            matByName.mat_rail_core.color.set(g);
            setDayEmissive(matByName.mat_rail_core, g, 0.35);
            setNightEmissive(matByName.mat_rail_core, g, 1.55);
        }
    });

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    // 1. Shoulder Pylon Mount Clamp (Centered at [0,0,0] for socket_grip)
    const mountCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mountW, L.mountH, L.mountD, 0.018 * S, 2, 2.5));
    const mountCollar = markNamedPart(makeMesh('shoulder_mount_clamp', mountCollarGeo, matRubber));
    mountCollar.position.set(0, 0, 0);
    animGroup.add(mountCollar);
    mountCollarGeo.dispose();

    const mountCradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.mountD * 0.44, -L.mountH * 0.36], [L.mountD * 0.46, -L.mountH * 0.36],
        [L.mountD * 0.36, L.mountH * 0.56], [-L.mountD * 0.38, L.mountH * 0.56]
    ], L.mountW * 1.12, 0.01 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.12);
    const mountCradle = makeMesh('mount_locking_cradle', mountCradleGeo, matFrame);
    mountCradle.position.set(0, 0.018 * S, 0);
    animGroup.add(mountCradle);
    mountCradleGeo.dispose();

    const pylonNeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mountW * 0.78, 0.095 * S, L.mountD * 0.72, 0.014 * S, 2, 2.5));
    const pylonNeck = markNamedPart(makeMesh('trunnion_pylon_neck', pylonNeckGeo, matSteel));
    pylonNeck.position.set(0, 0.072 * S, 0.005 * S);
    animGroup.add(pylonNeck);
    pylonNeckGeo.dispose();

    const boltGeo = makeLatheProfile([
        [0, -0.012 * S], [0.022 * S, -0.012 * S], [0.024 * S, 0.0],
        [0.018 * S, 0.012 * S], [0, 0.012 * S]
    ], 10);
    boltGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const bolt = makeMesh(`trunnion_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
        bolt.position.set(sx * (L.mountW * 0.56), 0.032 * S, 0);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // 2. Main Armored Receiver & Side Cheek Plates
    const recCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.86, L.recH * 0.92, L.recLen, 0.02 * S, 2, 2.55));
    const recCore = markNamedPart(makeMesh('receiver_inner_chassis', recCoreGeo, matFrame));
    recCore.position.set(0, L.barrelY, L.recZ);
    animGroup.add(recCore);
    recCoreGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.recLen * 0.48, -L.recH * 0.42], [L.recLen * 0.42, -L.recH * 0.46],
        [L.recLen * 0.52, -L.recH * 0.08], [L.recLen * 0.46, L.recH * 0.38],
        [-L.recLen * 0.36, L.recH * 0.48], [-L.recLen * 0.50, L.recH * 0.24]
    ], 0.036 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.14);
    let armorCheekL = null;
    for (const sx of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`receiver_armor_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matArmor));
        cheek.position.set(sx * (L.recW * 0.46), L.barrelY, L.recZ);
        animGroup.add(cheek);
        if (sx > 0) armorCheekL = cheek;
        for (const rz of [-0.11 * S, 0.09 * S]) {
            const riv = makeMesh(`cheek_rivet_${sx > 0 ? 'l' : 'r'}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
            riv.position.set(sx * (L.recW * 0.55), L.barrelY + 0.048 * S, L.recZ + rz);
            animGroup.add(riv);
        }
    }
    cheekGeo.dispose();

    // Recessed Side Core Windows (Left & Right)
    const winGeo = makeRecessedPanel(0.026 * S, 0.068 * S, 0.135 * S, 0.012 * S, 0.014 * S, 0.004 * S, { face: '+x' });
    const winL = makeMesh('receiver_core_window_l', winGeo, matSteel);
    winL.position.set(L.recW * 0.54, L.barrelY - 0.006 * S, -0.02 * S);
    animGroup.add(winL);
    winGeo.dispose();

    const winRGeo = makeRecessedPanel(0.026 * S, 0.068 * S, 0.135 * S, 0.012 * S, 0.014 * S, 0.004 * S, { face: '-x' });
    const winR = makeMesh('receiver_core_window_r', winRGeo, matSteel);
    winR.position.set(-L.recW * 0.54, L.barrelY - 0.006 * S, -0.02 * S);
    animGroup.add(winR);
    winRGeo.dispose();

    // Top Armored Shroud & Picatinny Optic Rail
    const topDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.72, 0.036 * S, L.recLen * 0.94, 0.01 * S, 2, 2.5));
    const topDeck = markNamedPart(makeMesh('receiver_top_shroud', topDeckGeo, matArmor));
    topDeck.position.set(0, L.receiverTopY + 0.004 * S, L.recZ - 0.01 * S);
    animGroup.add(topDeck);
    topDeckGeo.dispose();

    const railRibGeo = makeRoundedBox(0.046 * S, 0.014 * S, 0.022 * S, 0.003 * S, 2, 2.4);
    for (let i = 0; i < 6; i++) {
        const rib = makeMesh(`optic_rail_lug_${i}`, railRibGeo, matFrame);
        rib.position.set(0, L.receiverTopY + 0.024 * S, -0.095 * S + i * 0.044 * S);
        animGroup.add(rib);
    }
    railRibGeo.dispose();

    // Fore-grip / Offhand Stabilizer Under-Mount
    const foreGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.072 * S, 0.145 * S, 0.014 * S, 2, 2.5));
    const foreGrip = markNamedPart(makeMesh('stabilizer_foregrip', foreGripGeo, matRubber));
    foreGrip.position.set(0, L.barrelY - 0.095 * S, 0.22 * S);
    animGroup.add(foreGrip);
    foreGripGeo.dispose();

    makeStrutBetween('foregrip_brace', [0, L.barrelY - 0.065 * S, 0.15 * S], [0, L.barrelY - 0.088 * S, 0.22 * S], [0.022 * S, 0.022 * S], matFrame, { embed: 0.016 * S, parent: animGroup });

    // 3. Spinning Electromagnetic Energy Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.barrelY - 0.006 * S, -0.02 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
    coreCrystalGeo.scale(2.35, 0.68, 1.05);
    corePivot.add(makeMesh('capacitor_energy_core', coreCrystalGeo, matCore, false));
    coreCrystalGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(0.046 * S, 0.009 * S, 8, 16);
    coreRingGeo.rotateY(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const ring = makeMesh(`core_induction_ring_${sx > 0 ? 'l' : 'r'}`, coreRingGeo, matBrass);
        ring.position.set(sx * 0.082 * S, 0, 0);
        corePivot.add(ring);
    }
    coreRingGeo.dispose();

    // 4. Rear High-Voltage Capacitor Battery Pack (-Z) & Articulated Cooling Vents
    const batHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.batW, L.batH, L.batLen, 0.026 * S, 2, 2.55));
    const batHousing = markNamedPart(makeMesh('rear_capacitor_pack', batHousingGeo, matArmor));
    batHousing.position.set(0, L.barrelY + 0.012 * S, L.batZ);
    animGroup.add(batHousing);
    batHousingGeo.dispose();

    const rearBayGeo = makeRecessedPanel(L.batW * 0.78, L.batH * 0.68, 0.042 * S, 0.018 * S, 0.022 * S, 0.005 * S, { face: '-z' });
    const rearBay = markNamedPart(makeMesh('rear_battery_bay', rearBayGeo, matFrame));
    rearBay.position.set(0, L.barrelY + 0.006 * S, L.batZ - L.batLen * 0.48);
    animGroup.add(rearBay);
    rearBayGeo.dispose();

    const cellGeo = makeLatheProfile([
        [0, -0.052 * S], [0.022 * S, -0.052 * S], [0.025 * S, -0.036 * S],
        [0.025 * S, 0.036 * S], [0.022 * S, 0.052 * S], [0, 0.052 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const cell = makeMesh(`rear_charge_cell_${sx > 0 ? 'l' : 'r'}`, cellGeo, matCore, false);
        cell.position.set(sx * 0.048 * S, L.barrelY + 0.006 * S, L.batZ - L.batLen * 0.50);
        animGroup.add(cell);
    }
    cellGeo.dispose();

    const handleGeo = makeTaperedTube([
        [-0.072 * S, L.barrelY + 0.095 * S, L.batZ - L.batLen * 0.36],
        [-0.072 * S, L.barrelY + 0.142 * S, L.batZ - L.batLen * 0.42],
        [0.072 * S, L.barrelY + 0.142 * S, L.batZ - L.batLen * 0.42],
        [0.072 * S, L.barrelY + 0.095 * S, L.batZ - L.batLen * 0.36]
    ], 0.011 * S, 16, 8);
    animGroup.add(makeMesh('rear_carry_handle', handleGeo, matSteel));
    handleGeo.dispose();

    // Articulated Thermal Cooling Vent Flaps (Zeroed Rest Pose + Offset Group)
    const ventFlapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.088 * S, 0.165 * S, 0.008 * S, 2, 2.4));
    const ventPreviewRad = nightMode ? 0.34 : 0.08;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const ventPivot = markNamedPart(mountPivotAtLocal(`vent_${tag}_pivot`, animGroup, [
            sx * (L.batW * 0.46), L.barrelY + L.batH * 0.38, L.batZ + 0.01 * S
        ], {
            role: 'cooling_vent', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: sx > 0 ? [-42, 0] : [0, 42] }
        }));
        const ventOffset = makeOffsetGroup(ventPivot, `vent_${tag}_offset`, { rot: [0, 0, -sx * ventPreviewRad] });
        const flap = makeMesh(`cooling_vent_flap_${tag}`, ventFlapGeo, matSteel);
        flap.position.set(sx * 0.012 * S, -0.032 * S, 0);
        ventOffset.add(flap);

        const glowStrip = makeMesh(`cooling_vent_glow_${tag}`, makeRoundedBox(0.012 * S, 0.056 * S, 0.115 * S, 0.003 * S, 1, 2.2), matCore, false);
        glowStrip.position.set(sx * 0.002 * S, -0.032 * S, 0);
        ventPivot.add(glowStrip);
    }
    ventFlapGeo.dispose();

    // 5. Recoil Prismatic Slide Assembly (Twin Accelerator Rails + Coils + Muzzle Brake)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.recoilBaseZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        slideAxis: [0, 0, -1], limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));
    const recoilOffset = makeOffsetGroup(recoilPivot, 'recoil_slide_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.78, L.railSpreadY * 2 + L.railThickY * 2.4, 0.095 * S, 0.018 * S, 2, 2.5));
    const barrelCollar = markNamedPart(makeMesh('rail_breech_collar', collarGeo, matFrame));
    barrelCollar.position.set(0, 0, 0.025 * S);
    recoilOffset.add(barrelCollar);
    collarGeo.dispose();

    // Twin Upper & Lower Electromagnetic Accelerator Rails (Clear +Z Bore Corridor!)
    const railPts = [
        [-0.035 * S, -L.railThickY * 0.5],
        [L.barrelLen, -L.railThickY * 0.42],
        [L.barrelLen + 0.032 * S, 0.0],
        [L.barrelLen - 0.018 * S, L.railThickY * 0.5],
        [-0.035 * S, L.railThickY * 0.5]
    ];
    const railGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(railPts, L.railW, 0.007 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.16);
    const plasmaStripGeo = makeRoundedBox(L.railW * 0.42, 0.011 * S, L.barrelLen * 0.88, 0.003 * S, 1, 2.2);

    for (const sy of [-1, 1]) {
        const tag = sy > 0 ? 'upper' : 'lower';
        const rail = markNamedPart(makeMesh(`accelerator_rail_${tag}`, railGeo, matSteel));
        rail.position.set(0, sy * L.railSpreadY, 0);
        recoilOffset.add(rail);

        const strip = makeMesh(`rail_plasma_channel_${tag}`, plasmaStripGeo, matCore, false);
        strip.position.set(0, sy * (L.railSpreadY - L.railThickY * 0.52), L.barrelLen * 0.46);
        recoilOffset.add(strip);
    }
    railGeo.dispose();
    plasmaStripGeo.dispose();

    // Stepped Copper-Brass Accelerator Coil Yokes (Side-mounted, zero bore obstruction)
    const coilCount = barrelLength >= 0.80 ? 4 : 3;
    const yokeSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.railSpreadY * 2 + L.railThickY * 1.45, 0.056 * S, 0.008 * S, 2, 2.4));
    const yokeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.068 * S, 0.022 * S, 0.062 * S, 0.006 * S, 2, 2.4));
    for (let i = 0; i < coilCount; i++) {
        const t = (i + 1) / (coilCount + 0.75);
        const cz = 0.075 * S + t * (L.barrelLen - 0.16 * S);
        for (const sx of [-1, 1]) {
            const sideCoil = makeMesh(`accelerator_coil_${i}_${sx > 0 ? 'l' : 'r'}`, yokeSideGeo, matBrass);
            sideCoil.position.set(sx * (L.railW * 0.5 + 0.016 * S), 0, cz);
            recoilOffset.add(sideCoil);
        }
        for (const sy of [-1, 1]) {
            const cap = makeMesh(`accelerator_clamp_${i}_${sy > 0 ? 'u' : 'd'}`, yokeCapGeo, matArmor);
            cap.position.set(0, sy * (L.railSpreadY + L.railThickY * 0.62), cz);
            recoilOffset.add(cap);
        }
    }
    yokeSideGeo.dispose();
    yokeCapGeo.dispose();

    // Flared Twin-Prong Muzzle Brake (Strictly outside bore corridor)
    const brakeCheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.045 * S, -L.railSpreadY - 0.026 * S],
        [0.048 * S, -L.railSpreadY - 0.038 * S],
        [0.062 * S, -L.railSpreadY + 0.012 * S],
        [0.062 * S, L.railSpreadY - 0.012 * S],
        [0.048 * S, L.railSpreadY + 0.038 * S],
        [-0.045 * S, L.railSpreadY + 0.026 * S]
    ], 0.024 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.15);
    for (const sx of [-1, 1]) {
        const brake = markNamedPart(makeMesh(`muzzle_brake_prong_${sx > 0 ? 'l' : 'r'}`, brakeCheekGeo, matFrame));
        brake.position.set(sx * (L.railW * 0.5 + 0.018 * S), 0, L.barrelLen - 0.012 * S);
        recoilOffset.add(brake);
    }
    brakeCheekGeo.dispose();

    // 6. Hero Asymmetry: Side-Mounted Targeter Pod (+X, toggled by hasTargetPod) & Power Feed Cable (-X)
    if (hasTargetPod) {
        const podHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.086 * S, 0.195 * S, 0.016 * S, 2, 2.5));
        const podHousing = markNamedPart(makeMesh('target_sensor_pod', podHousingGeo, matArmor));
        podHousing.position.set(L.recW * 0.5 + 0.056 * S, L.barrelY + 0.048 * S, 0.095 * S);
        animGroup.add(podHousing);
        podHousingGeo.dispose();

        makeStrutBetween('target_pod_bracket', [L.recW * 0.44, L.barrelY + 0.042 * S, 0.08 * S], [L.recW * 0.5 + 0.045 * S, L.barrelY + 0.048 * S, 0.08 * S], [0.024 * S, 0.022 * S], matFrame, { embed: 0.015 * S, parent: animGroup });

        const bezelGeo = makeLatheProfile([
            [0, -0.012 * S], [L.rLens * 1.28, -0.012 * S], [L.rLens * 1.32, 0.018 * S],
            [L.rLens * 1.05, 0.022 * S], [L.rLens * 0.96, 0.004 * S], [0, 0.004 * S]
        ], 14);
        bezelGeo.rotateX(Math.PI * 0.5);
        const bezel = makeMesh('target_lens_bezel', bezelGeo, matFrame);
        bezel.position.set(L.recW * 0.5 + 0.056 * S, L.barrelY + 0.048 * S, 0.192 * S);
        animGroup.add(bezel);
        bezelGeo.dispose();

        const lensGeo = new THREE.SphereGeometry(L.rLens * 0.94, 14, 10);
        lensGeo.scale(1, 1, 0.45);
        const lens = makeMesh('target_optic_lens', lensGeo, matGlass, false);
        lens.position.set(L.recW * 0.5 + 0.056 * S, L.barrelY + 0.048 * S, 0.198 * S);
        animGroup.add(lens);
        lensGeo.dispose();

        const antGeo = makeTaperedTube([
            [L.recW * 0.5 + 0.072 * S, L.barrelY + 0.082 * S, 0.025 * S],
            [L.recW * 0.5 + 0.086 * S, L.barrelY + 0.195 * S, -0.005 * S],
            [L.recW * 0.5 + 0.094 * S, L.barrelY + 0.275 * S, -0.025 * S]
        ], [0.008 * S, 0.005 * S, 0.003 * S], 12, 8);
        animGroup.add(markNamedPart(makeMesh('comms_whip_antenna', antGeo, matSteel)));
        antGeo.dispose();
    }

    // Asymmetric Right-Side (-X) Magnetic Slug Drum & Armored Power Conduit
    const drumGeo = makeLatheProfile([
        [0, -0.042 * S], [L.rDrum * 0.92, -0.042 * S], [L.rDrum, -0.032 * S],
        [L.rDrum, 0.032 * S], [L.rDrum * 0.92, 0.042 * S], [0, 0.042 * S]
    ], 16);
    drumGeo.rotateZ(Math.PI * 0.5);
    const slugDrum = markNamedPart(makeMesh('magnetic_slug_drum', drumGeo, matFrame));
    slugDrum.position.set(-(L.recW * 0.5 + 0.032 * S), L.barrelY - 0.038 * S, 0.055 * S);
    animGroup.add(slugDrum);
    drumGeo.dispose();

    const cableGeo = makeTaperedTube([
        [-(L.batW * 0.46), L.barrelY - 0.042 * S, L.batZ + 0.02 * S],
        [-(L.batW * 0.58), L.barrelY - 0.082 * S, -0.11 * S],
        [-(L.recW * 0.52), L.barrelY - 0.052 * S, 0.02 * S]
    ], [L.rCable * 1.15, L.rCable, L.rCable * 1.1], 16, 8);
    animGroup.add(markNamedPart(makeMesh('armored_power_conduit', cableGeo, matRubber)));
    cableGeo.dispose();

    rivetGeo.dispose();

    // 7. Tactical Stencil & Capacitor Gauge Decals (512x256 + 256x256)
    const sideDecalMat = makeCanvasDecal('mat_rail_hud_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.frame;
        ctx2d.fillRect(14, 18, w - 28, h - 36);
        ctx2d.strokeStyle = pal.stripe;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(20, 24, w - 40, h - 48);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(36, 40, 118, 36);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('RG-09', 48, 67, 98);
        ctx2d.fillStyle = glowHex;
        for (let i = 0; i < 6; i++) {
            ctx2d.fillRect(178 + i * 46, 44, 34, 28);
        }
        ctx2d.fillStyle = '#DCE4EE';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('HV-RAIL // 420MJ', 42, 134, w - 84);
        ctx2d.fillStyle = pal.brass;
        ctx2d.fillRect(42, 162, w - 84, 12);
        ctx2d.fillStyle = '#9AA8BA';
        ctx2d.font = '18px monospace';
        ctx2d.fillText('CAUTION: EM BORE', 42, 208, w - 84);
    }, {
        width: 512, height: 256, roughness: 0.30, metalness: 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    if (armorCheekL) {
        mountSurfaceDecal('receiver_tactical_stencil', armorCheekL, sideDecalMat, [0.165 * S, 0.082 * S], {
            face: '+x', offsetUV: [0.02 * S, 0.026 * S], surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    const topDecalMat = makeCanvasDecal('mat_rail_top_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#22262C';
        ctx2d.fillRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E8A838';
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 16);
            ctx2d.lineTo(i * 44 + 22, 16);
            ctx2d.lineTo(i * 44 - 10, 62);
            ctx2d.lineTo(i * 44 - 32, 62);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('HV CAP BANK', 28, 128, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, 152, w - 56, 18);
        ctx2d.fillStyle = '#C8D2DE';
        ctx2d.font = '20px monospace';
        ctx2d.fillText('UNIT 09-MECH', 28, 212, w - 56);
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('capacitor_hazard_decal', batHousing, topDecalMat, [0.155 * S, 0.155 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 8. Standard Sockets & Analytical Colliders
    const muzzleZ = L.barrelLen + 0.055 * S;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.barrelY - 0.095 * S, 0.22 * S], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', recoilOffset, [0, 0, muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.receiverTopY + 0.028 * S, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([mountCollar, recCore, batHousing], {
        name: 'col_railgun_receiver', type: 'box', parentNode: animGroup, layer: 'equipment'
    });
    addAutoCollider(recoilOffset, {
        name: 'col_railgun_barrel', type: 'capsule', axis: 'z', parentNode: recoilPivot, layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}