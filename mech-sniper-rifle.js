// Asset: mech_sniper_rifle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-mecha railgun sniper rifle with prismatic recoil barrel, spinning energy core, scope & folding bipod.
// Pivot: grip-center [0,0,0] | Forward: +Z | Up: +Y | Rig: handheld_showcase

export const meta = {
    id: 'mech_sniper_rifle',
    name: 'Mech Sniper Rifle',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'recoil_slide', 'energy_core'],
    sceneTags: ['weapon', 'rifle', 'sniper', 'mech', 'scifi', 'railgun', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_white', options: ['vanguard_white', 'tactical_olive', 'obsidian_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.50, min: 0.36, max: 0.66, step: 0.06 },
        hasBipod: { type: 'boolean', group: 'structure', default: true },
        hasScope: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Aegis Rail Sniper',
            values: { colorway: 'vanguard_white', accentColor: '', barrelLength: 0.50, hasBipod: true, hasScope: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Recon Carbine',
            values: { colorway: 'tactical_olive', accentColor: '', barrelLength: 0.36, hasBipod: false, hasScope: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Titan Anti-Materiel',
            values: { colorway: 'vanguard_white', accentColor: '#FF9E2C', barrelLength: 0.66, hasBipod: true, hasScope: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Phantom Night-Ops',
            values: { colorway: 'obsidian_stealth', accentColor: '#00E5FF', barrelLength: 0.56, hasBipod: true, hasScope: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Assault Marksman',
            values: { colorway: 'tactical_olive', accentColor: '#FF3B6B', barrelLength: 0.44, hasBipod: false, hasScope: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['mech_assault_shield', 'tactical_energy_cell', 'mech_rail_slug_ammo', 'vanguard_recon_mech'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeRecessedPanel, makeLatheProfile, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_white', 'tactical_olive', 'obsidian_stealth'], 'vanguard_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.36, 0.66, 0.50);
    const hasBipod = options.hasBipod !== undefined ? Boolean(options.hasBipod) : true;
    const hasScope = options.hasScope !== undefined ? Boolean(options.hasScope) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, hasBipod, hasScope, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: 'epic', hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        vanguard_white: { armor: '#DCE4EE', trim: '#D4A24C', frame: '#38404C', steel: '#B8C4D0', rubber: '#282D35', glow: '#00E5FF', lens: '#5CE6FF' },
        tactical_olive: { armor: '#5D6E55', trim: '#C89B46', frame: '#32383D', steel: '#9AA6B2', rubber: '#262A2E', glow: '#FF9E2C', lens: '#FFB85C' },
        obsidian_stealth: { armor: '#343B46', trim: '#7A8699', frame: '#22262E', steel: '#8B98A8', rubber: '#1C2026', glow: '#00E5FF', lens: '#38D9FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const barrelLenS = barrelLength * S;
    const handguardFrontZ = 0.44 * S;
    const barrelBaseZ = handguardFrontZ - 0.04 * S;
    const brakeLen = 0.085 * S;
    const muzzleZ = barrelBaseZ + barrelLenS + brakeLen;

    const L = strictLayout({
        S,
        barrelLen: barrelLenS,
        brakeLen,
        recoilStroke: 0.072 * S,
        recW: 0.086 * S,
        recH: 0.118 * S,
        recLen: 0.30 * S,
        recY: 0.105 * S,
        recZ: 0.075 * S,
        barrelY: 0.116 * S,
        rBarrel: 0.022 * S,
        handguardW: 0.078 * S,
        handguardH: 0.088 * S,
        handguardLen: 0.25 * S,
        handguardY: 0.106 * S,
        handguardZ: 0.325 * S,
        handguardFrontZ,
        barrelBaseZ,
        muzzleZ,
        stockLen: 0.245 * S,
        stockRearZ: -0.305 * S,
        stockY: 0.095 * S,
        topRailY: 0.168 * S,
        scopeY: 0.232 * S,
        scopeZ: 0.085 * S,
        rScope: 0.032 * S,
        rCore: 0.024 * S,
        rBipod: 0.011 * S,
        bipodZ: 0.415 * S,
        bipodY: 0.056 * S,
        hasBipod: hasBipod ? 1 : 0,
        hasScope: hasScope ? 1 : 0
    });

    const matArmor = makeMat('mat_rifle_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.38, metalness: 0.22, hdrMetalness: 0.45,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_rifle_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.82
    });
    const matSteel = makeMat('mat_rifle_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matTrim = makeMat('mat_rifle_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_rifle_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_rifle_lens', 'glass_clear', {
        color: pal.lens, roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.58, depthWrite: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matEnergy = makeMat('mat_rifle_energy', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rifle_armor) matByName.mat_rifle_armor.color.set(p.armor);
        if (matByName.mat_rifle_frame) matByName.mat_rifle_frame.color.set(p.frame);
        if (matByName.mat_rifle_steel) matByName.mat_rifle_steel.color.set(p.steel);
        if (matByName.mat_rifle_trim) matByName.mat_rifle_trim.color.set(p.trim);
        if (matByName.mat_rifle_rubber) matByName.mat_rifle_rubber.color.set(p.rubber);
        if (matByName.mat_rifle_lens) {
            matByName.mat_rifle_lens.color.set(p.lens);
            setDayEmissive(matByName.mat_rifle_lens, g, 0.12);
            setNightEmissive(matByName.mat_rifle_lens, g, 0.55);
        }
        if (matByName.mat_rifle_energy) {
            matByName.mat_rifle_energy.color.set(g);
            setDayEmissive(matByName.mat_rifle_energy, g, 0.35);
            setNightEmissive(matByName.mat_rifle_energy, g, 1.50);
        }
    });

    // ---- 1. Ergonomic Pistol Grip & Trigger Assembly (Locked at [0,0,0]) ----
    const gripGroup = markNamedPart(K.makeGroup('rifle_grip_assembly'));
    const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.128 * S, 0.056 * S, 0.012 * S, 2, 2.45));
    const gripCore = makeMesh('rifle_pistol_grip', gripGeo, matRubber);
    gripCore.position.set(0, -0.002 * S, 0);
    gripCore.rotation.x = 0.22;
    gripGroup.add(gripCore);
    gripGeo.dispose();

    const gripHeelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.026 * S, 0.068 * S, 0.008 * S, 2, 2.5));
    const gripHeel = makeMesh('rifle_grip_heel', gripHeelGeo, matTrim);
    gripHeel.position.set(0, -0.064 * S, -0.014 * S);
    gripHeel.rotation.x = 0.14;
    gripGroup.add(gripHeel);
    gripHeelGeo.dispose();

    const guardLoopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.012 * S, 0.052 * S], [0.095 * S, 0.052 * S], [0.095 * S, -0.012 * S],
        [0.014 * S, -0.022 * S], [0.014 * S, -0.004 * S], [0.076 * S, 0.002 * S],
        [0.076 * S, 0.036 * S], [-0.012 * S, 0.036 * S]
    ], 0.024 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    const guardLoop = makeMesh('rifle_trigger_guard', guardLoopGeo, matFrame);
    guardLoop.position.set(0, 0.008 * S, 0);
    gripGroup.add(guardLoop);
    guardLoopGeo.dispose();

    const trigGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.042 * S, 0.048 * S], [0.056 * S, 0.048 * S], [0.048 * S, 0.014 * S], [0.036 * S, 0.018 * S]
    ], 0.010 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }));
    const trigger = makeMesh('rifle_trigger', trigGeo, matTrim);
    trigger.position.set(0, 0.008 * S, 0);
    gripGroup.add(trigger);
    trigGeo.dispose();
    animGroup.add(gripGroup);

    // ---- 2. Main Receiver Core & Chunky Mecha Armor Shrouds ----
    const recCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.84, L.recH * 0.90, L.recLen, 0.012 * S, 2, 2.55));
    const recCore = markNamedPart(makeMesh('rifle_receiver_core', recCoreGeo, matFrame));
    recCore.position.set(0, L.recY, L.recZ);
    animGroup.add(recCore);
    recCoreGeo.dispose();

    const shroudProf = [
        [-0.145 * S, -0.046 * S], [0.148 * S, -0.046 * S], [0.162 * S, -0.010 * S],
        [0.145 * S, 0.052 * S], [0.085 * S, 0.062 * S], [-0.115 * S, 0.062 * S], [-0.155 * S, 0.026 * S]
    ];
    const armorShroudGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        shroudProf, L.recW * 1.12, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }
    ), 0.14);
    const armorShroud = markNamedPart(makeMesh('rifle_receiver_shroud', armorShroudGeo, matArmor));
    armorShroud.position.set(0, L.recY + 0.002 * S, L.recZ);
    animGroup.add(armorShroud);
    armorShroudGeo.dispose();

    const ventPanelLGeo = makeRecessedPanel(0.018 * S, 0.052 * S, 0.115 * S, 0.010 * S, 0.008 * S, 0.003 * S, { upAxis: '+x' });
    const ventPanelL = makeMesh('rifle_flank_panel_l', ventPanelLGeo, matFrame);
    ventPanelL.position.set(L.recW * 0.56 + 0.006 * S, L.recY + 0.004 * S, L.recZ + 0.015 * S);
    animGroup.add(ventPanelL);
    ventPanelLGeo.dispose();

    const ventPanelRGeo = makeRecessedPanel(0.018 * S, 0.052 * S, 0.115 * S, 0.010 * S, 0.008 * S, 0.003 * S, { upAxis: '-x' });
    const ventPanelR = makeMesh('rifle_flank_panel_r', ventPanelRGeo, matFrame);
    ventPanelR.position.set(-(L.recW * 0.56 + 0.006 * S), L.recY + 0.004 * S, L.recZ + 0.015 * S);
    animGroup.add(ventPanelR);
    ventPanelRGeo.dispose();

    // Asymmetric focal accents: left charging handle & telemetry HUD decal, right cooling louver & serial badge
    const chargeKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.038 * S, 0.006 * S, 2, 2.5));
    const chargeKnob = markNamedPart(makeMesh('rifle_charging_handle', chargeKnobGeo, matTrim));
    chargeKnob.position.set(L.recW * 0.66, L.recY + 0.036 * S, L.recZ - 0.068 * S);
    animGroup.add(chargeKnob);
    chargeKnobGeo.dispose();

    const hudPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.044 * S, 0.072 * S, 0.004 * S, 2, 2.4));
    const hudPad = markNamedPart(makeMesh('rifle_telemetry_pad', hudPadGeo, matFrame));
    hudPad.position.set(L.recW * 0.58 + 0.004 * S, L.recY + 0.006 * S, L.recZ - 0.088 * S);
    animGroup.add(hudPad);
    hudPadGeo.dispose();

    const hudDecalMat = makeCanvasDecal('mat_rifle_hud_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#111922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 54px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('08 / 08', w * 0.5, h * 0.44, w - 40);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('RAIL CHARGE 100%', w * 0.5, h * 0.72, w - 40);
        for (let i = 0; i < 6; i++) {
            ctx2d.fillStyle = i < 5 ? glowHex : '#38404C';
            ctx2d.fillRect(36 + i * 38, h * 0.80, 28, 16);
        }
    }, {
        width: 256, height: 192, transparent: false, roughness: 0.18, metalness: 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });
    mountSurfaceDecal('rifle_hud_screen', hudPad, hudDecalMat, [0.060 * S, 0.036 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const sidePodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.036 * S, 0.086 * S, 0.007 * S, 2, 2.5));
    const sidePod = markNamedPart(makeMesh('rifle_stabilizer_pod_r', sidePodGeo, matArmor));
    sidePod.position.set(-(L.recW * 0.62 + 0.004 * S), L.recY - 0.012 * S, L.recZ - 0.072 * S);
    animGroup.add(sidePod);
    sidePodGeo.dispose();

    const stencilMat = makeCanvasDecal('mat_rifle_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.fillRect(10, h * 0.15, 22, h * 0.70);
        ctx2d.fillStyle = '#DCE4EE';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('MK-IX', 44, h * 0.48, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('MECH-LR', 44, h * 0.78, w - 56);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.22 });
    mountSurfaceDecal('rifle_serial_stencil', sidePod, stencilMat, [0.068 * S, 0.028 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 3. Spinning Energy Core Bay (`core_pivot`) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.recY + 0.006 * S, L.recZ + 0.015 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 20, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    coreGemGeo.scale(1.0, 1.0, 1.9);
    const coreGem = makeMesh('rifle_energy_core', coreGemGeo, matEnergy, false);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(L.rCore * 1.15, 0.005 * S, 6, 12);
    for (const sz of [-1, 1]) {
        const ring = makeMesh(`rifle_core_ring_${sz > 0 ? 'f' : 'b'}`, ringGeo, matTrim);
        ring.position.set(0, 0, sz * 0.026 * S);
        corePivot.add(ring);
    }
    ringGeo.dispose();

    // ---- 4. Heavy Rail-Slug Magazine ----
    const magGroup = markNamedPart(K.makeGroup('rifle_magazine_assembly'));
    const magWellGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.118 * S, 0.008 * S, 2, 2.5));
    const magWell = makeMesh('rifle_mag_well', magWellGeo, matFrame);
    magWell.position.set(0, L.recY - 0.062 * S, 0.138 * S);
    magGroup.add(magWell);
    magWellGeo.dispose();

    const magBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.125 * S, 0.096 * S, 0.010 * S, 2, 2.5));
    const magBody = makeMesh('rifle_mag_body', magBodyGeo, matArmor);
    magBody.position.set(0, L.recY - 0.128 * S, 0.146 * S);
    magBody.rotation.x = 0.12;
    magGroup.add(magBody);
    magBodyGeo.dispose();

    const magFloorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.026 * S, 0.106 * S, 0.007 * S, 2, 2.45));
    const magFloor = makeMesh('rifle_mag_floorplate', magFloorGeo, matRubber);
    magFloor.position.set(0, L.recY - 0.190 * S, 0.154 * S);
    magFloor.rotation.x = 0.12;
    magGroup.add(magFloor);
    magFloorGeo.dispose();

    const magPipGeo = makeRoundedBox(0.062 * S, 0.056 * S, 0.016 * S, 0.003 * S, 2, 2.4);
    const magPip = makeMesh('rifle_mag_charge_bar', magPipGeo, matEnergy, false);
    magPip.position.set(0, L.recY - 0.125 * S, 0.172 * S);
    magPip.rotation.x = 0.12;
    magGroup.add(magPip);
    magPipGeo.dispose();
    animGroup.add(magGroup);

    // ---- 5. Sculpted Mecha Buttstock (Strong Back-3/4 Silhouette) ----
    const stockGroup = markNamedPart(K.makeGroup('rifle_stock_assembly'));
    const stockBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.225 * S, -0.058 * S], [-0.010 * S, -0.018 * S], [-0.010 * S, 0.044 * S],
        [-0.225 * S, 0.044 * S], [-0.238 * S, 0.024 * S], [-0.238 * S, -0.042 * S]
    ], 0.058 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const stockBody = makeMesh('rifle_stock_body', stockBodyGeo, matArmor);
    stockBody.position.set(0, L.stockY, -0.065 * S);
    stockGroup.add(stockBody);
    stockBodyGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.032 * S, 0.135 * S, 0.010 * S, 2, 2.5));
    const cheekRest = makeMesh('rifle_cheek_rest', cheekGeo, matRubber);
    cheekRest.position.set(0, L.stockY + 0.054 * S, -0.185 * S);
    stockGroup.add(cheekRest);
    cheekGeo.dispose();

    const buttPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.118 * S, 0.030 * S, 0.009 * S, 2, 2.5));
    const buttPad = makeMesh('rifle_buttpad', buttPadGeo, matRubber);
    buttPad.position.set(0, L.stockY - 0.008 * S, L.stockRearZ);
    stockGroup.add(buttPad);
    buttPadGeo.dispose();

    const stockStrut = makeStrutBetween(
        'rifle_stock_brace', [0, -0.048 * S, -0.015 * S], [0, L.stockY - 0.045 * S, L.stockRearZ + 0.035 * S],
        [0.012 * S, 0.014 * S], matFrame, { embed: 0.014 * S, radialSeg: 8, parent: stockGroup }
    );
    markNamedPart(stockStrut);

    const rearCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.052 * S, 0.032 * S, 0.006 * S, 2, 2.5));
    const rearCollar = makeMesh('rifle_stock_collar', rearCollarGeo, matTrim);
    rearCollar.position.set(0, L.stockY + 0.010 * S, -0.082 * S);
    stockGroup.add(rearCollar);
    rearCollarGeo.dispose();
    animGroup.add(stockGroup);

    // ---- 6. Top Tactical Rail & Chunky Forend Handguard ----
    const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.018 * S, 0.42 * S, 0.004 * S, 2, 2.5));
    const topRail = markNamedPart(makeMesh('rifle_top_rail', topRailGeo, matFrame));
    topRail.position.set(0, L.topRailY, 0.165 * S);
    animGroup.add(topRail);
    topRailGeo.dispose();

    const lugGeo = makeRoundedBox(0.048 * S, 0.012 * S, 0.016 * S, 0.002 * S, 2, 2.4);
    for (let i = 0; i < 8; i++) {
        const lug = makeMesh(`rifle_rail_lug_${i}`, lugGeo, matSteel);
        lug.position.set(0, L.topRailY + 0.008 * S, -0.02 * S + i * 0.052 * S);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const handguardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handguardW, L.handguardH, L.handguardLen, 0.014 * S, 2, 2.55));
    const handguard = markNamedPart(makeMesh('rifle_handguard', handguardGeo, matArmor));
    handguard.position.set(0, L.handguardY, L.handguardZ);
    animGroup.add(handguard);
    handguardGeo.dispose();

    const foreGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.028 * S, 0.145 * S, 0.008 * S, 2, 2.5));
    const foreGrip = markNamedPart(makeMesh('rifle_foregrip_pad', foreGripGeo, matRubber));
    foreGrip.position.set(0, L.handguardY - L.handguardH * 0.50 - 0.006 * S, L.handguardZ - 0.02 * S);
    animGroup.add(foreGrip);
    foreGripGeo.dispose();

    const railGlowGeo = makeRoundedBox(0.010 * S, 0.014 * S, L.handguardLen * 0.78, 0.003 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const railGlow = makeMesh(`rifle_coil_strip_${sx > 0 ? 'l' : 'r'}`, railGlowGeo, matEnergy, false);
        railGlow.position.set(sx * (L.handguardW * 0.50 + 0.002 * S), L.handguardY + 0.006 * S, L.handguardZ);
        animGroup.add(railGlow);
    }
    railGlowGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handguardW * 1.12, L.handguardH * 1.08, 0.038 * S, 0.009 * S, 2, 2.5));
    const frontCollar = markNamedPart(makeMesh('rifle_handguard_collar', collarGeo, matTrim));
    frontCollar.position.set(0, L.handguardY, L.handguardFrontZ - 0.012 * S);
    animGroup.add(frontCollar);
    collarGeo.dispose();

    // ---- 7. Articulated Recoil Barrel & Railgun Muzzle Brake (`recoil_slide_pivot`, -Z stroke) ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.barrelBaseZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));

    const barrelPairs = [
        [0, 0],
        [L.rBarrel * 1.25, 0],
        [L.rBarrel * 1.25, L.barrelLen * 0.24],
        [L.rBarrel * 1.02, L.barrelLen * 0.28],
        [L.rBarrel * 1.02, L.barrelLen * 0.68],
        [L.rBarrel * 1.16, L.barrelLen * 0.72],
        [L.rBarrel * 1.16, L.barrelLen * 0.80],
        [L.rBarrel * 0.88, L.barrelLen * 0.84],
        [L.rBarrel * 0.88, L.barrelLen],
        [0, L.barrelLen]
    ];
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile(barrelPairs, 16));
    const barrelMesh = markNamedPart(makeMesh('rifle_main_barrel', barrelGeo, matSteel));
    barrelMesh.rotation.x = Math.PI * 0.5;
    recoilPivot.add(barrelMesh);
    barrelGeo.dispose();

    // Parallel upper & lower railgun accelerator fins (strictly outside bore radius, ending before muzzleZ)
    const finLen = L.barrelLen * 0.78;
    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.018 * S, finLen, 0.005 * S, 2, 2.5));
    for (const sy of [-1, 1]) {
        const fin = makeMesh(`rifle_rail_fin_${sy > 0 ? 'top' : 'bot'}`, finGeo, matArmor);
        fin.position.set(0, sy * (L.rBarrel + 0.015 * S), finLen * 0.50 + 0.03 * S);
        recoilPivot.add(fin);
    }
    finGeo.dispose();

    const clampRingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.074 * S, 0.032 * S, 0.008 * S, 2, 2.5));
    const barrelClamp = makeMesh('rifle_barrel_clamp', clampRingGeo, matFrame);
    barrelClamp.position.set(0, 0, L.barrelLen * 0.55);
    recoilPivot.add(barrelClamp);
    clampRingGeo.dispose();

    // Sculpted chunky twin-baffle muzzle brake (flanking bore corridor, zero +Z obstruction)
    const brakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.056 * S, L.brakeLen, 0.010 * S, 2, 2.55));
    const brakeBody = markNamedPart(makeMesh('rifle_muzzle_brake', brakeGeo, matFrame));
    brakeBody.position.set(0, 0, L.barrelLen + L.brakeLen * 0.45);
    recoilPivot.add(brakeBody);
    brakeGeo.dispose();

    const baffleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.062 * S, 0.016 * S, 0.004 * S, 2, 2.4));
    for (let i = 0; i < 2; i++) {
        const baf = makeMesh(`rifle_muzzle_baffle_${i}`, baffleGeo, matTrim);
        baf.position.set(0, 0, L.barrelLen + (0.022 + i * 0.038) * S);
        recoilPivot.add(baf);
    }
    baffleGeo.dispose();

    const boreRingGeo = new THREE.TorusGeometry(L.rBarrel * 0.72, 0.006 * S, 8, 16);
    const boreRing = makeMesh('rifle_muzzle_crown', boreRingGeo, matSteel);
    boreRing.position.set(0, 0, L.barrelLen + L.brakeLen * 0.92);
    recoilPivot.add(boreRing);
    boreRingGeo.dispose();

    // ---- 8. Optional Chunky Mecha Sniper Scope (`hasScope`) ----
    if (hasScope) {
        const scopeGroup = markNamedPart(K.makeGroup('rifle_scope_assembly'));
        const mountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.058 * S, 0.030 * S, 0.006 * S, 2, 2.5));
        for (const sz of [-0.055 * S, 0.055 * S]) {
            const mnt = makeMesh(`rifle_scope_mount_${sz > 0 ? 'f' : 'b'}`, mountGeo, matFrame);
            mnt.position.set(0, L.topRailY + 0.026 * S, L.scopeZ + sz);
            scopeGroup.add(mnt);
        }
        mountGeo.dispose();

        const scopePairs = [
            [0, -0.115 * S],
            [L.rScope * 0.88, -0.115 * S],
            [L.rScope * 0.95, -0.075 * S],
            [L.rScope * 0.72, -0.055 * S],
            [L.rScope * 0.72, 0.045 * S],
            [L.rScope * 1.18, 0.088 * S],
            [L.rScope * 1.24, 0.145 * S],
            [0, 0.145 * S]
        ];
        const scopeTubeGeo = bakeConvexEdgeHighlight(makeLatheProfile(scopePairs, 16));
        const scopeTube = makeMesh('rifle_scope_tube', scopeTubeGeo, matFrame);
        scopeTube.position.set(0, L.scopeY, L.scopeZ);
        scopeTube.rotation.x = Math.PI * 0.5;
        scopeGroup.add(scopeTube);
        scopeTubeGeo.dispose();

        const scopeHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rScope * 2.35, L.rScope * 1.15, 0.135 * S, 0.010 * S, 2, 2.5));
        const scopeHood = makeMesh('rifle_scope_shroud', scopeHoodGeo, matArmor);
        scopeHood.position.set(0, L.scopeY + L.rScope * 0.65, L.scopeZ + 0.045 * S);
        scopeGroup.add(scopeHood);
        scopeHoodGeo.dispose();

        const dialPairs = [[0, 0], [0.015 * S, 0], [0.016 * S, 0.018 * S], [0.013 * S, 0.024 * S], [0, 0.024 * S]];
        const dialGeo = bakeConvexEdgeHighlight(makeLatheProfile(dialPairs, 12));
        const topDial = makeMesh('rifle_scope_dial_top', dialGeo, matTrim);
        topDial.position.set(0, L.scopeY + L.rScope * 1.12, L.scopeZ - 0.010 * S);
        scopeGroup.add(topDial);
        const sideDial = makeMesh('rifle_scope_dial_r', dialGeo, matTrim);
        sideDial.position.set(-L.rScope * 0.85, L.scopeY, L.scopeZ - 0.010 * S);
        sideDial.rotation.z = Math.PI * 0.5;
        scopeGroup.add(sideDial);
        dialGeo.dispose();

        const lensFrontGeo = makeLatheProfile([[0, 0], [L.rScope * 1.02, 0], [L.rScope * 0.92, 0.008 * S], [0, 0.010 * S]], 16);
        const lensFront = makeMesh('rifle_scope_lens_front', lensFrontGeo, matGlass, false);
        lensFront.position.set(0, L.scopeY, L.scopeZ + 0.146 * S);
        lensFront.rotation.x = Math.PI * 0.5;
        scopeGroup.add(lensFront);
        lensFrontGeo.dispose();

        const lensRearGeo = makeLatheProfile([[0, 0], [L.rScope * 0.72, 0], [L.rScope * 0.65, 0.006 * S], [0, 0.008 * S]], 16);
        const lensRear = makeMesh('rifle_scope_lens_rear', lensRearGeo, matGlass, false);
        lensRear.position.set(0, L.scopeY, L.scopeZ - 0.116 * S);
        lensRear.rotation.x = -Math.PI * 0.5;
        scopeGroup.add(lensRear);
        lensRearGeo.dispose();

        const rfGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.032 * S, 0.072 * S, 0.006 * S, 2, 2.5));
        const rangefinder = makeMesh('rifle_scope_rangefinder_l', rfGeo, matArmor);
        rangefinder.position.set(L.rScope * 1.25, L.scopeY + 0.008 * S, L.scopeZ + 0.035 * S);
        scopeGroup.add(rangefinder);
        rfGeo.dispose();

        const rfEmitterGeo = makeRoundedBox(0.014 * S, 0.014 * S, 0.008 * S, 0.003 * S, 2, 2.4);
        const rfEmitter = makeMesh('rifle_rangefinder_emitter', rfEmitterGeo, matEnergy, false);
        rfEmitter.position.set(L.rScope * 1.25, L.scopeY + 0.008 * S, L.scopeZ + 0.073 * S);
        scopeGroup.add(rfEmitter);
        rfEmitterGeo.dispose();
        animGroup.add(scopeGroup);
    }

    // ---- 9. Optional Articulated Folding Bipod (`hasBipod`) ----
    if (hasBipod) {
        const bipodMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.030 * S, 0.056 * S, 0.007 * S, 2, 2.5));
        const bipodMount = markNamedPart(makeMesh('rifle_bipod_block', bipodMountGeo, matFrame));
        bipodMount.position.set(0, L.bipodY, L.bipodZ);
        animGroup.add(bipodMount);
        bipodMountGeo.dispose();

        const legLen = 0.175 * S;
        const legPairs = [
            [0, -legLen],
            [L.rBipod * 0.85, -legLen],
            [L.rBipod * 0.92, -legLen * 0.45],
            [L.rBipod * 1.18, -legLen * 0.40],
            [L.rBipod * 1.18, 0.012 * S],
            [0, 0.012 * S]
        ];
        const bipodLegGeo = bakeConvexEdgeHighlight(makeLatheProfile(legPairs, 12));
        const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.022 * S, 0.038 * S, 0.007 * S, 2, 2.5));

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const bPivot = markNamedPart(mountPivotAtLocal(`bipod_${side}_pivot`, animGroup, [sgn * 0.028 * S, L.bipodY - 0.006 * S, L.bipodZ], {
                role: 'bipod_fold', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-85, 10] }
            }));
            const bOff = makeOffsetGroup(bPivot, `bipod_${side}_offset`, { rot: [0.16, 0, sgn * 0.30] });
            const legMesh = makeMesh(`rifle_bipod_leg_${side}`, bipodLegGeo, matSteel);
            bOff.add(legMesh);
            const footMesh = makeMesh(`rifle_bipod_foot_${side}`, footGeo, matRubber);
            footMesh.position.set(0, -legLen, 0.004 * S);
            bOff.add(footMesh);
        }
        bipodLegGeo.dispose();
        footGeo.dispose();
    }

    // ---- 10. Hardware Sockets & Analytical Colliders ----
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.handguardY - L.handguardH * 0.50 - 0.018 * S, L.handguardZ - 0.02 * S], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.topRailY + 0.014 * S, L.scopeZ], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('underbarrel_slot', animGroup, [0, L.handguardY - L.handguardH * 0.50 - 0.014 * S, L.bipodZ], [0, 0, 0], { accepts: ['prop_small'] });

    const totalLenZ = L.muzzleZ - L.stockRearZ;
    const midZ = (L.muzzleZ + L.stockRearZ) * 0.5;
    addCollider({
        name: 'col_rifle_body', type: 'box', parentNode: animGroup,
        center: [0, L.recY + (hasScope ? 0.045 * S : 0.010 * S), midZ],
        halfExtents: [0.068 * S, (hasScope ? 0.115 : 0.075) * S, totalLenZ * 0.50],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_rifle_grip_mag', type: 'box', parentNode: animGroup,
        center: [0, -0.025 * S, 0.075 * S],
        halfExtents: [0.042 * S, 0.075 * S, 0.115 * S],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}