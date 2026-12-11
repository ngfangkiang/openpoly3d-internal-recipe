// Asset: tactical_rifle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi tactical assault rifle with prismatic recoil bolt, modular optics, and +Z clear bore.

export const meta = {
    id: 'tactical_rifle',
    name: 'Tactical Assault Rifle',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_rifle', 'prismatic_recoil_slide', 'modular_optics'],
    sceneTags: ['weapon', 'rifle', 'tactical', 'firearm', 'scifi_trooper', 'military', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'spec_ops', options: ['spec_ops', 'desert_tan', 'arctic_ghost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.34, min: 0.24, max: 0.46, step: 0.04 },
        stockStyle: { type: 'select', group: 'structure', default: 'tactical_carbine', options: ['compact_pdw', 'tactical_carbine', 'marksman_heavy'] },
        opticType: { type: 'select', group: 'structure', default: 'holo_sight', options: ['iron_sights', 'holo_sight', 'dmr_scope'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Spec-Ops Carbine',
            values: { finish: 'spec_ops', accentColor: '', barrelLength: 0.34, stockStyle: 'tactical_carbine', opticType: 'holo_sight', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'CQB PDW',
            values: { finish: 'spec_ops', accentColor: '', barrelLength: 0.24, stockStyle: 'compact_pdw', opticType: 'iron_sights', nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Heavy Marksman DMR',
            values: { finish: 'desert_tan', accentColor: '', barrelLength: 0.46, stockStyle: 'marksman_heavy', opticType: 'dmr_scope', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Recon Ops',
            values: { finish: 'spec_ops', accentColor: '#00E5FF', barrelLength: 0.38, stockStyle: 'tactical_carbine', opticType: 'holo_sight', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Arctic Sniper',
            values: { finish: 'arctic_ghost', accentColor: '#FF9E2C', barrelLength: 0.42, stockStyle: 'marksman_heavy', opticType: 'dmr_scope', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tactical_combat_helmet', 'tactical_ammo_crate', 'tactical_reflex_optic', 'tactical_energy_grenade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeRecessedPanel, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['spec_ops', 'desert_tan', 'arctic_ghost'], 'spec_ops');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.24, 0.46, 0.34);
    const stockStyle = pick(options.stockStyle, ['compact_pdw', 'tactical_carbine', 'marksman_heavy'], 'tactical_carbine');
    const opticType = pick(options.opticType, ['iron_sights', 'holo_sight', 'dmr_scope'], 'holo_sight');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, barrelLength, stockStyle, opticType, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags,
        rarity: 'epic'
    });

    const PALETTES = {
        spec_ops: {
            receiver: '#3E4550',
            polymer: '#2B3038',
            metal: '#505866',
            bolt: '#C2CCD8',
            grip: '#22262C',
            glow: '#00E5FF',
            hudBg: '#101820'
        },
        desert_tan: {
            receiver: '#B99A72',
            polymer: '#7A6347',
            metal: '#4A4E54',
            bolt: '#D4A24C',
            grip: '#3B332A',
            glow: '#FF9E2C',
            hudBg: '#1A1610'
        },
        arctic_ghost: {
            receiver: '#D9E2EC',
            polymer: '#8E9BAA',
            metal: '#4D5664',
            bolt: '#B8C4D0',
            grip: '#2D343E',
            glow: '#38BDF8',
            hudBg: '#121B24'
        }
    };
    const pal = PALETTES[finish] || PALETTES.spec_ops;
    const glowHex = resolveHex(accentColor, pal.glow);

    const stockLenRaw = stockStyle === 'compact_pdw' ? 0.165 : (stockStyle === 'marksman_heavy' ? 0.295 : 0.240);
    const recStartZ = -0.036 * S;
    const recLen = 0.272 * S;
    const recEndZ = recStartZ + recLen;
    const barrelLenScaled = barrelLength * S;
    const handguardLen = barrelLenScaled * 0.68;
    const handguardEndZ = recEndZ + handguardLen;
    const barrelTipZ = recEndZ + barrelLenScaled;
    const muzzleLen = 0.058 * S;
    const muzzleEndZ = barrelTipZ + muzzleLen;

    const L = strictLayout({
        S,
        recStartZ,
        recLen,
        recEndZ,
        recCenterZ: recStartZ + recLen * 0.5,
        recW: 0.066 * S,
        recLowerH: 0.056 * S,
        recUpperH: 0.060 * S,
        recLowerY: 0.082 * S,
        recUpperY: 0.134 * S,
        topRailY: 0.168 * S,
        barrelY: 0.132 * S,
        rBarrel: 0.015 * S,
        rGrip: 0.022 * S,
        gripLen: 0.138 * S,
        stockLen: stockLenRaw * S,
        handguardLen,
        handguardW: 0.064 * S,
        handguardH: 0.072 * S,
        handguardCenterZ: recEndZ + handguardLen * 0.5,
        handguardEndZ,
        handguardBotY: 0.132 * S - 0.036 * S,
        barrelLen: barrelLenScaled,
        barrelTipZ,
        muzzleLen,
        muzzleEndZ,
        recoilStroke: 0.062 * S,
        rScope: 0.024 * S
    });

    const matReceiver = makeMat('mat_rifle_receiver', 'primary_surface', {
        color: pal.receiver, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matPolymer = makeMat('mat_rifle_polymer', 'secondary_trim', {
        color: pal.polymer, roughness: 0.68, metalness: 0.04, microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_rifle_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
    });
    const matBolt = makeMat('mat_rifle_bolt', 'metal_hardware', {
        color: pal.bolt, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGrip = makeMat('mat_rifle_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_rifle_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.46, depthWrite: false
    });
    const matGlow = makeMat('mat_rifle_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.spec_ops;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rifle_receiver) matByName.mat_rifle_receiver.color.set(p.receiver);
        if (matByName.mat_rifle_polymer) matByName.mat_rifle_polymer.color.set(p.polymer);
        if (matByName.mat_rifle_metal) matByName.mat_rifle_metal.color.set(p.metal);
        if (matByName.mat_rifle_bolt) matByName.mat_rifle_bolt.color.set(p.bolt);
        if (matByName.mat_rifle_grip) matByName.mat_rifle_grip.color.set(p.grip);
        if (matByName.mat_rifle_glow) {
            matByName.mat_rifle_glow.color.set(g);
            setDayEmissive(matByName.mat_rifle_glow, g, 0.40);
            setNightEmissive(matByName.mat_rifle_glow, g, 1.55);
        }
    });

    // 1. Ergonomic Pistol Grip (centered at [0, 0, 0] for grip-center pivot)
    const gripGroup = markNamedPart(makeGroup('rifle_grip_assembly'));
    const gripProfile = [
        [0, -0.072 * S],
        [L.rGrip * 1.18, -0.068 * S],
        [L.rGrip * 1.06, -0.048 * S],
        [L.rGrip * 0.96, -0.015 * S],
        [L.rGrip * 1.08, 0.018 * S],
        [L.rGrip * 0.94, 0.046 * S],
        [L.rGrip * 1.12, 0.068 * S],
        [0, 0.074 * S]
    ];
    const gripGeo = makeLatheProfile(gripProfile, 14, [0.84, 1.0, 1.24], 42);
    const gripMesh = makeMesh('rifle_pistol_grip', gripGeo, matGrip);
    gripMesh.rotation.x = -0.24;
    gripGroup.add(gripMesh);
    gripGeo.dispose();

    const gripBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.018 * S, 0.058 * S, 0.005 * S, 2, 2.4));
    const gripBase = makeMesh('rifle_grip_baseplate', gripBaseGeo, matMetal);
    gripBase.position.set(0, -0.068 * S, -0.018 * S);
    gripBase.rotation.x = -0.24;
    gripGroup.add(gripBase);
    gripBaseGeo.dispose();

    const tGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.010 * S, 0.022 * S],
        [0.095 * S, 0.022 * S],
        [0.108 * S, 0.062 * S],
        [0.092 * S, 0.062 * S],
        [0.082 * S, 0.034 * S],
        [0.014 * S, 0.034 * S]
    ], 0.018 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
    const tGuard = makeMesh('rifle_trigger_guard', tGuardGeo, matPolymer);
    tGuard.position.set(0, 0, 0);
    gripGroup.add(tGuard);
    tGuardGeo.dispose();

    const trigGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.044 * S, 0.062 * S],
        [0.056 * S, 0.062 * S],
        [0.050 * S, 0.038 * S],
        [0.040 * S, 0.040 * S]
    ], 0.008 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1 }), 0.10);
    gripGroup.add(makeMesh('rifle_trigger', trigGeo, matBolt));
    trigGeo.dispose();
    animGroup.add(gripGroup);

    // 2. Lower & Upper Receiver Core + Asymmetry Details
    const lowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.94, L.recLowerH, L.recLen * 0.92, 0.010 * S, 2, 2.55), 0.14);
    const lowerRec = markNamedPart(makeMesh('rifle_lower_receiver', lowerGeo, matPolymer));
    lowerRec.position.set(0, L.recLowerY, L.recCenterZ + 0.006 * S);
    animGroup.add(lowerRec);
    lowerGeo.dispose();

    const upperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recUpperH, L.recLen, 0.012 * S, 2, 2.60), 0.16);
    const upperRec = markNamedPart(makeMesh('rifle_upper_receiver', upperGeo, matReceiver));
    upperRec.position.set(0, L.recUpperY, L.recCenterZ);
    animGroup.add(upperRec);
    upperGeo.dispose();

    // Recessed Ejection Port on Right (-X) & Brass Deflector
    const ejectRecessGeo = makeRecessedPanel(0.014 * S, 0.034 * S, 0.092 * S, 0.005 * S, 0.009 * S, 0.002 * S, { upAxis: '-x' });
    const ejectPort = makeMesh('rifle_ejection_port', ejectRecessGeo, matMetal);
    ejectPort.position.set(-L.recW * 0.5 - 0.002 * S, L.barrelY, L.recCenterZ + 0.022 * S);
    animGroup.add(ejectPort);
    ejectRecessGeo.dispose();

    const deflGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.024 * S, 0.022 * S, 0.004 * S, 2, 2.4));
    const deflector = makeMesh('rifle_brass_deflector', deflGeo, matReceiver);
    deflector.position.set(-L.recW * 0.5 - 0.006 * S, L.barrelY, L.recCenterZ - 0.036 * S);
    animGroup.add(deflector);
    deflGeo.dispose();

    // Fire Selector & Receiver Pins on Left (+X)
    const selGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.010 * S, 0.028 * S, 0.003 * S, 2, 2.4));
    const selector = makeMesh('rifle_fire_selector', selGeo, matBolt);
    selector.position.set(L.recW * 0.49, L.recLowerY + 0.008 * S, L.recStartZ + 0.048 * S);
    selector.rotation.x = 0.25;
    animGroup.add(selector);
    selGeo.dispose();

    const pinGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, L.recW * 1.06, 8);
    for (const [idx, pz] of [L.recStartZ + 0.032 * S, L.recEndZ - 0.042 * S].entries()) {
        const pin = makeMesh(`rifle_takedown_pin_${idx}`, pinGeo, matBolt);
        pin.rotation.z = Math.PI * 0.5;
        pin.position.set(0, L.recLowerY + 0.012 * S, pz);
        animGroup.add(pin);
    }
    pinGeo.dispose();

    // 512x256 Digital Ammo HUD & Unit Stencil Decal on unobstructed +X Upper Receiver
    const hudDecalMat = makeCanvasDecal('mat_rifle_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.hudBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 126px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('30', 36, h * 0.54, w * 0.45);
        ctx2d.fillStyle = '#E2E8F0';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('AUTO', 255, h * 0.36, w * 0.42);
        ctx2d.fillStyle = glowHex;
        for (let i = 0; i < 6; i++) {
            ctx2d.fillRect(256 + i * 34, h * 0.58, 24, 48);
        }
    }, {
        width: 512, height: 256, roughness: 0.16, metalness: 0.10, transparent: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('rifle_ammo_hud', upperRec, hudDecalMat, [0.068 * S, 0.034 * S], {
        face: '+x', offsetUV: [-0.032 * S, 0.002 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 3. Prismatic Recoil Slide Pivot (-Z backward stroke) & Bolt Carrier
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.recCenterZ + 0.022 * S], {
        role: 'recoil_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] },
        defaultOpenRatio: 0
    }));
    const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.90, 0.024 * S, 0.076 * S, 0.004 * S, 2, 2.5));
    recoilPivot.add(makeMesh('rifle_bolt_carrier', boltGeo, matBolt));
    boltGeo.dispose();

    const chHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.014 * S, 0.018 * S, 0.004 * S, 2, 2.4));
    const chHandle = makeMesh('rifle_charging_handle', chHandleGeo, matMetal);
    chHandle.position.set(L.recW * 0.54, 0.002 * S, -0.018 * S);
    recoilPivot.add(chHandle);
    chHandleGeo.dispose();

    // 4. Core Pivot (Tactical Capacitor / Energy Cell)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.recUpperY, L.recCenterZ + 0.088 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        idleMotion: { spinRpm: 0, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreCellGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.010 * S, 0.010 * S, L.recW * 1.06, 8)));
    const coreCell = makeMesh('rifle_energy_cell', coreCellGeo, matGlow, false);
    coreCell.rotation.z = Math.PI * 0.5;
    corePivot.add(coreCell);
    coreCellGeo.dispose();

    // 5. Magwell & Curved Tactical Magazine
    const magwellZ = L.recCenterZ + 0.068 * S;
    const magwellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.90, 0.044 * S, 0.088 * S, 0.008 * S, 2, 2.5));
    const magwell = markNamedPart(makeMesh('rifle_magwell', magwellGeo, matReceiver));
    magwell.position.set(0, L.recLowerY - 0.032 * S, magwellZ);
    animGroup.add(magwell);
    magwellGeo.dispose();

    const magGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.032 * S, 0.025 * S],
        [0.034 * S, 0.025 * S],
        [0.048 * S, -0.118 * S],
        [0.036 * S, -0.148 * S],
        [-0.024 * S, -0.142 * S],
        [-0.018 * S, -0.065 * S]
    ], 0.042 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    const magMesh = markNamedPart(makeMesh('rifle_magazine', magGeo, matPolymer));
    magMesh.position.set(0, L.recLowerY - 0.044 * S, magwellZ);
    animGroup.add(magMesh);
    magGeo.dispose();

    const magFloorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.018 * S, 0.072 * S, 0.005 * S, 2, 2.4));
    const magFloor = makeMesh('rifle_mag_floorplate', magFloorGeo, matGrip);
    magFloor.position.set(0, L.recLowerY - 0.188 * S, magwellZ + 0.010 * S);
    magFloor.rotation.x = 0.12;
    animGroup.add(magFloor);
    magFloorGeo.dispose();

    // 6. Top Picatinny Rail Spine
    const fullRailLen = L.recLen + L.handguardLen - 0.024 * S;
    const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.014 * S, fullRailLen, 0.003 * S, 2, 2.5));
    const railBase = markNamedPart(makeMesh('rifle_top_rail', railBaseGeo, matMetal));
    railBase.position.set(0, L.topRailY, L.recStartZ + 0.012 * S + fullRailLen * 0.5);
    animGroup.add(railBase);
    railBaseGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.008 * S, 0.014 * S, 0.002 * S, 1, 2.4));
    const lugCount = Math.max(6, Math.floor(fullRailLen / (0.044 * S)));
    for (let i = 0; i < lugCount; i++) {
        const lz = L.recStartZ + 0.028 * S + i * ((fullRailLen - 0.032 * S) / Math.max(1, lugCount - 1));
        const lug = makeMesh(`rifle_rail_lug_${i}`, lugGeo, matMetal);
        lug.position.set(0, L.topRailY + 0.007 * S, lz);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // 7. Handguard Shroud, Side M-LOK Vents, Angled Foregrip & Side Laser Module
    const hgGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handguardW, L.handguardH, L.handguardLen + 0.016 * S, 0.014 * S, 2, 2.55), 0.15);
    const handguard = markNamedPart(makeMesh('rifle_handguard', hgGeo, matReceiver));
    handguard.position.set(0, L.barrelY, L.handguardCenterZ - 0.004 * S);
    animGroup.add(handguard);
    hgGeo.dispose();

    const ventLen = L.handguardLen * 0.68;
    for (const sx of [-1, 1]) {
        const ventGeo = makeRecessedPanel(0.012 * S, 0.026 * S, ventLen, 0.005 * S, 0.008 * S, 0.002 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const vent = makeMesh(`rifle_handguard_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matMetal);
        vent.position.set(sx * (L.handguardW * 0.5 + 0.001 * S), L.barrelY, L.handguardCenterZ);
        animGroup.add(vent);
        ventGeo.dispose();
    }

    const afgGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.048 * S, 0.012 * S],
        [0.048 * S, 0.012 * S],
        [0.036 * S, -0.034 * S],
        [-0.018 * S, -0.018 * S]
    ], 0.034 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    const foregrip = markNamedPart(makeMesh('rifle_angled_foregrip', afgGeo, matGrip));
    foregrip.position.set(0, L.handguardBotY - 0.004 * S, L.handguardCenterZ + 0.012 * S);
    animGroup.add(foregrip);
    afgGeo.dispose();

    const laserGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.026 * S, 0.072 * S, 0.005 * S, 2, 2.5));
    const laserBox = markNamedPart(makeMesh('rifle_tactical_laser', laserGeo, matPolymer));
    laserBox.position.set(L.handguardW * 0.5 + 0.012 * S, L.barrelY + 0.008 * S, L.handguardEndZ - 0.048 * S);
    animGroup.add(laserBox);
    laserGeo.dispose();

    const laserLensGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.008 * S, 10);
    const laserLens = makeMesh('rifle_laser_emitter', laserLensGeo, matGlow, false);
    laserLens.rotation.x = Math.PI * 0.5;
    laserLens.position.set(L.handguardW * 0.5 + 0.012 * S, L.barrelY + 0.008 * S, L.handguardEndZ - 0.012 * S);
    animGroup.add(laserLens);
    laserLensGeo.dispose();

    // 8. Sculpted Barrel, Gas Block & Muzzle Brake (Strictly Clear +Z Bore)
    const barrelStartZ = L.recEndZ - 0.020 * S;
    const totalBarrelRun = L.barrelTipZ - barrelStartZ;
    const barrelProfile = [
        [0, 0],
        [L.rBarrel * 1.45, 0],
        [L.rBarrel * 1.38, totalBarrelRun * 0.25],
        [L.rBarrel * 1.12, totalBarrelRun * 0.30],
        [L.rBarrel * 1.04, totalBarrelRun * 0.88],
        [L.rBarrel * 1.22, totalBarrelRun * 0.92],
        [L.rBarrel * 1.00, totalBarrelRun],
        [0, totalBarrelRun]
    ];
    const barrelGeo = makeLatheProfile(barrelProfile, 14, null, 38);
    const barrelMesh = markNamedPart(makeMesh('rifle_barrel', barrelGeo, matMetal));
    barrelMesh.rotation.x = Math.PI * 0.5;
    barrelMesh.position.set(0, L.barrelY, barrelStartZ);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    const gasBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.034 * S, 0.006 * S, 2, 2.4));
    const gasBlock = makeMesh('rifle_gas_block', gasBlockGeo, matMetal);
    gasBlock.position.set(0, L.barrelY + 0.008 * S, L.handguardEndZ + 0.012 * S);
    animGroup.add(gasBlock);
    gasBlockGeo.dispose();

    const brakeProfile = [
        [0, 0],
        [L.rBarrel * 1.38, 0],
        [L.rBarrel * 1.56, L.muzzleLen * 0.22],
        [L.rBarrel * 1.24, L.muzzleLen * 0.34],
        [L.rBarrel * 1.56, L.muzzleLen * 0.46],
        [L.rBarrel * 1.24, L.muzzleLen * 0.62],
        [L.rBarrel * 1.52, L.muzzleLen * 0.78],
        [L.rBarrel * 1.36, L.muzzleLen],
        [0, L.muzzleLen]
    ];
    const brakeGeo = bakeConvexEdgeHighlight(makeLatheProfile(brakeProfile, 12, [1.16, 1.0, 0.92], 32), 0.14);
    const muzzleBrake = markNamedPart(makeMesh('rifle_muzzle_brake', brakeGeo, matMetal));
    muzzleBrake.rotation.x = Math.PI * 0.5;
    muzzleBrake.position.set(0, L.barrelY, L.barrelTipZ - 0.006 * S);
    animGroup.add(muzzleBrake);
    brakeGeo.dispose();

    // 9. Stock Assembly (stock.z < 0)
    const stockGroup = markNamedPart(makeGroup('rifle_stock_assembly'));
    const rTube = 0.019 * S;
    const tubeGeo = makeLatheProfile([
        [0, 0], [rTube * 1.15, 0], [rTube, 0.02 * S], [rTube, L.stockLen * 0.86], [0, L.stockLen * 0.86]
    ], 12, null, 36);
    const bufferTube = makeMesh('rifle_buffer_tube', tubeGeo, matMetal);
    bufferTube.rotation.x = -Math.PI * 0.5;
    bufferTube.position.set(0, L.barrelY - 0.004 * S, L.recStartZ + 0.014 * S);
    stockGroup.add(bufferTube);
    tubeGeo.dispose();

    const stockRearZ = L.recStartZ - L.stockLen;
    if (stockStyle === 'compact_pdw') {
        const pdwButtGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.112 * S, 0.036 * S, 0.009 * S, 2, 2.5));
        const pdwButt = makeMesh('rifle_stock_pdw_pad', pdwButtGeo, matGrip);
        pdwButt.position.set(0, L.barrelY - 0.026 * S, stockRearZ + 0.018 * S);
        stockGroup.add(pdwButt);
        pdwButtGeo.dispose();

        for (const sx of [-1, 1]) {
            const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.014 * S, L.stockLen + 0.012 * S, 0.003 * S, 2, 2.4));
            const rail = makeMesh(`rifle_pdw_rod_${sx > 0 ? 'l' : 'r'}`, railGeo, matMetal);
            rail.position.set(sx * 0.024 * S, L.barrelY - 0.038 * S, L.recStartZ - L.stockLen * 0.5);
            stockGroup.add(rail);
            railGeo.dispose();
        }
    } else if (stockStyle === 'marksman_heavy') {
        const dmrStockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.0, 0.028 * S],
            [-L.stockLen * 0.92, 0.034 * S],
            [-L.stockLen, -0.105 * S],
            [-L.stockLen * 0.82, -0.108 * S],
            [-L.stockLen * 0.28, -0.056 * S],
            [0.0, -0.028 * S]
        ], 0.048 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
        const dmrStock = makeMesh('rifle_stock_dmr_body', dmrStockGeo, matReceiver);
        dmrStock.position.set(0, L.barrelY - 0.004 * S, L.recStartZ + 0.008 * S);
        stockGroup.add(dmrStock);
        dmrStockGeo.dispose();

        const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.028 * S, 0.105 * S, 0.008 * S, 2, 2.5));
        const cheek = makeMesh('rifle_stock_cheek_riser', cheekGeo, matGrip);
        cheek.position.set(0, L.barrelY + 0.034 * S, L.recStartZ - L.stockLen * 0.48);
        stockGroup.add(cheek);
        cheekGeo.dispose();

        const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.144 * S, 0.024 * S, 0.007 * S, 2, 2.5));
        const pad = makeMesh('rifle_stock_buttpad', padGeo, matGrip);
        pad.position.set(0, L.barrelY - 0.038 * S, stockRearZ + 0.004 * S);
        stockGroup.add(pad);
        padGeo.dispose();
    } else {
        const carbineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.030 * S, 0.028 * S],
            [-L.stockLen * 0.94, 0.030 * S],
            [-L.stockLen, -0.098 * S],
            [-L.stockLen * 0.72, -0.094 * S],
            [-0.045 * S, -0.032 * S]
        ], 0.048 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
        const carbineBody = makeMesh('rifle_stock_carbine_body', carbineGeo, matPolymer);
        carbineBody.position.set(0, L.barrelY - 0.004 * S, L.recStartZ + 0.008 * S);
        stockGroup.add(carbineBody);
        carbineGeo.dispose();

        const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.132 * S, 0.022 * S, 0.006 * S, 2, 2.5));
        const pad = makeMesh('rifle_stock_buttpad', padGeo, matGrip);
        pad.position.set(0, L.barrelY - 0.036 * S, stockRearZ + 0.002 * S);
        stockGroup.add(pad);
        padGeo.dispose();
    }
    animGroup.add(stockGroup);

    // 10. Modular Optic Assembly (iron_sights | holo_sight | dmr_scope)
    const opticGroup = markNamedPart(makeGroup('rifle_optic_assembly'));
    const opticBaseY = L.topRailY + 0.012 * S;
    if (opticType === 'iron_sights') {
        const rearSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.040 * S, 0.034 * S, 0.006 * S, 2, 2.4));
        const rearSight = makeMesh('rifle_iron_rear', rearSightGeo, matMetal);
        rearSight.position.set(0, opticBaseY + 0.018 * S, L.recStartZ + 0.036 * S);
        opticGroup.add(rearSight);
        rearSightGeo.dispose();

        const frontSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.042 * S, 0.024 * S, 0.005 * S, 2, 2.4));
        const frontSight = makeMesh('rifle_iron_front', frontSightGeo, matMetal);
        frontSight.position.set(0, opticBaseY + 0.019 * S, L.handguardEndZ - 0.026 * S);
        opticGroup.add(frontSight);
        frontSightGeo.dispose();

        const frontDotGeo = new THREE.SphereGeometry(0.005 * S, 8, 6);
        const frontDot = makeMesh('rifle_iron_glow_post', frontDotGeo, matGlow, false);
        frontDot.position.set(0, opticBaseY + 0.028 * S, L.handguardEndZ - 0.026 * S);
        opticGroup.add(frontDot);
        frontDotGeo.dispose();
    } else if (opticType === 'dmr_scope') {
        const scopeZ = L.recCenterZ + 0.032 * S;
        const scopeY = opticBaseY + 0.042 * S;
        for (const [idx, rz] of [scopeZ - 0.056 * S, scopeZ + 0.056 * S].entries()) {
            const ringGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.056 * S, 0.022 * S, 0.006 * S, 2, 2.4));
            const ring = makeMesh(`rifle_scope_mount_${idx}`, ringGeo, matMetal);
            ring.position.set(0, opticBaseY + 0.026 * S, rz);
            opticGroup.add(ring);
            ringGeo.dispose();
        }
        const scopeLen = 0.245 * S;
        const scopeProfile = [
            [0, 0],
            [L.rScope * 1.05, 0],
            [L.rScope * 1.08, scopeLen * 0.22],
            [L.rScope * 0.78, scopeLen * 0.28],
            [L.rScope * 0.78, scopeLen * 0.68],
            [L.rScope * 1.24, scopeLen * 0.80],
            [L.rScope * 1.24, scopeLen],
            [0, scopeLen]
        ];
        const scopeGeo = bakeConvexEdgeHighlight(makeLatheProfile(scopeProfile, 16, null, 38), 0.14);
        const scopeTube = makeMesh('rifle_dmr_scope', scopeGeo, matPolymer);
        scopeTube.rotation.x = Math.PI * 0.5;
        scopeTube.position.set(0, scopeY, scopeZ - scopeLen * 0.48);
        opticGroup.add(scopeTube);
        scopeGeo.dispose();

        const turretGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.022 * S, 10);
        const topTurret = makeMesh('rifle_scope_turret_top', turretGeo, matBolt);
        topTurret.position.set(0, scopeY + L.rScope * 0.92, scopeZ);
        opticGroup.add(topTurret);
        const sideTurret = makeMesh('rifle_scope_turret_side', turretGeo, matBolt);
        sideTurret.rotation.z = Math.PI * 0.5;
        sideTurret.position.set(-L.rScope * 0.92, scopeY, scopeZ);
        opticGroup.add(sideTurret);
        turretGeo.dispose();

        const objLensGeo = new THREE.CylinderGeometry(L.rScope * 1.08, L.rScope * 1.08, 0.008 * S, 14);
        const objLens = makeMesh('rifle_scope_obj_lens', objLensGeo, matGlass, false);
        objLens.rotation.x = Math.PI * 0.5;
        objLens.position.set(0, scopeY, scopeZ + scopeLen * 0.52 - 0.004 * S);
        opticGroup.add(objLens);
        objLensGeo.dispose();

        const ocLensGeo = new THREE.CylinderGeometry(L.rScope * 0.92, L.rScope * 0.92, 0.008 * S, 14);
        const ocLens = makeMesh('rifle_scope_oc_lens', ocLensGeo, matGlass, false);
        ocLens.rotation.x = Math.PI * 0.5;
        ocLens.position.set(0, scopeY, scopeZ - scopeLen * 0.48 + 0.004 * S);
        opticGroup.add(ocLens);
        ocLensGeo.dispose();
    } else {
        const holoZ = L.recCenterZ + 0.020 * S;
        const holoBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, 0.092 * S, 0.005 * S, 2, 2.5));
        const holoBase = makeMesh('rifle_holo_base', holoBaseGeo, matPolymer);
        holoBase.position.set(0, opticBaseY + 0.010 * S, holoZ);
        opticGroup.add(holoBase);
        holoBaseGeo.dispose();

        const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.044 * S, 0.064 * S, 0.010 * S, 2, 2.55), 0.14);
        const hood = makeMesh('rifle_holo_hood', hoodGeo, matReceiver);
        hood.position.set(0, opticBaseY + 0.038 * S, holoZ - 0.006 * S);
        opticGroup.add(hood);
        hoodGeo.dispose();

        const lensGeo = makeRoundedBox(0.036 * S, 0.030 * S, 0.008 * S, 0.003 * S, 1, 2.2);
        const lensFront = makeMesh('rifle_holo_lens_f', lensGeo, matGlass, false);
        lensFront.position.set(0, opticBaseY + 0.038 * S, holoZ + 0.027 * S);
        opticGroup.add(lensFront);
        const lensRear = makeMesh('rifle_holo_lens_r', lensGeo, matGlass, false);
        lensRear.position.set(0, opticBaseY + 0.038 * S, holoZ - 0.039 * S);
        opticGroup.add(lensRear);
        lensGeo.dispose();

        const retGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);
        const reticle = makeMesh('rifle_holo_reticle', retGeo, matGlow, false);
        reticle.position.set(0, opticBaseY + 0.038 * S, holoZ - 0.034 * S);
        opticGroup.add(reticle);
        retGeo.dispose();
    }
    animGroup.add(opticGroup);

    // 11. Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.handguardBotY - 0.018 * S, L.handguardCenterZ + 0.010 * S], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleEndZ + 0.006 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.topRailY + 0.012 * S, L.recCenterZ + 0.020 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('underbarrel_slot', animGroup, [0, L.handguardBotY - 0.006 * S, L.handguardCenterZ + 0.024 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([lowerRec, upperRec, stockGroup, gripGroup], { name: 'col_rifle_body', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider([handguard, barrelMesh, muzzleBrake], { name: 'col_rifle_barrel', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment' });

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