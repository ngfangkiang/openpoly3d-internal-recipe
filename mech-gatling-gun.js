// Asset: mech_gatling_gun | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (ranged_firearm) | Rig: handheld_showcase | Pivot: grip-center (+Z muzzle)

export const meta = {
    id: 'mech_gatling_gun',
    name: 'Heavy Mech Gatling Gun',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_heavy', 'rotary_barrel', 'energy_core'],
    sceneTags: ['weapon', 'firearm', 'gatling', 'minigun', 'mech', 'scifi', 'heavy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'titan_slate', options: ['titan_slate', 'hazard_yellow', 'crimson_ace', 'stealth_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.62, min: 0.44, max: 0.82, step: 0.06 },
        barrelCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasAmmoDrum: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Titan 6-Barrel Rotary', values: { colorway: 'titan_slate', accentColor: '', barrelLength: 0.62, barrelCount: 6, hasAmmoDrum: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Assault Stub-Rotary', values: { colorway: 'stealth_ops', accentColor: '', barrelLength: 0.44, barrelCount: 4, hasAmmoDrum: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Siege 8-Barrel Vulcan', values: { colorway: 'hazard_yellow', accentColor: '', barrelLength: 0.82, barrelCount: 8, hasAmmoDrum: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Overcharged Plasma Vulcan', values: { colorway: 'crimson_ace', accentColor: '#00E5FF', barrelLength: 0.68, barrelCount: 6, hasAmmoDrum: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Stripped Recon Quad', values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', barrelLength: 0.56, barrelCount: 4, hasAmmoDrum: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['mecha_assault_walker', 'plasma_ammo_crate', 'tactical_mech_shield', 'heavy_rocket_pod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['titan_slate', 'hazard_yellow', 'crimson_ace', 'stealth_ops'], 'titan_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.44, 0.82, 0.62);
    const rawBarrels = clampInt(options.barrelCount, 4, 8, 6);
    const barrelCount = rawBarrels <= 4 ? 4 : rawBarrels >= 8 ? 8 : 6;
    const hasAmmoDrum = options.hasAmmoDrum !== undefined ? Boolean(options.hasAmmoDrum) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, barrelCount, hasAmmoDrum, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic', hostRoleTrack: 'scifi_trooper' });

    const PALETTES = {
        titan_slate: { armor: '#526070', frame: '#2E343E', steel: '#B4C0CC', brass: '#D4A24C', grip: '#252930', glow: '#00E5FF' },
        hazard_yellow: { armor: '#E0A82E', frame: '#2F333B', steel: '#B8C4D0', brass: '#C87E32', grip: '#24272D', glow: '#FF9E2C' },
        crimson_ace: { armor: '#C93B4B', frame: '#2B2D36', steel: '#C2CCD8', brass: '#D4A24C', grip: '#22242A', glow: '#FF3B6B' },
        stealth_ops: { armor: '#3A414A', frame: '#23272E', steel: '#8B96A4', brass: '#9E8556', grip: '#1D2026', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.titan_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        barrelCount,
        hasAmmoDrum,
        barrelCenterY: 0.145 * S,
        recvW: 0.168 * S,
        recvH: 0.176 * S,
        recvLen: 0.37 * S,
        recvZ: 0.145 * S,
        motorW: 0.146 * S,
        motorH: 0.148 * S,
        motorLen: 0.21 * S,
        motorZ: -0.125 * S,
        barrelStartZ: 0.32 * S,
        barrelLen: barrelLength * S,
        rCluster: 0.048 * S,
        rBarrel: (barrelCount >= 8 ? 0.0125 : barrelCount <= 4 ? 0.0185 : 0.0155) * S,
        rShaft: 0.022 * S,
        recoilStroke: 0.042 * S,
        rDrum: 0.088 * S,
        drumLen: 0.175 * S,
        drumX: 0.132 * S,
        drumY: 0.072 * S,
        drumZ: 0.135 * S,
        handleTopY: 0.312 * S
    });

    const matArmor = makeMat('mat_gun_armor', 'primary_surface', { color: pal.armor, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines' });
    const matFrame = makeMat('mat_gun_frame', 'secondary_trim', { color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84 });
    const matSteel = makeMat('mat_gun_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_gun_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matGrip = makeMat('mat_gun_grip', 'secondary_trim', { color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip' });
    const matCore = makeMat('mat_gun_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.titan_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gun_armor) matByName.mat_gun_armor.color.set(p.armor);
        if (matByName.mat_gun_frame) matByName.mat_gun_frame.color.set(p.frame);
        if (matByName.mat_gun_steel) matByName.mat_gun_steel.color.set(p.steel);
        if (matByName.mat_gun_brass) matByName.mat_gun_brass.color.set(p.brass);
        if (matByName.mat_gun_core) {
            matByName.mat_gun_core.color.set(g);
            setDayEmissive(matByName.mat_gun_core, g, 0.35);
            setNightEmissive(matByName.mat_gun_core, g, 1.45);
        }
    });

    // 1. Grip & Trigger Assembly (strictly centered at [0, 0, 0])
    const gripProfile = [
        [0, -0.078 * S], [0.028 * S, -0.076 * S], [0.032 * S, -0.056 * S],
        [0.027 * S, -0.015 * S], [0.029 * S, 0.028 * S], [0.033 * S, 0.068 * S], [0, 0.072 * S]
    ];
    const gripGeo = makeLatheProfile(gripProfile, 12, [0.82, 1.0, 1.24]);
    const gripMesh = markNamedPart(makeMesh('gun_pistol_grip', gripGeo, matGrip));
    gripMesh.rotation.x = -0.18;
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const gripBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.024 * S, 0.078 * S, 0.008 * S, 2, 2.4));
    const gripBase = makeMesh('gun_grip_pommel', gripBaseGeo, matBrass);
    gripBase.position.set(0, -0.078 * S, -0.012 * S);
    animGroup.add(gripBase);
    gripBaseGeo.dispose();

    const trigGuardGeo = makeBeveledExtrude([
        [0.01 * S, 0.052 * S], [0.095 * S, 0.052 * S], [0.098 * S, -0.024 * S],
        [0.02 * S, -0.028 * S], [0.02 * S, -0.014 * S], [0.080 * S, -0.012 * S],
        [0.078 * S, 0.038 * S], [0.01 * S, 0.038 * S]
    ], 0.026 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 });
    const trigGuard = makeMesh('gun_trigger_guard', trigGuardGeo, matFrame);
    animGroup.add(trigGuard);
    trigGuardGeo.dispose();

    const triggerGeo = makeRoundedBox(0.014 * S, 0.036 * S, 0.016 * S, 0.004 * S, 2, 2.4);
    const trigger = makeMesh('gun_trigger', triggerGeo, matBrass);
    trigger.position.set(0, 0.018 * S, 0.048 * S);
    trigger.rotation.x = 0.25;
    animGroup.add(trigger);
    triggerGeo.dispose();

    // 2. Main Receiver, Rear Drive Motor & Shoulder Brace
    const recvGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recvW, L.recvH, L.recvLen, 0.022 * S, 2, 2.55));
    const recvMesh = markNamedPart(makeMesh('gun_receiver_body', recvGeo, matArmor));
    recvMesh.position.set(0, L.barrelCenterY, L.recvZ);
    animGroup.add(recvMesh);
    recvGeo.dispose();

    const lowerFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recvW * 0.84, 0.058 * S, L.recvLen * 0.92, 0.012 * S, 2, 2.5));
    const lowerFrame = makeMesh('gun_receiver_lower_frame', lowerFrameGeo, matFrame);
    lowerFrame.position.set(0, L.barrelCenterY - L.recvH * 0.44, L.recvZ - 0.015 * S);
    animGroup.add(lowerFrame);
    lowerFrameGeo.dispose();

    const motorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.motorW, L.motorH, L.motorLen, 0.020 * S, 2, 2.5));
    const motorMesh = markNamedPart(makeMesh('gun_rear_motor_housing', motorGeo, matFrame));
    motorMesh.position.set(0, L.barrelCenterY - 0.008 * S, L.motorZ);
    animGroup.add(motorMesh);
    motorGeo.dispose();

    const rearCowlGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.motorW * 1.08, 0.072 * S, L.motorLen * 0.86, 0.016 * S, 2, 2.5));
    const rearCowl = makeMesh('gun_rear_armor_cowl', rearCowlGeo, matArmor);
    rearCowl.position.set(0, L.barrelCenterY + 0.046 * S, L.motorZ + 0.012 * S);
    animGroup.add(rearCowl);
    rearCowlGeo.dispose();

    const stockPadGeo = makeRoundedBox(L.motorW * 0.82, L.motorH * 0.88, 0.036 * S, 0.012 * S, 2, 2.4);
    const stockPad = markNamedPart(makeMesh('gun_recoil_stock_pad', stockPadGeo, matGrip));
    stockPad.position.set(0, L.barrelCenterY - 0.012 * S, L.motorZ - L.motorLen * 0.5 - 0.012 * S);
    animGroup.add(stockPad);
    stockPadGeo.dispose();

    const rearVentGeo = makeRecessedPanel(L.motorW * 0.62, 0.058 * S, 0.024 * S, 0.010 * S, 0.014 * S, 0.004 * S, { upAxis: '-z' });
    const rearVent = makeMesh('gun_rear_cooling_vent', rearVentGeo, matSteel);
    rearVent.position.set(0, L.barrelCenterY + 0.034 * S, L.motorZ - L.motorLen * 0.5 - 0.006 * S);
    animGroup.add(rearVent);
    rearVentGeo.dispose();

    // Front heavy collar bridging receiver to rotary barrel assembly
    const collarGeo = makeLatheProfile([
        [0, 0], [0.092 * S, 0], [0.096 * S, 0.022 * S], [0.084 * S, 0.056 * S], [0.074 * S, 0.068 * S], [0, 0.068 * S]
    ], 16);
    const collarMesh = markNamedPart(makeMesh('gun_front_breech_collar', collarGeo, matFrame));
    collarMesh.rotation.x = Math.PI * 0.5;
    collarMesh.position.set(0, L.barrelCenterY, L.recvZ + L.recvLen * 0.5 - 0.022 * S);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    // Side recessed cooling heat-sinks (+X left & -X right)
    const sideVentLGeo = makeRecessedPanel(0.024 * S, 0.074 * S, 0.145 * S, 0.011 * S, 0.014 * S, 0.004 * S, { upAxis: '+x' });
    const sideVentL = makeMesh('gun_heatsink_l', sideVentLGeo, matFrame);
    sideVentL.position.set(L.recvW * 0.5 + 0.004 * S, L.barrelCenterY + 0.026 * S, L.recvZ + 0.045 * S);
    animGroup.add(sideVentL);
    sideVentLGeo.dispose();

    const ejectPortGeo = makeRecessedPanel(0.026 * S, 0.066 * S, 0.135 * S, 0.011 * S, 0.015 * S, 0.004 * S, { upAxis: '-x' });
    const ejectPort = markNamedPart(makeMesh('gun_ejection_port_r', ejectPortGeo, matFrame));
    ejectPort.position.set(-L.recvW * 0.5 - 0.004 * S, L.barrelCenterY + 0.018 * S, L.recvZ + 0.032 * S);
    animGroup.add(ejectPort);
    ejectPortGeo.dispose();

    // Asymmetric right-side (-X) laser targeter pod
    const laserPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.044 * S, 0.125 * S, 0.010 * S, 2, 2.5));
    const laserPod = markNamedPart(makeMesh('gun_laser_pod_r', laserPodGeo, matFrame));
    laserPod.position.set(-L.recvW * 0.5 - 0.024 * S, L.barrelCenterY - 0.044 * S, L.recvZ + 0.088 * S);
    animGroup.add(laserPod);
    laserPodGeo.dispose();

    const laserLensGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.016 * S], [0, 0.016 * S]], 10);
    const laserLens = makeMesh('gun_laser_lens', laserLensGeo, matCore, false);
    laserLens.rotation.x = Math.PI * 0.5;
    laserLens.position.set(-L.recvW * 0.5 - 0.024 * S, L.barrelCenterY - 0.044 * S, L.recvZ + 0.145 * S);
    animGroup.add(laserLens);
    laserLensGeo.dispose();

    // 3. Top Optic Rail, Sight & Chainsaw Carry Handle (grip_offhand)
    const railY = L.barrelCenterY + L.recvH * 0.5 + 0.010 * S;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.024 * S, L.recvLen * 0.82, 0.006 * S, 2, 2.4));
    const railMesh = markNamedPart(makeMesh('gun_top_optic_rail', railGeo, matFrame));
    railMesh.position.set(0, railY, L.recvZ - 0.015 * S);
    animGroup.add(railMesh);
    railGeo.dispose();

    const sightGeo = makeBeveledExtrude([
        [-0.036 * S, 0], [0.036 * S, 0], [0.028 * S, 0.044 * S], [-0.028 * S, 0.044 * S]
    ], 0.054 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 });
    const sightMesh = makeMesh('gun_rear_holo_sight', sightGeo, matArmor);
    sightMesh.position.set(0, railY + 0.008 * S, L.recvZ - 0.12 * S);
    animGroup.add(sightMesh);
    sightGeo.dispose();

    const handleBarGeo = makeTaperedTube([
        [0, railY, L.recvZ - 0.02 * S],
        [0, L.handleTopY, L.recvZ + 0.02 * S],
        [0, L.handleTopY, L.recvZ + 0.16 * S],
        [0, railY, L.recvZ + 0.195 * S]
    ], [0.016 * S, 0.018 * S, 0.018 * S, 0.016 * S], 16, 10);
    const handleBar = markNamedPart(makeMesh('gun_carry_handle_arch', handleBarGeo, matGrip));
    animGroup.add(handleBar);
    handleBarGeo.dispose();

    // 4. Energy Core Cell (core_pivot)
    const coreBezelGeo = makeRoundedBox(0.068 * S, 0.052 * S, 0.088 * S, 0.010 * S, 2, 2.5);
    const coreBezel = makeMesh('gun_core_bezel', coreBezelGeo, matBrass);
    coreBezel.position.set(0, L.barrelCenterY + L.recvH * 0.5 - 0.004 * S, L.motorZ + 0.025 * S);
    animGroup.add(coreBezel);
    coreBezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.barrelCenterY + L.recvH * 0.5 + 0.018 * S, L.motorZ + 0.025 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    corePivot.add(makeMesh('gun_energy_core_crystal', coreGeo, matCore, false));
    coreGeo.dispose();

    // 5. Optional Underslung-Side Rotary Ammo Drum & Belt Chute
    if (L.hasAmmoDrum) {
        const drumGeo = makeLatheProfile([
            [0, -L.drumLen * 0.5], [L.rDrum * 0.88, -L.drumLen * 0.5], [L.rDrum, -L.drumLen * 0.42],
            [L.rDrum, L.drumLen * 0.42], [L.rDrum * 0.88, L.drumLen * 0.5], [0, L.drumLen * 0.5]
        ], 18);
        const drumMesh = markNamedPart(makeMesh('gun_ammo_drum', drumGeo, matArmor));
        drumMesh.rotation.x = Math.PI * 0.5;
        drumMesh.position.set(L.drumX, L.drumY, L.drumZ);
        animGroup.add(drumMesh);
        drumGeo.dispose();

        const drumBandGeo = makeLatheProfile([
            [0, -0.016 * S], [L.rDrum * 1.05, -0.016 * S], [L.rDrum * 1.05, 0.016 * S], [0, 0.016 * S]
        ], 18);
        const drumBand = makeMesh('gun_ammo_drum_band', drumBandGeo, matBrass);
        drumBand.rotation.x = Math.PI * 0.5;
        drumBand.position.set(L.drumX, L.drumY, L.drumZ);
        animGroup.add(drumBand);
        drumBandGeo.dispose();

        const chuteGeo = makeTaperedTube([
            [L.drumX - 0.012 * S, L.drumY + L.rDrum * 0.72, L.drumZ],
            [L.drumX * 0.72, L.barrelCenterY - 0.015 * S, L.drumZ + 0.005 * S],
            [L.recvW * 0.42, L.barrelCenterY - 0.012 * S, L.drumZ + 0.005 * S]
        ], [0.026 * S, 0.024 * S, 0.022 * S], 10, 8, { profile: 'rect', aspect: 1.55 });
        const chuteMesh = markNamedPart(makeMesh('gun_ammo_feed_chute', chuteGeo, matBrass));
        animGroup.add(chuteMesh);
        chuteGeo.dispose();

        makeStrutBetween('gun_drum_mount_strut', [L.recvW * 0.36, L.barrelCenterY - 0.068 * S, L.drumZ - 0.045 * S], [L.drumX - 0.02 * S, L.drumY + 0.02 * S, L.drumZ - 0.045 * S], 0.014 * S, matFrame, { embed: 0.016 * S, parent: animGroup });

        const dialMat = makeCanvasDecal('mat_gun_ammo_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#1C222B';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = 14;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, -Math.PI * 0.75, Math.PI * 0.45);
            ctx2d.stroke();
            ctx2d.fillStyle = '#EEF5FB';
            ctx2d.font = 'bold 48px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('999', w * 0.5, h * 0.52, w * 0.56);
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.9, nightUseAccent: true });
        mountSurfaceDecal('gun_ammo_dial_decal', drumMesh, dialMat, [L.rDrum * 1.48, L.rDrum * 1.48], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 6. Tactical Receiver Decals & Chunky 1.5x Rivets
    const hudDecalMat = makeCanvasDecal('mat_gun_hud_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = pal.brass;
        ctx2d.fillRect(26, 26, w * 0.24, 18);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(`MK-${barrelCount}V`, 28, h * 0.56, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, h - 42, w * 0.62, 14);
    }, { width: 512, height: 256, roughness: 0.26, metalness: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.75, nightUseAccent: true });
    mountSurfaceDecal('gun_receiver_decal_l', recvMesh, hudDecalMat, [0.115 * S, 0.056 * S], {
        face: '+x', offsetUV: [-0.088 * S, 0.022 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-0.11 * S, 0.11 * S]) {
            const riv = makeMesh(`gun_recv_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.recvW * 0.5 + 0.002 * S), L.barrelCenterY - 0.048 * S, L.recvZ + sz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 7. Recoil Slide & Spinning Rotary Barrel Cluster (strictly +Z, zero bore obstruction)
    const recoilSlidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelCenterY, L.barrelStartZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));

    const barrelRotorPivot = markNamedPart(mountPivotAtLocal('barrel_rotor_pivot', recoilSlidePivot, [0, 0, 0], {
        role: 'rotary_barrel', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 160, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const shaftGeo = makeLatheProfile([
        [0, -0.02 * S], [L.rShaft * 1.25, -0.02 * S], [L.rShaft, 0.04 * S],
        [L.rShaft, L.barrelLen - 0.04 * S], [L.rShaft * 0.72, L.barrelLen - 0.015 * S], [0, L.barrelLen - 0.015 * S]
    ], 12);
    const shaftMesh = makeMesh('gun_rotor_drive_shaft', shaftGeo, matFrame);
    shaftMesh.rotation.x = Math.PI * 0.5;
    barrelRotorPivot.add(shaftMesh);
    shaftGeo.dispose();

    const barrelGeo = makeLatheProfile([
        [0, -0.015 * S], [L.rBarrel * 1.18, -0.015 * S], [L.rBarrel * 1.18, 0.045 * S],
        [L.rBarrel, 0.065 * S], [L.rBarrel, L.barrelLen - 0.055 * S],
        [L.rBarrel * 1.22, L.barrelLen - 0.042 * S], [L.rBarrel * 1.22, L.barrelLen - 0.008 * S],
        [L.rBarrel * 0.85, L.barrelLen], [0, L.barrelLen]
    ], 10);
    for (let i = 0; i < L.barrelCount; i++) {
        const ang = (i / L.barrelCount) * Math.PI * 2;
        const bMesh = makeMesh(`gun_rotary_barrel_${i + 1}`, barrelGeo, matSteel);
        bMesh.rotation.x = Math.PI * 0.5;
        bMesh.position.set(Math.cos(ang) * L.rCluster, Math.sin(ang) * L.rCluster, 0);
        barrelRotorPivot.add(bMesh);
    }
    barrelGeo.dispose();

    const clampOuterR = L.rCluster + L.rBarrel * 1.38;
    const clampPts = [];
    const clampSegs = L.barrelCount * 2;
    for (let i = 0; i < clampSegs; i++) {
        const a = (i / clampSegs) * Math.PI * 2;
        const r = i % 2 === 0 ? clampOuterR : clampOuterR * 0.86;
        clampPts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    const clampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clampPts, 0.032 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    const clampZs = [0.055 * S, L.barrelLen * 0.52, L.barrelLen - 0.068 * S];
    for (let i = 0; i < clampZs.length; i++) {
        const cMat = i === 1 ? matArmor : matBrass;
        const cMesh = makeMesh(`gun_barrel_clamp_${i + 1}`, clampGeo, cMat);
        cMesh.position.set(0, 0, clampZs[i]);
        barrelRotorPivot.add(cMesh);
    }
    clampGeo.dispose();

    const heatRingGeo = new THREE.TorusGeometry(L.rCluster + L.rBarrel * 0.95, 0.0065 * S, 6, 18);
    const heatRing = makeMesh('gun_barrel_heat_ring', heatRingGeo, matCore, false);
    heatRing.position.set(0, 0, L.barrelLen * 0.52 + 0.022 * S);
    barrelRotorPivot.add(heatRing);
    heatRingGeo.dispose();

    // 8. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.handleTopY, L.recvZ + 0.09 * S], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('optic_rail', animGroup, [0, railY + 0.014 * S, L.recvZ - 0.05 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });
    addSocket('muzzle_fx', recoilSlidePivot, [0, 0, L.barrelLen + 0.012 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider([recvMesh, motorMesh, gripMesh], { name: 'col_gun_receiver', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(barrelRotorPivot, { name: 'col_gun_barrels', type: 'capsule', axis: 'z', parentNode: recoilSlidePivot, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}