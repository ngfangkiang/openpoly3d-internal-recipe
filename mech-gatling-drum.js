// Asset: mech_gatling_drum | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Z muzzle)

export const meta = {
    id: 'mech_gatling_drum',
    name: 'Mech Gatling Drum',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'rotary_barrels', 'energy_core'],
    sceneTags: ['weapon', 'gatling', 'mech', 'minigun', 'drum_mag', 'scifi', 'heavy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_olive', options: ['vanguard_olive', 'titan_slate', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.42, max: 0.74, step: 0.04 },
        drumScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        hasAmmoChute: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Rotary Drum', values: { colorway: 'vanguard_olive', accentColor: '', barrelLength: 0.56, drumScale: 1.0, hasAmmoChute: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Striker Short-Barrel', values: { colorway: 'titan_slate', accentColor: '', barrelLength: 0.42, drumScale: 0.82, hasAmmoChute: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Siege Heavy Vulcan', values: { colorway: 'hazard_amber', accentColor: '', barrelLength: 0.74, drumScale: 1.22, hasAmmoChute: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharged Night Vulcan', values: { colorway: 'titan_slate', accentColor: '#00E5FF', barrelLength: 0.60, drumScale: 1.05, hasAmmoChute: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Demolisher Stub-Drum', values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', barrelLength: 0.50, drumScale: 1.18, hasAmmoChute: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['scifi_assault_mech', 'ammo_crate_heavy', 'mech_shoulder_pod', 'tactical_ammo_belt'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCogPoints, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_olive', 'titan_slate', 'hazard_amber'], 'vanguard_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.42, 0.74, 0.56);
    const drumScale = clamp(options.drumScale, 0.82, 1.22, 1.0);
    const hasAmmoChute = options.hasAmmoChute !== undefined ? Boolean(options.hasAmmoChute) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, drumScale, hasAmmoChute, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper' });

    const PALETTES = {
        vanguard_olive: { primary: '#4E6248', trim: '#323842', steel: '#AEB9C6', brass: '#D4A24C', rubber: '#262A30', glow: '#FF9E2C' },
        titan_slate: { primary: '#4B5B70', trim: '#2A303A', steel: '#B8C4D0', brass: '#CFA052', rubber: '#23272E', glow: '#00E5FF' },
        hazard_amber: { primary: '#D48A28', trim: '#343942', steel: '#B4BECB', brass: '#DFB054', rubber: '#25292F', glow: '#FF5238' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.165 * S,
        rGrip: 0.024 * S,
        recW: 0.215 * S,
        recH: 0.175 * S,
        recD: 0.46 * S,
        recY: 0.125 * S,
        recZ: 0.11 * S,
        recFrontZ: 0.34 * S,
        recBackZ: -0.12 * S,
        rMotor: 0.072 * S,
        motorLen: 0.115 * S,
        barrelCenterY: 0.125 * S,
        barrelLen: barrelLength * S,
        rCluster: 0.056 * S,
        rBarrel: 0.017 * S,
        rDrum: 0.114 * drumScale * S,
        drumLen: 0.215 * drumScale * S,
        drumY: -0.048 * S - (drumScale - 1.0) * 0.045 * S,
        drumZ: 0.225 * S + (drumScale - 1.0) * 0.065 * S,
        handleTopY: 0.278 * S,
        handleZ: 0.16 * S,
        railTopY: 0.232 * S,
        railZ: -0.01 * S,
        recoilStroke: 0.042 * S
    });

    const matPrimary = makeMat('mat_gat_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.44, metalness: 0.10, hdrMetalness: 0.24, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_gat_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.80
    });
    const matSteel = makeMat('mat_gat_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_gat_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_gat_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matDrumBody = makeMat('mat_gat_drum', 'primary_surface', {
        color: pal.primary, roughness: 0.46, metalness: 0.12, hdrMetalness: 0.26, aoAxis: 'radial_y', microKind: 'panel_lines'
    });
    const matCore = makeMat('mat_gat_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gat_primary) matByName.mat_gat_primary.color.set(p.primary);
        if (matByName.mat_gat_drum) matByName.mat_gat_drum.color.set(p.primary);
        if (matByName.mat_gat_trim) matByName.mat_gat_trim.color.set(p.trim);
        if (matByName.mat_gat_steel) matByName.mat_gat_steel.color.set(p.steel);
        if (matByName.mat_gat_brass) matByName.mat_gat_brass.color.set(p.brass);
        if (matByName.mat_gat_core) {
            matByName.mat_gat_core.color.set(g);
            setDayEmissive(matByName.mat_gat_core, g, 0.35);
            setNightEmissive(matByName.mat_gat_core, g, 1.5);
        }
    });

    // 1. Grip & Rear Counterbalance Stock (strict grip-center at [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matRubber, metal: matTrim, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'gatling_pistol_grip'
    });
    gripRes.group.rotation.x = 0.16;
    animGroup.add(markNamedPart(gripRes.group));

    const gripBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.085 * S, 0.115 * S, 0.014 * S, 2, 2.5));
    const gripBridge = makeMesh('gatling_grip_bridge', gripBridgeGeo, matTrim);
    gripBridge.position.set(0, 0.058 * S, 0.01 * S);
    animGroup.add(gripBridge);
    gripBridgeGeo.dispose();

    const trigGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.018 * S, 0.025 * S], [0.088 * S, 0.025 * S], [0.095 * S, -0.028 * S],
        [0.018 * S, -0.036 * S], [0.018 * S, -0.022 * S], [0.076 * S, -0.016 * S],
        [0.072 * S, 0.012 * S], [0.018 * S, 0.012 * S]
    ], 0.022 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }));
    const trigGuard = makeMesh('gatling_trigger_guard', trigGuardGeo, matTrim);
    trigGuard.position.set(0, 0.018 * S, 0);
    animGroup.add(trigGuard);
    trigGuardGeo.dispose();

    const triggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.032 * S, 0.014 * S, 0.004 * S, 2, 2.4));
    const triggerMesh = makeMesh('gatling_trigger', triggerGeo, matBrass);
    triggerMesh.position.set(0, 0.018 * S, 0.048 * S);
    triggerMesh.rotation.x = -0.25;
    animGroup.add(triggerMesh);
    triggerGeo.dispose();

    // 2. Main Armored Receiver & Electric Drive Motor
    const recGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH, L.recD, 0.028 * S, 2, 2.55), 0.12);
    const receiver = markNamedPart(makeMesh('gatling_receiver', recGeo, matPrimary));
    receiver.position.set(0, L.recY, L.recZ);
    animGroup.add(receiver);
    recGeo.dispose();

    const topSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.72, 0.042 * S, L.recD * 0.88, 0.012 * S, 2, 2.45));
    const topSpine = makeMesh('gatling_top_spine', topSpineGeo, matTrim);
    topSpine.position.set(0, L.recY + L.recH * 0.5 + 0.012 * S, L.recZ - 0.01 * S);
    animGroup.add(topSpine);
    topSpineGeo.dispose();

    const frontBulkheadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 1.06, L.recH * 1.04, 0.068 * S, 0.018 * S, 2, 2.5));
    const frontBulkhead = markNamedPart(makeMesh('gatling_front_bulkhead', frontBulkheadGeo, matTrim));
    frontBulkhead.position.set(0, L.recY, L.recFrontZ - 0.018 * S);
    animGroup.add(frontBulkhead);
    frontBulkheadGeo.dispose();

    // Side recessed cooling panels (strictly proud of receiver side walls)
    const louverGeoL = bakeConvexEdgeHighlight(makeRecessedPanel(0.024 * S, 0.088 * S, 0.21 * S, 0.014 * S, 0.012 * S, 0.004 * S, { face: '+x' }));
    const louverL = makeMesh('gatling_louver_l', louverGeoL, matTrim);
    louverL.position.set(L.recW * 0.5 + 0.008 * S, L.recY + 0.008 * S, L.recZ - 0.03 * S);
    animGroup.add(louverL);
    louverGeoL.dispose();

    const louverGeoR = bakeConvexEdgeHighlight(makeRecessedPanel(0.024 * S, 0.088 * S, 0.16 * S, 0.014 * S, 0.012 * S, 0.004 * S, { face: '-x' }));
    const louverR = makeMesh('gatling_louver_r', louverGeoR, matTrim);
    louverR.position.set(-(L.recW * 0.5 + 0.008 * S), L.recY + 0.008 * S, L.recZ + 0.075 * S);
    animGroup.add(louverR);
    louverGeoR.dispose();

    // Rear electric drive motor housing (watertight lathe, z < grip)
    const motorGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rMotor * 0.86, 0], [L.rMotor, 0.014 * S], [L.rMotor, L.motorLen * 0.65],
        [L.rMotor * 0.84, L.motorLen * 0.82], [L.rMotor * 0.62, L.motorLen], [0, L.motorLen]
    ], 16));
    const motorMesh = markNamedPart(makeMesh('gatling_drive_motor', motorGeo, matSteel));
    motorMesh.rotation.x = -Math.PI * 0.5;
    motorMesh.position.set(0, L.recY + 0.005 * S, L.recBackZ + 0.02 * S);
    animGroup.add(motorMesh);
    motorGeo.dispose();

    const stockPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.125 * S, 0.032 * S, 0.012 * S, 2, 2.4));
    const stockPad = makeMesh('gatling_rear_bumper', stockPadGeo, matRubber);
    stockPad.position.set(0, L.recY + 0.005 * S, L.recBackZ - L.motorLen + 0.018 * S);
    animGroup.add(stockPad);
    stockPadGeo.dispose();

    // Top chainsaw carry handle (two-handed hip-fire offhand grip) & Picatinny optic rail
    const handleGroup = markNamedPart(makeGroup('gatling_carry_handle'));
    const handlePts = [
        [0, L.recY + L.recH * 0.45, L.handleZ - 0.11 * S],
        [0, L.handleTopY, L.handleZ - 0.08 * S],
        [0, L.handleTopY, L.handleZ + 0.085 * S],
        [0, L.recY + L.recH * 0.45, L.handleZ + 0.115 * S]
    ];
    const handleTubeGeo = bakeConvexEdgeHighlight(makeTaperedTube(handlePts, 0.017 * S, 18, 10, { profile: 'round' }));
    handleGroup.add(makeMesh('gatling_handle_bar', handleTubeGeo, matTrim));
    handleTubeGeo.dispose();

    const handleWrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.042 * S, 0.125 * S, 0.014 * S, 2, 2.4));
    const handleWrap = makeMesh('gatling_handle_grip', handleWrapGeo, matRubber);
    handleWrap.position.set(0, L.handleTopY, L.handleZ + 0.002 * S);
    handleGroup.add(handleWrap);
    handleWrapGeo.dispose();
    animGroup.add(handleGroup);

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.145 * S, 0.005 * S, 2, 2.5));
    const opticRail = markNamedPart(makeMesh('gatling_optic_rail', railGeo, matTrim));
    opticRail.position.set(0, L.railTopY - 0.01 * S, L.railZ);
    animGroup.add(opticRail);
    railGeo.dispose();

    // 3. Thermal Capacitor Core (core_pivot on -X receiver cheek for hero asymmetry)
    const coreBayGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.058 * S, 0.022 * S], [0.044 * S, 0.036 * S], [0, 0.036 * S]
    ], 12));
    const coreBay = makeMesh('gatling_core_housing', coreBayGeo, matTrim);
    coreBay.rotation.z = Math.PI * 0.5;
    coreBay.position.set(-(L.recW * 0.5 - 0.008 * S), L.recY + 0.006 * S, L.recZ - 0.075 * S);
    animGroup.add(coreBay);
    coreBayGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [-(L.recW * 0.5 + 0.026 * S), L.recY + 0.006 * S, L.recZ - 0.075 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
    corePivot.add(makeMesh('gatling_thermal_core', coreGemGeo, matCore, false));
    coreGemGeo.dispose();

    // 4. Heavy Underslung Rotary Ammo Drum
    const drumGroup = markNamedPart(makeGroup('gatling_ammo_drum'));
    drumGroup.position.set(0, L.drumY, L.drumZ);
    animGroup.add(drumGroup);

    const halfDL = L.drumLen * 0.5;
    const drumShellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -halfDL], [L.rDrum * 0.78, -halfDL], [L.rDrum * 0.94, -halfDL + 0.018 * S],
        [L.rDrum, -halfDL + 0.034 * S], [L.rDrum, halfDL - 0.034 * S],
        [L.rDrum * 0.94, halfDL - 0.018 * S], [L.rDrum * 0.78, halfDL], [0, halfDL]
    ], 22), 0.10);
    const drumShell = markNamedPart(makeMesh('gatling_drum_casing', drumShellGeo, matDrumBody));
    drumShell.rotation.x = Math.PI * 0.5;
    drumGroup.add(drumShell);
    drumShellGeo.dispose();

    // Drum reinforcement bands & bottom armored skid
    const drumBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S], [L.rDrum * 1.05, -0.014 * S], [L.rDrum * 1.06, 0], [L.rDrum * 1.05, 0.014 * S], [0, 0.014 * S]
    ], 20));
    for (const sz of [-0.58, 0.58]) {
        const band = makeMesh(`drum_band_${sz > 0 ? 'f' : 'b'}`, drumBandGeo, matTrim);
        band.rotation.x = Math.PI * 0.5;
        band.position.set(0, 0, sz * halfDL);
        drumGroup.add(band);
    }
    drumBandGeo.dispose();

    const drumSkidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rDrum * 1.12, 0.032 * S, L.drumLen * 0.86, 0.010 * S, 2, 2.4));
    const drumSkid = makeMesh('gatling_drum_skid', drumSkidGeo, matRubber);
    drumSkid.position.set(0, -(L.rDrum - 0.008 * S), 0);
    drumGroup.add(drumSkid);
    drumSkidGeo.dispose();

    // Heavy twin structural cradle brackets locking drum into receiver (zero floating)
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.84, 0.095 * S, L.drumLen * 0.62, 0.014 * S, 2, 2.5));
    const cradleMesh = makeMesh('gatling_drum_cradle', cradleGeo, matTrim);
    cradleMesh.position.set(0, L.rDrum * 0.86, 0);
    drumGroup.add(cradleMesh);
    cradleGeo.dispose();

    // Front drum circular dial cap (for 512px round counter decal)
    const dialCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rDrum * 0.76, 0], [L.rDrum * 0.72, 0.018 * S], [0, 0.018 * S]
    ], 18));
    const dialCap = markNamedPart(makeMesh('gatling_drum_front_cap', dialCapGeo, matTrim));
    dialCap.rotation.x = Math.PI * 0.5;
    dialCap.position.set(0, 0, halfDL - 0.004 * S);
    drumGroup.add(dialCap);
    dialCapGeo.dispose();

    const rearHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rDrum * 0.56, 0], [L.rDrum * 0.48, 0.022 * S], [0, 0.022 * S]
    ], 16));
    const rearHub = makeMesh('gatling_drum_rear_cap', rearHubGeo, matBrass);
    rearHub.rotation.x = -Math.PI * 0.5;
    rearHub.position.set(0, 0, -(halfDL - 0.004 * S));
    drumGroup.add(rearHub);
    rearHubGeo.dispose();

    // 5. Optional Structure Knob: Armored Ammo Feed Chute + Visible Brass 30mm Belt + Top Shroud
    if (hasAmmoChute) {
        const chuteGroup = markNamedPart(makeGroup('gatling_ammo_chute'));
        const chutePts = [
            [L.rDrum * 0.86, L.drumY + 0.015 * S, L.drumZ],
            [L.rDrum * 1.18, L.drumY + 0.075 * S, L.drumZ - 0.02 * S],
            [L.recW * 0.62, L.recY - 0.015 * S, L.recZ + 0.075 * S],
            [L.recW * 0.44, L.recY, L.recZ + 0.075 * S]
        ];
        const chuteGeo = bakeConvexEdgeHighlight(makeTaperedTube(chutePts, 0.036 * S, 16, 8, {
            profile: 'rect', aspect: 1.45, normalHint: [0, 0, 1]
        }));
        chuteGroup.add(makeMesh('gatling_feed_chute', chuteGeo, matTrim));
        chuteGeo.dispose();

        // Chunky visible brass 30mm shell casings marching along chute outer ribs
        const shellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.026 * S], [0.009 * S, -0.026 * S], [0.009 * S, 0.010 * S],
            [0.005 * S, 0.022 * S], [0, 0.028 * S]
        ], 8));
        for (let i = 0; i < 6; i++) {
            const t = (i + 0.5) / 6;
            const yShell = L.drumY + 0.02 * S + t * (L.recY - L.drumY - 0.025 * S);
            const xShell = L.rDrum * 0.96 + Math.sin(t * Math.PI) * 0.032 * S + (L.recW * 0.5 - L.rDrum * 0.96) * t;
            const zShell = L.drumZ + (L.recZ + 0.075 * S - L.drumZ) * t;
            const shell = makeMesh(`gatling_ammo_shell_${i}`, shellGeo, matBrass);
            shell.position.set(xShell + 0.022 * S, yShell, zShell);
            shell.rotation.x = Math.PI * 0.5;
            chuteGroup.add(shell);
        }
        shellGeo.dispose();

        // Forward upper heat-shield shroud mounted on front bulkhead (clear of +Z bore)
        const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.78, 0.036 * S, 0.155 * S, 0.010 * S, 2, 2.4));
        const shroudMesh = makeMesh('gatling_thermal_shroud', shroudGeo, matPrimary);
        shroudMesh.position.set(0, L.barrelCenterY + L.rCluster + 0.044 * S, L.recFrontZ + 0.082 * S);
        chuteGroup.add(shroudMesh);
        shroudGeo.dispose();

        makeStrutBetween('shroud_brace_l',
            [L.recW * 0.34, L.barrelCenterY + 0.045 * S, L.recFrontZ],
            [L.recW * 0.32, L.barrelCenterY + L.rCluster + 0.040 * S, L.recFrontZ + 0.125 * S],
            0.012 * S, matTrim, { embed: 0.012 * S, parent: chuteGroup });
        makeStrutBetween('shroud_brace_r',
            [-L.recW * 0.34, L.barrelCenterY + 0.045 * S, L.recFrontZ],
            [-L.recW * 0.32, L.barrelCenterY + L.rCluster + 0.040 * S, L.recFrontZ + 0.125 * S],
            0.012 * S, matTrim, { embed: 0.012 * S, parent: chuteGroup });

        animGroup.add(chuteGroup);
    }

    // 6. Recoil Slide Pivot (-Z prismatic_slide) -> Rotary 6-Barrel Cluster (barrel_rotor_pivot)
    const recoilSlidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelCenterY, L.recFrontZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.025 * S], [L.rCluster + 0.036 * S, -0.025 * S], [L.rCluster + 0.038 * S, 0.022 * S],
        [L.rCluster + 0.028 * S, 0.042 * S], [0, 0.042 * S]
    ], 18));
    const collarMesh = makeMesh('gatling_barrel_collar', collarGeo, matTrim);
    collarMesh.rotation.x = Math.PI * 0.5;
    recoilSlidePivot.add(collarMesh);
    collarGeo.dispose();

    const barrelRotorPivot = markNamedPart(mountPivotAtLocal('barrel_rotor_pivot', recoilSlidePivot, [0, 0, 0.025 * S], {
        role: 'rotor_spin', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 180, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    // Central drive spindle (centered strictly at [0, 0])
    const spindleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.02 * S], [0.022 * S, -0.02 * S], [0.020 * S, L.barrelLen * 0.92],
        [0.014 * S, L.barrelLen * 0.96], [0, L.barrelLen * 0.96]
    ], 12));
    const spindleMesh = makeMesh('gatling_central_spindle', spindleGeo, matSteel);
    spindleMesh.rotation.x = Math.PI * 0.5;
    barrelRotorPivot.add(spindleMesh);
    spindleGeo.dispose();

    // 6 heavy rotary barrels (rotation-invariant radial_y AO on lathe geometry)
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.015 * S], [L.rBarrel * 1.18, -0.015 * S], [L.rBarrel * 1.18, L.barrelLen * 0.16],
        [L.rBarrel, L.barrelLen * 0.20], [L.rBarrel * 0.92, L.barrelLen * 0.88],
        [L.rBarrel * 1.22, L.barrelLen * 0.91], [L.rBarrel * 1.22, L.barrelLen],
        [L.rBarrel * 0.52, L.barrelLen], [0, L.barrelLen - 0.012 * S]
    ], 10));
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const bMesh = makeMesh(`gatling_barrel_${i}`, barrelGeo, matSteel);
        bMesh.rotation.x = Math.PI * 0.5;
        bMesh.position.set(Math.cos(ang) * L.rCluster, Math.sin(ang) * L.rCluster, 0);
        barrelRotorPivot.add(bMesh);
    }
    barrelGeo.dispose();

    // 2 cog-profile rotary barrel clamp discs (mid & muzzle clamps)
    const clampPts = makeCogPoints(6, L.rCluster + L.rBarrel * 1.48, L.rCluster + L.rBarrel * 0.85, 0.52);
    const clampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clampPts, 0.032 * S, 0.005 * S, {
        axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2
    }), 0.12);
    for (const [idx, zFrac] of [0.46, 0.84].entries()) {
        const clampDisc = makeMesh(`gatling_barrel_clamp_${idx}`, clampGeo, idx === 1 ? matBrass : matTrim);
        clampDisc.position.set(0, 0, L.barrelLen * zFrac);
        barrelRotorPivot.add(clampDisc);
    }
    clampGeo.dispose();

    // Chunky 1.6x vinyl rivets along receiver shoulders
    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-0.14, 0.02, 0.18]) {
            const riv = makeMesh(`rec_rivet_${sx > 0 ? 'l' : 'r'}_${Math.round((sz + 0.2) * 100)}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.recW * 0.48), L.recY + L.recH * 0.44, L.recZ + sz * S);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 7. 512px Canvas Decals (Circular Drum Round-Counter Dial + Receiver Hazard Stencil)
    const drumDialMat = makeCanvasDecal('mat_gat_drum_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.34, -Math.PI * 0.75, Math.PI * 0.45);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 72px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('900', cx, cy - 12, w * 0.56);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('30MM AP', cx, cy + 54, w * 0.56);
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.24, metalness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });
    const dialDiam = L.rDrum * 1.32;
    mountSurfaceDecal('gatling_drum_dial_decal', dialCap, drumDialMat, [dialDiam, dialDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: drumGroup
    });

    const stencilMat = makeCanvasDecal('mat_gat_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.primary;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E2228';
        ctx2d.fillRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#E8A838';
        for (let x = -h; x < w; x += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h - 14);
            ctx2d.lineTo(x + 24, h - 14);
            ctx2d.lineTo(x + 48, h - 54);
            ctx2d.lineTo(x + 24, h - 54);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF3F8';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GAU-6M', w * 0.5, h * 0.36, w * 0.82);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.14 });
    mountSurfaceDecal('gatling_receiver_stencil', receiver, stencilMat, [0.145 * S, 0.072 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, offsetUV: [0.065 * S, 0.042 * S], parent: animGroup
    });

    // 8. Blind-Plug Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.handleTopY, L.handleZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('optic_rail', animGroup, [0, L.railTopY, L.railZ], [0, 0, 0], { accepts: ['prop_small', 'tool'] });
    addSocket('muzzle_fx', recoilSlidePivot, [0, 0, L.barrelLen + 0.032 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider([receiver, drumGroup, frontBulkhead], { name: 'col_gatling_body', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(barrelRotorPivot, { name: 'col_gatling_barrels', type: 'capsule', axis: 'z', parentNode: recoilSlidePivot, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}