// Asset: quad_barrel_rotary_chaingun | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Z muzzle)
export const meta = {
    id: 'quad_barrel_rotary_chaingun',
    name: 'Quad-Barrel Rotary Chaingun',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_required', 'rotary_barrels', 'energy_core'],
    sceneTags: ['weapon', 'chaingun', 'minigun', 'rotary', 'scifi', 'heavy', 'trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.42, max: 0.72, step: 0.06 },
        drumScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'full_heavy', options: ['stripped', 'shielded', 'full_heavy'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vanguard Heavy Rotary',
            values: { rarity: 'legendary', accentColor: '', barrelLength: 0.56, drumScale: 1.0, attachmentStyle: 'full_heavy', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stripped Assault Rotary',
            values: { rarity: 'rare', accentColor: '', barrelLength: 0.42, drumScale: 0.80, attachmentStyle: 'stripped', nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Siege Suppression Cannon',
            values: { rarity: 'legendary', accentColor: '', barrelLength: 0.72, drumScale: 1.25, attachmentStyle: 'full_heavy', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Overcharged Night Rotary',
            values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.60, drumScale: 1.05, attachmentStyle: 'full_heavy', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Breacher Shielded Rotary',
            values: { rarity: 'epic', accentColor: '#FF9E2C', barrelLength: 0.48, drumScale: 0.90, attachmentStyle: 'shielded', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['heavy_trooper_armor', 'tactical_ammo_backpack', 'plasma_pulse_carbine', 'military_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.42, 0.72, 0.56);
    const drumScale = clamp(options.drumScale, 0.80, 1.25, 1.0);
    const attachmentStyle = pick(options.attachmentStyle, ['stripped', 'shielded', 'full_heavy'], 'full_heavy');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, drumScale, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        rare: { armor: '#4B5B6E', steel: '#B4C0CC', dark: '#2E343E', brass: '#B68C48', grip: '#252930', glow: '#2F81F7' },
        epic: { armor: '#473D64', steel: '#B8C4D4', dark: '#252332', brass: '#D4A24C', grip: '#22212A', glow: '#A371F7' },
        legendary: { armor: '#3B4856', steel: '#C8D2DC', dark: '#282E36', brass: '#D8A64A', grip: '#24282E', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasShieldAndHandle = attachmentStyle === 'shielded' || attachmentStyle === 'full_heavy';
    const hasAmmoDrum = attachmentStyle === 'full_heavy';

    const L = strictLayout({
        S,
        gripLen: 0.16 * S,
        rGrip: 0.025 * S,
        barrelAxisY: 0.165 * S,
        recW: 0.160 * S,
        recH: 0.165 * S,
        recL: 0.360 * S,
        recCenterZ: 0.060 * S,
        rMotor: 0.068 * S,
        motorLen: 0.155 * S,
        motorStartZ: -0.105 * S,
        rTrunnion: 0.088 * S,
        trunnionLen: 0.085 * S,
        barrelStartZ: 0.255 * S,
        barrelLen: barrelLength * S,
        rBarrelOrbit: 0.044 * S,
        rBarrel: 0.0175 * S,
        rClamp: 0.069 * S,
        recoilStroke: 0.032 * S,
        muzzleZ: (0.255 + barrelLength) * S,
        rDrum: 0.092 * S * drumScale,
        drumW: 0.115 * S,
        handleTopY: 0.345 * S
    });

    const matArmor = makeMat('mat_cg_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.54,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_cg_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matDark = makeMat('mat_cg_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.80
    });
    const matBrass = makeMat('mat_cg_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGrip = makeMat('mat_cg_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matEmissive = makeMat('mat_cg_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cg_armor) matByName.mat_cg_armor.color.set(p.armor);
        if (matByName.mat_cg_steel) matByName.mat_cg_steel.color.set(p.steel);
        if (matByName.mat_cg_brass) matByName.mat_cg_brass.color.set(p.brass);
        if (matByName.mat_cg_emissive) {
            matByName.mat_cg_emissive.color.set(g);
            setDayEmissive(matByName.mat_cg_emissive, g, 0.35);
            setNightEmissive(matByName.mat_cg_emissive, g, 1.45);
        }
    });

    // 1. Rear Tactical Grip (locked at [0, 0, 0]) & Trigger Assembly
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matDark, gem: matEmissive }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'chaingun_rear_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const gripAdapterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.125 * S, 0.012 * S, 2, 2.5));
    const gripAdapter = markNamedPart(makeMesh('grip_receiver_tang', gripAdapterGeo, matDark));
    gripAdapter.position.set(0, 0.078 * S, 0.022 * S);
    animGroup.add(gripAdapter);
    gripAdapterGeo.dispose();

    const guardPts = [
        [0.012 * S, 0.088 * S], [0.098 * S, 0.088 * S], [0.098 * S, 0.008 * S],
        [0.012 * S, -0.018 * S], [0.012 * S, -0.002 * S], [0.082 * S, 0.020 * S],
        [0.082 * S, 0.072 * S], [0.012 * S, 0.072 * S]
    ];
    const trigGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.026 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }));
    const trigGuard = makeMesh('trigger_guard', trigGuardGeo, matDark);
    trigGuard.position.set(0, 0, 0);
    animGroup.add(trigGuard);
    trigGuardGeo.dispose();

    const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.036 * S, 0.074 * S], [0.054 * S, 0.074 * S], [0.044 * S, 0.030 * S], [0.028 * S, 0.036 * S]
    ], 0.012 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1 }));
    const triggerMesh = makeMesh('trigger_blade', triggerGeo, matBrass);
    animGroup.add(triggerMesh);
    triggerGeo.dispose();

    // 2. Main Heavy Receiver Chassis & Armored Side Cowlings
    const recCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.88, L.recH * 0.92, L.recL, 0.018 * S, 2, 2.55));
    const recCore = markNamedPart(makeMesh('receiver_core', recCoreGeo, matDark));
    recCore.position.set(0, L.barrelAxisY, L.recCenterZ);
    animGroup.add(recCore);
    recCoreGeo.dispose();

    const sideCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.recH * 0.84, L.recL * 0.86, 0.009 * S, 2, 2.5));
    let cheekMeshL = null;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`receiver_cheek_${tag}`, sideCheekGeo, matArmor));
        cheek.position.set(sx * (L.recW * 0.44), L.barrelAxisY + 0.006 * S, L.recCenterZ + 0.008 * S);
        animGroup.add(cheek);
        if (sx > 0) cheekMeshL = cheek;

        const ventGeo = makeRecessedPanel(0.022 * S, 0.062 * S, 0.120 * S, 0.010 * S, 0.014 * S, 0.003 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const vent = makeMesh(`receiver_cooling_bay_${tag}`, ventGeo, matDark);
        vent.position.set(sx * (L.recW * 0.515), L.barrelAxisY - 0.018 * S, L.recCenterZ + 0.072 * S);
        animGroup.add(vent);
        ventGeo.dispose();

        const glowStripGeo = makeRoundedBox(0.008 * S, 0.016 * S, 0.088 * S, 0.003 * S, 1, 2.2);
        const glowStrip = makeMesh(`receiver_vent_glow_${tag}`, glowStripGeo, matEmissive, false);
        glowStrip.position.set(sx * (L.recW * 0.512), L.barrelAxisY - 0.018 * S, L.recCenterZ + 0.072 * S);
        animGroup.add(glowStrip);
        glowStripGeo.dispose();
    }
    sideCheekGeo.dispose();

    // Top Armored Shroud & Tactical Rail
    const topDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.74, 0.036 * S, L.recL * 0.90, 0.010 * S, 2, 2.5));
    const topDeck = markNamedPart(makeMesh('receiver_top_deck', topDeckGeo, matArmor));
    topDeck.position.set(0, L.barrelAxisY + L.recH * 0.48, L.recCenterZ + 0.005 * S);
    animGroup.add(topDeck);
    topDeckGeo.dispose();

    const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.018 * S, 0.240 * S, 0.004 * S, 1, 2.5));
    const railBase = makeMesh('top_optic_rail', railBaseGeo, matDark);
    railBase.position.set(0, L.barrelAxisY + L.recH * 0.58, L.recCenterZ + 0.010 * S);
    animGroup.add(railBase);
    railBaseGeo.dispose();

    const railLugGeo = makeRoundedBox(0.050 * S, 0.010 * S, 0.016 * S, 0.002 * S, 1, 2.4);
    for (let i = 0; i < 6; i++) {
        const lug = makeMesh(`rail_lug_${i + 1}`, railLugGeo, matSteel);
        lug.position.set(0, L.barrelAxisY + L.recH * 0.625, L.recCenterZ - 0.085 * S + i * 0.036 * S);
        animGroup.add(lug);
    }
    railLugGeo.dispose();

    // Receiver Rivets
    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const [idx, rz] of [-0.075 * S, 0.175 * S].entries()) {
            const riv = makeMesh(`receiver_rivet_${sx > 0 ? 'l' : 'r'}_${idx + 1}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.recW * 0.525), L.barrelAxisY + 0.056 * S, L.recCenterZ + rz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 512px Tactical Telemetry & Serial Decal on +X Cheek
    const hudDecalMat = makeCanvasDecal('mat_cg_hud_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 54px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('M4-ROTARY', 32, 86, w - 64);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('RPM: 3600', 32, 142, w - 64);
        for (let b = 0; b < 8; b++) {
            ctx2d.fillStyle = b < 6 ? glowHex : '#3A424E';
            ctx2d.fillRect(32 + b * 54, 174, 42, 46);
        }
    }, {
        width: 512, height: 256, roughness: 0.22, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.65 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });
    if (cheekMeshL) {
        mountSurfaceDecal('receiver_telemetry_plate', cheekMeshL, hudDecalMat, [0.135 * S, 0.068 * S], {
            face: '+x', offsetUV: [-0.068 * S, 0.008 * S], surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 3. Rear Electric Drive Motor Drum & Back-3/4 Cooling Fins
    const motorProfile = [
        [0, 0], [L.rMotor * 0.96, 0], [L.rMotor, 0.016 * S], [L.rMotor, L.motorLen * 0.74],
        [L.rMotor * 0.86, L.motorLen * 0.86], [L.rMotor * 0.72, L.motorLen * 0.96],
        [L.rMotor * 0.42, L.motorLen], [0, L.motorLen]
    ];
    const motorGeo = bakeConvexEdgeHighlight(makeLatheProfile(motorProfile, lodSeg(18, 12)));
    const motorDrum = markNamedPart(makeMesh('rear_drive_motor', motorGeo, matDark));
    motorDrum.position.set(0, L.barrelAxisY, L.motorStartZ);
    motorDrum.rotation.x = -Math.PI * 0.5;
    animGroup.add(motorDrum);
    motorGeo.dispose();

    const motorCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rMotor * 0.56, 0], [L.rMotor * 0.56, 0.018 * S], [L.rMotor * 0.34, 0.026 * S], [0, 0.026 * S]
    ], lodSeg(14, 10)));
    const motorCap = makeMesh('rear_motor_endcap', motorCapGeo, matBrass);
    motorCap.position.set(0, L.barrelAxisY, L.motorStartZ - L.motorLen + 0.008 * S);
    motorCap.rotation.x = -Math.PI * 0.5;
    animGroup.add(motorCap);
    motorCapGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.036 * S, L.motorLen * 0.68, 0.005 * S, 1, 2.4));
    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * Math.PI * 0.5;
        const fin = makeMesh(`motor_cooling_fin_${i + 1}`, finGeo, matArmor);
        fin.position.set(
            Math.cos(ang) * (L.rMotor * 0.88),
            L.barrelAxisY + Math.sin(ang) * (L.rMotor * 0.88),
            L.motorStartZ - L.motorLen * 0.44
        );
        fin.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(fin);
    }
    finGeo.dispose();

    // 4. Energy Core Power Cell (core_pivot)
    const coreSocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.062 * S, 0.068 * S, 0.010 * S, 2, 2.5));
    const coreSocket = makeMesh('energy_core_housing', coreSocketGeo, matDark);
    coreSocket.position.set(0, L.barrelAxisY + L.recH * 0.34, L.motorStartZ - 0.028 * S);
    animGroup.add(coreSocket);
    coreSocketGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.barrelAxisY + L.recH * 0.48, L.motorStartZ - 0.028 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    corePivot.add(makeMesh('power_capacitor_core', coreGemGeo, matEmissive, false));
    coreGemGeo.dispose();

    // 5. Front Stationary Trunnion Gearbox Collar
    const trunnionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rTrunnion * 0.92, 0], [L.rTrunnion, 0.016 * S],
        [L.rTrunnion, L.trunnionLen * 0.72], [L.rTrunnion * 0.86, L.trunnionLen], [0, L.trunnionLen]
    ], lodSeg(18, 12)));
    const trunnionMesh = markNamedPart(makeMesh('front_trunnion_collar', trunnionGeo, matSteel));
    trunnionMesh.position.set(0, L.barrelAxisY, L.recCenterZ + L.recL * 0.44);
    trunnionMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(trunnionMesh);
    trunnionGeo.dispose();

    // 6. Recoil Slide Pivot (-Z prismatic_slide) -> Rotary Barrel Cluster Pivot (+Z continuous spin)
    const recoilSlidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelAxisY, L.barrelStartZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const breechCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S], [L.rClamp * 1.06, -0.022 * S], [L.rClamp * 1.06, 0.028 * S], [L.rClamp * 0.94, 0.036 * S], [0, 0.036 * S]
    ], lodSeg(16, 10)));
    const breechCollar = makeMesh('recoil_breech_collar', breechCollarGeo, matDark);
    breechCollar.rotation.x = Math.PI * 0.5;
    recoilSlidePivot.add(breechCollar);
    breechCollarGeo.dispose();

    const barrelRotorPivot = markNamedPart(mountPivotAtLocal('barrel_rotor_pivot', recoilSlidePivot, [0, 0, 0], {
        role: 'barrel_spin', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 120, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    // Central Drive Spindle
    const spindleLen = L.barrelLen * 0.90;
    const spindleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, spindleLen * 0.92], [0.014 * S, spindleLen], [0, spindleLen]
    ], lodSeg(12, 8)));
    const spindle = makeMesh('rotary_drive_spindle', spindleGeo, matDark);
    spindle.rotation.x = Math.PI * 0.5;
    barrelRotorPivot.add(spindle);
    spindleGeo.dispose();

    // Quad Barrels + Vented Muzzle Collars
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBarrel * 1.18, 0], [L.rBarrel * 1.18, 0.06 * S],
        [L.rBarrel, 0.08 * S], [L.rBarrel, L.barrelLen - 0.045 * S],
        [L.rBarrel * 1.14, L.barrelLen - 0.038 * S], [L.rBarrel * 1.14, L.barrelLen],
        [L.rBarrel * 0.62, L.barrelLen], [L.rBarrel * 0.62, L.barrelLen - 0.018 * S], [0, L.barrelLen - 0.018 * S]
    ], lodSeg(14, 10)));
    const muzzleCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBarrel * 1.32, 0], [L.rBarrel * 1.32, 0.036 * S], [L.rBarrel * 1.12, 0.042 * S], [0, 0.042 * S]
    ], lodSeg(12, 8)));

    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * Math.PI * 0.5;
        const bx = Math.cos(ang) * L.rBarrelOrbit;
        const by = Math.sin(ang) * L.rBarrelOrbit;

        const barrel = markNamedPart(makeMesh(`rotary_barrel_${i + 1}`, barrelGeo, matSteel));
        barrel.position.set(bx, by, 0);
        barrel.rotation.x = Math.PI * 0.5;
        barrelRotorPivot.add(barrel);

        const collar = makeMesh(`muzzle_collar_${i + 1}`, muzzleCollarGeo, matDark);
        collar.position.set(bx, by, L.barrelLen - 0.068 * S);
        collar.rotation.x = Math.PI * 0.5;
        barrelRotorPivot.add(collar);
    }
    barrelGeo.dispose();
    muzzleCollarGeo.dispose();

    // 3 Sculpted Octagonal Barrel Clamp Discs
    const clampPts = [];
    for (let k = 0; k < 8; k++) {
        const a = (k + 0.5) * (Math.PI * 0.25);
        clampPts.push([Math.cos(a) * L.rClamp, Math.sin(a) * L.rClamp]);
    }
    const clampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clampPts, 0.026 * S, 0.005 * S, {
        axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
    }));
    const clampFracs = [0.10, 0.50, 0.84];
    for (const [idx, frac] of clampFracs.entries()) {
        const matClamp = idx === 2 ? matBrass : matArmor;
        const clampMesh = markNamedPart(makeMesh(`barrel_clamp_${idx + 1}`, clampGeo, matClamp));
        clampMesh.position.set(0, 0, L.barrelLen * frac);
        barrelRotorPivot.add(clampMesh);
    }
    clampGeo.dispose();

    // 7. Structure Variants: Chainsaw Handle, Blast Shield, or Stripped Foregrip
    let offhandPos = [0, L.barrelAxisY - 0.118 * S, 0.165 * S];
    if (hasShieldAndHandle) {
        const handlePath = [
            [0, L.barrelAxisY + 0.072 * S, -0.025 * S],
            [0, L.handleTopY, 0.035 * S],
            [0, L.handleTopY, 0.215 * S],
            [0, L.barrelAxisY + 0.078 * S, 0.268 * S]
        ];
        const handleBarGeo = bakeConvexEdgeHighlight(makeTaperedTube(handlePath, 0.017 * S, lodSeg(16, 12), lodSeg(10, 8), {
            profile: 'round', capEnds: true
        }));
        const handleBar = markNamedPart(makeMesh('chainsaw_carry_handle', handleBarGeo, matDark));
        animGroup.add(handleBar);
        handleBarGeo.dispose();

        const handleGripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.026 * S, 0.018 * S], [0.026 * S, 0.122 * S], [0.024 * S, 0.140 * S], [0, 0.140 * S]
        ], lodSeg(14, 10)));
        const handleGrip = makeMesh('offhand_handle_sleeve', handleGripGeo, matGrip);
        handleGrip.position.set(0, L.handleTopY, 0.055 * S);
        handleGrip.rotation.x = Math.PI * 0.5;
        animGroup.add(handleGrip);
        handleGripGeo.dispose();
        offhandPos = [0, L.handleTopY, 0.125 * S];

        // Open-Bore Armored Blast Shield (clear of rotary cluster radius L.rClamp = 0.069 * S)
        const shOuter = 0.142 * S;
        const shInner = 0.094 * S;
        const shieldPts = [];
        for (let k = 0; k <= 8; k++) {
            const a = -0.15 * Math.PI + (k / 8) * (1.30 * Math.PI);
            shieldPts.push([Math.cos(a) * shOuter, Math.sin(a) * shOuter]);
        }
        for (let k = 8; k >= 0; k--) {
            const a = -0.15 * Math.PI + (k / 8) * (1.30 * Math.PI);
            shieldPts.push([Math.cos(a) * shInner, Math.sin(a) * shInner]);
        }
        const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.022 * S, 0.005 * S, {
            axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
        }));
        const blastShield = markNamedPart(makeMesh('front_blast_shield', shieldGeo, matArmor));
        blastShield.position.set(0, L.barrelAxisY, L.barrelStartZ + 0.036 * S);
        animGroup.add(blastShield);
        shieldGeo.dispose();

        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `shield_brace_${sx > 0 ? 'l' : 'r'}`,
                [sx * (L.recW * 0.44), L.barrelAxisY + 0.035 * S, L.recCenterZ + 0.135 * S],
                [sx * (shOuter * 0.80), L.barrelAxisY + 0.048 * S, L.barrelStartZ + 0.034 * S],
                0.011 * S, matBrass, { embed: 0.014 * S, parent: animGroup }
            );
        }
    } else {
        const foreBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.110 * S, 0.008 * S, 1, 2.4));
        const foreBase = makeMesh('underbarrel_rail_mount', foreBaseGeo, matDark);
        foreBase.position.set(0, L.barrelAxisY - L.recH * 0.48, 0.165 * S);
        animGroup.add(foreBase);
        foreBaseGeo.dispose();

        const foreGripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.022 * S, 0.045 * S], [0.026 * S, 0.095 * S], [0.018 * S, 0.108 * S], [0, 0.108 * S]
        ], lodSeg(12, 8)));
        const foreGrip = markNamedPart(makeMesh('underbarrel_foregrip', foreGripGeo, matGrip));
        foreGrip.position.set(0, L.barrelAxisY - 0.175 * S, 0.165 * S);
        animGroup.add(foreGrip);
        foreGripGeo.dispose();
    }

    // 8. Asymmetric Heavy Ammo Drum & Curved Feed Chute (full_heavy)
    if (hasAmmoDrum) {
        const drumX = -(L.recW * 0.50 + L.drumW * 0.46);
        const drumY = L.barrelAxisY - 0.068 * S;
        const drumZ = L.recCenterZ + 0.018 * S;

        const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -L.drumW * 0.5], [L.rDrum * 0.84, -L.drumW * 0.5], [L.rDrum, -L.drumW * 0.40],
            [L.rDrum, L.drumW * 0.40], [L.rDrum * 0.84, L.drumW * 0.5], [0, L.drumW * 0.5]
        ], lodSeg(18, 12)));
        const ammoDrum = markNamedPart(makeMesh('side_ammo_drum', drumGeo, matArmor));
        ammoDrum.position.set(drumX, drumY, drumZ);
        ammoDrum.rotation.z = Math.PI * 0.5;
        animGroup.add(ammoDrum);
        drumGeo.dispose();

        const drumRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.014 * S], [L.rDrum * 1.06, -0.014 * S], [L.rDrum * 1.06, 0.014 * S], [0, 0.014 * S]
        ], lodSeg(18, 12)));
        const drumRim = makeMesh('ammo_drum_flange', drumRimGeo, matDark);
        drumRim.position.set(drumX, drumY, drumZ);
        drumRim.rotation.z = Math.PI * 0.5;
        animGroup.add(drumRim);
        drumRimGeo.dispose();

        makeStrutBetween(
            'ammo_drum_bracket',
            [-L.recW * 0.36, drumY + 0.018 * S, drumZ],
            [drumX + L.drumW * 0.36, drumY + 0.008 * S, drumZ],
            0.022 * S, matDark, { embed: 0.022 * S, parent: animGroup }
        );

        const chutePts = [
            [drumX + 0.010 * S, drumY + L.rDrum * 0.78, drumZ],
            [drumX + 0.025 * S, L.barrelAxisY + 0.018 * S, drumZ],
            [-L.recW * 0.38, L.barrelAxisY + 0.012 * S, drumZ]
        ];
        const chuteGeo = bakeConvexEdgeHighlight(makeTaperedTube(chutePts, 0.028 * S, lodSeg(10, 8), 8, {
            profile: 'rect', aspect: 0.62, normalHint: [0, 0, 1], capEnds: true
        }));
        const feedChute = markNamedPart(makeMesh('ammo_feed_chute', chuteGeo, matDark));
        animGroup.add(feedChute);
        chuteGeo.dispose();

        const linkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.012 * S, 0.044 * S, 0.003 * S, 1, 2.2));
        for (let k = 0; k < 4; k++) {
            const t = (k + 0.5) / 4;
            const link = makeMesh(`ammo_belt_link_${k + 1}`, linkGeo, matBrass);
            link.position.set(
                drumX + 0.012 * S + t * (Math.abs(drumX) - L.recW * 0.42),
                drumY + L.rDrum * 0.86 + Math.sin(t * Math.PI) * 0.024 * S,
                drumZ
            );
            animGroup.add(link);
        }
        linkGeo.dispose();

        const drumGaugeMat = makeCanvasDecal('mat_cg_drum_gauge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#1C222A';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = 14;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 16;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, -Math.PI * 0.75, Math.PI * 0.55);
            ctx2d.stroke();
            ctx2d.fillStyle = '#EEF4FA';
            ctx2d.font = 'bold 46px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('400', w * 0.5, h * 0.56, w * 0.55);
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.22 });
        mountSurfaceDecal('ammo_drum_dial', ammoDrum, drumGaugeMat, [L.rDrum * 1.48, L.rDrum * 1.48], {
            face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 9. Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, offhandPos, [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelAxisY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.barrelAxisY + L.recH * 0.66, L.recCenterZ + 0.010 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([recCore, motorDrum, trunnionMesh], {
        name: 'col_chaingun_receiver', type: 'box', parentNode: animGroup, layer: 'equipment'
    });
    addAutoCollider(barrelRotorPivot, {
        name: 'col_chaingun_barrels', type: 'capsule', axis: 'z', parentNode: barrelRotorPivot, layer: 'equipment'
    });
    addAutoCollider(gripRes.group, {
        name: 'col_chaingun_grip', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}